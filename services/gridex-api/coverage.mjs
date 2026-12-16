export function checkDay(items,lo,hi){
 const a=+lo,b=+hi;
 const rows=items.filter(i=>Date.parse(i.startUtc)>=a&&Date.parse(i.startUtc)<b);
 if(![92,96,100].includes(rows.length)||rows.length*900000!==b-a||
  rows.some((r,i)=>Date.parse(r.startUtc)!==a+900000*i||Date.parse(r.endUtc)!==a+900000*(i+1)||
   r.resolutionMinutes!==15||!Number.isFinite(r.priceEurMwh)))throw Error('incomplete');
 return rows;
}
