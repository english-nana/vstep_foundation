// ==========================================
// BÀI HỌC: MỆNH ĐỀ QUAN HỆ (RELATIVE CLAUSES)
// Tập trung vào who, which, that, where, when, why (mở rộng cho Danh từ đứng trước & mở rộng cho Cả mệnh đề bằng ", which")
// Lộ trình thực hành 2 bước: Bước 1 — Dịch 18 Cụm từ mở rộng -> Bước 2 — Dịch 24 Câu giao tiếp & Speaking
// ==========================================

// ==========================================
// HỆ THỐNG CHUẨN HÓA & CHẤM BÀI DỊCH MỆNH ĐỀ QUAN HỆ
// ==========================================

const mdqhExpandContractions = (text) => String(text || "")
    .replace(/[‘’`]/g, "'")
    .replace(/\b(i|you|we|they|he|she)'d\s+really\s+like\b/gi, "$1 would really like")
    .replace(/\b(i|you|we|they|he|she)'d\s+like\b/gi, "$1 would like")
    .replace(/\b([a-z]+)'s\s+(not|very|really|quite|pretty|rather|extremely|always|also|still|far|close|near|low|fresh|good|bad|busy|a|an|the|more|less)\b/gi, "$1 is $2")
    .replace(/\bi'm\b/gi, "i am")
    .replace(/\bi'll\b/gi, "i will")
    .replace(/\bi've\b/gi, "i have")
    .replace(/\byou're\b/gi, "you are")
    .replace(/\byou'll\b/gi, "you will")
    .replace(/\byou've\b/gi, "you have")
    .replace(/\bwe're\b/gi, "we are")
    .replace(/\bwe'll\b/gi, "we will")
    .replace(/\bwe've\b/gi, "we have")
    .replace(/\bthey're\b/gi, "they are")
    .replace(/\bthey'll\b/gi, "they will")
    .replace(/\bthey've\b/gi, "they have")
    .replace(/\bhe's\b/gi, "he is")
    .replace(/\bshe's\b/gi, "she is")
    .replace(/\bit's\b/gi, "it is")
    .replace(/\bthere's\b/gi, "there is")
    .replace(/\bthat's\b/gi, "that is")
    .replace(/\bwho's\b/gi, "who is")
    .replace(/\bdon't\b/gi, "do not")
    .replace(/\bdoesn't\b/gi, "does not")
    .replace(/\bdidn't\b/gi, "did not")
    .replace(/\bisn't\b/gi, "is not")
    .replace(/\baren't\b/gi, "are not")
    .replace(/\bwasn't\b/gi, "was not")
    .replace(/\bweren't\b/gi, "were not")
    .replace(/\bwon't\b/gi, "will not")
    .replace(/\bcan't\b/gi, "cannot")
    .replace(/\bcouldn't\b/gi, "could not")
    .replace(/\bshouldn't\b/gi, "should not")
    .replace(/\bwouldn't\b/gi, "would not")
    .replace(/\bhaven't\b/gi, "have not")
    .replace(/\bhasn't\b/gi, "has not");

const mdqhNormalizeSpelling = (text) => mdqhExpandContractions(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bco-worker(s)?\b/g, "coworker$1")
    .replace(/\bhome\s+town\b/g, "hometown")
    .replace(/\bwork\s+place\b/g, "workplace")
    .replace(/\bcentre\b/g, "center")
    .replace(/\bcosy\b/g, "cozy")
    .replace(/\bhumour\b/g, "humor")
    .replace(/\bfavourite(s)?\b/g, "favorite$1")
    .replace(/\bpractise(d|s)?\b/g, "practice$1")
    .replace(/\bpractising\b/g, "practicing")
    .replace(/\btravelling\b/g, "traveling")
    .replace(/\btravelled\b/g, "traveled")
    .replace(/\bdalat\b/g, "da lat")
    .replace(/\bdanang\b/g, "da nang")
    .replace(/\b1\b/g, "one")
    .replace(/\b2\b/g, "two")
    .replace(/\b3\b/g, "three")
    .replace(/\b4\b/g, "four")
    .replace(/\b5\b/g, "five")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const MDQH_ITEM_SYNONYMS = {
    // --- PHRASES (mp-01 -> mp-18) ---
    "mp-01": [
        [/^those\s+who\b/g, "people who"],
        [/\bpeople\s+that\b/g, "people who"],
        [/\blove\s+pets\b/g, "like pets"]
    ],
    "mp-02": [
        [/^those\s+who\b/g, "people who"],
        [/\bpeople\s+that\b/g, "people who"]
    ],
    "mp-03": [
        [/\ba\s+friend\s+that\b/g, "a friend who"],
        [/\blistens\s+and\s+supports\b/g, "listens to and supports"]
    ],
    "mp-04": [
        [/\bstudents\s+that\b/g, "students who"],
        [/\bwho\s+just\s+graduated\b/g, "who have just graduated"],
        [/\bfrom\s+college\b/g, "from university"]
    ],
    "mp-05": [
        [/\byoung\s+people\s+that\b/g, "young people who"],
        [/\byoung\s+people\s+working\b/g, "young people who work"],
        [/\bin\s+(the\s+tech\s+industry|the\s+technology\s+industry|technology|tech)\b/g, "in the technology sector"]
    ],
    "mp-06": [
        [/\ba\s+teacher\s+that\b/g, "a teacher who"],
        [/\ba\s+teacher\s+with\b/g, "a teacher who has"],
        [/\b(lots\s+of|much|many\s+years\s+of)\b/g, "a lot of"]
    ],
    "mp-07": [
        [/\bwith\s+high\s+ranking\b/g, "with a high ranking"],
        [/\b(that|which)\s+has\s+a?\s*high\s+ranking\b/g, "with a high ranking"]
    ],
    "mp-08": [
        [/\ba\s+job\s+which\b/g, "a job that"],
        [/\b(brings|provides|gives)\b/g, "offers"],
        [/\ba\s+job\s+with\s+a\s+stable\s+income\b/g, "a job that offers a stable income"],
        [/\bsteady\s+income\b/g, "stable income"]
    ],
    "mp-09": [
        [/\bactivities\s+which\b/g, "activities that"],
        [/\brelieve\s+stress\b/g, "reduce stress"]
    ],
    "mp-10": [
        [/\ba\s+flat\b/g, "an apartment"],
        [/\b(that|which)\s+has\b/g, "with"],
        [/\blarge\s+balcony\b/g, "big balcony"],
        [/\b(lots\s+of|plenty\s+of)\s+natural\s+light\b/g, "a lot of natural light"]
    ],
    "mp-11": [
        [/\ban\s+application\b/g, "an app"],
        [/\ban\s+app\s+which\b/g, "an app that"],
        [/\bstudy\s+english\s+vocabulary\b/g, "learn english vocabulary"]
    ],
    "mp-12": [
        [/\bfilms\b/g, "movies"],
        [/\bmovies\s+which\s+are\b/g, "movies that are"],
        [/\bmovies\s+based\b/g, "movies that are based"],
        [/\breal\s+stories\b/g, "true stories"]
    ],
    "mp-13": [
        [/\ba\s+quiet\s+cafe\b/g, "a quiet coffee shop"],
        [/\bconcentrate\s+on\b/g, "focus on"],
        [/\bmy\s+studies\b/g, "studying"],
        [/\bwhere\s+i\s+can\s+study\s+quietly\b/g, "where i can focus on studying"]
    ],
    "mp-14": [
        [/\bcoastal\s+town\b/g, "coastal city"]
    ],
    "mp-15": [
        [/\bi\s+got\b/g, "i received"],
        [/\bcollege\b/g, "university"],
        [/\buniversity\s+entrance\s+exam\b/g, "university exam"]
    ],
    "mp-16": [
        [/^the\s+days\s+when\b/g, "days when"],
        [/\bgets\s+cold\b/g, "becomes cold"]
    ],
    "mp-17": [
        [/\bprimary\s+reason\b/g, "main reason"],
        [/\bchose\s+this\s+major\b/g, "chose to study this major"]
    ],
    "mp-18": [
        [/^a\s+reason\s+why\b/g, "one reason why"],
        [/\b(like|love)\s+working\b/g, "prefer working"],
        [/\bprefer\s+to\s+work\b/g, "prefer working"],
        [/\bworking\s+from\s+home\b/g, "working remotely"]
    ],

    // --- SENTENCES (ms-01 -> ms-24) ---
    "ms-01": [
        [/\bpeople\s+that\b/g, "people who"],
        [/\blove\s+pets\b/g, "like pets"],
        [/\boften\b/g, "usually"],
        [/\band\s+care\s+about\s+others\b/g, "and caring towards others"],
        [/\bcaring\s+to\s+others\b/g, "caring towards others"]
    ],
    "ms-02": [
        [/^(working\s+remotely|working\s+from\s+home)\b/g, "remote work"],
        [/\b(very|really)\s+suitable\b/g, "extremely suitable"],
        [/\bpeople\s+that\b/g, "people who"],
        [/\bfar\s+from\b/g, "far away from"]
    ],
    "ms-03": [
        [/\bpeople\s+that\b/g, "people who"],
        [/\bkeep\s+calm\b/g, "stay calm"],
        [/\bwhen\s+they\s+face\b/g, "when facing"],
        [/\b(under|when\s+facing)\s+(great|heavy|a\s+lot\s+of|high)\s+pressure\b/g, "when facing high pressure"]
    ],
    "ms-04": [
        [/\ba\s+best\s+friend\b/g, "a close friend"],
        [/\bfriend\s+that\b/g, "friend who"],
        [/\bready\s+to\s+listen\b/g, "willing to listen"],
        [/\bhelpful\s+advice\b/g, "useful advice"]
    ],
    "ms-05": [
        [/^my\s+older\s+sister\b/g, "my sister"],
        [/\bthe\s+type\s+of\s+person\b/g, "the kind of person"],
        [/\bperson\s+that\b/g, "person who"],
        [/\breally\s+(likes|enjoys)\b/g, "really loves"],
        [/\blocal\s+cuisine\b/g, "local food"]
    ],
    "ms-06": [
        [/^nowadays\s+companies\b/g, "companies nowadays"],
        [/\boften\b/g, "usually"],
        [/\bprefer\s+hiring\b/g, "prefer to hire"],
        [/\bapplicants\b/g, "candidates"],
        [/\bcandidates\s+(that\s+have|with)\b/g, "candidates who have"]
    ],
    "ms-07": [
        [/\bworking\s+hard\b/g, "studying hard"],
        [/\bto\s+(enter|pass\s+the\s+entrance\s+exam\s+to)\b/g, "to get into"],
        [/\bwith\s+high\s+ranking\b/g, "with a high ranking"],
        [/\b(that|which)\s+has\s+a?\s*high\s+ranking\b/g, "with a high ranking"]
    ],
    "ms-08": [
        [/\ba\s+documentary\s+film\b/g, "a documentary"],
        [/\bdocumentary\s+which\b/g, "documentary that"],
        [/\btotally\s+changed\b/g, "completely changed"],
        [/\bmy\s+view\s+on\s+life\b/g, "my perspective on life"]
    ],
    "ms-09": [
        [/\ban\s+application\b/g, "an app"],
        [/\bapp\s+which\b/g, "app that"],
        [/\bmy\s+english\s+pronunciation\b/g, "english pronunciation"]
    ],
    "ms-10": [
        [/^riding\s+a\s+bike\b/g, "cycling"],
        [/\bhabit\s+which\b/g, "habit that"],
        [/\bimprove\s+my\s+physical\s+and\s+mental\s+health\b/g, "improve both my physical and mental health"],
        [/\bboth\s+physical\s+and\s+mental\s+health\b/g, "both my physical and mental health"]
    ],
    "ms-11": [
        [/^i\s+just\s+bought\b/g, "i have just bought"],
        [/\blaptop\s+(which\s+has|with)\b/g, "laptop that has"],
        [/\bhas\s+impressive\s+battery\s+life\b/g, "has an impressive battery life"]
    ],
    "ms-12": [
        [/^the\s+coat\b/g, "the jacket"],
        [/\bjacket\s+(which\s+my|my)\b/g, "jacket that my"],
        [/\bmother\b/g, "mom"],
        [/\bfor\s+my\s+birthday\b/g, "on my birthday"]
    ],
    "ms-13": [
        [/\bsmall\s+cafe\b/g, "small coffee shop"],
        [/\boften\b/g, "usually"],
        [/\bgo\s+to\s+study\b/g, "come to study"]
    ],
    "ms-14": [
        [/\bmove\s+to\s+live\s+in\b/g, "move to"],
        [/\ba\s+city\s+(that|which)\s+has\b/g, "a city where there are"],
        [/\ba\s+lot\s+of\s+green\s+spaces\b/g, "many green spaces"],
        [/\bpublic\s+transportation\b/g, "public transport"]
    ],
    "ms-15": [
        [/\ban\s+ideal\s+place\b/g, "the ideal place"],
        [/\bplace\s+that\s+i\s+always\s+go\s+to\b/g, "place where i always go"],
        [/\bwhen\s+i\s+want\b/g, "whenever i want"],
        [/\bescape\s+from\b/g, "get away from"]
    ],
    "ms-16": [
        [/\bthe\s+time\s+of\s+the\s+day\b/g, "the time of day"],
        [/\bmost\s+awake\b/g, "most alert"]
    ],
    "ms-17": [
        [/\bthe\s+day\s+that\s+i\b/g, "the day when i"],
        [/\bgot\s+the\s+admission\b/g, "received the admission"],
        [/\bacceptance\s+letter\b/g, "admission letter"]
    ],
    "ms-18": [
        [/\b(love|enjoy)\s+cooking\b/g, "like cooking"],
        [/\bis\s+because\s+i\s+can\b/g, "is that i can"],
        [/\bthe\s+quality\s+of\s+the\s+ingredients\b/g, "the quality of ingredients"]
    ],
    "ms-19": [
        [/^currently\s+i\s+(share|am\s+sharing)\b/g, "i am currently sharing"],
        [/^i\s+currently\s+share\b/g, "i am currently sharing"],
        [/\ba\s+flat\b/g, "an apartment"],
        [/\ba\s+college\s+friend\b/g, "a university friend"],
        [/\bsave\s+a\s+lot\s+on\s+rent\b/g, "save a lot of money on rent"]
    ],
    "ms-20": [
        [/\bsleep\s+enough\b/g, "get enough sleep"],
        [/\bstay\s+awake\s+and\s+focused\b/g, "stay alert and focused"]
    ],
    "ms-21": [
        [/\bstaff\b/g, "employees"],
        [/\bwork\s+from\s+home\s+flexibly\b/g, "work flexibly from home"],
        [/\bvery\s+satisfied\b/g, "very happy"]
    ],
    "ms-22": [
        [/\bthe\s+habit\s+of\b/g, "a habit of"],
        [/\b(browse|use|check)\s+their\s+phones\b/g, "scroll through their phones"],
        [/\bbadly\s+affects\b/g, "negatively affects"]
    ],
    "ms-23": [
        [/\balmost\s+four\s+hours\b/g, "nearly four hours"],
        [/\bpretty\s+tired\b/g, "quite tired"],
        [/\bquite\s+exhausted\b/g, "quite tired"]
    ],
    "ms-24": [
        [/^my\s+brother\b/g, "my older brother"],
        [/\bfor\s+the\s+last\s+year\b/g, "for the past year"],
        [/\bwhich\s+(has\s+made|made|helps|has\s+helped)\s+him\b/g, "which makes him"],
        [/\ba\s+lot\s+more\s+confident\b/g, "much more confident"],
        [/\bin\s+job\s+interviews\b/g, "in interviews"]
    ]
};

const mdqhNormalizeForItem = (text, itemId) => {
    let norm = mdqhNormalizeSpelling(text);
    const rules = MDQH_ITEM_SYNONYMS[itemId] || [];
    for (const [pattern, replacement] of rules) {
        norm = norm.replace(pattern, replacement);
    }
    return norm.replace(/\s+/g, " ").trim();
};

const mdqhIsMatch = (userAnswer, item) => {
    const allAccepted = [item.en, ...(item.accepted || [])];
    const normUser = mdqhNormalizeForItem(userAnswer, item.id);
    if (!normUser) return false;
    return allAccepted.some((ans) => mdqhNormalizeForItem(ans, item.id) === normUser);
};

// Phát hiện 5 lỗi kinh điển khi học sinh viết Mệnh đề quan hệ
const mdqhDetectErrorType = (rawAnswer) => {
    const text = String(rawAnswer || "").trim();
    if (!text) return "none";

    // 1. Dùng ", that" sau dấu phẩy thay vì ", which"
    if (/,\s*that\b/i.test(text)) {
        return "comma_that_error";
    }

    // 2. Dùng "where + Động từ" không có chủ ngữ (where has / where is / where offers)
    if (/\bwhere\s+(is|are|was|were|has|have|had|offers|offer|provides|provide|helps|help|makes|make|brings|bring)\b/i.test(text) && !/\bwhere\s+there\s+(is|are)\b/i.test(text)) {
        return "where_plus_verb_error";
    }

    // 3. Lặp lại "there" trong mệnh đề where hoặc lặp lại "it" ở cuối
    if (/\bwhere\b[^.?!]+\bthere\s*[.?!]?$/i.test(text)) {
        return "redundant_there_or_it";
    }

    // 4. Quên chia số ít sau ", which" (ví dụ: ", which help", ", which make", ", which affect")
    if (/,\s*which\s+(help|make|affect|allow|lead|cause|bring|give)\b/i.test(text)) {
        return "which_plural_verb_error";
    }

    // 5. Dùng nhầm "which" cho người hoặc "who" cho vật
    if (/\b(people|person|friend|friends|students|candidates|applicants|sister|brother|teacher)\s+which\b/i.test(text) || /\b(university|job|app|application|apartment|flat|laptop|movie|movies|documentary|habit|jacket|city|cafe|shop)\s+who\b/i.test(text)) {
        return "wrong_relative_pronoun";
    }

    return "general";
};

// ==========================================
// DỮ LIỆU LÝ THUYẾT: 4 LƯU Ý SỐNG CÒN & 6 TỪ QUAN HỆ TRỌNG TÂM
// ==========================================

const MDQH_CRITICAL_NOTES = [
    {
        num: "Lưu ý 01",
        title: "Chia động từ sau who / which / that theo Danh từ đứng ngay trước",
        desc: "Danh từ phía trước là số ít (a friend, an app) → Động từ thêm -s/es. Danh từ phía trước là số nhiều (people, activities) → Động từ nguyên mẫu.",
        wrong: "I have a close friend who always listen to me.",
        right: "I have a close friend who always listens to me."
    },
    {
        num: "Lưu ý 02",
        title: "Phân biệt 'which / that + V' và 'where + S + V' khi nói về Nơi chốn",
        desc: "Sau 'where' bắt buộc là Chủ ngữ + Động từ (ai làm gì ở nơi đó). Nếu theo sau là Động từ (nơi đó có/mang lại cái gì), hãy dùng 'which / that' (hoặc 'with + Cụm DT').",
        wrong: "I want to study at a university where has a high ranking.",
        right: "I want to study at a university that has a high ranking. (hoặc: with a high ranking)"
    },
    {
        num: "Lưu ý 03",
        title: "Không lặp lại từ 'there / it / them' ở cuối mệnh đề quan hệ",
        desc: "Bản thân từ 'where' đã thay cho 'ở đó (there)' và 'which/that' đã thay cho vật đó rồi, nên tuyệt đối không viết lặp lại ở cuối câu.",
        wrong: "There is a quiet cafe where I usually study there.",
        right: "There is a quiet cafe where I usually study."
    },
    {
        num: "Lưu ý 04",
        title: "Mở rộng cho cả mệnh đề trước: Dùng ', which + V (số ít)' — Không dùng ', that'",
        desc: "Để nối thêm ý nhận xét '..., điều này giúp/khiến...', ta đặt dấu phẩy rồi dùng 'which' + động từ chia số ít (helps, makes, affects). Tuyệt đối không dùng ', that'.",
        wrong: "I sleep early every night, that help me stay focused.",
        right: "I sleep early every night, which helps me stay focused."
    }
];

const MDQH_CORE_PATTERNS = [
    {
        id: "who",
        badge: "1. WHO / THAT • Mở rộng cho Người",
        connector: "N (Người) + who / that + V ...",
        badgeClass: "bg-sky-500/20 text-sky-300 border-sky-400/30",
        formula: ["people / a person / a friend", "who / that", "V (chia theo N trước)"],
        usage: "Bổ sung đặc điểm, hành động hoặc tính cách cho danh từ chỉ người đứng ngay trước (Có thể thay 'who has + N' bằng 'with + N').",
        phraseEx: "<strong class='text-sky-300'>people who like pets</strong> (những người thích thú cưng) • <strong class='text-sky-300'>people who live far away</strong> (những người sống ở xa)",
        sentenceEx: "<strong class='text-sky-300'>People who like pets</strong> are usually very patient and caring towards others."
    },
    {
        id: "which_that",
        badge: "2. WHICH / THAT (hoặc WITH) • Mở rộng cho Vật & Sự việc",
        connector: "N (Vật) + which / that + V (hoặc with + Cụm DT)",
        badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
        formula: ["a university / a job / activities", "which / that + V", "hoặc with + Cụm DT"],
        usage: "Giải thích rõ tính năng, lợi ích hoặc đặc điểm của sự vật. Mẹo cực tự nhiên: 'which/that has + Cụm DT' có thể rút gọn thành 'with + Cụm DT'.",
        phraseEx: "<strong class='text-emerald-300'>a university with a high ranking</strong> (= <strong class='text-emerald-300'>that has a high ranking</strong>: một trường đại học có thứ hạng cao)",
        sentenceEx: "My younger brother is studying hard to get into <strong class='text-emerald-300'>a university with a high ranking</strong>."
    },
    {
        id: "where",
        badge: "3. WHERE • Mở rộng cho Nơi chốn",
        connector: "N (Nơi chốn) + where + S + V",
        badgeClass: "bg-amber-500/20 text-amber-300 border-amber-400/30",
        formula: ["a cafe / a city / the place", "where", "S + V (Không có 'there')"],
        usage: "Mô tả hoạt động diễn ra bên trong nơi chốn đó — dùng cực nhiều khi nói về Hometown, Favorite Place, School, Accommodation.",
        phraseEx: "<strong class='text-amber-300'>a quiet coffee shop where I can focus on studying</strong> (một quán cà phê yên tĩnh nơi mình có thể tập trung học)",
        sentenceEx: "Near my school, there is <strong class='text-amber-300'>a small coffee shop where students usually come</strong> to study in groups."
    },
    {
        id: "when",
        badge: "4. WHEN • Mở rộng cho Thời gian",
        connector: "N (Thời gian) + when + S + V",
        badgeClass: "bg-purple-500/20 text-purple-300 border-purple-400/30",
        formula: ["the time / the day / the moment", "when", "S + V"],
        usage: "Nhấn mạnh mốc thời gian hoặc khoảnh khắc đáng nhớ khi một sự việc diễn ra (rất hay dùng trong Speaking Part 1 & Part 2).",
        phraseEx: "<strong class='text-purple-300'>the moment when I received my exam results</strong> (khoảnh khắc khi mình nhận được kết quả thi)",
        sentenceEx: "Early morning is <strong class='text-purple-300'>the time of day when I feel</strong> most alert and productive."
    },
    {
        id: "why",
        badge: "5. WHY • Mở rộng cho Lý do",
        connector: "the reason / one reason + why + S + V",
        badgeClass: "bg-rose-500/20 text-rose-300 border-rose-400/30",
        formula: ["The main reason / One reason", "why", "S + V"],
        usage: "Đóng khung lý do trang trọng và mạch lạc hơn nhiều so với chỉ dùng 'because' đơn thuần khi mở đầu câu trả lời Speaking.",
        phraseEx: "<strong class='text-rose-300'>one reason why many young people prefer working remotely</strong> (một lý do tại sao nhiều người trẻ thích làm việc từ xa)",
        sentenceEx: "<strong class='text-rose-300'>The biggest reason why I like cooking at home</strong> is that I can control the quality of ingredients."
    },
    {
        id: "comma_which",
        badge: "6. DẤU PHẨY + WHICH • Mở rộng cho CẢ MỆNH ĐỀ trước",
        connector: "S + V ..., which + V (số ít) ...",
        badgeClass: "bg-cyan-500/20 text-cyan-300 border-cyan-400/30",
        formula: ["Mệnh đề hoàn chỉnh (S + V)", ", which", "helps / makes / affects..."],
        usage: "Bổ sung nhận xét hoặc kết quả cho TOÀN BỘ sự việc ở mệnh đề đứng trước (dịch là: '..., điều này giúp / khiến...').",
        phraseEx: "<strong class='text-cyan-300'>, which helps us save a lot of money</strong> (..., điều này giúp bọn mình tiết kiệm rất nhiều tiền)",
        sentenceEx: "I am currently sharing an apartment with a university friend<strong class='text-cyan-300'>, which helps us</strong> save a lot of money on rent."
    }
];

const MDQH_PHRASE_FILTER_TABS = [
    { id: "all", label: "Tất cả (18 cụm từ)" },
    { id: "people", label: "Người — who / with (6)" },
    { id: "things", label: "Vật & Tổ chức — that / which / with (6)" },
    { id: "place_time_reason", label: "Nơi chốn, Thời gian, Lý do — where / when / why (6)" }
];

const MDQH_SENTENCE_FILTER_TABS = [
    { id: "all", label: "Tất cả (24 câu)" },
    { id: "people_who", label: "Người — who / that (6)" },
    { id: "things_which_that", label: "Vật — which / that / with (6)" },
    { id: "place_time_reason", label: "where / when / why (6)" },
    { id: "whole_clause_which", label: "Mở rộng cả mệnh đề — , which (6)" }
];

// ==========================================
// BƯỚC 1: DỮ LIỆU 18 CỤM DANH TỪ MỞ RỘNG (PHRASE TRANSLATION)
// ==========================================

const MDQH_PHRASE_ITEMS = [
    // --- NHÓM A: NGƯỜI (WHO / THAT / WITH) (6 CỤM) ---
    {
        id: "mp-01",
        category: "people",
        categoryLabel: "Cụm từ • People (who)",
        focus: "people who + V (số nhiều)",
        vn: "những người thích thú cưng",
        en: "people who like pets",
        accepted: [
            "people that like pets",
            "people who love pets",
            "those who like pets"
        ],
        frame: "people + who / that + like pets",
        hints: [
            "people: những người (số nhiều)",
            "who / that: người mà",
            "like / love pets: thích thú cưng"
        ],
        breakdown: "[Danh từ chính: people] + [Mệnh đề quan hệ: who like pets]",
        note: "Vì 'people' là danh từ số nhiều nên động từ 'like' giữ nguyên mẫu (không thêm -s)."
    },
    {
        id: "mp-02",
        category: "people",
        categoryLabel: "Cụm từ • People (who)",
        focus: "people who + V + trạng từ nơi chốn",
        vn: "những người sống ở xa",
        en: "people who live far away",
        accepted: [
            "people that live far away",
            "those who live far away"
        ],
        frame: "people + who / that + live far away",
        hints: [
            "people: những người",
            "who / that: người mà",
            "live far away: sống ở xa"
        ],
        breakdown: "[Danh từ chính: people] + [Mệnh đề quan hệ: who live far away]",
        note: "Cụm 'people who live far away' có thể đóng vai trò làm Chủ ngữ hoặc Tân ngữ cực gọn trong câu hoàn chỉnh."
    },
    {
        id: "mp-03",
        category: "people",
        categoryLabel: "Cụm từ • A Person (who)",
        focus: "a friend who + V-s/es (số ít)",
        vn: "một người bạn luôn lắng nghe và ủng hộ mình",
        en: "a friend who always listens to and supports me",
        accepted: [
            "a friend who always listens and supports me",
            "a friend that always listens to and supports me",
            "a friend that always listens and supports me"
        ],
        frame: "a friend + who + always + listens (to) and supports me",
        hints: [
            "a friend: một người bạn (số ít)",
            "always: luôn luôn",
            "listen (listens) to and support (supports) me: lắng nghe và ủng hộ mình"
        ],
        breakdown: "[Danh từ số ít: a friend] + [Mệnh đề quan hệ: who always listens to and supports me]",
        note: "Đi sau 'a friend' (số ít), cả hai động từ 'listens' và 'supports' đều phải chia thêm -s!"
    },
    {
        id: "mp-04",
        category: "people",
        categoryLabel: "Cụm từ • People (who)",
        focus: "students who + Hiện tại hoàn thành",
        vn: "những sinh viên vừa mới tốt nghiệp đại học",
        en: "students who have just graduated from university",
        accepted: [
            "students who just graduated from university",
            "students that have just graduated from university",
            "students who have just graduated from college"
        ],
        frame: "students + who + have just graduated + from university",
        hints: [
            "students: những sinh viên",
            "have just graduated: vừa mới tốt nghiệp",
            "from university: khỏi trường đại học"
        ],
        breakdown: "[Danh từ chính: students] + [Mệnh đề quan hệ: who have just graduated from university]",
        note: "Động từ 'graduate' luôn đi với giới từ 'from' trước tên trường ('graduate from university')."
    },
    {
        id: "mp-05",
        category: "people",
        categoryLabel: "Cụm từ • People (who)",
        focus: "young people who + V",
        vn: "những người trẻ làm việc trong lĩnh vực công nghệ",
        en: "young people who work in the technology sector",
        accepted: [
            "young people who work in the tech industry",
            "young people who work in technology",
            "young people who work in tech",
            "young people working in the technology sector"
        ],
        frame: "young people + who work + in the technology sector / in tech",
        hints: [
            "young people: những người trẻ",
            "work in: làm việc trong",
            "the technology sector / the tech industry: lĩnh vực công nghệ"
        ],
        breakdown: "[Danh từ chính: young people] + [Mệnh đề quan hệ: who work in the technology sector]",
        note: "Bạn có thể viết đầy đủ 'young people who work in...' hoặc rút gọn thành 'young people working in...' đều rất tự nhiên."
    },
    {
        id: "mp-06",
        category: "people",
        categoryLabel: "Cụm từ • People (who / with)",
        focus: "who has ... = with ...",
        vn: "một giáo viên có nhiều kinh nghiệm giảng dạy",
        en: "a teacher who has a lot of teaching experience",
        accepted: [
            "a teacher with a lot of teaching experience",
            "a teacher that has a lot of teaching experience",
            "a teacher who has lots of teaching experience"
        ],
        frame: "a teacher + who has / with + a lot of teaching experience",
        hints: [
            "a teacher: một giáo viên",
            "who has / with: có",
            "a lot of teaching experience: nhiều kinh nghiệm giảng dạy"
        ],
        breakdown: "[Danh từ chính: a teacher] + [Mở rộng: who has a lot of teaching experience / with a lot of teaching experience]",
        note: "Mẹo cực hay: Khi dịch chữ 'có + Cụm danh từ', ngoài 'who/that has...', bạn có thể dùng giới từ 'with...' ('a teacher with a lot of teaching experience')."
    },

    // --- NHÓM B: VẬT & TỔ CHỨC (WHICH / THAT / WITH) (6 CỤM) ---
    {
        id: "mp-07",
        category: "things",
        categoryLabel: "Cụm từ • Organization (with / that)",
        focus: "with + Cụm DT = that/which has + Cụm DT",
        vn: "một trường đại học có thứ hạng cao",
        en: "a university with a high ranking",
        accepted: [
            "a university with high ranking",
            "a university that has a high ranking",
            "a university which has a high ranking",
            "a university that has high ranking"
        ],
        frame: "a university + with (a) high ranking / that has a high ranking",
        hints: [
            "a university: một trường đại học (dùng 'a' vì phát âm là /ˌjuː.../)",
            "with (a) high ranking / that has a high ranking: có thứ hạng cao"
        ],
        breakdown: "[Danh từ chính: a university] + [Cụm mở rộng: with a high ranking / that has a high ranking]",
        note: "Trong tiếng Anh tự nhiên, 'a university with a high ranking' và 'a university that has a high ranking' hoàn toàn tương đương nhau!"
    },
    {
        id: "mp-08",
        category: "things",
        categoryLabel: "Cụm từ • Work (that / which)",
        focus: "a job that/which + V-s",
        vn: "một công việc mang lại thu nhập ổn định",
        en: "a job that offers a stable income",
        accepted: [
            "a job which offers a stable income",
            "a job that brings a stable income",
            "a job that provides a stable income",
            "a job with a stable income"
        ],
        frame: "a job + that / which + offers / brings + a stable income",
        hints: [
            "a job: một công việc",
            "that / which offers (brings): mang lại",
            "a stable income: một mức thu nhập ổn định"
        ],
        breakdown: "[Danh từ chính: a job] + [Mệnh đề quan hệ: that offers a stable income]",
        note: "Vì 'a job' là danh từ đếm được số ít nên động từ theo sau 'that/which' phải thêm -s ('offers / brings / provides')."
    },
    {
        id: "mp-09",
        category: "things",
        categoryLabel: "Cụm từ • Lifestyle (that / which)",
        focus: "activities that/which + V (số nhiều)",
        vn: "những hoạt động giúp mình giảm căng thẳng",
        en: "activities that help me reduce stress",
        accepted: [
            "activities which help me reduce stress",
            "activities that help me relieve stress",
            "activities which help me relieve stress"
        ],
        frame: "activities + that / which + help me + reduce / relieve stress",
        hints: [
            "activities: những hoạt động (số nhiều)",
            "that / which help me: giúp mình",
            "reduce / relieve stress: giảm căng thẳng"
        ],
        breakdown: "[Danh từ số nhiều: activities] + [Mệnh đề quan hệ: that help me reduce stress]",
        note: "Danh từ 'activities' ở dạng số nhiều nên động từ 'help' giữ nguyên mẫu, và theo sau là 'help me + Vo (reduce)'."
    },
    {
        id: "mp-10",
        category: "things",
        categoryLabel: "Cụm từ • Accommodation (with / that)",
        focus: "an apartment with / that has ...",
        vn: "một căn hộ có ban công rộng và nhiều ánh sáng tự nhiên",
        en: "an apartment with a big balcony and a lot of natural light",
        accepted: [
            "an apartment that has a big balcony and a lot of natural light",
            "an apartment which has a big balcony and a lot of natural light",
            "an apartment with a large balcony and a lot of natural light",
            "a flat with a big balcony and a lot of natural light"
        ],
        frame: "an apartment + with / that has + a big balcony and a lot of natural light",
        hints: [
            "an apartment / a flat: một căn hộ",
            "with / that has: có",
            "a big / large balcony: một ban công rộng",
            "a lot of natural light: nhiều ánh sáng tự nhiên"
        ],
        breakdown: "[Danh từ chính: an apartment] + [Mở rộng: with / that has a big balcony and a lot of natural light]",
        note: "Cụm danh từ mở rộng này cực kỳ hữu ích khi miêu tả ngôi nhà mơ ước trong IELTS / VSTEP Speaking."
    },
    {
        id: "mp-11",
        category: "things",
        categoryLabel: "Cụm từ • Technology (that / which)",
        focus: "an app that/which + helps me + Vo",
        vn: "một ứng dụng giúp mình học từ vựng tiếng Anh mỗi ngày",
        en: "an app that helps me learn English vocabulary every day",
        accepted: [
            "an app which helps me learn English vocabulary every day",
            "an application that helps me learn English vocabulary every day",
            "an application which helps me learn English vocabulary every day"
        ],
        frame: "an app + that / which + helps me learn + English vocabulary + every day",
        hints: [
            "an app / application: một ứng dụng",
            "that / which helps me learn: giúp mình học",
            "English vocabulary: từ vựng tiếng Anh"
        ],
        breakdown: "[Danh từ số ít: an app] + [Mệnh đề quan hệ: that helps me learn English vocabulary every day]",
        note: "Lưu ý 'vocabulary' là danh từ không đếm được (không thêm -s), và 'helps' chia số ít theo 'an app'."
    },
    {
        id: "mp-12",
        category: "things",
        categoryLabel: "Cụm từ • Entertainment (that / which)",
        focus: "movies that/which are based on ...",
        vn: "những bộ phim dựa trên các câu chuyện có thật",
        en: "movies that are based on true stories",
        accepted: [
            "movies which are based on true stories",
            "movies based on true stories",
            "films that are based on true stories",
            "films which are based on true stories"
        ],
        frame: "movies + that / which are based on + true stories",
        hints: [
            "movies / films: những bộ phim",
            "that / which are based on: dựa trên",
            "true stories: các câu chuyện có thật"
        ],
        breakdown: "[Danh từ chính: movies] + [Mệnh đề quan hệ: that are based on true stories]",
        note: "Cấu trúc 'be based on + Danh từ' (dựa trên cái gì) đi trong mệnh đề quan hệ 'movies that are based on...' hoặc rút gọn 'movies based on...'."
    },

    // --- NHÓM C: NƠI CHỐN, THỜI GIAN & LÝ DO (WHERE / WHEN / WHY) (6 CỤM) ---
    {
        id: "mp-13",
        category: "place_time_reason",
        categoryLabel: "Cụm từ • Place (where)",
        focus: "Place + where + S + V",
        vn: "một quán cà phê yên tĩnh nơi mình có thể tập trung học bài",
        en: "a quiet coffee shop where I can focus on studying",
        accepted: [
            "a quiet cafe where I can focus on studying",
            "a quiet coffee shop where I can concentrate on studying",
            "a quiet coffee shop where I can study quietly",
            "a quiet cafe where I can concentrate on my studies"
        ],
        frame: "a quiet coffee shop + where + I can focus on studying",
        hints: [
            "a quiet coffee shop / cafe: một quán cà phê yên tĩnh",
            "where: nơi mà (+ S + V)",
            "focus / concentrate on studying: tập trung học bài"
        ],
        breakdown: "[Danh từ nơi chốn: a quiet coffee shop] + [Mệnh đề where: where I can focus on studying]",
        note: "Sau 'where' là một mệnh đề đầy đủ 'I can focus on studying' và không lặp lại từ 'there' ở cuối."
    },
    {
        id: "mp-14",
        category: "place_time_reason",
        categoryLabel: "Cụm từ • Place (where)",
        focus: "a coastal city where + S + V",
        vn: "một thành phố ven biển nơi không khí luôn trong lành và mát mẻ",
        en: "a coastal city where the air is always fresh and cool",
        accepted: [
            "a coastal town where the air is always fresh and cool"
        ],
        frame: "a coastal city + where + the air is always fresh and cool",
        hints: [
            "a coastal city: một thành phố ven biển",
            "where: nơi mà",
            "the air is always fresh and cool: không khí luôn trong lành và mát mẻ"
        ],
        breakdown: "[Danh từ nơi chốn: a coastal city] + [Mệnh đề where: where the air is always fresh and cool]",
        note: "Chủ ngữ trong mệnh đề sau 'where' là 'the air' (không khí - không đếm được) nên đi với động từ tobe 'is'."
    },
    {
        id: "mp-15",
        category: "place_time_reason",
        categoryLabel: "Cụm từ • Time (when)",
        focus: "the moment when + S + V2/ed",
        vn: "khoảnh khắc khi mình nhận được kết quả kỳ thi đại học",
        en: "the moment when I received my university exam results",
        accepted: [
            "the moment when I got my university exam results",
            "the moment when I received my university entrance exam results"
        ],
        frame: "the moment + when + I received + my university exam results",
        hints: [
            "the moment: khoảnh khắc",
            "when: khi mà",
            "receive (received) / get (got): nhận được",
            "my university exam results: kết quả kỳ thi đại học của mình"
        ],
        breakdown: "[Danh từ thời gian: the moment] + [Mệnh đề when: when I received my university exam results]",
        note: "Khi nói về một khoảnh khắc cụ thể đã xác định, ta dùng mạo từ 'the' ('the moment when...')."
    },
    {
        id: "mp-16",
        category: "place_time_reason",
        categoryLabel: "Cụm từ • Time (when)",
        focus: "days when + S + V",
        vn: "những ngày khi thời tiết trở nên lạnh và mưa nhiều",
        en: "days when the weather becomes cold and rainy",
        accepted: [
            "the days when the weather becomes cold and rainy",
            "days when the weather gets cold and rainy"
        ],
        frame: "(the) days + when + the weather + becomes / gets + cold and rainy",
        hints: [
            "days: những ngày",
            "when: khi mà",
            "become / get cold and rainy: trở nên lạnh và mưa nhiều"
        ],
        breakdown: "[Danh từ thời gian: days] + [Mệnh đề when: when the weather becomes cold and rainy]",
        note: "Sau động từ liên kết 'becomes / gets', ta dùng tính từ 'cold and rainy' để miêu tả thời tiết."
    },
    {
        id: "mp-17",
        category: "place_time_reason",
        categoryLabel: "Cụm từ • Reason (why)",
        focus: "the main reason why + S + V",
        vn: "lý do chính tại sao mình chọn theo học chuyên ngành này",
        en: "the main reason why I chose to study this major",
        accepted: [
            "the main reason why I chose this major",
            "the primary reason why I chose to study this major"
        ],
        frame: "the main reason + why + I chose (to study) this major",
        hints: [
            "the main / primary reason: lý do chính",
            "why: tại sao",
            "choose (quá khứ: chose) to study this major: chọn theo học chuyên ngành này"
        ],
        breakdown: "[Danh từ lý do: the main reason] + [Mệnh đề why: why I chose to study this major]",
        note: "Vì việc chọn chuyên ngành đã diễn ra trong quá khứ nên động từ 'choose' được chia ở Quá khứ đơn là 'chose'."
    },
    {
        id: "mp-18",
        category: "place_time_reason",
        categoryLabel: "Cụm từ • Reason (why)",
        focus: "one reason why + S + V",
        vn: "một lý do tại sao nhiều người trẻ thích làm việc từ xa",
        en: "one reason why many young people prefer working remotely",
        accepted: [
            "a reason why many young people prefer working remotely",
            "one reason why many young people like working remotely",
            "one reason why many young people prefer to work remotely",
            "one reason why many young people prefer working from home"
        ],
        frame: "one reason + why + many young people + prefer working remotely",
        hints: [
            "one reason why: một lý do tại sao",
            "many young people: nhiều người trẻ",
            "prefer / like working remotely: thích làm việc từ xa"
        ],
        breakdown: "[Danh từ lý do: one reason] + [Mệnh đề why: why many young people prefer working remotely]",
        note: "Cụm 'One reason why S + V' là phần Chủ ngữ hoàn hảo để mở đầu câu giải thích trong IELTS / VSTEP Speaking Part 3."
    }
];

// ==========================================
// BƯỚC 2: DỮ LIỆU 24 CÂU HOÀN CHỈNH TRONG GIAO TIẾP & SPEAKING
// ==========================================

const MDQH_SENTENCE_ITEMS = [
    // --- NHÓM 1: MỞ RỘNG DANH TỪ CHỈ NGƯỜI VỚI WHO / THAT (6 CÂU) ---
    {
        id: "ms-01",
        category: "people_who",
        categoryLabel: "Speaking • Pets & Personality",
        focus: "Cụm People who ... làm Chủ ngữ",
        isTrap: false,
        vn: "Những người thích thú cưng thường rất kiên nhẫn và biết quan tâm đến người khác.",
        en: "People who like pets are usually very patient and caring towards others.",
        accepted: [
            "People that like pets are usually very patient and caring towards others.",
            "People who love pets are usually very patient and caring towards others.",
            "People who like pets are usually very patient and care about others."
        ],
        frame: "People who like pets + are usually + very patient and caring towards others",
        hints: [
            "People who like pets: những người thích thú cưng (Cụm chủ ngữ từ Bước 1!)",
            "patient: kiên nhẫn",
            "caring towards others / care about others: biết quan tâm đến người khác"
        ],
        breakdown: "[Chủ ngữ mở rộng: People who like pets] + [Động từ chính: are usually] + [Bổ ngữ: very patient and caring towards others]",
        note: "Bạn thấy không: Lấy ngay cụm 'People who like pets' ở Bước 1 đặt làm Chủ ngữ, rồi thêm 'are usually...' là thành một câu phức cực chuẩn!"
    },
    {
        id: "ms-02",
        category: "people_who",
        categoryLabel: "Speaking • Work Style",
        focus: "Cụm people who ... làm Tân ngữ",
        isTrap: false,
        vn: "Công việc từ xa cực kỳ phù hợp với những người sống ở xa trung tâm thành phố.",
        en: "Remote work is extremely suitable for people who live far away from the city center.",
        accepted: [
            "Remote work is very suitable for people who live far away from the city center.",
            "Working remotely is extremely suitable for people who live far away from the city center.",
            "Remote work is extremely suitable for people who live far from the city center."
        ],
        frame: "Remote work + is extremely suitable for + people who live far (away) from the city center",
        hints: [
            "Remote work / Working remotely: công việc từ xa",
            "be suitable for: phù hợp với",
            "people who live far away from the city center: những người sống ở xa trung tâm thành phố"
        ],
        breakdown: "[Mệnh đề chính: Remote work is extremely suitable for people] + [Mệnh đề quan hệ: who live far away from the city center]",
        note: "Ở câu này, cụm 'people who live far away...' đứng sau giới từ 'for' để mở rộng nghĩa cho tân ngữ 'people'."
    },
    {
        id: "ms-03",
        category: "people_who",
        categoryLabel: "Speaking • People We Admire",
        focus: "people who can + Vo",
        isTrap: false,
        vn: "Mình thật sự ngưỡng mộ những người có thể giữ bình tĩnh khi đối mặt với áp lực lớn.",
        en: "I really admire people who can stay calm when facing high pressure.",
        accepted: [
            "I really admire people who can keep calm when facing high pressure.",
            "I really admire people who can stay calm under high pressure.",
            "I really admire people who can stay calm when facing a lot of pressure."
        ],
        frame: "I really admire + people who can stay calm + when facing / under high pressure",
        hints: [
            "really admire: thật sự ngưỡng mộ",
            "people who can stay / keep calm: những người có thể giữ bình tĩnh",
            "when facing / under high pressure: khi đối mặt với áp lực lớn"
        ],
        breakdown: "[Mệnh đề chính: I really admire people] + [Mệnh đề quan hệ: who can stay calm when facing high pressure]",
        note: "Khung 'I really admire people who...' là mẫu câu tuyệt vời để miêu tả người bạn ngưỡng mộ trong Speaking Part 2."
    },
    {
        id: "ms-04",
        category: "people_who",
        categoryLabel: "Speaking • Close Friends",
        focus: "Bẫy chia động từ số ít sau a close friend who",
        isTrap: true,
        vn: "Mình có một người bạn thân luôn sẵn sàng lắng nghe và cho mình những lời khuyên hữu ích.",
        en: "I have a close friend who is always willing to listen and give me useful advice.",
        accepted: [
            "I have a close friend who is always ready to listen and give me useful advice.",
            "I have a best friend who is always willing to listen and give me useful advice.",
            "I have a close friend who is always willing to listen and give me helpful advice."
        ],
        frame: "I have a close friend + who is always willing to + listen and give me useful advice",
        hints: [
            "a close / best friend: một người bạn thân",
            "who is always willing / ready to: người mà luôn sẵn sàng (nhớ dùng 'is'!)",
            "give me useful / helpful advice: cho mình những lời khuyên hữu ích"
        ],
        breakdown: "[Mệnh đề chính: I have a close friend] + [Mệnh đề quan hệ: who is always willing to listen and give me useful advice]",
        note: "Lưu ý 2 điểm: 'a close friend' là số ít nên đi với 'who is'; và 'advice' là danh từ không đếm được (không thêm -s, không dùng 'an advice')."
    },
    {
        id: "ms-05",
        category: "people_who",
        categoryLabel: "Speaking • Family & Travel",
        focus: "the kind of person who + V-s",
        isTrap: false,
        vn: "Chị gái mình là kiểu người rất thích khám phá những nền văn hóa mới và ẩm thực địa phương.",
        en: "My sister is the kind of person who really loves exploring new cultures and local food.",
        accepted: [
            "My older sister is the kind of person who really loves exploring new cultures and local food.",
            "My sister is the type of person who really loves exploring new cultures and local food.",
            "My sister is the kind of person who really enjoys exploring new cultures and local food."
        ],
        frame: "My sister is + the kind of person who + really loves exploring + new cultures and local food",
        hints: [
            "the kind / type of person who: kiểu người mà...",
            "really love (loves) / enjoy (enjoys) exploring: rất thích khám phá",
            "new cultures and local food: những nền văn hóa mới và ẩm thực địa phương"
        ],
        breakdown: "[Mệnh đề chính: My sister is the kind of person] + [Mệnh đề quan hệ: who really loves exploring new cultures and local food]",
        note: "Cấu trúc 'is the kind of person who + V-s/es' giúp bạn miêu tả tính cách của bản thân hoặc người thân cực kỳ tự nhiên trong Speaking."
    },
    {
        id: "ms-06",
        category: "people_who",
        categoryLabel: "Speaking • Career & Skills",
        focus: "candidates who have / with ...",
        isTrap: false,
        vn: "Các công ty hiện nay thường ưu tiên tuyển dụng những ứng viên có kỹ năng giao tiếp tiếng Anh tốt.",
        en: "Companies nowadays usually prefer to hire candidates who have good English communication skills.",
        accepted: [
            "Companies nowadays usually prefer to hire candidates with good English communication skills.",
            "Companies nowadays usually prefer hiring candidates who have good English communication skills.",
            "Nowadays, companies usually prefer to hire candidates who have good English communication skills."
        ],
        frame: "Companies nowadays + usually prefer to hire + candidates who have (hoặc with) + good English communication skills",
        hints: [
            "prefer to hire / prefer hiring: ưu tiên tuyển dụng",
            "candidates who have / candidates with: những ứng viên có",
            "good English communication skills: kỹ năng giao tiếp tiếng Anh tốt"
        ],
        breakdown: "[Mệnh đề chính: Companies nowadays usually prefer to hire candidates] + [Mệnh đề mở rộng: who have / with good English communication skills]",
        note: "Bạn có thể dùng 'candidates who have...' hoặc rút gọn bằng giới từ 'candidates with...' đều rất chuẩn xác."
    },

    // --- NHÓM 2: MỞ RỘNG DANH TỪ CHỈ VẬT / SỰ VIỆC VỚI WHICH / THAT / WITH (6 CÂU) ---
    {
        id: "ms-07",
        category: "things_which_that",
        categoryLabel: "Speaking • Education",
        focus: "a university with / that has a high ranking",
        isTrap: false,
        vn: "Em trai mình đang học tập rất chăm chỉ để thi đỗ vào một trường đại học có thứ hạng cao.",
        en: "My younger brother is studying very hard to get into a university with a high ranking.",
        accepted: [
            "My younger brother is studying very hard to get into a university that has a high ranking.",
            "My younger brother is studying very hard to get into a university which has a high ranking.",
            "My younger brother is studying very hard to get into a university with high ranking."
        ],
        frame: "My younger brother is studying very hard + to get into + a university with a high ranking (hoặc that has a high ranking)",
        hints: [
            "study very hard: học tập rất chăm chỉ",
            "get into: thi đỗ vào / vào học tại",
            "a university with a high ranking / that has a high ranking: một trường đại học có thứ hạng cao"
        ],
        breakdown: "[Mệnh đề chính: My younger brother is studying very hard to get into a university] + [Mở rộng: with a high ranking / that has a high ranking]",
        note: "Cụm 'a university with a high ranking' (hoặc 'that has a high ranking') từ Bước 1 được ghép thẳng vào sau 'get into' thật dễ dàng!"
    },
    {
        id: "ms-08",
        category: "things_which_that",
        categoryLabel: "Speaking • Movies & Media",
        focus: "a documentary that/which + V2/ed",
        isTrap: false,
        vn: "Cuối tuần trước, mình đã xem một bộ phim tài liệu khiến mình thay đổi hoàn toàn góc nhìn về cuộc sống.",
        en: "Last weekend, I watched a documentary that completely changed my perspective on life.",
        accepted: [
            "Last weekend, I watched a documentary which completely changed my perspective on life.",
            "Last weekend, I watched a documentary that totally changed my perspective on life.",
            "Last weekend, I watched a documentary that completely changed my view on life."
        ],
        frame: "Last weekend, I watched + a documentary + that / which completely changed + my perspective on life",
        hints: [
            "a documentary: một bộ phim tài liệu",
            "that / which completely changed: khiến ... thay đổi hoàn toàn",
            "my perspective / view on life: góc nhìn của mình về cuộc sống"
        ],
        breakdown: "[Mệnh đề chính: Last weekend, I watched a documentary] + [Mệnh đề quan hệ: that completely changed my perspective on life]",
        note: "Cụm 'changed my perspective on life' (thay đổi góc nhìn về cuộc sống) là collocation cực đắt giá khi kể về một cuốn sách hay bộ phim trong Speaking Part 2."
    },
    {
        id: "ms-09",
        category: "things_which_that",
        categoryLabel: "Speaking • Learning Apps",
        focus: "Bẫy chia động từ số ít sau a free app that",
        isTrap: true,
        vn: "Mình đang sử dụng một ứng dụng miễn phí giúp mình luyện phát âm tiếng Anh mỗi ngày.",
        en: "I am using a free app that helps me practice English pronunciation every day.",
        accepted: [
            "I am using a free app which helps me practice English pronunciation every day.",
            "I am using a free application that helps me practice English pronunciation every day."
        ],
        frame: "I am using + a free app + that / which helps me + practice English pronunciation + every day",
        hints: [
            "a free app: một ứng dụng miễn phí (số ít)",
            "that / which helps me: giúp mình (nhớ thêm -s vào 'helps'!)",
            "practice English pronunciation: luyện phát âm tiếng Anh"
        ],
        breakdown: "[Mệnh đề chính: I am using a free app] + [Mệnh đề quan hệ: that helps me practice English pronunciation every day]",
        note: "Vì 'a free app' là danh từ số ít nên động từ trong mệnh đề quan hệ bắt buộc phải thêm -s ('helps')."
    },
    {
        id: "ms-10",
        category: "things_which_that",
        categoryLabel: "Speaking • Sports & Health",
        focus: "a healthy habit that/which helps me ...",
        isTrap: false,
        vn: "Đạp xe vào buổi sáng là một thói quen lành mạnh giúp mình cải thiện cả sức khỏe thể chất lẫn tinh thần.",
        en: "Cycling in the morning is a healthy habit that helps me improve both my physical and mental health.",
        accepted: [
            "Cycling in the morning is a healthy habit which helps me improve both my physical and mental health.",
            "Cycling in the morning is a healthy habit that helps me improve both physical and mental health.",
            "Riding a bike in the morning is a healthy habit that helps me improve both my physical and mental health."
        ],
        frame: "Cycling in the morning is + a healthy habit + that / which helps me improve + both my physical and mental health",
        hints: [
            "Cycling in the morning: đạp xe vào buổi sáng (V-ing làm chủ ngữ)",
            "a healthy habit that helps me: một thói quen lành mạnh giúp mình",
            "both (my) physical and mental health: cả sức khỏe thể chất lẫn tinh thần"
        ],
        breakdown: "[Mệnh đề chính: Cycling in the morning is a healthy habit] + [Mệnh đề quan hệ: that helps me improve both my physical and mental health]",
        note: "Khung '... is a healthy habit that helps me improve both physical and mental health' áp dụng được cho mọi môn thể thao trong Speaking!"
    },
    {
        id: "ms-11",
        category: "things_which_that",
        categoryLabel: "Speaking • Technology",
        focus: "a new laptop that has / with ...",
        isTrap: false,
        vn: "Mình vừa mua một chiếc máy tính xách tay mới có thời lượng pin rất ấn tượng và màn hình sắc nét.",
        en: "I have just bought a new laptop that has an impressive battery life and a sharp screen.",
        accepted: [
            "I have just bought a new laptop which has an impressive battery life and a sharp screen.",
            "I have just bought a new laptop with an impressive battery life and a sharp screen.",
            "I just bought a new laptop that has an impressive battery life and a sharp screen."
        ],
        frame: "I have just bought + a new laptop + that has / with + an impressive battery life and a sharp screen",
        hints: [
            "have just bought: vừa mới mua",
            "that has / with: có",
            "an impressive battery life: thời lượng pin ấn tượng",
            "a sharp screen: màn hình sắc nét"
        ],
        breakdown: "[Mệnh đề chính: I have just bought a new laptop] + [Mệnh đề mở rộng: that has / with an impressive battery life and a sharp screen]",
        note: "Khi miêu tả đồ công nghệ, cả 2 cách 'a laptop that has...' và 'a laptop with...' đều rất tự nhiên."
    },
    {
        id: "ms-12",
        category: "things_which_that",
        categoryLabel: "Speaking • Favorite Item",
        focus: "Mệnh đề quan hệ làm tân ngữ: (that/which) + S + V",
        isTrap: false,
        vn: "Chiếc áo khoác mà mẹ tặng mình vào dịp sinh nhật năm ngoái vẫn là món đồ yêu thích nhất của mình.",
        en: "The jacket that my mom gave me on my birthday last year is still my favorite item.",
        accepted: [
            "The jacket which my mom gave me on my birthday last year is still my favorite item.",
            "The jacket my mom gave me on my birthday last year is still my favorite item.",
            "The coat that my mom gave me on my birthday last year is still my favorite item."
        ],
        frame: "The jacket + (that / which) my mom gave me on my birthday last year + is still my favorite item",
        hints: [
            "The jacket (that / which) my mom gave me: chiếc áo khoác mà mẹ đã tặng mình",
            "on my birthday last year: vào dịp sinh nhật năm ngoái",
            "is still my favorite item: vẫn là món đồ yêu thích nhất của mình"
        ],
        breakdown: "[Danh từ chính: The jacket] + [Mệnh đề quan hệ xen giữa: (that) my mom gave me on my birthday last year] + [Động từ chính: is still my favorite item]",
        note: "Khi 'that / which' đóng vai trò làm Tân ngữ (theo sau nó là Chủ ngữ + Động từ 'my mom gave'), trong giao tiếp bạn có thể giữ hoặc lược bỏ 'that' đều đúng!"
    },

    // --- NHÓM 3: MỞ RỘNG NƠI CHỐN, THỜI GIAN & LÝ DO VỚI WHERE, WHEN, WHY (6 CÂU) ---
    {
        id: "ms-13",
        category: "place_time_reason",
        categoryLabel: "Speaking • Study Place",
        focus: "Bẫy lặp từ: Dùng where thì bỏ there",
        isTrap: true,
        vn: "Gần trường mình có một quán cà phê nhỏ nơi sinh viên thường đến để học nhóm và đọc sách.",
        en: "Near my school, there is a small coffee shop where students usually come to study in groups and read books.",
        accepted: [
            "Near my school, there is a small cafe where students usually come to study in groups and read books.",
            "Near my school, there is a small coffee shop where students often come to study in groups and read books.",
            "Near my school, there is a small coffee shop where students usually go to study in groups and read books."
        ],
        frame: "Near my school, there is a small coffee shop + where + students usually come to study in groups and read books",
        hints: [
            "there is a small coffee shop: có một quán cà phê nhỏ",
            "where: nơi mà (KHÔNG viết thêm 'there' ở cuối câu!)",
            "study in groups: học nhóm"
        ],
        breakdown: "[Mệnh đề chính: Near my school, there is a small coffee shop] + [Mệnh đề where: where students usually come to study in groups and read books]",
        note: "Cẩn thận: Từ 'where' đã mang nghĩa 'ở nơi đó' rồi nên tuyệt đối không viết thừa chữ 'there' ở cuối câu."
    },
    {
        id: "ms-14",
        category: "place_time_reason",
        categoryLabel: "Speaking • Ideal City",
        focus: "a city where there are ... (hoặc that has ...)",
        isTrap: true,
        vn: "Mình muốn chuyển đến một thành phố nơi có nhiều không gian xanh và giao thông công cộng thuận tiện.",
        en: "I want to move to a city where there are many green spaces and convenient public transport.",
        accepted: [
            "I want to move to a city that has many green spaces and convenient public transport.",
            "I want to move to a city which has many green spaces and convenient public transport.",
            "I want to move to live in a city where there are many green spaces and convenient public transport."
        ],
        frame: "I want to move to + a city where there are (hoặc that has) + many green spaces and convenient public transport",
        hints: [
            "move to a city: chuyển đến một thành phố",
            "where there are / that has: nơi có (KHÔNG viết 'where has'!)",
            "many green spaces: nhiều không gian xanh",
            "convenient public transport: giao thông công cộng thuận tiện"
        ],
        breakdown: "[Mệnh đề chính: I want to move to a city] + [Mệnh đề nơi chốn: where there are many green spaces and convenient public transport]",
        note: "Để dịch 'một thành phố nơi có...', bạn dùng 'a city where there are...' (có chủ ngữ giả 'there') hoặc 'a city that has...', tuyệt đối KHÔNG viết 'a city where has...'!"
    },
    {
        id: "ms-15",
        category: "place_time_reason",
        categoryLabel: "Speaking • Favorite Destination",
        focus: "the ideal place where + S + V",
        isTrap: false,
        vn: "Đà Lạt là địa điểm lý tưởng nơi mình luôn tìm đến mỗi khi muốn tạm rời xa sự ồn ào của thành phố.",
        en: "Da Lat is the ideal place where I always go whenever I want to get away from the noise of the city.",
        accepted: [
            "Da Lat is an ideal place where I always go whenever I want to get away from the noise of the city.",
            "Da Lat is the ideal place where I always go when I want to get away from the noise of the city.",
            "Da Lat is the ideal place where I always go whenever I want to escape from the noise of the city."
        ],
        frame: "Da Lat is the ideal place + where I always go + whenever I want to get away from + the noise of the city",
        hints: [
            "the ideal place where I always go: địa điểm lý tưởng nơi mình luôn tìm đến",
            "whenever I want to: mỗi khi mình muốn",
            "get away / escape from: tạm rời xa, thoát khỏi",
            "the noise of the city: sự ồn ào của thành phố"
        ],
        breakdown: "[Mệnh đề chính: Da Lat is the ideal place] + [Mệnh đề where: where I always go] + [Mệnh đề thời gian: whenever I want to get away from the noise of the city]",
        note: "Cụm 'get away from the noise of the city' (tạm rời xa sự ồn ào của phố thị) cực kỳ tự nhiên khi nói về chủ đề Holidays & Travel."
    },
    {
        id: "ms-16",
        category: "place_time_reason",
        categoryLabel: "Speaking • Daily Routine",
        focus: "the time of day when + S + V",
        isTrap: false,
        vn: "Buổi sáng sớm là khoảng thời gian trong ngày khi mình cảm thấy tỉnh táo và làm việc năng suất nhất.",
        en: "Early morning is the time of day when I feel most alert and productive.",
        accepted: [
            "Early morning is the time of the day when I feel most alert and productive.",
            "Early morning is the time of day when I feel most awake and productive."
        ],
        frame: "Early morning is + the time of day + when + I feel most alert and productive",
        hints: [
            "Early morning: buổi sáng sớm",
            "the time of day when: khoảng thời gian trong ngày khi mà...",
            "feel most alert and productive: cảm thấy tỉnh táo và năng suất nhất"
        ],
        breakdown: "[Mệnh đề chính: Early morning is the time of day] + [Mệnh đề when: when I feel most alert and productive]",
        note: "Đây là câu trả lời mẫu điểm 8.0+ cho câu hỏi 'What is your favorite time of the day?' trong IELTS / VSTEP Speaking Part 1."
    },
    {
        id: "ms-17",
        category: "place_time_reason",
        categoryLabel: "Speaking • Memorable Day",
        focus: "the day when + S + V2/ed",
        isTrap: false,
        vn: "Mình sẽ không bao giờ quên ngày khi mình nhận được giấy báo trúng tuyển từ ngôi trường đại học mơ ước.",
        en: "I will never forget the day when I received the admission letter from my dream university.",
        accepted: [
            "I will never forget the day when I got the admission letter from my dream university.",
            "I will never forget the day when I received the acceptance letter from my dream university.",
            "I will never forget the day that I received the admission letter from my dream university."
        ],
        frame: "I will never forget + the day when + I received the admission letter + from my dream university",
        hints: [
            "will never forget the day when: sẽ không bao giờ quên ngày khi...",
            "the admission / acceptance letter: giấy báo trúng tuyển",
            "my dream university: ngôi trường đại học mơ ước của mình"
        ],
        breakdown: "[Mệnh đề chính: I will never forget the day] + [Mệnh đề when: when I received the admission letter from my dream university]",
        note: "Khung 'I will never forget the day when I...' cực kỳ hữu dụng để kết bài hoặc mở bài cho mọi đề bài kể lại kỷ niệm đáng nhớ."
    },
    {
        id: "ms-18",
        category: "place_time_reason",
        categoryLabel: "Speaking • Home Cooking",
        focus: "The biggest reason why + S + V + is that ...",
        isTrap: false,
        vn: "Lý do lớn nhất tại sao mình thích tự nấu ăn ở nhà là mình có thể kiểm soát được chất lượng nguyên liệu.",
        en: "The biggest reason why I like cooking at home is that I can control the quality of ingredients.",
        accepted: [
            "The biggest reason why I love cooking at home is that I can control the quality of ingredients.",
            "The biggest reason why I enjoy cooking at home is that I can control the quality of ingredients.",
            "The biggest reason why I like cooking at home is that I can control the quality of the ingredients."
        ],
        frame: "The biggest reason why + I like cooking at home + is that + I can control the quality of ingredients",
        hints: [
            "The biggest reason why: lý do lớn nhất tại sao...",
            "is that + S + V: là (rằng)...",
            "control the quality of ingredients: kiểm soát chất lượng nguyên liệu"
        ],
        breakdown: "[Chủ ngữ có mệnh đề why: The biggest reason why I like cooking at home] + [Động từ tobe: is] + [Mệnh đề bổ ngữ: that I can control the quality of ingredients]",
        note: "Cấu trúc 'The biggest/main reason why S1 + V1 is that S2 + V2' giúp câu giải thích của bạn vừa tự nhiên vừa đạt điểm ngữ pháp tối đa."
    },

    // --- NHÓM 4: MỞ RỘNG CHO CẢ MỆNH ĐỀ PHÍA TRƯỚC BẰNG ", WHICH" (6 CÂU) ---
    {
        id: "ms-19",
        category: "whole_clause_which",
        categoryLabel: "Speaking • Accommodation",
        focus: "Bẫy ', which' + Động từ số ít (helps)",
        isTrap: true,
        vn: "Hiện tại mình đang ở ghép căn hộ với một người bạn đại học, điều này giúp bọn mình tiết kiệm được rất nhiều tiền thuê nhà.",
        en: "I am currently sharing an apartment with a university friend, which helps us save a lot of money on rent.",
        accepted: [
            "I am currently sharing an apartment with a university friend, which helps us save a lot on rent.",
            "I am currently sharing a flat with a university friend, which helps us save a lot of money on rent.",
            "Currently, I am sharing an apartment with a university friend, which helps us save a lot of money on rent."
        ],
        frame: "I am currently sharing an apartment with a university friend, which + helps us save + a lot of money on rent",
        hints: [
            "share an apartment / a flat with: ở ghép căn hộ với",
            ", which helps us: điều này giúp bọn mình (CÓ dấu phẩy, chia 'helps' số ít!)",
            "save a lot of money on rent: tiết kiệm rất nhiều tiền thuê nhà"
        ],
        breakdown: "[Mệnh đề chính: I am currently sharing an apartment with a university friend] + [, which (thay cho cả mệnh đề trước) + helps us save a lot of money on rent]",
        note: "Nhớ quy tắc vàng: Trước 'which' phải có dấu phẩy (,), không được thay bằng 'that', và động từ 'helps' luôn chia số ít!"
    },
    {
        id: "ms-20",
        category: "whole_clause_which",
        categoryLabel: "Speaking • Daily Habits",
        focus: "Mở rộng cả câu bằng ', which helps me ...'",
        isTrap: false,
        vn: "Mình luôn cố gắng ngủ đủ giấc mỗi đêm, điều này giúp mình giữ được sự tỉnh táo và tập trung vào ngày hôm sau.",
        en: "I always try to get enough sleep every night, which helps me stay alert and focused the next day.",
        accepted: [
            "I always try to get enough sleep every night, which helps me stay awake and focused the next day.",
            "I always try to sleep enough every night, which helps me stay alert and focused the next day."
        ],
        frame: "I always try to get enough sleep every night, which + helps me stay alert and focused + the next day",
        hints: [
            "get enough sleep: ngủ đủ giấc",
            ", which helps me: điều này giúp mình",
            "stay alert / awake and focused: giữ được sự tỉnh táo và tập trung",
            "the next day: vào ngày hôm sau"
        ],
        breakdown: "[Mệnh đề chính: I always try to get enough sleep every night] + [, which helps me stay alert and focused the next day]",
        note: "Khi nói về bất kỳ thói quen tốt nào trong Speaking, bạn chỉ cần bồi thêm ', which helps me...' ở cuối là có ngay câu phức tự nhiên."
    },
    {
        id: "ms-21",
        category: "whole_clause_which",
        categoryLabel: "Speaking • Workplace",
        focus: "Mở rộng cả câu bằng ', which makes ...'",
        isTrap: true,
        vn: "Công ty mới cho phép nhân viên làm việc linh hoạt tại nhà hai ngày một tuần, điều này làm mọi người rất hài lòng.",
        en: "The new company allows employees to work flexibly from home two days a week, which makes everyone very happy.",
        accepted: [
            "The new company allows employees to work flexibly from home two days a week, which makes everyone very satisfied.",
            "The new company allows staff to work flexibly from home two days a week, which makes everyone very happy."
        ],
        frame: "The new company allows employees to work flexibly from home two days a week, which + makes everyone + very happy / satisfied",
        hints: [
            "allow employees to + Vo: cho phép nhân viên làm gì",
            "work flexibly from home: làm việc linh hoạt tại nhà",
            ", which makes everyone very happy / satisfied: điều này làm mọi người rất hài lòng"
        ],
        breakdown: "[Mệnh đề chính: The new company allows employees to work flexibly from home two days a week] + [, which makes everyone very happy]",
        note: "Đừng bị đánh lừa bởi danh từ 'employees' hay 'two days' ở phía trước — vì 'which' thay cho cả việc công ty cho phép làm tại nhà nên động từ vẫn là 'makes' (số ít)!"
    },
    {
        id: "ms-22",
        category: "whole_clause_which",
        categoryLabel: "Speaking Part 3 • Technology & Health",
        focus: "', which negatively affects ...' (Hệ quả xấu)",
        isTrap: true,
        vn: "Ngày càng nhiều người trẻ có thói quen thức quá khuya để lướt điện thoại, điều này ảnh hưởng xấu đến giấc ngủ của họ.",
        en: "More and more young people have a habit of staying up too late to scroll through their phones, which negatively affects their sleep.",
        accepted: [
            "More and more young people have the habit of staying up too late to scroll through their phones, which negatively affects their sleep.",
            "More and more young people have a habit of staying up too late to browse their phones, which negatively affects their sleep.",
            "More and more young people have a habit of staying up too late to use their phones, which negatively affects their sleep."
        ],
        frame: "More and more young people have a habit of staying up too late to scroll through their phones, which + negatively affects + their sleep",
        hints: [
            "more and more young people: ngày càng nhiều người trẻ",
            "have a habit of + V-ing: có thói quen làm gì",
            "stay up too late to scroll through their phones: thức quá khuya để lướt điện thoại",
            ", which negatively affects their sleep: điều này ảnh hưởng xấu đến giấc ngủ của họ"
        ],
        breakdown: "[Mệnh đề chính: More and more young people have a habit of staying up too late to scroll through their phones] + [, which negatively affects their sleep]",
        note: "Cụm ', which negatively affects...' (điều này ảnh hưởng xấu đến...) cực kỳ hữu ích khi nêu tác hại trong cả Speaking Part 3 lẫn Writing Task 2."
    },
    {
        id: "ms-23",
        category: "whole_clause_which",
        categoryLabel: "Speaking • Travel Experience",
        focus: "', which made ...' (Chuyện kể trong quá khứ)",
        isTrap: false,
        vn: "Mùa hè năm ngoái chuyến bay của bọn mình bị hoãn gần bốn tiếng đồng hồ, điều này khiến cả nhóm khá mệt mỏi.",
        en: "Last summer, our flight was delayed for nearly four hours, which made the whole group quite tired.",
        accepted: [
            "Last summer, our flight was delayed for almost four hours, which made the whole group quite tired.",
            "Last summer, our flight was delayed for nearly four hours, which made the whole group pretty tired."
        ],
        frame: "Last summer, our flight was delayed for nearly four hours, which + made the whole group + quite tired",
        hints: [
            "was delayed for nearly four hours: đã bị hoãn gần bốn tiếng",
            ", which made (quá khứ của make): điều này đã khiến",
            "the whole group quite tired: cả nhóm khá mệt mỏi"
        ],
        breakdown: "[Mệnh đề chính (Quá khứ bị động): Last summer, our flight was delayed for nearly four hours] + [, which made the whole group quite tired]",
        note: "Vì sự việc diễn ra vào 'Last summer' (mùa hè năm ngoái), động từ sau ', which' cũng lùi về Quá khứ đơn là 'made'."
    },
    {
        id: "ms-24",
        category: "whole_clause_which",
        categoryLabel: "Speaking • Learning English",
        focus: "Mở rộng kết quả nỗ lực bằng ', which makes ...'",
        isTrap: false,
        vn: "Anh trai mình đã kiên trì luyện nói tiếng Anh mỗi ngày suốt một năm qua, điều này giúp anh ấy tự tin hơn hẳn trong các buổi phỏng vấn.",
        en: "My older brother has persistently practiced speaking English every day for the past year, which makes him much more confident in interviews.",
        accepted: [
            "My older brother has persistently practiced speaking English every day for the past year, which helps him feel much more confident in interviews.",
            "My older brother has persistently practiced speaking English every day for the past year, which has made him much more confident in interviews.",
            "My brother has persistently practiced speaking English every day for the past year, which makes him much more confident in interviews."
        ],
        frame: "My older brother has persistently practiced speaking English every day for the past year, which + makes him much more confident + in interviews",
        hints: [
            "has persistently practiced speaking English: đã kiên trì luyện nói tiếng Anh",
            "for the past year: suốt một năm qua",
            ", which makes him much more confident: điều này giúp anh ấy tự tin hơn hẳn",
            "in interviews: trong các buổi phỏng vấn"
        ],
        breakdown: "[Mệnh đề chính: My older brother has persistently practiced speaking English every day for the past year] + [, which makes him much more confident in interviews]",
        note: "Sau 'make + Tân ngữ (him)', ta dùng thẳng Tính từ ('much more confident') để diễn tả trạng thái 'giúp/khiến ai trở nên tự tin hơn'."
    }
];

// ==========================================
// CÁC COMPONENT GIAO DIỆN BÀI HỌC MỆNH ĐỀ QUAN HỆ
// ==========================================

// --- PHẦN 1: TỔNG HỢP NGẮN GỌN 2 CÁCH MỞ RỘNG & 4 LƯU Ý SỐNG CÒN ---
const MdqhCoreRuleSection = () => (
    <section id="mdqh-core-rule" className="scroll-mt-20 md:scroll-mt-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-6">
            {/* Tiêu đề phần 1 */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-teal-600">
                        Phần 1 • Bản chất &amp; Quy tắc cốt lõi
                    </div>
                    <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-950">
                        2 Cách Mở Rộng Nghĩa Bằng Mệnh Đề Quan Hệ &amp; 4 Lưu Ý Quan Trọng
                    </h2>
                </div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">
                    who • which • that • where • when • why • , which
                </div>
            </div>

            {/* 2 Chức năng cốt lõi: Mở rộng Danh từ đứng trước vs Mở rộng Cả mệnh đề đứng trước */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Cách 1: Mở rộng nghĩa cho DANH TỪ đứng trước */}
                <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between space-y-3.5">
                    <div>
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-teal-100 text-teal-800">
                                Chức năng 1 • Mở rộng cho Danh từ đứng trước
                            </span>
                            <span className="text-xs font-bold text-slate-700 bg-white border border-slate-200 px-2.5 py-0.5 rounded-lg">
                                Đứng ngay sau Danh từ
                            </span>
                        </div>
                        <h3 className="mt-2.5 font-extrabold text-slate-900 text-sm sm:text-base">
                            Danh từ + who / which / that / where / when / why ...
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            Đặt mệnh đề quan hệ (hoặc cụm giới từ <code className="font-bold text-teal-700">with + Cụm DT</code>) ngay sau một danh từ để làm rõ <em>&ldquo;Người nào? Vật nào? Nơi nào? Khi nào? Lý do nào?&rdquo;</em>.
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                            <span className="rounded-xl bg-white border border-teal-200 px-3 py-1.5 font-extrabold text-slate-900 shadow-sm">
                                Danh từ (N)
                            </span>
                            <span className="rounded-xl bg-teal-600 text-white px-3 py-1.5 font-extrabold shadow-sm">
                                + who / which / that + V (hoặc where / when / why + S + V)
                            </span>
                        </div>
                    </div>
                    <div className="rounded-xl bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 space-y-1">
                        <div>
                            <span className="font-bold text-slate-500">Cụm từ: </span>
                            <strong className="text-teal-700 font-extrabold">people who like pets</strong> • <strong className="text-teal-700 font-extrabold">a university with / that has a high ranking</strong>
                        </div>
                        <div>
                            <span className="font-bold text-slate-500">Vào câu: </span>
                            <strong className="text-teal-700 font-extrabold">People who like pets</strong> are usually very patient and caring.
                        </div>
                    </div>
                </div>

                {/* Cách 2: Mở rộng nghĩa cho CẢ MỆNH ĐỀ phía trước */}
                <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between space-y-3.5">
                    <div>
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-cyan-100 text-cyan-900">
                                Chức năng 2 • Mở rộng cho Cả mệnh đề trước
                            </span>
                            <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-lg">
                                Bắt buộc có dấu phẩy + which
                            </span>
                        </div>
                        <h3 className="mt-2.5 font-extrabold text-slate-900 text-sm sm:text-base">
                            Mệnh đề chính (S + V) , + which + Động từ số ít ...
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            Khi muốn nhận xét hoặc nêu kết quả của <strong>toàn bộ sự việc ở mệnh đề trước</strong> (dịch là <em>&ldquo;..., điều này giúp / khiến...&rdquo;</em>), ta đặt <strong>dấu phẩy + which + Động từ số ít</strong>.
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                            <span className="rounded-xl bg-white border border-cyan-200 px-3 py-1.5 font-extrabold text-slate-900 shadow-sm">
                                S + V (Cả sự việc)
                            </span>
                            <span className="rounded-xl bg-cyan-700 text-white px-3 py-1.5 font-extrabold shadow-sm">
                                , which + helps / makes / affects ...
                            </span>
                        </div>
                    </div>
                    <div className="rounded-xl bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 space-y-1">
                        <div>
                            <span className="font-bold text-slate-500">Ví dụ: </span>
                            I always try to get enough sleep every night<strong className="text-cyan-700 font-extrabold">, which helps me</strong> stay alert the next day.
                        </div>
                        <div className="text-xs text-slate-500 italic">
                            🇻🇳 Mình luôn cố gắng ngủ đủ giấc mỗi đêm, <strong>điều này giúp mình</strong> tỉnh táo vào ngày hôm sau.
                        </div>
                    </div>
                </div>
            </div>

            {/* 4 Lưu ý sống còn */}
            <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-rose-600 mb-3 flex items-center gap-1.5">
                    <AlertTriangle size={15} />
                    <span>4 Lưu ý sống còn khi viết cụm danh từ mở rộng &amp; câu mệnh đề quan hệ</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {MDQH_CRITICAL_NOTES.map((item) => (
                        <div
                            key={item.num}
                            className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between space-y-3.5 shadow-sm"
                        >
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold uppercase">
                                        {item.num}
                                    </span>
                                    <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>

                            <div className="space-y-2 pt-1">
                                <div className="rounded-xl bg-rose-50/70 border border-rose-200 px-3 py-2 text-xs sm:text-[13px] flex items-start gap-2">
                                    <XCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                                    <span className="text-rose-900 line-through decoration-rose-500/80 font-medium">
                                        {item.wrong}
                                    </span>
                                </div>
                                <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 px-3 py-2 text-xs sm:text-[13px] flex items-start gap-2">
                                    <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                                    <span className="text-emerald-950 font-bold">
                                        {item.right}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

// --- PHẦN 2: 6 TỪ QUAN HỆ CỐT LÕI (WHO, WHICH, THAT, WHERE, WHEN, WHY) & ", WHICH" ---
const MdqhPatternsSection = () => (
    <section id="mdqh-patterns" className="scroll-mt-20 md:scroll-mt-8">
        <div className="rounded-2xl bg-slate-900 text-white p-5 sm:p-7 shadow-md border border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                    <div className="text-xs font-black uppercase tracking-wider text-teal-400">
                        Phần 2 • Từ cụm từ mở rộng đến câu hoàn chỉnh
                    </div>
                    <h2 className="mt-1 text-xl sm:text-2xl font-extrabold">
                        6 Cấu Trúc Mệnh Đề Quan Hệ Cốt Lõi Trong Giao Tiếp &amp; Speaking
                    </h2>
                </div>
                <div className="rounded-xl bg-teal-400/15 border border-teal-400/30 px-3.5 py-2 text-xs sm:text-sm text-teal-200 font-medium">
                    <strong>Bí quyết:</strong> Thành thạo tạo <strong>Cụm danh từ mở rộng</strong> trước, việc ghép vào <strong>Cả câu</strong> sẽ trở nên cực kỳ nhẹ nhàng!
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                {MDQH_CORE_PATTERNS.map((pat) => (
                    <div
                        key={pat.id}
                        className="rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className={`inline-block rounded-lg border px-3 py-0.5 text-xs font-extrabold ${pat.badgeClass}`}>
                                    {pat.badge}
                                </span>
                            </div>

                            {/* Thanh công thức */}
                            <div className="mt-3.5 flex flex-wrap items-center gap-1.5 font-mono text-xs sm:text-[13px]">
                                {pat.formula.map((token, i) => (
                                    <span
                                        key={i}
                                        className="rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1 font-bold text-slate-200"
                                    >
                                        {token}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                {pat.usage}
                            </p>
                        </div>

                        <div className="mt-3.5 pt-3 border-t border-white/10 text-xs sm:text-sm space-y-1.5">
                            <div
                                className="text-slate-200 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: `<span class="text-slate-400 font-bold">Cụm từ: </span>${pat.phraseEx}` }}
                            />
                            <div
                                className="text-slate-100 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: `<span class="text-slate-400 font-bold">Vào câu: </span>${pat.sentenceEx}` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// --- CARD DÙNG CHUNG CHO CẢ BÀI TẬP DỊCH CỤM TỪ (BƯỚC 1) & DỊCH CÂU (BƯỚC 2) ---
const MdqhPracticeCard = ({ item, index, resetTick, onSolvedChange, isPhrase = false }) => {
    const [answer, setAnswer] = useState("");
    const [status, setStatus] = useState("idle");
    const [errorType, setErrorType] = useState("none");
    const [showHint, setShowHint] = useState(false);
    const textareaRef = useRef(null);

    useEffect(() => {
        setAnswer("");
        setStatus("idle");
        setErrorType("none");
        setShowHint(false);
    }, [resetTick]);

    const isCorrect = status === "correct";
    const isWrong = status === "wrong";

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 4 + "px";
        }
    }, [answer, isCorrect]);

    const handleCheck = () => {
        if (!answer.trim()) {
            setStatus("empty");
            setErrorType("none");
            return;
        }
        if (mdqhIsMatch(answer, item)) {
            setStatus("correct");
            setErrorType("none");
            onSolvedChange(item.id, true);
        } else {
            setStatus("wrong");
            setErrorType(mdqhDetectErrorType(answer));
            onSolvedChange(item.id, false);
        }
    };

    const handleReset = () => {
        setAnswer("");
        setStatus("idle");
        setErrorType("none");
        onSolvedChange(item.id, false);
    };

    const categoryBadgeMap = {
        people: "bg-sky-50 text-sky-800 border-sky-200",
        things: "bg-emerald-50 text-emerald-800 border-emerald-200",
        place_time_reason: "bg-amber-50 text-amber-800 border-amber-200",
        people_who: "bg-sky-50 text-sky-800 border-sky-200",
        things_which_that: "bg-emerald-50 text-emerald-800 border-emerald-200",
        whole_clause_which: "bg-cyan-50 text-cyan-900 border-cyan-200"
    };
    const badgeStyle = categoryBadgeMap[item.category] || categoryBadgeMap.people;

    return (
        <article
            className={`rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between ${
                isCorrect
                    ? "border-emerald-300 bg-emerald-50/50 shadow-sm"
                    : isWrong
                    ? "border-rose-300 bg-rose-50/30"
                    : "border-slate-200 bg-white hover:border-slate-300 shadow-sm"
            }`}
        >
            <div className="space-y-3.5">
                {/* Nhãn chủ đề & Trọng tâm ngữ pháp */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${badgeStyle}`}>
                            {item.categoryLabel}
                        </span>
                        <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold border ${
                                item.isTrap
                                    ? "bg-amber-50 text-amber-800 border-amber-300"
                                    : "bg-slate-100 text-slate-600 border-slate-200"
                            }`}
                        >
                            {item.focus}
                        </span>
                    </div>
                </div>

                {/* Cụm từ / Câu tiếng Việt */}
                <div className="flex items-start gap-3">
                    <div
                        className={`shrink-0 h-7 w-7 rounded-lg flex items-center justify-center text-xs font-black mt-0.5 ${
                            isCorrect ? "bg-emerald-600 text-white" : "bg-slate-900 text-white"
                        }`}
                    >
                        {isCorrect ? <CheckCircle2 size={15} /> : String(index + 1).padStart(2, "0")}
                    </div>
                    <p className="text-[15px] sm:text-base font-bold text-slate-900 leading-relaxed flex-1">
                        {item.vn}
                    </p>
                </div>

                {/* Ô nhập bản dịch */}
                <div className="space-y-2.5">
                    <textarea
                        ref={textareaRef}
                        value={isCorrect ? item.en : answer}
                        onChange={(e) => {
                            setAnswer(e.target.value);
                            if (status === "wrong" || status === "empty") {
                                setStatus("idle");
                                setErrorType("none");
                            }
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                if (!isCorrect) handleCheck();
                            }
                        }}
                        disabled={isCorrect}
                        rows={isPhrase ? 1 : 2}
                        placeholder={isPhrase ? "Nhập cụm danh từ mở rộng bằng tiếng Anh..." : "Nhập câu hoàn chỉnh bằng tiếng Anh..."}
                        className={`w-full rounded-xl border-2 px-3.5 py-2.5 text-sm sm:text-base leading-relaxed outline-none transition-all resize-none overflow-hidden ${
                            isCorrect
                                ? "border-emerald-400 bg-white text-emerald-900 font-bold"
                                : isWrong
                                ? "border-rose-300 bg-white text-rose-900 animate-shake"
                                : "border-slate-200 bg-slate-50/70 text-slate-800 focus:border-teal-600 focus:bg-white"
                        }`}
                    />

                    {status === "empty" && (
                        <div className="text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                            Hãy nhập câu trả lời của bạn trước khi kiểm tra nhé.
                        </div>
                    )}

                    {/* Cảnh báo lỗi 1: Dùng ', that' sau dấu phẩy */}
                    {isWrong && errorType === "comma_that_error" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Không dùng &apos;, that&apos; sau dấu phẩy!</strong> Khi mở rộng cho cả mệnh đề phía trước (dịch là <em>&ldquo;..., điều này...&rdquo;</em>), bạn bắt buộc phải dùng <strong>, which</strong> nhé!
                            </div>
                        </div>
                    )}

                    {/* Cảnh báo lỗi 2: Dùng 'where + Động từ' không có chủ ngữ */}
                    {isWrong && errorType === "where_plus_verb_error" && (
                        <div className="text-xs sm:text-sm font-medium text-amber-900 bg-amber-50 border-2 border-amber-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Cẩn thận bẫy &apos;where + Động từ&apos;!</strong> Sau <strong>where</strong> bắt buộc phải là <strong>Chủ ngữ + Động từ (S + V)</strong> (hoặc <em>where there is/are</em>). Nếu theo sau là Động từ (<em>has / offers</em>), hãy dùng <strong>that / which</strong> nhé!
                            </div>
                        </div>
                    )}

                    {/* Cảnh báo lỗi 3: Lặp lại 'there' ở cuối mệnh đề where */}
                    {isWrong && errorType === "redundant_there_or_it" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Phát hiện lỗi lặp từ &apos;there&apos;!</strong> Bản thân từ <strong>where</strong> đã thay thế cho nơi chốn rồi, nên không viết thêm <strong>there</strong> ở cuối câu nữa nhé!
                            </div>
                        </div>
                    )}

                    {/* Cảnh báo lỗi 4: Quên chia động từ số ít sau ', which' */}
                    {isWrong && errorType === "which_plural_verb_error" && (
                        <div className="text-xs sm:text-sm font-medium text-amber-900 bg-amber-50 border-2 border-amber-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Cẩn thận chia động từ sau &apos;, which&apos;!</strong> Khi <strong>, which</strong> bổ nghĩa cho toàn bộ mệnh đề đứng trước (<em>&ldquo;điều này...&rdquo;</em>), động từ theo sau luôn chia ở <strong>ngôi thứ 3 số ít</strong> (thêm <strong>-s/es</strong>: <em>helps, makes, affects</em>) nhé!
                            </div>
                        </div>
                    )}

                    {/* Cảnh báo lỗi 5: Dùng nhầm who cho vật hoặc which cho người */}
                    {isWrong && errorType === "wrong_relative_pronoun" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Nhầm đại từ quan hệ Người / Vật!</strong> Hãy dùng <strong>who / that</strong> cho Người (<em>people, friend, candidates...</em>) và dùng <strong>which / that</strong> cho Sự vật (<em>university, job, app, laptop...</em>) nhé!
                            </div>
                        </div>
                    )}

                    {isWrong && errorType === "general" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-700 bg-white border border-rose-200 rounded-xl px-3.5 py-2.5">
                            Chưa khớp với đáp án chuẩn. Hãy bấm <strong>Gợi ý từ vựng</strong> để kiểm tra lại từ quan hệ, cách chia động từ và từ vựng nhé!
                        </div>
                    )}

                    {/* Khung Gợi ý từ vựng & Khung cấu trúc */}
                    {showHint && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 animate-pop space-y-2">
                            <div className="text-xs font-bold text-amber-900 flex flex-wrap items-center gap-1.5">
                                <span className="uppercase tracking-wider bg-amber-200/70 px-2 py-0.5 rounded text-[10px]">
                                    {isPhrase ? "Khung cụm từ" : "Khung câu"}
                                </span>
                                <span className="font-mono text-amber-950">{item.frame}</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {item.hints.map((h) => (
                                    <span
                                        key={h}
                                        className="rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-xs sm:text-[13px] font-semibold text-slate-800"
                                    >
                                        {h}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Khi làm ĐÚNG hiện phân tích cấu trúc & lưu ý */}
                    {isCorrect && (
                        <div className="rounded-xl border border-emerald-200 bg-white p-3.5 animate-pop space-y-2">
                            <div className="text-xs font-mono text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 leading-relaxed">
                                {item.breakdown}
                            </div>
                            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                                <strong className="text-slate-800">Lưu ý:</strong> {item.note}
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* Thanh nút thao tác */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100">
                <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-bold transition-colors ${
                        showHint
                            ? "border-amber-300 bg-amber-100 text-amber-900"
                            : "border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:text-amber-800"
                    }`}
                >
                    <HelpCircle size={15} />
                    {showHint ? "Ẩn gợi ý" : "Gợi ý từ vựng"}
                </button>

                <button
                    type="button"
                    onClick={handleCheck}
                    disabled={isCorrect}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors ${
                        isCorrect
                            ? "bg-emerald-600 text-white cursor-default"
                            : "bg-teal-600 text-white hover:bg-teal-700 shadow-sm"
                    }`}
                >
                    <IconCheck size={15} />
                    {isCorrect ? "Đã đúng" : "Kiểm tra"}
                </button>

                {(answer || isCorrect) && (
                    <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-800 hover:border-slate-300 transition-colors"
                    >
                        <Repeat size={14} />
                        Làm lại
                    </button>
                )}
            </div>
        </article>
    );
};

// --- COMPONENT CHÍNH CỦA BÀI HỌC MỆNH ĐỀ QUAN HỆ ---
const LessonMenhDeQuanHe = () => {
    const [phraseFilter, setPhraseFilter] = useState("all");
    const [sentenceFilter, setSentenceFilter] = useState("all");
    const [phraseResetTick, setPhraseResetTick] = useState(0);
    const [sentenceResetTick, setSentenceResetTick] = useState(0);
    const [phraseSolvedMap, setPhraseSolvedMap] = useState({});
    const [sentenceSolvedMap, setSentenceSolvedMap] = useState({});

    const handlePhraseSolvedChange = (id, isSolved) => {
        setPhraseSolvedMap((prev) => ({ ...prev, [id]: isSolved }));
    };

    const handleSentenceSolvedChange = (id, isSolved) => {
        setSentenceSolvedMap((prev) => ({ ...prev, [id]: isSolved }));
    };

    const handleResetAllPhrases = () => {
        setPhraseResetTick((t) => t + 1);
        setPhraseSolvedMap({});
    };

    const handleResetAllSentences = () => {
        setSentenceResetTick((t) => t + 1);
        setSentenceSolvedMap({});
    };

    const phraseSolvedCount = Object.values(phraseSolvedMap).filter(Boolean).length;
    const sentenceSolvedCount = Object.values(sentenceSolvedMap).filter(Boolean).length;

    const filteredPhrases = phraseFilter === "all"
        ? MDQH_PHRASE_ITEMS
        : MDQH_PHRASE_ITEMS.filter((item) => item.category === phraseFilter);

    const filteredSentences = sentenceFilter === "all"
        ? MDQH_SENTENCE_ITEMS
        : MDQH_SENTENCE_ITEMS.filter((item) => item.category === sentenceFilter);

    const scrollToId = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="space-y-10 sm:space-y-12 animate-pop pb-20 w-full">
            {/* HERO BANNER */}
            <section className="rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50 via-white to-sky-50 p-5 sm:p-8 shadow-sm relative overflow-hidden">
                <div className="absolute right-6 top-6 hidden lg:block opacity-10 text-teal-900 pointer-events-none">
                    <Layers size={120} />
                </div>
                <div className="relative z-10 max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-teal-700">
                        Cấu trúc câu • Mở rộng Danh từ đứng trước &amp; Nhận xét Cả Mệnh đề
                    </div>
                    <h1 className="mt-3.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
                        Mệnh Đề Quan Hệ (Relative Clauses)
                    </h1>
                    <p className="mt-3 text-sm sm:text-lg text-slate-600 leading-relaxed">
                        Làm chủ <strong>who, which, that, where, when, why</strong> để mở rộng nghĩa cho <strong>danh từ đứng trước</strong> hoặc dùng <strong>, which</strong> để mở rộng cho <strong>cả một mệnh đề</strong>. Luyện tập theo lộ trình 2 bước thực chiến: <strong>Dịch cụm từ mở rộng</strong> trước → <strong>Dịch cả câu giao tiếp &amp; Speaking</strong> sau.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                        <button
                            type="button"
                            onClick={() => scrollToId("mdqh-core-rule")}
                            className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-teal-300 hover:text-teal-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            1. 2 Cách mở rộng &amp; 4 Lưu ý
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("mdqh-patterns")}
                            className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-teal-300 hover:text-teal-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            2. 6 Cấu trúc cốt lõi
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("mdqh-phrase-practice")}
                            className="px-4 py-2 rounded-xl bg-teal-600 text-white hover:bg-teal-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            3. Bước 1: Dịch 18 Cụm từ →
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("mdqh-sentence-practice")}
                            className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            4. Bước 2: Dịch 24 Câu hoàn chỉnh →
                        </button>
                    </div>
                </div>
            </section>

            {/* PHẦN 1: 2 CÁCH MỞ RỘNG NGHĨA & 4 LƯU Ý SỐNG CÒN */}
            <MdqhCoreRuleSection />

            {/* PHẦN 2: 6 CẤU TRÚC MỆNH ĐỀ QUAN HỆ CỐT LÕI */}
            <MdqhPatternsSection />

            {/* PHẦN 3 (BƯỚC 1): BÀI TẬP DỊCH CỤM DANH TỪ MỞ RỘNG (18 CỤM TỪ) */}
            <section id="mdqh-phrase-practice" className="scroll-mt-20 md:scroll-mt-8 rounded-2xl border border-teal-200/90 bg-teal-50/30 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6 bg-white border-b border-slate-200">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-teal-100 text-teal-800 text-xs font-extrabold uppercase tracking-wider">
                                Bước 1 • Xây nền tảng cụm danh từ mở rộng
                            </div>
                            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-950">
                                Dịch Cụm Danh Từ Mở Bằng Mệnh Đề Quan Hệ
                            </h2>
                            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                                Luyện ghép nhanh các cụm từ cốt lõi như <em>people who like pets, a university with a high ranking, people who live far away...</em> trước khi đưa vào câu hoàn chỉnh.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-extrabold">
                                Hoàn thành: {phraseSolvedCount} / {MDQH_PHRASE_ITEMS.length}
                            </div>
                            <button
                                type="button"
                                onClick={handleResetAllPhrases}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                                <Repeat size={15} />
                                Làm lại tất cả
                            </button>
                        </div>
                    </div>

                    {/* Bộ lọc Bước 1 */}
                    <div className="mt-5 flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
                        {MDQH_PHRASE_FILTER_TABS.map((tab) => {
                            const isActive = phraseFilter === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setPhraseFilter(tab.id)}
                                    className={`shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                                        isActive
                                            ? "bg-teal-700 text-white border-teal-700 shadow-sm"
                                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredPhrases.map((item) => {
                        const globalIndex = MDQH_PHRASE_ITEMS.findIndex((x) => x.id === item.id);
                        return (
                            <MdqhPracticeCard
                                key={item.id}
                                item={item}
                                index={globalIndex}
                                resetTick={phraseResetTick}
                                onSolvedChange={handlePhraseSolvedChange}
                                isPhrase={true}
                            />
                        );
                    })}
                </div>
            </section>

            {/* PHẦN 4 (BƯỚC 2): BÀI TẬP DỊCH CẢ CÂU HOÀN CHỈNH (24 CÂU GIAO TIẾP & SPEAKING) */}
            <section id="mdqh-sentence-practice" className="scroll-mt-20 md:scroll-mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6 bg-white border-b border-slate-200">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-extrabold uppercase tracking-wider">
                                Bước 2 • Ghép vào câu giao tiếp &amp; Speaking hoàn chỉnh
                            </div>
                            <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-950">
                                Dịch Câu Mệnh Đề Quan Hệ Thực Tế Sang Tiếng Anh
                            </h2>
                            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                                24 câu chọn lọc tự nhiên nhất mở rộng cho <strong>Danh từ đứng trước</strong> (<em>who, which, that, where, when, why</em>) và mở rộng cho <strong>Cả mệnh đề phía trước</strong> (<em>, which</em>).
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-extrabold">
                                Hoàn thành: {sentenceSolvedCount} / {MDQH_SENTENCE_ITEMS.length}
                            </div>
                            <button
                                type="button"
                                onClick={handleResetAllSentences}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                                <Repeat size={15} />
                                Làm lại tất cả
                            </button>
                        </div>
                    </div>

                    {/* Bộ lọc Bước 2 */}
                    <div className="mt-5 flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
                        {MDQH_SENTENCE_FILTER_TABS.map((tab) => {
                            const isActive = sentenceFilter === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setSentenceFilter(tab.id)}
                                    className={`shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                                        isActive
                                            ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                                            : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredSentences.map((item) => {
                        const globalIndex = MDQH_SENTENCE_ITEMS.findIndex((x) => x.id === item.id);
                        return (
                            <MdqhPracticeCard
                                key={item.id}
                                item={item}
                                index={globalIndex}
                                resetTick={sentenceResetTick}
                                onSolvedChange={handleSentenceSolvedChange}
                                isPhrase={false}
                            />
                        );
                    })}
                </div>
            </section>
        </div>
    );
};
