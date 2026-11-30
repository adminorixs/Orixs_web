# تحليل حركات المخزون (Stock Movement Analysis)

## ما الغرض منه
يعرض هذا التقرير ما جرى لكل منتج خلال فترة: بكم بدأت، وكم اشتريت وبعت وسوّيت ونقلت، وبكم انتهيت.

## قبل أن تبدأ
- سجّل حركات المخزون للفترة.

## طريقة الاستخدام
1. افتح **Finance > Stock Movement Analysis**.
2. اختر تاريخي **From** و**To**، وصفِّ حسب **Warehouse** و**Category**.
3. اضغط **Apply**.
4. اقرأ الجدول: **Product** و**Warehouse** و**Opening** و**Purchases In** و**Sales Out** و**Adjustments (Net)** و**Transfers (Net)** و**Closing**.
5. اضغط **Export** لتنزيل التقرير.

## مثال
في نوفمبر بدأ منتج بـ200 واشتريت 100 وبعت 150 وسوّيت ناقص 5، فأغلق عند 145.

## كيف يرتبط بالوحدات الأخرى
- يُبنى من **Stock Transactions**.
- استخدمه مع **Stock Levels** لتفهم سبب تغيّر كمية.

## نصائح ومشكلات شائعة
- "No stock movements up to the selected end date" تعني أنه لم يُسجَّل شيء؛ وسّع التواريخ.
- اضغط **Apply** بعد تغيير مرشح.
- قارن **Closing** مع **Stock Levels** للتأكد من تطابقهما.
