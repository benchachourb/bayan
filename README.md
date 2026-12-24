<div align="center">

# بيان · Bayan

**افتح ملف CSV لترى إحصاءاته ورسمه**<br>
Explore a CSV file in the browser, without uploading it

[![Tests](https://github.com/benchachourb/bayan/actions/workflows/tests.yml/badge.svg)](https://github.com/benchachourb/bayan/actions/workflows/tests.yml)

### [▶ جرّبه الآن · Try it](https://benchachourb.github.io/bayan/)

<img src="docs/home.png" width="250" alt="اختيار الملف"> <img src="docs/stats.png" width="250" alt="الإحصاءات"> <img src="docs/chart.png" width="250" alt="الرسم">

</div>

## ماذا يفعل

| | |
|---|---|
| **إحصاءات** | لكل عمود: نوعه، والقيم الناقصة، وأصغر وأكبر قيمة والمتوسط |
| **رسم** | يجمع حسب عمود، بالعدد أو المجموع أو المتوسط |
| **تصفية وتصدير** | ابحث في الأسطر، ونزّل النتيجة CSV |
| **خصوصيتك** | الملف يُقرأ داخل المتصفح ولا يُرفع |

## In English

- Statistics for every column, and a count of duplicate rows.
- A chart grouped by any column: count, sum or mean.
- Filter the rows and export them; formulas are neutralised on export.
- Nothing is uploaded.

## كيف بُني · How it is built

Plain HTML, CSS and JavaScript with no build step and no library: the CSV parser is written here.

```text
index.html     الصفحة
src/app.js     الواجهة
src/data.js    قراءة CSV والإحصاءات
assets/        التصميم والخطوط
tests/         الاختبارات
```

## التشغيل · Run

```bash
python3 -m http.server    # http://localhost:8000
npm test                  # Node 22
```

The IBM Plex font is under the OFL; its licence is in `assets/fonts/`.
