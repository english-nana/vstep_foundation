// ==========================================
// BÀI HỌC: CÂU PHỨC (COMPLEX SENTENCES)
// Thiết kế gọn theo phong cách Quản lý lớp học:
// 1. Cách ghép & 4 lưu ý | 2. 6 mẫu câu thường dùng | 3. 20 câu luyện viết (gợi ý vừa phải)
// ==========================================

const cauPhucExpandContractions = (text) => String(text || "")
    .replace(/[‘’`]/g, "'")
    .replace(/\b(i|you|we|they|he|she)'d\s+really\s+like\b/gi, "$1 would really like")
    .replace(/\b(i|you|we|they|he|she)'d\s+like\b/gi, "$1 would like")
    .replace(/\b([a-z]+)'s\s+(not|very|really|quite|pretty|rather|extremely|always|also|still|far|close|near|low|fresh|good|bad|unhealthy|busy|stressful|demanding|a|an|the|more|less|running|working|open)\b/gi, "$1 is $2")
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
    .replace(/\bwhat's\b/gi, "what is")
    .replace(/\bwhere's\b/gi, "where is")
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

const cauPhucNormalizeSpelling = (text) => cauPhucExpandContractions(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\be-book(s)?\b/g, "ebook$1")
    .replace(/\bco-worker(s)?\b/g, "coworker$1")
    .replace(/\bhome\s+town\b/g, "hometown")
    .replace(/\bwork\s+place\b/g, "workplace")
    .replace(/\bbook\s+store\b/g, "bookstore")
    .replace(/\bbook\s+shop\b/g, "bookstore")
    .replace(/\bbookshop\b/g, "bookstore")
    .replace(/\bdrug\s+store\b/g, "drugstore")
    .replace(/\bcentre\b/g, "center")
    .replace(/\bcosy\b/g, "cozy")
    .replace(/\bhumour\b/g, "humor")
    .replace(/\bfavourite(s)?\b/g, "favorite$1")
    .replace(/\bpractise(d|s)?\b/g, "practice$1")
    .replace(/\bpractising\b/g, "practicing")
    .replace(/\btravelling\b/g, "traveling")
    .replace(/\btravelled\b/g, "traveled")
    .replace(/\benrol(l)?(ed|s|ing)?\b/g, "enroll$2")
    .replace(/\b1\b/g, "one")
    .replace(/\b2\b/g, "two")
    .replace(/\b3\b/g, "three")
    .replace(/\b4\b/g, "four")
    .replace(/\b5\b/g, "five")
    .replace(/\b7\b/g, "seven")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const CAU_PHUC_ITEM_SYNONYMS = {
    "cp-01": [
        [/\bonline\s+shopping\b/g, "shopping online"],
        [/\bprefer\s+to\s+shop\s+online\b/g, "prefer shopping online"],
        [/\b(since|as)\b/g, "because"],
        [/\bsaves\s+me\b/g, "helps me save"],
        [/\b(lots\s+of|much|so\s+much)\b/g, "a lot of"]
    ],
    "cp-02": [
        [/^(because|as)\b/g, "since"],
        [/\b(because|as)\s+my\b/g, "since my"],
        [/\bmy\s+office\b/g, "my workplace"],
        [/\b(pretty|very|really)\s+far\b/g, "quite far"],
        [/\bfrom\s+my\s+(house|home)\b/g, "from home"],
        [/\bmust\b/g, "have to"],
        [/\bwake\s+up\b/g, "get up"],
        [/\b(traffic\s+congestion|heavy\s+traffic)\b/g, "traffic jams"]
    ],
    "cp-03": [
        [/^i\s+(believe|feel)\b/g, "i think"],
        [/^i\s+think\s+living\b/g, "i think that living"],
        [/\bsmall\s+town\b/g, "small city"],
        [/\b(more\s+relaxing|more\s+pleasant)\b/g, "more comfortable"],
        [/\b(since|as)\b/g, "because"],
        [/\bliving\s+costs\s+are\b/g, "the cost of living is"]
    ],
    "cp-04": [
        [/\b(seldom|hardly\s+ever)\b/g, "rarely"],
        [/\bhave\s+fast\s+food\b/g, "eat fast food"],
        [/\bjunk\s+food\b/g, "fast food"],
        [/\b(since|as)\b/g, "because"],
        [/\bhas\s+too\s+much\b/g, "contains too much"],
        [/\b(grease|fat)\b/g, "oil"],
        [/\band\s+it\s+is\b/g, "and is"],
        [/\b(is\s+bad|is\s+unhealthy)\s+for\b/g, "is not good for"],
        [/\bfor\s+health\b/g, "for my health"]
    ],
    "cp-07": [
        [/^when\b/g, "whenever"],
        [/\bwhen\s+i\s+feel\b/g, "whenever i feel"],
        [/\bexhausted\b/g, "tired"],
        [/\boften\b/g, "usually"],
        [/\btake\s+a\s+walk\b/g, "go for a walk"],
        [/\bat\s+the\s+park\b/g, "in the park"],
        [/\bto\s+(relax\s+my\s+mind|relax|unwind)\b/g, "to clear my mind"]
    ],
    "cp-09": [
        [/\ba\s+(kid|little\s+kid)\b/g, "a child"],
        [/\bwhen\s+i\s+was\s+(young|little)\b/g, "when i was a child"],
        [/\b(often\s+spent|used\s+to\s+spend)\b/g, "usually spent"],
        [/\b(my\s+whole|my\s+entire|the\s+entire|all\s+of\s+my)\b/g, "the whole"],
        [/\bsummer\s+vacation\b/g, "summer holiday"]
    ],
    "cp-11": [
        [/^(once|when)\b/g, "as soon as"],
        [/\bi\s+have\s+saved\b/g, "i save"],
        [/\bi\s+am\s+going\s+to\b/g, "i will"],
        [/\b(register\s+for|enroll\s+in|take)\b/g, "sign up for"],
        [/\bphotography\s+class\b/g, "photography course"]
    ],
    "cp-12": [
        [/\b(a\s+lot|far)\s+more\s+confident\b/g, "much more confident"],
        [/\bever\s+since\b/g, "since"],
        [/\bat\s+(my\s+university|college|my\s+college)\b/g, "at university"],
        [/\bin\s+university\b/g, "at university"]
    ],
    "cp-13": [
        [/\b(good|great|fine|sunny)\b/g, "nice"],
        [/\bmy\s+close\s+friends\s+and\s+i\b/g, "my friends and i"],
        [/\bi\s+and\s+my\s+friends\b/g, "my friends and i"],
        [/\bgo\s+for\s+a\s+picnic\b/g, "have a picnic"],
        [/\bnear\s+the\s+lake\b/g, "by the lake"]
    ],
    "cp-15": [
        [/\bsomething\s+(very|extremely)\s+urgent\b/g, "something really urgent"],
        [/\ban\s+urgent\s+matter\b/g, "something really urgent"],
        [/\bcheck\s+my\s+work\s+emails?\b/g, "check work emails"],
        [/\bcheck\s+work\s+email\b/g, "check work emails"],
        [/\bat\s+weekends\b/g, "on weekends"]
    ],
    "cp-16": [
        [/^(even\s+though|though)\b/g, "although"],
        [/\bmy\s+job\b/g, "my current job"],
        [/\b(pretty|very|really)\s+busy\b/g, "quite busy"],
        [/\bdemanding\b/g, "stressful"],
        [/\b(work\s+out|do\s+exercise)\b/g, "exercise"]
    ],
    "cp-18": [
        [/^(whereas|although)\b/g, "while"],
        [/\blarge\s+cities\b/g, "big cities"],
        [/\bprovide\b/g, "offer"],
        [/\ba\s+lot\s+of\b/g, "many"],
        [/\bcareer\s+opportunities\b/g, "job opportunities"],
        [/\bliving\s+in\s+the\s+countryside\b/g, "life in the countryside"],
        [/\b(cheaper|more\s+affordable)\b/g, "less expensive"]
    ],
    "cp-19": [
        [/^i\s+do\s+not\s+know\s+yet\b/g, "i am still not sure"],
        [/^i\s+am\s+not\s+sure\s+yet\b/g, "i am still not sure"],
        [/\bif\s+i\b/g, "whether i"],
        [/\bi\s+will\s+be\s+able\s+to\b/g, "i can"],
        [/\b(attend|come\s+to|go\s+to|join)\b/g, "come to"],
        [/\bthis\s+weekend\s+or\s+not\b/g, "this weekend"]
    ],
    "cp-21": [
        [/^that\s+depends\s+on\b/g, "it depends on"],
        [/\bdepends\s+on\s+if\b/g, "depends on whether"],
        [/\bneed\s+to\s+work\b/g, "have to work"],
        [/\b(at\s+my\s+company|at\s+the\s+office|at\s+the\s+company|at\s+work)\b/g, ""],
        [/\bthis\s+saturday\s+or\s+not\b/g, "this saturday"]
    ],
    "cp-22": [
        [/^currently\s+i\s+am\s+(wondering|thinking\s+about|considering)\b/g, "i am currently wondering"],
        [/^i\s+am\s+currently\s+(thinking\s+about|considering)\b/g, "i am currently wondering"],
        [/\bif\s+i\s+should\b/g, "whether i should"],
        [/\blook\s+for\s+a\s+new\s+job\b/g, "find a new job"],
        [/\bkeep\s+working\b/g, "continue working"],
        [/\b(in|for)\s+my\s+(old|current)\s+company\b/g, "at my current company"],
        [/\bat\s+my\s+old\s+company\b/g, "at my current company"]
    ],
    "cp-24": [
        [/^(can\s+you|could\s+you\s+please|can\s+you\s+please)\s+check\b/g, "could you check"],
        [/\bcheck\s+(whether|if)\b/g, "check for me whether"],
        [/\bcheck\s+for\s+me\s+if\b/g, "check for me whether"],
        [/\bthe\s+bookstore\b/g, "that bookstore"],
        [/\bon\s+sunday\s+night\b/g, "on sunday evening"],
        [/\bon\s+sunday\s+evening\s+or\s+not\b/g, "on sunday evening"]
    ],
    "cp-25": [
        [/^that\s+depends\s+on\b/g, "it depends on"],
        [/\bspare\s+time\b/g, "free time"],
        [/\bhow\s+the\s+weather\s+is\b/g, "what the weather is like"],
        [/\b(at\s+the\s+weekend|on\s+weekends|at\s+weekends|this\s+weekend)\b/g, "on the weekend"]
    ],
    "cp-26": [
        [/^(can\s+you|could\s+you\s+please|can\s+you\s+please)\s+tell\s+me\b/g, "could you tell me"],
        [/^could\s+you\s+(please\s+)?let\s+me\s+know\b/g, "could you tell me"],
        [/\bcourse\s+(takes|is)\b/g, "course lasts"],
        [/\bthe\s+course\s+fee\s+is\b/g, "the tuition fee is"],
        [/\bhow\s+much\s+it\s+costs\b/g, "how much the tuition fee is"]
    ],
    "cp-27": [
        [/\b(drugstore|chemist\s+s|chemist)\b/g, "pharmacy"],
        [/\bclosest\b/g, "nearest"],
        [/\band\s+when\s+it\s+closes\b/g, "and what time it closes"]
    ],
    "cp-28": [
        [/^i\s+really\s+do\s+not\s+know\b/g, "i really do not understand"],
        [/\bmy\s+laptop\s+(runs|works|is\s+working)\b/g, "my laptop is running"],
        [/\b(lately|recently)\b/g, "these days"]
    ]
};

const cauPhucNormalizeForItem = (text, itemId) => {
    let norm = cauPhucNormalizeSpelling(text);
    const rules = CAU_PHUC_ITEM_SYNONYMS[itemId] || [];
    for (const [pattern, replacement] of rules) {
        norm = norm.replace(pattern, replacement);
    }
    return norm.replace(/\s+/g, " ").trim();
};

const cauPhucIsMatch = (userAnswer, item) => {
    const allAccepted = [item.en, ...(item.accepted || [])];
    const normUser = cauPhucNormalizeForItem(userAnswer, item.id);
    if (!normUser) return false;
    return allAccepted.some((ans) => cauPhucNormalizeForItem(ans, item.id) === normUser);
};

// Phát hiện 4 lỗi thường gặp khi dịch câu phức Việt - Anh
const cauPhucDetectErrorType = (rawAnswer) => {
    const text = String(rawAnswer || "").trim();
    if (!text) return "none";

    if (/\b(although|even\s+though|though)\b[^.?!]+,\s*but\b/i.test(text) || /\b(although|even\s+though|though)\b[^.?!]+\bbut\b/i.test(text)) {
        return "double_conjunction_although_but";
    }

    if (/\b(because|since|as)\b[^.?!]+,\s*so\b/i.test(text) || /\b(because|since)\b[^.?!]+\bso\s+(i|you|we|they|he|she|it|my|the|people)\b/i.test(text)) {
        return "double_conjunction_because_so";
    }

    if (/\b(if|when|whenever|as\s+soon\s+as|once|before|after|unless)\s+(i|you|we|they|he|she|it|the\s+weather|my\s+[a-z]+)\s+(will|won't|will\s+not)\b/i.test(text)) {
        return "will_in_time_or_if_clause";
    }

    if (/\b(tell\s+me|let\s+me\s+know|wonder|wondering|not\s+sure|don't\s+know|do\s+not\s+know|do\s+you\s+know|understand|remember|check(\s+for\s+me)?|depends\s+on|thinking\s+about)\s+(whether|if|what(\s+time)?|where|when|why|how(\s+long|\s+much|\s+many|\s+often)?)\s+(do|does|did|is|are|was|were|can|could|will|would|should)\s+(i|you|we|they|he|she|it|this|that|the|my|your|a|an)\b/i.test(text)) {
        return "inverted_indirect_question";
    }

    return "general";
};

// --- 1. 4 LƯU Ý THƯỜNG GẶP ---
const CAU_PHUC_CRITICAL_NOTES = [
    {
        num: "01",
        title: "Không dùng cặp Although ... but / Because ... so",
        desc: "Tiếng Anh chỉ dùng 1 từ nối giữa hai mệnh đề (không lặp kiểu 'Mặc dù... nhưng...').",
        wrong: "Although my job is stressful, but I still enjoy it.",
        right: "Although my job is stressful, I still enjoy it."
    },
    {
        num: "02",
        title: "Dấu phẩy theo vị trí mệnh đề phụ",
        desc: "Mệnh đề phụ đứng đầu câu thì có dấu phẩy. Đứng sau mệnh đề chính thì không cần.",
        wrong: "When I feel tired I usually listen to soft music.",
        right: "When I feel tired, I usually listen to soft music."
    },
    {
        num: "03",
        title: "Không dùng will sau If / When / As soon as",
        desc: "Mệnh đề ngay sau if, unless, when, as soon as, before, after chia Hiện tại đơn; will đặt ở vế chính.",
        wrong: "As soon as I will save enough money, I will travel.",
        right: "As soon as I save enough money, I will travel."
    },
    {
        num: "04",
        title: "Whether / If & câu hỏi gián tiếp giữ trật tự S + V",
        desc: "Không đảo trợ động từ lên trước chủ ngữ sau whether, if hoặc từ để hỏi (where, what time, why...).",
        wrong: "Do you know where is the nearest pharmacy?",
        right: "Do you know where the nearest pharmacy is?"
    }
];

// --- 2. 6 MẪU CÂU PHỨC THƯỜNG DÙNG ---
const CAU_PHUC_CORE_PATTERNS = [
    {
        num: "01",
        title: "Giải thích lý do",
        formula: "S1 + V1 because / since S2 + V2",
        desc: "Dùng khi giải thích nguyên nhân cho sở thích, thói quen hoặc quan điểm.",
        exampleLeft: "I prefer shopping online ",
        exampleKey: "because",
        exampleRight: " it helps me save a lot of time."
    },
    {
        num: "02",
        title: "Thời gian & hoàn cảnh",
        formula: "When / Whenever / Since + S1 + V1, S2 + V2",
        desc: "Nêu hoàn cảnh xảy ra trước, rồi nói thói quen hoặc hành động chính.",
        exampleLeft: "",
        exampleKey: "Whenever",
        exampleRight: " I feel stressed after work, I go for a walk in the park."
    },
    {
        num: "03",
        title: "Điều kiện thực tế",
        formula: "If / Unless + S1 + V (hiện tại), S2 + will / can / should + Vo",
        desc: "Đưa ra giả định có thể xảy ra hoặc điều kiện trừ khi (unless = if not).",
        exampleLeft: "",
        exampleKey: "If",
        exampleRight: " the weather is nice this weekend, we will have a picnic."
    },
    {
        num: "04",
        title: "Nhượng bộ & đối chiếu",
        formula: "Although / While + S1 + V1, S2 + V2",
        desc: "Nêu hai mặt đối lập hoặc so sánh hai phía mà không thêm 'but'.",
        exampleLeft: "",
        exampleKey: "Although",
        exampleRight: " my job is quite busy, I still exercise three times a week."
    },
    {
        num: "05",
        title: "Whether / If ('liệu...')",
        formula: "I'm not sure / It depends on whether (+ S + V)",
        desc: "Diễn tả sự chưa chắc chắn. Sau giới từ (depends on) ưu tiên dùng whether.",
        exampleLeft: "I am still not sure ",
        exampleKey: "whether",
        exampleRight: " I can come to your party this weekend."
    },
    {
        num: "06",
        title: "Câu hỏi gián tiếp",
        formula: "Do you know / Could you tell me + Wh- + S + V?",
        desc: "Hỏi lịch sự hoặc lồng câu hỏi vào câu nói, giữ nguyên trật tự S + V.",
        exampleLeft: "Do you know ",
        exampleKey: "where the nearest pharmacy is",
        exampleRight: "?"
    }
];

// --- 3. 20 CÂU LUYỆN VIẾT (GỢI Ý VỪA PHẢI — KHÔNG CHO SẴN KHUNG CÂU HAY TỪ NỐI) ---
const CAU_PHUC_SPEAKING_ITEMS = [
    // Lý do & quan điểm (4)
    {
        id: "cp-01",
        categoryLabel: "Online Shopping",
        vn: "Mình thích mua sắm trực tuyến hơn vì nó giúp mình tiết kiệm rất nhiều thời gian và công sức.",
        en: "I prefer shopping online because it helps me save a lot of time and effort.",
        accepted: [
            "I prefer shopping online because it saves me a lot of time and effort.",
            "I prefer online shopping because it helps me save a lot of time and effort.",
            "I prefer online shopping because it saves me a lot of time and effort.",
            "I prefer shopping online since it helps me save a lot of time and effort.",
            "I prefer to shop online because it helps me save a lot of time and effort."
        ],
        hints: ["prefer + V-ing: thích ... hơn", "effort (n): công sức"],
        note: "Mệnh đề because đứng sau mệnh đề chính nên không cần dấu phẩy."
    },
    {
        id: "cp-02",
        categoryLabel: "Daily Commute",
        vn: "Vì chỗ làm khá xa nhà nên mình phải dậy sớm mỗi sáng để tránh kẹt xe.",
        en: "Since my workplace is quite far from home, I have to get up early every morning to avoid traffic jams.",
        accepted: [
            "Because my workplace is quite far from home, I have to get up early every morning to avoid traffic jams.",
            "Since my office is quite far from home, I have to get up early every morning to avoid traffic jams.",
            "Because my office is quite far from my house, I have to get up early every morning to avoid traffic jams.",
            "Since my workplace is quite far from my house, I have to get up early every morning to avoid traffic jams.",
            "I have to get up early every morning to avoid traffic jams because my workplace is quite far from home.",
            "I have to get up early every morning to avoid traffic jams since my workplace is quite far from home."
        ],
        hints: ["avoid (v): tránh", "traffic jams: kẹt xe"],
        note: "Đã dùng Since/Because đầu câu thì có dấu phẩy giữa 2 vế và không thêm 'so'."
    },
    {
        id: "cp-03",
        categoryLabel: "Living",
        vn: "Mình nghĩ rằng sống ở một thành phố nhỏ thì thoải mái hơn vì chi phí sinh hoạt thấp và không khí trong lành.",
        en: "I think that living in a small city is more comfortable because the cost of living is low and the air is fresh.",
        accepted: [
            "I think living in a small city is more comfortable because the cost of living is low and the air is fresh.",
            "I think that living in a small town is more comfortable because the cost of living is low and the air is fresh.",
            "I think living in a small town is more comfortable because the cost of living is low and the air is fresh.",
            "I think that living in a small city is more relaxing because the cost of living is low and the air is fresh."
        ],
        hints: ["cost of living: chi phí sinh hoạt"],
        note: "Có thể giữ hoặc bỏ 'that' sau I think; living in a small city là chủ ngữ số ít (is)."
    },
    {
        id: "cp-04",
        categoryLabel: "Food & Health",
        vn: "Mình hiếm khi ăn đồ ăn nhanh vì nó chứa quá nhiều dầu mỡ và không tốt cho sức khỏe.",
        en: "I rarely eat fast food because it contains too much oil and is not good for my health.",
        accepted: [
            "I rarely eat fast food because it contains too much oil and it is not good for my health.",
            "I rarely eat fast food because it contains too much grease and is not good for my health.",
            "I rarely eat junk food because it contains too much oil and is not good for my health.",
            "I seldom eat fast food because it contains too much oil and is not good for my health.",
            "I rarely eat fast food because it has too much oil and is bad for my health."
        ],
        hints: ["rarely (adv): hiếm khi", "contain (v): chứa"],
        note: "fast food không đếm được nên thay bằng 'it' và chia số ít (contains, is)."
    },

    // Thời gian & thói quen (4)
    {
        id: "cp-07",
        categoryLabel: "Relaxation",
        vn: "Mỗi khi cảm thấy căng thẳng hay mệt mỏi sau giờ làm, mình thường đi dạo ở công viên để đầu óc thư thái.",
        en: "Whenever I feel stressed or tired after work, I usually go for a walk in the park to clear my mind.",
        accepted: [
            "When I feel stressed or tired after work, I usually go for a walk in the park to clear my mind.",
            "Whenever I feel stressed or tired after work, I often go for a walk in the park to clear my mind.",
            "Whenever I feel stressed or tired after work, I usually take a walk in the park to clear my mind.",
            "I usually go for a walk in the park to clear my mind whenever I feel stressed or tired after work."
        ],
        hints: ["clear my mind: đầu óc thư thái"],
        note: "Whenever đứng đầu câu thì đặt dấu phẩy sau mệnh đề thời gian."
    },
    {
        id: "cp-09",
        categoryLabel: "Childhood",
        vn: "Khi mình còn nhỏ, mình thường dành cả kỳ nghỉ hè ở quê với ông bà.",
        en: "When I was a child, I usually spent the whole summer holiday in the countryside with my grandparents.",
        accepted: [
            "When I was a kid, I usually spent the whole summer holiday in the countryside with my grandparents.",
            "When I was young, I usually spent the whole summer holiday in the countryside with my grandparents.",
            "When I was a child, I often spent the whole summer holiday in the countryside with my grandparents.",
            "When I was a child, I used to spend the whole summer holiday in the countryside with my grandparents.",
            "I usually spent the whole summer holiday in the countryside with my grandparents when I was a child."
        ],
        hints: ["the whole: cả / toàn bộ", "in the countryside: ở quê"],
        note: "Cả hai vế kể chuyện quá khứ nên dùng Quá khứ đơn (was — spent / used to spend)."
    },
    {
        id: "cp-11",
        categoryLabel: "Future Plans",
        vn: "Ngay khi tiết kiệm đủ tiền, mình sẽ đăng ký một khóa học nhiếp ảnh chuyên nghiệp.",
        en: "As soon as I save enough money, I will sign up for a professional photography course.",
        accepted: [
            "As soon as I save enough money, I will register for a professional photography course.",
            "As soon as I save enough money, I will enroll in a professional photography course.",
            "As soon as I save enough money, I will take a professional photography course.",
            "Once I save enough money, I will sign up for a professional photography course.",
            "I will sign up for a professional photography course as soon as I save enough money."
        ],
        hints: ["sign up for: đăng ký", "photography course: khóa nhiếp ảnh"],
        note: "Sau As soon as dùng Hiện tại đơn (save), còn 'will' đặt ở mệnh đề chính."
    },
    {
        id: "cp-12",
        categoryLabel: "Personal Growth",
        vn: "Mình đã trở nên tự tin hơn rất nhiều kể từ khi mình tham gia câu lạc bộ tiếng Anh ở trường đại học.",
        en: "I have become much more confident since I joined the English club at university.",
        accepted: [
            "I have become a lot more confident since I joined the English club at university.",
            "I have become much more confident ever since I joined the English club at university.",
            "I have become much more confident since I joined the English club at my university.",
            "Since I joined the English club at university, I have become much more confident."
        ],
        hints: ["confident (adj): tự tin"],
        note: "since ('kể từ khi') + Quá khứ đơn (joined); vế chính dùng Hiện tại hoàn thành (have become)."
    },

    // Điều kiện & nhượng bộ (4)
    {
        id: "cp-13",
        categoryLabel: "Weekend Plans",
        vn: "Nếu cuối tuần này thời tiết đẹp, mình và bạn bè sẽ đi dã ngoại bên bờ hồ.",
        en: "If the weather is nice this weekend, my friends and I will have a picnic by the lake.",
        accepted: [
            "If the weather is nice this weekend, my friends and I will go for a picnic by the lake.",
            "If the weather is good this weekend, my friends and I will have a picnic by the lake.",
            "If the weather is nice this weekend, my friends and I will have a picnic near the lake.",
            "My friends and I will have a picnic by the lake if the weather is nice this weekend."
        ],
        hints: ["have a picnic: đi dã ngoại", "by the lake: bên bờ hồ"],
        note: "Câu điều kiện loại 1: vế If chia Hiện tại đơn (is nice), không dùng 'will be'."
    },
    {
        id: "cp-15",
        categoryLabel: "Work-Life Balance",
        vn: "Trừ khi có việc thật sự khẩn cấp, mình không bao giờ kiểm tra email công việc vào dịp cuối tuần.",
        en: "Unless there is something really urgent, I never check work emails on weekends.",
        accepted: [
            "Unless there is something really urgent, I never check my work emails on weekends.",
            "Unless there is an urgent matter, I never check work emails on weekends.",
            "I never check work emails on weekends unless there is something really urgent.",
            "I never check my work emails on weekends unless there is something really urgent."
        ],
        hints: ["urgent (adj): khẩn cấp"],
        note: "Unless đã mang nghĩa phủ định nên động từ đi kèm chia khẳng định (there is); tính từ đứng sau something."
    },
    {
        id: "cp-16",
        categoryLabel: "Health & Fitness",
        vn: "Mặc dù công việc hiện tại khá bận rộn và áp lực, nhưng mình vẫn cố gắng tập thể dục ít nhất ba lần một tuần.",
        en: "Although my current job is quite busy and stressful, I still try to exercise at least three times a week.",
        accepted: [
            "Even though my current job is quite busy and stressful, I still try to exercise at least three times a week.",
            "Although my current job is quite busy and stressful, I still try to work out at least three times a week.",
            "Although my job is quite busy and stressful, I still try to exercise at least three times a week.",
            "I still try to exercise at least three times a week although my current job is quite busy and stressful."
        ],
        hints: ["stressful (adj): áp lực", "at least: ít nhất"],
        note: "Đã có Although đầu câu thì không thêm 'but'; có thể dùng 'still' để giữ nghĩa 'vẫn'."
    },
    {
        id: "cp-18",
        categoryLabel: "Comparison",
        vn: "Trong khi các thành phố lớn mang lại nhiều cơ hội việc làm tốt, thì cuộc sống ở nông thôn lại yên bình và đỡ tốn kém hơn.",
        en: "While big cities offer many good job opportunities, life in the countryside is more peaceful and less expensive.",
        accepted: [
            "Whereas big cities offer many good job opportunities, life in the countryside is more peaceful and less expensive.",
            "While big cities offer many good job opportunities, life in the countryside is more peaceful and cheaper.",
            "While large cities offer many good job opportunities, life in the countryside is more peaceful and less expensive.",
            "While big cities provide many good job opportunities, life in the countryside is more peaceful and less expensive."
        ],
        hints: ["job opportunities: cơ hội việc làm", "less expensive: đỡ tốn kém hơn"],
        note: "While / Whereas đầu câu dùng để đối chiếu 2 mặt, ngăn cách bằng dấu phẩy."
    },

    // Whether / If — 'liệu...' (4)
    {
        id: "cp-19",
        categoryLabel: "Daily Conversation",
        vn: "Mình vẫn chưa chắc liệu cuối tuần này mình có thể đến bữa tiệc sinh nhật của bạn được hay không.",
        en: "I am still not sure whether I can come to your birthday party this weekend.",
        accepted: [
            "I am still not sure if I can come to your birthday party this weekend.",
            "I am still not sure whether I can come to your birthday party this weekend or not.",
            "I am still not sure whether I can go to your birthday party this weekend.",
            "I am still not sure whether I can join your birthday party this weekend.",
            "I am still not sure whether I can attend your birthday party this weekend."
        ],
        hints: ["still not sure: vẫn chưa chắc"],
        note: "Sau not sure mang nghĩa 'liệu... hay không' dùng whether / if + S + V (không dùng that)."
    },
    {
        id: "cp-21",
        categoryLabel: "Weekend Plans",
        vn: "Điều đó còn tùy thuộc vào việc thứ Bảy tuần này mình có phải làm thêm giờ hay không.",
        en: "It depends on whether I have to work overtime this Saturday.",
        accepted: [
            "It depends on whether I have to work overtime at the office this Saturday.",
            "It depends on whether I have to work overtime at work this Saturday.",
            "It depends on whether I have to work overtime at my company this Saturday.",
            "It depends on whether I have to work overtime this Saturday or not."
        ],
        hints: ["depend on: tùy thuộc vào", "work overtime: làm thêm giờ"],
        note: "Sau giới từ (depends on) dùng whether thay vì if."
    },
    {
        id: "cp-22",
        categoryLabel: "Career",
        vn: "Hiện tại mình đang phân vân liệu mình nên tìm việc mới hay tiếp tục làm ở công ty hiện tại.",
        en: "I am currently wondering whether I should find a new job or continue working at my current company.",
        accepted: [
            "I am currently wondering whether I should look for a new job or continue working at my current company.",
            "I am currently thinking about whether I should find a new job or continue working at my current company.",
            "I am currently wondering if I should find a new job or continue working at my current company.",
            "I am currently wondering whether I should find a new job or keep working at my current company.",
            "I am currently wondering whether I should find a new job or stay at my current company."
        ],
        hints: ["currently (adv): hiện tại", "wonder (v): phân vân / tự hỏi"],
        note: "Khi có 2 phương án lựa chọn, dùng cặp whether ... or ... giữ câu rõ ý."
    },
    {
        id: "cp-24",
        categoryLabel: "Everyday Help",
        vn: "Bạn có thể kiểm tra giúp mình xem liệu hiệu sách đó có còn mở cửa vào tối Chủ nhật hay không?",
        en: "Could you check for me whether that bookstore is still open on Sunday evening?",
        accepted: [
            "Could you check for me if that bookstore is still open on Sunday evening?",
            "Can you check for me whether that bookstore is still open on Sunday evening?",
            "Could you check whether that bookstore is still open on Sunday evening?",
            "Could you check for me whether that bookshop is still open on Sunday evening?"
        ],
        hints: ["bookstore (n): hiệu sách"],
        note: "Không đảo 'is' lên trước 'that bookstore' — giữ nguyên trật tự S + V."
    },

    // Câu hỏi gián tiếp — Wh- + S + V (4)
    {
        id: "cp-25",
        categoryLabel: "Speaking Opener",
        vn: "Điều đó còn tùy thuộc vào việc mình có bao nhiêu thời gian rảnh và thời tiết vào cuối tuần như thế nào.",
        en: "It depends on how much free time I have and what the weather is like on the weekend.",
        accepted: [
            "It depends on how much free time I have and what the weather is like on weekends.",
            "It depends on how much free time I have and how the weather is on the weekend.",
            "That depends on how much free time I have and what the weather is like on the weekend."
        ],
        hints: ["what ... is like: ... như thế nào"],
        note: "Giữ trật tự khẳng định: how much free time I have và what the weather is like."
    },
    {
        id: "cp-26",
        categoryLabel: "Asking Politely",
        vn: "Bạn có thể cho mình biết khóa học giao tiếp tiếng Anh này kéo dài bao lâu và học phí là bao nhiêu được không?",
        en: "Could you tell me how long this English communication course lasts and how much the tuition fee is?",
        accepted: [
            "Could you please tell me how long this English communication course lasts and how much the tuition fee is?",
            "Can you tell me how long this English communication course lasts and how much the tuition fee is?",
            "Could you tell me how long this English communication course lasts and how much it costs?",
            "Could you tell me how long this English communication course is and how much the tuition fee is?"
        ],
        hints: ["last (v): kéo dài", "tuition fee: học phí"],
        note: "Phần hỏi nằm ở Could you tell me nên cả hai vế sau giữ nguyên S + V (this course lasts / the tuition fee is)."
    },
    {
        id: "cp-27",
        categoryLabel: "Directions",
        vn: "Xin lỗi, bạn có biết hiệu thuốc gần nhất nằm ở đâu và mấy giờ nó đóng cửa không?",
        en: "Excuse me, do you know where the nearest pharmacy is and what time it closes?",
        accepted: [
            "Excuse me, do you know where the nearest drugstore is and what time it closes?",
            "Excuse me, do you know where the closest pharmacy is and what time it closes?",
            "Excuse me, do you know where the nearest pharmacy is and when it closes?"
        ],
        hints: ["pharmacy (n): hiệu thuốc"],
        note: "Bỏ trợ động từ does và giữ S + V: where the nearest pharmacy is / what time it closes."
    },
    {
        id: "cp-28",
        categoryLabel: "Tech Issue",
        vn: "Mình thực sự không hiểu tại sao dạo này máy tính xách tay của mình lại chạy chậm như vậy.",
        en: "I really do not understand why my laptop is running so slowly these days.",
        accepted: [
            "I really do not understand why my laptop runs so slowly these days.",
            "I really do not know why my laptop is running so slowly these days.",
            "I really do not understand why my laptop is running so slowly lately.",
            "I really do not understand why my laptop is working so slowly these days."
        ],
        hints: ["these days: dạo này"],
        note: "Sau why viết thẳng chủ ngữ rồi đến động từ (my laptop is running / runs), không đảo is/does."
    }
];

// --- TIÊU ĐỀ SECTION GỌN ---
const CauPhucHeading = ({ step, title, subtitle }) => (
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

// --- PHẦN 3: THẺ BÀI TẬP ---
const CauPhucPracticeCard = ({ item, index }) => {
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
        if (cauPhucIsMatch(answer, item)) {
            setStatus("correct");
            setErrorType("none");
        } else {
            setStatus("wrong");
            setErrorType(cauPhucDetectErrorType(answer));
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
                    rows={2}
                    placeholder="Viết câu tiếng Anh..."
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

                {isWrong && errorType === "double_conjunction_although_but" && (
                    <p className="text-xs text-[#b91c1c]">
                        Thừa từ nối: đã dùng Although / Even though thì không thêm &apos;but&apos;.
                    </p>
                )}

                {isWrong && errorType === "double_conjunction_because_so" && (
                    <p className="text-xs text-[#b91c1c]">
                        Thừa từ nối: chỉ dùng Because / Since hoặc so, không dùng cả hai trong một câu.
                    </p>
                )}

                {isWrong && errorType === "will_in_time_or_if_clause" && (
                    <p className="text-xs text-[#b45309]">
                        Không dùng &apos;will&apos; ngay sau if / when / as soon as. Chia Hiện tại đơn ở vế đó.
                    </p>
                )}

                {isWrong && errorType === "inverted_indirect_question" && (
                    <p className="text-xs text-[#b91c1c]">
                        Không đảo trợ động từ sau whether / if / từ để hỏi. Giữ nguyên trật tự S + V.
                    </p>
                )}

                {isWrong && errorType === "general" && (
                    <p className="text-xs text-[#b91c1c]">
                        Chưa đúng. Kiểm tra lại từ nối, thì động từ và trật tự từ.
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
const LessonCauPhuc = () => {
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
                    Câu Phức (Complex Sentences)
                </h1>
                <p className="mt-1.5 text-sm text-[#475569]">
                    Cách nối mệnh đề chính và mệnh đề phụ, whether / if, câu hỏi gián tiếp và 20 câu luyện viết.
                </p>
            </header>

            {/* PHẦN 1: CÁCH HÌNH THÀNH & 4 LƯU Ý */}
            <section>
                <CauPhucHeading
                    step="01"
                    title="Cách ghép và 4 lưu ý thường gặp"
                    subtitle="1 mệnh đề chính + 1 mệnh đề phụ (bắt đầu bằng because, when, if, although, whether, Wh-)."
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-bold uppercase tracking-wide text-[#475569] mb-2">
                                Mệnh đề phụ đứng sau · Không dấu phẩy
                            </div>
                            <div className="font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1.5 inline-block mb-2">
                                S1 + V1 + từ nối + S2 + V2
                            </div>
                        </div>
                        <p className="mt-2 pt-2.5 border-t border-[#e6e3da] text-sm text-[#0f172a]">
                            I am not sure <strong className="font-semibold text-[#2563eb]">whether I can come</strong> this weekend.
                        </p>
                    </div>

                    <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-bold uppercase tracking-wide text-[#475569] mb-2">
                                Mệnh đề phụ đứng đầu · Có dấu phẩy
                            </div>
                            <div className="font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1.5 inline-block mb-2">
                                Từ nối + S1 + V1 , S2 + V2
                            </div>
                        </div>
                        <p className="mt-2 pt-2.5 border-t border-[#e6e3da] text-sm text-[#0f172a]">
                            <strong className="font-semibold text-[#2563eb]">When I feel tired,</strong> I go for a walk in the park.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {CAU_PHUC_CRITICAL_NOTES.map((item) => (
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

            {/* PHẦN 2: 6 MẪU CÂU THƯỜNG DÙNG */}
            <section>
                <CauPhucHeading
                    step="02"
                    title="6 mẫu câu thường dùng"
                    subtitle="Áp dụng trực tiếp vào hội thoại hằng ngày và Speaking."
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {CAU_PHUC_CORE_PATTERNS.map((pat) => (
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
                            <p className="mt-3 pt-2.5 border-t border-[#e6e3da] text-sm text-[#0f172a]">
                                {pat.exampleLeft}
                                <strong className="font-semibold text-[#2563eb]">{pat.exampleKey}</strong>
                                {pat.exampleRight}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* PHẦN 3: LUYỆN VIẾT 20 CÂU */}
            <section>
                <CauPhucHeading
                    step="03"
                    title="Luyện viết câu phức (20 câu)"
                    subtitle="Tự dịch trước; chỉ bấm Gợi ý khi quên từ vựng khó."
                />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {CAU_PHUC_SPEAKING_ITEMS.map((item, idx) => (
                        <CauPhucPracticeCard key={item.id} item={item} index={idx} />
                    ))}
                </div>
            </section>
        </div>
    );
};

const LessonVietCau = LessonCauPhuc;
