<div align="center">

<img src="assets/graphics/banner.jpg" alt="Tabriz Metro bilingual profile banner" width="100%">

<br>

<img src="assets/graphics/stats.jpg" alt="18 stations, 35 minutes, 62 pages, 28 tests, 16 media records, 8 agent skills" width="100%">

<br>

[سایت](https://metrotabriz.loc.cc) · [اپ اندروید](https://github.com/saliqeek/tabriz-metro) · [مخزن سایت](https://github.com/saliqeek/tabriz-metro-website) · [Iran Developer](https://ir-dev.ir/)

<br>

[فارسی](#fa) · [English](#en)

<br>

<img src="assets/graphics/divider.png" alt="" width="100%">

</div>

<a name="fa"></a>
<div dir="rtl">

# مترو تبریز — بستهٔ پروفایل گیت‌هاب

این پوشه یک بستهٔ خودبسنده برای صفحهٔ پروفایل گیت‌هاب است. همهٔ گرافیک‌ها، نمودارها، اسکرین‌شات‌ها و رکوردهای مجوز از دادهٔ واقعی پروژهٔ وب‌سایت مترو تبریز و اپ اندروید آن ساخته شده‌اند.

> **مهم:** این پروژه مستقل است و توسط سازمان حمل‌ونقل ریلی شهرداری تبریز یا شهرداری تبریز تأیید نشده است.

<a id="fa-index"></a>
## فهرست

- [دربارهٔ پروژه](#fa-project)
- [وب‌سایت](#fa-website)
- [صحنهٔ سه‌بعدی خط یک](#fa-3d)
- [خط یک و جدول حرکت](#fa-line1)
- [اپلیکیشن اندروید](#fa-app)
- [عکس‌های آرشیوی](#fa-photos)
- [فناوری و ساختار](#fa-stack)
- [JSON API](#fa-api)
- [آزمون و کیفیت](#fa-tests)
- [مجوز و اعتبار](#fa-license)
- [بازتولید بسته](#fa-regenerate)

<a id="fa-project"></a>
## دربارهٔ پروژه

| مورد | مقدار |
|---|---|
| سایت | <https://metrotabriz.loc.cc> |
| اپ اندروید | <https://github.com/saliqeek/tabriz-metro> |
| مخزن سایت | <https://github.com/saliqeek/tabriz-metro-website> |
| توسعه‌دهنده | [Iran Developer — سالار حویضری](https://ir-dev.ir/) |
| اپراتور خط | [سازمان حمل و نقل ریلی شهرداری تبریز](https://www.tabrizmetro.ir) |
| وضعیت | پروژهٔ فعال، مستقل، بدون تأیید رسمی اپراتور |

این بسته توان‌های زیر را نشان می‌دهد:

- طراحی محصول دوزبانه با پشتیبانی کامل از فارسی RTL و انگلیسی LTR
- مهندسی فرانت‌اند با Astro و خروجی کاملاً ایستا
- صحنهٔ سه‌بعدی تعاملی با Three.js و WebGL 2
- کار با دادهٔ واقعی جدول حرکت و ایستگاه‌ها
- آزمون واحد، آزمون مرورگر، بررسی نوع و مستندسازی فنی
- رعایت مجوزها، اعتبار رسانه‌ها و قواعد دقت اطلاعات

<a id="fa-website"></a>
## وب‌سایت

<table>
<tr>
<td>
<img src="assets/site/site-hero.jpg" alt="اسکرین‌شات واقعی از صفحهٔ نخست وب‌سایت مترو تبریز در پیش‌نمایش محلی" width="100%">
</td>
</tr>
<tr>
<td>
<sub>اسکرین‌شات واقعی از پیش‌نمایش محلی سایت. ساعت نمایشی به ۱۲:۳۰ پین شده تا نمای ثابت و قابل مقایسه باشد.</sub>
</td>
</tr>
</table>

ویژگی‌های اصلی سایت:

- ۶۲ صفحهٔ ایستای تولیدشده با Astro
- فارسی پیش‌فرض و راست‌به‌چپ؛ انگلیسی زیر مسیر `/en/`
- تم روشن و تاریک بدون ردیابی کاربر
- بدون بک‌اند، بدون دیتابیس، بدون حساب کاربری، بدون تبلیغ
- سرصفحه‌های امنیتی شامل CSP، `nosniff`، `frame-ancestors: none` و محدودسازی `Permissions-Policy`
- API ایستا به شکل JSON زیر `/api/v1/`
- دادهٔ خط یک از جدول حرکت منتشرشده کپی و اعتبارسنجی شده است

<a id="fa-3d"></a>
## صحنهٔ سه‌بعدی خط یک

<table>
<tr>
<td>
<img src="assets/site/scene-3d.jpg" alt="صحنهٔ سه‌بعدی Three.js از خط یک مترو تبریز" width="100%">
</td>
<td width="330">
<img src="assets/site/trains-card.jpg" alt="کارت نمای نزدیک قطار سه‌واگنی از صحنهٔ سه‌بعدی" width="300">
</td>
</tr>
<tr>
<td>
<sub>صحنهٔ تعاملی Three.js: دو ریل، سکو، گنتری نام ایستگاه، دهانهٔ تونل، پس‌زمینهٔ کاسه‌آجری و الگوی گره‌چینی.</sub>
</td>
<td>
<sub>کارت قطار: واگن سه‌بخشی با درب‌ها، بگی، چراغ‌ها، تابلوی مقصد و جزئیات بدنه.</sub>
</td>
</tr>
</table>

آنچه صحنه نشان می‌دهد:

- بازسازی شماتیک خط یک، نه مدل اندازه‌گیری‌شدهٔ مهندسی
- قطارها از روی جدول حرکت شبیه‌سازی می‌شوند؛ GPS زنده نیست
- دوربین با نسبت تصویر بوم تنظیم می‌شود تا کل خط در کادر جا بگیرد
- حرکت ماوس/لمس برای چرخش، انتخاب ایستگاه و تمرکز دوربین
- برنامه‌ریز مسیر با Dijkstra و لولهٔ طلایی مسیر انتخابی
- پشتیبانی از `prefers-reduced-motion`
- اگر WebGL 2 موجود نباشد، فهرست ایستگاه‌ها و برنامه‌ریز مسیر به‌عنوان جایگزین کار می‌کنند

<a id="fa-line1"></a>
## خط یک و جدول حرکت

<img src="assets/graphics/line1.png" alt="نمودار خط یک با ۱۸ ایستگاه دوزبانه، قطب سالار ملی و ساعات سرویس" width="100%">

<sub>نمودار از دادهٔ واقعی جدول حرکت و نام‌های دوزبانهٔ ایستگاه‌ها تولید شده است. قطب سالار ملی در جایگاه نهم مشخص است.</sub>

| # | ایستگاه | English | Hub |
|---:|---|---|---|
| 1 | ائل گؤلی | Eyl Goli | |
| 2 | سهند | Sahand | |
| 3 | امام رضا (ع) | Emam Reza | |
| 4 | خیام | Khayyam | |
| 5 | ۲۹ بهمن | 29 Bahman | |
| 6 | استاد شهریار | Ostad Shahriar | |
| 7 | دانشگاه | Daneshgah (University) | |
| 8 | آبرسان | Abrasan | |
| 9 | سالار ملی (قطب) | Salar Melli (Qotb) | بله |
| 10 | شهید بهشتی (ره) | Shahid Beheshti | |
| 11 | میدان ساعت | Meydan-e Sa'at | |
| 12 | میدان کهن | Meydan-e Kohan | |
| 13 | قونقا | Qonqa | |
| 14 | گازران | Gazran | |
| 15 | لاله | Laleh | |
| 16 | امام حسین (ع) | Emam Hossein | |
| 17 | شهید باکری | Shahid Bakri | |
| 18 | نور | Noor | |

| سرویس | فاصله | سفر به سمت نور | سفر به سمت ائل گؤلی | بازهٔ زمان | به‌روزرسانی |
|---|---:|---:|---:|---|---|
| روزهای عادی، شنبه تا پنجشنبه | ۱۵ دقیقه | ۶۰ | ۶۱ | ۰۵:۵۵ تا ۲۱:۱۵ | ۱۴۰۴/۰۶/۳۱ |
| جمعه و تعطیلات رسمی | ۱۶ دقیقه | ۴۹ | ۵۰ | ۰۷:۳۰ تا ۲۰:۴۴ | ۱۴۰۴/۰۳/۱۷ |

<sub>مختصات ایستگاه‌ها از OpenStreetMap گرفته شده و میدانی تأیید نشده است. زمان‌ها بر پایهٔ جدول منتشرشده هستند، نه ردیابی زنده.</sub>

<a id="fa-app"></a>
## اپلیکیشن اندروید

اسکرین‌شات‌های زیر مربوط به **اپلیکیشن اندروید مترو تبریز** هستند، نه وب‌سایت. اپ منبع اصلی داده‌ها، توکن‌های طراحی و بسیاری از رفتارهای محصول است.

<table>
<tr>
<td align="center">
<img src="assets/screenshots/fa-light-home.jpg" alt="خانهٔ اپ اندروید، فارسی روشن" width="200"><br>
<sub>خانه · فارسی · روشن</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-light-map.jpg" alt="نقشهٔ خط اپ اندروید، فارسی روشن" width="200"><br>
<sub>نقشهٔ خط · فارسی · روشن</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-light-timetable.jpg" alt="زمان‌بندی اپ اندروید، فارسی روشن" width="200"><br>
<sub>زمان‌بندی · فارسی · روشن</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/fa-light-trip.jpg" alt="برنامه‌ریز سفر اپ اندروید، فارسی روشن" width="200"><br>
<sub>برنامه‌ریز سفر · فارسی · روشن</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-light-stations.jpg" alt="فهرست ایستگاه‌های اپ اندروید، فارسی روشن" width="200"><br>
<sub>ایستگاه‌ها · فارسی · روشن</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-light-automations.jpg" alt="اتوماسیون‌ها و یادآورهای اپ اندروید، فارسی روشن" width="200"><br>
<sub>اتوماسیون · فارسی · روشن</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/fa-dark-home.jpg" alt="خانهٔ اپ اندروید، فارسی تاریک" width="200"><br>
<sub>خانه · فارسی · تاریک</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-dark-map.jpg" alt="نقشهٔ خط اپ اندروید، فارسی تاریک" width="200"><br>
<sub>نقشهٔ خط · فارسی · تاریک</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-dark-timetable.jpg" alt="زمان‌بندی اپ اندروید، فارسی تاریک" width="200"><br>
<sub>زمان‌بندی · فارسی · تاریک</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/fa-dark-trip.jpg" alt="برنامه‌ریز سفر اپ اندروید، فارسی تاریک" width="200"><br>
<sub>برنامه‌ریز سفر · فارسی · تاریک</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-dark-stations.jpg" alt="فهرست ایستگاه‌های اپ اندروید، فارسی تاریک" width="200"><br>
<sub>ایستگاه‌ها · فارسی · تاریک</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-dark-automations.jpg" alt="اتوماسیون‌ها و یادآورهای اپ اندروید، فارسی تاریک" width="200"><br>
<sub>اتوماسیون · فارسی · تاریک</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/en-light-home.jpg" alt="Home screen of the Android app, English light" width="200"><br>
<sub>Home · English · Light</sub>
</td>
<td align="center">
<img src="assets/screenshots/en-light-map.jpg" alt="Line map of the Android app, English light" width="200"><br>
<sub>Line map · English · Light</sub>
</td>
<td align="center">
<img src="assets/screenshots/en-light-timetable.jpg" alt="Timetable screen of the Android app, English light" width="200"><br>
<sub>Timetable · English · Light</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/en-dark-home.jpg" alt="Home screen of the Android app, English dark" width="200"><br>
<sub>Home · English · Dark</sub>
</td>
<td align="center">
<img src="assets/screenshots/en-dark-map.jpg" alt="Line map of the Android app, English dark" width="200"><br>
<sub>Line map · English · Dark</sub>
</td>
<td align="center">
<img src="assets/screenshots/en-dark-timetable.jpg" alt="Timetable screen of the Android app, English dark" width="200"><br>
<sub>Timetable · English · Dark</sub>
</td>
</tr>
</table>

<a id="fa-photos"></a>
## عکس‌های آرشیوی

عکس‌ها آرشیوی هستند و نمای لحظهٔ حاضر را نشان نمی‌دهند. هر عکس با نام سازنده، تاریخ، مجوز و لینک منبع ذکر شده است.

<table>
<tr>
<td align="center">
<img src="assets/photos/tabriz-metro-khayam-2018-1440.jpg" alt="قطار خط یک در حال خروج از ایستگاه خیام" width="300"><br>
<sub>خروج قطار از خیام — <a href="https://commons.wikimedia.org/wiki/File:Tabriz_Metro_2018.jpg">NicholasNCE</a>، ۳۰ سپتامبر ۲۰۱۸ — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
<td align="center">
<img src="assets/photos/tabriz-metro-ostad-shahriar-bridge-2015-960.jpg" alt="قطار مترو روی پل میان ۲۹ بهمن و استاد شهریار" width="300"><br>
<sub>پل استاد شهریار — <a href="https://commons.wikimedia.org/wiki/File:Tabriz_Metro_on_Bridge2.jpg">AmirAK</a>، ۳۱ اکتبر ۲۰۱۵ — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
<td align="center">
<img src="assets/photos/tabriz-metro-interior-2015-960.jpg" alt="داخل واگن مترو تبریز با صندلی‌های آبی" width="300"><br>
<sub>داخل واگن — <a href="https://commons.wikimedia.org/wiki/File:Tabriz_Metro.jpg">AmirAK</a>، ۲۵ اکتبر ۲۰۱۵ — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/photos/tabriz-metro-khayyam-platform-2015-960.jpg" alt="قطار خط یک کنار سکوی ایستگاه خیام" width="300"><br>
<sub>سکوی خیام — <a href="https://commons.wikimedia.org/wiki/File:Khayyam_Metro_Station2.jpg">AmirAK</a>، ۳۱ اکتبر 2015 — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
<td align="center">
<img src="assets/photos/tabriz-saat-tower-2014-960.jpg" alt="برج ساعت تبریز و میدان ساعت" width="300"><br>
<sub>برج ساعت — <a href="https://commons.wikimedia.org/wiki/File:Sa%27at_Tower.jpg">Ehsanurmia</a>، ۲ مه ۲۰۱۴ — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
<td align="center">
<img src="assets/photos/tabriz-blue-mosque-2012-960.jpg" alt="سر در و کاشی‌کاری مسجد کبود تبریز" width="300"><br>
<sub>مسجد کبود — <a href="https://commons.wikimedia.org/wiki/File:TabrizBlueMosque.jpg">Neeku Shamekhi</a>، ۲۳ مارس ۲۰۱۲ — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
</tr>
</table>

<sub>رکورد کامل مجوزها، SHA-256، متن جایگزین و تعهدات CC BY-SA در <a href="ATTRIBUTION.md">ATTRIBUTION.md</a> آمده است.</sub>

<a id="fa-stack"></a>
## فناوری و ساختار

| لایه | ابزار / نسخه | نقش |
|---|---|---|
| Framework | Astro `^7.5.3` | سایت کاملاً ایستا، ۶۲ صفحه |
| 3D | Three.js `^0.188.0` | صحنهٔ WebGL 2 خط یک |
| Type check | `@astrojs/check` `^0.9.12` | ۱۴۷ فایل، ۰ خطا |
| Unit tests | Vitest `^5.1.2` | ۲۸ تست در ۳ فایل |
| E2E tests | Playwright `^1.66.1` | ۴ اسپک مرورگری |
| Hosting | Wrangler `^4.177.0` | Cloudflare Workers static assets |
| Latin font | Manrope Variable `^5.3.2` | تایپوگرافی انگلیسی |
| Persian font | Vazirmatn | از مخزن اپ، SIL OFL 1.1 |

ساختار اصلی پروژهٔ سایت:

- `src/components/` اجزای Astro شامل V9، شبکهٔ سه‌بعدی، ایستگاه‌ها و جدول حرکت
- `src/scripts/` ۱۶ اسکریپت کلاینت شامل کنترلر سه‌بعدی و صحنهٔ Three.js
- `src/utils/` ۷ ماژول خالص برای جدول حرکت، قطارها، مسیر، نرمال‌سازی فارسی و API
- `src/i18n/fa/` و `src/i18n/en/` لایهٔ متن دوزبانه با تایپ مشترک
- `src/data/` جدول حرکت، مختصات ایستگاه‌ها، تعطیلات، بسته‌های سرویس و منشأ رسانه‌ها
- `public/api/v1/` خروجی JSON ایستا و OpenAPI 3.1
- `docs/` مستندات طراحی، مهندسی، پژوهش، رسانه، مجوز و گزارش‌های QA
- `.agents/skills/` ۸ مهارت عامل پروژه‌محور برای جهت‌سازی بصری، سه‌بعدی، motion، RTL، مجوز و QA

<a id="fa-api"></a>
## JSON API

API به‌صورت فایل‌های ایستای JSON زیر `/api/v1/` تولید می‌شود. هیچ کد سرور-side اجرا نمی‌شود.

| Endpoint | محتوا |
|---|---|
| `/api/v1/` | فهرست API، نسخه، تعداد خط و ایستگاه |
| `/api/v1/lines` | فهرست خطوط؛ فعلاً خط یک |
| `/api/v1/lines/1` | جزئیات خط یک، ایستگاه‌ها، جهتها و خلاصهٔ سرویس |
| `/api/v1/stations` | هر ۱۸ ایستگاه با شناسه، نام، مختصات و وضعیت قطب |
| `/api/v1/stations/<id>` | یک ایستگاه با حرکت‌های بعدی از جدول |
| `/api/v1/timetables` | هر دو نوع سرویس: فاصله، اولین/آخرین، تعداد سفر |
| `/api/v1/network` | گراف کامل: گره‌ها، یال‌ها و خطوط |
| `/api/v1/service-alerts` | بسته‌های سرویس و یادداشت‌های جاری |
| `/api/v1/config` | پیکربندی سایت، مخزن، ریلیزها، پشتیبانی و مجوز |
| `/api/v1/openapi` | مشخصهٔ OpenAPI 3.1 برای اندپوینت‌های بالا |

<a id="fa-tests"></a>
## آزمون و کیفیت

| لایه | ابزار | نتیجه |
|---|---|---|
| Type check | `astro check` | ۱۴۷ فایل، ۰ خطا |
| Unit tests | Vitest | ۲۸ تست پاس در ۳ فایل |
| E2E tests | Playwright | ۴ اسپک مرورگری |
| Build | Astro build | ۶۲ صفحهٔ ایستا |

تست‌های واحد این منطق را پوشش می‌دهند:

- نرمال‌سازی جست‌وجوی فارسی
- برنامه‌ریز مسیر Dijkstra
- موتور جدول حرکت و محاسبهٔ حرکت بعدی

قواعد دقت:

- زمان‌ها تخمین جدولی هستند، نه ردیابی زنده
- موقعیت قطارها در صحنهٔ سه‌بعدی از جدول شبیه‌سازی می‌شود
- مختصات ایستگاه‌ها از OSM است و میدانی تأیید نشده
- هیچ امتیاز، تعداد کاربر، نظر، جایزه، کرایه یا امکانات ایستگاه جعل نشده است
- لینک بازار تا تأیید عمومی‌شدن لینک رسمی پنهان می‌ماند

<a id="fa-license"></a>
## مجوز و اعتبار

| مورد | مجوز |
|---|---|
| کد وب‌سایت و گرافیک‌های اصلی این بسته | MIT |
| عکس‌های آرشیوی | CC BY-SA 4.0 با ذکر سازنده و لینک Commons |
| اسکرین‌شات‌های اپ و لوگوها | از مخزن اپ؛ مجوز خودشان حفظ می‌شود |
| فونت Vazirmatn | SIL Open Font License 1.1 |
| فونت Manrope | SIL Open Font License 1.1 |
| مختصات ایستگاه‌ها | © OpenStreetMap contributors، ODbL |
| دادهٔ جدول حرکت | از پوستر/جدول منتشرشدهٔ خط یک؛ رونویسی و اعتبارسنجی‌شده |

لینک‌ها:

- [LICENSE مخزن سایت](https://github.com/saliqeek/tabriz-metro-website/blob/main/LICENSE)
- [ATTRIBUTION.md این پوشه](ATTRIBUTION.md)
- [docs/assets/ASSET-CREDITS.md](https://github.com/saliqeek/tabriz-metro-website/blob/main/docs/assets/ASSET-CREDITS.md)
- [docs/assets/ASSET-LICENSES.md](https://github.com/saliqeek/tabriz-metro-website/blob/main/docs/assets/ASSET-LICENSES.md)

<a id="fa-regenerate"></a>
## بازتولید بسته

گرافیک‌های برداری و تصویری از دادهٔ پروژه تولید می‌شوند:

```bash
node profile/src/make-profile.mjs --graphics-only
```

این دستور بنر، نوار آمار، جداکننده و نمودار خط یک را از داده‌های واقعی سایت بازسازی می‌کند. فایل‌های منبع SVG در `profile/src/` هستند. اسکرین‌شات‌های سایت و اپ از پیش‌نمایش/ساخت محلی گرفته شده‌اند و به‌عنوان JPEG در `assets/` ذخیره شده‌اند.

</div>

<a name="en"></a>

<img src="assets/graphics/divider.png" alt="" width="100%">

<div dir="ltr">

# Tabriz Metro — GitHub Profile Package

This folder is a self-contained GitHub profile package. Every graphic, diagram, screenshot and licence record is built from the real Tabriz Metro website project and its Android app source data.

> **Important:** This is an independent project. It is not endorsed by the Tabriz Urban Railway Organization or Tabriz Municipality.

<a id="en-index"></a>
## Contents

- [About the project](#en-project)
- [Website](#en-website)
- [3D Line 1 scene](#en-3d)
- [Line 1 and timetable](#en-line1)
- [Android app](#en-app)
- [Archival photos](#en-photos)
- [Stack and structure](#en-stack)
- [JSON API](#en-api)
- [Testing and quality](#en-tests)
- [Licence and attribution](#en-license)
- [Regenerate the package](#en-regenerate)

<a id="en-project"></a>
## About the project

| Item | Value |
|---|---|
| Website | <https://metrotabriz.loc.cc> |
| Android app | <https://github.com/saliqeek/tabriz-metro> |
| Website repo | <https://github.com/saliqeek/tabriz-metro-website> |
| Developer | [Iran Developer — Salar Havizri](https://ir-dev.ir/) |
| Line operator | [Tabriz Urban Railway Organization](https://www.tabrizmetro.ir) |
| Status | Active, independent, not officially endorsed |

This package demonstrates:

- Bilingual product design with full Persian RTL and English LTR support
- Front-end engineering with Astro and a fully static output
- Interactive 3D visualization with Three.js and WebGL 2
- Real transit timetable and station data handling
- Unit tests, browser tests, type checking and technical documentation
- Licence compliance, media attribution and accuracy rules

<a id="en-website"></a>
## Website

<table>
<tr>
<td>
<img src="assets/site/site-hero.jpg" alt="Real screenshot of the Tabriz Metro website home page from the local preview" width="100%">
</td>
</tr>
<tr>
<td>
<sub>Real screenshot from the local site preview. The displayed clock is pinned to 12:30 for a stable, comparable view.</sub>
</td>
</tr>
</table>

Main website features:

- 62 statically built pages with Astro
- Persian default RTL; English under `/en/`
- Light and dark themes without user tracking
- No backend, no database, no user accounts, no ads
- Security headers including CSP, `nosniff`, `frame-ancestors: none` and restricted `Permissions-Policy`
- Static JSON API under `/api/v1/`
- Line 1 data copied and validated from the published timetable

<a id="en-3d"></a>
## 3D Line 1 scene

<table>
<tr>
<td>
<img src="assets/site/scene-3d.jpg" alt="Three.js 3D scene of Tabriz Metro Line 1" width="100%">
</td>
<td width="330">
<img src="assets/site/trains-card.jpg" alt="Close-up 3-car train card from the 3D scene" width="300">
</td>
</tr>
<tr>
<td>
<sub>Interactive Three.js scene: two tracks, platforms, station name gantries, tunnel portals, brick-vault backdrop and girih ground pattern.</sub>
</td>
<td>
<sub>Train card: three-car consist with doors, bogies, lamps, destination board and body details.</sub>
</td>
</tr>
</table>

What the scene models:

- A schematic reconstruction of Line 1, not a surveyed engineering model
- Train positions simulated from the published timetable; not live GPS
- Camera framing derived from the canvas aspect ratio so the whole line fits
- Drag/touch orbit, station hover/click and camera focus
- Dijkstra route planner with a glowing gold route tube
- `prefers-reduced-motion` support
- Fallback station list and route planner when WebGL 2 is unavailable

<a id="en-line1"></a>
## Line 1 and timetable

<img src="assets/graphics/line1.png" alt="Line 1 schematic with 18 bilingual station names, Salar Melli hub and service hours" width="100%">

<sub>The diagram is generated from real timetable data and bilingual station names. Salar Melli is marked as the hub at position 9.</sub>

| # | Persian | English | Hub |
|---:|---|---|---|
| 1 | ائل گؤلی | Eyl Goli | |
| 2 | سهند | Sahand | |
| 3 | امام رضا (ع) | Emam Reza | |
| 4 | خیام | Khayyam | |
| 5 | ۲۹ بهمن | 29 Bahman | |
| 6 | استاد شهریار | Ostad Shahriar | |
| 7 | دانشگاه | Daneshgah (University) | |
| 8 | آبرسان | Abrasan | |
| 9 | سالار ملی (قطب) | Salar Melli (Qotb) | yes |
| 10 | شهید بهشتی (ره) | Shahid Beheshti | |
| 11 | میدان ساعت | Meydan-e Sa'at | |
| 12 | میدان کهن | Meydan-e Kohan | |
| 13 | قونقا | Qonqa | |
| 14 | گازران | Gazran | |
| 15 | لاله | Laleh | |
| 16 | امام حسین (ع) | Emam Hossein | |
| 17 | شهید باکری | Shahid Bakri | |
| 18 | نور | Noor | |

| Service | Headway | Trips to Noor | Trips to Eyl Goli | Time span | Updated |
|---|---:|---:|---:|---|---|
| Weekdays, Sat-Thu | 15 min | 60 | 61 | 05:55-21:15 | 1404/06/31 |
| Friday and public holidays | 16 min | 49 | 50 | 07:30-20:44 | 1404/03/17 |

<sub>Station coordinates come from OpenStreetMap and are not field-verified. Times are timetable-based, not live tracking.</sub>

<a id="en-app"></a>
## Android app

These screenshots are from the **Tabriz Metro Android app**, not the website. The app is the source of much of the product data, design tokens and behavior reused by the website.

<table>
<tr>
<td align="center">
<img src="assets/screenshots/fa-light-home.jpg" alt="Android app home screen, Persian light" width="200"><br>
<sub>Home · Persian · Light</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-light-map.jpg" alt="Android app line map, Persian light" width="200"><br>
<sub>Line map · Persian · Light</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-light-timetable.jpg" alt="Android app timetable, Persian light" width="200"><br>
<sub>Timetable · Persian · Light</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/fa-light-trip.jpg" alt="Android app trip planner, Persian light" width="200"><br>
<sub>Trip planner · Persian · Light</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-light-stations.jpg" alt="Android app stations list, Persian light" width="200"><br>
<sub>Stations · Persian · Light</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-light-automations.jpg" alt="Android app automations, Persian light" width="200"><br>
<sub>Automations · Persian · Light</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/fa-dark-home.jpg" alt="Android app home screen, Persian dark" width="200"><br>
<sub>Home · Persian · Dark</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-dark-map.jpg" alt="Android app line map, Persian dark" width="200"><br>
<sub>Line map · Persian · Dark</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-dark-timetable.jpg" alt="Android app timetable, Persian dark" width="200"><br>
<sub>Timetable · Persian · Dark</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/fa-dark-trip.jpg" alt="Android app trip planner, Persian dark" width="200"><br>
<sub>Trip planner · Persian · Dark</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-dark-stations.jpg" alt="Android app stations list, Persian dark" width="200"><br>
<sub>Stations · Persian · Dark</sub>
</td>
<td align="center">
<img src="assets/screenshots/fa-dark-automations.jpg" alt="Android app automations, Persian dark" width="200"><br>
<sub>Automations · Persian · Dark</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/en-light-home.jpg" alt="Android app home screen, English light" width="200"><br>
<sub>Home · English · Light</sub>
</td>
<td align="center">
<img src="assets/screenshots/en-light-map.jpg" alt="Android app line map, English light" width="200"><br>
<sub>Line map · English · Light</sub>
</td>
<td align="center">
<img src="assets/screenshots/en-light-timetable.jpg" alt="Android app timetable, English light" width="200"><br>
<sub>Timetable · English · Light</sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/screenshots/en-dark-home.jpg" alt="Android app home screen, English dark" width="200"><br>
<sub>Home · English · Dark</sub>
</td>
<td align="center">
<img src="assets/screenshots/en-dark-map.jpg" alt="Android app line map, English dark" width="200"><br>
<sub>Line map · English · Dark</sub>
</td>
<td align="center">
<img src="assets/screenshots/en-dark-timetable.jpg" alt="Android app timetable, English dark" width="200"><br>
<sub>Timetable · English · Dark</sub>
</td>
</tr>
</table>

<a id="en-photos"></a>
## Archival photos

The photos are archival and do not show the current state. Each image lists creator, date, licence and source.

<table>
<tr>
<td align="center">
<img src="assets/photos/tabriz-metro-khayam-2018-1440.jpg" alt="Line 1 train leaving Khayyam station" width="300"><br>
<sub>Khayyam departure — <a href="https://commons.wikimedia.org/wiki/File:Tabriz_Metro_2018.jpg">NicholasNCE</a>, 2018-09-30 — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
<td align="center">
<img src="assets/photos/tabriz-metro-ostad-shahriar-bridge-2015-960.jpg" alt="Metro train on the bridge between 29 Bahman and Ostad Shahriar" width="300"><br>
<sub>Ostad Shahriar bridge — <a href="https://commons.wikimedia.org/wiki/File:Tabriz_Metro_on_Bridge2.jpg">AmirAK</a>, 2015-10-31 — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
<td align="center">
<img src="assets/photos/tabriz-metro-interior-2015-960.jpg" alt="Interior of a Tabriz Metro carriage with blue seats" width="300"><br>
<sub>Carriage interior — <a href="https://commons.wikimedia.org/wiki/File:Tabriz_Metro.jpg">AmirAK</a>, 2015-10-25 — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
</tr>
<tr>
<td align="center">
<img src="assets/photos/tabriz-metro-khayyam-platform-2015-960.jpg" alt="Line 1 train along Khayyam station platform" width="300"><br>
<sub>Khayyam platform — <a href="https://commons.wikimedia.org/wiki/File:Khayyam_Metro_Station2.jpg">AmirAK</a>, 2015-10-31 — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
<td align="center">
<img src="assets/photos/tabriz-saat-tower-2014-960.jpg" alt="Saat Tower and Saat Square in Tabriz" width="300"><br>
<sub>Saat Tower — <a href="https://commons.wikimedia.org/wiki/File:Sa%27at_Tower.jpg">Ehsanurmia</a>, 2014-05-02 — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
<td align="center">
<img src="assets/photos/tabriz-blue-mosque-2012-960.jpg" alt="Portal and tilework of the Blue Mosque of Tabriz" width="300"><br>
<sub>Blue Mosque — <a href="https://commons.wikimedia.org/wiki/File:TabrizBlueMosque.jpg">Neeku Shamekhi</a>, 2012-03-23 — <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></sub>
</td>
</tr>
</table>

<sub>Full licence records, SHA-256 values, alt text and CC BY-SA obligations are in <a href="ATTRIBUTION.md">ATTRIBUTION.md</a>.</sub>

<a id="en-stack"></a>
## Stack and structure

| Layer | Tool / version | Role |
|---|---|---|
| Framework | Astro `^7.5.3` | Fully static site, 62 pages |
| 3D | Three.js `^0.188.0` | WebGL 2 Line 1 scene |
| Type check | `@astrojs/check` `^0.9.12` | 147 files, 0 errors |
| Unit tests | Vitest `^5.1.2` | 28 tests in 3 files |
| E2E tests | Playwright `^1.66.1` | 4 browser specs |
| Hosting | Wrangler `^4.177.0` | Cloudflare Workers static assets |
| Latin font | Manrope Variable `^5.3.2` | English typography |
| Persian font | Vazirmatn | From the app repo, SIL OFL 1.1 |

Main project structure:

- `src/components/` Astro components for V9, the 3D network, stations and timetable demos
- `src/scripts/` 16 client scripts, including the 3D controller and Three.js scene
- `src/utils/` 7 pure TypeScript modules for timetable, trains, routing, Persian normalization and API helpers
- `src/i18n/fa/` and `src/i18n/en/` typed bilingual content layer
- `src/data/` timetable, station geo data, holidays, service closures and media manifest
- `public/api/v1/` static JSON endpoints and OpenAPI 3.1
- `docs/` design, engineering, research, media, licence and QA documentation
- `.agents/skills/` 8 project-local agent skills for art direction, 3D, motion, RTL, licensing and visual QA

<a id="en-api"></a>
## JSON API

The API is pre-rendered as static JSON files under `/api/v1/`. No server-side code runs.

| Endpoint | Content |
|---|---|
| `/api/v1/` | API index, version, line count, station count |
| `/api/v1/lines` | Line list; currently Line 1 only |
| `/api/v1/lines/1` | Line 1 detail, stations, directions and service summary |
| `/api/v1/stations` | All 18 stations with id, names, geo and hub flag |
| `/api/v1/stations/<id>` | One station with next departures from the timetable |
| `/api/v1/timetables` | Both schedule types: headway, first/last, trip counts |
| `/api/v1/network` | Full graph: nodes, edges and lines |
| `/api/v1/service-alerts` | Current closures and notes |
| `/api/v1/config` | Site config, repo, releases, support and licence |
| `/api/v1/openapi` | OpenAPI 3.1 spec for the endpoints above |

<a id="en-tests"></a>
## Testing and quality

| Layer | Tool | Result |
|---|---|---|
| Type check | `astro check` | 147 files, 0 errors |
| Unit tests | Vitest | 28 passing tests in 3 files |
| E2E tests | Playwright | 4 browser specs |
| Build | Astro build | 62 static pages |

Unit tests cover:

- Persian search normalization
- Dijkstra route planning
- Timetable engine and next-departure calculation

Accuracy rules:

- Times are timetable estimates, not live tracking
- Train positions in the 3D scene are simulated from the published schedule
- Station coordinates are from OSM and are not field-verified
- No ratings, user counts, reviews, awards, fares or station facilities are invented
- The Cafe Bazaar link stays hidden until a verified public listing URL is provided

<a id="en-license"></a>
## Licence and attribution

| Item | Licence |
|---|---|
| Website code and original package graphics | MIT |
| Archival photos | CC BY-SA 4.0 with creator and Commons source links |
| App screenshots and logos | From the app repo; keep their own licences |
| Vazirmatn font | SIL Open Font License 1.1 |
| Manrope font | SIL Open Font License 1.1 |
| Station coordinates | © OpenStreetMap contributors, ODbL |
| Timetable data | Transcribed and validated from the published Line 1 schedule |

Links:

- [Website repo LICENSE](https://github.com/saliqeek/tabriz-metro-website/blob/main/LICENSE)
- [ATTRIBUTION.md in this folder](ATTRIBUTION.md)
- [docs/assets/ASSET-CREDITS.md](https://github.com/saliqeek/tabriz-metro-website/blob/main/docs/assets/ASSET-CREDITS.md)
- [docs/assets/ASSET-LICENSES.md](https://github.com/saliqeek/tabriz-metro-website/blob/main/docs/assets/ASSET-LICENSES.md)

<a id="en-regenerate"></a>
## Regenerate the package

The vector and raster graphics are generated from project data:

```bash
node profile/src/make-profile.mjs --graphics-only
```

This rebuilds the banner, stats bar, divider and Line 1 diagram from the website's real data. SVG sources live in `profile/src/`. Website and app screenshots were captured from local previews/builds and are stored as JPEGs in `assets/`.

</div>