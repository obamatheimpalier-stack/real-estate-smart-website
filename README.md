# al-wakeel-realestate

## تشغيل المشروع

1.  تثبيت المكتبات:
    ```bash
    npm install
    ```

2.  تشغيل السيرفر المحلي:
    ```bash
    npm run dev
    ```

## ملاحظات المطور (Developer Notes)
- تم إضافة مفتاح API في `index.html` لغرض الفحص المحلي. يرجى إزالته عند الرفع للإنتاج (Production).
- التعامل مع المفتاح يتم عبر `geminiService.ts` بطريقة هجينة (Window + Process env).
