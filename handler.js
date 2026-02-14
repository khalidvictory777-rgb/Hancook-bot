import fs from 'fs';
import path from 'path';
import { startTime } from './index.js';
import { Sticker, StickerTypes } from 'wa-sticker-formatter';
import { downloadContentFromMessage } from '@whiskeysockets/baileys';

const DATA_DIR = './data';
const USERS_DB = path.join(DATA_DIR, 'users.json');
const GAMES_DB = path.join(DATA_DIR, 'games.json');
const AUTH_DB = path.join(DATA_DIR, 'authorized.json');
const SETTINGS_DB = path.join(DATA_DIR, 'settings.json');
const STATS_DB = path.join(DATA_DIR, 'stats.json');
const REPLIES_DB = path.join(DATA_DIR, 'replies.json');
const SHOP_DB = path.join(DATA_DIR, 'shop.json');
const ACTIVITY_STATS_DB = path.join(DATA_DIR, 'activity_stats.json');

function initDB() {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    if (!fs.existsSync(USERS_DB)) fs.writeFileSync(USERS_DB, JSON.stringify({}));
    if (!fs.existsSync(GAMES_DB)) fs.writeFileSync(GAMES_DB, JSON.stringify({}));
    if (!fs.existsSync(AUTH_DB)) fs.writeFileSync(AUTH_DB, JSON.stringify([]));
    if (!fs.existsSync(SETTINGS_DB)) fs.writeFileSync(SETTINGS_DB, JSON.stringify({ active: true, zikrActive: true, zikrGroups: [], scratchCodes: [], lastCodeUpdate: 0, rewardGroups: [], stickerPack: 'Hancook-Bot', stickerAuthor: 'Hancook' }));
    if (!fs.existsSync(STATS_DB)) fs.writeFileSync(STATS_DB, JSON.stringify({ date: new Date().toLocaleDateString('en-US', {timeZone: 'Asia/Riyadh'}), users: {} }));
    if (!fs.existsSync(REPLIES_DB)) fs.writeFileSync(REPLIES_DB, JSON.stringify({}));
    if (!fs.existsSync(SHOP_DB)) fs.writeFileSync(SHOP_DB, JSON.stringify({ userShops: {} }));
}

const getDB = (file) => { initDB(); try { return JSON.parse(fs.readFileSync(file, 'utf-8')); } catch { return file.endsWith('json') ? {} : []; } };
const saveDB = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

const footer = "\n*『𝑯𝒂𝒏𝒄𝒐𝒄𝒌⊰❄️⊱𝒃𝒐𝒕』*";
const BANK_CAP = 999999999999999999;

const azkar = [
    "🌿 سُبحان الله وبحمده، سُبحان الله العظيم.",
    "🌿 لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
    "🌿 اللهم صلِّ وسلم على نبينا محمد.",
    "🌿 أستغفر الله العظيم وأتوب إليه.",
    "🌿 لا حول ولا قوة إلا بالله العلي العظيم.",
    "🌿 سُبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر.",
    "🌿 ربي اغفر لي ولوالدي وللمؤمنين والمؤمنات.",
    "🌿 حسبي الله ونعم الوكيل.",
    "🌿 لا إله إلا أنت سبحانك إني كنت من الظالمين.",
    "🌿 اللهم إنك عفو كريم تحب العفو فاعفُ عنا.",
    "🌿 يا حي يا قيوم برحمتك أستغيث.",
    "🌿 رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.",
    "🌿 اللهم آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار.",
    "🌿 سبحان الله وبحمده عدد خلقه، ورضا نفسه، وزنة عرشه، ومداد كلماته.",
    "🌿 اللهم اكفني بحلالك عن حرامك، وأغنني بفضلك عمن سواك.",
    "🌿 اللهم إني أسألك الهدى والتقى والعفاف والغنى.",
    "🌿 يا مقلب القلوب ثبت قلبي على دينك.",
    "🌿 الحمد لله حمداً كثيراً طيباً مباركاً فيه.",
    "🌿 اللهم إني أسألك علماً نافعاً، ورزقاً طيباً، وعملاً متقبلاً.",
    "🌿 استغفر الله الذي لا إله إلا هو الحي القيوم وأتوب إليه."
];

const shopItems = [
    { id: 1, name: "🏎️ سيارة فيراري", price: 1000000 },
    { id: 2, name: "✈️ طائرة خاصة", price: 50000000 },
    { id: 3, name: "🚢 يخت فاخر", price: 20000000 },
    { id: 4, name: "🏰 قصر ملكي", price: 100000000 },
    { id: 5, name: "💎 ماسة نادرة", price: 5000000 },
    { id: 6, name: "🏨 فندق 5 نجوم", price: 200000000 },
    { id: 7, name: "🏝️ جزيرة خاصة", price: 500000000 },
    { id: 8, name: "🚀 رحلة للفضاء", price: 10000000 },
    { id: 9, name: "⚽ نادي كرة قدم", price: 300000000 },
    { id: 10, name: "🏢 ناطحة سحاب", price: 800000000 }
];

const jobs = ["طيار", "مبرمج", "طبيب", "مهندس", "عامل", "تاجر", "مدرس"];
const animeChars = ["ناروتو", "لوفي", "زورو", "سانجي", "إيتاتشي", "ليفاي", "ميكاسا", "إيرين", "غوكو", "فيجيتا", "ريك", "ديريل", "نيغان", "ميشون", "هانكوك", "ساسكي", "مادارا", "كاكاشي", "غارا", "هيناتا", "نامي", "روبين", "ايس", "سابو", "تيتش", "شانكس", "دوفلامينغو", "لاو", "كيد", "باغي", "غون", "كيلوا", "كورابيكا", "يوريو", "هيسوكا", "نيتيرو", "ميرويم", "سايتاما", "جينوس", "تاتسوماكي", "تانجيرو", "نيزوكو", "زينيتسو", "إينوسكي", "رينغوكو", "موزان", "غيو", "شينوبو", "كانروجي", "أوزوي", "غلين", "كارل", "شين", "ماغي", "ساشا", "أبراهام", "يوجين", "روزيتا", "جوديث", "ألفا"];

const flagsData = { "🇾🇪": "اليمن", "🇸🇦": "السعودية", "🇪🇬": "مصر", "🇵🇸": "فلسطين", "🇲🇦": "المغرب", "🇶🇦": "قطر", "🇦🇪": "الامارات", "🇰🇼": "الكويت", "🇯🇵": "اليابان", "🇧🇷": "البرازيل", "🇩🇿": "الجزائر", "🇮🇶": "العراق", "🇸🇾": "سوريا", "🇱🇧": "لبنان", "🇯🇴": "الاردن", "🇴🇲": "عمان", "🇧🇭": "البحرين", "🇹🇳": "تونس", "🇱🇾": "ليبيا", "🇸🇩": "السودان", "🇲🇷": "موريتانيا", "🇸🇴": "الصومال", "🇩🇯": "جيبوتي", "🇰🇲": "جزر القمر", "🇺🇸": "امريكا", "🇬🇧": "بريطانيا", "🇫🇷": "فرنسا", "🇩🇪": "المانيا", "🇮🇹": "ايطاليا", "🇪🇸": "اسبانيا", "🇷🇺": "روسيا", "🇨🇳": "الصين", "🇰🇷": "كوريا الجنوبية", "🇮🇳": "الهند", "🇹🇷": "تركيا", "🇨🇦": "كندا", "🇦🇺": "استراليا", "🇲🇽": "المكسيك", "🇦🇷": "الارجنتين", "🇵🇹": "البرتغال", "🇳🇱": "هولندا", "🇧🇪": "بلجيكا", "🇨🇭": "سويسرا", "🇸🇪": "السويد", "🇳🇴": "النرويج", "🇩🇰": "الدنمارك", "🇫🇮": "فنلندا", "🇬🇷": "اليونان", "🇿🇦": "جنوب افريقيا", "🇳🇬": "نيجيريا" };
const emojiData = { "🦁": "أسد", "🍎": "تفاحة", "🥕": "جزر", "🍌": "موز", "🐘": "فيل", "🍓": "فراولة", "🦒": "زرافة", "🍔": "همبرغر", "🍕": "بيتزا", "🐼": "باندا", "🐒": "قرد", "🐯": "نمر", "🦓": "حمار وحشي", "🐫": "جمل", "🐎": "حصان", "🐑": "خروف", "🐓": "ديك", "🐧": "بطريق", "🐬": "دولفين", "🦈": "قرش", "🍇": "عنب", "🍉": "بطيخ", "🍒": "كرز", "🍍": "أناناس", "🥑": "أفوكادو", "🌽": "ذرة", "🥦": "بروكلي", "🍦": "آيس كريم", "🍩": "دونات", "🍪": "كوكيز" };

const emojisList = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🤩", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥", "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶", "😐", "😑", "😬", "🙄", "😯", "😦", "😧", "😮", "😲", "🥱", "😴", "🤤", "😪", "😵", "🤐", "🥴", "🤢", "🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈", "👿", "👹", "👺", "🤡", "💩", "👻", "💀", "☠️", "👽", "👾", "🤖", "🎃", "😺", "😸", "😻", "😼", "😽", "🙀", "😿", "😾"];

const wouldYouRather = [
    "تعيش في الغابة أو تعيش في الصحراء؟", "تكون غني وحزين أو فقير وسعيد؟", "تطير أو تختفي؟", "تعرف مستقبلك أو تغير ماضيك؟", "تعيش بدون إنترنت أو بدون كهرباء؟",
    "تأكل بصل نيء أو تأكل ليمون حامض؟", "تكون مشهور ومكروه أو غير معروف ومحبوب؟", "تنام في مكان بارد جداً أو حار جداً؟", "تتكلم كل لغات العالم أو تتكلم مع الحيوانات؟", "تكون بطل خارق أو ساحر؟",
    "تعيش في الفضاء أو تحت البحر؟", "تخسر حاسة السمع أو حاسة البصر؟", "تكون دائماً متأخر أو دائماً مبكر جداً؟", "تأكل بيتزا للأبد أو برجر للأبد؟", "تكون ذكي جداً أو قوي جداً؟",
    "تعيش في الماضي أو في المستقبل؟", "تكون أصغر person في العالم أو أكبر شخص؟", "تمشي حافي على زجاج أو على جمر؟", "تكون عندك ذاكرة قوية أو تنسى الهموم؟", "تكون ملك في جزيرة أو مواطن في مدينة؟",
    "تأكل أكل حار جداً أو بارد جداً؟", "تكون دائماً تعبان أو دائماً جوعان؟", "تعيش بدون موسيقى أو بدون أفلام؟", "تكون عندك سيارة أحلامك أو بيت أحلامك؟", "تكون مشهور في اليوتيوب أو في التيك توك؟",
    "تلبس ملابس شتوية في الصيف أو صيفية في الشتاء؟", "تكون دائماً تضحك أو دائماً جاد؟", "تعيش في مدينة مزدحمة أو قرية هادئة؟", "تكون عندك أجنحة أو ذيل؟", "تأكل حلويات فقط أو موالح فقط؟",
    "تكون بطل في فيلم رعب أو فيلم كوميدي؟", "تعرف متى ستموت أو كيف ستموت؟", "تكون عندك قوة الجليد أو قوة النار؟", "تعيش بدون هاتف أو بدون تلفاز؟", "تكون دائماً عطشان أو دائماً نعسان؟",
    "تكون عندك قطة أو كلب؟", "تسافر بالقطار أو بالطائرة؟", "تكون رسام مشهور أو عازف مشهور؟", "تأكل في مطعم فاخر أو تطبخ في البيت؟", "تكون عندك حديقة كبيرة أو مسبح كبير؟",
    "تعيش في ناطحة سحاب أو في كوخ؟", "تكون دائماً لابس رسمي أو دائماً لابس رياضي؟", "تكون عندك قدرة قراءة الأفكار أو رؤية المستقبل؟", "تأكل فواكه فقط أو خضروات فقط؟", "تكون دائماً في ضوء الشمس أو في ضوء القمر؟",
    "تكون عندك سرعة البرق أو قوة العملاق؟", "تعيش بدون أصدقاء أو بدون عائلة؟", "تكون دائماً فائز أو دائماً محظوظ؟", "تأكل أخطبوط أو تأكل حشرات؟", "تكون عندك حياة طويلة ومملة أو قصيرة ومثيرة؟"
];


const mentionActivities = [
    "نايم على بطنه", "يحب الأكل كثير", "دايم يسحب على العيال", "ملك الهيبة في القروب", "أكثر واحد يسولف", "دايم يغير صورة العرض", "يحب النوم أكثر من حياته", "أذكى واحد فينا", "دايم يضيع جواله", "يحب السفر والرحلات", "قلبه أبيض وطيب", "دايم متصل وما يرد", "فنان في الطبخ", "يحب أفلام الرعب", "دايم يضحك بدون سبب", "ملك التصاميم", "صوته جميل في الغناء", "دايم ينسى وين حط مفاتيحه", "يحب القطط بجنون", "دايم يتأخر عن المواعيد", "يحب القهوة السوداء", "دايم يسوي نفسه فاهم", "ملك الستيكرات في الواتس", "يحب الرياضة والجيم", "دايم يرسل أخبار غلط", "قلبه ميت من الرعب", "يحب يقرأ كتب", "دايم يغير نكه في القروب", "يحب الألعاب الإلكترونية", "دايم يطلب من المطاعم", "صانع المشاكل في القروب", "دايم يحذف رسائله", "يحب الشتاء والمطر", "دايم يرسل ريكوردات طويلة", "ملك الفعاليات", "يحب التصوير الاحترافي", "دايم يسوي نفسه نايم", "يحب السيارات السريعة", "دايم يرسل نكت قديمة", "ملك الهدوء", "يحب يجمع العطور", "دايم يرسل في الوقت الخطأ", "يحب المغامرات", "دايم يراقب بصمت", "ملك الكشخة", "يحب الأنمي والمانجا", "دايم يسوي منشن للكل", "يحب الشعر والقصائد", "دايم يرسل صباح الخير", "ملك الردود السريعة", "يحب البحر والسباحة", "دايم يرسل فيديوهات تيك توك", "يحب العزلة والهدوء", "دايم ينسى يشحن جواله", "ملك الثقافة", "يحب الأكل الحار", "دايم يسأل أسئلة غريبة", "يحب الطبيعة والخضرة", "دايم يرسل صور أكله", "ملك التواضع", "يحب يلبس ماركات", "دايم يسوي نفسه مشغول", "يحب التاريخ والقصص القديمة", "دايم يرسل أدعية", "ملك التفاؤل", "يحب الرسم والتلوين", "دايم يرسل ملصقات مضحكة", "يحب التكنولوجيا والذكاء الاصطناعي", "دايم يرسل في نص الليل", "ملك القروب الحقيقي"
];

const animeQuiz = [
    { q: "من هو بطل أنمي ون بيس؟", a: "لوفي" }, { q: "ما هو اسم سيف زورو الذي حصل عليه من وانو؟", a: "انما" }, { q: "من هو مدرب ناروتو الأول؟", a: "ايروكا" }, { q: "ما هو اسم والد لوفي؟", a: "دراغون" }, { q: "من قتل إيتاتشي أوتشيها؟", a: "ساسكي" },
    { q: "ما هو اسم الوحش داخل ناروتو؟", a: "كوراما" }, { q: "من هو قبطان طاقم قراصنة القلب؟", a: "لاو" }, { q: "ما هو اسم الأنمي الذي فيه عملاقة؟", a: "هجوم العمالقة" }, { q: "من هو أقوى رجل في العالم في ون بيس سابقاً؟", a: "اللحية البيضاء" }, { q: "ما هو اسم بطل أنمي دراغون بول؟", a: "غوكو" },
    { q: "من هو الشخص الذي أعطى لوفي قبعته القشية؟", a: "شانكس" }, { q: "ما هو اسم عين ساسكي اليسرى؟", a: "رينغان" }, { q: "من هو بطل أنمي القناص؟", a: "غون" }, { q: "ما هو اسم والد غون؟", a: "جين" }, { q: "من هو بطل أنمي بليتش؟", a: "ايتشيغو" },
    { q: "ما هو اسم السيف الخاص بـ ميهوك؟", a: "يورو" }, { q: "من هو الأخ الأكبر لناروتو بالتبني؟", a: "ايروكا" }, { q: "ما هو اسم فاكهة لوفي؟", a: "نيكا" }, { q: "من هو بطل أنمي ديمون سلاير؟", a: "تانجيرو" }, { q: "ما هو اسم أخت تانجيرو؟", a: "نيزوكو" },
    { q: "ما هو اسم بطل أنمي طوكيو غول? ", a: "كانيكي" }, { q: "من هو بطل أنمي فايري تيل? ", a: "ناتسو" }, { q: "ما هو اسم القطة في فايري تيل? ", a: "هابي" }, { q: "من هو بطل أنمي الخطايا السبع المميتة؟", a: "ميليوداس" }, { q: "ما هو اسم خنزير ميليوداس؟", a: "هوك" },
    { q: "من هو بطل أنمي دريفترز؟", a: "تويوهيسا" }, { q: "ما هو اسم بطل أنمي كود غياس؟", a: "لولوش" }, { q: "من هو بطل أنمي سورد آرت أونلاين؟", a: "كيريتو" }, { q: "ما هو اسم حبيبة كيريتو؟", a: "أسونا" }, { q: "من هو بطل أنمي ري زيرو؟", a: "سوبارو" },
    { q: "ما هو اسم الخادمة الزرقاء في ري زيرو؟", a: "ريم" }, { q: "من هو بطل أنمي نو غيم نو لايف؟", a: "سورا" }, { q: "ما هو اسم أخت سورا؟", a: "شيرو" }, { q: "من هو بطل أنمي أوفرلورد؟", a: "آينز" }, { q: "ما هو اسم بطل أنمي تاتيت نو يوشا؟", a: "ناوفومي" },
    { q: "من هو بطل أنمي موشوكو تينسي؟", a: "روديوس" }, { q: "ما هو اسم بطل أنمي بلو لوك؟", a: "ايساغي" }, { q: "من هو بطل أنمي هايكيو؟", a: "هيناتا" }, { q: "ما هو اسم بطل أنمي كوروكو نو باسكت؟", a: "كوروكو" }, { q: "من هو بطل أنمي هاجيمي نو ايبو؟", a: "ايبو" }
];

const commands = {
    'اوامر': { category: 'النظام', desc: 'عرض قائمة الأوامر', handler: async (sock, m) => {
        let help = `*‏┫───〈 ❄️ قـائـمـة الأوامـر 〉───┣*\n\n`;
        help += `*‏┫───〈 ⚙️ الـنـظـام 〉───┣*\n\n`;
        help += `*• [ .اوامر ] :* عرض هذه القائمة\n`;
        help += `*• [ .بوا ] :* عرض صورة هانكوك ومعلومات البوت\n`;
        help += `*• [ .المطور ] :* معلومات مطور البوت\n`;
        help += `*• [ .شات ] :* إحصائيات التفاعل اليومي\n`;
        help += `*• [ .قر ] :* رابط مجموعة الدعم\n\n`;

        help += `*‏┫───〈 🏦 الـبـنـك 〉───┣*\n\n`;
        help += `*• [ .انش ] :* إنشاء حساب بنكي\n`;
        help += `*• [ .حس ] :* تفاصيل حسابك البنكي\n`;
        help += `*• [ .مح ] :* عرض رصيد محفظتك\n`;
        help += `*• [ .ايداع ] :* تحويل من المحفظة للبنك\n`;
        help += `*• [ .سح ] :* سحب من البنك للمحفظة\n`;
        help += `*• [ .تحويل ] :* تحويل مالي برقم الحساب\n`;
        help += `*• [ .اس ] :* استثمار الرصيد\n`;
        help += `*• [ .را ] :* استلام الراتب (كل 10د)\n`;
        help += `*• [ .زرف ] :* محاولة سرقة (كل 20د)\n`;
        help += `*• [ .الاغنياء ] :* توب 10 أغنياء\n`;
        help += `*• [ .حذ ] :* حذف الحساب نهائياً\n`;
        help += `*• [ .ك ] :* عرض أكواد الكشط اليومية\n`;
        help += `*• [ .كشط ] :* كشط كود للحصول على مبلغ\n\n`;

        help += `*‏┫───〈 🛒 الـمـتـجـر 〉───┣*
\n*• [ .متجر ] :* عرض قائمة السلع المتاحة
*• [ .شراء ] :* شراء سلعة محددة
*• [ .حجز ] :* حجز منتج لمتجرك (مثال: .حجز 50 قلم)
*• [ .شر ] :* شراء منتج من متجر مستخدم
*• [ .متجري ] :* عرض متجرك الخاص أو متجر مستخدم
*• [ .مم ] :* عرض ممتلكاتك الخاصة\n\n`;

        help += `*‏┫───〈 🎮 الـفـعـالـيـات 〉───┣*
\n*• [ .منش ] :* فعالية منشن عشوائية
*• [ .تر ] :* ترتيب الكلمات
*• [ .فك ] :* تفكيك الكلمات
*• [ .كت ] :* سرعة الكتابة
*• [ .علم ] :* تخمين الأعلام
*• [ .ح ] :* فعالية الإيموجي (تخمين)
*• [ .ح ف ] :* فعالية الإيموجي (سرعة)
*• [ .لو ] :* لعبة لو خيروك
*• [ .كك ] :* تحدي أسئلة الأنمي
*• [ .اكس ] :* بدء لعبة XO مع صديق
*• [ .او ] :* الانضمام للعبة XO
*• [ .اكس بوت ] :* لعب XO مع البوت
*• [ .تخطي ] :* تجاوز اللعبة الحالية\n\n`;
        
        help += `*‏『 𝑯𝒂𝒏𝒄𝒐𝒄𝒌 ⊰❄️⊱ 𝑩𝒐𝒕 』*`;
        m.reply(help);
    }},
    'بوا': { category: 'النظام', desc: 'صورة هانكوك ومعلومات البوت', handler: async (sock, m) => {
        const imageUrl = 'https://pin.it/5cAQjHuP2';
        const info = `*❄️┇بوا هانكوك - ملكة القراصنة┇❄️*\n\nمرحباً بك! أنا هانكوك بوت، خادمك المطيع في هذا القروب.\nأقدم لك خدمات بنكية، ألعاب، وفعاليات ممتعة.\n\nاستخدم .اوامر لرؤية ما يمكنني فعله.${footer}`;
        await sock.sendMessage(m.key.remoteJid, { image: { url: imageUrl }, caption: info }, { quoted: m });
    }},
    'المطور': { category: 'النظام', desc: 'معلومات مطور البوت', handler: async (sock, m) => {
        m.reply(`*👤 معلومات المطور*\n\nالاسم: شوشو/هانكوك\nالرقم: 967781818508${footer}`);
    }},
    'قر': { category: 'النظام', desc: 'رابط مجموعة الدعم', handler: async (sock, m) => {
        m.reply(`*🧊 مجموعة هانكوك بوت الرسمية 🧊*\n\nالرابط: https://chat.whatsapp.com/ICVM0HR7CJcK8t0WJrBJYy?mode=gi_t${footer}`);
    }},
    'شات': { category: 'النظام', desc: 'إحصائيات التفاعل اليومي', handler: async (sock, m) => {
        const stats = getDB(STATS_DB);
        const jid = m.key.remoteJid;
        const groupStats = stats.users[jid] || {};
        const sorted = Object.entries(groupStats).sort((a, b) => b[1] - a[1]).slice(0, 10);
        if (sorted.length === 0) return m.reply('⚠️ لا يوجد تفاعل مسجل لهذا اليوم حتى الآن.');
        let totalMsgs = Object.values(groupStats).reduce((a, b) => a + b, 0);
        let txt = `📊 *تفاعل المجموعة اليوم (${stats.date})*\n\n📈 إجمالي الرسائل: ${totalMsgs}\n\n*🏆 توب المتفاعلين:*\n`;
        sorted.forEach((u, i) => { txt += `${i + 1}. @${u[0].split('@')[0]} - ${u[1]} رسالة\n`; });
        m.reply(txt + footer, { mentions: sorted.map(u => u[0]) });
    }},

    // === أوامر البنك ===
    'انش': { category: 'البنك', desc: 'إنشاء حساب بنكي جديد', handler: async (sock, m, args, sender) => {
        let users = getDB(USERS_DB);
        if (users[sender]?.accNum) return m.reply(`⚠️ لديك حساب بالفعل: ${users[sender].accNum}`);
        const acc = Math.floor(100000 + Math.random() * 900000);
        const currentWallet = users[sender]?.wallet || 0;
        users[sender] = { accNum: acc, wallet: currentWallet + 1000, balance: 0, items: users[sender]?.items || [], lastSalary: 0, lastInvest: 0, lastRob: 0, lastScratch: 0 };
        saveDB(USERS_DB, users); m.reply(`✅ تم إنشاء حساب بنكي مميز!\nرقم الحساب: ${acc}\nهدية افتتاح: 1000$ تضاف لمحفظتك`);
    }},
    'مح': { category: 'البنك', desc: 'عرض رصيد محفظتك', handler: async (sock, m, args, sender) => {
        let users = getDB(USERS_DB);
        m.reply(`👛 محفظتك: ${users[sender]?.wallet || 0}$`);
    }},
    'حس': { category: 'البنك', desc: 'تفاصيل حسابك البنكي', handler: async (sock, m, args, sender) => {
        let users = getDB(USERS_DB);
        const u = users[sender];
        if (!u?.accNum) return m.reply('❌ ليس لديك حساب. اكتب .انش');
        m.reply(`🏦 *تفاصيل الحساب*\n\nرقم الحساب: ${u.accNum}\nالبنك: ${u.balance}$\nالمحفظة: ${u.wallet}$${footer}`);
    }},
    'ايداع': { category: 'البنك', desc: 'تحويل من المحفظة للبنك', handler: async (sock, m, args, sender) => {
        const amount = parseInt(args[0]);
        let users = getDB(USERS_DB);
        if (isNaN(amount) || (users[sender]?.wallet || 0) < amount) return m.reply('❌ رصيد المحفظة غير كافٍ\nالشرح: .ايداع <المبلغ>');
        users[sender].wallet -= amount;
        users[sender].balance = Math.min(users[sender].balance + amount, BANK_CAP);
        saveDB(USERS_DB, users); m.reply(`✅ تم ايداع ${amount}$ في البنك.`);
    }},
    'سح': { category: 'البنك', desc: 'سحب من البنك للمحفظة', handler: async (sock, m, args, sender) => {
        const amount = parseInt(args[0]);
        let users = getDB(USERS_DB);
        if (isNaN(amount) || (users[sender]?.balance || 0) < amount) return m.reply('❌ رصيد البنك غير كافٍ\nالشرح: .سح <المبلغ>');
        users[sender].balance -= amount; users[sender].wallet += amount;
        saveDB(USERS_DB, users); m.reply(`✅ تم سحب ${amount}$ إلى المحفظة.`);
    }},
    'اس': { category: 'البنك', desc: 'استثمار الرصيد (كل 30د)', handler: async (sock, m, args, sender) => {
        let users = getDB(USERS_DB);
        const amount = parseInt(args[0]);
        if (!users[sender] || isNaN(amount) || amount > users[sender].balance) return m.reply('❌ رصيد البنك غير كافٍ\nالشرح: .اس <المبلغ>');
        const now = Date.now();
        if (now - (users[sender].lastInvest || 0) < 30 * 60 * 1000) return m.reply('⏳ يمكنك الاستثمار كل 30 دقيقة');
        
        const win = Math.random() > 0.5;
        let profit;
        if (win) {
            const percentage = (Math.random() * 30) / 100;
            profit = Math.floor(amount * percentage);
            users[sender].balance = Math.min(users[sender].balance + profit, BANK_CAP);
        } else {
            profit = -amount;
            users[sender].balance = Math.max(users[sender].balance + profit, 0);
        }
        
        users[sender].lastInvest = now;
        saveDB(USERS_DB, users);
        m.reply(win ? `📈 استثمار ناجح! ربحت ${profit}$ (بنسبة ربح مميزة)` : `📉 استثمار فاشل! خسرت كامل المبلغ المستثمر ${Math.abs(profit)}$`);
    }},
    'را': { category: 'البنك', desc: 'استلام الراتب (كل 10د)', handler: async (sock, m, args, sender) => {
        let users = getDB(USERS_DB);
        if (!users[sender]) return m.reply('❌ ليس لديك حساب. اكتب .انش');
        const now = Date.now();
        if (now - (users[sender].lastSalary || 0) < 10 * 60 * 1000) return m.reply('⏳ يمكنك استلام الراتب كل 10 دقائق');
        const salary = 500;
        users[sender].wallet += salary;
        users[sender].lastSalary = now;
        saveDB(USERS_DB, users); m.reply(`💵 تم استلام راتبك: ${salary}$ أضيفت لمحفظتك.`);
    }},
    'تحويل': { category: 'البنك', desc: 'تحويل مالي برقم الحساب', handler: async (sock, m, args, sender) => {
        const amount = parseInt(args[0]);
        const targetAcc = parseInt(args[1]);
        let users = getDB(USERS_DB);
        if (isNaN(amount) || isNaN(targetAcc) || (users[sender]?.balance || 0) < amount) return m.reply('❌ رصيد البنك غير كافٍ أو بيانات خاطئة\nالشرح: .تحويل <المبلغ> <رقم_الحساب>');
        let targetJid = Object.keys(users).find(k => users[k].accNum === targetAcc);
        if (!targetJid) return m.reply('❌ رقم الحساب غير صحيح');
        if (targetJid === sender) return m.reply('❌ لا يمكنك التحويل لنفسك');
        users[sender].balance -= amount;
        users[targetJid].balance = Math.min(users[targetJid].balance + amount, BANK_CAP);
        saveDB(USERS_DB, users); m.reply(`✅ تم تحويل ${amount}$ للحساب ${targetAcc}`);
    }},
    'زرف': { category: 'البنك', desc: 'محاولة سرقة (كل 20د)', handler: async (sock, m, args, sender) => {
        let users = getDB(USERS_DB);
        if (!users[sender]) return m.reply('❌ ليس لديك حساب. اكتب .انش');
        const now = Date.now();
        if (now - (users[sender].lastRob || 0) < 20 * 60 * 1000) return m.reply('⏳ يمكنك المحاولة كل 20 دقيقة');
        let target = m.message?.extendedTextMessage?.contextInfo?.participant || m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
        if (!target || !users[target]) return m.reply('❌ رد على رسالة الشخص أو منشنه لزرفه');
        if (target === sender) return m.reply('❌ لا يمكنك زرف نفسك!');
        
        users[sender].lastRob = now;
        const success = Math.random() > 0.5;
        if (success) {
            let amount = Math.floor((users[target].wallet || 0) * 0.2);
            if (amount > 3000) amount = 3000;
            
            if (amount <= 0) return m.reply('❌ هذا الشخص مفلس، لا يوجد ما تسرقه!');
            users[target].wallet -= amount;
            users[sender].wallet += amount;
            saveDB(USERS_DB, users); m.reply(`💰 نجحت في زرف @${target.split('@')[0]} وسرقت ${amount}$!`, { mentions: [target] });
        } else {
            const fine = 1000;
            users[sender].wallet = Math.max((users[sender].wallet || 0) - fine, 0);
            saveDB(USERS_DB, users); m.reply(`👮 كبستك الشرطة! تم تغريمك ${fine}$ لفشلك في السرقة.`);
        }
    }},
    'الاغنياء': { category: 'البنك', desc: 'قائمة توب 10 أغنياء', handler: async (sock, m) => {
        let users = getDB(USERS_DB);
        const sorted = Object.entries(users).sort((a, b) => ((b[1].balance || 0) + (b[1].wallet || 0)) - ((a[1].balance || 0) + (a[1].wallet || 0))).slice(0, 10);
        let txt = `🏆 *قائمة أغنياء هانكوك (TOP 10):*\n\n`;
        sorted.forEach((u, i) => {
            const total = (u[1].balance || 0) + (u[1].wallet || 0);
            txt += `${i + 1}. @${u[0].split('@')[0]} - ${total.toLocaleString()}$\n`;
        });
        m.reply(txt + footer, { mentions: sorted.map(u => u[0]) });
    }},
    'حذ': { category: 'البنك', desc: 'حذف الحساب نهائياً', handler: async (sock, m, args, sender) => {
        let users = getDB(USERS_DB);
        if (!users[sender]) return m.reply('❌ ليس لديك حساب أصلاً.');
        delete users[sender];
        saveDB(USERS_DB, users); m.reply('✅ تم حذف حسابك وبياناتك البنكية بنجاح.');
    }},
    'ك': { category: 'البنك', desc: 'عرض أكواد الكشط اليومية', handler: async (sock, m) => {
        let settings = getDB(SETTINGS_DB);
        updateScratchCodes(settings);
        let txt = `🎫 *أكواد الكشط اليومية*\n\n`;
        settings.scratchCodes.forEach((c, i) => {
            txt += `${i + 1}. [ ${c.used ? '❌ مُستخدم' : '✨ متاح'} ]\n`;
        });
        txt += `\nللكشط أرسل: .كشط <رقم الكود>${footer}`;
        m.reply(txt);
    }},
    'كشط': { category: 'البنك', desc: 'كشط كود للحصول على مبلغ', handler: async (sock, m, args, sender) => {
        const idx = parseInt(args[0]) - 1;
        let settings = getDB(SETTINGS_DB);
        updateScratchCodes(settings);
        if (isNaN(idx) || !settings.scratchCodes[idx]) return m.reply('❌ رقم الكود غير صحيح');
        if (settings.scratchCodes[idx].used) return m.reply('⚠️ هذا الكود تم استخدامه بالفعل');
        
        let users = getDB(USERS_DB);
        const today = new Date().toLocaleDateString('en-US', {timeZone: 'Asia/Riyadh'});
        if (users[sender]?.lastScratchDate === today) return m.reply('⏳ لقد استخدمت كود كشط اليوم، عد غداً!');
        
        if (!users[sender]) users[sender] = { wallet: 0, balance: 0, items: [] };
        const reward = Math.floor(Math.random() * 2000) + 500;
        users[sender].wallet += reward;
        users[sender].lastScratchDate = today;
        settings.scratchCodes[idx].used = true;
        saveDB(USERS_DB, users);
        saveDB(SETTINGS_DB, settings);
        m.reply(`✨ مبروك! كشطت الكود وحصلت على: ${reward}$`);
    }},

    // === أوامر المتجر ===
    'متجر': { category: 'المتجر', desc: 'عرض قائمة السلع المتاحة', handler: async (sock, m) => {
        let txt = `🛒 *متجر هانكوك الفاخر*\n\n`;
        shopItems.forEach(item => {
            txt += `*${item.id}.* ${item.name} - ${item.price.toLocaleString()}$\n`;
        });
        txt += `\nللشراء: .شراء <رقم السلعة>${footer}`;
        m.reply(txt);
    }},
    'شراء': { category: 'المتجر', desc: 'شراء سلعة من متجر البوت', handler: async (sock, m, args, sender) => {
        const id = parseInt(args[0]);
        const item = shopItems.find(i => i.id === id);
        if (!item) return m.reply('❌ رقم السلعة غير صحيح');
        let users = getDB(USERS_DB);
        if (!users[sender] || users[sender].wallet < item.price) return m.reply(`❌ رصيد محفظتك غير كافٍ (${item.price.toLocaleString()}$)`);
        users[sender].wallet -= item.price;
        if (!users[sender].items) users[sender].items = [];
        users[sender].items.push(item.name);
        saveDB(USERS_DB, users);
        m.reply(`✅ مبروك! اشتريت "${item.name}" مقابل ${item.price.toLocaleString()}$`);
    }},
    'حجز': { category: 'المتجر', desc: 'حجز منتجات لمتجرك الخاص (2500$ للواحد)', handler: async (sock, m, args, sender) => {
        let count = 1;
        let productName = "";
        
        if (!isNaN(parseInt(args[0]))) {
            count = parseInt(args[0]);
            productName = args.slice(1).join(' ');
        } else {
            productName = args.join(' ');
        }

        if (!productName) return m.reply('❌ حدد اسم المنتج المراد حجزه\nمثال: .حجز 50 قلم');
        if (count < 1) return m.reply('❌ العدد يجب أن يكون 1 على الأقل');

        // منع حجز أشياء موجودة في متجر البوت
        if (shopItems.some(i => i.name.includes(productName) || productName.includes(i.name))) {
            return m.reply('❌ لا يمكنك حجز أغراض موجودة في متجر البوت الرسمي!');
        }
        
        const totalCost = count * 2500;
        let users = getDB(USERS_DB);
        if (!users[sender] || users[sender].wallet < totalCost) return m.reply(`❌ رصيد محفظتك غير كافٍ (التكلفة الإجمالية لـ ${count} حجز هي ${totalCost.toLocaleString()}$)`);
        
        let shop = getDB(SHOP_DB);
        if (!shop.userShops) shop.userShops = {};
        if (!shop.userShops[sender]) shop.userShops[sender] = [];
        
        if (shop.userShops[sender].length + count > 100) return m.reply('❌ تجاوزت الحد الأقصى للمنتجات في متجرك (100 منتج)');
        
        users[sender].wallet -= totalCost;
        for (let i = 0; i < count; i++) {
            shop.userShops[sender].push({ name: `${productName} #${shop.userShops[sender].length + 1}`, price: 5000 });
        }
        
        saveDB(USERS_DB, users);
        saveDB(SHOP_DB, shop);
        m.reply(`✅ تم حجز ${count} من "${productName}" وإضافتها لمتجرك!\nالتكلفة: ${totalCost.toLocaleString()}$\nسعر البيع لكل قطعة: 5000$`);
    }},
    'متجري': { category: 'المتجر', desc: 'عرض متجرك الخاص', handler: async (sock, m, args, sender) => {
        let target = m.message?.extendedTextMessage?.contextInfo?.participant || m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] || sender;
        let shop = getDB(SHOP_DB);
        if (!shop.userShops || !shop.userShops[target] || shop.userShops[target].length === 0) {
            return m.reply(target === sender ? '📦 متجرك الخاص فارغ حالياً.' : '📦 هذا المستخدم ليس لديه منتجات في متجره.');
        }
        
        let txt = `🏪 *متجر @${target.split('@')[0]}:*\n\n`;
        const items = shop.userShops[target];
        if (items.length > 20) {
            txt += `لديه ${items.length} منتجات، أول 20 منها:\n`;
            items.slice(0, 20).forEach((item, i) => { txt += `${i + 1}. ${item.name} - ${item.price}$\n`; });
        } else {
            items.forEach((item, i) => { txt += `${i + 1}. ${item.name} - ${item.price}$\n`; });
        }
        txt += `\nللشراء أرسل: .شر <اسم المنتج>${footer}`;
        m.reply(txt, { mentions: [target] });
    }},
    'شر': { category: 'المتجر', desc: 'شراء منتج من متجر مستخدم', handler: async (sock, m, args, sender) => {
        const productName = args.join(' ');
        if (!productName) return m.reply('❌ حدد اسم المنتج المراد شراؤه');
        
        let shop = getDB(SHOP_DB);
        let owner = null;
        let itemIndex = -1;

        for (const userJid in shop.userShops) {
            const idx = shop.userShops[userJid].findIndex(i => i.name === productName);
            if (idx !== -1) { owner = userJid; itemIndex = idx; break; }
        }

        if (!owner) return m.reply('❌ هذا المنتج غير موجود.');
        if (owner === sender) return m.reply('❌ لا يمكنك شراء منتج من متجرك!');
        
        let users = getDB(USERS_DB);
        const price = shop.userShops[owner][itemIndex].price;
        if (!users[sender] || users[sender].wallet < price) return m.reply(`❌ رصيد محفظتك غير كافٍ (${price}$)`);
        
        users[sender].wallet -= price;
        if (!users[sender].items) users[sender].items = [];
        users[sender].items.push(productName);
        
        if (!users[owner]) users[owner] = { wallet: 0, balance: 0, items: [] };
        users[owner].wallet += price;
        
        shop.userShops[owner].splice(itemIndex, 1);
        saveDB(USERS_DB, users);
        saveDB(SHOP_DB, shop);
        m.reply(`✅ اشتريت "${productName}" مقابل ${price}$.\nتم تحويل المبلغ لـ @${owner.split('@')[0]}.`, { mentions: [owner] });
    }},
    'مم': { category: 'المتجر', desc: 'عرض ممتلكاتك الخاصة', handler: async (sock, m, args, sender) => {
        let users = getDB(USERS_DB);
        const items = users[sender]?.items || [];
        if (items.length === 0) return m.reply('📦 لا تملك أي أغراض حالياً.');
        m.reply(`🎒 *ممتلكاتك:*\n\n${items.join('\n')}${footer}`);
    }},

    // === أوامر الفعاليات ===
    'منش': { category: 'الفعاليات', desc: 'فعالية منشن عشوائية', handler: async (sock, m) => {
        const randomActivity = mentionActivities[Math.floor(Math.random() * mentionActivities.length)];
        const jid = m.key.remoteJid;
        if (!jid.endsWith('@g.us')) return m.reply('❌ هذا الأمر يعمل في المجموعات فقط.');
        const randomNumber = Math.floor(Math.random() * 12) + 1;
        m.reply(`*┇⦏فعالية المنشن⦐┇*\n\nالمنشن رقم ${randomNumber} ${randomActivity}`);
    }},
    'تر': { category: 'الفعاليات', desc: 'ترتيب الكلمات', handler: async (sock, m, args, sender) => {
        const word = animeChars[Math.floor(Math.random() * animeChars.length)];
        const scrambled = word.split('').sort(() => Math.random() - 0.5).join(' ');
        startActivity(sock, m, 'الترتيب', word, () => scrambled, sender);
    }},
    'فك': { category: 'الفعاليات', desc: 'تفكيك الكلمات', handler: async (sock, m, args, sender) => {
        const word = animeChars[Math.floor(Math.random() * animeChars.length)];
        startActivity(sock, m, 'التفكيك', word, (w) => w, sender, true);
    }},
    'كت': { category: 'الفعاليات', desc: 'سرعة الكتابة', handler: async (sock, m, args, sender) => {
        const word = animeChars[Math.floor(Math.random() * animeChars.length)];
        startActivity(sock, m, 'السرعة', word, (w) => w, sender);
    }},
    'علم': { category: 'الفعاليات', desc: 'تخمين الأعلام', handler: async (sock, m, args, sender) => {
        const emojis = Object.keys(flagsData);
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        const answer = flagsData[emoji];
        startActivity(sock, m, 'الأعلام', answer, () => emoji, sender);
    }},
    'ح': { category: 'الفعاليات', desc: 'تخمين الإيموجي', handler: async (sock, m, args, sender) => {
        const emojis = Object.keys(emojiData);
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        const answer = emojiData[emoji];
        startActivity(sock, m, 'الإيموجي', answer, () => emoji, sender, false, true);
    }},
    'لو': { category: 'الفعاليات', desc: 'لعبة لو خيروك', handler: async (sock, m) => {
        const q = wouldYouRather[Math.floor(Math.random() * wouldYouRather.length)];
        m.reply(`*🤔 لو خيروك:*\n\n${q}${footer}`);
    }},
    'كك': { category: 'الفعاليات', desc: 'تحدي أسئلة الأنمي', handler: async (sock, m, args, sender) => {
        const quiz = animeQuiz[Math.floor(Math.random() * animeQuiz.length)];
        startActivity(sock, m, 'الأنمي', quiz.a, () => quiz.q, sender);
    }},
    'اكس': { category: 'الفعاليات', desc: 'بدء لعبة XO', handler: async (sock, m, args, sender) => {
        const jid = m.key.remoteJid;
        let games = getDB(GAMES_DB);
        if (games[jid]) return m.reply('⚠️ هناك لعبة جارية بالفعل!');
        games[jid] = { type: 'xo', p1: sender, p2: null, board: ['1','2','3','4','5','6','7','8','9'], turn: sender, status: 'waiting' };
        saveDB(GAMES_DB, games);
        m.reply(`*🎮 لعبة XO*\n\nانضم للعبة بكتابة: .او\nالمقدم: @${sender.split('@')[0]}`, { mentions: [sender] });
    }},
    'او': { category: 'الفعاليات', desc: 'الانضمام للعبة XO', handler: async (sock, m, args, sender) => {
        const jid = m.key.remoteJid;
        let games = getDB(GAMES_DB);
        if (!games[jid] || games[jid].type !== 'xo' || games[jid].status !== 'waiting') return m.reply('⚠️ لا توجد لعبة بانتظار لاعب ثانٍ.');
        if (games[jid].p1 === sender) return m.reply('⚠️ أنت اللاعب الأول بالفعل!');
        games[jid].p2 = sender;
        games[jid].status = 'playing';
        saveDB(GAMES_DB, games);
        const boardMsg = renderBoard(games[jid].board);
        m.reply(`*🎮 بدأت اللعبة!*\n\n${boardMsg}\n\nالدور لـ: @${games[jid].p1.split('@')[0]}`, { mentions: [games[jid].p1] });
    }},
    'اكس بوت': { category: 'الفعاليات', desc: 'لعب XO مع البوت', handler: async (sock, m, args, sender) => {
        const jid = m.key.remoteJid;
        let games = getDB(GAMES_DB);
        if (games[jid]) return m.reply('⚠️ هناك لعبة جارية بالفعل!');
        
        const board = ['1','2','3','4','5','6','7','8','9'];
        // البوت يبدأ دائماً كـ O، اللاعب X
        games[jid] = { type: 'xo_bot', p1: sender, board: board, turn: sender, status: 'playing' };
        saveDB(GAMES_DB, games);
        m.reply(`*🎮 XO ضد هانكوك*\n\n${renderBoard(board)}\n\nدورك يا @${sender.split('@')[0]} (اكتب الرقم)`, { mentions: [sender] });
    }},
    'تخطي': { category: 'الفعاليات', desc: 'تجاوز اللعبة الحالية', handler: async (sock, m) => {
        let games = getDB(GAMES_DB);
        if (!games[m.key.remoteJid]) return m.reply('⚠️ لا توجد لعبة جارية لتخطيها.');
        delete games[m.key.remoteJid];
        saveDB(GAMES_DB, games);
        m.reply('✅ تم تخطي اللعبة الحالية بنجاح.');
    }},

    // === أوامر المالك ===
    'رد للمالك': { category: 'المالك', desc: 'إضافة رد مخصص للبوت', handler: async (sock, m, args) => {
        const content = args.join(' ');
        if (!content.includes('/')) return m.reply('❌ التنسيق خاطئ. استخدم: .رد الكلمة/الرد');
        const [key, val] = content.split('/');
        let replies = getDB(REPLIES_DB);
        replies[key.trim()] = val.trim();
        saveDB(REPLIES_DB, replies);
        m.reply(`✅ تم إضافة الرد:\nعند قول: ${key.trim()}\nسأرد بـ: ${val.trim()}`);
    }},
    'ما': { category: 'المالك', desc: 'منح صلاحية المالك الكاملة', handler: async (sock, m, args) => {
        let target = m.message?.extendedTextMessage?.contextInfo?.participant || m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
        if (!target) return m.reply('❌ رد على الشخص أو منشنه لمنحه صلاحية المالك');
        let auth = getDB(AUTH_DB);
        if (!auth.includes(target)) {
            auth.push(target);
            saveDB(AUTH_DB, auth);
            m.reply(`👑 تم منح صلاحيات المالك الكاملة لـ @${target.split('@')[0]}`, { mentions: [target] });
        } else {
            m.reply('⚠️ هذا الشخص لديه صلاحيات بالفعل');
        }
    }},
    'سماح': { category: 'المالك', desc: 'منح صلاحية لشخص', handler: async (sock, m, args) => {
        let target = m.message?.extendedTextMessage?.contextInfo?.participant || m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
        if (!target) return m.reply('❌ رد أو منشن الشخص');
        let auth = getDB(AUTH_DB);
        if (!auth.includes(target)) { auth.push(target); saveDB(AUTH_DB, auth); m.reply(`✅ تم منح الصلاحية لـ @${target.split('@')[0]}`, { mentions: [target] }); }
    }},
    'سحب': { category: 'المالك', desc: 'سحب صلاحية من شخص', handler: async (sock, m, args) => {
        let target = m.message?.extendedTextMessage?.contextInfo?.participant || m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
        if (!target) return m.reply('❌ رد أو منشن الشخص');
        let auth = getDB(AUTH_DB);
        auth = auth.filter(id => id !== target);
        saveDB(AUTH_DB, auth);
        m.reply(`✅ تم سحب الصلاحية من @${target.split('@')[0]}`, { mentions: [target] });
    }},
    'شحن': { category: 'المالك', desc: 'شحن رصيد لنفسك', handler: async (sock, m, args, sender) => {
        const amount = parseInt(args[0]);
        if (isNaN(amount)) return m.reply('❌ حدد المبلغ');
        let users = getDB(USERS_DB);
        if (!users[sender]) users[sender] = { wallet: 0, balance: 0, items: [] };
        users[sender].balance += amount;
        saveDB(USERS_DB, users); m.reply(`✅ تم شحن ${amount}$ لحسابك`);
    }},
    'شغ': { category: 'المالك', desc: 'تشغيل البوت', handler: async (sock, m) => { 
        let settings = getDB(SETTINGS_DB); settings.active = true; saveDB(SETTINGS_DB, settings); 
        m.reply('✅ تم تشغيل البوت.'); 
    }},
    'قف': { category: 'المالك', desc: 'إيقاف البوت', handler: async (sock, m) => { 
        let settings = getDB(SETTINGS_DB); settings.active = false; saveDB(SETTINGS_DB, settings); 
        m.reply('🛑 تم إيقاف البوت.'); 
    }},
    'ريلود': { category: 'المالك', desc: 'إعادة ضبط البيانات', handler: async (sock, m) => {
        saveDB(USERS_DB, {}); saveDB(GAMES_DB, {}); saveDB(AUTH_DB, []);
        saveDB(REPLIES_DB, {}); saveDB(SHOP_DB, { userShops: {} });
        m.reply('🔄 تم تصفير كافة البيانات.');
    }}
};

function updateScratchCodes(settings) {
    const todayStr = new Date().toLocaleDateString('en-US', {timeZone: 'Asia/Riyadh'});
    if (settings.lastCodeUpdateDate !== todayStr) {
        settings.scratchCodes = [];
        for (let i = 0; i < 5; i++) {
            settings.scratchCodes.push({ code: Math.random().toString(36).substring(2, 8).toUpperCase(), used: false });
        }
        settings.lastCodeUpdateDate = todayStr;
        saveDB(SETTINGS_DB, settings);
    }
}

async function startActivity(sock, m, title, answer, displayFn, sender, isFakik = false, isEmoji = false) {
    let games = getDB(GAMES_DB);
    const jid = m.key.remoteJid;
    if (games[jid]) return m.reply('⚠️ هناك لعبة جارية بالفعل!');
    const presenter = `@${sender.split('@')[0]}`;
    let msg = `*┇⦏فعـ🃏ـالية ${title}⦐┇*\n\n*❄️┇الجائزة 💵┇50$⤹*\n*❄️┇السؤال┇${displayFn(answer)}⤹*\n*❄️┇المقدم ┇${presenter} ⤹*${footer}`;
    games[jid] = { type: 'لعبة', answer: answer, startTime: Date.now(), isFakik: isFakik, presenter: sender };
    saveDB(GAMES_DB, games);
    m.reply(msg, { mentions: [sender] });
    setTimeout(async () => {
        let currentGames = getDB(GAMES_DB);
        if (currentGames[jid] && currentGames[jid].answer === answer) {
            delete currentGames[jid]; saveDB(GAMES_DB, currentGames);
            await sock.sendMessage(jid, { text: `⏳ انتهى الوقت! الإجابة هي: *${answer}*` });
        }
    }, 60000);
}

function renderBoard(b) {
    const map = { '1': '1️⃣', '2': '2️⃣', '3': '3️⃣', '4': '4️⃣', '5': '5️⃣', '6': '6️⃣', '7': '7️⃣', '8': '8️⃣', '9': '9️⃣', 'X': '❌', 'O': '⭕' };
    return `${map[b[0]]}${map[b[1]]}${map[b[2]]}\n${map[b[3]]}${map[b[4]]}${map[b[5]]}\n${map[b[6]]}${map[b[7]]}${map[b[8]]}`;
}

function checkWinner(b) {
    const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (let w of wins) if (b[w[0]] === b[w[1]] && b[w[1]] === b[w[2]]) return b[w[0]];
    return b.every(s => s === 'X' || s === 'O') ? 'tie' : null;
}

function cleanText(t) {
    if (!t) return '';
    return t.trim().toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ى]/g, 'ي');
}

export async function sendAutoZikr(sock) {
    const settings = getDB(SETTINGS_DB);
    if (!settings.zikrActive) return;
    const zikr = azkar[Math.floor(Math.random() * azkar.length)];
    const stats = getDB(STATS_DB);
    const groups = Object.keys(stats.users).filter(jid => jid.endsWith('@g.us'));
    for (const jid of groups) {
        if (settings.zikrGroups?.length > 0 && !settings.zikrGroups.includes(jid)) continue;
        try { await sock.sendMessage(jid, { text: `*🕋 ذكر الله طمأنينة 🕋*\n\n${zikr}${footer}` }); } catch (e) {}
    }
}

export async function handleMessage(sock, m, ownerNum, ownerPhone) {
    const prefix = '.';
    const isGroup = m.key.remoteJid.endsWith('@g.us');
    const jid = m.key.remoteJid;
    const sender = m.key.fromMe ? (ownerPhone + '@s.whatsapp.net') : (isGroup ? m.key.participant : m.key.remoteJid);
    const body = m.message?.conversation || m.message?.extendedTextMessage?.text || '';
    
    const settings = getDB(SETTINGS_DB);
    const owners = ['967781818508'];
    const senderNumber = sender.split('@')[0].replace(/[^0-9]/g, '');
    
    let auth = getDB(AUTH_DB);
    const isOwner = owners.some(o => senderNumber === o.replace(/[^0-9]/g, '')) || auth.includes(sender);
    
    let stats = getDB(STATS_DB);
    const today = new Date().toLocaleDateString('en-US', {timeZone: 'Asia/Riyadh'});
    if (stats.date !== today) {
        stats = { date: today, users: {} };
        saveDB(STATS_DB, stats);
    }
    if (!stats.users[jid]) stats.users[jid] = {};
    stats.users[jid][sender] = (stats.users[jid][sender] || 0) + 1;
    saveDB(STATS_DB, stats);

    const safeSend = async (jid, content, options = {}) => {
        await sock.readMessages([m.key]);
        await sock.sendPresenceUpdate('composing', jid);
        const delay = Math.min(Math.max(body.length * 50, 1500), 4000);
        await new Promise(r => setTimeout(r, delay));
        return sock.sendMessage(jid, content, { quoted: m, ...options });
    };
    m.reply = (text, options = {}) => safeSend(m.key.remoteJid, { text, ...options });

    let replies = getDB(REPLIES_DB);
    if (replies[body.trim()]) return m.reply(replies[body.trim()]);

    const games = getDB(GAMES_DB);
    const active = games[jid];

    if (active && active.type === 'لعبة') {
        let isCorrect = false;
        if (active.isFakik) {
            if (body.trim() === active.answer.split('').join(' ')) isCorrect = true;
        } else {
            if (cleanText(body) === cleanText(active.answer)) isCorrect = true;
        }
        if (isCorrect) {
            const time = ((Date.now() - active.startTime) / 1000).toFixed(2);
            delete games[jid]; saveDB(GAMES_DB, games);
            let users = getDB(USERS_DB);
            if (!users[sender]) users[sender] = { wallet: 0, balance: 0, items: [] };
            users[sender].wallet += 50; saveDB(USERS_DB, users);
            m.reply(`🎉 مبروك! إجابة صحيحة.\nالفائز: @${sender.split('@')[0]}\nالوقت: ${time} ثانية\nالجائزة: 50$`, { mentions: [sender] });
            return;
        }
    }

    if (active && active.type === 'xo' && active.status === 'playing') {
        if (sender !== active.turn) return;
        const move = parseInt(body.trim());
        if (isNaN(move) || move < 1 || move > 9 || active.board[move-1] === 'X' || active.board[move-1] === 'O') return;
        active.board[move-1] = sender === active.p1 ? 'X' : 'O';
        const winner = checkWinner(active.board);
        if (winner) {
            const boardMsg = renderBoard(active.board);
            if (winner === 'tie') { m.reply(`🤝 تعادل!\n\n${boardMsg}${footer}`); } 
            else {
                const winPlayer = winner === 'X' ? active.p1 : active.p2;
                let users = getDB(USERS_DB);
                if (!users[winPlayer]) users[winPlayer] = { wallet: 0, balance: 0, items: [] };
                users[winPlayer].wallet += 200; saveDB(USERS_DB, users);
                m.reply(`🎉 مبروك الفوز @${winPlayer.split('@')[0]}!\nالجائزة: 200$\n\n${boardMsg}${footer}`, { mentions: [winPlayer] });
            }
            delete games[jid];
        } else {
            active.turn = sender === active.p1 ? active.p2 : active.p1;
            m.reply(`${renderBoard(active.board)}\n\n*❄️┇الدور لـ: @${active.turn.split('@')[0]}⤹*`, { mentions: [active.turn] });
        }
        saveDB(GAMES_DB, games); return;
    }

    if (active && active.type === 'xo_bot' && active.status === 'playing') {
        if (sender !== active.p1) return;
        const move = parseInt(body.trim());
        if (isNaN(move) || move < 1 || move > 9 || active.board[move-1] === 'X' || active.board[move-1] === 'O') return;
        active.board[move-1] = 'X';
        let winner = checkWinner(active.board);
        if (!winner) {
            const available = active.board.filter(s => s !== 'X' && s !== 'O');
            const botMove = available[Math.floor(Math.random() * available.length)];
            active.board[parseInt(botMove)-1] = 'O';
            winner = checkWinner(active.board);
        }
        if (winner) {
            const boardMsg = renderBoard(active.board);
            if (winner === 'tie') { m.reply(`🤝 تعادل!\n\n${boardMsg}${footer}`); }
            else if (winner === 'X') {
                let users = getDB(USERS_DB);
                if (!users[sender]) users[sender] = { wallet: 0, balance: 0, items: [] };
                users[sender].wallet += 200; saveDB(USERS_DB, users);
                m.reply(`🎉 مبروك فزت على هانكوك!\nالجائزة: 200$\n\n${boardMsg}${footer}`);
            } else {
                m.reply(`💀 هاردلك! هانكوك هزمتك.\n\n${boardMsg}${footer}`);
            }
            delete games[jid];
        } else {
            m.reply(`${renderBoard(active.board)}\n\nدورك يا @${sender.split('@')[0]}`, { mentions: [sender] });
        }
        saveDB(GAMES_DB, games); return;
    }

    if (!isOwner && !auth.includes(sender)) return;
    if (!settings.active && !isOwner) return;
    if (!body.startsWith(prefix)) return;
    const [command, ...args] = body.slice(prefix.length).trim().split(/\s+/);
    const cmd = command.toLowerCase();
    const cmdWithArgs = body.slice(prefix.length).trim();

    if (commands[cmd]) {
        try { await commands[cmd].handler(sock, m, args, sender, ownerPhone); } catch (e) { console.error(e); }
    } else {
        // البحث عن أوامر بمسافات مثل "اكس بوت" أو "رد للمالك"
        for (const fullCmd in commands) {
            if (cmdWithArgs.startsWith(fullCmd) && fullCmd.includes(' ')) {
                const subArgs = cmdWithArgs.slice(fullCmd.length).trim().split(/\s+/);
                try { await commands[fullCmd].handler(sock, m, subArgs, sender, ownerPhone); } catch (e) { console.error(e); }
                return;
            }
        }
    }
}
