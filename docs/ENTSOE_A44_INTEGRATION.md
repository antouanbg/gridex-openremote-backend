# ENTSO-E day-ahead prices / Цени „ден напред“

Owner decision (2026-09-29): reuse `/market/` in the portal. Country and bidding
zone are explicit user choices; "service" means a market product, not a tariff.
Phase one exposes only `day_ahead` / ENTSO-E document `A44`.

## A44 · повторни опити / retries · 2026-12-16

### Български

Услугата за цени и попълването на пропуснати дни използват общ клиент.
Всяка заявка има до 45 секунди, включително за прочитане на отговора.
При грешка в мрежата, HTTP отказ или невалиден документ следват до три
повторения след 5, 10 и 20 секунди. При Retry-After изчакването може да
нарасне до 45 секунди между опитите. Първият валиден отговор спира цикъла.
Непубликуваните и частичните цени запазват собствения си статус.

Само крайният неуспех на четвъртия опит се подава към статуса за доставчика.
Основната услуга запазва почасовия си график. Локалният монитор проверява
отделно достъпността и пълнотата на архива. Известява след три поредни
отрицателни проверки на крайния статус и еднократно при възстановяване.
Тези проверки не изпращат допълнителни A44 заявки. При липса на скорошна
проверка за 85 минути мониторът отчита отделно остарял статус.

Версията на образа за цените и монтираните файлове `watchdog.mjs` и
`coverage.mjs` от `services/gridex-api/` трябва да съвпадат. Пазете
настройките и ключовете отделно. Връщането изисква предишния образ и
предишния скрипт за проверка, без промяна на базата. Проверете двете дати
за доставка, часа на последния успех и отсъствието на пропуски.

### English

Both the scheduled importer and missing-day recovery use the same client.
Each attempt has a fresh 45-second deadline through response body consumption.
Network errors, unsuccessful HTTP responses and invalid documents trigger up
to three retries after 5, 10 and 20 seconds. Retry-After can extend each wait
to 45 seconds. The first valid response stops retries. Partial and unpublished
prices retain their separate statuses.

Only failure of the fourth attempt reaches provider error status. The hourly
import schedule remains unchanged. The local monitor tracks availability and
archive coverage separately. It alerts after three negative observations of
the final status, then once on recovery. Reading that status does not issue
additional A44 requests. A check older than 85 minutes also counts as stale.

Keep the worker image and the bind-mounted `watchdog.mjs` and `coverage.mjs`
from `services/gridex-api/` in sync. Keep private settings and keys outside Git.
To roll back, restore the previous image and matching watchdog script without
altering the database. Verify both delivery dates, last success and coverage.
Run `node --test test/market-*.test.mjs` from the API service directory.

## API contract

- `GET /api/v1/market/services`: platform-administrator catalogue of supported
  market products and bidding zones.
- `GET /api/v1/market/prices?country=BG&zone=BG&service=day_ahead&date=YYYY-MM-DD`:
  platform-administrator-only historical hourly compatibility series in
  `EUR/MWh`; each row indicates the native source resolution and interval
  count. Native BG 15-minute points are retained separately for the guarded
  Grafana view, not exposed through this older direct API contract.
- `status=published` only when a full local day is continuous; otherwise
  `partial` or `not_published`. A missing publication never becomes a zero
  price. API errors are generic and never include the provider's token URL.
- The worker checks the next delivery day once per hour. One A44 request can
  return all 92/96/100 BG quarter-hour points; 15-minute market resolution
  does not require a request every 15 minutes. A current-day check after
  startup/local midnight recovers from outages. `partial` for tomorrow does
  not make today's already archived prices disappear.

## Provisioning / Провизиране

Obtain a personal ENTSO-E Transparency Platform API security token through
the provider's account process. Put it only in the existing **single private
backend `.env`** as `GRIDEX_ENTSOE_SECURITY_TOKEN`; never in Git, browser,
OpenRemote asset metadata, query output or chat. The Compose template forwards
that variable only to `gridex-market-worker`. If it is absent the worker does
not start and the live UI shows no demo values. The provider API is HTTPS-only
and the token is sent only upstream. The additive native-interval TimescaleDB
tables are created by the worker schema at startup; there is no battery dispatch.

Rollout order for native BG intervals: back up the market database, apply the
additive schema/restricted BG view, deploy only the market worker, verify 96
native points for a normal BG day plus existing hourly data, direct-table
denial for the Grafana reader and anonymous/wrong-role 401/403. Then publish
the frontend and BG/EN Docusaurus. Verify desktop/mobile and mark the public
guide live only after real browser acceptance.

References (official):

- https://transparencyplatform.zendesk.com/hc/en-us/articles/15696677194644-Request-Endpoint
- https://transparencyplatform.zendesk.com/hc/en-us/articles/15885757676308-Area-List-with-Energy-Identification-Code-EIC
- https://transparencyplatform.zendesk.com/hc/en-us/articles/12783148966036-API-Rate-Limit-Part-1
