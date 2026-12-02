# DUCK

خمس ألعاب هروب جماعية على موقع واحد. كل لعبة قصة وتلات غرف وعدّاد:

- اجتماع كان ممكن يبقى إيميل
- The Last Game Show
- ممنوع إزعاج الفرعون
- لعنة الكاهن الأخير
- قضية اختفاء تورتة عيد الميلاد

العبوا هنا: https://abdelrahmanalhajs.github.io/office-escape/

English version: https://abdelrahmanalhajs.github.io/office-escape/en/

المصدر في `index.html` و `games/`. نسخة GitHub Pages في `docs/` وبتتبني بـ `./build.sh`.
لوحة النتايج المشتركة ودخول السباق من الموبايل شغالين في نسخة Claude بس.

النسخة الإنجليزية بتتبني من المصدر العربي بـ `python3 i18n/build_en.py` (الترجمات في `i18n/en/`).

الصوت: كل المؤثرات بتتولّد في المتصفح بـ Web Audio (مفيش ملفات صوت ولا ترخيص مطلوب)، واللوجو SVG جوه `index.html`. زرار الكتم تحت على الشمال/اليمين محفوظ في `localStorage` (`oe-mute`).
