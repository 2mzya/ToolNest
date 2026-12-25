const I18N = {
en:{navTools:"Tools",navAbout:"About",eyebrow:"✦ FREE · BILINGUAL · NO SIGN-UP",heroTitle:"Every tool you need, in one nest.",heroSub:"126 free tools in English and Arabic — prayer times, qibla, Hijri dates, zakat, calculators, text and developer utilities. Everything runs in your browser.",searchPh:"Search tools…",noResults:"No tools match your search.",back:"← All tools",adSlot:"Advertisement",aboutEyebrow:"✦ ABOUT",aboutTitle:"Built for everyday life",aboutText:"ToolNest merges Islamic tools with calculators, text, developer and daily utilities in one fast bilingual site. No accounts, no uploads — your data stays on your device.",footerTag:"Free tools, in English and Arabic.",rights:"All rights reserved.",open:"Open tool ↗",all:"All",calculate:"Calculate",result:"Result",copy:"Copy",copied:"Copied!",clear:"Clear",city:"City",country:"Country",getTimes:"Get prayer times",loading:"Loading…",error:"Something went wrong. Check your connection and try again.",useLocation:"Use my location",amount:"Amount",from:"From",to:"To",date:"Date",convert:"Convert",generate:"Generate",start:"Start",pause:"Pause",reset:"Reset",count:"Count",tap:"Tap to count",staticRates:"Indicative static rates — check live rates before exchanging.",invalid:"Please enter valid values."},
ar:{navTools:"الأدوات",navAbout:"حول",eyebrow:"✦ مجاني · بلغتين · بدون تسجيل",heroTitle:"كل أدواتك في مكان واحد.",heroSub:"١٢٦ أداة مجانية بالإنجليزية والعربية — مواقيت الصلاة، القبلة، التاريخ الهجري، الزكاة، حاسبات وأدوات نصية وتقنية. كل شيء يعمل في متصفحك.",searchPh:"ابحث عن أداة…",noResults:"لا توجد أدوات مطابقة لبحثك.",back:"كل الأدوات ←",adSlot:"إعلان",aboutEyebrow:"✦ حول",aboutTitle:"مصمم لحياتك اليومية",aboutText:"يجمع ToolNest الأدوات الإسلامية مع الحاسبات والأدوات النصية والتقنية واليومية في موقع واحد سريع بلغتين. بدون حسابات وبدون رفع ملفات — بياناتك تبقى على جهازك.",footerTag:"أدوات مجانية بالإنجليزية والعربية.",rights:"جميع الحقوق محفوظة.",open:"افتح الأداة ↗",all:"الكل",calculate:"احسب",result:"النتيجة",copy:"نسخ",copied:"تم النسخ!",clear:"مسح",city:"المدينة",country:"الدولة",getTimes:"اعرض مواقيت الصلاة",loading:"جارٍ التحميل…",error:"حدث خطأ. تحقق من الاتصال وحاول مجددًا.",useLocation:"استخدم موقعي",amount:"المبلغ",from:"من",to:"إلى",date:"التاريخ",convert:"حوّل",generate:"إنشاء",start:"ابدأ",pause:"إيقاف مؤقت",reset:"تصفير",count:"العدد",tap:"اضغط للعد",staticRates:"أسعار استرشادية ثابتة — تحقق من الأسعار المباشرة قبل الصرف.",invalid:"يرجى إدخال قيم صحيحة."}
};
const CATS = {
islamic:{en:"Islamic",ar:"إسلامية"},
calc:{en:"Calculators",ar:"حاسبات"},
text:{en:"Text",ar:"نصوص"},
dev:{en:"Developer",ar:"تقنية"},
daily:{en:"Daily",ar:"يومية"},
image:{en:"Images",ar:"صور"},
pdf:{en:"PDF",ar:"PDF"},
data:{en:"Data",ar:"بيانات"},
design:{en:"Design",ar:"تصميم"},
business:{en:"Business",ar:"أعمال"},
social:{en:"Social",ar:"اجتماعي"},
security:{en:"Security",ar:"أمان"},
files:{en:"Files",ar:"ملفات"},
media:{en:"Media",ar:"وسائط"}
};
const TOOLS = [
{id:"prayer",cat:"islamic",en:["Prayer Times","Daily prayer times for any city worldwide."],ar:["مواقيت الصلاة","مواقيت الصلاة اليومية لأي مدينة في العالم."]},
{id:"qibla",cat:"islamic",en:["Qibla Direction","Find the direction of the Kaaba from your location."],ar:["اتجاه القبلة","اعرف اتجاه الكعبة من موقعك."]},
{id:"hijri",cat:"islamic",en:["Hijri Converter","Convert between Gregorian and Hijri dates."],ar:["محول التاريخ الهجري","حوّل بين التاريخين الميلادي والهجري."]},
{id:"zakat",cat:"islamic",en:["Zakat Calculator","Calculate zakat on money and gold."],ar:["حاسبة الزكاة","احسب زكاة المال والذهب."]},
{id:"adhkar",cat:"islamic",en:["Adhkar Counter","Morning and evening adhkar with a counter."],ar:["عداد الأذكار","أذكار الصباح والمساء مع عداد."]},
{id:"tasbeeh",cat:"islamic",en:["Tasbeeh","Digital prayer beads counter."],ar:["المسبحة","مسبحة إلكترونية للذكر."]},
{id:"names",cat:"islamic",en:["99 Names of Allah","The beautiful names with transliteration."],ar:["أسماء الله الحسنى","الأسماء الحسنى كاملة."]},
{id:"ramadan",cat:"islamic",en:["Ramadan Countdown","Days remaining until Ramadan."],ar:["العد التنازلي لرمضان","الأيام المتبقية حتى رمضان."]},
{id:"bmi",cat:"calc",en:["BMI Calculator","Body mass index and category."],ar:["حاسبة مؤشر كتلة الجسم","مؤشر كتلة الجسم وتصنيفه."]},
{id:"age",cat:"calc",en:["Age Calculator","Exact age in years, months and days."],ar:["حاسبة العمر","العمر الدقيق بالسنوات والشهور والأيام."]},
{id:"percentage",cat:"calc",en:["Percentage Calculator","Percent of, increase and decrease."],ar:["حاسبة النسبة المئوية","النسبة والزيادة والنقصان."]},
{id:"loan",cat:"calc",en:["Loan / EMI Calculator","Monthly payment and total interest."],ar:["حاسبة القروض","القسط الشهري وإجمالي الفائدة."]},
{id:"gpa",cat:"calc",en:["GPA Calculator","Grade point average from your courses."],ar:["حاسبة المعدل التراكمي","المعدل من مقرراتك الدراسية."]},
{id:"datediff",cat:"calc",en:["Date Difference","Days between two dates."],ar:["الفرق بين تاريخين","عدد الأيام بين تاريخين."]},
{id:"currency",cat:"calc",en:["Currency Converter","Convert between major currencies."],ar:["محول العملات","حوّل بين العملات الرئيسية."]},
{id:"unit",cat:"calc",en:["Unit Converter","Length, weight, temperature and more."],ar:["محول الوحدات","الطول والوزن والحرارة والمزيد."]},
{id:"word",cat:"text",en:["Word Counter","Words, characters, sentences and reading time."],ar:["عداد الكلمات","الكلمات والأحرف والجمل ووقت القراءة."]},
{id:"case",cat:"text",en:["Text Case Converter","UPPER, lower, Title and more."],ar:["محول حالة الأحرف","أحرف كبيرة وصغيرة وعناوين."]},
{id:"markdown",cat:"text",en:["Markdown Preview","Write Markdown and preview it live."],ar:["معاينة ماركداون","اكتب ماركداون وعاينه مباشرة."]},
{id:"json",cat:"dev",en:["JSON Formatter","Format, validate and minify JSON."],ar:["منسق JSON","نسّق وتحقق من JSON."]},
{id:"base64",cat:"dev",en:["Base64 Encode / Decode","Encode and decode Base64 text."],ar:["ترميز Base64","شفّر وفك ترميز Base64."]},
{id:"color",cat:"dev",en:["Color Picker & Converter","HEX, RGB and HSL conversions."],ar:["منتقي الألوان","تحويلات HEX وRGB وHSL."]},
{id:"qr",cat:"dev",en:["QR Code Generator","Create a QR code for any text or link."],ar:["منشئ رمز QR","أنشئ رمز QR لأي نص أو رابط."]},
{id:"password",cat:"daily",en:["Password Generator","Strong random passwords."],ar:["منشئ كلمات المرور","كلمات مرور قوية وعشوائية."]},
{id:"random",cat:"daily",en:["Random Number","Random numbers in any range."],ar:["رقم عشوائي","أرقام عشوائية في أي نطاق."]},
{id:"stopwatch",cat:"daily",en:["Stopwatch & Timer","Stopwatch and countdown timer."],ar:["ساعة إيقاف ومؤقت","ساعة إيقاف وعد تنازلي."]}
];
let lang = localStorage.getItem("toolnest-lang") || "en";
let activeCat = "all";
let activeTool = null;
const t = () => I18N[lang];
const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const num = (v) => { const n = parseFloat(v); return isFinite(n) ? n : NaN; };
const fmt = (n, d) => Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-US", {maximumFractionDigits: d == null ? 2 : d});
function field(label, input) { const w = el("div"); const l = el("label", null, label); w.append(l, input); return w; }
function input(type, ph, val) { const i = el("input"); i.type = type; if (ph) i.placeholder = ph; if (val != null) i.value = val; return i; }
function select(opts) { const s = el("select"); opts.forEach((o) => { const op = el("option", null, o[1]); op.value = o[0]; s.append(op); }); return s; }
function btn(label, fn, ghost) { const b = el("button", "pill-btn" + (ghost ? " ghost" : ""), label); b.type = "button"; b.addEventListener("click", fn); return b; }
function resultBox(body) { const r = el("div", "result"); body.append(r); return r; }
function copyBtn(getText) { return btn(t().copy, async (e) => { try { await navigator.clipboard.writeText(getText()); e.target.textContent = t().copied; setTimeout(() => e.target.textContent = t().copy, 1500); } catch (err) {} }, true); }
const NAMES99 = [["الرحمن","Ar-Rahman"],["الرحيم","Ar-Rahim"],["الملك","Al-Malik"],["القدوس","Al-Quddus"],["السلام","As-Salam"],["المؤمن","Al-Mu'min"],["المهيمن","Al-Muhaymin"],["العزيز","Al-Aziz"],["الجبار","Al-Jabbar"],["المتكبر","Al-Mutakabbir"],["الخالق","Al-Khaliq"],["البارئ","Al-Bari"],["المصور","Al-Musawwir"],["الغفار","Al-Ghaffar"],["القهار","Al-Qahhar"],["الوهاب","Al-Wahhab"],["الرزاق","Ar-Razzaq"],["الفتاح","Al-Fattah"],["العليم","Al-Alim"],["القابض","Al-Qabid"],["الباسط","Al-Basit"],["الخافض","Al-Khafid"],["الرافع","Ar-Rafi"],["المعز","Al-Mu'izz"],["المذل","Al-Mudhill"],["السميع","As-Sami"],["البصير","Al-Basir"],["الحكم","Al-Hakam"],["العدل","Al-Adl"],["اللطيف","Al-Latif"],["الخبير","Al-Khabir"],["الحليم","Al-Halim"],["العظيم","Al-Azim"],["الغفور","Al-Ghafur"],["الشكور","Ash-Shakur"],["العلي","Al-Ali"],["الكبير","Al-Kabir"],["الحفيظ","Al-Hafiz"],["المقيت","Al-Muqit"],["الحسيب","Al-Hasib"],["الجليل","Al-Jalil"],["الكريم","Al-Karim"],["الرقيب","Ar-Raqib"],["المجيب","Al-Mujib"],["الواسع","Al-Wasi"],["الحكيم","Al-Hakim"],["الودود","Al-Wadud"],["المجيد","Al-Majid"],["الباعث","Al-Ba'ith"],["الشهيد","Ash-Shahid"],["الحق","Al-Haqq"],["الوكيل","Al-Wakil"],["القوي","Al-Qawiyy"],["المتين","Al-Matin"],["الولي","Al-Waliyy"],["الحميد","Al-Hamid"],["المحصي","Al-Muhsi"],["المبدئ","Al-Mubdi"],["المعيد","Al-Mu'id"],["المحيي","Al-Muhyi"],["المميت","Al-Mumit"],["الحي","Al-Hayy"],["القيوم","Al-Qayyum"],["الواجد","Al-Wajid"],["الماجد","Al-Majid"],["الواحد","Al-Wahid"],["الصمد","As-Samad"],["القادر","Al-Qadir"],["المقتدر","Al-Muqtadir"],["المقدم","Al-Muqaddim"],["المؤخر","Al-Mu'akhkhir"],["الأول","Al-Awwal"],["الآخر","Al-Akhir"],["الظاهر","Az-Zahir"],["الباطن","Al-Batin"],["الوالي","Al-Wali"],["المتعالي","Al-Muta'ali"],["البر","Al-Barr"],["التواب","At-Tawwab"],["المنتقم","Al-Muntaqim"],["العفو","Al-Afuww"],["الرؤوف","Ar-Ra'uf"],["مالك الملك","Malik-ul-Mulk"],["ذو الجلال والإكرام","Dhul-Jalali wal-Ikram"],["المقسط","Al-Muqsit"],["الجامع","Al-Jami"],["الغني","Al-Ghaniyy"],["المغني","Al-Mughni"],["المانع","Al-Mani"],["الضار","Ad-Darr"],["النافع","An-Nafi"],["النور","An-Nur"],["الهادي","Al-Hadi"],["البديع","Al-Badi"],["الباقي","Al-Baqi"],["الوارث","Al-Warith"],["الرشيد","Ar-Rashid"],["الصبور","As-Sabur"]];
const ADHKAR = ["سبحان الله وبحمده","لا إله إلا الله وحده لا شريك له","أستغفر الله وأتوب إليه","اللهم صلِّ وسلم على نبينا محمد","رضيت بالله ربًا وبالإسلام دينًا وبمحمد ﷺ نبيًا","بسم الله الذي لا يضر مع اسمه شيء","حسبي الله لا إله إلا هو عليه توكلت","يا حي يا قيوم برحمتك أستغيث"];
const RENDER = {
prayer(body) {
  const city = input("text", "Muscat", "Muscat"), country = input("text", "Oman", "Oman");
  const row = el("div", "row"); row.append(field(t().city, city), field(t().country, country)); body.append(row);
  const r = resultBox(body);
  const show = (timings, hijri) => {
    const names = {Fajr:["Fajr","الفجر"],Sunrise:["Sunrise","الشروق"],Dhuhr:["Dhuhr","الظهر"],Asr:["Asr","العصر"],Maghrib:["Maghrib","المغرب"],Isha:["Isha","العشاء"]};
    r.innerHTML = "";
    if (hijri) r.append(el("p", "muted", hijri));
    const table = el("table");
    Object.keys(names).forEach((k) => { const tr = el("tr"); tr.append(el("td", null, names[k][lang === "ar" ? 1 : 0]), el("td", null, timings[k])); table.append(tr); });
    r.append(table);
  };
  const load = async (url) => { r.textContent = t().loading; try { const res = await fetch(url); const j = await res.json(); show(j.data.timings, j.data.date.hijri.day + " " + j.data.date.hijri.month.ar + " " + j.data.date.hijri.year); } catch (e) { r.textContent = t().error; } };
  const row2 = el("div", "btn-row");
  row2.append(btn(t().getTimes, () => load("https://api.aladhan.com/v1/timingsByCity?city=" + encodeURIComponent(city.value) + "&country=" + encodeURIComponent(country.value) + "&method=8")));
  row2.append(btn(t().useLocation, () => navigator.geolocation && navigator.geolocation.getCurrentPosition((p) => load("https://api.aladhan.com/v1/timings?latitude=" + p.coords.latitude + "&longitude=" + p.coords.longitude + "&method=8"), () => r.textContent = t().error), true));
  body.append(row2); body.append(r);
},
qibla(body) {
  const r = resultBox(body);
  const compass = el("div", "compass"); const needle = el("div", "needle"); needle.append(el("span", null, "⬆")); compass.append(needle); body.append(compass);
  const calc = (lat, lon) => {
    const kaabaLat = 21.4225 * Math.PI / 180, kaabaLon = 39.8262 * Math.PI / 180;
    const phi = lat * Math.PI / 180, dLon = kaabaLon - lon * Math.PI / 180;
    const y = Math.sin(dLon), x = Math.cos(phi) * Math.tan(kaabaLat) - Math.sin(phi) * Math.cos(dLon);
    let deg = Math.atan2(y, x) * 180 / Math.PI; deg = (deg + 360) % 360;
    needle.style.transform = "rotate(" + deg + "deg)";
    r.textContent = (lang === "ar" ? "اتجاه القبلة: " : "Qibla bearing: ") + fmt(deg, 1) + "° " + (lang === "ar" ? "من الشمال" : "from North");
  };
  const row = el("div", "btn-row");
  row.append(btn(t().useLocation, () => navigator.geolocation && navigator.geolocation.getCurrentPosition((p) => calc(p.coords.latitude, p.coords.longitude), () => r.textContent = t().error)));
  body.append(row, r);
},
hijri(body) {
  const d = input("date"); d.value = new Date().toISOString().slice(0, 10);
  const hy = input("number", "1447"), hm = input("number", "9"), hd = input("number", "1");
  const row = el("div", "row"); row.append(field(lang === "ar" ? "التاريخ الميلادي" : "Gregorian date", d)); body.append(row);
  const row2 = el("div", "row");
  row2.append(field(lang === "ar" ? "السنة الهجرية" : "Hijri year", hy), field(lang === "ar" ? "الشهر" : "Month", hm), field(lang === "ar" ? "اليوم" : "Day", hd));
  body.append(row2);
  const r = resultBox(body);
  const go = () => {
    const date = new Date(d.value + "T12:00:00");
    const hijri = new Intl.DateTimeFormat(lang === "ar" ? "ar-SA-u-ca-islamic" : "en-u-ca-islamic", {day:"numeric",month:"long",year:"numeric"}).format(date);
    let out = (lang === "ar" ? "الهجري: " : "Hijri: ") + hijri;
    const y = num(hy.value), m = num(hm.value), dd = num(hd.value);
    if (isFinite(y) && isFinite(m) && isFinite(dd)) {
      const jd = Math.floor((11 * y + 3) / 30) + 354 * y + 30 * m - Math.floor((m - 1) / 2) + dd + 1948440 - 385;
      const greg = new Date((jd - 2440588) * 86400000);
      out += "\n" + (lang === "ar" ? "الميلادي (تقريبي): " : "Gregorian (approx.): ") + greg.toISOString().slice(0, 10);
    }
    r.textContent = out;
  };
  body.append(btn(t().convert, go), r); go();
},
zakat(body) {
  const money = input("number", "10000"), gold = input("number", "0"), goldPrice = input("number", "65");
  const row = el("div", "row");
  row.append(field(lang === "ar" ? "المال النقدي" : "Cash & savings", money), field(lang === "ar" ? "الذهب (غرام)" : "Gold (grams)", gold), field(lang === "ar" ? "سعر غرام الذهب" : "Gold price / gram", goldPrice));
  body.append(row);
  const r = resultBox(body);
  body.append(btn(t().calculate, () => {
    const total = (num(money.value) || 0) + (num(gold.value) || 0) * (num(goldPrice.value) || 0);
    const nisab = 85 * (num(goldPrice.value) || 0);
    r.textContent = total >= nisab
      ? (lang === "ar" ? "إجمالي المال: " : "Total wealth: ") + fmt(total) + "\n" + (lang === "ar" ? "الزكاة المستحقة (٢.٥٪): " : "Zakat due (2.5%): ") + fmt(total * 0.025)
      : (lang === "ar" ? "المال دون النصاب (" : "Below nisab (") + fmt(nisab) + (lang === "ar" ? ") — لا زكاة مستحقة." : ") — no zakat due.");
  }), r);
},
adhkar(body) {
  let idx = 0, count = 0;
  const text = el("p", "big"); text.style.fontSize = "1.6rem"; text.style.textAlign = "center";
  const counter = el("p", "big"); counter.style.textAlign = "center";
  const draw = () => { text.textContent = ADHKAR[idx]; counter.textContent = count + " / 33"; };
  const row = el("div", "btn-row"); row.style.justifyContent = "center";
  row.append(btn(t().tap, () => { count++; if (count >= 33) { count = 0; idx = (idx + 1) % ADHKAR.length; } draw(); }));
  row.append(btn(lang === "ar" ? "الذكر التالي" : "Next dhikr", () => { idx = (idx + 1) % ADHKAR.length; count = 0; draw(); }, true));
  row.append(btn(t().reset, () => { count = 0; draw(); }, true));
  body.append(text, counter, row); draw();
},
tasbeeh(body) {
  const phrases = ["سبحان الله", "الحمد لله", "الله أكبر", "لا إله إلا الله", "أستغفر الله"];
  const sel = select(phrases.map((p) => [p, p]));
  let count = 0;
  const counter = el("p", "big"); counter.style.textAlign = "center"; counter.textContent = "0";
  const row = el("div", "row"); row.append(field(lang === "ar" ? "الذكر" : "Phrase", sel)); body.append(row, counter);
  const row2 = el("div", "btn-row"); row2.style.justifyContent = "center";
  row2.append(btn(t().tap, () => { count++; counter.textContent = count; if (navigator.vibrate && count % 33 === 0) navigator.vibrate(120); }));
  row2.append(btn(t().reset, () => { count = 0; counter.textContent = "0"; }, true));
  sel.addEventListener("change", () => { count = 0; counter.textContent = "0"; });
  body.append(row2);
},
names(body) {
  const grid = el("div", "names-grid");
  NAMES99.forEach((n, i) => { const c = el("div", "name-card"); c.append(el("div", "muted small", String(i + 1)), el("div", "ar", n[0]), el("div", "muted small", n[1])); grid.append(c); });
  body.append(grid);
},
ramadan(body) {
  const dates = ["2026-02-18", "2027-02-07", "2028-01-27", "2029-01-16", "2030-01-05"];
  const now = new Date();
  const next = dates.map((d) => new Date(d + "T00:00:00")).find((d) => d > now);
  const r = resultBox(body);
  if (next) {
    const days = Math.ceil((next - now) / 86400000);
    r.innerHTML = "";
    const big = el("div", "big", fmt(days, 0)); big.style.textAlign = "center";
    r.append(big, el("p", "muted", (lang === "ar" ? "يوم حتى رمضان (تقريبي، يعتمد على رؤية الهلال) — " : "days until Ramadan (approx., moon-sighting dependent) — ") + next.toISOString().slice(0, 10)));
    r.style.textAlign = "center";
  }
  body.append(r);
},
bmi(body) {
  const w = input("number", "70"), h = input("number", "170");
  const row = el("div", "row"); row.append(field(lang === "ar" ? "الوزن (كغ)" : "Weight (kg)", w), field(lang === "ar" ? "الطول (سم)" : "Height (cm)", h)); body.append(row);
  const r = resultBox(body);
  body.append(btn(t().calculate, () => {
    const bmi = num(w.value) / Math.pow(num(h.value) / 100, 2);
    if (!isFinite(bmi)) { r.textContent = t().invalid; return; }
    const cat = bmi < 18.5 ? ["Underweight", "نقص وزن"] : bmi < 25 ? ["Normal", "طبيعي"] : bmi < 30 ? ["Overweight", "زيادة وزن"] : ["Obese", "سمنة"];
    r.textContent = "BMI: " + fmt(bmi, 1) + " — " + cat[lang === "ar" ? 1 : 0];
  }), r);
},
age(body) {
  const d = input("date");
  const row = el("div", "row"); row.append(field(lang === "ar" ? "تاريخ الميلاد" : "Date of birth", d)); body.append(row);
  const r = resultBox(body);
  body.append(btn(t().calculate, () => {
    const birth = new Date(d.value), now = new Date();
    if (isNaN(birth) || birth > now) { r.textContent = t().invalid; return; }
    let y = now.getFullYear() - birth.getFullYear(), m = now.getMonth() - birth.getMonth(), dd = now.getDate() - birth.getDate();
    if (dd < 0) { m--; dd += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    const days = Math.floor((now - birth) / 86400000);
    r.textContent = lang === "ar" ? y + " سنة و" + m + " شهر و" + dd + " يوم (" + fmt(days, 0) + " يوم إجمالًا)" : y + " years, " + m + " months, " + dd + " days (" + fmt(days, 0) + " days total)";
  }), r);
},
percentage(body) {
  const a = input("number", "15"), b = input("number", "200");
  const row = el("div", "row"); row.append(field(lang === "ar" ? "النسبة ٪" : "Percent %", a), field(lang === "ar" ? "من القيمة" : "Of value", b)); body.append(row);
  const r = resultBox(body);
  body.append(btn(t().calculate, () => {
    const p = num(a.value), v = num(b.value);
    if (!isFinite(p) || !isFinite(v)) { r.textContent = t().invalid; return; }
    r.textContent = fmt(p) + "% " + (lang === "ar" ? "من" : "of") + " " + fmt(v) + " = " + fmt(v * p / 100) + "\n" + (lang === "ar" ? "بعد الزيادة: " : "After increase: ") + fmt(v * (1 + p / 100)) + "\n" + (lang === "ar" ? "بعد النقصان: " : "After decrease: ") + fmt(v * (1 - p / 100));
  }), r);
},
loan(body) {
  const principal = input("number", "10000"), rate = input("number", "5"), years = input("number", "5");
  const row = el("div", "row");
  row.append(field(lang === "ar" ? "مبلغ القرض" : "Loan amount", principal), field(lang === "ar" ? "الفائدة السنوية ٪" : "Annual rate %", rate), field(lang === "ar" ? "المدة (سنوات)" : "Term (years)", years));
  body.append(row);
  const r = resultBox(body);
  body.append(btn(t().calculate, () => {
    const P = num(principal.value), i = num(rate.value) / 1200, n = num(years.value) * 12;
    if (!isFinite(P) || !isFinite(n) || n <= 0) { r.textContent = t().invalid; return; }
    const emi = i === 0 ? P / n : P * i / (1 - Math.pow(1 + i, -n));
    r.textContent = (lang === "ar" ? "القسط الشهري: " : "Monthly payment: ") + fmt(emi) + "\n" + (lang === "ar" ? "إجمالي المدفوع: " : "Total paid: ") + fmt(emi * n) + "\n" + (lang === "ar" ? "إجمالي الفائدة: " : "Total interest: ") + fmt(emi * n - P);
  }), r);
},
gpa(body) {
  const ta = el("textarea"); ta.placeholder = lang === "ar" ? "كل سطر: الدرجة,الساعات — مثال:\nA,3\nB+,4" : "One per line: grade,credits — e.g.\nA,3\nB+,4";
  body.append(ta);
  const r = resultBox(body);
  const points = {"A":4,"A-":3.7,"B+":3.3,"B":3,"B-":2.7,"C+":2.3,"C":2,"C-":1.7,"D+":1.3,"D":1,"F":0};
  body.append(btn(t().calculate, () => {
    let total = 0, credits = 0;
    ta.value.split("\n").forEach((line) => { const parts = line.split(","); if (parts.length === 2) { const g = parts[0].trim().toUpperCase(), c = num(parts[1]); if (g in points && isFinite(c)) { total += points[g] * c; credits += c; } } });
    r.textContent = credits ? "GPA: " + fmt(total / credits, 2) + " / 4.00 (" + fmt(credits, 0) + (lang === "ar" ? " ساعة)" : " credits)") : t().invalid;
  }), r);
},
datediff(body) {
  const a = input("date"), b = input("date");
  a.value = new Date().toISOString().slice(0, 10);
  const row = el("div", "row"); row.append(field(t().from, a), field(t().to, b)); body.append(row);
  const r = resultBox(body);
  body.append(btn(t().calculate, () => {
    const days = Math.round((new Date(b.value) - new Date(a.value)) / 86400000);
    r.textContent = isFinite(days) ? fmt(Math.abs(days), 0) + (lang === "ar" ? " يوم (" : " days (") + fmt(Math.abs(days) / 7, 1) + (lang === "ar" ? " أسبوع)" : " weeks)") : t().invalid;
  }), r);
},
currency(body) {
  const rates = {USD:1,EUR:0.92,GBP:0.79,OMR:0.385,SAR:3.75,AED:3.67,KWD:0.31,QAR:3.64,EGP:48.5,SDG:600,INR:83.5,PKR:278};
  const amt = input("number", "100");
  const from = select(Object.keys(rates).map((c) => [c, c])), to = select(Object.keys(rates).map((c) => [c, c]));
  to.value = "OMR";
  const row = el("div", "row"); row.append(field(t().amount, amt), field(t().from, from), field(t().to, to)); body.append(row);
  const r = resultBox(body);
  body.append(btn(t().convert, () => {
    const v = num(amt.value);
    r.textContent = isFinite(v) ? fmt(v) + " " + from.value + " = " + fmt(v / rates[from.value] * rates[to.value]) + " " + to.value + "\n" + t().staticRates : t().invalid;
  }), r);
},
unit(body) {
  const groups = {
    length:{m:1,km:1000,cm:0.01,mm:0.001,mi:1609.34,yd:0.9144,ft:0.3048,in:0.0254},
    weight:{kg:1,g:0.001,t:1000,lb:0.4536,oz:0.02835},
    volume:{l:1,ml:0.001,gal:3.785},
    temp:{c:0,f:0,k:0}
  };
  const group = select([["length", lang === "ar" ? "الطول" : "Length"],["weight", lang === "ar" ? "الوزن" : "Weight"],["volume", lang === "ar" ? "الحجم" : "Volume"],["temp", lang === "ar" ? "الحرارة" : "Temperature"]]);
  const amt = input("number", "1"), from = el("select"), to = el("select");
  const fill = () => { [from, to].forEach((s) => { s.innerHTML = ""; Object.keys(groups[group.value]).forEach((u) => { const o = el("option", null, u); o.value = u; s.append(o); }); }); to.selectedIndex = 1; };
  group.addEventListener("change", fill); fill();
  const row = el("div", "row"); row.append(field(lang === "ar" ? "النوع" : "Type", group), field(t().amount, amt), field(t().from, from), field(t().to, to)); body.append(row);
  const r = resultBox(body);
  body.append(btn(t().convert, () => {
    const v = num(amt.value); if (!isFinite(v)) { r.textContent = t().invalid; return; }
    let out;
    if (group.value === "temp") {
      const c = from.value === "c" ? v : from.value === "f" ? (v - 32) * 5 / 9 : v - 273.15;
      out = to.value === "c" ? c : to.value === "f" ? c * 9 / 5 + 32 : c + 273.15;
    } else out = v * groups[group.value][from.value] / groups[group.value][to.value];
    r.textContent = fmt(v) + " " + from.value + " = " + fmt(out, 4) + " " + to.value;
  }), r);
},
word(body) {
  const ta = el("textarea"); ta.placeholder = lang === "ar" ? "الصق النص هنا…" : "Paste your text here…";
  body.append(ta);
  const r = resultBox(body);
  const update = () => {
    const text = ta.value;
    const words = (text.match(/\S+/g) || []).length;
    const sentences = (text.match(/[.!?؟۔]+/g) || []).length;
    r.textContent = (lang === "ar" ? "الكلمات: " : "Words: ") + fmt(words, 0) + "\n" + (lang === "ar" ? "الأحرف: " : "Characters: ") + fmt(text.length, 0) + "\n" + (lang === "ar" ? "الأحرف بدون مسافات: " : "Characters (no spaces): ") + fmt(text.replace(/\s/g, "").length, 0) + "\n" + (lang === "ar" ? "الجمل: " : "Sentences: ") + fmt(sentences, 0) + "\n" + (lang === "ar" ? "وقت القراءة: " : "Reading time: ") + fmt(words / 200, 1) + (lang === "ar" ? " دقيقة" : " min");
  };
  ta.addEventListener("input", update); body.append(r); update();
},
case(body) {
  const ta = el("textarea"); ta.placeholder = lang === "ar" ? "اكتب النص هنا…" : "Type your text here…";
  body.append(ta);
  const out = el("textarea"); out.readOnly = true;
  const modes = [
    ["UPPERCASE", (s) => s.toUpperCase()],
    ["lowercase", (s) => s.toLowerCase()],
    ["Title Case", (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())],
    ["Sentence case", (s) => s.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase())],
    ["aLtErNaTiNg", (s) => s.split("").map((c, i) => i % 2 ? c.toUpperCase() : c.toLowerCase()).join("")]
  ];
  const row = el("div", "btn-row");
  modes.forEach((m) => row.append(btn(m[0], () => out.value = m[1](ta.value), true)));
  row.append(copyBtn(() => out.value));
  body.append(row, out);
},
markdown(body) {
  const ta = el("textarea"); ta.value = "# Hello ✦\n\nWrite **bold**, *italic*, `code` and [links](https://example.com).\n\n- Item one\n- Item two\n\n> A quote";
  body.append(ta);
  const r = resultBox(body); r.style.whiteSpace = "normal";
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`(.+?)`/g, "<code>$1</code>").replace(/\[(.+?)\]\((https?:[^)\s]+)\)/g, "<a href=\"$2\" target=\"_blank\" rel=\"noopener\">$1</a>");
  const render = () => {
    const lines = ta.value.split("\n"); let html = "", inList = false;
    lines.forEach((line) => {
      if (/^#{1,3}\s/.test(line)) { const lvl = line.match(/^#+/)[0].length; html += "<h" + lvl + ">" + inline(line.replace(/^#+\s/, "")) + "</h" + lvl + ">"; }
      else if (/^-\s/.test(line)) { if (!inList) { html += "<ul>"; inList = true; } html += "<li>" + inline(line.slice(2)) + "</li>"; }
      else { if (inList) { html += "</ul>"; inList = false; } if (/^>\s/.test(line)) html += "<blockquote>" + inline(line.slice(2)) + "</blockquote>"; else if (line.trim()) html += "<p>" + inline(line) + "</p>"; }
    });
    if (inList) html += "</ul>";
    r.innerHTML = html;
  };
  ta.addEventListener("input", render); body.append(r); render();
},
json(body) {
  const ta = el("textarea"); ta.placeholder = "{\"name\":\"ToolNest\",\"tools\":26}";
  body.append(ta);
  const out = el("textarea"); out.readOnly = true;
  const r = resultBox(body);
  const row = el("div", "btn-row");
  const run = (fn) => () => { try { out.value = fn(JSON.parse(ta.value)); r.textContent = lang === "ar" ? "JSON صحيح ✓" : "Valid JSON ✓"; } catch (e) { r.textContent = (lang === "ar" ? "JSON غير صحيح: " : "Invalid JSON: ") + e.message; } };
  row.append(btn(lang === "ar" ? "تنسيق" : "Format", run((o) => JSON.stringify(o, null, 2))));
  row.append(btn(lang === "ar" ? "تصغير" : "Minify", run((o) => JSON.stringify(o)), true));
  row.append(copyBtn(() => out.value));
  body.append(row, out, r);
},
base64(body) {
  const ta = el("textarea"); ta.placeholder = lang === "ar" ? "النص هنا…" : "Text here…";
  body.append(ta);
  const out = el("textarea"); out.readOnly = true;
  const row = el("div", "btn-row");
  row.append(btn(lang === "ar" ? "تشفير" : "Encode", () => { try { out.value = btoa(String.fromCharCode(...new TextEncoder().encode(ta.value))); } catch (e) { out.value = t().error; } }));
  row.append(btn(lang === "ar" ? "فك التشفير" : "Decode", () => { try { out.value = new TextDecoder().decode(Uint8Array.from(atob(ta.value.trim()), (c) => c.charCodeAt(0))); } catch (e) { out.value = t().invalid; } }, true));
  row.append(copyBtn(() => out.value));
  body.append(row, out);
},
color(body) {
  const picker = input("color"); picker.value = "#c9a227"; picker.style.height = "52px"; picker.style.padding = "4px";
  const hex = input("text", "#c9a227", "#c9a227");
  const row = el("div", "row"); row.append(field(lang === "ar" ? "اختر لونًا" : "Pick a color", picker), field("HEX", hex)); body.append(row);
  const swatch = el("div", "swatch"); body.append(swatch);
  const r = resultBox(body);
  const show = (value) => {
    const m = value.replace("#", "").match(/^([0-9a-f]{6})$/i); if (!m) { r.textContent = t().invalid; return; }
    const n = parseInt(m[1], 16), R = n >> 16 & 255, G = n >> 8 & 255, B = n & 255;
    const max = Math.max(R, G, B) / 255, min = Math.min(R, G, B) / 255, l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min) { const d = max - min; s = l > 0.5 ? d / (2 - max - min) : d / (max + min); const r1 = R / 255, g1 = G / 255, b1 = B / 255; h = max === r1 ? (g1 - b1) / d + (g1 < b1 ? 6 : 0) : max === g1 ? (b1 - r1) / d + 2 : (r1 - g1) / d + 4; h *= 60; }
    swatch.style.background = "#" + m[1];
    r.textContent = "HEX: #" + m[1].toUpperCase() + "\nRGB: rgb(" + R + ", " + G + ", " + B + ")\nHSL: hsl(" + Math.round(h) + ", " + Math.round(s * 100) + "%, " + Math.round(l * 100) + "%)";
  };
  picker.addEventListener("input", () => { hex.value = picker.value; show(picker.value); });
  hex.addEventListener("input", () => show(hex.value));
  body.append(r); show("#c9a227");
},
qr(body) {
  const ta = el("textarea"); ta.placeholder = "https://2mzya.github.io/"; ta.style.minHeight = "70px";
  body.append(ta);
  const out = el("div"); out.id = "qrOut"; body.append(out);
  const row = el("div", "btn-row");
  row.append(btn(t().generate, () => {
    out.innerHTML = "";
    if (window.QRCode) new QRCode(out, {text: ta.value || "ToolNest", width: 220, height: 220});
    else { const img = el("img"); img.src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(ta.value || "ToolNest"); img.alt = "QR"; out.append(img); }
  }));
  body.append(row);
},
password(body) {
  const len = input("number", "16", "16");
  const row = el("div", "row"); row.append(field(lang === "ar" ? "الطول" : "Length", len)); body.append(row);
  const out = input("text"); out.readOnly = true;
  const gen = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*()-_=+";
    const n = Math.min(64, Math.max(6, num(len.value) || 16));
    const arr = new Uint32Array(n); crypto.getRandomValues(arr);
    out.value = Array.from(arr, (v) => chars[v % chars.length]).join("");
  };
  const row2 = el("div", "btn-row"); row2.append(btn(t().generate, gen), copyBtn(() => out.value));
  body.append(out, row2); gen();
},
random(body) {
  const min = input("number", "1", "1"), max = input("number", "100", "100"), qty = input("number", "1", "1");
  const row = el("div", "row"); row.append(field(lang === "ar" ? "الأدنى" : "Min", min), field(lang === "ar" ? "الأعلى" : "Max", max), field(lang === "ar" ? "العدد" : "How many", qty)); body.append(row);
  const r = resultBox(body); r.style.textAlign = "center";
  body.append(btn(t().generate, () => {
    const lo = Math.ceil(num(min.value)), hi = Math.floor(num(max.value)), q = Math.min(100, Math.max(1, num(qty.value) || 1));
    if (!isFinite(lo) || !isFinite(hi) || hi < lo) { r.textContent = t().invalid; return; }
    const arr = new Uint32Array(q); crypto.getRandomValues(arr);
    r.innerHTML = "";
    r.append(el("div", "big", Array.from(arr, (v) => lo + v % (hi - lo + 1)).join(" · ")));
  }), r);
},
stopwatch(body) {
  const display = el("p", "big", "00:00.0"); display.style.textAlign = "center";
  let startAt = 0, elapsed = 0, timer = null, countdown = 0;
  const fmtTime = (ms) => { const s = Math.max(0, ms) / 1000; return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(Math.floor(s % 60)).padStart(2, "0") + "." + Math.floor(s * 10 % 10); };
  const tick = () => { display.textContent = fmtTime(countdown ? countdown - (Date.now() - startAt) : elapsed + Date.now() - startAt); if (countdown && countdown - (Date.now() - startAt) <= 0) { clearInterval(timer); timer = null; display.textContent = "00:00.0"; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } };
  const mins = input("number", "5");
  const row = el("div", "row"); row.append(field(lang === "ar" ? "المؤقت (دقائق، اتركه فارغًا لساعة الإيقاف)" : "Timer minutes (blank = stopwatch)", mins)); body.append(display, row);
  const row2 = el("div", "btn-row"); row2.style.justifyContent = "center";
  row2.append(btn(t().start, () => { if (timer) return; countdown = num(mins.value) > 0 && elapsed === 0 ? num(mins.value) * 60000 : countdown; startAt = Date.now(); timer = setInterval(tick, 50); }));
  row2.append(btn(t().pause, () => { if (!timer) return; clearInterval(timer); timer = null; if (countdown) countdown -= Date.now() - startAt; else elapsed += Date.now() - startAt; }, true));
  row2.append(btn(t().reset, () => { clearInterval(timer); timer = null; elapsed = 0; countdown = 0; display.textContent = "00:00.0"; }, true));
  body.append(row2);
}
};
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((e) => { e.textContent = t()[e.dataset.i18n]; });
  document.querySelectorAll("[data-i18n-ph]").forEach((e) => { e.placeholder = t()[e.dataset.i18nPh]; });
  $("#langToggle").textContent = lang === "ar" ? "English" : "العربية";
  renderFilters(); renderGrid();
  if (activeTool) openTool(activeTool, false);
}
function renderFilters() {
  const wrap = $("#filters"); wrap.innerHTML = "";
  [["all", t().all], ["fav", lang === "ar" ? "★ المفضلة" : "★ Favorites"], ["recent", lang === "ar" ? "الأخيرة" : "Recent"]].concat(Object.keys(CATS).map((c) => [c, CATS[c][lang]])).forEach((pair) => {
    const chip = el("button", "chip" + (activeCat === pair[0] ? " active" : ""), pair[1]);
    chip.type = "button";
    chip.addEventListener("click", () => { activeCat = pair[0]; renderFilters(); renderGrid(); });
    wrap.append(chip);
  });
}
function renderGrid() {
  const q = $("#search").value.trim().toLowerCase();
  const grid = $("#toolGrid"); grid.innerHTML = "";
  const list = TOOLS.filter((tool) => (activeCat === "all" || tool.cat === activeCat) && (!q || tool.en.join(" ").toLowerCase().includes(q) || tool.ar.join(" ").includes(q)));
  const favs = JSON.parse(localStorage.getItem("toolnest-favs") || "[]");
  const recents = JSON.parse(localStorage.getItem("toolnest-recent") || "[]");
  const ordered = activeCat === "fav" ? list.filter((x) => favs.includes(x.id)) : activeCat === "recent" ? recents.map((id) => TOOLS.find((x) => x.id === id)).filter(Boolean).filter((x) => !q || x.en.join(" ").toLowerCase().includes(q) || x.ar.join(" ").includes(q)) : list;
  ordered.forEach((tool) => {
    const card = el("button", "card");
    const star = el("span", "star", favs.includes(tool.id) ? "★" : "☆");
    star.title = lang === "ar" ? "المفضلة" : "Favorite";
    star.addEventListener("click", (e) => { e.stopPropagation(); const f = JSON.parse(localStorage.getItem("toolnest-favs") || "[]"); const i = f.indexOf(tool.id); if (i >= 0) f.splice(i, 1); else f.push(tool.id); localStorage.setItem("toolnest-favs", JSON.stringify(f)); renderGrid(); });
    card.append(star, el("div", "cat", CATS[tool.cat][lang] + " ✦"), el("h3", null, tool[lang][0]), el("p", null, tool[lang][1]), el("div", "open", t().open));
    card.addEventListener("click", () => openTool(tool.id, true));
    grid.append(card);
  });
  $("#noResults").classList.toggle("hidden", ordered.length > 0);
}
function openTool(id, scroll) {
  activeTool = id;
  const rec = JSON.parse(localStorage.getItem("toolnest-recent") || "[]").filter((x) => x !== id); rec.unshift(id); localStorage.setItem("toolnest-recent", JSON.stringify(rec.slice(0, 12)));
  const tool = TOOLS.find((x) => x.id === id);
  $("#panelCat").textContent = CATS[tool.cat][lang] + " ✦";
  $("#panelTitle").textContent = tool[lang][0];
  $("#panelDesc").textContent = tool[lang][1];
  const body = $("#panelBody"); body.innerHTML = "";
  RENDER[id](body);
  $("#toolPanel").classList.remove("hidden");
  history.replaceState(null, "", "#" + id);
  if (scroll) $("#toolPanel").scrollIntoView({behavior: "smooth"});
}
$("#langToggle").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("toolnest-lang", lang); applyLang(); });
$("#search").addEventListener("input", renderGrid);
$("#backBtn").addEventListener("click", () => { activeTool = null; $("#toolPanel").classList.add("hidden"); history.replaceState(null, "", "#tools"); $("#tools").scrollIntoView({behavior: "smooth"}); });
applyLang();
if (location.hash && TOOLS.some((x) => x.id === location.hash.slice(1))) openTool(location.hash.slice(1), false);
