# CODEX_STATE.md

## 2026-12-16 · ENTSO-E A44

Внедрено за заявките и автоматичното попълване на липсващи цени.
До 4 опита по 45 секунди. Запазете общия клиент и при следващо обновяване.
Deployed for scheduled requests and missing-day recovery. Up to four attempts
of 45 seconds each. Keep the importer and watchdog on the same client.
[Настройки и проверка / Configuration and verification](docs/ENTSOE_A44_INTEGRATION.md).

## 2026-10-08 — login identity deployed

OpenRemote theme compatibility fix prepared; see docs/LOGIN_IDENTITY_2026_10_08.md.
Do not weaken prompt/login or override the bound identity with a login_hint.
Owner explicitly approved Keycloak-only rollout; completed healthy with private
backup, unchanged environment and other containers. External session test pending.
БГ: поправката е внедрена след отделно разрешение само за Keycloak; има частен
backup и успешни тестове. Реалният външен вход още изисква потвърждение.

## 2026-10-08 — current visibility deployment

Owner approved notes/location visibility and API-only restart; both completed.
New Site provisioning policy and narrow icon-font allowlist are running.
Existing test Site repaired and readback verified, no role/link/alarm changes.
10 unit tests and read-only live isolation checks pass. External browser retest
pending; see latest HANDOFF entry. Older awaiting-approval notes are historical.
БГ: одобрено и внедрено; само API рестарт. Тестовият Обект е поправен и проверен.
Външното визуално приемане още предстои.

## 2026-10-08 — retest 2 corrections, not deployed

See HANDOFF and docs/RETEST_2026_10_08.md. Frontend duplicate chart options,
English Demo strings and Site 404 feedback corrected locally; Manager icon font
allowlist fixed with negative tests. 10 render tests, 5 Manager tests and the
desktop/mobile chart browser test passed; frontend TypeScript/build and docs
BG/EN consistency/typecheck/build passed. No account changes or rollout.
Read-only production check confirms Site notes/location lack readRestricted.
Awaiting owner's explicit approval for only those attributes' read visibility.
Do not grant alarm rights to silence upstream's handled 403. D4 remains open.
БГ: локални поправки и тестове, без внедряване. Чака се одобрение за видимост
само на описание/местоположение; Д4 не е приключен. Правата са непроменени.

## 2026-10-08 — audit API/proxy rollout completed, external acceptance pending

Owner explicitly approved restart. API-only rollout used the existing backup,
environment-drift guard and rollback procedure. API healthy, image
7c57c286ae203e068700a04405ede8c56f2ce15eb07e659314e96b24767cc94b.
app.mjs and manager-launch.mjs runtime hashes match tested local source.
Proxy changed exactly one read-only route line to match the Git template;
nginx syntax passed and graceful reload completed. All other container uptimes
unchanged; no migration, account/grant/inventory/mail writes. Private backups:
personal-services-3Fl1UK and audit-proxy-DYYDKj.
Read-only probe: gridex 1 member, novacom 2; catalogue 5 each, OpenRemote links
checked, wrong realm denied, organisation viewer admin access denied.
Local master issuer/admin console/fresh login pass. Forced local public ingress:
gridex discovery 200, master/admin/health/metrics 404; anonymous Manager and
new alarm/userRealmRoles paths 401. Normal-DNS public probes fail from this LAN;
local probes do not establish external reachability or authenticated acceptance.
Frontend/docs audit changes are still local, not published/deployed in this
restart operation. Backend source is uncommitted; do not claim a main release.
Next: publish reviewed code and frontend/docs; external three-role retest of
Site graphs and Novacom Manager details. Diagnostic grant workflow not deployed.
БГ: рестартиран е само API, proxy е презареден. Локалните проверки са успешни;
останалите контейнери не са рестартирани. Няма промени по права/данни. Frontend
и документацията още не са публикувани; външното приемане остава непроверено.

## 2026-10-08 — Claude audit follow-up (source only)

All 13 private evidence screenshots reviewed. Owner confirmed platform charts
only for already-authorised Sites, never automatic access to other organisations.
Chart entitlement fix preserves OpenRemote Site/measurement gates. Platform
roster is read-only; organisation editor unchanged. Country rows and viewer
mobile spacing corrected. Manager route fixes await approved API/proxy rollout
and external browser acceptance. No real rights, inventory or mail changes.
N1 Site summaries and D6 help/telemetry presentation now have source corrections;
deployment and external acceptance remain open. Duplicate metric rows merge
only identical sources, never different sensors. Browser console assets remain
untouched and are explained in BG/EN help.
Owner confirmed customer diagnostic access: selected Sites, read-only, expiry,
immediate organisation-admin revocation and audit. Workflow/screens not deployed.
БГ: поправките са в кода, не са внедрени; не обявявайте целия одит за приключен.

## Current release — 2026-10-03 / Текущо внедряване

Supersedes earlier “not deployed” notes below. Backend PR #98 merged as
160191f494cb938b9ee04a6d4625ac3f2679bdda. API-only rollout completed using
scripts/deploy-personal-services.mjs, with private database/runtime backup and
rollback image. API healthy; no new migration, environment drift or other
container changes. Personal cancel/stop endpoints are deployed.
Read-only live probe: gridex 1 member, novacom 2; catalogue 5 each, OpenRemote
links verified and wrong-realm access denied. Navigation without auth returns 401.
148 API tests pass, 1 skipped. No real grants, invitations or email tests executed.
An unauthenticated live POST stop probe was not executed by the safety guard;
negative mutation coverage remains automated, not a claimed live acceptance.
Three-account interactive acceptance remains pending. Frontend implementation
merged in energy-os PR #105; its separate Pages publication must be verified.
БГ: API е внедрен с резервно копие. Личното спиране не променя организационни
права, чужди разрешения или Обекти. Няма тестови промени по реалните акаунти.

## 2026-10-03 — confirmed personal cancel/stop

Owner confirmed: cancel only own pending request; stop only own active grant.
Organisation, other members and Site assignments unchanged. Re-enable requires
new organisation-admin approval. Source implemented; API 148 pass/1 skip,
four targeted BG/EN browser/locale tests pass, frontend typecheck/build pass.
No new live permission changes. New API/portal controls are not deployed yet.
Approved three-role reference is in gridex-docs /approved-users-screens/ and EN.
БГ: обхватът е окончателно одобрен, само личен. Има код и тестове;
не се твърди живо внедряване на новите бутони и API.

## 2026-10-03 — approved migration 023 applied / миграция 023 приложена

Owner explicitly approved migration 023 and restart of gridex-api in this chat.
Backup created in the private runtime backup directory; no credentials published.
Deployment returned NAVIGATION_API_HEALTHY. Read-only verification: 27 rows,
revision 1; API healthy, anonymous navigation request returns 401. API started
2026-10-03T18:54:45Z. Existing environment and other containers preserved.
Backend PR #96 merged to main (4649ce1). Frontend PR #105 is not deployed yet;
do not claim the new menu is live merely because its API is ready.
The full BG/EN menu-role-account-data matrix and OpenRemote responsibility
matrix are in docs navigation-and-permissions, with approvals/revocation,
infrastructure prerequisites, five-column member design and unresolved items.
Previous pending-approval notes below are historical and superseded here.

БГ: изрично одобрената миграция 023 е приложена след частен backup.
Потвърдени са 27 записа, revision 1, здрав API и отказ 401 без вход.
Рестартиран е само gridex-api; другите контейнери и настройки са запазени.
Backend #96 е в main. Frontend #105 още не е внедрен. Пълната матрица BG/EN
и отговорностите на OpenRemote са описани; бъдещи услуги/драйвери,
неуточнени права и целият стар i18n не се обявяват за готови.

## 2026-10-03 — owner-approved dynamic matrix and localization

The owner approved database-backed navigation metadata, reusing existing
service grants and OpenRemote authority. Supersedes the older blanket hold.
AGENTS now records required navigation, access-state feedback and BG/EN i18n.
Implementation is IN PROGRESS: no navigation migration applied or live
release verified. Do not report the old static menus as dynamic.
Next: versioned schema/seed + authenticated effective-navigation endpoint,
frontend consumption, denied/unavailable feedback, translation-key parity
and realm/role/direct-URL/cache-invalidation tests before deployment.

Одобрено е динамично меню от базата с преизползване на правата и OpenRemote.
Правилата са в AGENTS. Реализацията продължава; миграцията и живото внедряване
НЕ са потвърдени. Старите бележки за общо изчакване са исторически.

## 2026-10-02 — continuous layout publication checkpoint

Published and merged: frontend PR #102 (main 07a792147820d3e26db775493bc89bffdde4e0f4),
backend PR #94 (df78df72991125d9bdcb5c1e15576f22e22e5da1), docs PR #45
(6aa1f92ec24ad76b82a7a9f49b2dce3924f52487). Frontend Pages run 37029349030
succeeded. API-only rollout is healthy; backup service-admin-t11cFC is in the
existing private-backups directory. Read-only live probe verifies pilot 1,
customer 2 members; each catalogue has five services and zero grants; tenant
and viewer guards and OpenRemote links/profile recipients verified. No mail
sent and no grant changed by the probe.

BG+EN Docusaurus deployed through scripts/deploy-local.sh; both locale builds,
typecheck and proxy asset checks passed. 75 browser/29 frontend unit tests,
139 backend tests (one skipped) and final 10 role/layout regressions passed.
Four existing image lint warnings and 17 existing moderate docs dependency
audit findings remain outside this layout correction.

Auth gate: local master discovery/console/login passed; the public proxy on
loopback 14443 returns customer discovery 200 and admin/master/health/metrics
404. Normal-DNS public auth timed out (HTTP 000) from this Mac; no configured
VPN connection was shown. This is a network-blocked external check, not proof
of an auth outage or external security acceptance. Owner real-account screen
acceptance, request/approval and notification delivery remain open.
Next: signed-in organisation administrator checks services first, invitations
and both approved members, then tests an explicit service request and decision.
The member's existing workflow and all unrelated navigation remain unchanged.

Български: frontend #102, backend #94 и docs #45 са слети в main.
Pages публикацията е успешна; внедряването само на API е здраво с частно
резервно копие. Живата проба само с четене потвърждава един пилотен и двама
клиентски членове, пет услуги без права, OpenRemote връзки и изолация.
Не изпраща писма и не променя права. BG/EN помощта е внедрена с успешни
build/typecheck/asset проверки. Минаха 75 browser, 29 frontend unit, 139
backend (един пропуснат) и последните 10 регресионни проверки по роли.
Локалните auth проверки са успешни; публичният proxy връща 200 за клиентски
issuer и 404 за master/admin/health/metrics. Публичният auth през нормален
DNS от Mac е блокиран от маршрут (timeout/000), без видима VPN връзка.
Това не доказва срив или външно приемане на защитата. Остават реалното
приемане на екрана с акаунт, заявка/одобрение и полученото уведомление.
Следва тест от администратора: услуги най-горе, покани и двамата одобрени
членове, след това изрична заявка и решение. Няма друга промяна на менюто.

## 2026-10-02 — canonical continuous layout correction

Owner resolved the conflicting templates: use the recommended continuous page,
with one shared GrideX design for all roles. The three-role mockup is canonical
for page order; the member-access mockup applies only inside the approved-member
editor, not as a replacement tabbed page. Organisation admin order: catalogue,
new invitation, invitation history, approved members/editor, pending requests.
Platform order: approved organisation selector, five service rows, new organisation
invitation, invitation history, approved organisation ledger. Member workflow stays
unchanged. No navigation item, permission, grant or second Accept step is added.

Incident: 2026-10-02. The previous release used three assistant-added tabs and a
decorative hero, so services were hidden behind a tab and the approved template
was not followed. Cause: combining older editor design with the newer page
without resolving their conflict; tests checked the resulting implementation
instead of its reference. Correction removes tabs, restores reference styling,
adds order/visibility/style regression checks, and makes first administrator
first/last names required and verified in Keycloak for new invitations only.
Existing identities, devices and grants are untouched. AGENTS now requires an
explicit question before resolving conflicting approved sources.

Source checks: 75 browser tests, 29 frontend unit tests, TypeScript and lint
passed (four existing image warnings); backend 139 passed, one skipped.
Publication/deployment are pending this commit; owner real-account acceptance
remains open. Next: publish paired frontend/backend/BG+EN help, verify the live
read-only membership/catalogue probe, then owner tests request/approval/delivery.

Български: собственикът избра общ непрекъснат екран и един GrideX дизайн за
всички роли. Макетът с трите роли определя реда; старият редактор определя
само вътрешната секция за одобрените потребители. Премахнати са измислените
три таба и декоративният header. Услугите са първи и петте реда са видими,
после следват поканата, историята и хората/правата. Супер администраторът
първо избира одобрена организация. Потребителската логика не се променя.
Новите първи администратори изискват две имена, проверени в Keycloak;
съществуващи акаунти, устройства и права не се променят. Инцидентът е
липса на проверка спрямо водещия макет. Има нови проверки за ред, видимост
и стил, както и правило за въпрос при противоречие. Тестовете: 75 browser,
29 frontend unit, TypeScript/lint и 139 backend (един пропуснат).
Публикуването/внедряването предстоят; реалното приемане от собственика е
отделна отворена проверка.

## 2026-10-02 — publication and verification checkpoint

Merged PR [#92](https://github.com/antouanbg/gridex-openremote-backend/pull/92) into main at `355f233a96d9dcd7edfb551900a59234eabc1c34`.
Migration 022 and API-only rollout are healthy. The read-only production probe confirmed one pilot member, two customer members, five catalogue rows per organisation, no service grants, OpenRemote links, wrong-realm and viewer denial. 137 tests passed, one skipped; the probe sent no email and changed no permissions.
Paired releases: frontend #100, backend #92, documentation #43.
Status: source tested, published and deployed; owner acceptance remains open.
Next acceptance: signed-in organisation administrator reviews the roster and
all five service rows, requests an unapproved active service, then verifies
the platform decision, individual member grant and actual notification delivery.
Do not fabricate grants or treat test fixtures/mail configuration as delivered mail.

Български: PR #92 е слят в main (355f233a96d9dcd7edfb551900a59234eabc1c34).
Миграция 022 и внедряването само на API са успешни. Проверка само с четене потвърди един пилотен и двама клиентски членове, пет услуги на организация без разрешения, OpenRemote връзки и отказ за чужд realm/наблюдател. 137 теста минаха, един е пропуснат; пробата не изпраща мейл и не променя права.
Кодът е проверен, публикуван и внедрен; приемането от собственика остава отворено.
Следва реален тест: администраторът вижда списъка и петте услуги, заявява
неодобрена активна услуга; проверяват се решението на супер администратора,
личното разрешение и действително полученият мейл. Без примерни права и без
приравняване на тестови данни/мейл настройки с реална доставка.


## 2026-10-02 — service administration API deployed; portal publication follows

Migration 022 and the API-only rollout succeeded with unchanged environment
and a private verified DB/image backup. Read-only live methods confirmed
one pilot member, two customer members, five catalogue entries in both
organisations and zero service grants; OpenRemote link reads, exact verified
notification profiles, wrong-realm denial and viewer denial passed. Mailgun
configuration is valid; no email or permission was generated by the probe.
137 tests passed, one skipped. Portal and BG/EN help publication, then owner
browser acceptance remain separate checkpoints. See HANDOFF.

Български: API и миграция 022 са внедрени с архив и непроменени настройки.
Реално проверени са списъците, петте услуги без права, OpenRemote и отказите.
Пробата не дава права и не изпраща писма. Следват frontend/помощ и
потвърждение през реален browser акаунт.

## 2026-10-02 — live scoped member access, real-user acceptance pending

Backend PR #90 merged. The realm-local Asset service clients in `gridex`
and `novacom` passed disposable create/read/link/unlink and cross-realm
denial checks; all probe Assets were cleaned. Private backups of both DBs
and the previous API image were taken. `gridex-api` now runs healthy with
`GRIDEX_MEMBER_ACCESS_ENABLED=true`. Existing `novacom` human accounts were
migrated to `read:assets` + `restricted_user` and audited afterward; pilot
human admin already had these roles. Historical admin-only ROCK telemetry
child and personal Console links were preserved. Frontend PR #98 deployed
through Pages; BG/EN docs were deployed through the Docusaurus script.
The signed-in real-account test of member role/Site editing and Manager is
still pending; do not call this user-accepted. No change to menu structure.

Български: кодът, API и помощта са внедрени; права на хората са ограничени
и проверени. Очаква се реален тест от администратор на Новаком през сайта.

## 2026-10-02 — scoped service decision approved; implementation gated

Owner approved the per-organisation backend-only `read:assets` +
`write:assets` service client and read-only direct OpenRemote Manager for
all human accounts. This is the explicit decision on
`docs/ACCESS_RIGHTS_MATRIX_DRAFT.md`; its `write:assets` residual risk was
disclosed. Implement behind a default-off gate, verify portal provisioning
and all member roles first, then narrow human roles and deploy. Do not
remove existing writes before the new API path is proven.

Български: одобрена е матрицата, не е автоматично внедрена. Първо тестове,
после стесняване на човешките права и live включване.

## 2026-10-02 — role mapping draft only; no live permission mutation

The current GrideX/OpenRemote human-role audit and proposed mapping are in
`docs/ACCESS_RIGHTS_MATRIX_DRAFT.md`. It distinguishes the actual three
membership mappings from the target and documents that OpenRemote
`write:assets` is broader than link management. Wait for the owner's explicit
approval of the direct-Manager human rights and the realm-local backend
write strategy before editing roles, secrets, Asset links, or deploying the
new member UI. Existing API image remains healthy and the feature is off.

Български: черновата не е внедряване. Не променяй права на живо преди
потвърждение на двете архитектурни решения в матрицата.

## 2026-10-02 — member access rollout held; API rolled back

Backend PR #85 was merged and migration 021 added only nullable invitation-name
fields. A readable 4.2 MB PostgreSQL archive is in
`/Users/antouan/GrideX-runtime/private-backups/member-access-021.xHUkzX/`.
Counts remained 2 organisations, 3 memberships and 1 invitation. The new API
image started healthy, but a live read-only OpenRemote check returned 403 for
filtered user–Asset links in both realms. The pilot Site Asset read succeeded;
unfiltered links returned 200 and `userId`-filtered links returned 403. The
master setup service has admin but no asset roles. **The old API image was
restored and is healthy** (`gridex-api-rollback:before-member-access-021-20261002`).
Frontend/docs source is merged, not live. New code has a default-off
`GRIDEX_MEMBER_ACCESS_ENABLED` gate; merge it before any future API rebuild.
Do not enable until scoped provisioning and live verification. See
`docs/INCIDENT_MEMBER_ACCESS_021.md`.

Български: миграция 021 и проверен архив са налице, но OpenRemote отказа
филтрираното четене на връзки човек–Обект. Старият API образ е върнат и е
здрав. Новият екран **не е внедрен на сайта**.

## 2026-10-02 — owner-approved member role/Site scope (implementation in progress)

The owner approved the existing Users & invitations screen expansion: list
every approved member in the administrator's active realm/organisation,
show the actual member role, explicitly granted Sites, separate services and
verified last login, and permit guarded edits of the four non-admin roles
and Site scope. No member may create Sites or start commissioning; no admin
delegation via a member invitation or editor. OpenRemote Asset links must be
verified before Site access is reported. The approved BG/EN contract is in
`gridex-docs/proposals/service-approval-v2.md`. Source, tests, migration,
deployment and real-user acceptance are pending.

Български: собственикът одобри списък на всички членове и защитена редакция
на членска роля/разрешени Обекти без раздаване на администраторска роля.
Правата върху Обекти се сверяват с OpenRemote; внедряването още тече.

## 2026-10-01 — Google Cloud target costed, not deployed

The bilingual [Google Cloud migration plan](docs/GOOGLE_CLOUD_MIGRATION.md) selects a provisional T2A ARM64 4-vCPU/16-GiB single-VM target in `europe-west4`, with 140 GiB balanced disk and one public IPv4. Its checked on-demand 730-hour predictable subtotal is about $137.15/month before variable charges. Capacity, clean-room restoration, cloud-specific Compose, tenant/security acceptance, cutover and rollback remain open. No cloud infrastructure or live state changed; the current Mac remains authoritative. This plan is distinct from the Google Drive source-workspace move below.

Двуезичният [план за Google Cloud](docs/GOOGLE_CLOUD_MIGRATION.md) предлага T2A ARM64 с 4 vCPU/16 GiB в `europe-west4`, 140 GiB балансирани дискове и един публичен IPv4. Предвидимата основа при 730 часа е около $137.15/месец преди променливите разходи. Измерване на капацитет, restore от чиста среда, облачен Compose, проверка на правата/сигурността, превключване и връщане остават отворени. Не са променени облак или живи данни; Mac остава основният хост. Това е различно от местенето на работния код извън Google Drive.

## 2026-10-01 — Mac workspace migration plan, not executed

The bilingual [local workspace guide](docs/LOCAL_WORKSPACE_MIGRATION.md) separates fresh Git source clones from private runtime, Docker volumes and active bind mounts. Destination approval, dirty-worktree reconciliation, Codex project repointing and docs/Grafana cutover remain open. Do not assume Google Drive may be disconnected yet. No runtime or file move was performed.

Двуезичният [план за локалната папка](docs/LOCAL_WORKSPACE_MIGRATION.md) отделя чистите Git копия от частния runtime, Docker volumes и активните mounts. Одобрението на целевия път, прегледът на локалните промени, пренасочването на Codex и превключването на docs/Grafana остават отворени. Google Drive още не може да се изключи безопасно. Нищо не е премествано.

## 2026-09-30 — demo redirect after logout

Platform `gridex-portal` initially rejected `/demo/` as a post-logout URI
(HTTP 400), although customer `novacom` accepted it. Only the exact platform
callback was added with private rollback snapshot; both realms now return 302
to the demo. Frontend source and browser regression send logout directly to
`/demo/`; real-user logout acceptance is still open. See HANDOFF.

## 2026-09-30 — Grafana BG range and empty Stats (source gate)

The mobile Market screenshot shows a long mostly empty chart and two “No data”
Stats. BG Timescale views do contain 192 intervals and a fetch timestamp.
The source correction narrows the initial chart, renders Stats as Sofia-local
date strings, validates preset/custom delivery ranges (including DST), and
forwards the range through the protected proxy launch. No data, service grants,
database role or standalone Grafana access changes. Backend/frontend/docs
publication and live mobile owner acceptance remain separate gates; see HANDOFF.
Publication gate completed on 2026-09-30: backend/API, restricted proxy,
frontend Pages and BG/EN docs are live and their automated/route checks passed.
An authenticated mobile visual check of the two Stat values remains open.

## 2026-09-30 — customer Site provisioning validation fix

Manager logs for two failed `novacom` Site intents identify missing required
`notes` on the new `ThingAsset`; neither attempt created an OpenRemote asset or
local Site. Added the required text attribute to both Site and gateway
templates, with regression assertions. API suite: 122 pass, 1 existing skip.
Only `gridex-api` was rebuilt/recreated and is healthy; rollback image is
`gridex-api-rollback:before-openremote-notes-20260930`. Next: owner retries
from the portal, then verify one OpenRemote asset/local Site pair and, later,
the gateway path. No live customer create has yet been claimed successful.

## 2026-09-30 — live contact acceptance

Owner confirms the enquiry form submits correctly. Mailgun events at
17:21 Europe/Sofia show accepted and recipient-server delivered for both
configured support recipients. Inbox placement was not inspected; signed-in
alternate Reply-To remains unverified. No code, config or runtime change.

## 2026-09-30 — separate enquiry reply address

Merged PR #76 and deployed only the API container; health and contact
challenge endpoint passed. Rollback image is
`gridex-api-rollback:before-reply-email-20260930`. BG/EN docs are live.
Real alternate-address Reply-To acceptance remains open.

Contact API/Mailgun source now supports a validated `replyEmail` as Reply-To
without replacing verified identity or changing To/CC/BCC. The 122 passing
API tests include distinct account/reply addresses and header-injection
rejection. Pending: real owner browser submission and reply acceptance.
Paired BG/EN public guide is deployed from the docs repository.

## 2026-09-30 — contact support CC verified live

Backend PR #74 is merged and deployed only to `gridex-api`, which is healthy.
To `support@novacom.bg` and visible CC `support@gridex.tech` are fixed in the
single private backend env. A labelled smoke enquiry returned 202; the owner
confirmed primary inbox receipt and Mailgun reports `delivered` for the CC.
Frontend About help link and BG/EN guide are live. External-browser acceptance
remains open. See latest HANDOFF; older source-only notes below are historical.

Видимото CC е активно само за запитвания. Основната поща потвърди теста, а
Mailgun отчете доставка към CC. Външната браузърна проба остава отделна.

## 2026-09-30 — contact live checkpoint and CC scope

The contact API, form and BG/EN guide are published. A labelled public-demo
test was queued by Mailgun and received in the primary support mailbox.
The owner requested a separate visible `support@gridex.tech` CC for contact
enquiries only. Use `GRIDEX_SUPPORT_CC` in the single private backend `.env`;
do not add this CC to identity or alert emails. External-browser acceptance
and receipt in the CC mailbox remain separate verification steps.

Формулярът работи през API и основната support поща получи теста. Новото
видимо CC е само за запитвания; не го добавяй към покани и известия.

## 2026-09-30 — secure contact enquiries (source only)

Owner approved public demo enquiries and free-topic enquiries for verified
signed-in members. Source branch `feat/secure-contact-inquiries` adds fixed
support-recipient Mailgun delivery, a one-use human question, honeypot,
per-email/global throttling and no automatic retry on unknown delivery. No
new menu, database inventory or Google Forms service. `GRIDEX_SUPPORT_INBOX`
must be set in the single private backend env before Compose deployment.
Backend tests: 121 passed, 1 existing skip. Deployment and a real recipient
delivery check remain pending; see HANDOFF. Do not claim production mail works.

Одобрен е формуляр за посетители на демото и влезли потребители. Промените
са само в изходния код. Преди внедряване задай `GRIDEX_SUPPORT_INBOX` в
единствения частен `.env`; след това провери истинска доставка. API тестовете
са 121 успешни, 1 пропуснат. Не обявявай писмата за работещи на живо преди
приемателната проверка.

## 2026-09-29 — Site charts and live service requests

Service-request migration 020/API are live after private backup; existing
organisations/memberships preserved and anonymous route denied. Site charts
are implemented in source via OpenRemote-only Site-scoped history, requiring
org/member visualisations grants and current OpenRemote Site access. Full
backend suite: 117 passed, 1 skipped. Site-chart deployment and real account
acceptance remain separate gates; see newest HANDOFF. Do not substitute a
shared Grafana customer datasource.

## 2026-09-29 — service request workflow in source

Migration 020 and API source implement idempotent BG-only/member service
requests, separate platform and organisation approvals, and decision history.
No request directly grants access. Backend suite: 115 passed, 1 skipped.
Live migration/restart, frontend publication and human role acceptance are
separate gates; see the latest HANDOFF. Site charts remain pending a
tenant-safe delivery decision. Do not infer production completion from this
source checkpoint.

## 2026-09-29 — BG-only market collection and Grafana preparation

Owner requires BG-only ENTSO-E ingestion until the verified platform admin
explicitly enables another zone. Live worker now reads a persistent collection
allowlist; BG alone is on. Earlier multi-zone historical rows are preserved,
not deleted. Separate organisation zone grants are default-off and cascade
with the day-ahead service grant; members still need their own grants, and
prices remain platform-only. Migration 018 and API are live after backup; new
routes deny anonymous access. Frontend publication and real role acceptance
need independent verification; see HANDOFF. Optional Grafana
overlay/dashboard is prepared but not activated or public.

## 2026-09-29 — service grants and live hourly market archive

Owner-approved organisation grant then explicit per-member grant, default-off;
price values/history platform-admin-only, portal status/last success only.
Migration 017 and API are live after private DB backup; API healthy and
anonymous market/service calls 401. Dedicated TimescaleDB and approved-egress
worker are live with 240 stored hourly rows across 10 zones for 2026-09-30
and no retention policy. Existing 2 organisations/3 memberships unchanged;
all grants remain zero. Source frontend/docs and real role-based browser
acceptance are separate gates. Backend 104 pass/1 skip. See HANDOFF.

## 2026-09-29 — approved market price integration

Owner approved existing `/market/` placement and market-product selector
(not customer tariff). Initial read-only ENTSO-E A44 Node adapter/API and
5-country bidding-zone catalogue are implemented locally. Token must be
provisioned only in the single private backend env; it is not present yet.
No production deploy, source publication or real-price acceptance has been
claimed. See HANDOFF and paired frontend/docs branches.

## 2026-09-29 — approved invitation/session correction

Local branch `fix/account-switch-invitations` adds migration 016, verified
last-login recording, one-time recipient resend to the same email with a
non-enumerating public response, and accepted-invitation activity fields.
The existing checked Accept API remains the sole membership transition.
Backend/API must be migrated and deployed before frontend/docs; real
three-account browser acceptance remains pending. See HANDOFF.

## 2026-09-29 — organisation member invitation correction

Scoped GET history and sent-only POST resend are implemented. Check the
creator, verified realm and current Site grant on every request; reuse the
same identity and membership; fail closed on uncertain delivery. No schema
migration or new secret. Full API suite passes locally; live deployment and
customer acceptance must be checked separately. See HANDOFF.

## 2026-09-29 — customer inventory integration

Integrated PR #43 into current main in an isolated branch, resolved migration numbering to `015`, retained auth/Manager changes, and passed 86 backend tests (1 database test skipped). Live `gridex` and `novacom` are active but new intent table is absent. Production migration/API restart was rejected by automated risk review; do not bypass. Source publication and specific owner approval for production rollout remain, followed by real customer OpenRemote asset/role verification. See HANDOFF.

## 2026-09-28 main reconciliation

PR #55 is merged as e34f9c1. API 79 pass/1 skip, script 19 pass,
Nginx template valid. Live API core hashes match; Manager v3 healthy;
forced-local ingress/issuer checks pass. No restart/migration in this step.
PR #43 remains blocked by incomplete tenant-aware OpenRemote provisioning
and duplicate migration 013. See HANDOFF for the exact gate.

## Multi-realm Manager issuer repair — 2026-09-28

The customer `novacom` Manager attempt exposed repeated `Invalid token issuer`
and 401 Asset API responses: the Manager image configured a public issuer only
for `gridex`. Manager v3 uses the sole configured public auth base and exact
customer realm, retaining local master and all JWT validation. Pinned-image
JWT/organisation-guard tests and isolated real OpenRemote/Keycloak multi-realm
acceptance passed. Manager-only rollout is healthy with private rollback;
pilot service Asset query and forced-local trusted-TLS public denials passed.
Normal-DNS from this Mac still times out due hairpin. External novacom browser
success, asset request, logout and fresh login await the owner; do not treat a
rendered shell or cached Asset display as proof.

Клиентският `novacom` вход показа повтарящ се отказ за issuer и HTTP 401 към
Asset API: публичен issuer беше зададен само за `gridex`. Manager v3 вече
проверява общия публичен auth адрес и точния realm, със запазени локален master,
подпис и останалите JWT защити. JWT и изолираният многоорганизационен тест
минаха; рестартиран е само Manager с частен rollback. Външната клиентска проба
за реална успешна Asset заявка и повторен вход още се чака.

## Portal-only OpenRemote Manager — 2026-09-28

Owner additionally approved the same gate for future organisations, not just
the pilot and first customer. Public Keycloak login forwards only slug-shaped
realm paths, explicitly denies master/admin, and OpenRemote Manager API paths
require the exact session realm. New organisation provisioning adds the OIDC
callback without another proxy change. The owner then explicitly approved
migration 014 and restart of `gridex-api`; both were completed with DB/image
backup, health check and unchanged business-record counts. The customer
callback was updated with backup, frontend Pages/quality succeeded, and the
guarded proxy was reloaded with backup and syntax check.

Owner-approved immediate one-time launch from the existing portal admin page;
no email and no new menu item. Backend validates verified realm administrator
or the configured pilot platform subject, stores only hashes of 60-second
tickets and 15-minute Manager sessions, and checks current active membership
on every proxy request. The public Manager source template now denies the
direct `/manager` entry and protects the allowed HTML, bootstrap, API and
WebSocket routes; old installer is disabled. The existing customer callback
and web origin are verified. Backend PR #46, frontend PR #57 and docs PR #6
were merged to their respective target branches; public docs are live.
Local ingress confirms anonymous Manager 401, service/unknown realms 404,
and both existing OIDC issuers available. External owner/customer browser
acceptance remains pending. The first real owner attempt reached Manager HTML
and JS, but its two synthetic `/api/master` bootstrap calls returned 403 and
left a blank page. PR #48 fixed only those two guarded exact paths and was
deployed API-only with backup; all other master routes remain denied, and
local negative checks pass again. A second external attempt reached bootstrap
(200) but reported Event bus connection error: WebSocket and fonts 403,
console/register 404. The internal session subrequest incorrectly forwarded
browser Origin into the API CORS gate. PR #50 removes Origin only from that
internal check and permits exact realm-scoped console/register POST. Live
proxy-only reload has a backup and passed syntax plus negative checks.
The next real session established WebSocket 101 but OpenRemote rejected
asset/query and console/register POST because its own CORS list lacked the
public Manager origin; protected asset/count POST was also absent. The exact
origin is now configured in Manager Compose, and that one container was
recreated using the same image, persistent storage and disabled setup-on-restart.
The proxy now includes scoped asset/count POST. The owner confirmed from an
external browser that Manager and assets are visible. Customer-realm acceptance
remains pending. Preserve
OpenRemote inventory, client isolation, suspension controls and the single
backend env. See HANDOFF for the rollout gate.

Одобрен е незабавен еднократен вход от наличната администраторска страница,
без имейл и ново меню. Manager маршрутите изискват проверена кратка сесия и
активна организация; директният публичен адрес вече отказва без сесия.
Миграция 014, API, `novacom` callback, frontend и proxy са внедрени с архиви
и проверки. Docs са публикувани. Първата реална проба откри 403 за двата
синтетични Manager bootstrap пътя и празна страница; PR #48 коригира само
тях след проверена сесия и API е внедрен с архив. Остава повторна реална
проверка с пилотния и клиентския потребител; локален тест не я замества.
Втората проба откри Event bus грешка: WebSocket/шрифтове 403 от препратен
Origin към вътрешната CORS проверка и console/register 404. PR #50 е
внедрен само в proxy със запазен отказ за анонимен/чужд Origin.
Следващата проба изолира OpenRemote CORS отказ за публичния Origin и
липсващия защитен POST asset/count. Точният Origin е зададен в Compose,
пресъздаден е само Manager със същия image/volume и забранен setup-on-restart;
proxy-то вече допуска asset/count само със сесия и точен realm. Собственикът
потвърди от външен браузър, че Manager и обектите се виждат. Остава отделна
проба с клиентски realm.

## 2026-09-27 — клиентски Site/gateway provisioning

Изрично одобрено в Phase3: нов клиентски Обект и само ROCK Pi E/OLIMEX
ESP32-EVB от GrideX UI за активна организация, administrator-only create.
Кодът локално има tenant-aware OR-first POST с идемпотентна intent заявка,
read-back/owner link и SQL проекция само след проверка. Старите customer
local-first POST са ограничени. Тестове с имитации минават; реален клиентски
token, browser, миграция и deploy още не са проверени. Не твърди live.
Поканата за `antouan@novacom.bg` остава `sent`/без членство; първо вход през
`novacom`, после read-only проверка на `accepted`/membership и tenant denial.

EN: Customer Site/gateway creation is local only. Verify the first-admin
acceptance, actual OpenRemote customer token, cross-tenant denial and live
browser flow before release; preserve locks and pilot inventory.

## Одобрен клиентски процес за устройства — 2026-09-27

Само потвърден GrideX ROCK Pi E/OLIMEX ESP32-EVB се предлага за избор.
Обект създава само администраторът на организацията. Одобрен потребител
вижда разрешения му Обект; интеграторът може да подготвя чернова, както и
администраторът. Commissioning/пускане засега остава само за администратора.
Супер администраторът вижда всички потребители и права, но realm-ите са
отделни. Това е изрично решение на собственика в Phase3.

Локален код: GET hardware/heartbeat е за Site-scoped member след OR проверка,
device-setup GET/PUT е за verified integrator/administrator след OR topology
проверка; credential route не е разширен. `npm test`: 63/63 преминаха.
Не е внедрено. Нов Site POST и tenant-aware OR create липсват; текущият
device POST е пилотен и local-first. Не го използвай за нов клиент. Следва
OR-first create/link/reconcile, cross-tenant тест, UI и live приемане.

EN: Approved ROCK/ESP only; organisation admin creates Sites and commissions,
Site-scoped integrator drafts. Local backend tests pass. New customer creation
is still blocked on tenant-aware OpenRemote provisioning.

## Решение на собственика — 2026-09-27

За всяка нова функционалност извън изрично одобреното задай конкретен въпрос
и изчакай потвърждение; не измисляй модели/роли/автоматични стъпки.
Устройствата се избират във frontend и се записват като инвентар само в
OpenRemote през backend. Вторият ръчен бутон за приемане на поканата на
първия администратор се премахва: след email/password/login frontend вика
съществуващия проверен backend Accept endpoint. Другите покани не се
променят. Customer Site/device provisioning и реалното приемане остават
непотвърдени; няма нов backend deploy по този запис.

EN: Ask for explicit owner confirmation before any new, unspecified
function. Frontend selects approved devices; OpenRemote is authoritative.
The first administrator's second manual Accept button is removed; the portal
calls the existing checked endpoint after sign-in. Member invites remain
unchanged. Tenant-aware provisioning and live acceptance are still pending.

## Първа клиентска покана — 2026-09-27

Клиентът е потвърден и поканата е валидна, но остава `sent`: няма Accept
audit и няма активно клиентско членство. Backend list връща поканата за
правилния акаунт. Регресията за списък без членство мина. След изричното
приемане провери цялата верига и изолацията според AGENTS.md; регистрация
или вход сами по себе си не са активация.

EN: Verified customer and valid invite remain `sent`; no acceptance audit or
active membership. Pending-list regression passes; real acceptance and
isolation checks are required.

## Public realm identity leak repair — 2026-09-27

Live Manager entry is now fixed to the pilot `gridex` realm; an unauthenticated
customer realm hint redirects to the platform entry. The exact customer
action-email path remains available. The first customer Keycloak login heading
is generic GrideX; OpenRemote organisation data and access remain unchanged.
Backend source stages the same generic heading for future realms. Three proxy
tests and five onboarding tests pass; local no-cookie HTTPS checks pass.
Source PR/merge and real owner/customer browser acceptance remain. Frontend
tab-scoped realm and session-state repair is in the companion frontend worktree.

Публичният Manager вече отваря само пилотния `gridex` realm; клиентски hint
преди вход се пренасочва. Точният клиентски маршрут за поканата остава.
Keycloak заглавието е неутрално GrideX; организацията в OpenRemote и правата
не са променяни. Подготвена е същата защита за бъдещи realm-и. Три proxy и
пет onboarding теста плюс локални HTTPS проверки минаха. PR/merge и реалните
браузърни входове предстоят. Frontend поправката е в отделен worktree.

## Customer action email routing / Клиентско писмо — 2026-09-27

The first `novacom` action email exposed a missing public proxy route. Live
runtime now has only the exact novacom exception, with local SNI/TLS and
master/API/docs regression checks passing. Source fix is isolated here from
the broader onboarding branch. External recipient acceptance and isolation
are still open; the pasted one-time URL should be replaced.

Първото писмо за `novacom` показа липсващ публичен proxy маршрут. Runtime
вече допуска само точния novacom път; локалните TLS, master, API и docs
проверки минаха. Изходният код е отделен от широкия onboarding клон.
Външното приемане и изолацията предстоят; споделеният еднократен линк трябва
да се замени.

## Organisation suspension / Спиране на организация — 2026-09-27

EN: Implemented suspension/restoration in the existing super-admin panel, strict verified pilot-subject permission, pilot protection, revision-locked durable operations, audit and one Mailgun attempt per suspension with recipient-specific delivery verification. API responses/SSE and patched OpenRemote HTTP/WebSocket sessions enforce denial; old JWTs stay revoked after restoration. Accounts, roles and inventory are preserved. Request source: delegated owner task `01a0cea9-3cd0-7430-b309-95795bf293a6`; history reader returned empty items, so the explicit request and repository decisions were used.

BG: Реализирани са спиране/възстановяване в съществуващия супер-админ панел, право само за проверения pilot subject, защита на пилотната организация, устойчиви операции/ревизии, audit и един Mailgun опит за всяко спиране с проверка на доставката до получателя. API/SSE и поправеният OpenRemote HTTP/WebSocket налагат отказ; старите JWT остават невалидни след възстановяване. Акаунтите, ролите и инвентарът се пазят. Източник е делегираното искане от посочената задача; history инструментът върна празни записи и са използвани изричното искане и repository решенията.

Evidence / Доказателства:
- Backend: 68 passing tests, including isolated PostgreSQL transactions, concurrency, multi-realm identity, idempotency, mail ambiguity and active SSE denial. Manager image `1.30.0-organisation-access-v2` compiled with the original issuer test plus access-guard tests.
- Isolated real OpenRemote/Keycloak: populated synthetic Asset inventory preserved, other realm unchanged, cross-realm denial, existing WebSocket closed, BG/EN disabled login, restore, old-token denial and fresh-token access. Test containers/volumes were removed afterward; no real customer data or email was used.
- Frontend: 23 unit/render tests, 52 Chromium tests after integrating main's realm-isolation PR #51, including BG/EN two-tab suspension, null battery/SOC/SOH, empty/denied/unavailable states. Lint has only two existing image warnings.
- Docs: typecheck and both locale builds; BG/EN 390/1440px layout reviewed without overflow.

Runtime / Внедряване: Manager v2 and API with migration 013 are healthy; source hashes match this branch. Private backup `organisation-access-vzUVs1`; organisation/membership/Site counts unchanged. Read-only verified platform identity, feature flag and unauthenticated 401 passed; access-operation count is zero. Local master discovery/admin/login and forced-local trusted-TLS public issuer/Manager/ingress denials passed. Normal-DNS public auth probes time out from this Mac; external real-owner acceptance remains unverified. Няма спряна реална организация, изтрити акаунти, повторна покана или изпратен имейл. Реалната първа доставка остава непроверена; Mailgun acceptance не се представя като delivered.

Publication / Публикуване: backend PR https://github.com/antouanbg/gridex-openremote-backend/pull/40 targets `feat/live-organisation-invitations`, since deployed setup-client/docs-proxy dependencies are not in main. Frontend PR https://github.com/antouanbg/gridex-energy-os/pull/52 and docs PR https://github.com/antouanbg/gridex-docs/pull/1 target main; neither is merged or publicly deployed by this task. Automatic approval review rejected the docs merge, citing trusted AGENTS review/no-automatic-merge rules. No workaround was used. Автоматичната проверка отказа docs merge по правилото за review и забрана за автоматично сливане; frontend/docs остават за изрично одобрение.

Exact next action / Точно следващо действие: obtain owner approval to merge and publish frontend #52 and docs #1 after their checks; update the publication-status note, deploy docs with `scripts/deploy-local.sh`, verify live Pages and BG/EN CSS/JS MIME, then record the actual first owner-triggered suspension/delivery. Keep backend #40's separate base dependency for review. Do not resend the onboarding email here. Изчакай одобрение за frontend #52 и docs #1; след проверките публикувай, смени статуса в ръководството, провери Pages/MIME и запиши първото реално спиране/доставка. Backend #40 пази отделната dependency основа. Не изпращай повторна покана от тази задача.


## First customer action link / Първи клиентски линк — 2026-09-27

Live proxy root cause: only `/auth/realms/gridex/` was public, while the
delivered action email targets the new `novacom` realm. A strictly exact
`/auth/realms/novacom/` route is now active; no wildcard, `master` or admin
exposure. Local HTTPS route checks and local master auth checks passed; normal
public DNS from this Mac still times out. The real action URL was deliberately
not used. Next: owner requests a fresh link, tests it externally, completes
email verification/password setup, signs in to `novacom` and accepts the
pending invitation; then verify realm isolation. Add a reviewed exact proxy
route before sending email for each future customer realm. See HANDOFF for
backup and detailed checks.

Български: причината бе публично разрешен само `gridex`, а писмото сочи към
`novacom`. Включен е единствено точният `novacom` маршрут; `master` и admin
остават забранени. Локалните HTTPS и master auth проверки минаха; външният
DNS маршрут от Mac още дава timeout. Истинският еднократен линк не е ползван.
Следва нов линк и външно приемане от собственика, после тест за изолация.

## Текущо състояние на поканите — 2026-09-26

Актуалното решение е описано в `docs/ORGANISATION_INVITATION_PLAN.md` и
`HANDOFF.md`. Пилотният owner акаунт и активите му се пазят. `platform:manage`
идва само от проверен subject в пилотния realm; постоянният setup client е
backend-only и не е потребител. Отделен OpenRemote realm за всеки нов клиент;
първият администратор се кани от глобалния, членовете — от администратора на
тяхната организация с изрични роли/Обекти. Няма права преди приемане.
Миграция 012/setup client са активни; първи реален клиент и изолацията още не
са проверени. По-старите „pending deployment“ записи по-долу са исторически.

## Verified existing owner and mail / Проверен собственик и поща — 2026-09-24

Live read-only check: `antouan.bg@gmail.com`, subject
`1a8189f6-8af2-44b9-b96c-d54571661a3c`, is administrator with all-Site scope of
active GrideX organisation `eb5bea88-c06b-44f3-8e03-178fee59cab3`, realm `gridex`.
Phase2 history confirms the existing Test Lab/ROCK/ESP ownership. Keep it.
The live Keycloak uses Mailgun REST provider with configured support BCC.
The previous SMTP/BCC blocker was incorrect and is removed from code.
Additional platform permission and multi-realm deployment remain pending.

Живата проверка потвърди съществуващата активна организация GrideX и ролята
administrator на собственика с всички Обекти. Историята от Phase2 потвърждава
Test Lab/ROCK/ESP. Не се създава нов owner акаунт или организация. Keycloak
вече изпраща през Mailgun API с BCC; предишното SMTP изискване е грешно и е
премахнато. Допълнителното глобално право и внедряването още предстоят.

## Separate-realm onboarding staged / Подготвено провизиране по realm — 2026-09-24

BG: Глобалният администратор остава в пилотния `gridex`. Backend добавя
opt-in поток за отделен OpenRemote realm, идентичност, покана и приемане;
миграция 012 е само за състоянието на процеса. Няма реално прилагане,
включване, имейл или нова организация. Изискват се
dedicated master client и активиране на проверения owner subject,
backup/миграция и реални тестове; `OpenRemoteClient` още няма per-realm Asset
service access. Не обявявай production готовност.

EN: Platform admin remains in pilot `gridex`. Opt-in backend flow stages
separate OpenRemote realm, identity, invitation and acceptance; migration 012
stores only workflow state. No live activation, mail or organisation yet.
Dedicated master client, verified owner subject activation,
backup/migration and real tests remain; managed Asset
access is still pilot-realm-only. Do not claim production readiness.

## Owner realm decision / Решение за realm — 2026-09-24

BG: Одобрен е ОТДЕЛЕН OpenRemote realm за всяка клиентска организация;
`gridex` остава пилотен, не общ. Без промяна без изрично одобрение.
Multi-realm входът и провизирането/приемането на първия администратор остават
незавършени; глобалната покана не е активна.

EN: One separate OpenRemote realm per customer organisation is owner-approved;
`gridex` remains the pilot. No architectural change without explicit approval.
Multi-realm onboarding/login is unfinished; global invitation remains inactive.

## Organisation invitations / Покани за организации — 2026-09-24

BG: Поканите за член на съществуваща организация вече отказват права за Обект,
който изпращащият администратор не управлява — преди Keycloak/Mailgun и при
приемане. 4 целеви теста минават. Подготвена, но празна настройка
`GRIDEX_PLATFORM_ADMIN_SUBJECTS` в единния `.env`; собственикът още няма
активирано глобално право. Потокът за нова организация НЕ е готов и НЕ е
внедрен. Изборът е направен (отделни realm-и); сега са нужни
provisioning, acceptance, audit, rollback и реален тест. Детайли в
`docs/ORGANISATION_INVITATION_PLAN.md`.

EN: Existing member invitations now check exact inviter Site grants before
external effects and at acceptance. Four focused tests pass. Platform-admin
subject setting is staged but empty; no owner privilege is activated. The
new-organisation flow is not implemented or deployed, pending per-realm
end-to-end provisioning/acceptance/audit tests.

## All-event email opt-in / Включване на мейли за всички събития — 2026-09-24

EN: Owner clarified one persistent per-user opt-in for ALL future event types,
off by default. Only heartbeat outage events are wired today; future producers
must use the same consent and access checks. Implemented general
`/api/v1/me/email-notifications` endpoint, verified-email subscription,
per-user/incident delivery deduplication and OpenRemote link check. Additive
migrations 010/011 were applied after private backups. No subscriptions or
mail exist yet. API/worker and general endpoint running; local unauthenticated
probe returned 401. Frontend PR #45 merged and Pages deployed. Verify real owner
session and non-destructive outage. See HANDOFF.

BG: Собственикът уточни един постоянен opt-in за ВСИЧКИ бъдещи видове събития,
изключен по подразбиране. Засега реално е свързан само heartbeat; бъдещите
източници трябва да ползват същото съгласие и проверки. Реализирани са общ endpoint
за потвърден имейл, deduplication по човек/инцидент и OpenRemote link проверка.
Миграции 010/011 са приложени след частни архиви. Няма абонаменти или мейли.
API/worker и общият endpoint работят; backend PR #32/#33 са в main;
локална заявка без вход върна 401.
Frontend PR #45 е слят и Pages е публикуван. Следва реален owner тест.
Виж HANDOFF.

## Six ROCK system metrics verified / Шест ROCK показателя потвърдени — 2026-09-24

Supersedes the five-metric/CPU-pending entry below. Fresh physical ROCK CPU
temperature is stored in OpenRemote TimescaleDB; a separate OpenRemote API
read returned 21 points/hour and latest 52.083 °C at check. All six system
metrics now traverse MQTT/backend/history. Frontend PR #42 is publicly
deployed, but owner-browser rendering and cross-owner denial are unverified.
No control or MODBUS writes were enabled.

Заменя по-стария статус за пет показателя/чакаща CPU стойност. Прясна CPU
температура от физическия ROCK е записана в OpenRemote TimescaleDB; отделна
OpenRemote API заявка върна 21 точки/час и последна 52.083 °C при проверката.
И шестте показателя минават през MQTT/backend/history. Frontend PR #42 е
публикуван, но показването при owner вход и отказът за чужд собственик не са
проверени. Без активирани control или MODBUS записи.

## ROCK live history status / Статус на реалната история — 2026-09-24

Five physical ROCK system metrics are reaching the existing OpenRemote
Timescale datapoint table through MQTT and the backend outbox; repeated
read-only counts increased from 15 to 24 each. Missing restricted history-
writer links on five new OpenRemote Assets caused 403 retries; repaired via
OpenRemote API with validated private backup `rock-history-writer-OSimep`.
Provisioning now verifies/grants those links and preserves other Sites'
bindings. CPU temperature has no live datapoints yet. External authenticated
Devices UI and longer runtime stability are unverified. See HANDOFF top entry.

Пет реални ROCK системни показателя вече стигат до OpenRemote Timescale през
MQTT и backend outbox; броят им нарасна от 15 до 24. Липсващите връзки на пет
Assets към ограничения writer причиняваха 403; поправени през OpenRemote API
с проверен частен backup `rock-history-writer-OSimep`. Provisioning вече ги
проверява и пази binding-ите на другите Обекти. CPU температура още няма
реални записи. Външният потребителски UI и дълга стабилност не са потвърдени.

## ROCK system telemetry implementation prepared / Подготвена системна телеметрия — 2026-09-23

Backend now validates an allowlisted `/system/telemetry` MQTT contract, relays
accepted samples through the durable outbox to OpenRemote datapoints, and exposes
authorized `GET /api/v1/sites/{siteId}/history` for the Devices UI. ROCK Pi image
code can publish CPU temperature, uptime, load1, available memory, data free
space and journal size; it is gated by `GRIDEX_SYSTEM_TELEMETRY_ENABLED=0` in the
example configuration and does not change control/MODBUS or Ethernet. Frontend
Devices shows the latest OpenRemote-recorded values without Grafana. Physical
activation, asset bindings and real-data acceptance remain a deployment gate.

Подготвена е allowlist MQTT `/system/telemetry`, устойчив relay към OpenRemote
datapoints и защитен history API за „Устройства“. ROCK Pi може да изпраща CPU
температура, uptime, load1, свободна RAM, свободно пространство и journal size;
примерът е изключен до провизиране и не променя control/MODBUS/Ethernet. GrideX
показва последните записани стойности без Grafana. Физическото включване,
binding-ите и приемането с реални данни остават deployment gate.

## External Manager runtime update / Runtime външен Manager — 2026-09-22

Scoped public-auth `/manager/` proxy + existing openremote client callbacks
applied; rollback public-manager-V36M4o. Read-oriented REST surface, no new roles.
Three generator tests/local TLS route tests/local master gate pass. The canonical
nginx template now retains the Manager surface for future deployments. Owner
confirmed external Manager works; authenticated assets/WebSocket/session and
cross-owner evidence remain separate acceptance work. Two synthetic master bootstrap JSON responses
are not master upstream exposure. Preserve runtime overlay during future proxy
deployment; integration into normal renderer pending. See newest HANDOFF entry.

Приложени са ограниченият public-auth `/manager/` proxy и callbacks за openremote;
rollback public-manager-V36M4o. REST за преглед, без нови роли. Трите generator
теста/local TLS маршрути/local master проверка минаха. Каноничният nginx template
вече запазва Manager повърхността при бъдещи deployments. Собственикът потвърди,
че външният Manager работи; отделните assets/WebSocket/session и cross-owner
доказателства предстоят. Двата синтетични master bootstrap JSON не излагат
master upstream. Виж най-новия HANDOFF запис.

## External Manager decision / Решение за външен Manager — 2026-09-22

Approved: existing public auth origin + `/manager/?realm=gridex`, existing
certificate/443; replaces the separate `or` hostname proposal. Documentation only,
not deployed/tested. Next: inspect Manager paths, prepare a minimal proxy allowlist
and scoped OIDC callbacks, then security and real external browser acceptance.
Preserve local master, public gridex issuer, asset permissions and private admin/
health/metrics. See the dated external Manager entry in HANDOFF.md; do not mark
the URL active or introduce a new DNS/certificate requirement for this approach.

Одобрено: текущият публичен auth адрес + `/manager/?realm=gridex`, съществуващи
сертификат/443; заменя предложението за отделен `or` hostname. Само документация,
без внедряване/тестове. Следват проверка на Manager маршрутите, минимален proxy
allowlist и ограничени OIDC callbacks, security и реално външно browser приемане.
Пази local master, public gridex issuer, asset правата и непубличните admin/
health/metrics. Виж записа за външен Manager в HANDOFF.md; не обявявай URL за
активен и не въвеждай ново изискване за DNS/сертификат за този подход.

## Publication confirmed / Публикация потвърдена — 2026-09-20

Owner approved PR #40 merge; merged as bdefa64c283d37ba25f500d191af2ecfb52ea7d2.
Frontend quality passed on reviewed head db8a5c1. Main Pages run 35536017627
SUCCEEDED. Public release.json and /devices/ HTML both return bdefa64, including
main-AwkwdVhj.js. This supersedes the branch-protection blocker below; protections
were not changed. Backend PR #32 remains separate, not merged by this approval.
No new runtime/auth/device changes this turn. Owner's real authenticated browser
acceptance and physical temperature remain unverified; do not equate public
bundle verification with a completed personal login/device telemetry test.

Собственикът одобри merge на PR #40; слят е като bdefa64c283d37ba25f500d191af2ecfb52ea7d2.
Frontend quality мина за проверения head db8a5c1. Main Pages run 35536017627 е
УСПЕШЕН. Публичните release.json и /devices/ HTML връщат bdefa64 и bundle
main-AwkwdVhj.js. Това отменя публикационния блокер по-долу; защитите са запазени.
Backend PR #32 е отделен и не е сливан с това одобрение. Без нови runtime/auth/
device промени в този ход. Реалното owner browser приемане и физическата
температура още не са потвърдени; публичен bundle не доказва личен вход/телеметрия.


## Publication gate / Публикационен блокер — 2026-09-20

Backend a58aebf is pushed in PR #32 and deployed (381dee9a89bb); existing frontend
already receives OR-backed /sites and /hardware without requiring a new bundle.
Frontend 38295b4 is pushed in PR #40. Pages run 35535292127 built successfully
but environment protection REJECTED deployment from feat/routes-session-restoration.
No protection settings changed; no merge performed. New frontend validation/error
messages are NOT public yet. Need owner merge approval for PR #40, then verify
main Pages deployment and public revision. Real owner browser acceptance pending.

Backend a58aebf е в PR #32 и е внедрен (381dee9a89bb); текущият frontend вече
получава OR данни от /sites и /hardware и без нов bundle.
Frontend 38295b4 е в PR #40. Pages run 35535292127 build мина, но environment
защитата ОТКАЗА deployment от feat/routes-session-restoration. Защитата не е
променяна; няма merge. Новите frontend проверки/съобщения още НЕ са публични.
Нужно е owner одобрение за merge на PR #40, после проверка на main Pages
deployment и публичната ревизия. Реалното owner browser приемане предстои.


## OpenRemote-backed frontend inventory / Инвентар за frontend от OpenRemote — 2026-09-20

API DEPLOYED image 381dee9a89bb, private rollback api-inventory-8YeBtP.
GET /sites intersects current GrideX membership with OR user-linked Site assets;
names come from OR. GET /hardware verifies Site/gateway bindings, realm, parent
hierarchy and user-linked assets on every request; gateway name/model/role come
from OR. Local port/configuration data remain execution settings only.
No OR response -> 503; incomplete binding/ownership -> 409; no local-only fallback.
Existing heartbeat transport and configuration editing are unchanged.
Actual owner membership/OR data handler probe returns one accessible pilot and
two verified gateways. Identity was injected into an isolated local handler:
this is NOT a real owner browser/JWT login. No customer data published.
Frontend requires inventorySource=openremote; unavailable/unprovisioned states
hide stale inventory while preserving the session. No menu/layout changes.
Tests: 48 API, 22 frontend unit/render, 4 browser fixture flows PASS. Includes
deep link/refresh/expiry, ownership, no-battery BG/EN, inventory outage/recovery.
Lint has zero errors (two pre-existing image warnings); Pages/RSC builds pass.
Local master auth gate passes; forced-local trusted TLS public issuer/master
denial pass. Normal-DNS external ingress probes from Mac time out; external
owner browser login/expiry and physical temperature remain NOT verified.
Frontend publication result will be recorded after Pages deployment; backend
runtime already serves the compatible OR inventory contract to existing clients.
Next: owner browser acceptance, then generic provisioning/import/update guards;
do not treat this read integration as completion of all legacy write-path debt.

API е ВНЕДРЕН: 381dee9a89bb; частен rollback api-inventory-8YeBtP.
GET /sites пресича текущото GrideX членство с OR Site assets, свързани към
потребителя; имената идват от OR. GET /hardware проверява Site/gateway bindings,
realm, родителите и потребителските връзки при всяка заявка; имена/модели/роли
идват от OR. Локалните портове/конфигурация са само изпълними настройки.
OR отказ -> 503; непълен binding/собственост -> 409; без local-only fallback.
Heartbeat транспортът и редакцията на конфигурации са непроменени.
Пробата с реалните членство/OR данни връща пилотния Обект и два проверени шлюза.
Идентичността е подадена в изолиран локален handler — НЕ е реален owner browser/
JWT вход. Няма публикувани клиентски данни.
Frontend изисква inventorySource=openremote; при отказ/непровизиран ресурс
скрива стария инвентар, без да прекратява сесията. Без промени в меню/оформление.
Минават: 48 API, 22 frontend unit/render и 4 browser fixture сценария, включително
deep link/refresh/expiry, права, BG/EN без батерия и OR отказ/възстановяване.
Lint е без грешки (две стари image предупреждения); Pages/RSC build минава.
Local master auth проверките минават; forced-local trusted TLS public issuer и
забраната за master минават. Normal-DNS ingress от Mac е timeout; външен owner
browser вход/expiry и физическа температура НЕ са потвърдени.
Frontend публикацията ще се запише след Pages deployment; backend вече обслужва
съвместимия OR inventory договор и за текущите клиенти.
Следва owner browser приемане, после общи provisioning/import/update защити.
Това read интегриране не приключва дълга по старите write пътища.


## Pilot inventory reconciled / Пилотен инвентар съгласуван — 2026-09-20

DEPLOYED via supported OpenRemote APIs: pilot Site -> ROCK -> ESP, with the
existing temperature asset reparented under ROCK (same ID/history writer).
All four assets have verified owner links. Owner lacked OR read:assets: granted
that role with restricted_user, NOT unrestricted asset/admin writes. Existing
GrideX administrator membership unchanged. New tokens may be needed to see roles.
Site binding and two gateway bindings are projections of verified OR resources
(migration 009), not independently provisioned inventory. No physical activation,
Ethernet, certificates, MQTT configuration or BESS control changes.
Private backups: inventory-or-XXk1AE before asset creation; inventory-or-ypRcM2
before owner role assignment. Both database dumps passed pg_restore --list;
OR/owner snapshots are private. Final read-back: inventory-or-dHQvbb.
A partial SQL audit failure was corrected; retry reused the same OR IDs.
Eight verification tests + 37 API regression tests PASS; live snapshot validates
hierarchy, owner links, bindings and history writer restricted to its one asset.
Sandbox HTTP tests initially failed EPERM; approved local-port rerun passed.
NOT claimed: owner browser acceptance, physical temperature receipt, or generic
UI/import provisioning enforcement. Those remain pending under the canonical
backend plan. Do not resume local-only bootstrap scripts. Documentation rules
published in backend PR #32, frontend PR #40 and edge PR #20; not merged here.

ВНЕДРЕНО през OpenRemote API: пилотен Обект -> ROCK -> ESP; съществуващият
температурен asset е преместен под ROCK със същия ID/history writer.
Проверени са връзките на четирите assets към собственика. Липсващото OR
read:assets право е добавено с restricted_user, БЕЗ неограничени asset/admin
записи. GrideX администраторското членство е запазено. За новите роли може да
е нужен нов token. Site binding и двата gateway bindings (миграция 009) са
проекции на потвърдени OR ресурси, не отделно провизиран инвентар.
Без физическо активиране, Ethernet, сертификати, MQTT настройки или BESS промени.
Частни backups: inventory-or-XXk1AE преди assets и inventory-or-ypRcM2 преди
owner ролите; двата database dump-а са проверени с pg_restore --list.
OR/owner snapshots са частни; последна проверка inventory-or-dHQvbb.
Поправен е частичен SQL audit отказ; повторението използва същите OR IDs.
8 verification + 37 API regression теста МИНАВАТ; реалният snapshot потвърждава
йерархия, owner links, bindings и writer само до неговия температурен asset.
Първият HTTP тест е блокиран от sandbox EPERM; разрешеното повторение минава.
НЕ са потвърдени: owner browser приемане, физическа температура и универсална
UI/import защита. Те остават задачи по backend плана. Без local-only bootstrap.
Правилата са публикувани в backend PR #32, frontend PR #40 и edge PR #20;
тук не са merge-вани.


## Strategic invariant: OpenRemote-only inventory / Стратегическо правило — 2026-09-20

Owner-confirmed: OpenRemote is the ONLY authoritative place for all operational
inventory, Sites, devices, gateways, sensors and resource relationships. This
applies equally to user actions through the frontend and Codex/operator actions
under owner instructions: create/provision/update resources through supported
OpenRemote APIs, normally orchestrated by the authorized GrideX backend. Never
bypass OpenRemote by SQL, import, scripts, browser storage or a second registry.
Do not expose administrative credentials in the frontend. No local-only resource
may be presented as provisioned. Require verified OR identity, hierarchy,
owner/realm access and durable bindings before success; outages and partial
failures stay pending/failed and must reconcile idempotently.
Local drafts, delivery queues and disposable read projections are allowed ONLY
as workflow data referencing OR or a pending request, never independent inventory.
Device configuration/NVS and certificates are execution artifacts, not a registry.
Keycloak identity and business records are separate concerns. Anonymous demo
fixtures remain explicitly synthetic, never registered customer/live inventory.
This decision supersedes conflicting older local-only provisioning instructions.
Preserve existing data and safety locks; reconcile legacy orphans with backup,
not blind deletion. Canonical plan: backend docs/OPENREMOTE_PROVISIONING_AUTHORITY.md.
Documentation is not runtime enforcement; migration and acceptance remain pending.

Потвърдено от собственика: OpenRemote е ЕДИНСТВЕНОТО основно място за целия
оперативен инвентар, Обекти, устройства, шлюзове, сензори и ресурсните им връзки.
Правилото важи еднакво за потребителя през frontend и за Codex/оператор по
инструкции на собственика: създаване/провизиране/обновяване през поддържаните
OpenRemote API, обичайно чрез GrideX backend с проверени права. Без заобикаляне
чрез SQL, import, скриптове, browser storage или втори регистър. Без admin тайни
във frontend. Local-only ресурс не се показва като провизиран. Успех изисква
проверени OR идентичност, йерархия, собственик/realm права и устойчив binding;
отказите остават pending/failed и се съгласуват идемпотентно.
Локални чернови, опашки и възстановими проекции за четене са допустими САМО като
данни за процеса с връзка към OR или чакаща заявка, никога независим инвентар.
Device конфигурации/NVS и сертификати са изпълними настройки, не регистър.
Keycloak идентичности и бизнес записи са отделни. Анонимното демо остава ясно
синтетично, не регистриран клиентски/live инвентар.
Решението отменя противоречащи стари инструкции за local-only provisioning.
Пази данните и safety locks; съгласувай наследените записи с backup, без сляпо
изтриване. Каноничен план: backend docs/OPENREMOTE_PROVISIONING_AUTHORITY.md.
Документацията не е runtime защита; миграцията и приемането предстоят.


2026-09-20: OpenRemote resource authority review documented in AGENTS/HANDOFF
and docs/OPENREMOTE_PROVISIONING_AUTHORITY.md. Local-only Site/gateway records
and incomplete OR hierarchy are migration debt. Runtime NOT changed; unified
provisioning, reconciliation and seven acceptance tasks remain pending.
2026-09-20: Правилото OpenRemote да е основен ресурсен регистър е записано в
AGENTS/HANDOFF и новия документ. Local-only Обект/шлюзове и непълната OR йерархия
са миграционен дълг. Runtime НЕ е променен; реализацията и приемането предстоят.

2026-09-20 17:43 UTC: issuer fix DEPLOYED (Manager 26d8f5d46e25); service query,
local auth and temporary PKCE pass. Owner-scoped temperature asset/restricted
writer and history worker 757c2c99dabc DEPLOYED, migration 008 backed up/applied.
37 API tests and isolated Timescale write/permission probe pass; probe removed.
Physical temperature NOT received: ROCK publisher update requires local access,
SSH refused. No frontend/physical success claim. Newest HANDOFF is authoritative.
2026-09-20 17:43 UTC: issuer fix ВНЕДРЕН; service query/local auth/PKCE минават.
Owner температурен asset/restricted writer/worker са ВНЕДРЕНИ; 008 с backup.
37 API теста и isolated Timescale/permissions probe минават; пробата е премахната.
Физическа температура НЯМА: нужен ROCK update, SSH отказан. Виж новия HANDOFF.

2026-09-20: Timescale history preparation, NOT deployed. Existing OR TimescaleDB
2.26.4 confirmed, zero measurement rows. Manager rejects public-issuer service
token; no auth bypass or runtime changes. See newest HANDOFF and
docs/TIMESCALE_DEVICE_HISTORY.md for concrete completion gates.
2026-09-20: подготовка за Timescale история, НЕ е внедрена. Налична OR TimescaleDB
2.26.4, нула измервания. Manager отказва служебния public-issuer token; няма
заобикаляне на auth или runtime промени. Виж най-новия HANDOFF и документа.

2026-09-20 07:19 UTC: owner-approved 365-day Remember Me APPLIED; API restart
gate DEPLOYED, image dd06bf203540 healthy. 31 tests and actual temporary PKCE
pass. Local auth/TLS isolation pass; normal-DNS public probes timeout. Owner
browser acceptance still pending; MQTT continues unchanged. See newest HANDOFF.
2026-09-20 07:19 UTC: одобреният 365-day Remember Me е ПРИЛОЖЕН; API restart
gate е ВНЕДРЕН, dd06bf203540 healthy. 31 теста и реален временен PKCE минават.
Local auth/TLS изолацията минава; normal-DNS public пробите са timeout. Остава
owner browser приемане; MQTT продължава непроменен. Виж последния HANDOFF.

PR #30 merged (801ec1d), runtime still unchanged. Safety review blocked 365-day
Remember Me helper before execution; explicit duration approval needed.
PR #30 е слят (801ec1d), runtime е непроменен. Safety review спря 365-day
Remember Me helper преди изпълнение; нужно е изрично одобрение на срока.

2026-09-20: session restart policy prepared; 31 tests pass, not deployed.
Remember Me real config is disabled; bounded persistent-session helper prepared.
2026-09-20: restart политиката е готова; 31 теста минават, не е внедрена.
Remember Me реално е изключено; готов е helper за дълготрайна ограничена сесия.

2026-09-20 06:11 UTC: PHYSICAL MQTT RECEIPT VERIFIED. ROCK/ESP observations
advance in PostgreSQL; ESP heartbeat 14216→14289. Deployed API reports both
online, worker zero restarts. Browser and offline/reboot acceptance still pending.
2026-09-20 06:11 UTC: РЕАЛЕН MQTT RECEIPT ПОТВЪРДЕН. ROCK/ESP пробите се обновяват
в PostgreSQL; ESP heartbeat 14216→14289. API: двете online, worker 0 рестарта.
Browser и offline/reboot приемането още предстоят.

2026-09-20: real pilot certificate/topic bindings enrolled; heartbeat worker
running/subscribed with zero restarts, no samples yet. Local ROCK activation
helper prepared; execution/physical receipt pending. See newest HANDOFF.
2026-09-20: реалните pilot cert/topic bindings са заведени; worker работи/subscribe,
0 рестарта, още няма проби. Local ROCK activation helper е готов за изпълнение;
физическото активиране/получаване предстои. Виж последния HANDOFF.

Latest deployment: heartbeat API image 14acc9c4a3ca healthy, real SQL reads pass,
zero samples; dirty activation code preserved and not deployed. MQTT LAN test
passes. Physical ROCK bootstrap and worker identity bindings remain blocked.
Последно внедряване: heartbeat API 14acc9c4a3ca healthy, SQL четене работи, 0
проби; dirty activation е запазен/невнедрен. LAN MQTT тестът минава. Остават
блокирани физически ROCK bootstrap и реалните identity bindings за worker.

Latest: migration 007 applied with private validated pg_dump archive; zero live
heartbeat records. MQTT/UI/sensor-profile specification added. ROCK authenticated
access missing; worker/API and physical activation pending. Runtime API uses a
different dirty worktree: preserve activation changes. See newest HANDOFF.

Последно: миграция 007 приложена с частен проверен pg_dump архив; 0 live heartbeat
записа. Добавена MQTT/UI/sensor-profile спецификация. Няма удостоверен ROCK достъп;
worker/API/physical activation предстоят. Runtime API е от друг dirty worktree;
запази activation промените. Виж последния HANDOFF.

2026-09-19: MQTT LAN-only TCP 8883 relay deployed; 6 relay tests and synthetic
mTLS/ACL tests pass. No Ethernet/router changes. Physical ROCK connection and
real identity binding still unproven; see docs/MQTT_LAN_PROXY.md and HANDOFF.
Public auth normal-DNS probe times out; forced-local TLS and denied routes pass.

2026-09-19: LAN-only TCP 8883 relay е внедрен; 6 теста и синтетичен mTLS/ACL тест
минават. Без Ethernet/router промени. Реална ROCK връзка/identity binding не са
доказани; виж docs/MQTT_LAN_PROXY.md и HANDOFF. Public auth normal-DNS е timeout;
forced-local TLS и отказът на защитени маршрути минават.

2026-09-19: per-Site private WireGuard and direct MQTT-mTLS explicitly approved.
Execution plan recorded in backend docs/PER_SITE_TRANSPORT_AND_ENROLLMENT.md;
12 TODO items, documentation-only publication, no live activation. See HANDOFF.

2026-09-19: изрично одобрени WireGuard-private и direct MQTT-mTLS по Обект.
Планът е в backend docs/PER_SITE_TRANSPORT_AND_ENROLLMENT.md; 12 TODO задачи,
само документална публикация, без live активиране. Виж HANDOFF.

Heartbeat feature prepared on feat/device-heartbeat: 30 Node tests pass.
Not deployed; follow docs/DEVICE_HEARTBEATS.md and latest HANDOFF. Real ROCK
MQTT receipt, PostgreSQL migration/integration and browser acceptance pending.

Heartbeat е подготвен във feat/device-heartbeat; 30 Node теста минават.
Не е внедрен; виж docs/DEVICE_HEARTBEATS.md и последния HANDOFF. Остават
реален ROCK MQTT receipt, PostgreSQL миграция/интеграция и browser приемане.

Device setup: selection → max two roles/peers → provisioning moved to Devices.
Admin-only versioned backend draft; no hardware activation. See latest HANDOFF.

Настройки: избор → до две роли/партньори → provisioning в Устройства.
Admin-only versioned backend чернова; без hardware активиране. Виж HANDOFF.

## Day-ahead strategy backlog / Задача за стратегия „ден напред“ — 2026-09-19

Recorded the owner requirement in both HANDOFF files: extend `price_arbitrage`
with frontend selection and backend net-profit optimization including cycle
wear, losses and fees. Planning only; no runtime or battery changes.
Next: agree cost units/versioned contract, implement and test in simulation.

Изискването е записано в двата HANDOFF файла: разширяване на `price_arbitrage`
с frontend избор и backend оптимизация на нетната печалба с износване,
загуби и такси. Само план, без runtime/батерийни промени.
Следва: единици за разходите/versioned договор, реализация и симулационни тестове.

## Device access protection / Защита на device достъпа

Implemented encrypted external vault, administrator-only API and write-only UI.
Backend deployed; frontend lint/build and 22 API tests pass. No real credential,
SSH or OTA operation performed. Browser publication/acceptance, master-key
backup/rotation, telemetry worker and OTA approval execution remain pending.
Full frontend tsc has existing unrelated errors; see HANDOFF.

Реализирани криптиран външен vault, admin-only API и write-only UI. Backend е
внедрен; frontend lint/build и 22 API теста минават. Няма реален credential,
SSH/OTA операция. Остават browser публикация/приемане, master-key backup/rotation,
telemetry worker и изпълнение на OTA одобрения. Пълният tsc има стари несвързани
грешки; виж HANDOFF.

## Test pair registration / Регистрация на тестовата двойка — 2026-09-19

Owner-authorized local test inventory now contains a commissioning Site and
two draft gateways (ROCK Pi E, ESP32 lab), assigned via organization admin.
Idempotent repeat verified. Sanitized demo example prepared; frontend lint/build
pass (two existing image warnings). No actual telemetry or device writes enabled.
See HANDOFF for remaining live integration and publication.

Одобреният локален тестов inventory съдържа commissioning Обект и два draft
gateway записа (ROCK Pi E, ESP32 lab) към администратора на организацията.
Повторният старт е проверен без дублиране. Обезличеният демо пример е подготвен;
frontend lint/build минават с две стари image предупреждения. Няма включени
реална телеметрия или device writes. Остатъчните стъпки са в HANDOFF.

## Proxy upstream correction / Корекция на proxy upstream — 2026-09-19

Live nginx had stale Docker IPs after recreation: auth reached API. Applied
dynamic Docker DNS and reloaded successfully; discovery/API/denied-route probes
pass. CORS unchanged. Password setup reported complete; fresh user login pending.

Live nginx пазеше стари Docker IP след recreation: auth стигаше API. Приложени
динамичен Docker DNS и успешен reload; discovery/API/blocked-route пробите минават.
CORS не е променян. Зададена парола според потребителя; новият вход предстои.

## Live email enrollment / Реална email регистрация — 2026-09-19

Deployed Keycloak 26.7.3 Mailgun REST provider with configurable BCC. One private
backend `.env` now replaces split inputs (private rollback retained). Initial
organization/admin membership and dedicated enrollment client provisioned; real
Keycloak registration email accepted, audit queued. Keycloak/API healthy,
device writes still off. API tests: 19 passed. User must personally confirm
delivery and finish email verification/password and browser login; these are
not yet proven. See newest HANDOFF entry and docs/MAILGUN_API.md; older blocker
entries below are historical, not the current deployment status.

Внедрен Keycloak 26.7.3 Mailgun REST provider с конфигурируем BCC. Единният частен
backend `.env` замени разделените входове, със запазен rollback. Създадени начална
организация/admin членство и отделен enrollment клиент; истинска регистрационна
покана е приета, audit е queued. Keycloak/API healthy, device writes изключени.
19 API теста преминават. Личното потвърждение на доставка, email/password и browser
вход предстои. Виж новия HANDOFF и docs/MAILGUN_API.md; старите blockers са история.

## Delivery test queued / Тестово писмо в опашката — 2026-09-19

Real owner-requested test email accepted by Mailgun as queued. Not a registration
or proof of inbox delivery. Enrollment disabled; no active enrollment client;
zero organizations. Need initial organization/role and Keycloak Mailgun HTTP
integration before first registration; no account created.

Реално поискано от собственика тестово писмо е прието в Mailgun опашката. Това
не е регистрация или доказана доставка в пощата. Enrollment е изключен, няма
активен enrollment клиент и организации. Нужни са начална организация/роля и
Keycloak Mailgun HTTP интеграция преди първата регистрация; няма създаден профил.

## Mailgun live API test / Реален Mailgun API тест — 2026-09-19

Replacement key and approved sending settings now read from the single private
backend `.env`. Provider test mode accepted the request and returned a message
ID. No real delivery; next: one explicitly requested delivery test, container
configuration consolidation and Keycloak email integration. No secret logged.

Замененият ключ и одобрените sending настройки се четат от единния частен
backend `.env`. Provider test mode прие заявката и върна message ID. Без реална
доставка; следва изрично поискан единичен delivery тест, обединяване на container
конфигурацията и Keycloak email интеграция. Няма записани тайни в логовете.

## Single configuration rule / Правило за една конфигурация — 2026-09-19

Recorded owner requirement in AGENTS.md and HANDOFF.md: one private backend
`.env`, no independently maintained service env files/Keychain settings.
Documentation only; current split runtime files still need consolidation and
Compose/test invocation updates. No secrets included or runtime changed.

Записано изискването на собственика в AGENTS.md и HANDOFF.md: един частен
backend `.env`, без самостоятелни service env/Keychain настройки. Само
документация; разделените runtime файлове още изискват обединяване и обновяване
на Compose/test командите. Без включени тайни или runtime промени.

## Mailgun API preparation / Mailgun API подготовка — 2026-09-19

Internal REST transport and Keychain-backed test CLI prepared; no arbitrary
public send endpoint. Mock tests verify region, test mode, tracking and errors.
Live test blocked by disclosed-key persistence denial. Next: replacement key,
provider test mode, DNS acceptance, one owner test and Keycloak email adapter.

Подготвени вътрешен REST транспорт и CLI с Keychain; без произволен публичен
send endpoint. Mock тестовете проверяват регион, test mode, tracking и грешки.
Реален тест е блокиран от отказа за запис на публикувания ключ. Следва заменен
ключ, provider test mode, DNS проверка, един owner тест и Keycloak email адаптер.

## Public auth transition / Публичен auth преход — 2026-09-18

Applied locally: public Keycloak hostname/proxy headers and matching API issuer/
CORS origin. Keycloak and API recreated cleanly and became healthy. Discovery
from the API network reports `https://auth.gridex.tech/auth/realms/gridex`.
The public restricted proxy/API ingress was independently reached over HTTPS;
only its permitted API/auth paths are public. Frontend source now starts OIDC
without a public health preflight and uses the public auth issuer.

Applied and verified: the interactive exact callback allow-list script completed
with the owner's Keycloak password; root, English and silent-SSO callbacks show
the login form, while a foreign callback is rejected. Still pending: browser
PKCE login/logout with a normal Gridex user, tenant/site authorization
acceptance, and frontend publication. The callback rollback snapshot is private
and the helper never emits the password.

Приложено локално: публично Keycloak hostname/proxy headers и съвпадащ API
issuer/CORS origin. Keycloak и API бяха пресъздадени чисто и са healthy.
Discovery от API мрежата отчита `https://auth.gridex.tech/auth/realms/gridex`.
Ограниченият public proxy/API ingress е достигнат независимо през HTTPS; публични
са само разрешените API/auth пътища. Frontend source стартира OIDC без public
health preflight и ползва публичния auth issuer.

Приложено и проверено: интерактивният скрипт за точния callback allow-list
завърши с Keycloak паролата на собственика; root, English и silent-SSO callbacks
показват login форма, а чужд callback се отказва. Предстоят browser PKCE
вход/изход с обикновен Gridex user, tenant/site authorization acceptance и
публикация на frontend. Callback rollback snapshot е частен и инструментът
никога не извежда паролата.

## Handoff consolidation / Обобщен handoff — 2026-09-16

Documentation-only: HANDOFF.md now contains six ordered remaining milestones,
owners, acceptance gates, certificate expiry/manual-renewal warning and exact
next action (private OIDC inspection, backup, configuration and local login QA).
Historical notes retained but superseded by its current queue. No runtime changes.
Validation: EN/BG semantic review, git diff --check; no runtime tests for this edit.

Само документация: HANDOFF.md съдържа шест подредени оставащи етапа, отговорници,
приемателни условия, срок/ръчно подновяване и точно следващо (частен OIDC преглед,
backup, настройки и локален login QA). Старите бележки са запазени като исторически.
Без runtime промени. Проверки: EN/BG смисъл и git diff --check; без runtime тестове.

## Trusted TLS installed / Доверен TLS инсталиран — 2026-09-16

Let's Encrypt DNS-01 succeeded for both approved API/auth hosts. Certificate
expires 2026-12-15; installed in private loopback proxy runtime, replacing TEST
certificate (backup retained). nginx -t and 8 route tests passed with normal
curl trust, no -k/custom CA. No public bind/router change. Keys remain outside Git.
MANUAL renewal only: no DNS hook configured; renewed files must also be copied
to proxy certs and nginx validated/reloaded. Next: OIDC hostname/API issuer,
frontend readiness and full login QA before public 443 activation.

Let's Encrypt DNS-01 мина за одобрените API/auth домейни. Сертификатът изтича
на 2026-12-15 и е поставен в частната loopback proxy среда вместо TEST сертификата
(запазен backup). nginx -t и 8 route теста минаха с нормално curl доверие, без
-k/частен CA. Няма public bind/рутер промяна. Ключовете са извън Git.
Подновяването е РЪЧНО, няма DNS hook; след него сертификатите трябва да се копират
и nginx да се провери/reload-не. Следва OIDC hostname/API issuer, frontend
readiness и пълен login QA преди публичен 443.

## HTTPS local verification / Локална HTTPS проверка — 2026-09-15

Restricted nginx running on loopback 14443 with private 7-day TEST certificate.
nginx -t passed; verified TLS with explicit certificate trust (no -k).
API me without token 401, gridex discovery 200, health/metrics/admin/master/
manager/traversal paths 404. Fixed tmpfs YAML quoting and read-only temp paths.
Public certificate NOT issued: awaiting owner's ACME email, then DNS TXT proof.
Next: ACME DNS-01, trusted cert installation and OIDC hostname commissioning.
No router ports, WireGuard, system trust store or existing services changed.

Ограничен nginx работи на loopback 14443 с частен 7-дневен ТЕСТОВ сертификат.
nginx -t мина; TLS проверен с изрично доверие към сертификата, без -k.
API me без token 401, gridex discovery 200; health/metrics/admin/master/manager/
traversal 404. Поправени tmpfs YAML и readonly temp paths. Публичен сертификат
НЕ е издаден: чакаме ACME имейл, после DNS TXT. Следва DNS-01, доверен сертификат
и OIDC hostname. Без промени по рутер, VPN, system trust или други услуги.

## Reboot recovery / Възстановяване след рестарт — 2026-09-15

Colima gridex restarted; existing backend containers recovered automatically.
Public api/auth DNS now resolves to the owner-confirmed address. Added user
LaunchAgent deploy/macos/tech.gridex.colima.plist for login startup; no root boot
service or automatic login. Reboot test pending. Next: TLS certificates and
restricted ingress commissioning; WireGuard remains disabled.

Colima gridex е стартиран; съществуващите backend контейнери се възстановиха.
Публичните api/auth DNS вече сочат към потвърдения адрес. Добавен потребителски
LaunchAgent deploy/macos/tech.gridex.colima.plist за старт при вход, не root boot
услуга/автоматичен login. Реален reboot тест предстои. Следва TLS/ограничен ingress;
WireGuard остава изключен.

## Public HTTPS / Публичен HTTPS — 2026-09-15

Current task: public API/auth ingress and GitHub Pages live login. Prepared
deploy/public-https templates and docs/PUBLIC_HTTPS_HANDOFF.md. Not deployed:
Colima stopped, DNS records absent, no public certificate/runtime test. Compose
schema and diff checks only. Next: restore runtime and obtain DNS/certificates,
then follow handoff before frontend publication. WireGuard remains inactive.

Задача: публичен API/auth и GitHub Pages live вход. Подготвени
deploy/public-https и docs/PUBLIC_HTTPS_HANDOFF.md. Не е внедрено: спрян Colima,
липсващи DNS записи/сертификат/runtime тест. Само Compose schema/diff проверки.
Следва runtime, DNS/сертификати и handoff преди frontend публикация. VPN е изключен.

## WireGuard preparation / WireGuard подготовка — 2026-09-15

Prepared dormant Compose scaffold, hub/router templates and bilingual selective
network plan in docs/WIREGUARD_ISOLATION_PREPARED.md. No runtime/network changes.
Activation intentionally blocked; kernel/image/UDP/firewall/relay tests pending.
Next action: wait for owner relocation confirmation and activation approval,
then perform the documented preflight. MQTT PR #22 is the parent dependency.

Подготвени неактивен Compose, hub/router шаблони и двуезичен план в
docs/WIREGUARD_ISOLATION_PREPARED.md. Без runtime/мрежови промени. Активирането
е блокирано; kernel/image/UDP/firewall/TCP тестове предстоят. Следва: потвърждение
за преместване и разрешение за активиране, после описаните проверки. Основа: PR #22.

## MQTT checkpoint / MQTT състояние — 2026-09-15

Implemented and deployed the isolated local Mosquitto mTLS stack. See
docs/MQTT_TLS_LOCAL.md. Per-site certificate identities and exact topic ACLs;
persistent data, restart policy, healthcheck and bounded container logs.
Live synthetic tests passed: trusted delivery, missing certificate/hostname
rejection, cross-site read/write denial, command denial and retained delivery
after broker restart. Fixed CA keyUsage for strict TLS validation. No secrets
or real inventory in Git. API/database and hardware were not changed here.
Next: enroll real gateway identities securely, establish Site Router VPN-only
access, then implement/test ingestion into PostgreSQL/OpenRemote. Broker tests
do NOT prove real device delivery or database ingestion. Earlier entries below
are historical checkpoints, not a fresh runtime audit.

Изолираният локален Mosquitto mTLS е реализиран и внедрен. Виж
docs/MQTT_TLS_LOCAL.md. Отделни сертификати и точни topic ACL по обект;
постоянни данни, restart policy, healthcheck и ограничени контейнерни логове.
Реални синтетични тестове минаха: доставка, отказ при липсващ сертификат/грешно
hostname, забрана за чуждо четене/запис и команди, retained доставка след
рестарт. Поправен CA keyUsage за строг TLS валидатор. Няма secrets или реален
inventory в Git. API/базата и хардуерът не са променяни в тази задача.
Следва: сигурно добавяне на реални gateway идентичности, достъп само през Site
Router VPN, после ingestion към PostgreSQL/OpenRemote. Broker тестът НЕ доказва
реална телеметрия или запис в базата. По-долните записи са исторически.

## Enrollment checkpoint / Регистрация — 2026-09-15

Implemented database-scoped authorization and invitation backend foundation.
16 tests passed; disposable PostgreSQL lifecycle test passed with fake email.
Docker image built. NOT deployed: safety review rejected live migrations/API
restart pending explicit owner approval. Active runtime remains previous version.
Next: approve local migrations 003/004 and API restart; provision dedicated
enrollment client/SMTP and frontend forms before enabling registration.
See docs/EMAIL_ENROLLMENT.md. No real email/browser registration demonstrated.

Добавена backend основа за покани и права от базата по организация/обект.
16 теста и PostgreSQL lifecycle тест със симулиран имейл минаха. Docker image
е билднат. НЕ е внедрено: защитната проверка отказа live миграции/API restart
без изрично одобрение. Активната среда е предходната версия. Следва одобрение
за локални миграции 003/004 и API restart; отделен enrollment клиент/SMTP и
frontend форми преди активиране. Виж docs/EMAIL_ENROLLMENT.md. Няма доказана
регистрация с реален имейл/browser.

## Local portal callback fix / Корекция на локалния вход — 2026-09-14

Fixed missing loopback 4173 callbacks and API origin; applied to local staging.
Regression checks: three exact callbacks return login forms; foreign host rejected.
API health 200. Full browser login, user membership and site rights remain pending.
Next: start a fresh login from the local portal. MQTT/TLS/WireGuard are deferred.

Добавени липсващите loopback 4173 callbacks и API origin; приложени локално.
Тестове: трите точни адреса връщат login форма; чужд host е отказан.
API health 200. Пълен browser вход, membership и права по обекти предстоят.
Следва нов вход от локалния портал. MQTT/TLS/WireGuard са отложени.

## Port update / Промяна на порт — 2026-09-14

OpenRemote endpoint changed to https://localhost:8443/ at owner's request.
OIDC/forwarded headers and callback settings updated together; databases
preserved. Browser certificate/login acceptance remains pending.

OpenRemote адресът е променен на https://localhost:8443/ по искане на
собственика. OIDC/forwarded headers и callbacks са обновени заедно; базите
са запазени. Browser certificate/login приемането предстои.

## Current authoritative checkpoint / Актуално състояние — 2026-09-14

Runtime and OIDC/API tenant tests implemented on feat/macos-linux-runtime.
See docs/MAC_RUNTIME_ACCEPTANCE.md for the complete current evidence matrix.
Real own-site 200 / foreign-site 404 / invalid-token 401 passed; temporary test
data removed. Owner confirmed Portainer container view. Browser login blocked
by certificate handoff; VPN, MQTT and backup/restore remain incomplete.
Next: browser certificate handoff and PKCE login/logout; do not claim complete.
User authorized review and merge of completed changes. No production approval.

Runtime и OIDC/API tenant тестове са внедрени във feat/macos-linux-runtime.
Актуалната матрица е docs/MAC_RUNTIME_ACCEPTANCE.md. Реални свой обект 200 /
чужд 404 / невалиден token 401 са успешни; временните данни са премахнати.
Собственикът потвърди Portainer изгледа. Browser вход чака certificate handoff;
VPN, MQTT и backup/restore не са завършени. Следва сертификат и PKCE вход/изход.
Собственикът разреши review/merge на готовите промени. Без production одобрение.

## Portainer checkpoint / Portainer проверка — 2026-09-14

Portainer CE 2.45.0 installed and listening on loopback HTTPS 9443. Owner must
complete certificate warning and initial admin setup; no credentials entered
by agent. UI container list not verified. See HANDOFF.md. Next: browser login
and real tenant authorization; VPN, MQTT and restore still pending.

Portainer CE 2.45.0 е инсталиран и слуша loopback HTTPS 9443. Собственикът
обработва certificate warning и първоначалния admin setup; агентът не е въвеждал
credentials. UI списъкът не е проверен. Виж HANDOFF.md. Следва browser вход и
реална tenant авторизация; VPN, MQTT и restore още предстоят.

## OIDC progress — 2026-09-14 / OIDC напредък

Created gridex realm via OpenRemote, portal PKCE client and API service client.
Granted only read:assets; real service-token Asset query succeeded (empty realm).
Temporary bootstrap client removed. Browser login/tenant acceptance pending.
Next: synthetic test user with membership, browser PKCE login and negative API
authorization tests. Keep writes disabled. Script: scripts/provision-mac-oidc.mjs.

Създадени gridex realm през OpenRemote, portal PKCE и API service клиент.
Дадено само read:assets; реална Asset заявка с service token мина (празен realm).
Временният bootstrap клиент е изтрит. Browser вход/tenancy още не са приети.
Следва synthetic потребител с membership, PKCE вход и отрицателни API auth
тестове. Записите остават забранени. Script: scripts/provision-mac-oidc.mjs.

## Latest runtime checkpoint / Последна runtime проверка

2026-09-14: branch `feat/macos-linux-runtime`. Six healthy containers and host
API health verified; 12 API tests passed; migrations 001/002 applied. See
`docs/MAC_RUNTIME_CHECKPOINT.md` for evidence, files and ordered remaining work.
Next: provision/test OIDC clients and tenancy; then TLS and restore acceptance.
WireGuard is not configured; no Site Router peer exists. Edge read-only checks
found journal ownership errors and an ESP Modbus response timeout. Earlier
not-installed checkpoint below is historical. Runtime work is not complete.

2026-09-14: branch `feat/macos-linux-runtime`. Шест healthy контейнера, API от
host, 12 успешни API теста; миграции 001/002 приложени. Доказателства и оставащи
задачи: `docs/MAC_RUNTIME_CHECKPOINT.md`. Следва OIDC/tenancy, после TLS/restore.
WireGuard не е конфигуриран; няма Site Router peer. Read-only Edge проверката
откри грешни journal права и ESP Modbus timeout. Старото състояние по-долу е
историческо. Runtime задачата още не е завършена.

## Active checkpoint — 2026-09-14 / Активно състояние

Current task: Mac/Linux compatibility research and durable handoff. Owner stopped
Windows experiments. Baseline origin/main 279745b; branch docs/macos-linux-handoff.
Completed: host inspection, registry ARM64 checks, Colima/CLI/Compose version
research, EN/BG docs and handoff. Modified: AGENTS.md, HANDOFF.md, CODEX_STATE.md,
README.md, docs/MAC_LINUX_HANDOFF.md. Validation: documentation diff and secret/
identifier review; no runtime tests. No software installed, no VM/containers
started. 0/6 implementation milestones complete. Known issues: OIDC token
endpoint, migration execution, staging override and all runtime/restore checks
pending. Next: install/verify Colima gridex ARM64 profile and implement isolated
staging in the next task; preserve the recovery backlog below.

Текущо: проучване за Mac/Linux и траен handoff. Windows експериментите са спрени.
Основа origin/main 279745b; branch docs/macos-linux-handoff. Готови: host проверка,
ARM64 metadata, Colima/CLI/Compose версии, EN/BG документация. Променени: AGENTS.md,
HANDOFF.md, CODEX_STATE.md, README.md, docs/MAC_LINUX_HANDOFF.md. Проверки: diff и
преглед за secrets/идентификатори; без runtime тестове. Няма инсталации или старт
на VM/контейнери. 0/6 implementation етапа готови. Остават OIDC token endpoint,
миграции, staging override, runtime/restore проверки. Следва: Colima gridex ARM64
профил и изолиран staging в следващата задача; recovery backlog по-долу се запазва.

## Previous recovery checkpoint / Предходно recovery състояние

## Current task

Document the planned recovery ingestion of the ROCK Pi local telemetry journal.
No recovery-worker source code is implemented by this task.

Документирай планирания recovery ingestion на local telemetry journal-а на ROCK
Pi. С тази задача не се имплементира source code за recovery worker.

## Completed

- Added the durable, repository-specific handoff entry for the coordinated Edge
  export and backend recovery-ingestion work.

- Добавен е трайният, специфичен за repository-то handoff запис за
  координираните Edge export и backend recovery-ingestion задачи.

## Remaining

- Agree the versioned export/acknowledgement contract with the Edge repository.
- Implement the idempotent PostgreSQL ingestion worker in a separate Pull
  Request, then prove recovery without any control command.

- Договори versioned export/acknowledgement договора с Edge repository-то.
- Имплементирай idempotent PostgreSQL ingestion worker в отделен Pull Request,
  после докажи recovery без control команда.

## Modified files

- `HANDOFF.md`
- `CODEX_STATE.md`
- `docs/integration-flow.md`
- `docs/TELEMETRY_JOURNAL_RECOVERY_V1.md`

## Tests

- Documentation-only change; `git diff --check` passed.

## Known issues

- No export, acknowledgement, replay or backend recovery worker exists yet.

## Next action

Create the coordinated Edge and backend implementation Pull Requests only after
the versioned record identity and acknowledgement contract are approved.

Създай координираните Edge и backend implementation Pull Request-и едва след
одобрение на versioned record identity и acknowledgement договора.

## Last updated

2026-09-13
