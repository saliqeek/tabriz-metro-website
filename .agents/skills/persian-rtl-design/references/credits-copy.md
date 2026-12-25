# Reference — Persian/English photo copy and bidi

## Approved wording (src/i18n/fa/media.ts, src/i18n/en/media.ts)

- Hero credit: «عکس: ایستگاه خیام، ۱۳۹۷ · NicholasNCE · CC BY-SA 4.0 · از ویکی‌مدیا کامنز»
- Hero archive note: «قطار در عکس واقعی است؛ عکس‌ها آرشیوی‌اند (۲۰۱۵ تا ۲۰۱۸) و ممکن است وضعیت امروز ایستگاه‌ها متفاوت باشد.»
- EN: “Photo: Khayam station, 2018 · NicholasNCE · CC BY-SA 4.0 · via Wikimedia Commons” / “The train in the photo is real; the photos are archival (2015–2018) and station conditions today may differ.”
- Essay label/title: «خط یک، از نزدیک» / «همان قطاری که می‌بینید، همان خطی که برنامه نشان می‌دهد»
- City label/title: «تبریز، شهر همین خط» / «از میدان ساعت تا مسجد کبود»
- Date pill: «آبان ۱۳۹۴» (fa); “Oct 2015” (en). Credit: «AmirAK · CC BY-SA 4.0 · Wikimedia Commons».
- Credits page title: «اعتبار عکس‌ها و مجوزها» / “Photo credits and licences”; footer link «اعتبار عکس‌ها و مجوزها» / “Photo credits”.

## Persian date formatting

- Credits page dates: `Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric', calendar: 'persian' })` — e.g. ۸ مهر ۱۳۹۷. The stored manifest date is Gregorian ISO (`2018-09-30`); the UI shows the Persian calendar in fa and the ISO date in en.
- Captions in copy use Persian month + year directly (آبان ۱۳۹۴, اردیبهشت ۱۳۹۳, فروردین ۱۳۹۱, مهر ۱۳۹۷).

## Bidi rules used in CSS

| Class | Rule |
|---|---|
| `.hero__photo-credit span:first-child` | `direction: ltr; unicode-bidi: isolate` (credit string starts with Latin text after “عکس:”) |
| `.photo-essay__credit` | block, `direction: ltr; unicode-bidi: isolate`, `text-align: right` in RTL |
| `.page-head__credit` | `direction: ltr; unicode-bidi: isolate`, `text-align: right` in RTL |
| `.credit-card__meta dd` (author/date) | `direction: ltr; unicode-bidi: isolate`; right-aligned in RTL |
| `.city-band__mosque figcaption` | `direction: ltr; unicode-bidi: isolate; text-align: center` |

Do not wrap whole mixed sentences in `dir="ltr"`; isolate only the Latin token/line. Keep `aria-hidden` decorative elements out of the text flow.

## Forbidden wording

- “live”, “real-time”, “current view”, “today's station” for archival photos or timetable estimates.
- “official”, “approved by Tabriz Municipality / Urban Railway Organization”.
- Invented photographer names, invented dates, invented counts.
