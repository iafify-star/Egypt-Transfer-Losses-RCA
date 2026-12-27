# نواقص التحويلات

داش بورد للعرض اليومي، بيقرا لايف من شيت Egypt Transfer Losses RCA، والأسامي والشيفتات من شيت الحضور.

**الريبو ده Public، فمفيهوش أرقام ولا أسامي ولا مفاتيح.** متكتبش المفتاح السري في أي ملف هنا.

## البيانات جاية منين

| الجزء | المصدر |
|---|---|
| أرقام اليوم | Egypt Transfer Losses RCA |
| الناقص لآخر 3 أيام | [WH] Daily CPO EG، تاب Missing |
| تقييم السورترز | DASH BOARD STAGE، تاب Sort_Jobs، مع تاب Missing |
| تقييم البيكرز ومين عمل التوتات الضايعة | Minutes، عن طريق `userscript/losses-minutes.user.js` |
| الأسامي والشيفتات | Attendance – CAIID01 Warehouse |

## التركيب (مرة واحدة)

1. افتح https://script.google.com واعمل New project، والزق `apps-script/Code.gs`.
2. اختار `setup` ودوس Run ووافق على الصلاحيات. هيظهر في الـ Execution log مفتاحين: `KEY` للموقع و`WRITE_KEY` لسكريبت Minutes.
3. Deploy ← New deployment ← Web app. ‏Execute as: Me، و Who has access: Anyone. انسخ الرابط اللي بينتهي بـ `/exec`.
4. الرابط محطوط في `public/config.js`. لو عملت Deployment جديد، غيّره هناك.
5. ثبّت `userscript/losses-minutes.user.js` في Tampermonkey، ومن القايمة اختار "ربط بالموقع" وحط الرابط و`WRITE_KEY`.

أي حد معاه `KEY` يقدر يشوف الأرقام والأسامي. لو اتسرب، شغّل `setup` تاني فيتعمل مفاتيح جديدة.

## الاستضافة

Cloudflare Workers، والملفات في `public/`، وأمر النشر `npx wrangler deploy`.
