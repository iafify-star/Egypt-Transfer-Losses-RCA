# نواقص التحويلات

داش بورد للعرض اليومي، بيقرا لايف من شيت Egypt Transfer Losses RCA، والأسامي والشيفتات من شيت الحضور.

**الريبو ده Public، فمفيهوش أرقام ولا أسامي ولا مفاتيح.** متكتبش المفتاح السري في أي ملف هنا.

## التركيب (مرة واحدة)

1. افتح https://script.google.com واعمل New project، والزق `apps-script/Code.gs`.
2. اختار `setup` ودوس Run ووافق على الصلاحيات. المفتاح السري هيظهر في الـ Execution log.
3. Deploy ← New deployment ← Web app. ‏Execute as: Me، و Who has access: Anyone. انسخ الرابط اللي بينتهي بـ `/exec`.
4. حط الرابط في `public/config.js`، أو اكتبه في الموقع أول مرة.
5. افتح الموقع واكتب المفتاح السري.

أي حد معاه المفتاح يقدر يشوف الأرقام والأسامي. لو اتسرب، شغّل `setup` تاني فيتعمل مفتاح جديد.

## الاستضافة

Cloudflare Workers، والملفات في `public/`، وأمر النشر `npx wrangler deploy`.
