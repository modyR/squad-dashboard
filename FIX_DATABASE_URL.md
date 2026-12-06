# إصلاح مشكلة DATABASE_URL

## الخطأ:
```
Error: P1013
The provided database string is invalid. An invalid argument was provided: 
Database must be defined in the connection string in database URL.
```

## الحل:

### 1. تحقق من Connection String في MongoDB Atlas

في MongoDB Atlas:
1. اذهب إلى **Clusters** 
2. اضغط على **Connect**
3. اختر **Connect your application**
4. انسخ Connection String

### 2. صيغة Connection String الصحيحة

يجب أن يكون connection string بهذا الشكل:

**لـ MongoDB Atlas (SRV):**
```
mongodb+srv://squad:<password>@cluster0.xxxxx.mongodb.net/squadlink?retryWrites=true&w=majority
```

**أو لـ MongoDB المحلي:**
```
mongodb://localhost:27017/squadlink
```

### 3. تحديث ملف `.env`

في مجلد `zayana-dashboard-main`، أنشئ أو حدث ملف `.env`:

```env
DATABASE_URL="mongodb+srv://squad:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/squadlink?retryWrites=true&w=majority"
```

**ملاحظات مهمة:**
- استبدل `YOUR_PASSWORD` بكلمة المرور الخاصة بك
- استبدل `cluster0.xxxxx.mongodb.net` بعنوان الـ cluster الخاص بك
- **اسم قاعدة البيانات** (`squadlink`) يجب أن يكون موجودًا قبل `?`
- إذا كان في كلمة المرور رموز خاصة مثل `@`, `#`, `:`, يجب أن ترمّزها (URL encode)

### 4. مثال على Connection String الصحيح

```env
DATABASE_URL="mongodb+srv://squad:MyP@ssw0rd@cluster0.abc123.mongodb.net/squadlink?retryWrites=true&w=majority"
```

### 5. بعد التحديث

1. أعد تشغيل الخادم:
   ```bash
   npm run dev
   ```

2. أو قم بتشغيل Prisma generate:
   ```bash
   npx prisma generate
   ```

### 6. التحقق من الاتصال

يمكنك اختبار الاتصال بقاعدة البيانات باستخدام:

```bash
npx prisma db pull
```

إذا نجح الأمر، يعني أن الاتصال يعمل بشكل صحيح.














