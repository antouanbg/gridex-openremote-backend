import pg from 'pg';
import {writeFileSync,renameSync,readFileSync} from 'node:fs';
import {fetchDayAheadDocument} from './src/market-prices.mjs';
import {hourlyPrices} from './src/market-storage.mjs';
import {checkDay} from './coverage.mjs';
const credentials=JSON.parse(readFileSync('/run/market.json','utf8'));
const pool=new pg.Pool({host:credentials.host,user:'gridex_market',database:'gridex_market',password:credentials.password,max:1,connectionTimeoutMillis:6000,statement_timeout:30000});
const format=t=>new Date(t).toISOString().slice(0,16).replace(/[-T:]/g,'');
const daysSQL=`WITH dates AS (
 SELECT d::date AS day, d AT TIME ZONE 'Europe/Sofia' AS lo,
 (d + interval '1 day') AT TIME ZONE 'Europe/Sofia' AS hi
 FROM generate_series((SELECT min(delivery_date)::timestamp FROM market_interval_prices WHERE zone='BG'),
 ((now() AT TIME ZONE 'Europe/Sofia')::date + 1)::timestamp, interval '1 day') AS d)
 SELECT day::text,lo,hi,day>(now() AT TIME ZONE 'Europe/Sofia')::date AS tomorrow,
 (now() AT TIME ZONE 'Europe/Sofia')::time >= time '16:00' AS due
 FROM dates WHERE EXISTS (
 SELECT FROM generate_series(lo,hi-interval '15 min',interval '15 min') AS t
 LEFT JOIN market_interval_prices p ON p.zone='BG' AND p.start_utc=t AND p.resolution_minutes=15 AND p.delivery_date=day
 WHERE p.start_utc IS NULL)
 OR EXISTS (SELECT FROM generate_series(lo,hi-interval '1 hour',interval '1 hour') AS t
 LEFT JOIN market_hourly_prices h ON h.zone='BG' AND h.start_utc=t AND h.delivery_date=day WHERE h.start_utc IS NULL)
 ORDER BY day DESC`;
async function recover(day){
 const {lo,hi}=day;
 const q=new URLSearchParams({documentType:'A44',in_Domain:'10YCA-BULGARIA-R',out_Domain:'10YCA-BULGARIA-R',periodStart:format(lo),periodEnd:format(hi),securityToken:credentials.token});
 const parsed=await fetchDayAheadDocument(q);
 const rows=checkDay(parsed.intervals,lo,hi);
 const hours=hourlyPrices(rows);
 const db=await pool.connect();
 try{
  await db.query('BEGIN');
  if(!(await db.query("SELECT enabled FROM market_collection_zones WHERE zone='BG' AND country='BG' FOR SHARE")).rows[0]?.enabled)throw Error('disabled');
  for(const [items,type,cols,values] of [[rows,'interval','resolution_minutes','15'],[hours,'hourly','source_resolution_minutes,source_interval_count','15,4']]){
   const base='market_'+type+'_price';
   const data=JSON.stringify(items.map(i=>({t:i.startUtc,p:i.priceEurMwh.toFixed(6)})));
   const args=[data,day.day,parsed.documentId||''];
   const record='jsonb_to_recordset($1::jsonb) AS a(t timestamptz,p numeric)';
   const mismatch=await db.query(`SELECT 1 FROM ${record} JOIN ${base}s b ON b.start_utc=a.t AND b.zone='BG' WHERE b.price_eur_mwh<>a.p OR b.delivery_date<>$2 LIMIT 1`,args.slice(0,2));
   if(mismatch.rowCount)throw Error('conflict');
   await db.query(`WITH inserted AS (
     INSERT INTO ${base}s(start_utc,zone,country,delivery_date,price_eur_mwh,source_document_id,${cols},fetched_at)
     SELECT t,'BG','BG',$2,p,$3,${values},now() FROM ${record} ON CONFLICT DO NOTHING RETURNING *)
     INSERT INTO ${base}_revisions(start_utc,zone,country,delivery_date,price_eur_mwh,source_document_id,${cols},first_seen_at)
     SELECT start_utc,zone,country,delivery_date,price_eur_mwh,source_document_id,${cols},fetched_at FROM inserted i
     WHERE NOT EXISTS (SELECT FROM ${base}_revisions r WHERE r.start_utc=i.start_utc AND r.zone='BG' AND r.price_eur_mwh=i.price_eur_mwh)
     ON CONFLICT DO NOTHING`,args);
  }
  await db.query('COMMIT');
  console.log('Recovered BG',day.day,rows.length);
 }catch(e){await db.query('ROLLBACK');throw e}finally{db.release()}
}
async function scan(){
 const s={time:Date.now(),prices:false,provider:false};
 try{
  const {rows:[status]}=await pool.query(`SELECT enabled,status,last_attempt_at > now()-interval '85 minutes' AS recent,
   EXISTS (SELECT FROM market_interval_prices WHERE zone='BG') AS archive
   FROM market_collection_zones LEFT JOIN market_fetch_status USING(zone) WHERE zone='BG'`);
  if(!status?.enabled||!status.archive)throw Error('archive');
  s.provider=!!status.recent&&['published','not_published','partial'].includes(status.status);
  const due=d=>!d.tomorrow||d.due;
  const missing=(await pool.query(daysSQL)).rows.filter(due);
  for(const day of missing.slice(0,3)){
    // Leave room for one full retry cycle within the 9-minute freshness window.
    if (Date.now() - s.time > 150000) break;
    try{await recover(day)}catch(e){console.error('BG recovery failed',day.day,e.code||e.name)}
  }
  s.missing=(missing.length?(await pool.query(daysSQL)).rows.filter(due):[]).map(d=>d.day);
  s.prices=s.missing.length===0;
 }catch(e){console.error('BG scan failed',e.code||e.name)}
 s.time=Date.now();
 writeFileSync('/tmp/check.new',JSON.stringify(s));renameSync('/tmp/check.new','/tmp/check.json');
 console.log(JSON.stringify(s));
}
// A slow retry cycle must not add another five minutes to the sample age.
while(true){
  const started=Date.now();
  await scan();
  await new Promise(r=>setTimeout(r,Math.max(1000,300000-(Date.now()-started))));
}
