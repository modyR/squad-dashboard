# حل مشكلة Products

## المشاكل المحتملة:

1. **Prisma Client يحتاج إعادة توليد**
   - بعد تحديث Prisma Schema، يجب إعادة توليد Prisma Client
   - قم بتشغيل: `npx prisma generate`

2. **MongoDB Collection Names**
   - في MongoDB، Prisma يستخدم أسماء collections بصيغة الجمع
   - Category → `Category` collection
   - Color → `Color` collection  
   - Product → `Product` collection (وليس Products)

3. **التحقق من الاتصال بقاعدة البيانات**
   - تأكد من أن `DATABASE_URL` في ملف `.env` صحيح
   - تأكد من أن قاعدة البيانات متاحة

4. **معالجة الأخطاء**
   - تم تحديث الكود لعرض الأخطاء بشكل أفضل
   - تحقق من console في المتصفح والـ terminal لرؤية الأخطاء

## خطوات الحل:

1. تأكد من تحديث Prisma Client:
   ```bash
   cd zayana-dashboard-main
   npx prisma generate
   ```

2. تحقق من ملف `.env`:
   ```
   DATABASE_URL="mongodb://localhost:27017/your-database-name"
   ```

3. أعد تشغيل الخادم:
   ```bash
   npm run dev
   ```

4. جرب إضافة منتج جديد وتحقق من الأخطاء في console














