// ==========================================
// BÀI HỌC: MỆNH ĐỀ QUAN HỆ (RELATIVE CLAUSES)
// Thiết kế gọn theo phong cách Quản lý lớp học:
// 1. 2 cách mở rộng & 4 lưu ý | 2. 6 cấu trúc thường dùng | 3. 12 cụm từ | 4. 20 câu hoàn chỉnh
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
    // --- PHRASES (12) ---
    "mp-01": [
        [/^those\s+who\b/g, "people who"],
        [/\bpeople\s+that\b/g, "people who"],
        [/\blove\s+pets\b/g, "like pets"]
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
    "mp-17": [
        [/\bprimary\s+reason\b/g, "main reason"],
        [/\bchose\s+this\s+major\b/g, "chose to study this major"]
    ],

    // --- SENTENCES (20) ---
    "ms-01": [
        [/\bpeople\s+that\b/g, "people who"],
        [/\blove\s+pets\b/g, "like pets"],
        [/\boften\b/g, "usually"],
        [/\band\s+care\s+about\s+others\b/g, "and caring towards others"],
        [/\bcaring\s+to\s+others\b/g, "caring towards others"]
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

// Phát hiện 5 lỗi thường gặp khi viết mệnh đề quan hệ
const mdqhDetectErrorType = (rawAnswer) => {
    const text = String(rawAnswer || "").trim();
    if (!text) return "none";

    if (/,\s*that\b/i.test(text)) {
        return "comma_that_error";
    }

    if (/\bwhere\s+(is|are|was|were|has|have|had|offers|offer|provides|provide|helps|help|makes|make|brings|bring)\b/i.test(text) && !/\bwhere\s+there\s+(is|are)\b/i.test(text)) {
        return "where_plus_verb_error";
    }

    if (/\bwhere\b[^.?!]+\bthere\s*[.?!]?$/i.test(text)) {
        return "redundant_there_or_it";
    }

    if (/,\s*which\s+(help|make|affect|allow|lead|cause|bring|give)\b/i.test(text)) {
        return "which_plural_verb_error";
    }

    if (/\b(people|person|friend|friends|students|candidates|applicants|sister|brother|teacher)\s+which\b/i.test(text) || /\b(university|job|app|application|apartment|flat|laptop|movie|movies|documentary|habit|jacket|city|cafe|shop)\s+who\b/i.test(text)) {
        return "wrong_relative_pronoun";
    }

    return "general";
};

// --- 1. 4 LƯU Ý KHI VIẾT MỆNH ĐỀ QUAN HỆ ---
const MDQH_CRITICAL_NOTES = [
    {
        num: "01",
        title: "Chia động từ theo danh từ đứng trước",
        desc: "Danh từ số ít (a friend, an app) → thêm -s/es. Số nhiều (people, activities) → giữ nguyên mẫu.",
        wrong: "I have a close friend who always listen to me.",
        right: "I have a close friend who always listens to me."
    },
    {
        num: "02",
        title: "Phân biệt which / that + V và where + S + V",
        desc: "Sau where là S + V (hoặc there is/are). Nếu đi ngay với động từ (has, offers) thì dùng which / that.",
        wrong: "a university where has a high ranking",
        right: "a university that has a high ranking (hoặc with a high ranking)"
    },
    {
        num: "03",
        title: "Không lặp there / it / them ở cuối mệnh đề",
        desc: "where đã thay cho there, và which/that đã thay cho vật đó rồi nên không nhắc lại cuối câu.",
        wrong: "a quiet cafe where I usually study there",
        right: "a quiet cafe where I usually study"
    },
    {
        num: "04",
        title: "Nhận xét cả mệnh đề trước dùng , which + V (số ít)",
        desc: "Mang nghĩa '..., điều này giúp/khiến...'. Không dùng ', that' sau dấu phẩy.",
        wrong: "I sleep early, that help me stay focused.",
        right: "I sleep early, which helps me stay focused."
    }
];

// --- 2. 6 CẤU TRÚC THƯỜNG DÙNG ---
const MDQH_CORE_PATTERNS = [
    {
        num: "01",
        title: "Người (who / that)",
        formula: "N (người) + who / that + V",
        desc: "Bổ sung hành động hoặc tính cách cho người. Có thể rút 'who has + N' thành 'with + N'.",
        phrase: "people who like pets",
        example: "People who like pets are usually very patient."
    },
    {
        num: "02",
        title: "Vật & tổ chức (which / that / with)",
        formula: "N (vật) + which / that + V · with + N",
        desc: "Nêu đặc điểm hoặc lợi ích của sự vật, công việc, ứng dụng.",
        phrase: "a university with a high ranking",
        example: "He studies hard to get into a university with a high ranking."
    },
    {
        num: "03",
        title: "Nơi chốn (where)",
        formula: "N (nơi chốn) + where + S + V",
        desc: "Mô tả hoạt động diễn ra ở nơi đó. Không lặp từ 'there' ở cuối.",
        phrase: "a quiet coffee shop where I can study",
        example: "Near my school, there is a small coffee shop where students study."
    },
    {
        num: "04",
        title: "Thời gian (when)",
        formula: "N (thời gian) + when + S + V",
        desc: "Nhấn mạnh mốc thời gian hoặc khoảnh khắc đáng nhớ.",
        phrase: "the day when I received my results",
        example: "Early morning is the time of day when I feel most alert."
    },
    {
        num: "05",
        title: "Lý do (why)",
        formula: "the main / one reason why + S + V",
        desc: "Mở đầu câu giải thích rõ ràng và tự nhiên.",
        phrase: "the main reason why I chose this major",
        example: "The biggest reason why I cook at home is that it is healthier."
    },
    {
        num: "06",
        title: "Cả mệnh đề trước (, which)",
        formula: "S + V ..., which + V (số ít)",
        desc: "Bổ sung nhận xét hoặc hệ quả cho toàn bộ sự việc ở vế trước.",
        phrase: ", which helps us save money",
        example: "I share an apartment with a friend, which helps us save on rent."
    }
];

// --- 3. BƯỚC 1: 12 CỤM DANH TỪ MỞ RỘNG ---
const MDQH_PHRASE_ITEMS = [
    // Người (4)
    {
        id: "mp-01",
        categoryLabel: "Người",
        vn: "những người thích thú cưng",
        en: "people who like pets",
        accepted: ["people that like pets", "people who love pets", "those who like pets"],
        hints: ["pet (n): thú cưng"],
        note: "people số nhiều nên động từ like không thêm -s."
    },
    {
        id: "mp-03",
        categoryLabel: "Người",
        vn: "một người bạn luôn lắng nghe và ủng hộ mình",
        en: "a friend who always listens to and supports me",
        accepted: [
            "a friend who always listens and supports me",
            "a friend that always listens to and supports me",
            "a friend that always listens and supports me"
        ],
        hints: ["support (v): ủng hộ"],
        note: "a friend số ít nên cả listens và supports đều thêm -s."
    },
    {
        id: "mp-04",
        categoryLabel: "Người",
        vn: "những sinh viên vừa mới tốt nghiệp đại học",
        en: "students who have just graduated from university",
        accepted: [
            "students who just graduated from university",
            "students that have just graduated from university",
            "students who have just graduated from college"
        ],
        hints: ["graduate from: tốt nghiệp"],
        note: "graduate luôn đi với giới từ from trước tên trường."
    },
    {
        id: "mp-06",
        categoryLabel: "Người",
        vn: "một giáo viên có nhiều kinh nghiệm giảng dạy",
        en: "a teacher who has a lot of teaching experience",
        accepted: [
            "a teacher with a lot of teaching experience",
            "a teacher that has a lot of teaching experience",
            "a teacher who has lots of teaching experience"
        ],
        hints: ["teaching experience: kinh nghiệm giảng dạy"],
        note: "Có thể viết who has a lot of... hoặc rút gọn thành with a lot of...."
    },

    // Vật & tổ chức (4)
    {
        id: "mp-07",
        categoryLabel: "Tổ chức",
        vn: "một trường đại học có thứ hạng cao",
        en: "a university with a high ranking",
        accepted: [
            "a university with high ranking",
            "a university that has a high ranking",
            "a university which has a high ranking",
            "a university that has high ranking"
        ],
        hints: ["high ranking: thứ hạng cao"],
        note: "Dùng a university (phát âm /juː/), và có thể viết with hoặc that has."
    },
    {
        id: "mp-08",
        categoryLabel: "Công việc",
        vn: "một công việc mang lại thu nhập ổn định",
        en: "a job that offers a stable income",
        accepted: [
            "a job which offers a stable income",
            "a job that brings a stable income",
            "a job that provides a stable income",
            "a job with a stable income"
        ],
        hints: ["stable income: thu nhập ổn định"],
        note: "a job số ít nên offers / brings / provides thêm -s."
    },
    {
        id: "mp-09",
        categoryLabel: "Lối sống",
        vn: "những hoạt động giúp mình giảm căng thẳng",
        en: "activities that help me reduce stress",
        accepted: [
            "activities which help me reduce stress",
            "activities that help me relieve stress",
            "activities which help me relieve stress"
        ],
        hints: ["reduce stress: giảm căng thẳng"],
        note: "activities số nhiều nên help giữ nguyên mẫu, sau đó là Vo (reduce)."
    },
    {
        id: "mp-12",
        categoryLabel: "Giải trí",
        vn: "những bộ phim dựa trên các câu chuyện có thật",
        en: "movies that are based on true stories",
        accepted: [
            "movies which are based on true stories",
            "movies based on true stories",
            "films that are based on true stories",
            "films which are based on true stories"
        ],
        hints: ["be based on: dựa trên"],
        note: "Có thể viết đầy đủ movies that are based on... hoặc rút gọn movies based on...."
    },

    // Nơi chốn, thời gian & lý do (4)
    {
        id: "mp-13",
        categoryLabel: "Nơi chốn",
        vn: "một quán cà phê yên tĩnh nơi mình có thể tập trung học bài",
        en: "a quiet coffee shop where I can focus on studying",
        accepted: [
            "a quiet cafe where I can focus on studying",
            "a quiet coffee shop where I can concentrate on studying",
            "a quiet coffee shop where I can study quietly",
            "a quiet cafe where I can concentrate on my studies"
        ],
        hints: ["focus on: tập trung vào"],
        note: "Sau where là mệnh đề S + V đầy đủ, không lặp lại từ there ở cuối."
    },
    {
        id: "mp-14",
        categoryLabel: "Nơi chốn",
        vn: "một thành phố ven biển nơi không khí luôn trong lành và mát mẻ",
        en: "a coastal city where the air is always fresh and cool",
        accepted: ["a coastal town where the air is always fresh and cool"],
        hints: ["coastal (adj): ven biển"],
        note: "the air không đếm được nên đi với động từ is."
    },
    {
        id: "mp-15",
        categoryLabel: "Thời gian",
        vn: "khoảnh khắc khi mình nhận được kết quả kỳ thi đại học",
        en: "the moment when I received my university exam results",
        accepted: [
            "the moment when I got my university exam results",
            "the moment when I received my university entrance exam results"
        ],
        hints: ["moment (n): khoảnh khắc", "exam results: kết quả thi"],
        note: "Khoảnh khắc đã xác định nên dùng mạo từ the (the moment when...)."
    },
    {
        id: "mp-17",
        categoryLabel: "Lý do",
        vn: "lý do chính tại sao mình chọn theo học chuyên ngành này",
        en: "the main reason why I chose to study this major",
        accepted: [
            "the main reason why I chose this major",
            "the primary reason why I chose to study this major"
        ],
        hints: ["major (n): chuyên ngành"],
        note: "Hành động chọn ngành đã xảy ra nên chia quá khứ chose."
    }
];

// --- 4. BƯỚC 2: 20 CÂU HOÀN CHỈNH ---
const MDQH_SENTENCE_ITEMS = [
    // Người — who / that (5)
    {
        id: "ms-01",
        categoryLabel: "Pets",
        vn: "Những người thích thú cưng thường rất kiên nhẫn và biết quan tâm đến người khác.",
        en: "People who like pets are usually very patient and caring towards others.",
        accepted: [
            "People that like pets are usually very patient and caring towards others.",
            "People who love pets are usually very patient and caring towards others.",
            "People who like pets are usually very patient and care about others."
        ],
        hints: ["patient (adj): kiên nhẫn", "caring towards: quan tâm đến"],
        note: "Đặt cụm people who like pets ở đầu câu làm chủ ngữ số nhiều (are)."
    },
    {
        id: "ms-03",
        categoryLabel: "People",
        vn: "Mình thật sự ngưỡng mộ những người có thể giữ bình tĩnh khi đối mặt với áp lực lớn.",
        en: "I really admire people who can stay calm when facing high pressure.",
        accepted: [
            "I really admire people who can keep calm when facing high pressure.",
            "I really admire people who can stay calm under high pressure.",
            "I really admire people who can stay calm when facing a lot of pressure."
        ],
        hints: ["admire (v): ngưỡng mộ", "high pressure: áp lực lớn"],
        note: "Có thể nói when facing high pressure hoặc under high pressure."
    },
    {
        id: "ms-04",
        categoryLabel: "Friends",
        vn: "Mình có một người bạn thân luôn sẵn sàng lắng nghe và cho mình những lời khuyên hữu ích.",
        en: "I have a close friend who is always willing to listen and give me useful advice.",
        accepted: [
            "I have a close friend who is always ready to listen and give me useful advice.",
            "I have a best friend who is always willing to listen and give me useful advice.",
            "I have a close friend who is always willing to listen and give me helpful advice."
        ],
        hints: ["be willing to: sẵn sàng"],
        note: "a close friend số ít nên dùng who is; advice không đếm được nên không có 'an' hay -s."
    },
    {
        id: "ms-05",
        categoryLabel: "Family",
        vn: "Chị gái mình là kiểu người rất thích khám phá những nền văn hóa mới và ẩm thực địa phương.",
        en: "My sister is the kind of person who really loves exploring new cultures and local food.",
        accepted: [
            "My older sister is the kind of person who really loves exploring new cultures and local food.",
            "My sister is the type of person who really loves exploring new cultures and local food.",
            "My sister is the kind of person who really enjoys exploring new cultures and local food."
        ],
        hints: ["explore (v): khám phá"],
        note: "the kind of person số ít nên chia loves / enjoys; theo sau là V-ing."
    },
    {
        id: "ms-06",
        categoryLabel: "Career",
        vn: "Các công ty hiện nay thường ưu tiên tuyển dụng những ứng viên có kỹ năng giao tiếp tiếng Anh tốt.",
        en: "Companies nowadays usually prefer to hire candidates who have good English communication skills.",
        accepted: [
            "Companies nowadays usually prefer to hire candidates with good English communication skills.",
            "Companies nowadays usually prefer hiring candidates who have good English communication skills.",
            "Nowadays, companies usually prefer to hire candidates who have good English communication skills."
        ],
        hints: ["hire (v): tuyển dụng", "candidate (n): ứng viên"],
        note: "Dùng candidates who have... hoặc rút gọn candidates with... đều đúng."
    },

    // Vật — which / that / with (5)
    {
        id: "ms-07",
        categoryLabel: "Education",
        vn: "Em trai mình đang học tập rất chăm chỉ để thi đỗ vào một trường đại học có thứ hạng cao.",
        en: "My younger brother is studying very hard to get into a university with a high ranking.",
        accepted: [
            "My younger brother is studying very hard to get into a university that has a high ranking.",
            "My younger brother is studying very hard to get into a university which has a high ranking.",
            "My younger brother is studying very hard to get into a university with high ranking."
        ],
        hints: ["get into: thi đỗ vào", "high ranking: thứ hạng cao"],
        note: "Ghép trực tiếp cụm từ ở Bước 1 vào sau động từ get into."
    },
    {
        id: "ms-08",
        categoryLabel: "Movies",
        vn: "Cuối tuần trước, mình đã xem một bộ phim tài liệu khiến mình thay đổi hoàn toàn góc nhìn về cuộc sống.",
        en: "Last weekend, I watched a documentary that completely changed my perspective on life.",
        accepted: [
            "Last weekend, I watched a documentary which completely changed my perspective on life.",
            "Last weekend, I watched a documentary that totally changed my perspective on life.",
            "Last weekend, I watched a documentary that completely changed my view on life."
        ],
        hints: ["documentary (n): phim tài liệu", "perspective on life: góc nhìn về cuộc sống"],
        note: "Sự việc xảy ra cuối tuần trước nên dùng quá khứ (watched, changed)."
    },
    {
        id: "ms-09",
        categoryLabel: "Apps",
        vn: "Mình đang sử dụng một ứng dụng miễn phí giúp mình luyện phát âm tiếng Anh mỗi ngày.",
        en: "I am using a free app that helps me practice English pronunciation every day.",
        accepted: [
            "I am using a free app which helps me practice English pronunciation every day.",
            "I am using a free application that helps me practice English pronunciation every day."
        ],
        hints: ["pronunciation (n): phát âm"],
        note: "a free app số ít nên động từ trong mệnh đề quan hệ thêm -s (helps)."
    },
    {
        id: "ms-11",
        categoryLabel: "Technology",
        vn: "Mình vừa mua một chiếc máy tính xách tay mới có thời lượng pin rất ấn tượng và màn hình sắc nét.",
        en: "I have just bought a new laptop that has an impressive battery life and a sharp screen.",
        accepted: [
            "I have just bought a new laptop which has an impressive battery life and a sharp screen.",
            "I have just bought a new laptop with an impressive battery life and a sharp screen.",
            "I just bought a new laptop that has an impressive battery life and a sharp screen."
        ],
        hints: ["impressive battery life: pin ấn tượng", "sharp screen: màn hình sắc nét"],
        note: "Cả a laptop that has... và a laptop with... đều tự nhiên."
    },
    {
        id: "ms-12",
        categoryLabel: "Favorite Item",
        vn: "Chiếc áo khoác mà mẹ tặng mình vào dịp sinh nhật năm ngoái vẫn là món đồ yêu thích nhất của mình.",
        en: "The jacket that my mom gave me on my birthday last year is still my favorite item.",
        accepted: [
            "The jacket which my mom gave me on my birthday last year is still my favorite item.",
            "The jacket my mom gave me on my birthday last year is still my favorite item.",
            "The coat that my mom gave me on my birthday last year is still my favorite item."
        ],
        hints: ["favorite item: món đồ yêu thích"],
        note: "Khi that/which làm tân ngữ (theo sau là S + V), có thể lược bỏ trong giao tiếp."
    },

    // Nơi chốn, thời gian & lý do (5)
    {
        id: "ms-13",
        categoryLabel: "Study Place",
        vn: "Gần trường mình có một quán cà phê nhỏ nơi sinh viên thường đến để học nhóm và đọc sách.",
        en: "Near my school, there is a small coffee shop where students usually come to study in groups and read books.",
        accepted: [
            "Near my school, there is a small cafe where students usually come to study in groups and read books.",
            "Near my school, there is a small coffee shop where students often come to study in groups and read books.",
            "Near my school, there is a small coffee shop where students usually go to study in groups and read books."
        ],
        hints: ["study in groups: học nhóm"],
        note: "where đã thay cho nơi chốn nên không thêm there ở cuối câu."
    },
    {
        id: "ms-14",
        categoryLabel: "Ideal City",
        vn: "Mình muốn chuyển đến một thành phố nơi có nhiều không gian xanh và giao thông công cộng thuận tiện.",
        en: "I want to move to a city where there are many green spaces and convenient public transport.",
        accepted: [
            "I want to move to a city that has many green spaces and convenient public transport.",
            "I want to move to a city which has many green spaces and convenient public transport.",
            "I want to move to live in a city where there are many green spaces and convenient public transport."
        ],
        hints: ["green spaces: không gian xanh"],
        note: "Dùng where there are... hoặc that has..., không viết where has...."
    },
    {
        id: "ms-16",
        categoryLabel: "Daily Routine",
        vn: "Buổi sáng sớm là khoảng thời gian trong ngày khi mình cảm thấy tỉnh táo và làm việc năng suất nhất.",
        en: "Early morning is the time of day when I feel most alert and productive.",
        accepted: [
            "Early morning is the time of the day when I feel most alert and productive.",
            "Early morning is the time of day when I feel most awake and productive."
        ],
        hints: ["alert (adj): tỉnh táo", "productive (adj): năng suất"],
        note: "Sau when là mệnh đề S + V (I feel most alert and productive)."
    },
    {
        id: "ms-17",
        categoryLabel: "Memorable Day",
        vn: "Mình sẽ không bao giờ quên ngày khi mình nhận được giấy báo trúng tuyển từ ngôi trường đại học mơ ước.",
        en: "I will never forget the day when I received the admission letter from my dream university.",
        accepted: [
            "I will never forget the day when I got the admission letter from my dream university.",
            "I will never forget the day when I received the acceptance letter from my dream university.",
            "I will never forget the day that I received the admission letter from my dream university."
        ],
        hints: ["admission letter: giấy báo trúng tuyển"],
        note: "Sự việc đã qua nên dùng received / got ở quá khứ đơn."
    },
    {
        id: "ms-18",
        categoryLabel: "Home Cooking",
        vn: "Lý do lớn nhất tại sao mình thích tự nấu ăn ở nhà là mình có thể kiểm soát được chất lượng nguyên liệu.",
        en: "The biggest reason why I like cooking at home is that I can control the quality of ingredients.",
        accepted: [
            "The biggest reason why I love cooking at home is that I can control the quality of ingredients.",
            "The biggest reason why I enjoy cooking at home is that I can control the quality of ingredients.",
            "The biggest reason why I like cooking at home is that I can control the quality of the ingredients."
        ],
        hints: ["control (v): kiểm soát", "ingredients (n): nguyên liệu"],
        note: "Mẫu The biggest reason why S + V is that S + V dùng rất mạch lạc khi giải thích."
    },

    // Mở rộng cả mệnh đề — , which (5)
    {
        id: "ms-19",
        categoryLabel: "Accommodation",
        vn: "Hiện tại mình đang ở ghép căn hộ với một người bạn đại học, điều này giúp bọn mình tiết kiệm được rất nhiều tiền thuê nhà.",
        en: "I am currently sharing an apartment with a university friend, which helps us save a lot of money on rent.",
        accepted: [
            "I am currently sharing an apartment with a university friend, which helps us save a lot on rent.",
            "I am currently sharing a flat with a university friend, which helps us save a lot of money on rent.",
            "Currently, I am sharing an apartment with a university friend, which helps us save a lot of money on rent."
        ],
        hints: ["share an apartment: ở ghép căn hộ", "rent (n): tiền thuê nhà"],
        note: "Trước which cần dấu phẩy, không thay bằng that, động từ chia số ít (helps)."
    },
    {
        id: "ms-20",
        categoryLabel: "Daily Habits",
        vn: "Mình luôn cố gắng ngủ đủ giấc mỗi đêm, điều này giúp mình giữ được sự tỉnh táo và tập trung vào ngày hôm sau.",
        en: "I always try to get enough sleep every night, which helps me stay alert and focused the next day.",
        accepted: [
            "I always try to get enough sleep every night, which helps me stay awake and focused the next day.",
            "I always try to sleep enough every night, which helps me stay alert and focused the next day."
        ],
        hints: ["get enough sleep: ngủ đủ giấc"],
        note: "Thêm ', which helps me...' ở cuối câu để nêu lợi ích của thói quen."
    },
    {
        id: "ms-21",
        categoryLabel: "Workplace",
        vn: "Công ty mới cho phép nhân viên làm việc linh hoạt tại nhà hai ngày một tuần, điều này làm mọi người rất hài lòng.",
        en: "The new company allows employees to work flexibly from home two days a week, which makes everyone very happy.",
        accepted: [
            "The new company allows employees to work flexibly from home two days a week, which makes everyone very satisfied.",
            "The new company allows staff to work flexibly from home two days a week, which makes everyone very happy."
        ],
        hints: ["allow (v): cho phép", "flexibly (adv): linh hoạt"],
        note: "which thay cho cả sự việc phía trước (không phải employees/two days) nên chia makes số ít."
    },
    {
        id: "ms-22",
        categoryLabel: "Technology & Health",
        vn: "Ngày càng nhiều người trẻ có thói quen thức quá khuya để lướt điện thoại, điều này ảnh hưởng xấu đến giấc ngủ của họ.",
        en: "More and more young people have a habit of staying up too late to scroll through their phones, which negatively affects their sleep.",
        accepted: [
            "More and more young people have the habit of staying up too late to scroll through their phones, which negatively affects their sleep.",
            "More and more young people have a habit of staying up too late to browse their phones, which negatively affects their sleep.",
            "More and more young people have a habit of staying up too late to use their phones, which negatively affects their sleep."
        ],
        hints: ["scroll through: lướt", "negatively affect: ảnh hưởng xấu"],
        note: "Sau giới từ of dùng V-ing (staying up); affects chia số ít theo ', which'."
    },
    {
        id: "ms-23",
        categoryLabel: "Travel",
        vn: "Mùa hè năm ngoái chuyến bay của bọn mình bị hoãn gần bốn tiếng đồng hồ, điều này khiến cả nhóm khá mệt mỏi.",
        en: "Last summer, our flight was delayed for nearly four hours, which made the whole group quite tired.",
        accepted: [
            "Last summer, our flight was delayed for almost four hours, which made the whole group quite tired.",
            "Last summer, our flight was delayed for nearly four hours, which made the whole group pretty tired."
        ],
        hints: ["delay (v): hoãn", "nearly (adv): gần"],
        note: "Sự việc ở quá khứ (Last summer) nên động từ sau ', which' cũng chia quá khứ (made)."
    }
];

// --- TIÊU ĐỀ SECTION GỌN ---
const MdqhHeading = ({ step, title, subtitle }) => (
    <div className="mb-4 flex items-start gap-3">
        <span className="shrink-0 mt-0.5 inline-flex items-center justify-center h-7 px-2.5 rounded-[6px] bg-[#0f172a] text-white text-xs font-bold">
            {step}
        </span>
        <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight leading-snug">{title}</h2>
            {subtitle && <p className="text-[#475569] mt-0.5 text-sm">{subtitle}</p>}
        </div>
    </div>
);

// --- THẺ BÀI TẬP DÙNG CHUNG CHO BƯỚC 1 & BƯỚC 2 ---
const MdqhPracticeCard = ({ item, index, isPhrase = false }) => {
    const [answer, setAnswer] = useState("");
    const [status, setStatus] = useState("idle"); // idle | empty | wrong | correct
    const [errorType, setErrorType] = useState("none");
    const [showHint, setShowHint] = useState(false);
    const textareaRef = useRef(null);

    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = "auto";
        el.style.height = (el.scrollHeight + 2) + "px";
    }, [answer, status]);

    const isCorrect = status === "correct";
    const isWrong = status === "wrong";

    const handleCheck = () => {
        if (!answer.trim()) {
            setStatus("empty");
            setErrorType("none");
            return;
        }
        if (mdqhIsMatch(answer, item)) {
            setStatus("correct");
            setErrorType("none");
        } else {
            setStatus("wrong");
            setErrorType(mdqhDetectErrorType(answer));
        }
    };

    const handleReset = () => {
        setAnswer("");
        setStatus("idle");
        setErrorType("none");
    };

    return (
        <article className={`rounded-[10px] border p-4 flex flex-col justify-between transition-colors ${
            isCorrect
                ? "border-[#86efac] bg-[#dcfce7]/25"
                : isWrong
                ? "border-[#fca5a5] bg-[#fee2e2]/20"
                : "border-[#e6e3da] bg-[#fdfcfa]"
        }`}>
            <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ${
                        isCorrect ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]"
                    }`}>
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] font-medium text-[#64748b]">
                        {item.categoryLabel}
                    </span>
                </div>

                <p className="text-[14.5px] font-medium text-[#0f172a] leading-relaxed">
                    {item.vn}
                </p>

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
                    placeholder={isPhrase ? "Viết cụm tiếng Anh..." : "Viết câu tiếng Anh..."}
                    className={`w-full rounded-[7px] border px-3 py-2 text-sm leading-relaxed outline-none resize-none overflow-hidden transition-colors ${
                        isCorrect
                            ? "border-[#86efac] bg-white text-[#14532d] font-medium"
                            : isWrong
                            ? "border-[#fca5a5] bg-white text-[#7f1d1d] animate-shake"
                            : "border-[#d4d0c5] bg-[#f6f5f1]/60 text-[#0f172a] focus:border-[#2563eb] focus:bg-white"
                    }`}
                />

                {showHint && (
                    <div className="flex flex-wrap gap-1.5 rounded-[7px] bg-[#f0eee8] border border-[#e6e3da] px-3 py-2">
                        {item.hints.map((h) => (
                            <span key={h} className="text-xs text-[#475569]">
                                {h}
                            </span>
                        )).reduce((acc, el, i) => (i === 0 ? [el] : [...acc, <span key={`sep-${i}`} className="text-[#94a3b8] text-xs">·</span>, el]), [])}
                    </div>
                )}

                {status === "empty" && (
                    <p className="text-xs text-[#b45309]">Nhập câu trả lời trước khi kiểm tra.</p>
                )}

                {isWrong && errorType === "comma_that_error" && (
                    <p className="text-xs text-[#b91c1c]">
                        Không dùng &apos;, that&apos; sau dấu phẩy. Đổi sang &apos;, which&apos;.
                    </p>
                )}

                {isWrong && errorType === "where_plus_verb_error" && (
                    <p className="text-xs text-[#b45309]">
                        Sau where cần S + V (hoặc there is/are). Nếu đi với động từ thì dùng that / which.
                    </p>
                )}

                {isWrong && errorType === "redundant_there_or_it" && (
                    <p className="text-xs text-[#b91c1c]">
                        Đã dùng where thì bỏ từ &apos;there&apos; ở cuối câu.
                    </p>
                )}

                {isWrong && errorType === "which_plural_verb_error" && (
                    <p className="text-xs text-[#b45309]">
                        Khi &apos;, which&apos; thay cho cả mệnh đề trước, động từ theo sau chia số ít (helps, makes, affects).
                    </p>
                )}

                {isWrong && errorType === "wrong_relative_pronoun" && (
                    <p className="text-xs text-[#b91c1c]">
                        Nhầm đại từ quan hệ: dùng who/that cho người, which/that cho vật.
                    </p>
                )}

                {isWrong && errorType === "general" && (
                    <p className="text-xs text-[#b91c1c]">
                        Chưa đúng. Kiểm tra lại từ quan hệ, chia động từ và trật tự từ.
                    </p>
                )}

                {isCorrect && (
                    <p className="text-xs text-[#14532d] bg-[#dcfce7]/60 border border-[#86efac] rounded-[7px] px-3 py-2 leading-relaxed">
                        {item.note}
                    </p>
                )}
            </div>

            <div className="flex items-center justify-between gap-2 mt-3.5 pt-3 border-t border-[#e6e3da]">
                <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="text-xs font-medium text-[#64748b] hover:text-[#0f172a] transition-colors"
                >
                    {showHint ? "Ẩn gợi ý" : "Gợi ý"}
                </button>

                <div className="flex items-center gap-2">
                    {(answer || isCorrect) && (
                        <button
                            type="button"
                            onClick={handleReset}
                            className="px-2.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs font-medium transition-colors"
                        >
                            Làm lại
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={handleCheck}
                        disabled={isCorrect}
                        className={`px-3.5 py-1.5 rounded-[7px] text-xs font-medium transition-colors ${
                            isCorrect
                                ? "bg-[#15803d] text-white cursor-default"
                                : "bg-[#2563eb] text-white hover:bg-[#1d4ed8]"
                        }`}
                    >
                        {isCorrect ? "Đúng" : "Kiểm tra"}
                    </button>
                </div>
            </div>
        </article>
    );
};

// --- COMPONENT CHÍNH ---
const LessonMenhDeQuanHe = () => {
    return (
        <div className="space-y-8 animate-pop w-full text-[#0f172a]">
            {/* HEADER GỌN */}
            <header className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-[6px] bg-[#0f172a] text-white text-[11px] font-bold uppercase tracking-wide">
                        Câu
                    </span>
                    <span className="text-xs text-[#64748b] font-medium">
                        Speaking &amp; Giao tiếp
                    </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
                    Mệnh Đề Quan Hệ (Relative Clauses)
                </h1>
                <p className="mt-1.5 text-sm text-[#475569]">
                    Cách dùng who, which, that, where, when, why và &ldquo;, which&rdquo;; luyện qua 12 cụm từ và 20 câu thực tế.
                </p>
            </header>

            {/* PHẦN 1: 2 CÁCH MỞ RỘNG & 4 LƯU Ý */}
            <section id="mdqh-rules" className="scroll-mt-20">
                <MdqhHeading
                    step="01"
                    title="2 cách dùng và 4 lưu ý thường gặp"
                    subtitle="Bổ sung nghĩa cho danh từ đứng trước hoặc nhận xét cho cả mệnh đề phía trước."
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-bold uppercase tracking-wide text-[#475569] mb-2">
                                Bổ sung nghĩa cho danh từ
                            </div>
                            <div className="font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1.5 inline-block mb-2">
                                N + who / which / that / where / when / why + ...
                            </div>
                        </div>
                        <p className="mt-2 pt-2.5 border-t border-[#e6e3da] text-sm text-[#0f172a]">
                            <strong className="font-semibold text-[#2563eb]">People who like pets</strong> are usually very patient.
                        </p>
                    </div>

                    <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-bold uppercase tracking-wide text-[#475569] mb-2">
                                Nhận xét cả mệnh đề trước
                            </div>
                            <div className="font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1.5 inline-block mb-2">
                                S + V ..., which + V (số ít)
                            </div>
                        </div>
                        <p className="mt-2 pt-2.5 border-t border-[#e6e3da] text-sm text-[#0f172a]">
                            I share an apartment<strong className="font-semibold text-[#2563eb]">, which helps</strong> us save on rent.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {MDQH_CRITICAL_NOTES.map((item) => (
                        <div key={item.num} className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-2 mb-1.5">
                                    <span className="px-2 py-0.5 rounded-[5px] bg-[#f0eee8] text-[#0f172a] text-[11px] font-bold">
                                        {item.num}
                                    </span>
                                    <h3 className="font-bold text-[14.5px] text-[#0f172a] leading-snug">{item.title}</h3>
                                </div>
                                <p className="text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-[#e6e3da] space-y-1 text-xs sm:text-sm">
                                <div className="text-[#b91c1c] line-through">{item.wrong}</div>
                                <div className="text-[#14532d] font-medium">{item.right}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* PHẦN 2: 6 CẤU TRÚC THƯỜNG DÙNG */}
            <section id="mdqh-patterns" className="scroll-mt-20">
                <MdqhHeading
                    step="02"
                    title="6 cấu trúc thường dùng"
                    subtitle="Tập ghép cụm danh từ trước rồi mới đưa vào cả câu."
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {MDQH_CORE_PATTERNS.map((pat) => (
                        <div key={pat.num} className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="px-2 py-0.5 rounded-[5px] bg-[#f0eee8] text-[#0f172a] text-[11px] font-bold">
                                        {pat.num}
                                    </span>
                                    <h3 className="font-bold text-[15px] text-[#0f172a]">{pat.title}</h3>
                                </div>
                                <div className="font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1.5 inline-block mb-2.5">
                                    {pat.formula}
                                </div>
                                <p className="text-sm text-[#475569] leading-relaxed">{pat.desc}</p>
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-[#e6e3da] space-y-1 text-sm">
                                <div className="text-xs text-[#64748b]">{pat.phrase}</div>
                                <div className="text-[#0f172a]">{pat.example}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* PHẦN 3: BƯỚC 1 — DỊCH 12 CỤM TỪ */}
            <section id="mdqh-phrases" className="scroll-mt-20">
                <MdqhHeading
                    step="03"
                    title="Luyện ghép cụm từ (12 cụm)"
                    subtitle="Ghép đúng đại từ quan hệ trước khi đưa vào câu hoàn chỉnh."
                />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {MDQH_PHRASE_ITEMS.map((item, idx) => (
                        <MdqhPracticeCard key={item.id} item={item} index={idx} isPhrase={true} />
                    ))}
                </div>
            </section>

            {/* PHẦN 4: BƯỚC 2 — DỊCH 20 CÂU HOÀN CHỈNH */}
            <section id="mdqh-sentences" className="scroll-mt-20">
                <MdqhHeading
                    step="04"
                    title="Luyện viết câu hoàn chỉnh (20 câu)"
                    subtitle="Tự dịch trước; chỉ bấm Gợi ý khi quên từ vựng khó."
                />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {MDQH_SENTENCE_ITEMS.map((item, idx) => (
                        <MdqhPracticeCard key={item.id} item={item} index={idx} isPhrase={false} />
                    ))}
                </div>
            </section>
        </div>
    );
};
