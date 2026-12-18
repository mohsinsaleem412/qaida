'use strict';
const $=s=>document.querySelector(s);
const LETTERS=[
['ا','الف','أَلِف','جوف سے (منہ کے اندر کی خالی جگہ)، مد والا الف؛ ہمزہ حلق کے آخر سے'],['ب','با','بَاء','دونوں ہونٹ مل کر'],['ت','تا','تَاء','زبان کی نوک اوپر کے دانتوں کی جڑ سے'],['ث','ثا','ثَاء','زبان کی نوک دانتوں کے کنارے سے، ہوا کے ساتھ'],
['ج','جیم','جِيم','زبان کا درمیان تالو سے'],['ح','حا','حَاء','حلق کے درمیان سے، صاف ہوا کے ساتھ'],['خ','خا','خَاء','حلق کے اوپر سے، خرخراہٹ کے ساتھ'],['د','دال','دَال','زبان کی نوک اوپر کے دانتوں کی جڑ سے، بھاری آواز'],
['ذ','ذال','ذَال','زبان کی نوک دانتوں کے کنارے سے، بھاری آواز'],['ر','را','رَاء','زبان کی نوک تالو کے قریب تھرکتی ہوئی'],['ز','زا','زَاي','زبان کی نوک دانتوں کے پیچھے، سیٹی جیسی آواز'],['س','سین','سِين','زبان کی نوک دانتوں کے پیچھے، صاف سیٹی'],
['ش','شین','شِين','زبان کا درمیان تالو سے، ہوا پھیل کر'],['ص','صاد','صَاد','سین جیسی مگر موٹی اور بھاری'],['ض','ضاد','ضَاد','زبان کا کنارہ اوپر کی داڑھوں سے، موٹی آواز'],['ط','طا','طَاء','تا جیسی مگر موٹی اور بھاری'],
['ظ','ظا','ظَاء','ذال جیسی مگر موٹی اور بھاری'],['ع','عین','عَيْن','حلق کے درمیان سے، دب کر'],['غ','غین','غَيْن','حلق کے اوپر سے، غرغراہٹ کے ساتھ'],['ف','فا','فَاء','اوپر کے دانت نیچے کے ہونٹ سے'],
['ق','قاف','قَاف','زبان کی جڑ تالو کے آخر سے، موٹی آواز'],['ك','کاف','كَاف','قاف سے تھوڑا آگے سے، ہلکی آواز'],['ل','لام','لَام','زبان کی نوک تالو سے'],['م','میم','مِيم','دونوں ہونٹ مل کر، ناک کی گونج کے ساتھ'],
['ن','نون','نُون','زبان کی نوک تالو سے، ناک کی گونج کے ساتھ'],['و','واو','وَاو','ہونٹ گول کر کے'],['ه','ہا','هَاء','حلق کے آخر سے، ہلکی ہوا'],['ء','ہمزہ','هَمْزَة','حلق کے آخر سے، جھٹکے کے ساتھ'],['ي','یا','يَاء','زبان کا درمیان تالو سے، نرمی سے']];
const L=(id,title,desc,body)=>({id,title,desc,body});
const ex=(ar,ur='',wide=false)=>({ar,ur,wide});
const rule=(h,p,ar='')=>({h,p,ar});

const TBL='ابتثجحخدذرزسشصضطظعغفقكلمنهوي'.split('');
const base=c=>c==='ا'?'أ':c;
const tbl=(marks)=>TBL.flatMap(c=>marks.map(m=>ex(base(c)+m)));
const tblPair=(a,b)=>TBL.flatMap(c=>[ex(base(c)+a),ex(base(c)+b)]);
const GROUPS=[
['قلقلہ والے','ق ط ب ج د','قُطْبُ جَدٍ'],
['حلقی حروف','ء ه ع ح غ خ','حلق سے نکلتے ہیں'],
['موٹے حروف','خ ص ض غ ط ق ظ','ہمیشہ موٹے پڑھے جاتے ہیں'],
['یرملون','ي ر م ل و ن','ادغام والے حروف'],
['سیٹی والے','ز س ص','سیٹی جیسی آواز'],
['ہم آواز حروف','س ـ ص، ت ـ ط، ذ ـ ز ـ ظ، ح ـ ه، ع ـ ء، ق ـ ك','فرق سن کر پہچانیں']];
let LESSONS=[
L('mufradat','مفردات','حروفِ تہجی، نام اور مخارج',{type:'letters',note:'ہر حرف پر دبائیں، آواز وہیں چلے گی، نیا صفحہ نہیں کھلے گا۔ ساتھ ساتھ دہرائیں۔'}),
L('murakkabat','مرکبات','ملے ہوئے حروف کی شکلیں',{type:'examples',note:'جب حروف آپس میں ملتے ہیں تو ان کی شکل بدل جاتی ہے۔ ہر مثال کو ہجے کر کے پڑھیں۔',items:[
ex('با','با'),ex('تا','تا'),ex('ثا','ثا'),ex('جا','جیم الف'),ex('حا','حا الف'),ex('خا','خا الف'),ex('دا','دال الف'),ex('را','را الف'),ex('سا','سین الف'),ex('شا','شین الف'),ex('عا','عین الف'),ex('فا','فا الف'),ex('قا','قاف الف'),ex('كا','کاف الف'),ex('لا','لام الف'),ex('ما','میم الف'),ex('نا','نون الف'),ex('ها','ہا الف'),ex('يا','یا الف'),
ex('بـ ـبـ ـب','با: شروع، درمیان، آخر',true),ex('عـ ـعـ ـع','عین: شروع، درمیان، آخر',true),ex('هـ ـهـ ـه','ہا: شروع، درمیان، آخر',true),ex('مـ ـمـ ـم','میم: شروع، درمیان، آخر',true),
ex('لا','لام الف'),ex('لأ','لام ہمزہ اوپر'),ex('لإ','لام ہمزہ نیچے'),ex('لآ','لام الف مد'),ex('لَا','لا'),ex('إِلَى','کی طرف'),
ex('ة','تا مربوطہ'),ex('ـة','آخر میں تا مربوطہ'),ex('مَدْرَسَة','مدرسہ'),ex('رَحْمَة','رحمت'),ex('جَنَّة','جنت'),
ex('أ','ہمزہ اوپر'),ex('إ','ہمزہ نیچے'),ex('ؤ','واو پر ہمزہ'),ex('ئ','یا پر ہمزہ'),ex('ء','اکیلا ہمزہ'),ex('آ','الف مد'),
ex('بت'),ex('ثب'),ex('جب'),ex('حب'),ex('خب'),ex('سب'),ex('شب'),ex('صب'),ex('عب'),ex('غب'),ex('فب'),ex('قب'),ex('كب'),ex('لب'),ex('مب'),ex('نب'),ex('هب'),ex('يب'),
ex('باب'),ex('بيت'),ex('نور'),ex('قلم'),ex('علم'),ex('كتب'),ex('كتاب'),ex('سلام'),ex('مسجد'),ex('مدرسة')]}),
L('muqattaat','حروفِ مقطعات','سورتوں کے شروع کے حروف',{type:'examples',note:'یہ حروف الگ الگ نام لے کر پڑھے جاتے ہیں، جیسے الم: الف، لام، میم۔',items:[
ex('الم','الف لام میم'),ex('المص','الف لام میم صاد'),ex('الر','الف لام را'),ex('المر','الف لام میم را'),ex('كهيعص','کاف ہا یا عین صاد'),ex('طه','طا ہا'),ex('طسم','طا سین میم'),ex('طس','طا سین'),ex('يس','یا سین'),ex('ص','صاد'),ex('حم','حا میم'),ex('حم عسق','حا میم، عین سین قاف'),ex('ق','قاف'),ex('ن','نون')]}),
L('harakat','حرکات','زبر، زیر، پیش',{type:'examples',note:'زبر َ اوپر، زیر ِ نیچے، پیش ُ اوپر چھوٹا واو۔ آواز مختصر رکھیں، کھینچیں نہیں۔',items:[...tbl(['َ','ِ','ُ']),
ex('بَ','با زبر بَ'),ex('بِ','با زیر بِ'),ex('بُ','با پیش بُ'),ex('تَ','تا زبر تَ'),ex('تِ','تا زیر تِ'),ex('تُ','تا پیش تُ'),ex('سَ','سین زبر سَ'),ex('سِ','سین زیر سِ'),ex('سُ','سین پیش سُ'),ex('قَ','قاف زبر قَ'),ex('قِ','قاف زیر قِ'),ex('قُ','قاف پیش قُ'),
ex('كَتَبَ','اس نے لکھا'),ex('عَلِمَ','اس نے جانا'),ex('سَمِعَ','اس نے سنا'),ex('حَسُنَ','وہ اچھا ہوا'),ex('قُرِئَ','پڑھا گیا'),ex('فُهِمَ','سمجھا گیا')]}),
L('tanween','تنوین','دو زبر، دو زیر، دو پیش',{type:'examples',note:'تنوین میں آخر میں نون کی آواز آتی ہے، جیسے بًا = بَنْ۔',items:[...tbl(['ً','ٍ','ٌ']),
ex('بًا','با دو زبر بَنْ'),ex('بٍ','با دو زیر بِنْ'),ex('بٌ','با دو پیش بُنْ'),ex('تًا','تا دو زبر تَنْ'),ex('تٍ','تا دو زیر تِنْ'),ex('تٌ','تا دو پیش تُنْ'),
ex('كِتَابًا','کتاب کو'),ex('قَلَمٍ','قلم کا'),ex('بَيْتٌ','ایک گھر'),ex('رَجُلًا','ایک آدمی کو'),ex('عِلْمٍ','علم کا'),ex('نُورٌ','روشنی')]}),
L('harakat-tanween','حرکات و تنوین مشق','ملی جلی مشق',{type:'examples',note:'اب حرکات اور تنوین ملا کر پڑھیں۔ پہلے ہجے کریں، پھر روانی سے پڑھیں۔',items:[
ex('سَمِعَ'),ex('كَرُمَ'),ex('حَسُنَ'),ex('عَلِمَ'),ex('كِتَابًا'),ex('قَلَمٍ'),ex('بَيْتٌ'),ex('نُورٌ'),ex('رَجُلًا'),ex('عِلْمٍ'),ex('فَهِمَ'),ex('شَرِبَ')]}),
L('madd','کھڑی حرکات و حروفِ مدہ','الف، واو، یا سے آواز کھینچنا',{type:'examples',note:'کھڑی زبر ٰ، کھڑی زیر ٖ اور الٹا پیش ٗ بھی مد کی آواز دیتے ہیں۔ مد میں آواز ایک الف کے برابر کھینچیں۔',items:[...tbl(['ٰ','ٖ','ٗ']),...TBL.filter(c=>!'اوي'.includes(c)).flatMap(c=>[ex(c+'َا'),ex(c+'ِي'),ex(c+'ُو')]),
ex('بٰ','کھڑی زبر'),ex('بٖ','کھڑی زیر'),ex('بٗ','الٹا پیش'),ex('بَا','با الف'),ex('بِي','با یا'),ex('بُو','با واو'),
ex('قَالَ','اس نے کہا'),ex('قِيلَ','کہا گیا'),ex('يَقُولُ','وہ کہتا ہے'),ex('كِتَابٌ','کتاب'),ex('رَسُولٌ','رسول'),ex('عَلِيمٌ','جاننے والا')]}),
L('leen','حروفِ لین','واو اور یا ساکن، پہلے زبر',{type:'examples',note:'واو یا یا ساکن ہو اور اس سے پہلے زبر ہو تو نرمی سے پڑھیں۔',items:[...TBL.filter(c=>!'اوي'.includes(c)).flatMap(c=>[ex(c+'َوْ'),ex(c+'َيْ')]),
ex('بَوْ','با واو جزم'),ex('بَيْ','با یا جزم'),ex('خَوْفٌ','ڈر'),ex('بَيْتٌ','گھر'),ex('قَوْمٌ','قوم'),ex('لَيْلٌ','رات'),ex('يَوْمٌ','دن'),ex('عَيْنٌ','آنکھ')]}),
L('jazm','جزم / سکون','حرف کو روک کر پڑھنا',{type:'examples',note:'جزم ْ والے حرف پر آواز روک کر اگلے حرف سے ملائیں۔',items:[...TBL.map(c=>ex('أَ'+c+'ْ')),
ex('أَبْ'),ex('مِنْ','سے'),ex('عَنْ','سے، بارے میں'),ex('لَمْ','نہیں'),ex('قَدْ','تحقیق'),ex('هَلْ','کیا'),ex('بَلْ','بلکہ'),ex('إِذْ','جب'),ex('يَكْتُبْ','وہ لکھے'),ex('اِقْرَأْ','پڑھو')]}),
L('shadd','شد','حرف کو دو بار پڑھنا',{type:'examples',note:'شد ّ والا حرف دو بار پڑھا جاتا ہے: پہلے جزم کے ساتھ، پھر حرکت کے ساتھ۔',items:[...tbl(['َّ','ِّ','ُّ']),
ex('بَّ','با شد زبر'),ex('بِّ','با شد زیر'),ex('بُّ','با شد پیش'),ex('إِنَّ','بے شک'),ex('رَبِّ','میرا رب'),ex('حَقٌّ','حق'),ex('مُحَمَّدٌ','محمد ﷺ'),ex('شَدَّ','اس نے مضبوط کیا')]}),
L('shadd-mix','شد مع حرکات و تنوین','شد کی ملی جلی مشق',{type:'examples',note:'شد کے ساتھ حرکات اور تنوین ملا کر پڑھیں۔',items:[
ex('رَبَّنَا','اے ہمارے رب'),ex('حَقًّا','سچ مچ'),ex('إِنَّمَا','بس یہی'),ex('مَدًّا','کھینچ کر'),ex('رَبِّهِمْ','ان کا رب'),ex('أُمِّيٌّ','امی'),ex('قَوِيٌّ','طاقتور'),ex('عَلِيٌّ','بلند')]}),
L('jazm-shadd','جزم و شد مشق','دونوں کی مشق',{type:'examples',note:'جزم اور شد دونوں ملا کر پڑھیں، آہستہ اور صاف۔',items:[
ex('مِنْ رَبِّهِمْ','اپنے رب کی طرف سے',true),ex('قُلْ هُوَ اللَّهُ أَحَدٌ','کہو: وہ اللہ ایک ہے',true),ex('إِنَّ اللَّهَ','بے شک اللہ',true),ex('لَمْ يَلِدْ','اس نے نہیں جنا',true)]}),
L('shadd-shadd','تشدید مع تشدید','دو شد والے الفاظ',{type:'examples',note:'ایک لفظ میں دو جگہ شد آئے تو دونوں حروف دو دو بار، صاف اور آہستہ پڑھیں۔ پہلے ہجے کریں، پھر ملا کر۔',items:[
...TBL.slice(1,13).map(c=>ex('بَ'+c+'َّ'+c+'َّ')),
ex('سَلَّمَ','اس نے سلام کیا'),ex('عَلَّمَ','اس نے سکھایا'),ex('مُدَّثِّرٌ','اوڑھنے والا'),ex('مُزَّمِّلٌ','لپیٹنے والا'),ex('إِنَّ اللَّهَ','بے شک اللہ',true),ex('رَبُّ الْعَالَمِينَ','تمام جہانوں کا رب',true),ex('مُحَمَّدٌ رَسُولُ اللَّهِ','محمد ﷺ اللہ کے رسول ہیں',true)]}),
L('shadd-madd','تشدید بعد حروفِ مدہ','مد کے بعد شد، لمبی مد',{type:'examples',note:'حرفِ مدہ کے بعد شد والا حرف آئے تو مد لمبی (مدِ لازم) ہوتی ہے، تقریباً چھ حرکات۔ استاد سے سن کر مشق کریں۔',items:[
ex('ضَالِّينَ','گمراہ ہونے والے'),ex('دَابَّةٍ','جانور'),ex('الْحَاقَّةُ','ثابت ہونے والی'),ex('الصَّاخَّةُ','کان پھاڑنے والی آواز'),ex('الطَّامَّةُ','بڑی آفت'),ex('جَانٌّ','جن'),ex('مَادَّةٌ','مادہ'),ex('خَاصَّةٌ','خاص'),ex('عَامَّةٌ','عام'),ex('تَامَّةٌ','مکمل')]}),
L('qawaid','قرآن پڑھنے کے عام قواعد','اہم اصول مختصراً',{type:'rules',note:'یہ عام قواعد ہیں۔ اصل سیکھنا استاد کے سامنے پڑھ کر ہوتا ہے۔',items:[
rule('ہمزۂ وصلی','درمیانِ کلام میں یہ ہمزہ نہیں پڑھا جاتا، شروع میں پڑھا جاتا ہے۔','اِقْرَأْ'),
rule('لامِ شمسی و قمری','شمسی حروف سے پہلے لام نہیں پڑھا جاتا اور اگلے حرف پر شد آتی ہے، جیسے الشَّمْس۔ قمری حروف سے پہلے لام پڑھا جاتا ہے، جیسے الْقَمَر۔','الشَّمْسُ ۔ الْقَمَرُ'),
rule('قلقلہ','حروف ق، ط، ب، ج، د ساکن ہوں تو آواز میں ہلکی گونج اور جھٹکا آتا ہے۔ یاد رکھیں: قُطْبُ جَدٍ۔','قُطْبُ جَدٍ'),
rule('نون ساکن و تنوین','نون ساکن یا تنوین کے بعد حلقی حروف آئیں تو اظہار، یرملون آئیں تو ادغام، با آئے تو اقلاب، باقی حروف پر اخفا ہوتا ہے۔','مِنْ هَادٍ'),
rule('مد','حروفِ مدہ کے بعد ہمزہ یا سکون آئے تو مد لمبی ہوتی ہے۔ عام مد ایک الف کے برابر کھینچی جاتی ہے۔','قَالَ'),
rule('را کے قواعد','را پر زبر یا پیش ہو تو عموماً موٹی، زیر ہو تو پتلی پڑھی جاتی ہے۔ تفصیل استاد سے سیکھیں۔','رَبِّ ۔ رِزْقٌ'),
rule('مد کی اقسام و مقداریں','مدِ اصلی/طبیعی: ایک الف (دو حرکات)۔ مدِ متصل: حرفِ مدہ کے بعد اسی لفظ میں ہمزہ، چار یا پانچ حرکات۔ مدِ منفصل: ہمزہ اگلے لفظ میں، چار یا پانچ حرکات۔ مدِ لازم: حرفِ مدہ کے بعد سکون یا شد، چھ حرکات۔ مدِ عارض: وقف کی وجہ سے سکون، دو، چار یا چھ حرکات۔','جَاءَ ۔ يَا أَيُّهَا ۔ الضَّالِّينَ'),
rule('نون و میم مشدد کا غنہ','نون یا میم پر شد ہو تو غنہ کے ساتھ، ناک سے آواز نکال کر دو حرکات کے برابر ٹھہریں۔','إِنَّ ۔ ثُمَّ'),
rule('اقلاب','نون ساکن یا تنوین کے بعد با آئے تو نون کو میم سے بدل کر غنہ کے ساتھ پڑھیں۔','مِنْ بَعْدِ'),
rule('میم ساکن کا اخفا','میم ساکن کے بعد با آئے تو ہونٹ ملا کر غنہ کے ساتھ اخفا کریں۔ میم کے بعد میم آئے تو ادغام، باقی حروف پر اظہار۔','تَرْمِيهِمْ بِحِجَارَةٍ'),
rule('ادغام بلا غنہ','نون ساکن یا تنوین کے بعد لام یا را آئے تو بغیر غنہ کے ادغام ہوتا ہے۔','مِنْ رَبِّهِمْ ۔ مِنْ لَدُنْهُ'),
rule('لفظِ اللہ کا لام','اللہ کے لام سے پہلے زبر یا پیش ہو تو لام موٹا، زیر ہو تو پتالا پڑھا جاتا ہے۔','قَالَ اللَّهُ ۔ بِسْمِ اللَّهِ'),
rule('نونِ قطنی','دو ساکن ملنے پر درمیان میں چھوٹا نونِ قطنی پڑھا جاتا ہے، جیسے قُلِ الْحَقَّ میں لام کے نیچے چھوٹا نون۔','قُلِ الْحَقَّ'),
rule('را ساکن','را ساکن سے پہلے زبر یا پیش ہو تو موٹی، زیر ہو تو پتلی۔ را ساکن سے پہلے زیر ہو مگر بعد میں موٹا حرف ہو تو موٹی پڑھی جاتی ہے۔','مَرْيَمَ ۔ فِرْعَوْنَ'),
rule('وقف پر آخری حرف','وقف کرتے وقت آخری حرف ساکن کر دیا جاتا ہے اور تنوین ختم ہو جاتی ہے، سوائے دو زبر کے کہ الف پڑھا جاتا ہے۔','كِتَابًا ← كِتَابَا')]}),
L('waqf','وقف کی علامات','کہاں رکنا ہے، کہاں نہیں',{type:'rules',note:'وقف یعنی تلاوت میں رکنا۔ علامت دیکھ کر رکیں یا جاری رکھیں۔',items:[
rule('۝','آیت ختم۔ یہاں رکنا بہتر ہے۔','۝'),
rule('م','وقفِ لازم: یہاں ضرور رکیں۔','م'),
rule('ط','وقفِ مطلق: رکنا بہتر ہے۔','ط'),
rule('ج','وقفِ جائز: رکنا یا ملانا، دونوں جائز۔','ج'),
rule('ز','ملا کر پڑھنا بہتر ہے۔','ز'),
rule('ص','رخصت: ضرورت ہو تو رک سکتے ہیں۔','ص'),
rule('قف','یہاں رک جائیں۔','قف'),
rule('لا','یہاں نہ رکیں، ملا کر پڑھیں۔','لا')]}),
L('kalimat','نماز و کلمات','روزمرہ کے کلمات',{type:'examples',note:'یہ کلمات یاد کریں اور نماز و ذکر میں پڑھیں۔',items:[
ex('سُبْحَانَ اللَّهِ','اللہ پاک ہے',true),ex('الْحَمْدُ لِلَّهِ','تمام تعریف اللہ کے لیے',true),ex('اللَّهُ أَكْبَرُ','اللہ سب سے بڑا ہے',true),
ex('أَسْتَغْفِرُ اللَّهَ','میں اللہ سے معافی مانگتا ہوں',true),ex('لَا إِلَٰهَ إِلَّا اللَّهُ','اللہ کے سوا کوئی معبود نہیں',true),ex('مُحَمَّدٌ رَسُولُ اللَّهِ','محمد ﷺ اللہ کے رسول ہیں',true),
ex('سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَٰهَ غَيْرُكَ','ثناء',true),
ex('أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ','تعوذ',true),ex('بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','تسمیہ',true)]})
];

// PDF takhti order: split/merge and add mashq lessons, extras last
(function(){
  const by={}; LESSONS.forEach(l=>by[l.id]=l);
  const khari=L('khari','کھڑی حرکات','کھڑی زبر، کھڑی زیر، الٹا پیش',{type:'examples',note:'کھڑی زبر ٰ، کھڑی زیر ٖ اور الٹا پیش ٗ مد کی آواز دیتے ہیں۔ ہر خانہ دائیں سے بائیں، ترتیب سے پڑھیں۔',items:[...tbl(['ٰ','ٖ','ٗ']),
    ex('هٰذَا','یہ'),ex('ذٰلِكَ','وہ'),ex('الرَّحْمٰنُ','بڑا مہربان'),ex('إِلٰهٌ','معبود'),ex('مُوسٰى','موسیٰ علیہ السلام'),ex('عِيسٰى','عیسیٰ علیہ السلام')]});
  const maddLeen=L('madd-leen','حروفِ مدہ و لین','الف واو یا مد، واو یا لین',{type:'examples',note:'حروفِ مدہ میں آواز ایک الف کے برابر کھینچیں۔ واو یا یا ساکن اور پہلے زبر ہو تو لین، نرمی سے پڑھیں۔',items:[
    ...TBL.filter(c=>!'اوي'.includes(c)).flatMap(c=>[ex(c+'َا'),ex(c+'ِي'),ex(c+'ُو')]),
    ...TBL.filter(c=>!'اوي'.includes(c)).flatMap(c=>[ex(c+'َوْ'),ex(c+'َيْ')])]});
  const mashqMaddLeen=L('mashq-madd-leen','مشق مد و لین','کھڑی حرکات، مد اور لین کی مشق',{type:'examples',note:'اب الفاظ ملا کر پڑھیں۔ مد کھینچیں، لین نرم رکھیں۔ لفظ پر دبائیں تو آواز وہیں چلے گی۔',items:[
    ex('قَالَ','اس نے کہا'),ex('قِيلَ','کہا گیا'),ex('يَقُولُ','وہ کہتا ہے'),ex('كِتَابٌ','کتاب'),ex('رَسُولٌ','رسول'),ex('عَلِيمٌ','جاننے والا'),
    ex('خَوْفٌ','ڈر'),ex('بَيْتٌ','گھر'),ex('قَوْمٌ','قوم'),ex('لَيْلٌ','رات'),ex('يَوْمٌ','دن'),ex('عَيْنٌ','آنکھ'),
    ex('سَمِيعٌ','سننے والا'),ex('بَصِيرٌ','دیکھنے والا'),ex('غَفُورٌ','بخشنے والا'),ex('شَكُورٌ','قدردان'),ex('هٰذَا','یہ'),ex('ذٰلِكَ','وہ')]});
  const mashqSukoon=L('mashq-sukoon','مشق سکون','جزم والے الفاظ کی مشق',{type:'examples',note:'جزم والے حرف پر آواز روک کر اگلے حرف سے ملائیں۔ ہر لفظ ترتیب سے پڑھیں۔',items:[
    ex('مِنْ','سے'),ex('عَنْ','بارے میں'),ex('لَمْ','نہیں'),ex('قَدْ','تحقیق'),ex('هَلْ','کیا'),ex('بَلْ','بلکہ'),ex('إِذْ','جب'),ex('اِقْرَأْ','پڑھو'),
    ex('يَكْتُبْ','وہ لکھے'),ex('يَعْلَمْ','وہ جانے'),ex('تَعْلَمْ','تم جانو'),ex('أَنْعَمْتَ','تو نے انعام کیا'),
    ex('مِنْهُمْ','ان میں سے'),ex('عَنْهُمْ','ان سے'),ex('لَمْ يَلِدْ','اس نے نہیں جنا',true),ex('وَلَمْ يُولَدْ','اور نہ وہ جنا گیا',true)]});
  // jazm/shadd lessons become pure tables (words moved to mashq lessons)
  by['jazm'].title='سکون یعنی جزم'; by['jazm'].desc='حرف کو روک کر پڑھنا';
  by['jazm'].body.items=TBL.map(c=>ex('أَ'+c+'ْ'));
  by['shadd'].title='تشدید'; by['shadd'].desc='شد والا حرف دو بار';
  by['shadd'].body.items=tbl(['َّ','ِّ','ُّ']);
  by['shadd-mix'].title='مشق تشدید'; by['shadd-mix'].desc='شد مع حرکات و تنوین';
  by['jazm-shadd'].title='مشق تشدید مع سکون'; by['jazm-shadd'].desc='شد اور جزم دونوں کی مشق';
  by['qawaid'].title='خاتمہ: اجرائے قواعد'; by['qawaid'].desc='قرآن پڑھنے کے عام قواعد';
  LESSONS=[by.mufradat,by.murakkabat,by.muqattaat,by.harakat,by.tanween,by['harakat-tanween'],
    khari,maddLeen,mashqMaddLeen,by.jazm,mashqSukoon,by.shadd,by['shadd-mix'],by['jazm-shadd'],
    by['shadd-shadd'],by['shadd-madd'],by.qawaid,by.waqf,by.kalimat];
})();

const KEY='qaida-progress-v1';
let state=JSON.parse(localStorage.getItem(KEY)||'{"done":[],"stars":0,"best":0,"quizPlayed":0}');
const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
let view='home', current=null, selectedLetter=0;
let quiz=null;
let playingEl=null,playingTimer=null;
function speak(text,el){
  document.querySelectorAll('.playing').forEach(x=>x.classList.remove('playing'));
  if(playingTimer)clearTimeout(playingTimer);
  playingEl=el||null;
  if(playingEl){playingEl.classList.add('playing');playingTimer=setTimeout(()=>{if(playingEl)playingEl.classList.remove('playing');},2600);}
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang='ar-SA';u.rate=.72;u.pitch=1;
    const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith('ar'));
    if(v)u.voice=v;
    const t0=Date.now();u.onend=u.onerror=()=>{const d=Math.max(0,1000-(Date.now()-t0));setTimeout(()=>{if(playingEl)playingEl.classList.remove('playing');},d);};
    speechSynthesis.speak(u);
  }catch(e){toast('آواز اس آلے پر دستیاب نہیں');if(playingEl)playingEl.classList.remove('playing');}
}
if('speechSynthesis' in window) speechSynthesis.getVoices();
function toast(m){const t=$('#toast');t.textContent=m;t.classList.remove('hidden');setTimeout(()=>t.classList.add('hidden'),2200);}
function colorize(ar){return esc(ar).replace(/(.)([ًٌٍّْٰٖٗ])/g,(m,b,d)=>{const cls=d==='ّ'?'c-shadd':d==='ْ'?'c-jazm':'ًٌٍ'.includes(d)?'c-tanween':'c-madd';return `<span class="${cls}">${b}${d}</span>`;});}
const LEGEND=`<div class="legend"><span class="c-shadd">بّ شد</span><span class="c-jazm">بْ جزم</span><span class="c-tanween">بً تنوین</span><span class="c-madd">بٰ مد</span></div>`;
function esc(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function progressHTML(){
  const pct=Math.round(state.done.length/LESSONS.length*100);
  return `<div class="progress-wrap"><div class="progress-head"><span>آپ کی پیش رفت</span><span>${state.done.length} از ${LESSONS.length} اسباق • ${pct}٪</span></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;
}
function lessonCards(){
  return `<div class="grid">${LESSONS.map((l,i)=>`<button class="card glass" data-lesson="${l.id}"><span class="num">${i+1}</span><h3>${l.title}</h3><p>${l.desc}</p>${state.done.includes(l.id)?'<p class="done">✓ مکمل</p>':''}</button>`).join('')}</div>`;
}
function render(){
  document.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('active',b.dataset.nav===view||(view==='lesson'&&b.dataset.nav==='lessons')));
  const app=$('#app');
  if(view==='home'){
    app.innerHTML=`<section class="hero glass"><div class="big">اِقْرَأْ</div><h2>نورانی قاعدہ</h2><p>مفردات سے نماز و کلمات تک، پورا قاعدہ ترتیب سے۔<br>حرف یا مثال پر دبائیں، آواز سنیں اور دہرائیں۔</p>${progressHTML()}<button class="primary" data-nav-go="lessons">سبق شروع کریں</button></section>
    <h2 class="section-title">تمام اسباق</h2><p class="sub">کل ${LESSONS.length} اسباق، ترتیب سے پڑھیں۔</p>${lessonCards()}`;
  }else if(view==='lessons'){
    app.innerHTML=`<h2 class="section-title">اسباق</h2><p class="sub">پورا نورانی قاعدہ، ترتیب سے۔ مکمل سبق پر ✓ آئے گا۔</p>${progressHTML()}${lessonCards()}`;
  }else if(view==='lesson'){renderLesson(app);}
  else if(view==='quiz'){renderQuiz(app);}
  else if(view==='about'){
    app.innerHTML=`<section class="panel glass about"><div class="ar">نورانی قاعدہ</div><p>بچوں کے لیے مکمل نورانی قاعدہ: مفردات، مرکبات، حروفِ مقطعات، حرکات، تنوین، مد، لین، جزم، شد، قواعد، وقف کی علامات اور نماز و کلمات۔</p>
    <p>آواز آلے کی عربی آواز (speechSynthesis) سے آتی ہے، اس لیے آواز کا انداز موبائل کے حساب سے بدل سکتا ہے۔ اصل تلفظ استاد سے سن کر درست کریں۔</p>
    ${progressHTML()}<p>کوئز کے ستارے: ★ ${state.stars} &nbsp; بہترین اسکور: ${state.best} از 10</p>
    <p><strong>Designed by Hafiz Mohsin Salfi</strong><br>حافظ محسن سلفی<br><a href="mailto:mohsinsaleem412@gmail.com">mohsinsaleem412@gmail.com</a></p>
    <div class="actions" style="justify-content:center"><button class="ghost" id="resetBtn">پیش رفت صاف کریں</button></div></section>`;
    $('#resetBtn').onclick=()=>{if(confirm('پیش رفت صاف کر دیں؟')){state={done:[],stars:0,best:0,quizPlayed:0};save();render();toast('پیش رفت صاف ہو گئی');}};
  }
  bind();
  window.scrollTo({top:0});
}
function renderLesson(app){
  const idx=LESSONS.findIndex(l=>l.id===current), l=LESSONS[idx], b=l.body;
  let inner=`<button class="ghost" data-nav-go="lessons">→ اسباق</button><h2 class="section-title">${idx+1}. ${l.title}</h2><p class="sub">${l.desc}</p><div class="note">${b.note}</div>${LEGEND}`;
  if(b.type==='letters'){
    inner+=`<div class="takhti letters">${LETTERS.map((x,i)=>`<button class="cell letter" data-letter="${i}"><span class="ch">${x[0]}</span><span class="nm">${x[1]}</span></button>`).join('')}</div>
    <div class="letter-info" id="letterInfo">حرف پر دبائیں، آواز وہیں چلے گی اور مخرج یہاں آئے گا۔</div>
    <h3 class="section-title" style="font-size:23px">حروف کے گروپ</h3><div class="rules">${GROUPS.map(g=>`<div class="rule glass"><h4>${g[0]}</h4><div class="ar">${g[1]}</div><p>${g[2]}</p></div>`).join('')}</div>`;
  }else if(b.type==='examples'){
    inner+=`<div class="takhti examples">${b.items.map((x,i)=>`<button class="cell ex ${x.wide?'wide':''}" data-ex="${i}"><span class="ar">${colorize(x.ar)}</span>${x.ur?`<span class="ur">${x.ur}</span>`:''}</button>`).join('')}</div>`;
  }else if(b.type==='rules'){
    inner+=`<div class="rules">${b.items.map((x,i)=>`<div class="rule glass"><h4>${x.h}</h4>${x.ar?`<button class="rule-ar" data-rule-ar="${i}"><span class="ar">${colorize(x.ar)}</span><span class="ur">🔊 سنیں</span></button>`:''}<p>${x.p}</p></div>`).join('')}</div>`;
  }
  const done=state.done.includes(l.id);
  inner+=`<div class="actions"><button class="primary" id="doneBtn">${done?'✓ سبق مکمل ہے':'سبق مکمل نشان لگائیں'}</button>
  ${idx>0?`<button class="ghost" data-lesson="${LESSONS[idx-1].id}">پچھلا سبق</button>`:''}
  ${idx<LESSONS.length-1?`<button class="ghost" data-lesson="${LESSONS[idx+1].id}">اگلا سبق</button>`:`<button class="ghost" data-nav-go="quiz">مشق کریں ★</button>`}</div>`;
  app.innerHTML=inner;
  document.querySelectorAll('[data-letter]').forEach(btn=>btn.onclick=()=>{selectedLetter=+btn.dataset.letter;const x=LETTERS[selectedLetter];const info=$('#letterInfo');if(info)info.textContent=`${x[0]} — ${x[1]} • مخرج: ${x[3]}`;speak(x[2],btn);});
  document.querySelectorAll('[data-ex]').forEach(btn=>btn.onclick=()=>speak(b.items[+btn.dataset.ex].ar,btn));
  document.querySelectorAll('[data-rule-ar]').forEach(btn=>btn.onclick=()=>speak(b.items[+btn.dataset.ruleAr].ar,btn));
  $('#doneBtn').onclick=()=>{
    if(!state.done.includes(l.id)){state.done.push(l.id);save();toast('شاباش! سبق مکمل ✓');}
    if(idx<LESSONS.length-1){current=LESSONS[idx+1].id;}else{view='quiz';startQuiz();}
    render();
  };
}
function shuffle(a){return a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);}
function startQuiz(){
  quiz={q:0,score:0,answered:false,order:shuffle(LETTERS.map((_,i)=>i)).slice(0,10),opts:null};
  nextOpts();
}
function nextOpts(){
  const ans=quiz.order[quiz.q];
  let pool=shuffle(LETTERS.map((_,i)=>i).filter(i=>i!==ans)).slice(0,3);
  quiz.opts=shuffle([ans,...pool]);quiz.answered=false;
}
function renderQuiz(app){
  if(!quiz)startQuiz();
  if(quiz.q>=10){
    const stars=quiz.score>=9?3:quiz.score>=7?2:quiz.score>=5?1:0;
    app.innerHTML=`<section class="panel glass quiz-q"><h2 class="section-title">مشق مکمل!</h2><div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
    <p style="font-size:22px">آپ کا اسکور: ${quiz.score} از 10</p><p>بہترین اسکور: ${state.best} از 10 • کل ستارے: ★ ${state.stars}</p>
    <div class="actions" style="justify-content:center"><button class="primary" id="againBtn">دوبارہ مشق</button><button class="ghost" data-nav-go="lessons">اسباق</button></div></section>`;
    $('#againBtn').onclick=()=>{startQuiz();render();};
    bind();return;
  }
  const ans=LETTERS[quiz.order[quiz.q]];
  app.innerHTML=`<h2 class="section-title">مشق / کوئز</h2><p class="sub">آواز سنیں اور صحیح حرف چنیں۔</p>
  <section class="panel glass"><div class="score"><span>سوال ${quiz.q+1} از 10</span><span>اسکور: ${quiz.score}</span></div>
  <div class="quiz-q"><div class="ch">؟</div><button class="primary" id="hearBtn">🔊 حرف سنیں</button></div>
  <div class="options">${quiz.opts.map(i=>`<button class="opt glass" data-opt="${i}">${LETTERS[i][0]}</button>`).join('')}</div>
  <p id="quizMsg" style="text-align:center;font-size:19px;min-height:30px"></p></section>`;
  $('#hearBtn').onclick=()=>speak(ans[2]);
  document.querySelectorAll('[data-opt]').forEach(btn=>btn.onclick=()=>{
    if(quiz.answered)return;quiz.answered=true;
    const correct=+btn.dataset.opt===quiz.order[quiz.q];
    btn.classList.add(correct?'correct':'wrong');
    document.querySelectorAll('[data-opt]').forEach(x=>{if(+x.dataset.opt===quiz.order[quiz.q])x.classList.add('correct');});
    if(correct){quiz.score++;$('#quizMsg').textContent='شاباش! صحیح جواب ✓';}else{$('#quizMsg').textContent=`صحیح حرف ${ans[0]} (${ans[1]}) ہے۔`;}
    setTimeout(()=>{
      quiz.q++;
      if(quiz.q>=10){
        const stars=quiz.score>=9?3:quiz.score>=7?2:quiz.score>=5?1:0;
        state.stars+=stars;state.quizPlayed++;if(quiz.score>state.best)state.best=quiz.score;save();
      }else nextOpts();
      render();
    },1300);
  });
}
function bind(){
  document.querySelectorAll('[data-nav-go]').forEach(b=>b.onclick=()=>{view=b.dataset.navGo;if(view==='quiz')startQuiz();render();});
  document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{current=b.dataset.lesson;view='lesson';render();});
}
document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{view=b.dataset.nav;if(view==='quiz')startQuiz();render();});
let deferred=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;$('#installBtn').classList.remove('hidden');});
$('#installBtn').onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null;$('#installBtn').classList.add('hidden');}};
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));}
render();
