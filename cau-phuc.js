// ==========================================
// BÀI HỌC: CÂU PHỨC (COMPLEX SENTENCES)
// Tổng hợp ngắn gọn cách hình thành câu phức + 4 lưu ý sống còn + 6 mẫu câu cốt lõi (bao gồm Whether & Câu hỏi gián tiếp) + 30 câu giao tiếp & Speaking
// ==========================================

// ==========================================
// HỆ THỐNG CHUẨN HÓA & CHẤM BÀI DỊCH CÂU PHỨC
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
    "cp-05": [
        [/\benglish\s+speaking\s+skills\b/g, "english communication skills"],
        [/\bcommunication\s+skills\s+in\s+english\b/g, "english communication skills"],
        [/\b(since|as)\b/g, "because"],
        [/\bwould\s+like\s+to\b/g, "want to"],
        [/\bwork\s+(at|in)\b/g, "work for"],
        [/\ban\s+international\b/g, "a multinational"],
        [/\bcorporation\b/g, "company"]
    ],
    "cp-06": [
        [/\b(really\s+)?(love|enjoy|like)\s+reading\b/g, "like reading"],
        [/\blike\s+to\s+read\b/g, "like reading"],
        [/\bon\s+a\s+tablet\b/g, "on my tablet"],
        [/\b(since|as)\b/g, "because"],
        [/\b(bring|take)\s+hundreds\b/g, "carry hundreds"],
        [/\bbooks\s+anywhere\b/g, "books with me anywhere"],
        [/\beverywhere\b/g, "anywhere"]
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
    "cp-08": [
        [/\boften\b/g, "usually"],
        [/\bwhen\b/g, "while"],
        [/\bwhile\s+(i\s+am\s+taking\s+the\s+bus|i\s+am\s+on\s+the\s+bus|i\s+go\s+by\s+bus|taking\s+the\s+bus)\b/g, "while i take the bus"],
        [/\bin\s+the\s+morning\b/g, "every morning"]
    ],
    "cp-09": [
        [/\ba\s+(kid|little\s+kid)\b/g, "a child"],
        [/\bwhen\s+i\s+was\s+(young|little)\b/g, "when i was a child"],
        [/\b(often\s+spent|used\s+to\s+spend)\b/g, "usually spent"],
        [/\b(my\s+whole|my\s+entire|the\s+entire|all\s+of\s+my)\b/g, "the whole"],
        [/\bsummer\s+vacation\b/g, "summer holiday"]
    ],
    "cp-10": [
        [/^before\s+(going\s+to\s+bed|going\s+to\s+sleep|i\s+go\s+to\s+sleep)\b/g, "before i go to bed"],
        [/\bmy\s+work\s+schedule\b/g, "my schedule"],
        [/\bfor\s+tomorrow\b/g, "for the next day"],
        [/\bsome\s+pages\b/g, "a few pages"],
        [/\ba\s+few\s+pages\s*$/g, "a few pages of a book"]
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
    "cp-14": [
        [/\bpractise\b/g, "practice"],
        [/\bpractice\s+communicating\b/g, "practice speaking"],
        [/\binstead\s+of\s+just\b/g, "instead of only"],
        [/\bstudying\s+grammar\b/g, "learning grammar"]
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
    "cp-17": [
        [/^i\s+(really\s+like|really\s+love)\b/g, "i really enjoy"],
        [/\bworking\s+in\b/g, "working at"],
        [/\bsmall\s+cafe\b/g, "small coffee shop"],
        [/\b(although|though)\b/g, "even though"],
        [/\ba\s+little\b/g, "a bit"],
        [/\bexpensive\b/g, "pricey"]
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
    "cp-20": [
        [/^i\s+am\s+wondering\b/g, "i wonder"],
        [/\bif\s+you\b/g, "whether you"],
        [/\byou\s+can\b/g, "you could"],
        [/\bemail\s+me\b/g, "send me"],
        [/\b(the\s+documents\s+for\s+the\s+meeting|the\s+meeting\s+materials)\b/g, "the meeting documents"],
        [/\bby\s+friday\s+afternoon\b/g, "before friday afternoon"]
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
    "cp-23": [
        [/^i\s+want\s+to\s+know\b/g, "i would like to know"],
        [/\bif\s+the\b/g, "whether the"],
        [/\b(hotel\s+room\s+price|room\s+rate|hotel\s+room\s+rate)\b/g, "room price"],
        [/\bfor\s+two\s+people\s+or\s+not\b/g, "for two people"],
        [/\bfor\s+two\s*$/g, "for two people"]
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
    ],
    "cp-29": [
        [/\bi\s+was\s+when\b/g, "i felt when"],
        [/\bi\s+got\s+my\b/g, "i received my"],
        [/\bmy\s+first\s+(salary|paycheck)\b/g, "my first monthly salary"]
    ],
    "cp-30": [
        [/^let\s+me\s+know\b/g, "please let me know"],
        [/^please\s+tell\s+me\b/g, "please let me know"],
        [/\bwhen\s+you\b/g, "what time you"],
        [/\byou\s+(will\s+arrive|get\s+to|reach)\b/g, "you arrive"],
        [/\barrive\s+the\s+airport\b/g, "arrive at the airport"],
        [/\bso\s+i\s+can\b/g, "so that i can"]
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

// Phát hiện 4 lỗi kinh điển khi học sinh dịch câu phức từ tiếng Việt sang tiếng Anh
const cauPhucDetectErrorType = (rawAnswer) => {
    const text = String(rawAnswer || "").trim();
    if (!text) return "none";

    // 1. Lỗi dùng cả "Although / Even though / Though ... but ..."
    if (/\b(although|even\s+though|though)\b[^.?!]+,\s*but\b/i.test(text) || /\b(although|even\s+though|though)\b[^.?!]+\bbut\b/i.test(text)) {
        return "double_conjunction_although_but";
    }

    // 2. Lỗi dùng cả "Because / Since / As ... so ..."
    if (/\b(because|since|as)\b[^.?!]+,\s*so\b/i.test(text) || /\b(because|since)\b[^.?!]+\bso\s+(i|you|we|they|he|she|it|my|the|people)\b/i.test(text)) {
        return "double_conjunction_because_so";
    }

    // 3. Lỗi dùng "will" ngay trong mệnh đề thời gian / điều kiện (If / When / Whenever / As soon as / Before / After / Unless)
    if (/\b(if|when|whenever|as\s+soon\s+as|once|before|after|unless)\s+(i|you|we|they|he|she|it|the\s+weather|my\s+[a-z]+)\s+(will|won't|will\s+not)\b/i.test(text)) {
        return "will_in_time_or_if_clause";
    }

    // 4. Lỗi đảo trợ động từ trong câu hỏi gián tiếp / mệnh đề danh từ (bao gồm cả whether/if và Wh-words)
    if (/\b(tell\s+me|let\s+me\s+know|wonder|wondering|not\s+sure|don't\s+know|do\s+not\s+know|do\s+you\s+know|understand|remember|check(\s+for\s+me)?|depends\s+on|thinking\s+about)\s+(whether|if|what(\s+time)?|where|when|why|how(\s+long|\s+much|\s+many|\s+often)?)\s+(do|does|did|is|are|was|were|can|could|will|would|should)\s+(i|you|we|they|he|she|it|this|that|the|my|your|a|an)\b/i.test(text)) {
        return "inverted_indirect_question";
    }

    return "general";
};

// ==========================================
// DỮ LIỆU LÝ THUYẾT: 4 LƯU Ý SỐNG CÒN & 6 MẪU CÂU PHỨC CỐT LÕI
// ==========================================

const CAU_PHUC_CRITICAL_NOTES = [
    {
        num: "Lưu ý 01",
        title: "Tuyệt đối KHÔNG dùng cặp 'Although ... but' hay 'Because ... so'",
        desc: "Tiếng Việt hay nói 'Mặc dù... nhưng...' hoặc 'Bởi vì... nên...', nhưng tiếng Anh chỉ cho phép dùng 01 từ nối duy nhất để nối 2 mệnh đề.",
        wrong: "Although my job is stressful, but I still enjoy it.",
        right: "Although my job is stressful, I still enjoy it."
    },
    {
        num: "Lưu ý 02",
        title: "Quy tắc dấu phẩy theo vị trí Mệnh đề phụ",
        desc: "Khi Mệnh đề phụ đứng ĐẦU câu → BẮT BUỘC có dấu phẩy (,) ngăn cách. Khi Mệnh đề phụ đứng SAU mệnh đề chính → KHÔNG cần dấu phẩy.",
        wrong: "When I feel tired I usually listen to soft music.",
        right: "When I feel tired, I usually listen to soft music."
    },
    {
        num: "Lưu ý 03",
        title: "KHÔNG dùng 'will' trong mệnh đề If / When / As soon as",
        desc: "Dù nói về chuyện tương lai, mệnh đề đi ngay sau if, unless, when, as soon as, before, after luôn chia Hiện tại đơn; từ 'will' nằm ở mệnh đề chính.",
        wrong: "As soon as I will save enough money, I will travel abroad.",
        right: "As soon as I save enough money, I will travel abroad."
    },
    {
        num: "Lưu ý 04",
        title: "Sau 'Whether / If' & Câu hỏi gián tiếp luôn giữ trật tự S + V",
        desc: "Khi dùng 'whether/if' (liệu...) hoặc từ để hỏi (where, what time, how long, how much, why...) nối giữa câu, tuyệt đối KHÔNG đảo trợ động từ lên trước chủ ngữ.",
        wrong: "Do you know where is the nearest pharmacy?",
        right: "Do you know where the nearest pharmacy is?"
    }
];

const CAU_PHUC_CORE_PATTERNS = [
    {
        id: "reason",
        badge: "Mẫu 1 • Giải thích lý do",
        connectors: "because / since / as",
        badgeClass: "bg-amber-500/20 text-amber-300 border-amber-400/30",
        formula: ["S1 + V1 (Ý chính)", "because / since", "S2 + V2 (Lý do)"],
        usage: "Dùng liên tục trong Speaking Part 1 & 3 để tự động giải thích 'Vì sao?' cho sở thích, thói quen hoặc quan điểm cá nhân.",
        exampleEn: "I prefer shopping online <strong class='text-amber-300'>because</strong> it helps me save a lot of time and effort.",
        exampleVn: "Mình thích mua sắm trực tuyến hơn vì nó giúp mình tiết kiệm rất nhiều thời gian và công sức."
    },
    {
        id: "time",
        badge: "Mẫu 2 • Thời gian & Hoàn cảnh",
        connectors: "when / whenever / while / before / as soon as",
        badgeClass: "bg-sky-500/20 text-sky-300 border-sky-400/30",
        formula: ["When / Whenever + S1 + V1,", "S2 + V2 (Thói quen / Hành động)"],
        usage: "Mở đầu câu trả lời bằng hoàn cảnh thời gian ('Mỗi khi căng thẳng...', 'Khi còn nhỏ...', 'Ngay khi hoàn thành...') để câu nói có chiều sâu.",
        exampleEn: "<strong class='text-sky-300'>Whenever</strong> I feel stressed after work, I usually go for a walk in the park to clear my mind.",
        exampleVn: "Mỗi khi cảm thấy căng thẳng sau giờ làm, mình thường đi dạo ở công viên để đầu óc thư thái."
    },
    {
        id: "condition",
        badge: "Mẫu 3 • Điều kiện thực tế",
        connectors: "if / unless",
        badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
        formula: ["If / Unless + S1 + V (hiện tại),", "S2 + will / can / should + Vo"],
        usage: "Đưa ra giả định thực tế ('Nếu cuối tuần trời đẹp...', 'Trừ khi có việc gấp...') giúp mở rộng câu trả lời Speaking một cách tự nhiên.",
        exampleEn: "<strong class='text-emerald-300'>If</strong> the weather is nice this weekend, my friends and I will have a picnic by the lake.",
        exampleVn: "Nếu cuối tuần này thời tiết đẹp, mình và bạn bè sẽ đi dã ngoại bên bờ hồ."
    },
    {
        id: "contrast",
        badge: "Mẫu 4 • Nhượng bộ 2 chiều",
        connectors: "although / even though / while",
        badgeClass: "bg-rose-500/20 text-rose-300 border-rose-400/30",
        formula: ["Although / Even though + S1 + V1,", "S2 + V2 (Không có 'but'!)"],
        usage: "Thể hiện tư duy 2 mặt sắc sảo ('Mặc dù công việc bận nhưng...', 'Mình rất thích quán đó dù giá hơi cao...').",
        exampleEn: "<strong class='text-rose-300'>Although</strong> my job is pretty busy and stressful, I still try to exercise three times a week.",
        exampleVn: "Mặc dù công việc khá bận và áp lực, mình vẫn cố gắng tập thể dục ba lần một tuần."
    },
    {
        id: "whether_clause",
        badge: "Mẫu 5 • Cấu trúc Whether / If ('Liệu...')",
        connectors: "whether / if + S + V (... or not)",
        badgeClass: "bg-violet-500/20 text-violet-300 border-violet-400/30",
        formula: ["I wonder / I'm not sure / It depends on", "whether / if", "S + V (+ or not)"],
        usage: "Diễn tả sự phân vân, chưa chắc chắn hoặc hỏi lịch sự mang nghĩa 'liệu ... (có ... hay không)'. Lưu ý: Sau giới từ (như 'depends on / thinking about') chỉ dùng 'whether'.",
        exampleEn: "I am still not sure <strong class='text-violet-300'>whether</strong> I can come to your birthday party this weekend.",
        exampleVn: "Mình vẫn chưa chắc liệu cuối tuần này mình có thể đến bữa tiệc sinh nhật của bạn được hay không."
    },
    {
        id: "indirect_question",
        badge: "Mẫu 6 • Câu hỏi gián tiếp (Wh- + S + V)",
        connectors: "where / what time / how long / how much / why + S + V",
        badgeClass: "bg-teal-500/20 text-teal-300 border-teal-400/30",
        formula: ["Could you tell me / Do you know / I don't understand", "Từ để hỏi (Wh-)", "S + V (Không đảo ngữ!)"],
        usage: "Dùng để hỏi thông tin lịch sự trong giao tiếp hoặc lồng câu hỏi vào câu nói ('Bạn có biết ... ở đâu không?', 'Điều đó tùy thuộc vào việc...'). Giữ nguyên trật tự S + V.",
        exampleEn: "Excuse me, do you know <strong class='text-teal-300'>where the nearest pharmacy is</strong> and <strong class='text-teal-300'>what time it closes</strong>?",
        exampleVn: "Xin lỗi, bạn có biết hiệu thuốc gần nhất nằm ở đâu và mấy giờ nó đóng cửa không?"
    }
];

const CAU_PHUC_FILTER_TABS = [
    { id: "all", label: "Tất cả (30 câu)" },
    { id: "reason_opinion", label: "Lý do & Quan điểm (6)" },
    { id: "time_habit", label: "Thời gian & Thói quen (6)" },
    { id: "condition_contrast", label: "Điều kiện & Nhượng bộ (6)" },
    { id: "whether_clause", label: "Whether / If - 'Liệu...' (6)" },
    { id: "indirect_question", label: "Câu hỏi gián tiếp (6)" }
];

// ==========================================
// DỮ LIỆU 30 CÂU PHỨC GIAO TIẾP & SPEAKING CHỌN LỌC
// ==========================================

const CAU_PHUC_SPEAKING_ITEMS = [
    // --- NHÓM 1: LÝ DO & QUAN ĐIỂM TRONG GIAO TIẾP / SPEAKING (6 CÂU) ---
    {
        id: "cp-01",
        category: "reason_opinion",
        categoryLabel: "Speaking • Online Shopping",
        focus: "Nối lý do bằng because / since",
        isTrap: false,
        vn: "Mình thích mua sắm trực tuyến hơn vì nó giúp mình tiết kiệm rất nhiều thời gian và công sức.",
        en: "I prefer shopping online because it helps me save a lot of time and effort.",
        accepted: [
            "I prefer shopping online because it saves me a lot of time and effort.",
            "I prefer online shopping because it helps me save a lot of time and effort.",
            "I prefer online shopping because it saves me a lot of time and effort.",
            "I prefer shopping online since it helps me save a lot of time and effort.",
            "I prefer to shop online because it helps me save a lot of time and effort."
        ],
        frame: "I prefer + V-ing / N + because + it + helps me save + a lot of time and effort",
        hints: [
            "prefer shopping online: thích mua sắm trực tuyến hơn",
            "because / since: vì",
            "help me save / save me: giúp mình tiết kiệm",
            "a lot of time and effort: rất nhiều thời gian và công sức"
        ],
        breakdown: "[Mệnh đề chính: I prefer shopping online] + [Mệnh đề phụ chỉ lý do: because it helps me save a lot of time and effort]",
        note: "Khi mệnh đề 'because' đứng sau mệnh đề chính, bạn nối liền mạch mà KHÔNG cần đặt dấu phẩy trước 'because'."
    },
    {
        id: "cp-02",
        category: "reason_opinion",
        categoryLabel: "Speaking • Daily Commute",
        focus: "Bẫy 'Vì... nên...' (Không dùng so)",
        isTrap: true,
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
        frame: "Since / Because + my workplace is quite far from home, I + have to get up early + every morning + to avoid traffic jams",
        hints: [
            "Since / Because: vì (Đầu câu — KHÔNG dùng thêm 'so' ở vế sau!)",
            "my workplace / office: chỗ làm của mình",
            "quite far from home: khá xa nhà",
            "have to get up early: phải dậy sớm",
            "to avoid traffic jams: để tránh kẹt xe"
        ],
        breakdown: "[Mệnh đề phụ đứng đầu: Since my workplace is quite far from home] + [,] + [Mệnh đề chính: I have to get up early every morning to avoid traffic jams]",
        note: "Dùng 'Since' hoặc 'Because' ở đầu câu để nhấn mạnh lý do đã biết; nhớ đặt dấu phẩy ngăn cách 2 vế và tuyệt đối không thêm 'so' trước 'I have to'."
    },
    {
        id: "cp-03",
        category: "reason_opinion",
        categoryLabel: "Speaking • Hometown & Living",
        focus: "Nêu quan điểm I think (that) + because",
        isTrap: false,
        vn: "Mình nghĩ rằng sống ở một thành phố nhỏ thì thoải mái hơn vì chi phí sinh hoạt thấp và không khí trong lành.",
        en: "I think that living in a small city is more comfortable because the cost of living is low and the air is fresh.",
        accepted: [
            "I think living in a small city is more comfortable because the cost of living is low and the air is fresh.",
            "I think that living in a small town is more comfortable because the cost of living is low and the air is fresh.",
            "I think living in a small town is more comfortable because the cost of living is low and the air is fresh.",
            "I think that living in a small city is more relaxing because the cost of living is low and the air is fresh."
        ],
        frame: "I think (that) + living in a small city + is more comfortable + because + S + V",
        hints: [
            "I think (that): mình nghĩ rằng",
            "living in a small city: việc sống ở một thành phố nhỏ (V-ing làm chủ ngữ)",
            "more comfortable: thoải mái hơn",
            "the cost of living is low: chi phí sinh hoạt thấp",
            "the air is fresh: không khí trong lành"
        ],
        breakdown: "[Mệnh đề mở đầu: I think (that)] + [Mệnh đề danh từ: living in a small city is more comfortable] + [Mệnh đề lý do: because the cost of living is low and the air is fresh]",
        note: "Trong giao tiếp và Speaking, bạn có thể giữ hoặc lược bỏ từ 'that' sau 'I think' đều hoàn toàn đúng và tự nhiên."
    },
    {
        id: "cp-04",
        category: "reason_opinion",
        categoryLabel: "Speaking • Food & Health",
        focus: "Nối lý do bằng because",
        isTrap: false,
        vn: "Mình hiếm khi ăn đồ ăn nhanh vì nó chứa quá nhiều dầu mỡ và không tốt cho sức khỏe.",
        en: "I rarely eat fast food because it contains too much oil and is not good for my health.",
        accepted: [
            "I rarely eat fast food because it contains too much oil and it is not good for my health.",
            "I rarely eat fast food because it contains too much grease and is not good for my health.",
            "I rarely eat junk food because it contains too much oil and is not good for my health.",
            "I seldom eat fast food because it contains too much oil and is not good for my health.",
            "I rarely eat fast food because it has too much oil and is bad for my health."
        ],
        frame: "I rarely eat fast food + because + it + contains too much oil + and + is not good for my health",
        hints: [
            "rarely / seldom eat fast food: hiếm khi ăn đồ ăn nhanh",
            "contain too much oil / grease: chứa quá nhiều dầu mỡ",
            "not good / bad for my health: không tốt cho sức khỏe"
        ],
        breakdown: "[Mệnh đề chính: I rarely eat fast food] + [Mệnh đề phụ: because it contains too much oil and is not good for my health]",
        note: "Chủ ngữ của mệnh đề phụ là 'it' (thay cho 'fast food' - không đếm được) nên cả hai động từ 'contains' và 'is' đều chia ở ngôi thứ 3 số ít."
    },
    {
        id: "cp-05",
        category: "reason_opinion",
        categoryLabel: "Speaking • Learning English",
        focus: "Nối mục tiêu & lý do với because",
        isTrap: false,
        vn: "Mình đang cố gắng cải thiện kỹ năng giao tiếp tiếng Anh vì mình muốn làm việc cho một công ty đa quốc gia.",
        en: "I am trying to improve my English communication skills because I want to work for a multinational company.",
        accepted: [
            "I am trying to improve my English speaking skills because I want to work for a multinational company.",
            "I am trying to improve my English communication skills because I would like to work for a multinational company.",
            "I am trying to improve my English communication skills because I want to work for an international company.",
            "I am trying to improve my English communication skills since I want to work for a multinational company."
        ],
        frame: "I am trying to improve + Cụm DT + because + I want to work for + a multinational company",
        hints: [
            "try to improve: cố gắng cải thiện",
            "English communication skills: kỹ năng giao tiếp tiếng Anh",
            "work for a multinational company: làm việc cho một công ty đa quốc gia"
        ],
        breakdown: "[Mệnh đề chính: I am trying to improve my English communication skills] + [Mệnh đề phụ: because I want to work for a multinational company]",
        note: "Câu này là câu trả lời mẫu cực kỳ ăn điểm cho chủ đề Work / Study & Learning English trong IELTS / VSTEP Speaking Part 1."
    },
    {
        id: "cp-06",
        category: "reason_opinion",
        categoryLabel: "Speaking • Reading Habits",
        focus: "Giải thích tiện ích bằng because",
        isTrap: false,
        vn: "Mình thích đọc sách điện tử trên máy tính bảng vì mình có thể mang theo hàng trăm cuốn sách đi bất cứ đâu.",
        en: "I like reading e-books on my tablet because I can carry hundreds of books with me anywhere.",
        accepted: [
            "I like reading e-books on my tablet because I can carry hundreds of books anywhere.",
            "I enjoy reading e-books on my tablet because I can carry hundreds of books with me anywhere.",
            "I love reading e-books on my tablet because I can bring hundreds of books with me anywhere.",
            "I like reading e-books on my tablet because I can take hundreds of books with me anywhere."
        ],
        frame: "I like reading e-books on my tablet + because + I can carry + hundreds of books + (with me) anywhere",
        hints: [
            "read e-books on my tablet: đọc sách điện tử trên máy tính bảng",
            "carry / bring / take: mang theo",
            "hundreds of books: hàng trăm cuốn sách",
            "anywhere: bất cứ đâu"
        ],
        breakdown: "[Mệnh đề chính: I like reading e-books on my tablet] + [Mệnh đề phụ: because I can carry hundreds of books with me anywhere]",
        note: "Lưu ý cấu trúc số lượng ước chừng: 'hundreds of + Danh từ số nhiều' (hàng trăm cuốn sách)."
    },

    // --- NHÓM 2: THỜI GIAN & THÓI QUEN THEO HOÀN CẢNH (6 CÂU) ---
    {
        id: "cp-07",
        category: "time_habit",
        categoryLabel: "Speaking • Stress & Relaxation",
        focus: "Whenever / When đứng đầu + dấu phẩy",
        isTrap: false,
        vn: "Mỗi khi cảm thấy căng thẳng hay mệt mỏi sau giờ làm, mình thường đi dạo ở công viên để đầu óc thư thái.",
        en: "Whenever I feel stressed or tired after work, I usually go for a walk in the park to clear my mind.",
        accepted: [
            "When I feel stressed or tired after work, I usually go for a walk in the park to clear my mind.",
            "Whenever I feel stressed or tired after work, I often go for a walk in the park to clear my mind.",
            "Whenever I feel stressed or tired after work, I usually take a walk in the park to clear my mind.",
            "I usually go for a walk in the park to clear my mind whenever I feel stressed or tired after work."
        ],
        frame: "Whenever / When + I feel stressed or tired after work, I usually + go for a walk in the park + to clear my mind",
        hints: [
            "Whenever / When: mỗi khi / khi",
            "feel stressed or tired after work: cảm thấy căng thẳng hay mệt mỏi sau giờ làm",
            "go for a walk / take a walk: đi dạo",
            "to clear my mind: để đầu óc thư thái"
        ],
        breakdown: "[Mệnh đề thời gian: Whenever I feel stressed or tired after work] + [,] + [Mệnh đề chính: I usually go for a walk in the park to clear my mind]",
        note: "Cụm 'to clear my mind' (giúp đầu óc thư thái, nhẹ nhõm) là collocation cực kỳ tự nhiên của người bản xứ khi nói về cách giải tỏa căng thẳng."
    },
    {
        id: "cp-08",
        category: "time_habit",
        categoryLabel: "Speaking • Morning Routine",
        focus: "Nối 2 hành động song song với while",
        isTrap: false,
        vn: "Mình thường nghe podcast tiếng Anh trong lúc mình đi xe buýt đến trường vào mỗi buổi sáng.",
        en: "I usually listen to English podcasts while I take the bus to school every morning.",
        accepted: [
            "I usually listen to English podcasts while I am on the bus to school every morning.",
            "I usually listen to English podcasts while I am taking the bus to school every morning.",
            "I usually listen to English podcasts while taking the bus to school every morning.",
            "I often listen to English podcasts while I take the bus to school every morning."
        ],
        frame: "I usually listen to English podcasts + while + I take the bus to school + every morning",
        hints: [
            "listen to English podcasts: nghe podcast tiếng Anh",
            "while: trong lúc / trong khi",
            "take the bus / be on the bus to school: đi xe buýt đến trường"
        ],
        breakdown: "[Mệnh đề chính: I usually listen to English podcasts] + [Mệnh đề thời gian: while I take the bus to school every morning]",
        note: "Khi 2 mệnh đề có cùng chủ ngữ ('I'), ngoài việc viết đầy đủ 'while I take the bus', người bản xứ cũng rất hay rút gọn thành 'while taking the bus'."
    },
    {
        id: "cp-09",
        category: "time_habit",
        categoryLabel: "Speaking • Childhood Memories",
        focus: "Kể kỷ niệm quá khứ với When + V2/ed",
        isTrap: false,
        vn: "Khi mình còn nhỏ, mình thường dành cả kỳ nghỉ hè ở quê với ông bà.",
        en: "When I was a child, I usually spent the whole summer holiday in the countryside with my grandparents.",
        accepted: [
            "When I was a kid, I usually spent the whole summer holiday in the countryside with my grandparents.",
            "When I was young, I usually spent the whole summer holiday in the countryside with my grandparents.",
            "When I was a child, I often spent the whole summer holiday in the countryside with my grandparents.",
            "When I was a child, I used to spend the whole summer holiday in the countryside with my grandparents.",
            "I usually spent the whole summer holiday in the countryside with my grandparents when I was a child."
        ],
        frame: "When I was a child, I usually spent + the whole summer holiday + in the countryside + with my grandparents",
        hints: [
            "When I was a child / kid: khi mình còn nhỏ",
            "spent (quá khứ của spend) / used to spend: đã thường dành",
            "the whole summer holiday / vacation: cả kỳ nghỉ hè",
            "in the countryside: ở quê"
        ],
        breakdown: "[Mệnh đề thời gian (Quá khứ): When I was a child] + [,] + [Mệnh đề chính (Quá khứ): I usually spent the whole summer holiday in the countryside with my grandparents]",
        note: "Khi mở đầu bằng 'When I was a child,' cả 2 mệnh đề đều kể về thói quen trong quá khứ nên nhớ lùi động từ về Quá khứ đơn ('was' - 'spent' hoặc 'used to spend')."
    },
    {
        id: "cp-10",
        category: "time_habit",
        categoryLabel: "Speaking • Evening Routine",
        focus: "Mệnh đề thời gian với Before",
        isTrap: false,
        vn: "Trước khi đi ngủ, mình luôn kiểm tra lịch làm việc cho ngày hôm sau và đọc vài trang sách.",
        en: "Before I go to bed, I always check my schedule for the next day and read a few pages of a book.",
        accepted: [
            "Before going to bed, I always check my schedule for the next day and read a few pages of a book.",
            "Before I go to sleep, I always check my schedule for the next day and read a few pages of a book.",
            "Before I go to bed, I always check my work schedule for the next day and read a few pages of a book.",
            "I always check my schedule for the next day and read a few pages of a book before I go to bed."
        ],
        frame: "Before I go to bed, I always + check my schedule for the next day + and + read a few pages of a book",
        hints: [
            "Before I go to bed / Before going to bed: trước khi đi ngủ",
            "check my (work) schedule: kiểm tra lịch làm việc",
            "for the next day / for tomorrow: cho ngày hôm sau",
            "read a few pages of a book: đọc vài trang sách"
        ],
        breakdown: "[Mệnh đề thời gian: Before I go to bed] + [,] + [Mệnh đề chính: I always check my schedule for the next day and read a few pages of a book]",
        note: "Sau 'Before' bạn có thể dùng mệnh đề đầy đủ 'Before I go to bed' hoặc rút gọn thành cụm V-ing 'Before going to bed' khi cùng chủ ngữ."
    },
    {
        id: "cp-11",
        category: "time_habit",
        categoryLabel: "Speaking • Future Plans",
        focus: "Bẫy thì: Không dùng will sau As soon as",
        isTrap: true,
        vn: "Ngay khi tiết kiệm đủ tiền, mình sẽ đăng ký một khóa học nhiếp ảnh chuyên nghiệp.",
        en: "As soon as I save enough money, I will sign up for a professional photography course.",
        accepted: [
            "As soon as I save enough money, I will register for a professional photography course.",
            "As soon as I save enough money, I will enroll in a professional photography course.",
            "As soon as I save enough money, I will take a professional photography course.",
            "Once I save enough money, I will sign up for a professional photography course.",
            "I will sign up for a professional photography course as soon as I save enough money."
        ],
        frame: "As soon as + I save enough money (Hiện tại đơn), I + will sign up for + a professional photography course",
        hints: [
            "As soon as / Once: ngay khi (KHÔNG dùng 'will' ở vế này!)",
            "save enough money: tiết kiệm đủ tiền",
            "sign up for / register for: đăng ký",
            "a professional photography course: một khóa học nhiếp ảnh chuyên nghiệp"
        ],
        breakdown: "[Mệnh đề thời gian (Hiện tại đơn): As soon as I save enough money] + [,] + [Mệnh đề chính (Tương lai): I will sign up for a professional photography course]",
        note: "Quy tắc vàng: Dù hành động xảy ra trong tương lai, động từ ngay sau 'As soon as / When / Before / After' luôn chia ở Hiện tại đơn ('save'), còn 'will' đặt ở mệnh đề chính."
    },
    {
        id: "cp-12",
        category: "time_habit",
        categoryLabel: "Speaking • Personal Growth",
        focus: "Hiện tại hoàn thành + since + Quá khứ đơn",
        isTrap: false,
        vn: "Mình đã trở nên tự tin hơn rất nhiều kể từ khi mình tham gia câu lạc bộ tiếng Anh ở trường đại học.",
        en: "I have become much more confident since I joined the English club at university.",
        accepted: [
            "I have become a lot more confident since I joined the English club at university.",
            "I have become much more confident ever since I joined the English club at university.",
            "I have become much more confident since I joined the English club at my university.",
            "Since I joined the English club at university, I have become much more confident."
        ],
        frame: "I have become + much more confident + since + I joined + the English club at university",
        hints: [
            "have become (Hiện tại hoàn thành): đã trở nên",
            "much / a lot more confident: tự tin hơn rất nhiều",
            "since (kể từ khi) + V2/ed: kể từ khi...",
            "join (joined) the English club: tham gia câu lạc bộ tiếng Anh"
        ],
        breakdown: "[Mệnh đề chính (Hiện tại hoàn thành): I have become much more confident] + [Mệnh đề thời gian (Quá khứ đơn): since I joined the English club at university]",
        note: "Khi 'since' mang nghĩa 'kể từ khi', mệnh đề chính dùng thì Hiện tại hoàn thành ('have become') để chỉ sự thay đổi kéo dài đến nay, còn mệnh đề sau 'since' chia Quá khứ đơn ('joined')."
    },

    // --- NHÓM 3: ĐIỀU KIỆN & NHƯỢNG BỘ 2 CHIỀU (6 CÂU) ---
    {
        id: "cp-13",
        category: "condition_contrast",
        categoryLabel: "Speaking • Weekend Plans",
        focus: "Bẫy If: Chia hiện tại đơn ở mệnh đề If",
        isTrap: true,
        vn: "Nếu cuối tuần này thời tiết đẹp, mình và bạn bè sẽ đi dã ngoại bên bờ hồ.",
        en: "If the weather is nice this weekend, my friends and I will have a picnic by the lake.",
        accepted: [
            "If the weather is nice this weekend, my friends and I will go for a picnic by the lake.",
            "If the weather is good this weekend, my friends and I will have a picnic by the lake.",
            "If the weather is nice this weekend, my friends and I will have a picnic near the lake.",
            "My friends and I will have a picnic by the lake if the weather is nice this weekend."
        ],
        frame: "If + the weather is nice this weekend, my friends and I + will have a picnic + by the lake",
        hints: [
            "If the weather is nice: nếu thời tiết đẹp (KHÔNG dùng 'will be'!)",
            "my friends and I: mình và bạn bè",
            "have a picnic / go for a picnic: đi dã ngoại",
            "by / near the lake: bên bờ hồ"
        ],
        breakdown: "[Mệnh đề điều kiện (Hiện tại đơn): If the weather is nice this weekend] + [,] + [Mệnh đề chính (Tương lai đơn): my friends and I will have a picnic by the lake]",
        note: "Trong câu điều kiện loại 1 (có thật ở tương lai), mệnh đề 'If' chia Hiện tại đơn ('If the weather is nice'), tuyệt đối không viết 'If the weather will be nice'."
    },
    {
        id: "cp-14",
        category: "condition_contrast",
        categoryLabel: "Speaking • Learning Advice",
        focus: "Câu điều kiện khuyên nhủ If + should",
        isTrap: false,
        vn: "Nếu bạn muốn nói tiếng Anh trôi chảy hơn, bạn nên luyện nói mỗi ngày thay vì chỉ học ngữ pháp.",
        en: "If you want to speak English more fluently, you should practice speaking every day instead of only learning grammar.",
        accepted: [
            "If you want to speak English more fluently, you should practice speaking every day instead of just learning grammar.",
            "If you want to speak English more fluently, you should practice communicating every day instead of only learning grammar.",
            "If you want to speak English more fluently, you should practice speaking every day instead of only studying grammar.",
            "You should practice speaking every day instead of only learning grammar if you want to speak English more fluently."
        ],
        frame: "If + you want to speak English more fluently, you should + practice speaking every day + instead of only learning grammar",
        hints: [
            "speak English more fluently: nói tiếng Anh trôi chảy hơn",
            "practice + V-ing (practice speaking): luyện nói",
            "instead of + V-ing: thay vì làm gì",
            "only / just learning grammar: chỉ học ngữ pháp"
        ],
        breakdown: "[Mệnh đề điều kiện: If you want to speak English more fluently] + [,] + [Mệnh đề chính: you should practice speaking every day instead of only learning grammar]",
        note: "Chú ý 2 cấu trúc đi với V-ing trong câu này: 'practice + V-ing' (practice speaking) và giới từ 'instead of + V-ing' (instead of learning)."
    },
    {
        id: "cp-15",
        category: "condition_contrast",
        categoryLabel: "Speaking • Work-Life Balance",
        focus: "Mệnh đề điều kiện phủ định với Unless",
        isTrap: false,
        vn: "Trừ khi có việc thật sự khẩn cấp, mình không bao giờ kiểm tra email công việc vào dịp cuối tuần.",
        en: "Unless there is something really urgent, I never check work emails on weekends.",
        accepted: [
            "Unless there is something really urgent, I never check my work emails on weekends.",
            "Unless there is an urgent matter, I never check work emails on weekends.",
            "I never check work emails on weekends unless there is something really urgent.",
            "I never check my work emails on weekends unless there is something really urgent."
        ],
        frame: "Unless + there is something really urgent, I never + check (my) work emails + on weekends",
        hints: [
            "Unless (= If ... not): trừ khi",
            "there is something really urgent: có việc gì đó thật sự khẩn cấp",
            "check work emails: kiểm tra email công việc",
            "on weekends: vào dịp cuối tuần"
        ],
        breakdown: "[Mệnh đề điều kiện: Unless there is something really urgent] + [,] + [Mệnh đề chính: I never check work emails on weekends]",
        note: "Chữ 'something' có tính từ đứng SAU nó ('something really urgent'). Bản thân 'Unless' đã mang nghĩa phủ định ('Nếu không...') nên động từ đi cùng nó chia ở thể khẳng định ('there is')."
    },
    {
        id: "cp-16",
        category: "condition_contrast",
        categoryLabel: "Speaking • Health & Fitness",
        focus: "Bẫy 'Mặc dù... nhưng...' (Không dùng but)",
        isTrap: true,
        vn: "Mặc dù công việc hiện tại khá bận rộn và áp lực, nhưng mình vẫn cố gắng tập thể dục ít nhất ba lần một tuần.",
        en: "Although my current job is quite busy and stressful, I still try to exercise at least three times a week.",
        accepted: [
            "Even though my current job is quite busy and stressful, I still try to exercise at least three times a week.",
            "Although my current job is quite busy and stressful, I still try to work out at least three times a week.",
            "Although my job is quite busy and stressful, I still try to exercise at least three times a week.",
            "I still try to exercise at least three times a week although my current job is quite busy and stressful."
        ],
        frame: "Although / Even though + my current job is quite busy and stressful, I still + try to exercise + at least three times a week",
        hints: [
            "Although / Even though: mặc dù (TUYỆT ĐỐI KHÔNG dùng 'but' ở vế sau!)",
            "my current job: công việc hiện tại của mình",
            "busy and stressful: bận rộn và áp lực",
            "still try to exercise / work out: vẫn cố gắng tập thể dục",
            "at least three times a week: ít nhất ba lần một tuần"
        ],
        breakdown: "[Mệnh đề nhượng bộ: Although my current job is quite busy and stressful] + [,] + [Mệnh đề chính: I still try to exercise at least three times a week]",
        note: "Trong tiếng Anh, khi đã có 'Although / Even though' ở đầu câu, để dịch sắc thái 'nhưng mình vẫn...' của tiếng Việt, hãy dùng trạng từ 'still' trước động từ ('I still try...') chứ tuyệt đối KHÔNG dùng 'but'."
    },
    {
        id: "cp-17",
        category: "condition_contrast",
        categoryLabel: "Speaking • Favorite Cafe",
        focus: "Nhượng bộ với even though / although",
        isTrap: false,
        vn: "Mình rất thích làm việc ở quán cà phê nhỏ đó mặc dù đồ uống ở đấy hơi đắt một chút.",
        en: "I really enjoy working at that small coffee shop even though the drinks there are a bit pricey.",
        accepted: [
            "I really enjoy working at that small coffee shop although the drinks there are a bit pricey.",
            "I really enjoy working at that small coffee shop even though the drinks there are a bit expensive.",
            "I really enjoy working at that small cafe even though the drinks there are a bit pricey.",
            "I really like working at that small coffee shop even though the drinks there are a bit expensive."
        ],
        frame: "I really enjoy working at + that small coffee shop + even though + the drinks there + are a bit pricey",
        hints: [
            "really enjoy working at: rất thích làm việc ở",
            "that small coffee shop / cafe: quán cà phê nhỏ đó",
            "even though / although: mặc dù",
            "the drinks there: đồ uống ở đấy",
            "a bit pricey / expensive: hơi đắt một chút"
        ],
        breakdown: "[Mệnh đề chính: I really enjoy working at that small coffee shop] + [Mệnh đề nhượng bộ: even though the drinks there are a bit pricey]",
        note: "Dùng 'even though' nhấn mạnh sự đối lập mạnh hơn 'although' một chút và nghe rất tự nhiên trong văn nói; tính từ 'pricey' (hơi đắt đỏ) cũng là từ vựng Speaking rất hay."
    },
    {
        id: "cp-18",
        category: "condition_contrast",
        categoryLabel: "Speaking • Part 3 Comparison",
        focus: "Đối chiếu 2 mặt bằng While / Whereas",
        isTrap: false,
        vn: "Trong khi các thành phố lớn mang lại nhiều cơ hội việc làm tốt, thì cuộc sống ở nông thôn lại yên bình và đỡ tốn kém hơn.",
        en: "While big cities offer many good job opportunities, life in the countryside is more peaceful and less expensive.",
        accepted: [
            "Whereas big cities offer many good job opportunities, life in the countryside is more peaceful and less expensive.",
            "While big cities offer many good job opportunities, life in the countryside is more peaceful and cheaper.",
            "While large cities offer many good job opportunities, life in the countryside is more peaceful and less expensive.",
            "While big cities provide many good job opportunities, life in the countryside is more peaceful and less expensive."
        ],
        frame: "While + big cities offer many good job opportunities, life in the countryside + is more peaceful and less expensive",
        hints: [
            "While / Whereas: trong khi (dùng để so sánh đối lập 2 vế)",
            "offer / provide many good job opportunities: mang lại nhiều cơ hội việc làm tốt",
            "life in the countryside: cuộc sống ở nông thôn",
            "more peaceful and less expensive / cheaper: yên bình và đỡ tốn kém hơn"
        ],
        breakdown: "[Mệnh đề phụ đối chiếu: While big cities offer many good job opportunities] + [,] + [Mệnh đề chính: life in the countryside is more peaceful and less expensive]",
        note: "Mở đầu bằng 'While S1 + V1, S2 + V2' là công thức vàng trong IELTS / VSTEP Speaking Part 3 khi giám khảo yêu cầu bạn so sánh 2 mặt (thành thị vs nông thôn, làm việc nhóm vs độc lập...)."
    },

    // --- NHÓM 4: CẤU TRÚC WHETHER / IF MANG NGHĨA "LIỆU ..." (6 CÂU) ---
    {
        id: "cp-19",
        category: "whether_clause",
        categoryLabel: "Giao tiếp • Daily Conversation",
        focus: "I am still not sure whether / if + S + V",
        isTrap: false,
        vn: "Mình vẫn chưa chắc liệu cuối tuần này mình có thể đến bữa tiệc sinh nhật của bạn được hay không.",
        en: "I am still not sure whether I can come to your birthday party this weekend.",
        accepted: [
            "I am still not sure if I can come to your birthday party this weekend.",
            "I am still not sure whether I can come to your birthday party this weekend or not.",
            "I am still not sure whether I can go to your birthday party this weekend.",
            "I am still not sure whether I can join your birthday party this weekend.",
            "I am still not sure whether I can attend your birthday party this weekend."
        ],
        frame: "I am still not sure + whether / if + I can come to + your birthday party + this weekend",
        hints: [
            "I am still not sure: mình vẫn chưa chắc",
            "whether / if: liệu (... hay không)",
            "come to / go to your birthday party: đến bữa tiệc sinh nhật của bạn",
            "this weekend: cuối tuần này"
        ],
        breakdown: "[Mệnh đề chính: I am still not sure] + [Mệnh đề Whether: whether I can come to your birthday party this weekend]",
        note: "Khi dịch chữ 'liệu ... hay không' sau các cụm 'not sure / don't know / wonder', ta dùng 'whether' hoặc 'if' + S + V (tuyệt đối không dùng 'that')."
    },
    {
        id: "cp-20",
        category: "whether_clause",
        categoryLabel: "Giao tiếp & Công việc • Polite Request",
        focus: "I wonder whether / if + S + V",
        isTrap: false,
        vn: "Mình tự hỏi liệu bạn có thể gửi giúp mình tài liệu cuộc họp trước chiều thứ Sáu được không.",
        en: "I wonder whether you could send me the meeting documents before Friday afternoon.",
        accepted: [
            "I wonder if you could send me the meeting documents before Friday afternoon.",
            "I wonder whether you can send me the meeting documents before Friday afternoon.",
            "I am wondering whether you could send me the meeting documents before Friday afternoon.",
            "I wonder whether you could email me the meeting documents before Friday afternoon."
        ],
        frame: "I wonder + whether / if + you could send me + the meeting documents + before Friday afternoon",
        hints: [
            "I wonder whether / if: mình tự hỏi liệu...",
            "you could send me: bạn có thể gửi cho mình (giữ trật tự S + V!)",
            "the meeting documents: tài liệu cuộc họp",
            "before Friday afternoon: trước chiều thứ Sáu"
        ],
        breakdown: "[Mệnh đề chính: I wonder] + [Mệnh đề Whether: whether you could send me the meeting documents before Friday afternoon]",
        note: "Cấu trúc 'I wonder whether/if you could + Vo...' là cách nhờ vả cực kỳ lịch sự và tự nhiên trong cả giao tiếp công sở lẫn viết thư VSTEP."
    },
    {
        id: "cp-21",
        category: "whether_clause",
        categoryLabel: "Speaking • Weekend Plans",
        focus: "Sau giới từ (depends on) dùng whether",
        isTrap: true,
        vn: "Điều đó còn tùy thuộc vào việc thứ Bảy tuần này mình có phải làm thêm giờ hay không.",
        en: "It depends on whether I have to work overtime this Saturday.",
        accepted: [
            "It depends on whether I have to work overtime at the office this Saturday.",
            "It depends on whether I have to work overtime at work this Saturday.",
            "It depends on whether I have to work overtime at my company this Saturday.",
            "It depends on whether I have to work overtime this Saturday or not."
        ],
        frame: "It depends on + whether + I have to work overtime + this Saturday",
        hints: [
            "It depends on whether: điều đó còn tùy thuộc vào việc liệu...",
            "have to work overtime: phải làm thêm giờ (tăng ca)",
            "this Saturday: thứ Bảy tuần này"
        ],
        breakdown: "[Mệnh đề chính: It depends on] + [Mệnh đề Whether: whether I have to work overtime this Saturday]",
        note: "Lưu ý ngữ pháp quan trọng: Đứng ngay sau giới từ ('depends on / thinking about / worry about'), chuẩn ngữ pháp ưu tiên dùng 'whether' thay vì 'if'."
    },
    {
        id: "cp-22",
        category: "whether_clause",
        categoryLabel: "Speaking • Career Decisions",
        focus: "Phân vân 2 lựa chọn whether ... or ...",
        isTrap: false,
        vn: "Hiện tại mình đang phân vân liệu mình nên tìm việc mới hay tiếp tục làm ở công ty hiện tại.",
        en: "I am currently wondering whether I should find a new job or continue working at my current company.",
        accepted: [
            "I am currently wondering whether I should look for a new job or continue working at my current company.",
            "I am currently thinking about whether I should find a new job or continue working at my current company.",
            "I am currently wondering if I should find a new job or continue working at my current company.",
            "I am currently wondering whether I should find a new job or keep working at my current company.",
            "I am currently wondering whether I should find a new job or stay at my current company."
        ],
        frame: "I am currently wondering + whether + I should find a new job + or + continue working at my current company",
        hints: [
            "be currently wondering / thinking about: hiện đang phân vân / suy nghĩ",
            "whether ... or ...: liệu ... hay ...",
            "find / look for a new job: tìm việc mới",
            "continue working at my current company: tiếp tục làm ở công ty hiện tại"
        ],
        breakdown: "[Mệnh đề chính: I am currently wondering] + [Mệnh đề Whether... or...: whether I should find a new job or continue working at my current company]",
        note: "Khi có 2 phương án lựa chọn ('liệu nên làm A hay B'), cặp 'whether S + should + V1 or V2' giúp câu nói mạch lạc và rõ ý hơn hẳn."
    },
    {
        id: "cp-23",
        category: "whether_clause",
        categoryLabel: "Giao tiếp & Du lịch • Booking a Hotel",
        focus: "I would like to know whether / if + S + V",
        isTrap: false,
        vn: "Mình muốn biết liệu giá phòng khách sạn đã bao gồm bữa sáng cho hai người hay chưa.",
        en: "I would like to know whether the room price includes breakfast for two people.",
        accepted: [
            "I would like to know if the room price includes breakfast for two people.",
            "I would like to know whether the hotel room price includes breakfast for two people.",
            "I would like to know whether the room rate includes breakfast for two people.",
            "I want to know whether the room price includes breakfast for two people."
        ],
        frame: "I would like to know + whether / if + the room price + includes breakfast for two people",
        hints: [
            "I would like to know: mình muốn biết",
            "whether / if: liệu",
            "the room price / rate: giá phòng",
            "include (includes) breakfast for two people: bao gồm bữa sáng cho hai người"
        ],
        breakdown: "[Mệnh đề chính: I would like to know] + [Mệnh đề Whether: whether the room price includes breakfast for two people]",
        note: "Trong tiếng Việt ta hay hỏi 'đã bao gồm ... hay chưa', nhưng vì đây là thông tin quy định chung của khách sạn nên tiếng Anh chia Hiện tại đơn ('includes')."
    },
    {
        id: "cp-24",
        category: "whether_clause",
        categoryLabel: "Giao tiếp • Everyday Help",
        focus: "Bẫy đảo ngữ sau whether / if",
        isTrap: true,
        vn: "Bạn có thể kiểm tra giúp mình xem liệu hiệu sách đó có còn mở cửa vào tối Chủ nhật hay không?",
        en: "Could you check for me whether that bookstore is still open on Sunday evening?",
        accepted: [
            "Could you check for me if that bookstore is still open on Sunday evening?",
            "Can you check for me whether that bookstore is still open on Sunday evening?",
            "Could you check whether that bookstore is still open on Sunday evening?",
            "Could you check for me whether that bookshop is still open on Sunday evening?"
        ],
        frame: "Could you check (for me) + whether / if + that bookstore + is still open + on Sunday evening?",
        hints: [
            "Could you check (for me): bạn có thể kiểm tra giúp mình",
            "whether / if: xem liệu...",
            "that bookstore is still open: hiệu sách đó có còn mở cửa (KHÔNG đảo 'is' lên trước!)",
            "on Sunday evening: vào tối Chủ nhật"
        ],
        breakdown: "[Mệnh đề hỏi: Could you check for me] + [Mệnh đề Whether: whether that bookstore is still open on Sunday evening?]",
        note: "Tuyệt đối không đảo 'is' lên trước 'that bookstore' ('whether is that bookstore open' là SAI), phải giữ nguyên 'whether that bookstore is still open'."
    },

    // --- NHÓM 5: CÂU HỎI GIÁN TIẾP (INDIRECT QUESTIONS: WH- + S + V) (6 CÂU) ---
    {
        id: "cp-25",
        category: "indirect_question",
        categoryLabel: "Speaking • Flexible Opener",
        focus: "Bẫy đảo ngữ sau how much / what",
        isTrap: true,
        vn: "Điều đó còn tùy thuộc vào việc mình có bao nhiêu thời gian rảnh và thời tiết vào cuối tuần như thế nào.",
        en: "It depends on how much free time I have and what the weather is like on the weekend.",
        accepted: [
            "It depends on how much free time I have and what the weather is like on weekends.",
            "It depends on how much free time I have and how the weather is on the weekend.",
            "That depends on how much free time I have and what the weather is like on the weekend."
        ],
        frame: "It depends on + how much free time I have + and + what the weather is like + on the weekend",
        hints: [
            "It depends on: điều đó còn tùy thuộc vào",
            "how much free time I have: mình có bao nhiêu thời gian rảnh (S + V)",
            "what the weather is like: thời tiết như thế nào (KHÔNG đảo 'is' lên trước 'the weather'!)",
            "on the weekend: vào cuối tuần"
        ],
        breakdown: "[Mệnh đề chính: It depends on] + [Câu hỏi gián tiếp 1: how much free time I have] + [and] + [Câu hỏi gián tiếp 2: what the weather is like on the weekend]",
        note: "Mở đầu câu trả lời bằng 'It depends on + từ để hỏi + S + V' giúp bạn kéo dài câu trả lời cực kỳ tự nhiên. Nhớ giữ trật tự 'what the weather is like' (không viết 'what is the weather like')."
    },
    {
        id: "cp-26",
        category: "indirect_question",
        categoryLabel: "Giao tiếp & Email • Asking Politely",
        focus: "Bẫy đảo ngữ: Could you tell me how long / how much",
        isTrap: true,
        vn: "Bạn có thể cho mình biết khóa học giao tiếp tiếng Anh này kéo dài bao lâu và học phí là bao nhiêu được không?",
        en: "Could you tell me how long this English communication course lasts and how much the tuition fee is?",
        accepted: [
            "Could you please tell me how long this English communication course lasts and how much the tuition fee is?",
            "Can you tell me how long this English communication course lasts and how much the tuition fee is?",
            "Could you tell me how long this English communication course lasts and how much it costs?",
            "Could you tell me how long this English communication course is and how much the tuition fee is?"
        ],
        frame: "Could you tell me + how long + S1 + V1 + and + how much + S2 + V2?",
        hints: [
            "Could you tell me: bạn có thể cho mình biết",
            "how long this English communication course lasts: khóa học giao tiếp tiếng Anh này kéo dài bao lâu",
            "how much the tuition fee is / how much it costs: học phí là bao nhiêu (S + V, không đảo ngữ!)"
        ],
        breakdown: "[Mệnh đề hỏi lịch sự: Could you tell me] + [Câu hỏi gián tiếp 1: how long this English communication course lasts] + [and] + [Câu hỏi gián tiếp 2: how much the tuition fee is?]",
        note: "Phần hỏi đã nằm ở 'Could you tell me' đầu câu, nên 2 mệnh đề phía sau bắt buộc giữ nguyên trật tự khẳng định S + V ('this course lasts' và 'the tuition fee is')."
    },
    {
        id: "cp-27",
        category: "indirect_question",
        categoryLabel: "Giao tiếp • Asking Directions",
        focus: "Bẫy đảo ngữ: Do you know where / what time...",
        isTrap: true,
        vn: "Xin lỗi, bạn có biết hiệu thuốc gần nhất nằm ở đâu và mấy giờ nó đóng cửa không?",
        en: "Excuse me, do you know where the nearest pharmacy is and what time it closes?",
        accepted: [
            "Excuse me, do you know where the nearest drugstore is and what time it closes?",
            "Excuse me, do you know where the closest pharmacy is and what time it closes?",
            "Excuse me, do you know where the nearest pharmacy is and when it closes?"
        ],
        frame: "Excuse me, do you know + where + the nearest pharmacy is + and + what time + it closes?",
        hints: [
            "Excuse me, do you know: xin lỗi, bạn có biết...",
            "where the nearest pharmacy is: hiệu thuốc gần nhất nằm ở đâu (KHÔNG viết 'where is the nearest pharmacy'!)",
            "what time it closes: mấy giờ nó đóng cửa (bỏ 'does', chia 'closes' trực tiếp!)"
        ],
        breakdown: "[Mệnh đề hỏi: Excuse me, do you know] + [Câu hỏi gián tiếp 1: where the nearest pharmacy is] + [and] + [Câu hỏi gián tiếp 2: what time it closes?]",
        note: "Trong giao tiếp thực tế, câu hỏi gián tiếp 'Do you know where ... is and what time it closes?' lịch sự hơn câu hỏi trực tiếp rất nhiều. Nhớ bỏ trợ động từ 'does' và thêm '-s' vào 'closes'!"
    },
    {
        id: "cp-28",
        category: "indirect_question",
        categoryLabel: "Giao tiếp • Daily Tech Issue",
        focus: "Bẫy đảo ngữ: I do not understand why + S + V",
        isTrap: true,
        vn: "Mình thực sự không hiểu tại sao dạo này máy tính xách tay của mình lại chạy chậm như vậy.",
        en: "I really do not understand why my laptop is running so slowly these days.",
        accepted: [
            "I really do not understand why my laptop runs so slowly these days.",
            "I really do not know why my laptop is running so slowly these days.",
            "I really do not understand why my laptop is running so slowly lately.",
            "I really do not understand why my laptop is working so slowly these days."
        ],
        frame: "I really do not understand + why + my laptop + is running / runs + so slowly + these days",
        hints: [
            "I really do not understand: mình thực sự không hiểu",
            "why my laptop is running / runs: tại sao máy tính xách tay của mình lại chạy (KHÔNG đảo 'is/does' lên trước!)",
            "so slowly: chậm như vậy",
            "these days / lately: dạo này"
        ],
        breakdown: "[Mệnh đề chính: I really do not understand] + [Câu hỏi gián tiếp: why my laptop is running so slowly these days]",
        note: "Sau 'I do not understand why...', ta viết thẳng chủ ngữ 'my laptop' rồi mới đến động từ 'is running / runs' (tuyệt đối không viết 'why is my laptop running')."
    },
    {
        id: "cp-29",
        category: "indirect_question",
        categoryLabel: "Speaking Part 2 • Memorable Event",
        focus: "Cấu trúc I still remember how + Adj + S + V",
        isTrap: false,
        vn: "Mình vẫn nhớ mình đã cảm thấy hào hứng và tự hào như thế nào khi nhận được tháng lương đầu tiên.",
        en: "I still remember how excited and proud I felt when I received my first monthly salary.",
        accepted: [
            "I still remember how excited and proud I was when I received my first monthly salary.",
            "I still remember how excited and proud I felt when I got my first monthly salary.",
            "I still remember how excited and proud I felt when I received my first salary."
        ],
        frame: "I still remember + how excited and proud + I felt + when + I received my first monthly salary",
        hints: [
            "I still remember: mình vẫn nhớ",
            "how excited and proud I felt: mình đã cảm thấy hào hứng và tự hào như thế nào (how + Adj + S + V)",
            "receive (received) my first monthly salary: nhận được tháng lương đầu tiên"
        ],
        breakdown: "[Mệnh đề chính: I still remember] + [Câu hỏi gián tiếp: how excited and proud I felt] + [Mệnh đề thời gian: when I received my first monthly salary]",
        note: "Khung 'I still remember how + Adj + I felt when...' là cấu trúc vàng giúp bạn kể lại cảm xúc cực kỳ tự nhiên và ăn điểm ngữ pháp trong IELTS / VSTEP Speaking Part 2."
    },
    {
        id: "cp-30",
        category: "indirect_question",
        categoryLabel: "Giao tiếp • Making Arrangements",
        focus: "Please let me know what time + S + V",
        isTrap: false,
        vn: "Hãy báo cho mình biết mấy giờ ngày mai bạn đến sân bay để mình có thể ra đón bạn nhé.",
        en: "Please let me know what time you arrive at the airport tomorrow so that I can pick you up.",
        accepted: [
            "Please let me know what time you will arrive at the airport tomorrow so that I can pick you up.",
            "Please let me know when you arrive at the airport tomorrow so that I can pick you up.",
            "Please let me know what time you arrive at the airport tomorrow so I can pick you up.",
            "Let me know what time you arrive at the airport tomorrow so that I can pick you up."
        ],
        frame: "Please let me know + what time + you arrive at the airport tomorrow + so that + I can pick you up",
        hints: [
            "Please let me know: hãy báo cho mình biết",
            "what time you arrive at the airport: mấy giờ bạn đến sân bay (giữ trật tự S + V)",
            "so (that) I can pick you up: để mình có thể ra đón bạn"
        ],
        breakdown: "[Mệnh đề chính: Please let me know] + [Câu hỏi gián tiếp: what time you arrive at the airport tomorrow] + [Mệnh đề mục đích: so that I can pick you up]",
        note: "Câu này kết hợp mượt mà câu hỏi gián tiếp ('what time you arrive...') với mệnh đề chỉ mục đích ('so that I can pick you up') — rất thông dụng trong giao tiếp đời thường."
    }
];

const CAU_PHUC_ITEMS = CAU_PHUC_SPEAKING_ITEMS;

// ==========================================
// CÁC COMPONENT GIAO DIỆN BÀI HỌC CÂU PHỨC
// ==========================================

// --- PHẦN 1: TỔNG HỢP NGẮN GỌN CÁCH HÌNH THÀNH CÂU PHỨC & 4 LƯU Ý QUAN TRỌNG ---
const CauPhucCoreRuleSection = () => (
    <section id="cau-phuc-core-rule" className="scroll-mt-20 md:scroll-mt-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-6">
            {/* Tiêu đề phần 1 */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-violet-600">
                        Phần 1 • Bản chất &amp; Quy tắc cốt lõi
                    </div>
                    <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-950">
                        Cách Hình Thành Câu Phức &amp; 4 Lưu Ý Sống Còn Khi Dịch Câu
                    </h2>
                </div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">
                    1 Mệnh đề chính (độc lập) + 1 Mệnh đề phụ (bắt đầu bằng từ nối phụ thuộc / whether / Wh-)
                </div>
            </div>

            {/* 2 Công thức đặt vị trí mệnh đề trong Câu phức */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Cách 1: Mệnh đề chính đứng trước */}
                <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between space-y-3.5">
                    <div>
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-blue-100 text-blue-800">
                                Cách 1 • Phổ biến nhất khi nói
                            </span>
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                                Không cần dấu phẩy
                            </span>
                        </div>
                        <h3 className="mt-2.5 font-extrabold text-slate-900 text-sm sm:text-base">
                            Mệnh đề chính đứng trước + Mệnh đề phụ đứng sau
                        </h3>
                        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                            <span className="rounded-xl bg-white border border-blue-200 px-3 py-1.5 font-extrabold text-slate-900 shadow-sm">
                                S1 + V1 (Ý chính)
                            </span>
                            <span className="rounded-xl bg-violet-600 text-white px-3 py-1.5 font-extrabold shadow-sm">
                                because / when / if / whether / Wh- + S2 + V2
                            </span>
                        </div>
                    </div>
                    <div className="rounded-xl bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        <span className="font-bold text-slate-500">Ví dụ: </span>
                        I am still not sure <strong className="text-violet-700 font-extrabold">whether I can come to your party this weekend</strong>.
                    </div>
                </div>

                {/* Cách 2: Mệnh đề phụ đảo lên đầu câu */}
                <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between space-y-3.5">
                    <div>
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-violet-100 text-violet-800">
                                Cách 2 • Nhấn mạnh hoàn cảnh / điều kiện
                            </span>
                            <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-lg">
                                Bắt buộc có dấu phẩy (,)
                            </span>
                        </div>
                        <h3 className="mt-2.5 font-extrabold text-slate-900 text-sm sm:text-base">
                            Mệnh đề phụ đứng đầu câu , + Mệnh đề chính đứng sau
                        </h3>
                        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                            <span className="rounded-xl bg-violet-600 text-white px-3 py-1.5 font-extrabold shadow-sm">
                                When / If / Although / Since + S1 + V1
                            </span>
                            <span className="rounded-lg bg-amber-500 text-white px-2.5 py-1.5 font-black shadow-sm">
                                ,
                            </span>
                            <span className="rounded-xl bg-white border border-blue-200 px-3 py-1.5 font-extrabold text-slate-900 shadow-sm">
                                S2 + V2 (Ý chính)
                            </span>
                        </div>
                    </div>
                    <div className="rounded-xl bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        <span className="font-bold text-slate-500">Ví dụ: </span>
                        <strong className="text-violet-700 font-extrabold">Whenever I feel stressed after work,</strong> I usually go for a walk in the park.
                    </div>
                </div>
            </div>

            {/* 4 Lưu ý sống còn (Bẫy dịch Việt - Anh) */}
            <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-rose-600 mb-3 flex items-center gap-1.5">
                    <AlertTriangle size={15} />
                    <span>4 Lưu ý quan trọng nhất để không mất điểm oan</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CAU_PHUC_CRITICAL_NOTES.map((item) => (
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

// --- PHẦN 2: 6 MẪU CÂU PHỨC TỰ NHIÊN NHẤT TRONG GIAO TIẾP & SPEAKING ---
const CauPhucPatternsSection = () => (
    <section id="cau-phuc-patterns" className="scroll-mt-20 md:scroll-mt-8">
        <div className="rounded-2xl bg-slate-900 text-white p-5 sm:p-7 shadow-md border border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                    <div className="text-xs font-black uppercase tracking-wider text-violet-400">
                        Phần 2 • Ứng dụng thực tế vào giao tiếp &amp; Speaking
                    </div>
                    <h2 className="mt-1 text-xl sm:text-2xl font-extrabold">
                        6 Mẫu Câu Phức Tự Nhiên Được Dùng Nhiều Nhất
                    </h2>
                </div>
                <div className="rounded-xl bg-violet-400/15 border border-violet-400/30 px-3.5 py-2 text-xs sm:text-sm text-violet-200 font-medium">
                    <strong>Mẹo Speaking:</strong> Nắm vững 6 khung câu này (đặc biệt là <strong>whether/if</strong> và <strong>câu hỏi gián tiếp</strong>) giúp bạn giao tiếp tự nhiên như người bản xứ.
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                {CAU_PHUC_CORE_PATTERNS.map((pat) => (
                    <div
                        key={pat.id}
                        className="rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className={`inline-block rounded-lg border px-3 py-0.5 text-xs font-extrabold ${pat.badgeClass}`}>
                                    {pat.badge}
                                </span>
                                <span className="font-mono text-xs sm:text-sm font-bold text-amber-300 bg-slate-800/90 border border-slate-700 px-2.5 py-0.5 rounded-lg">
                                    {pat.connectors}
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

                        <div className="mt-3.5 pt-3 border-t border-white/10 text-xs sm:text-sm space-y-1">
                            <div
                                className="text-slate-100 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: `<span class="text-slate-400 font-bold">Ví dụ: </span>${pat.exampleEn}` }}
                            />
                            <div className="text-slate-400 text-xs italic">
                                🇻🇳 {pat.exampleVn}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// --- CARD LUYỆN DỊCH TỪNG CÂU PHỨC ---
const CauPhucPracticeCard = ({ item, index, resetTick, onSolvedChange }) => {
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
        if (cauPhucIsMatch(answer, item)) {
            setStatus("correct");
            setErrorType("none");
            onSolvedChange(item.id, true);
        } else {
            setStatus("wrong");
            setErrorType(cauPhucDetectErrorType(answer));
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
        reason_opinion: "bg-amber-50 text-amber-800 border-amber-200",
        time_habit: "bg-sky-50 text-sky-800 border-sky-200",
        condition_contrast: "bg-rose-50 text-rose-800 border-rose-200",
        whether_clause: "bg-violet-50 text-violet-800 border-violet-200",
        indirect_question: "bg-teal-50 text-teal-800 border-teal-200"
    };
    const badgeStyle = categoryBadgeMap[item.category] || categoryBadgeMap.reason_opinion;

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
                {/* Nhãn chủ đề Speaking & Điểm ngữ pháp trọng tâm */}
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

                {/* Câu tiếng Việt */}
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

                {/* Ô nhập bản dịch câu phức */}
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
                        rows={2}
                        placeholder="Nhập câu phức tiếng Anh của bạn..."
                        className={`w-full rounded-xl border-2 px-3.5 py-2.5 text-sm sm:text-base leading-relaxed outline-none transition-all resize-none overflow-hidden ${
                            isCorrect
                                ? "border-emerald-400 bg-white text-emerald-900 font-bold"
                                : isWrong
                                ? "border-rose-300 bg-white text-rose-900 animate-shake"
                                : "border-slate-200 bg-slate-50/70 text-slate-800 focus:border-violet-500 focus:bg-white"
                        }`}
                    />

                    {status === "empty" && (
                        <div className="text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                            Hãy nhập câu trả lời của bạn trước khi kiểm tra nhé.
                        </div>
                    )}

                    {/* Cảnh báo lỗi 1: Dùng thừa Although ... but */}
                    {isWrong && errorType === "double_conjunction_although_but" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Phát hiện lỗi thừa từ nối (Although ... but)!</strong> Khi đã dùng <strong>Although / Even though</strong> ở vế đầu thì tuyệt đối <strong>KHÔNG dùng thêm &apos;but&apos;</strong> ở vế sau nhé!
                            </div>
                        </div>
                    )}

                    {/* Cảnh báo lỗi 2: Dùng thừa Because / Since ... so */}
                    {isWrong && errorType === "double_conjunction_because_so" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Phát hiện lỗi thừa từ nối (Because/Since ... so)!</strong> Trong tiếng Anh chỉ dùng <strong>Because / Since</strong> HOẶC <strong>so</strong>, tuyệt đối <strong>KHÔNG dùng cả hai</strong> trong cùng một câu nhé!
                            </div>
                        </div>
                    )}

                    {/* Cảnh báo lỗi 3: Dùng will trong mệnh đề thời gian / điều kiện */}
                    {isWrong && errorType === "will_in_time_or_if_clause" && (
                        <div className="text-xs sm:text-sm font-medium text-amber-900 bg-amber-50 border-2 border-amber-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Cẩn thận bẫy thì tương lai!</strong> Trong mệnh đề bắt đầu bằng <strong>if, when, as soon as, before, after, unless</strong>, ta chia động từ ở <strong>Hiện tại đơn</strong> chứ <strong>KHÔNG dùng &apos;will&apos;</strong> ở vế này nhé!
                            </div>
                        </div>
                    )}

                    {/* Cảnh báo lỗi 4: Đảo ngữ trong câu hỏi gián tiếp / whether */}
                    {isWrong && errorType === "inverted_indirect_question" && (
                        <div className="text-xs sm:text-sm font-medium text-amber-900 bg-amber-50 border-2 border-amber-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Cẩn thận lỗi đảo ngữ!</strong> Sau <strong>whether / if</strong> hoặc từ để hỏi nối giữa câu (<strong>where, what time, how long, how much, why</strong>), hãy giữ nguyên trật tự khẳng định <strong>Chủ ngữ + Động từ (S + V)</strong> chứ không đảo trợ động từ lên trước nhé!
                            </div>
                        </div>
                    )}

                    {isWrong && errorType === "general" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-700 bg-white border border-rose-200 rounded-xl px-3.5 py-2.5">
                            Chưa khớp với câu mẫu. Hãy bấm <strong>Gợi ý từ vựng</strong> để kiểm tra lại từ nối phụ thuộc, thì của động từ và trật tự từ nhé!
                        </div>
                    )}

                    {/* Khung Gợi ý từ vựng & Khung câu */}
                    {showHint && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 animate-pop space-y-2">
                            <div className="text-xs font-bold text-amber-900 flex flex-wrap items-center gap-1.5">
                                <span className="uppercase tracking-wider bg-amber-200/70 px-2 py-0.5 rounded text-[10px]">Khung câu</span>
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

                    {/* Khi làm ĐÚNG hiện sơ đồ tách Mệnh đề chính / phụ & ghi chú Speaking */}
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
                            : "bg-violet-600 text-white hover:bg-violet-700 shadow-sm"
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

// --- COMPONENT CHÍNH CỦA BÀI HỌC CÂU PHỨC ---
const LessonCauPhuc = () => {
    const [activeFilter, setActiveFilter] = useState("all");
    const [resetTick, setResetTick] = useState(0);
    const [solvedMap, setSolvedMap] = useState({});

    const handleSolvedChange = (id, isSolved) => {
        setSolvedMap((prev) => ({ ...prev, [id]: isSolved }));
    };

    const handleResetAll = () => {
        setResetTick((t) => t + 1);
        setSolvedMap({});
    };

    const solvedCount = Object.values(solvedMap).filter(Boolean).length;

    const filteredItems = activeFilter === "all"
        ? CAU_PHUC_SPEAKING_ITEMS
        : CAU_PHUC_SPEAKING_ITEMS.filter((item) => item.category === activeFilter);

    const scrollToId = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="space-y-10 sm:space-y-12 animate-pop pb-20 w-full">
            {/* HERO BANNER */}
            <section className="rounded-2xl border border-violet-200/80 bg-gradient-to-br from-violet-50 via-white to-amber-50/70 p-5 sm:p-8 shadow-sm relative overflow-hidden">
                <div className="absolute right-6 top-6 hidden lg:block opacity-10 text-violet-900 pointer-events-none">
                    <Layers size={120} />
                </div>
                <div className="relative z-10 max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-violet-700">
                        Cấu trúc câu • Giải thích lý do, điều kiện, Whether &amp; Câu hỏi gián tiếp
                    </div>
                    <h1 className="mt-3.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
                        Câu Phức (Complex Sentences)
                    </h1>
                    <p className="mt-3 text-sm sm:text-lg text-slate-600 leading-relaxed">
                        Nắm gọn cách kết hợp <strong>Mệnh đề chính + Mệnh đề phụ</strong>, làm chủ cấu trúc <strong>whether / if (&ldquo;liệu...&rdquo;)</strong> cùng <strong>câu hỏi gián tiếp (Wh- + S + V)</strong>, tránh 4 lỗi dịch kinh điển và thực hành <strong>30 câu giao tiếp &amp; Speaking</strong> tự nhiên nhất.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                        <button
                            type="button"
                            onClick={() => scrollToId("cau-phuc-core-rule")}
                            className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-violet-300 hover:text-violet-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            1. Cách hình thành &amp; 4 Lưu ý sống còn
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("cau-phuc-patterns")}
                            className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-violet-300 hover:text-violet-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            2. 6 Mẫu câu phức giao tiếp &amp; Speaking
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("cau-phuc-practice")}
                            className="px-4 py-2 rounded-xl bg-violet-600 text-white hover:bg-violet-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            3. Luyện dịch 30 câu giao tiếp &amp; Speaking →
                        </button>
                    </div>
                </div>
            </section>

            {/* PHẦN 1: CÁCH HÌNH THÀNH CÂU PHỨC & 4 LƯU Ý QUAN TRỌNG */}
            <CauPhucCoreRuleSection />

            {/* PHẦN 2: 6 MẪU CÂU PHỨC TỰ NHIÊN TRONG GIAO TIẾP & SPEAKING */}
            <CauPhucPatternsSection />

            {/* PHẦN 3: BÀI TẬP DỊCH 30 CÂU PHỨC VIỆT - ANH */}
            <section id="cau-phuc-practice" className="scroll-mt-20 md:scroll-mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6 bg-white border-b border-slate-200">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                            <div className="text-xs font-extrabold uppercase tracking-wider text-violet-600">
                                Phần 3 • Thực hành giao tiếp &amp; IELTS / VSTEP Speaking
                            </div>
                            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950">
                                Dịch Câu Phức Giao Tiếp &amp; Speaking Sang Tiếng Anh
                            </h2>
                            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                                30 câu phức chọn lọc sát thực tế với <strong>because, since, when, whenever, while, before, as soon as, if, unless, although, even though, whether/if</strong> và <strong>câu hỏi gián tiếp</strong>.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-extrabold">
                                Hoàn thành: {solvedCount} / {CAU_PHUC_SPEAKING_ITEMS.length}
                            </div>
                            <button
                                type="button"
                                onClick={handleResetAll}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                            >
                                <Repeat size={15} />
                                Làm lại tất cả
                            </button>
                        </div>
                    </div>

                    {/* Bộ lọc theo nhóm chức năng Speaking */}
                    <div className="mt-5 flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
                        {CAU_PHUC_FILTER_TABS.map((tab) => {
                            const isActive = activeFilter === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveFilter(tab.id)}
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
                    {filteredItems.map((item) => {
                        const globalIndex = CAU_PHUC_SPEAKING_ITEMS.findIndex((x) => x.id === item.id);
                        return (
                            <CauPhucPracticeCard
                                key={item.id}
                                item={item}
                                index={globalIndex}
                                resetTick={resetTick}
                                onSolvedChange={handleSolvedChange}
                            />
                        );
                    })}
                </div>
            </section>
        </div>
    );
};

const LessonVietCau = LessonCauPhuc;
