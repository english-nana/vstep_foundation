// ==========================================
// BÀI HỌC: CÂU GHÉP (COMPOUND SENTENCES)
// Quy tắc nối 2 câu đơn (tránh lỗi Comma Splice) + 4 từ nối cốt lõi + 24 câu giao tiếp IELTS / VSTEP Speaking
// ==========================================

// --- HELPER DÙNG CHUNG CHO BÀI CÂU PHỨC (GIỮ TƯƠNG THÍCH NGƯỢC) ---
const sentencePracticeExpandContractions = (text) => String(text)
    .replace(/[‘’]/g, "'")
    .replace(/\bI'm\b/gi, "I am")
    .replace(/\bIt's\b/gi, "It is")
    .replace(/\bdoesn't\b/gi, "does not")
    .replace(/\bdon't\b/gi, "do not")
    .replace(/\byou've\b/gi, "you have")
    .replace(/\bthat's\b/gi, "that is");

const sentencePracticeNormalize = (text) => sentencePracticeExpandContractions(text)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]/g, "");

const sentencePracticeIsMatch = (userAnswer, item) => {
    const acceptedAnswers = [item.en, ...(item.alternatives || [])];
    const normalizedUser = sentencePracticeNormalize(userAnswer);
    return acceptedAnswers.some((answer) => sentencePracticeNormalize(answer) === normalizedUser);
};

const SentencePracticeItem = ({ item, number, config, resetTick }) => {
    const [answer, setAnswer] = useState("");
    const [status, setStatus] = useState("idle");
    const [showHint, setShowHint] = useState(false);

    useEffect(() => {
        setAnswer("");
        setStatus("idle");
        setShowHint(false);
    }, [resetTick]);

    const isCorrect = status === "correct";
    const isWrong = status === "wrong";

    const handleCheck = () => {
        if (!answer.trim()) {
            setStatus("empty");
            return;
        }
        if (sentencePracticeIsMatch(answer, item)) {
            setStatus("correct");
        } else {
            setStatus("wrong");
        }
    };

    const handleReset = () => {
        setAnswer("");
        setStatus("idle");
    };

    return (
        <article className={`rounded-lg border p-4 transition-all ${isCorrect ? "border-emerald-200 bg-emerald-50" : isWrong ? "border-rose-200 bg-rose-50/50" : "border-slate-200 bg-white hover:border-slate-300"}`}>
            <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                    <div className={`shrink-0 h-7 w-7 rounded-lg flex items-center justify-center text-xs font-black ${isCorrect ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-500"}`}>
                        {isCorrect ? <CheckCircle2 size={15} /> : String(number).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="text-base font-semibold text-slate-900 leading-relaxed">{item.vn}</p>
                    </div>
                </div>

                <div className="grid gap-3">
                    <textarea
                        value={isCorrect ? item.en : answer}
                        onChange={(event) => {
                            setAnswer(event.target.value);
                            if (status === "wrong" || status === "empty") setStatus("idle");
                        }}
                        disabled={isCorrect}
                        rows="2"
                        placeholder=""
                        onInput={(e) => {
                            e.target.style.height = "auto";
                            e.target.style.height = (e.target.scrollHeight + 4) + "px";
                        }}
                        className={`w-full rounded-xl border-2 px-4 py-3 text-base leading-relaxed outline-none transition-all resize-none overflow-hidden ${isCorrect ? "border-emerald-200 bg-white/70 text-emerald-800 font-bold" : isWrong ? "border-rose-300 bg-white text-rose-800 animate-shake" : "border-slate-200 bg-slate-50 text-slate-800 focus:border-blue-500 focus:bg-white"}`}
                    ></textarea>

                    {status === "empty" && (
                        <div className="text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                            Hãy nhập câu trả lời trước khi kiểm tra.
                        </div>
                    )}

                    {isWrong && (
                        <div className="text-sm font-semibold text-rose-700 bg-white border border-rose-200 rounded-lg px-3 py-2">
                            Chưa khớp với câu mẫu. Hãy kiểm tra lại động từ, liên từ và trật tự ý.
                        </div>
                    )}

                    {showHint && (
                        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 animate-pop">
                            <div className="flex items-center gap-2 text-sm font-black text-amber-800 mb-2">
                                <HelpCircle size={16} />
                                Gợi ý từ vựng
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {item.hints.map((hint) => (
                                    <span key={hint} className="rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-sm font-semibold text-amber-900">{hint}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        onClick={() => setShowHint((value) => !value)}
                        className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-bold transition-colors ${showHint ? "border-amber-300 bg-amber-100 text-amber-800" : "border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:text-amber-700"}`}
                    >
                        <HelpCircle size={16} />
                        {showHint ? "Ẩn gợi ý" : "Gợi ý từ vựng"}
                    </button>
                    <button
                        onClick={handleCheck}
                        disabled={isCorrect}
                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold transition-colors ${isCorrect ? "bg-emerald-600 text-white cursor-default" : `${config.buttonClass}`}`}
                    >
                        <IconCheck size={16} />
                        {isCorrect ? "Đã đúng" : "Kiểm tra"}
                    </button>
                    {(answer || isCorrect) && (
                        <button
                            onClick={handleReset}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-500 hover:text-slate-800 hover:border-slate-300 transition-colors"
                        >
                            <Repeat size={16} />
                            Làm lại
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
};

// ==========================================
// HỆ THỐNG CHẤM & PHÁT HIỆN LỖI DẤU PHẨY CHO BÀI CÂU GHÉP
// ==========================================

const cauGhepExpandContractions = (text) => String(text || "")
    .replace(/[‘’`]/g, "'")
    .replace(/\b(i|you|we|they|he|she)'d\s+really\s+like\b/gi, "$1 would really like")
    .replace(/\b(i|you|we|they|he|she)'d\s+like\b/gi, "$1 would like")
    .replace(/\b([a-z]+)'s\s+(not|very|really|quite|pretty|rather|extremely|always|also|cool|small|near|close|located|in|essential|important|necessary)\b/gi, "$1 is $2")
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

const cauGhepNormalizeSpelling = (text) => cauGhepExpandContractions(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\bco-worker(s)?\b/g, "coworker$1")
    .replace(/\bhome\s+town\b/g, "hometown")
    .replace(/\bcentre\b/g, "center")
    .replace(/\bcosy\b/g, "cozy")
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

const CAU_GHEP_ITEM_SYNONYMS = {
    "cg-01": [
        [/\b(pretty|rather)\s+small\b/g, "quite small"],
        [/\breally\s+peaceful\b/g, "very peaceful"],
        [/\bcomfortable\b/g, "pleasant"],
        [/\bbut\s+life\s+here\b/g, "but the pace of life here"]
    ],
    "cg-02": [
        [/^(the\s+people|locals)\b/g, "people"],
        [/\breally\s+friendly\b/g, "very friendly"],
        [/\bso\s+they\b/g, "and they"],
        [/\bready\s+to\s+help\b/g, "willing to help"],
        [/\bvisitors\b/g, "tourists"]
    ],
    "cg-03": [
        [/\bflat\b/g, "apartment"],
        [/^my\s+apartment\b/g, "my current apartment"],
        [/\bnot\s+too\b/g, "not very"],
        [/\b(big|large)\b/g, "spacious"],
        [/\breally\s+cozy\b/g, "very cozy"]
    ],
    "cg-04": [
        [/^my\s+home\b/g, "my house"],
        [/\bis\s+(located\s+near|close\s+to)\b/g, "is near"],
        [/\blarge\s+park\b/g, "big park"],
        [/\boften\b/g, "usually"],
        [/\btake\s+a\s+walk\b/g, "go for a walk"]
    ],
    "cg-05": [
        [/^the\s+summer\b/g, "summer"],
        [/\b(really|very)\s+hot\b/g, "extremely hot"],
        [/\bmuggy\b/g, "humid"],
        [/\bprefer\s+to\s+stay\b/g, "prefer staying"]
    ],
    "cg-06": [
        [/\bpretty\b/g, "quite"],
        [/\baffordable\b/g, "reasonable"],
        [/\b(the\s+)?public\s+transportation\b/g, "public transport"],
        [/\bthe\s+public\s+transport\b/g, "public transport"],
        [/\breally\s+convenient\b/g, "very convenient"]
    ],
    "cg-07": [
        [/\breally\s+(like|enjoy)\b/g, "really love"],
        [/\blove\s+to\s+cook\b/g, "love cooking"],
        [/\boften\b/g, "usually"]
    ],
    "cg-08": [
        [/\b(stay\s+alert|keep\s+awake)\b/g, "stay awake"],
        [/\b(more\s+focused|concentrate\s+better)\b/g, "focused"],
        [/\bhave\s+a\s+cup\b/g, "drink a cup"]
    ],
    "cg-09": [
        [/\b(little\s+restaurant|small\s+eatery)\b/g, "small restaurant"],
        [/\bis\s+located\s+in\b/g, "is in"],
        [/\band\s+the\s+food\b/g, "but the food"],
        [/\b(really|very)\s+(delicious|tasty)\b/g, "extremely $2"],
        [/\btasty\b/g, "delicious"],
        [/\baffordable\b/g, "cheap"]
    ],
    "cg-10": [
        [/\bi\s+(really\s+love|really\s+like|am\s+a\s+big\s+fan\s+of)\b/g, "i am really into"],
        [/\bkorean\s+spicy\s+food\b/g, "spicy korean food"]
    ],
    "cg-11": [
        [/\boften\b/g, "usually"],
        [/\b(light|gentle)\s+music\b/g, "soft music"],
        [/\bto\s+unwind\b/g, "to relax"],
        [/\bor\s+chat\b/g, "or i chat"],
        [/\btalk\s+(with|to)\b/g, "chat with"]
    ],
    "cg-12": [
        [/\bcomplete\b/g, "finish"],
        [/\bhomework\b/g, "assignment"],
        [/\ba\s+little\s+tired\b/g, "a bit tired"]
    ],
    "cg-13": [
        [/\bpretty\b/g, "quite"],
        [/\bdemanding\b/g, "challenging"],
        [/\bcollege\s+major\b/g, "university major"],
        [/\bprofessors\b/g, "lecturers"],
        [/\bhelpful\s+to\b/g, "supportive of"]
    ],
    "cg-14": [
        [/\b((very|really)\s+)?(essential|necessary|important)\b/g, "very important"],
        [/\bfuture\s+job\b/g, "future career"]
    ],
    "cg-15": [
        [/^at\s+weekends\b/g, "on weekends"],
        [/\boften\b/g, "usually"],
        [/\ba\s+cafe\b/g, "a coffee shop"],
        [/\bmy\s+best\s+friends?\b/g, "my close friends"],
        [/\bor\s+just\s+stay\b/g, "or i just stay"],
        [/\bstay\s+home\b/g, "stay at home"],
        [/\bhome\s+and\s+read\b/g, "home to read"]
    ],
    "cg-16": [
        [/\bat\s+the\s+park\b/g, "in the park"],
        [/\brelieve\s+stress\b/g, "reduce stress"],
        [/\band\s+it\s+helps\b/g, "and this habit helps"]
    ],
    "cg-17": [
        [/\bi\s+would\s+really\s+like\s+to\b/g, "i really want to"],
        [/\blearn\s+how\s+to\s+play\b/g, "learn to play"],
        [/\bplay\s+guitar\b/g, "play the guitar"],
        [/\bspare\s+time\b/g, "free time"],
        [/\bat\s+the\s+moment\b/g, "right now"]
    ],
    "cg-18": [
        [/\bcolleagues\b/g, "coworkers"],
        [/\b(easygoing|friendly)\b/g, "sociable"],
        [/\b(and|so)\s+the\s+work(ing)?\b/g, "so the working"],
        [/\benvironment\b/g, "atmosphere"],
        [/\bfun\s+and\s+comfortable\b/g, "cheerful and comfortable"]
    ],
    "cg-19": [
        [/^the\s+traffic\b/g, "traffic"],
        [/\bat\s+rush\s+hour\b/g, "during rush hour"],
        [/\b(really|very)\s+(crowded|congested|heavy)\b/g, "extremely $2"],
        [/\b(congested|heavy)\b/g, "crowded"],
        [/\boften\b/g, "usually"],
        [/\btake\s+(the|a)\s+bus\s+to\s+school\b/g, "go to school by bus"]
    ],
    "cg-20": [
        [/\b(very\s+beautiful|stunning|breathtaking|gorgeous)\b/g, "beautiful"],
        [/\bhas\s+beautiful\s+scenery\b/g, "has beautiful natural scenery"]
    ],
    "cg-21": [
        [/\b(traveling\s+on\s+my\s+own|solo\s+travel|independent\s+travel)\b/g, "traveling independently"],
        [/\btakes\s+more\b/g, "requires more"],
        [/\bbrings\s+me\b/g, "gives me"],
        [/\bmore\s+freedom\b/g, "freedom"]
    ],
    "cg-22": [
        [/\ba\s+lot\s+faster\b/g, "much faster"],
        [/\b(surfing|browsing|scrolling\s+on|using)\b/g, "scrolling through"],
        [/\b(pretty|very)\s+time\s+consuming\b/g, "quite time consuming"]
    ],
    "cg-23": [
        [/\bmy\s+close\s+friend\s+and\s+i\b/g, "my best friend and i"],
        [/\bmake\s+video\s+calls\s+to\s+each\s+other\b/g, "video call each other"]
    ],
    "cg-24": [
        [/\boften\b/g, "usually"],
        [/\bshop\s+for\s+clothes\b/g, "buy clothes"],
        [/\bon\s+sale\b/g, "during sales"],
        [/\bor\s+go\b/g, "or i go"],
        [/\bshopping\s+(mall|center)\b/g, "mall"],
        [/\b(walk|stroll)\s+around\s+the\s+mall\b/g, "go window shopping at the mall"],
        [/\bolder\s+sister\b/g, "sister"]
    ]
};

const cauGhepNormalizeForItem = (text, itemId) => {
    let norm = cauGhepNormalizeSpelling(text);
    const rules = CAU_GHEP_ITEM_SYNONYMS[itemId] || [];
    for (const [pattern, replacement] of rules) {
        norm = norm.replace(pattern, replacement);
    }
    return norm.replace(/\s+/g, " ").trim();
};

const cauGhepIsMatch = (userAnswer, item) => {
    const allAccepted = [item.en, ...(item.accepted || [])];
    const normUser = cauGhepNormalizeForItem(userAnswer, item.id);
    if (!normUser) return false;
    return allAccepted.some((ans) => cauGhepNormalizeForItem(ans, item.id) === normUser);
};

// Phát hiện lỗi nối 2 câu đơn chỉ bằng dấu phẩy (Comma Splice) hoặc dùng nhầm ', however,'
const cauGhepDetectErrorType = (rawAnswer) => {
    const text = String(rawAnswer || "").trim();
    if (!text) return "none";

    if (/,\s*(however|therefore|moreover|furthermore|nevertheless|consequently)\b/i.test(text)) {
        return "conjunctive_adverb_splice";
    }

    if (text.includes(",") && !text.includes(";")) {
        const strippedIntro = text.replace(
            /^(on weekends|at weekends|on weekdays|after dinner|after school|after work|last night|this morning|every morning|every evening|every day|every weekend|in summer|in winter|in my free time|in my hometown|during rush hour|right now|currently|nowadays|honestly|personally|actually)\s*,\s*/i,
            ""
        );
        const commaIndex = strippedIntro.indexOf(",");
        if (commaIndex !== -1) {
            const leftClause = strippedIntro.slice(0, commaIndex).trim();
            const rightClause = strippedIntro.slice(commaIndex + 1).trim();
            const leftWordCount = leftClause ? leftClause.split(/\s+/).length : 0;
            const rightWordCount = rightClause ? rightClause.split(/\s+/).length : 0;
            const startsWithConjunction = /^(and|but|so|or|yet|nor|because|since|although|though|while|whereas|if|when|which|who)\b/i.test(rightClause);
            const rightLooksLikeClause = /\b(i|you|we|they|he|she|it|there|am|is|are|was|were|be|have|has|had|do|does|did|can|could|will|would|should|i'm|it's|they're|we're|don't|doesn't|isn't|aren't|prefer|feel|feels|go|goes|stay|stays|chat|chats|talk|talks|live|lives|help|helps|make|makes|give|gives|require|requires|practice|practise|drink|drinks|buy|buys|shop|shops|take|takes|walk|walks|video)\b/i.test(rightClause);

            if (leftWordCount >= 3 && rightWordCount >= 3 && !startsWithConjunction && rightLooksLikeClause) {
                return "comma_splice";
            }
        }
    }

    return "general";
};

// ==========================================
// DỮ LIỆU LÝ THUYẾT: 4 TỪ NỐI CỐT LÕI TRONG SPEAKING
// ==========================================

const CAU_GHEP_CONNECTORS = [
    {
        word: "and",
        meaning: "và (thêm ý tiếp nối)",
        badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
        highlightClass: "text-emerald-300 border-emerald-500/40 bg-emerald-500/15",
        formulaLeft: "S1 + V1",
        connectorToken: ", and",
        formulaRight: "S2 + V2",
        desc: "Nêu thông tin chính ở vế đầu, rồi bồi thêm một đặc điểm hoặc lợi ích liên quan ở vế sau để câu trả lời đầy đặn hơn.",
        exampleLeft: "Da Lat has beautiful natural scenery",
        exampleConnector: ", and ",
        exampleRight: "the weather there is cool all year round."
    },
    {
        word: "but",
        meaning: "nhưng (tương phản, 2 mặt)",
        badgeClass: "bg-rose-500/20 text-rose-300 border-rose-400/30",
        highlightClass: "text-rose-300 border-rose-500/40 bg-rose-500/15",
        formulaLeft: "S1 + V1",
        connectorToken: ", but",
        formulaRight: "S2 + V2",
        desc: "Khen một điểm rồi nêu mặt hạn chế (hoặc ngược lại) — cách tự nhiên nhất để mở rộng câu trả lời IELTS / VSTEP Speaking.",
        exampleLeft: "I really love cooking at home",
        exampleConnector: ", but ",
        exampleRight: "I am usually too busy on weekdays."
    },
    {
        word: "so",
        meaning: "nên / vì vậy (kết quả)",
        badgeClass: "bg-amber-500/20 text-amber-300 border-amber-400/30",
        highlightClass: "text-amber-300 border-amber-500/40 bg-amber-500/15",
        formulaLeft: "S1 + V1",
        connectorToken: ", so",
        formulaRight: "S2 + V2",
        desc: "Nêu lý do thực tế ở vế trước rồi chốt thói quen/hành động ở vế sau (gần gũi và tự nhiên trong giao tiếp hơn 'therefore').",
        exampleLeft: "Coffee helps me stay awake and focused",
        exampleConnector: ", so ",
        exampleRight: "I always drink a cup every morning."
    },
    {
        word: "or",
        meaning: "hoặc (2 lựa chọn linh hoạt)",
        badgeClass: "bg-sky-500/20 text-sky-300 border-sky-400/30",
        highlightClass: "text-sky-300 border-sky-500/40 bg-sky-500/15",
        formulaLeft: "S1 + V1",
        connectorToken: ", or",
        formulaRight: "S2 + V2",
        desc: "Kể 2 hoạt động thay đổi tùy tâm trạng hoặc hoàn cảnh khi nói về thời gian rảnh, cuối tuần, mua sắm.",
        exampleLeft: "On weekends, I usually go to a cafe with friends",
        exampleConnector: ", or ",
        exampleRight: "I just stay at home to read books."
    }
];

const CAU_GHEP_FILTER_TABS = [
    { id: "all", label: "Tất cả (24 câu)" },
    { id: "hometown", label: "Quê hương, Nhà ở & Thời tiết (6)" },
    { id: "daily_life", label: "Ăn uống & Thói quen hằng ngày (6)" },
    { id: "work_study", label: "Học tập, Công việc & Sở thích (6)" },
    { id: "travel_tech", label: "Du lịch, Đi lại & Đời sống (6)" }
];

// ==========================================
// DỮ LIỆU 24 CÂU GHÉP GIAO TIẾP IELTS / VSTEP SPEAKING
// ==========================================

const CAU_GHEP_SPEAKING_ITEMS = [
    // --- NHÓM 1: QUÊ HƯƠNG, NHÀ Ở & THỜI TIẾT (6 CÂU) ---
    {
        id: "cg-01",
        category: "hometown",
        categoryLabel: "Speaking • My Hometown",
        focus: "Nối bằng , but",
        isCommaTrap: false,
        vn: "Quê mình khá nhỏ, nhưng nhịp sống ở đây rất yên bình và dễ chịu.",
        en: "My hometown is quite small, but the pace of life here is very peaceful and pleasant.",
        accepted: [
            "My hometown is pretty small, but the pace of life here is very peaceful and pleasant.",
            "My hometown is rather small, but the pace of life here is very peaceful and pleasant.",
            "My hometown is quite small, but the pace of life here is really peaceful and pleasant.",
            "My hometown is quite small, but the pace of life here is very peaceful and comfortable.",
            "My hometown is pretty small, but the pace of life here is very peaceful and comfortable.",
            "My hometown is quite small, but life here is very peaceful and pleasant.",
            "My hometown is quite small, but life here is very peaceful and comfortable."
        ],
        frame: "My hometown + is + Adj, but + the pace of life here + is + Adj",
        hints: [
            "my hometown: quê mình",
            "quite / pretty small: khá nhỏ",
            "but: nhưng (nối 2 mệnh đề)",
            "the pace of life: nhịp sống",
            "peaceful and pleasant: yên bình và dễ chịu"
        ],
        breakdown: "[Câu đơn 1: My hometown is quite small] + [, but] + [Câu đơn 2: the pace of life here is very peaceful and pleasant]",
        note: "Cả hai vế đều có Chủ ngữ + Động từ riêng (My hometown is... / the pace of life is...), nên bắt buộc có ', but' làm cầu nối."
    },
    {
        id: "cg-02",
        category: "hometown",
        categoryLabel: "Speaking • My Hometown",
        focus: "Bẫy dấu phẩy → Thêm từ nối",
        isCommaTrap: true,
        vn: "Người dân ở quê mình rất thân thiện, họ luôn sẵn sàng giúp đỡ khách du lịch.",
        en: "People in my hometown are very friendly, and they are always willing to help tourists.",
        accepted: [
            "People in my hometown are very friendly, and they are always ready to help tourists.",
            "People in my hometown are really friendly, and they are always willing to help tourists.",
            "People in my hometown are very friendly, so they are always willing to help tourists.",
            "People in my hometown are very friendly, so they are always ready to help tourists.",
            "The people in my hometown are very friendly, and they are always willing to help tourists.",
            "The people in my hometown are very friendly, and they are always ready to help tourists.",
            "Locals in my hometown are very friendly, and they are always willing to help tourists.",
            "People in my hometown are very friendly, and they are always willing to help visitors.",
            "People in my hometown are very friendly, so they are always willing to help visitors."
        ],
        frame: "People in my hometown + are + Adj, and / so + they + are always willing to + Vo",
        hints: [
            "people in my hometown: người dân ở quê mình",
            "and / so: và / vì vậy (BẮT BUỘC thêm để nối 2 câu!)",
            "be willing / ready to help: sẵn sàng giúp đỡ",
            "tourists / visitors: khách du lịch"
        ],
        breakdown: "[Câu đơn 1: People in my hometown are very friendly] + [, and] + [Câu đơn 2: they are always willing to help tourists]",
        note: "Trong tiếng Việt ta hay nói liền 2 câu chỉ ngăn bằng dấu phẩy, nhưng tiếng Anh bắt buộc phải thêm ', and' (thêm ý) hoặc ', so' (chỉ kết quả) trước 'they'."
    },
    {
        id: "cg-03",
        category: "hometown",
        categoryLabel: "Speaking • Accommodation",
        focus: "Nối bằng , but",
        isCommaTrap: false,
        vn: "Căn hộ hiện tại của mình không quá rộng, nhưng nó rất ấm cúng và tràn ngập ánh sáng tự nhiên.",
        en: "My current apartment is not very spacious, but it is very cozy and full of natural light.",
        accepted: [
            "My current flat is not very spacious, but it is very cozy and full of natural light.",
            "My current apartment is not too spacious, but it is very cozy and full of natural light.",
            "My current flat is not too spacious, but it is very cozy and full of natural light.",
            "My current apartment is not too big, but it is very cozy and full of natural light.",
            "My current flat is not too big, but it is very cozy and full of natural light.",
            "My current apartment is not very large, but it is very cozy and full of natural light.",
            "My apartment is not very spacious, but it is very cozy and full of natural light.",
            "My current apartment is not very spacious, but it is really cozy and full of natural light."
        ],
        frame: "My current apartment + is not very + Adj, but + it + is + Adj + and + Adj",
        hints: [
            "my current apartment / flat: căn hộ hiện tại của mình",
            "spacious: rộng rãi",
            "cozy: ấm cúng",
            "full of natural light: tràn ngập ánh sáng tự nhiên"
        ],
        breakdown: "[Câu đơn 1: My current apartment is not very spacious] + [, but] + [Câu đơn 2: it is very cozy and full of natural light]",
        note: "Khung 'is not very ..., but it is ...' cực kỳ hữu dụng trong Speaking Part 1 khi miêu tả nhà cửa, phòng ngủ hoặc nơi làm việc."
    },
    {
        id: "cg-04",
        category: "hometown",
        categoryLabel: "Speaking • Neighbourhood",
        focus: "Nối bằng , so",
        isCommaTrap: false,
        vn: "Nhà mình nằm gần một công viên lớn, vì vậy mình thường đi dạo ở đó vào mỗi buổi tối.",
        en: "My house is near a big park, so I usually go for a walk there every evening.",
        accepted: [
            "My house is located near a big park, so I usually go for a walk there every evening.",
            "My house is close to a big park, so I usually go for a walk there every evening.",
            "My house is near a large park, so I usually go for a walk there every evening.",
            "My house is located near a large park, so I usually go for a walk there every evening.",
            "My house is close to a large park, so I usually go for a walk there every evening.",
            "My house is near a big park, so I often go for a walk there every evening.",
            "My house is near a big park, so I usually take a walk there every evening.",
            "My house is located near a big park, so I often take a walk there every evening.",
            "My home is near a big park, so I usually go for a walk there every evening."
        ],
        frame: "My house + is (located) near + Cụm DT, so + I + usually + V + ...",
        hints: [
            "be (located) near / close to: nằm gần",
            "a big / large park: một công viên lớn",
            "so: vì vậy",
            "go for a walk / take a walk: đi dạo",
            "every evening: mỗi buổi tối"
        ],
        breakdown: "[Câu đơn 1: My house is near a big park] + [, so] + [Câu đơn 2: I usually go for a walk there every evening]",
        note: "Trong giao tiếp Speaking, dùng ', so' để nối nguyên nhân - kết quả nghe tự nhiên, đời thường hơn rất nhiều so với 'therefore'."
    },
    {
        id: "cg-05",
        category: "hometown",
        categoryLabel: "Speaking • Weather",
        focus: "Nối bằng , so",
        isCommaTrap: false,
        vn: "Mùa hè ở thành phố của mình cực kỳ nóng và oi bức, nên mình thích ở trong phòng có máy lạnh hơn.",
        en: "Summer in my city is extremely hot and humid, so I prefer staying in an air-conditioned room.",
        accepted: [
            "The summer in my city is extremely hot and humid, so I prefer staying in an air-conditioned room.",
            "Summer in my city is extremely hot and humid, so I prefer to stay in an air-conditioned room.",
            "The summer in my city is extremely hot and humid, so I prefer to stay in an air-conditioned room.",
            "Summers in my city are extremely hot and humid, so I prefer staying in an air-conditioned room.",
            "Summer in my city is really hot and humid, so I prefer staying in an air-conditioned room.",
            "Summer in my city is very hot and humid, so I prefer staying in an air-conditioned room.",
            "Summer in my city is extremely hot and muggy, so I prefer staying in an air-conditioned room."
        ],
        frame: "Summer in my city + is + Adv + Adj, so + I + prefer + V-ing / to Vo",
        hints: [
            "summer in my city: mùa hè ở thành phố của mình",
            "extremely hot and humid: cực kỳ nóng và oi bức",
            "prefer + V-ing / to Vo: thích làm gì hơn",
            "an air-conditioned room: phòng có máy lạnh"
        ],
        breakdown: "[Câu đơn 1: Summer in my city is extremely hot and humid] + [, so] + [Câu đơn 2: I prefer staying in an air-conditioned room]",
        note: "Sau 'prefer' bạn có thể dùng 'staying' hoặc 'to stay'; nhớ dùng mạo từ 'an' trước 'air-conditioned room' vì bắt đầu bằng nguyên âm."
    },
    {
        id: "cg-06",
        category: "hometown",
        categoryLabel: "Speaking • City Life",
        focus: "Nối bằng , and",
        isCommaTrap: false,
        vn: "Chi phí sinh hoạt ở đây khá hợp lý, và giao thông công cộng cũng rất thuận tiện.",
        en: "The cost of living here is quite reasonable, and public transport is also very convenient.",
        accepted: [
            "The cost of living here is quite reasonable, and public transportation is also very convenient.",
            "The cost of living here is pretty reasonable, and public transport is also very convenient.",
            "The cost of living here is quite affordable, and public transport is also very convenient.",
            "The cost of living here is quite reasonable, and the public transport is also very convenient.",
            "The cost of living here is quite reasonable, and public transport is very convenient too.",
            "Living costs here are quite reasonable, and public transport is also very convenient."
        ],
        frame: "The cost of living here + is + Adj, and + public transport + is also + Adj",
        hints: [
            "the cost of living: chi phí sinh hoạt",
            "quite reasonable / affordable: khá hợp lý",
            "public transport: giao thông công cộng",
            "convenient: thuận tiện"
        ],
        breakdown: "[Câu đơn 1: The cost of living here is quite reasonable] + [, and] + [Câu đơn 2: public transport is also very convenient]",
        note: "Chủ ngữ chính của vế 1 là 'The cost' (số ít) và vế 2 là 'public transport' (không đếm được) nên cả hai đều đi với động từ 'is'."
    },

    // --- NHÓM 2: ĂN UỐNG & THÓI QUEN HẰNG NGÀY (6 CÂU) ---
    {
        id: "cg-07",
        category: "daily_life",
        categoryLabel: "Speaking • Home Cooking",
        focus: "Nối bằng , but",
        isCommaTrap: false,
        vn: "Mình rất thích tự nấu ăn ở nhà, nhưng các ngày trong tuần mình thường quá bận rộn.",
        en: "I really love cooking at home, but I am usually too busy on weekdays.",
        accepted: [
            "I really like cooking at home, but I am usually too busy on weekdays.",
            "I really enjoy cooking at home, but I am usually too busy on weekdays.",
            "I really love cooking at home, but I am often too busy on weekdays.",
            "I really like cooking at home, but I am often too busy on weekdays.",
            "I really enjoy cooking at home, but I am often too busy on weekdays.",
            "I really love to cook at home, but I am usually too busy on weekdays.",
            "I really love cooking by myself at home, but I am usually too busy on weekdays.",
            "I really love cooking at home, but on weekdays I am usually too busy."
        ],
        frame: "I + really love + V-ing, but + I + am usually + too + Adj + on weekdays",
        hints: [
            "really love / enjoy cooking at home: rất thích nấu ăn ở nhà",
            "but: nhưng",
            "too busy: quá bận rộn",
            "on weekdays: vào các ngày trong tuần"
        ],
        breakdown: "[Câu đơn 1: I really love cooking at home] + [, but] + [Câu đơn 2: I am usually too busy on weekdays]",
        note: "Lưu ý vị trí trạng từ chỉ tần suất: 'usually / often' đứng SAU động từ tobe ('I am usually too busy')."
    },
    {
        id: "cg-08",
        category: "daily_life",
        categoryLabel: "Speaking • Morning Routine",
        focus: "Nối bằng , so",
        isCommaTrap: false,
        vn: "Cà phê giúp mình tỉnh táo và tập trung hơn, vì vậy mình luôn uống một tách vào mỗi buổi sáng.",
        en: "Coffee helps me stay awake and focused, so I always drink a cup every morning.",
        accepted: [
            "Coffee helps me stay awake and more focused, so I always drink a cup every morning.",
            "Coffee helps me stay awake and concentrate better, so I always drink a cup every morning.",
            "Coffee helps me stay alert and focused, so I always drink a cup every morning.",
            "Coffee helps me stay awake and focused, so I always have a cup every morning.",
            "Coffee helps me stay awake and more focused, so I always have a cup every morning.",
            "Coffee helps me keep awake and focused, so I always drink a cup every morning."
        ],
        frame: "Coffee + helps me + Vo, so + I + always + drink / have + a cup + every morning",
        hints: [
            "help me + Vo: giúp mình làm gì",
            "stay awake and (more) focused: tỉnh táo và tập trung hơn",
            "so: vì vậy",
            "drink / have a cup: uống một tách"
        ],
        breakdown: "[Câu đơn 1: Coffee helps me stay awake and focused] + [, so] + [Câu đơn 2: I always drink a cup every morning]",
        note: "'Coffee' nói chung là danh từ không đếm được ở ngôi thứ 3 số ít nên động từ 'helps' phải chia thêm -s."
    },
    {
        id: "cg-09",
        category: "daily_life",
        categoryLabel: "Speaking • Eating Out",
        focus: "Bẫy dấu phẩy → Thêm từ nối",
        isCommaTrap: true,
        vn: "Quán ăn nhỏ đó nằm trong một con hẻm yên tĩnh, đồ ăn ở đó lại cực kỳ ngon và rẻ.",
        en: "That small restaurant is in a quiet alley, but the food there is extremely delicious and cheap.",
        accepted: [
            "That small restaurant is located in a quiet alley, but the food there is extremely delicious and cheap.",
            "That small restaurant is in a quiet alley, and the food there is extremely delicious and cheap.",
            "That small restaurant is located in a quiet alley, and the food there is extremely delicious and cheap.",
            "That little restaurant is in a quiet alley, but the food there is extremely delicious and cheap.",
            "That small eatery is in a quiet alley, but the food there is extremely delicious and cheap.",
            "That small restaurant is in a quiet alley, but the food there is really tasty and affordable.",
            "That small restaurant is in a quiet alley, but the food there is extremely tasty and cheap.",
            "That small restaurant is in a quiet alley, but the food there is very delicious and cheap."
        ],
        frame: "That small restaurant + is in + Cụm DT, but / and + the food there + is + Adj",
        hints: [
            "that small restaurant: quán ăn nhỏ đó",
            "in a quiet alley: trong một con hẻm yên tĩnh",
            "but / and: nhưng / và (ĐỪNG nối trơ bằng dấu phẩy!)",
            "extremely delicious / tasty and cheap: cực kỳ ngon và rẻ"
        ],
        breakdown: "[Câu đơn 1: That small restaurant is in a quiet alley] + [, but] + [Câu đơn 2: the food there is extremely delicious and cheap]",
        note: "Câu tiếng Việt dùng từ 'lại' để đối lập ngầm mà không có chữ 'nhưng'; khi sang tiếng Anh bạn phải chủ động thêm ', but' (hoặc ', and') giữa 2 mệnh đề."
    },
    {
        id: "cg-10",
        category: "daily_life",
        categoryLabel: "Speaking • Food Preferences",
        focus: "Nối bằng , but",
        isCommaTrap: false,
        vn: "Mình rất mê đồ ăn cay Hàn Quốc, nhưng dạ dày của mình không tốt lắm.",
        en: "I am really into spicy Korean food, but my stomach is not very good.",
        accepted: [
            "I really love spicy Korean food, but my stomach is not very good.",
            "I really like spicy Korean food, but my stomach is not very good.",
            "I am a big fan of spicy Korean food, but my stomach is not very good.",
            "I am really into Korean spicy food, but my stomach is not very good.",
            "I really love Korean spicy food, but my stomach is not very good.",
            "I am really into spicy Korean food, but I have a sensitive stomach.",
            "I really love spicy Korean food, but my stomach is quite weak."
        ],
        frame: "I + am really into / really love + Cụm DT, but + my stomach + is not very good",
        hints: [
            "be really into / really love: rất mê, rất thích",
            "spicy Korean food: đồ ăn cay Hàn Quốc",
            "but: nhưng",
            "my stomach: dạ dày của mình",
            "not very good: không tốt lắm"
        ],
        breakdown: "[Câu đơn 1: I am really into spicy Korean food] + [, but] + [Câu đơn 2: my stomach is not very good]",
        note: "Cụm 'be really into + Danh từ / V-ing' là cách diễn đạt sở thích rất tự nhiên, giúp ghi điểm từ vựng giao tiếp trong Speaking."
    },
    {
        id: "cg-11",
        category: "daily_life",
        categoryLabel: "Speaking • Evening Routine",
        focus: "Nối bằng , or",
        isCommaTrap: false,
        vn: "Sau bữa tối, mình thường nghe nhạc nhẹ để thư giãn, hoặc mình trò chuyện với bố mẹ ở phòng khách.",
        en: "After dinner, I usually listen to soft music to relax, or I chat with my parents in the living room.",
        accepted: [
            "After dinner, I usually listen to soft music to relax, or chat with my parents in the living room.",
            "After dinner, I often listen to soft music to relax, or I chat with my parents in the living room.",
            "After dinner, I usually listen to light music to relax, or I chat with my parents in the living room.",
            "After dinner, I usually listen to gentle music to relax, or I chat with my parents in the living room.",
            "After dinner, I usually listen to soft music to unwind, or I chat with my parents in the living room.",
            "After dinner, I usually listen to soft music to relax, or I talk with my parents in the living room.",
            "After dinner, I usually listen to soft music to relax, or I talk to my parents in the living room."
        ],
        frame: "After dinner, I usually + V1 ..., or + I + V2 ...",
        hints: [
            "listen to soft / light music: nghe nhạc nhẹ",
            "to relax / unwind: để thư giãn",
            "or: hoặc",
            "chat / talk with my parents: trò chuyện với bố mẹ",
            "in the living room: ở phòng khách"
        ],
        breakdown: "[Câu đơn 1: After dinner, I usually listen to soft music to relax] + [, or] + [Câu đơn 2: I chat with my parents in the living room]",
        note: "Dùng ', or' để kể 2 hoạt động buổi tối giúp câu trả lời dài tự nhiên và linh hoạt hơn nhiều so với chỉ nêu 1 ý ngắn."
    },
    {
        id: "cg-12",
        category: "daily_life",
        categoryLabel: "Speaking • Daily Life",
        focus: "Nối bằng , so (2 thì khác nhau)",
        isCommaTrap: false,
        vn: "Tối qua mình đã thức quá khuya để hoàn thành bài tập, nên sáng nay mình cảm thấy hơi mệt.",
        en: "Last night I stayed up too late to finish my assignment, so I feel a bit tired this morning.",
        accepted: [
            "I stayed up too late to finish my assignment last night, so I feel a bit tired this morning.",
            "Last night I stayed up too late to finish my homework, so I feel a bit tired this morning.",
            "I stayed up too late to finish my homework last night, so I feel a bit tired this morning.",
            "Last night I stayed up too late to complete my assignment, so I feel a little tired this morning.",
            "Last night I stayed up too late to finish my assignment, so I feel a little tired this morning.",
            "Last night I stayed up too late to finish my homework, so I feel a little tired this morning.",
            "Last night I stayed up too late to finish my assignment, so this morning I feel a bit tired.",
            "Last night I stayed up too late to finish my homework, so this morning I feel a bit tired."
        ],
        frame: "Last night I + V2/ed ..., so + I + feel + a bit tired + this morning",
        hints: [
            "stay up too late (stayed up): thức quá khuya",
            "finish my assignment / homework: hoàn thành bài tập",
            "so: nên",
            "feel a bit / a little tired: cảm thấy hơi mệt"
        ],
        breakdown: "[Câu đơn 1 (Quá khứ): Last night I stayed up too late to finish my assignment] + [, so] + [Câu đơn 2 (Hiện tại): I feel a bit tired this morning]",
        note: "Hai mệnh đề của câu ghép hoàn toàn có thể chia ở 2 thì khác nhau tùy theo mốc thời gian riêng của từng vế ('Last night' → 'stayed', 'this morning' → 'feel')."
    },

    // --- NHÓM 3: HỌC TẬP, CÔNG VIỆC & SỞ THÍCH (6 CÂU) ---
    {
        id: "cg-13",
        category: "work_study",
        categoryLabel: "Speaking • Study & Major",
        focus: "Nối bằng , but",
        isCommaTrap: false,
        vn: "Chuyên ngành đại học của mình khá thử thách, nhưng các giảng viên luôn hỗ trợ sinh viên rất nhiệt tình.",
        en: "My university major is quite challenging, but the lecturers are always very supportive of students.",
        accepted: [
            "My major at university is quite challenging, but the lecturers are always very supportive of students.",
            "My university major is quite challenging, but the lecturers always support students enthusiastically.",
            "My university major is pretty challenging, but the lecturers are always very supportive.",
            "My university major is quite challenging, but the lecturers are always very supportive.",
            "My university major is quite challenging, but the lecturers are always very helpful to students.",
            "My college major is quite challenging, but the professors are always very supportive of students.",
            "My university major is quite demanding, but the lecturers are always very supportive of students."
        ],
        frame: "My university major + is + Adj, but + the lecturers + are always + Adj",
        hints: [
            "my university major: chuyên ngành đại học của mình",
            "quite challenging / demanding: khá thử thách",
            "the lecturers: các giảng viên",
            "be very supportive (of students): hỗ trợ (sinh viên) rất nhiệt tình"
        ],
        breakdown: "[Câu đơn 1: My university major is quite challenging] + [, but] + [Câu đơn 2: the lecturers are always very supportive of students]",
        note: "Tính từ 'supportive' (luôn tận tình nâng đỡ, hỗ trợ) là từ vựng cực đắt giá khi nói về thầy cô, gia đình hoặc đồng nghiệp."
    },
    {
        id: "cg-14",
        category: "work_study",
        categoryLabel: "Speaking • Learning English",
        focus: "Nối bằng , so",
        isCommaTrap: false,
        vn: "Tiếng Anh rất cần thiết cho công việc tương lai của mình, vì vậy mình luyện nghe podcast mỗi ngày.",
        en: "English is very important for my future career, so I practice listening to podcasts every day.",
        accepted: [
            "English is essential for my future career, so I practice listening to podcasts every day.",
            "English is very necessary for my future job, so I practice listening to podcasts every day.",
            "English is very important for my future job, so I practice listening to podcasts every day.",
            "English is really essential for my future career, so I practice listening to podcasts every day.",
            "English is very essential for my future career, so I practice listening to podcasts every day.",
            "English is essential for my future job, so I practice listening to podcasts every day.",
            "English is necessary for my future career, so I practice listening to podcasts every day."
        ],
        frame: "English + is + Adj + for ..., so + I + practice + V-ing + every day",
        hints: [
            "important / essential / necessary for: cần thiết, quan trọng cho",
            "my future career / job: công việc tương lai của mình",
            "practice + V-ing: luyện tập làm gì",
            "listen to podcasts: nghe podcast"
        ],
        breakdown: "[Câu đơn 1: English is very important for my future career] + [, so] + [Câu đơn 2: I practice listening to podcasts every day]",
        note: "Ghi nhớ cấu trúc 'practice + V-ing' (practice listening), tuyệt đối không viết 'practice to listen'."
    },
    {
        id: "cg-15",
        category: "work_study",
        categoryLabel: "Speaking • Free Time",
        focus: "Nối bằng , or",
        isCommaTrap: false,
        vn: "Vào cuối tuần, mình thường đi cà phê với bạn thân, hoặc mình chỉ ở nhà đọc sách.",
        en: "On weekends, I usually go to a coffee shop with my close friends, or I just stay at home to read books.",
        accepted: [
            "On weekends, I usually go to a cafe with my close friends, or I just stay at home to read books.",
            "On weekends, I usually go to a coffee shop with my close friends, or I just stay home and read books.",
            "On weekends, I usually go to a cafe with my close friends, or I just stay home and read books.",
            "On weekends, I usually go to a coffee shop with my best friend, or I just stay at home to read books.",
            "On weekends, I usually go to a cafe with my best friend, or I just stay at home to read books.",
            "At weekends, I usually go to a coffee shop with my close friends, or I just stay at home to read books.",
            "On weekends, I usually hang out at a cafe with my close friends, or I just stay at home to read books.",
            "On weekends, I usually go to a cafe with my close friends, or just stay at home to read books."
        ],
        frame: "On weekends, I usually + V1 ..., or + I just + stay at home to + Vo",
        hints: [
            "on weekends: vào cuối tuần",
            "go to a coffee shop / cafe: đi cà phê",
            "my close friends / best friend: bạn thân",
            "stay (at) home to read books: ở nhà đọc sách"
        ],
        breakdown: "[Câu đơn 1: On weekends, I usually go to a coffee shop with my close friends] + [, or] + [Câu đơn 2: I just stay at home to read books]",
        note: "Dấu phẩy sau 'On weekends,' chỉ dùng để tách trạng ngữ thời gian đầu câu; còn ', or' mới là từ nối ghép 2 mệnh đề độc lập."
    },
    {
        id: "cg-16",
        category: "work_study",
        categoryLabel: "Speaking • Sports & Health",
        focus: "Nối bằng , and",
        isCommaTrap: false,
        vn: "Mình chạy bộ ở công viên ba lần một tuần, và thói quen này giúp mình giảm căng thẳng rất hiệu quả.",
        en: "I go jogging in the park three times a week, and this habit helps me reduce stress very effectively.",
        accepted: [
            "I jog in the park three times a week, and this habit helps me reduce stress very effectively.",
            "I go jogging in the park three times a week, and this habit helps me relieve stress very effectively.",
            "I go for a jog in the park three times a week, and this habit helps me reduce stress very effectively.",
            "I go jogging at the park three times a week, and this habit helps me reduce stress very effectively.",
            "I go jogging in the park three times a week, and this habit helps me relieve stress effectively.",
            "I go jogging in the park three times a week, and it helps me reduce stress very effectively."
        ],
        frame: "I + go jogging + ..., and + this habit + helps me + Vo + Adv",
        hints: [
            "go jogging: chạy bộ",
            "three times a week: ba lần một tuần",
            "this habit: thói quen này",
            "reduce / relieve stress: giảm căng thẳng",
            "very effectively: rất hiệu quả"
        ],
        breakdown: "[Câu đơn 1: I go jogging in the park three times a week] + [, and] + [Câu đơn 2: this habit helps me reduce stress very effectively]",
        note: "Mẹo Speaking cực hay: Nêu hoạt động ở vế 1, rồi nối bằng ', and this habit helps me...' để nói tiếp lợi ích ở vế 2!"
    },
    {
        id: "cg-17",
        category: "work_study",
        categoryLabel: "Speaking • Hobbies",
        focus: "Nối bằng , but",
        isCommaTrap: false,
        vn: "Mình rất muốn học chơi đàn guitar, nhưng hiện tại mình chưa có đủ thời gian rảnh.",
        en: "I really want to learn to play the guitar, but I do not have enough free time right now.",
        accepted: [
            "I really want to learn how to play the guitar, but I do not have enough free time right now.",
            "I would really like to learn to play the guitar, but I do not have enough free time right now.",
            "I really want to learn to play the guitar, but currently I do not have enough free time.",
            "I really want to learn how to play the guitar, but currently I do not have enough free time.",
            "I really want to learn to play the guitar, but at the moment I do not have enough free time.",
            "I really want to learn to play the guitar, but I do not have enough spare time right now.",
            "I really want to learn guitar, but I do not have enough free time right now."
        ],
        frame: "I + really want to + Vo, but + I + do not have + enough free time + right now",
        hints: [
            "learn (how) to play the guitar: học chơi đàn guitar",
            "but: nhưng",
            "enough free / spare time: đủ thời gian rảnh",
            "right now / currently: hiện tại"
        ],
        breakdown: "[Câu đơn 1: I really want to learn to play the guitar] + [, but] + [Câu đơn 2: I do not have enough free time right now]",
        note: "Tên nhạc cụ đi sau 'play' thường có mạo từ 'the' ('play the guitar / play the piano'), và 'enough' đứng TRƯỚC danh từ ('enough free time')."
    },
    {
        id: "cg-18",
        category: "work_study",
        categoryLabel: "Speaking • Workplace",
        focus: "Bẫy dấu phẩy → Thêm từ nối",
        isCommaTrap: true,
        vn: "Đồng nghiệp ở công ty mình rất hòa đồng, không khí làm việc lúc nào cũng vui vẻ và thoải mái.",
        en: "My coworkers are very sociable, so the working atmosphere is always cheerful and comfortable.",
        accepted: [
            "My colleagues are very sociable, so the working atmosphere is always cheerful and comfortable.",
            "My coworkers are very friendly, so the working atmosphere is always cheerful and comfortable.",
            "My colleagues are very easygoing, so the working atmosphere is always cheerful and comfortable.",
            "My coworkers are very sociable, and the working atmosphere is always cheerful and comfortable.",
            "My colleagues are very sociable, and the working atmosphere is always cheerful and comfortable.",
            "Coworkers at my company are very sociable, so the working atmosphere is always cheerful and comfortable.",
            "Colleagues at my company are very sociable, so the working atmosphere is always cheerful and comfortable.",
            "Coworkers at my company are very sociable, so the working environment is always cheerful and comfortable.",
            "My colleagues are very sociable, so the work environment is always fun and comfortable."
        ],
        frame: "My coworkers + are + Adj, so / and + the working atmosphere + is always + Adj",
        hints: [
            "my coworkers / colleagues: đồng nghiệp của mình",
            "sociable / easygoing: hòa đồng",
            "so / and: nên / và (NHỚ thêm từ nối giữa 2 câu!)",
            "the working atmosphere / environment: không khí làm việc",
            "cheerful and comfortable: vui vẻ và thoải mái"
        ],
        breakdown: "[Câu đơn 1: My coworkers are very sociable] + [, so] + [Câu đơn 2: the working atmosphere is always cheerful and comfortable]",
        note: "Dù câu tiếng Việt không xuất hiện chữ 'vì vậy' hay 'và', hai vế vẫn là 2 câu đơn độc lập nên sang tiếng Anh bắt buộc dùng ', so' hoặc ', and'."
    },

    // --- NHÓM 4: DU LỊCH, ĐI LẠI & ĐỜI SỐNG CÔNG NGHỆ (6 CÂU) ---
    {
        id: "cg-19",
        category: "travel_tech",
        categoryLabel: "Speaking • Transport",
        focus: "Nối bằng , so",
        isCommaTrap: false,
        vn: "Giao thông vào giờ cao điểm cực kỳ đông đúc, nên mình thường đi học bằng xe buýt.",
        en: "Traffic during rush hour is extremely crowded, so I usually go to school by bus.",
        accepted: [
            "The traffic during rush hour is extremely crowded, so I usually go to school by bus.",
            "Traffic during rush hour is extremely congested, so I usually go to school by bus.",
            "The traffic during rush hour is extremely heavy, so I usually go to school by bus.",
            "Traffic during rush hour is extremely heavy, so I usually go to school by bus.",
            "Traffic during rush hour is extremely crowded, so I usually take the bus to school.",
            "Traffic during rush hour is extremely heavy, so I usually take the bus to school.",
            "Traffic during rush hour is extremely congested, so I usually take the bus to school.",
            "Traffic at rush hour is extremely crowded, so I usually go to school by bus."
        ],
        frame: "Traffic during rush hour + is + Adv + Adj, so + I + usually + V ...",
        hints: [
            "traffic during rush hour: giao thông vào giờ cao điểm",
            "extremely crowded / heavy / congested: cực kỳ đông đúc, kẹt cứng",
            "so: nên",
            "go to school by bus / take the bus to school: đi học bằng xe buýt"
        ],
        breakdown: "[Câu đơn 1: Traffic during rush hour is extremely crowded] + [, so] + [Câu đơn 2: I usually go to school by bus]",
        note: "'Traffic' là danh từ không đếm được nên đi với 'is'; bạn có thể dùng 'go to school by bus' hoặc 'take the bus to school' đều rất tự nhiên."
    },
    {
        id: "cg-20",
        category: "travel_tech",
        categoryLabel: "Speaking • Travelling",
        focus: "Nối bằng , and",
        isCommaTrap: false,
        vn: "Đà Lạt có phong cảnh thiên nhiên tuyệt đẹp, và thời tiết ở đó mát mẻ quanh năm.",
        en: "Da Lat has beautiful natural scenery, and the weather there is cool all year round.",
        accepted: [
            "Da Lat has stunning natural scenery, and the weather there is cool all year round.",
            "Da Lat has breathtaking natural scenery, and the weather there is cool all year round.",
            "Da Lat has gorgeous natural scenery, and the weather there is cool all year round.",
            "Da Lat has very beautiful natural scenery, and the weather there is cool all year round.",
            "Da Lat has beautiful scenery, and the weather there is cool all year round.",
            "Da Lat has stunning scenery, and the weather there is cool all year round."
        ],
        frame: "Da Lat + has + Cụm DT, and + the weather there + is + cool all year round",
        hints: [
            "beautiful / stunning natural scenery: phong cảnh thiên nhiên tuyệt đẹp",
            "and: và",
            "the weather there: thời tiết ở đó",
            "cool all year round: mát mẻ quanh năm"
        ],
        breakdown: "[Câu đơn 1: Da Lat has beautiful natural scenery] + [, and] + [Câu đơn 2: the weather there is cool all year round]",
        note: "Cả 'scenery' và 'weather' đều là danh từ không đếm được (không thêm mạo từ 'a' và không thêm -s)."
    },
    {
        id: "cg-21",
        category: "travel_tech",
        categoryLabel: "Speaking • Travel Style",
        focus: "Nối bằng , but (Chủ ngữ V-ing)",
        isCommaTrap: false,
        vn: "Đi du lịch tự túc đòi hỏi nhiều sự chuẩn bị hơn, nhưng nó mang lại cho mình sự tự do và linh hoạt.",
        en: "Travelling independently requires more preparation, but it gives me freedom and flexibility.",
        accepted: [
            "Solo travel requires more preparation, but it gives me freedom and flexibility.",
            "Independent travel requires more preparation, but it gives me freedom and flexibility.",
            "Travelling on my own requires more preparation, but it gives me freedom and flexibility.",
            "Travelling independently requires more preparation, but it brings me freedom and flexibility.",
            "Travelling independently takes more preparation, but it gives me freedom and flexibility.",
            "Travelling independently requires more preparation, but it gives me more freedom and flexibility."
        ],
        frame: "Travelling independently + requires + Cụm DT, but + it + gives me + Cụm DT",
        hints: [
            "travelling independently / independent travel: đi du lịch tự túc",
            "require more preparation: đòi hỏi nhiều sự chuẩn bị hơn",
            "give me: mang lại cho mình",
            "freedom and flexibility: sự tự do và linh hoạt"
        ],
        breakdown: "[Câu đơn 1: Travelling independently requires more preparation] + [, but] + [Câu đơn 2: it gives me freedom and flexibility]",
        note: "Cụm V-ing làm chủ ngữ ('Travelling independently') luôn chia động từ số ít ('requires'), và ở vế 2 dùng đại từ 'it' để tránh lặp từ."
    },
    {
        id: "cg-22",
        category: "travel_tech",
        categoryLabel: "Speaking • Technology",
        focus: "Nối bằng , but",
        isCommaTrap: false,
        vn: "Điện thoại thông minh giúp việc liên lạc nhanh chóng hơn rất nhiều, nhưng việc lướt mạng xã hội quá lâu khá tốn thời gian.",
        en: "Smartphones make communication much faster, but scrolling through social media for too long is quite time-consuming.",
        accepted: [
            "Smartphones make communication a lot faster, but scrolling through social media for too long is quite time-consuming.",
            "Smartphones make communication much faster, but surfing social media for too long is quite time-consuming.",
            "Smartphones make communication much faster, but browsing social media for too long is quite time-consuming.",
            "Smartphones make communication much faster, but scrolling on social media for too long is quite time-consuming.",
            "Smartphones make communication much faster, but using social media for too long is quite time-consuming.",
            "Smartphones make communication much faster, but scrolling through social media too much is quite time-consuming.",
            "A smartphone makes communication much faster, but scrolling through social media for too long is quite time-consuming."
        ],
        frame: "Smartphones + make + O + Adj, but + V-ing ... + is + quite time-consuming",
        hints: [
            "make communication much faster: giúp việc liên lạc nhanh hơn rất nhiều",
            "scroll through / browse social media: lướt mạng xã hội",
            "for too long: quá lâu",
            "time-consuming: tốn thời gian"
        ],
        breakdown: "[Câu đơn 1: Smartphones make communication much faster] + [, but] + [Câu đơn 2: scrolling through social media for too long is quite time-consuming]",
        note: "Ở vế 2, cả cụm hành động 'scrolling through social media for too long' làm chủ ngữ số ít nên động từ tobe là 'is'."
    },
    {
        id: "cg-23",
        category: "travel_tech",
        categoryLabel: "Speaking • Friends",
        focus: "Nối bằng , but",
        isCommaTrap: false,
        vn: "Mình và bạn thân hiện sống ở hai thành phố khác nhau, nhưng bọn mình vẫn gọi video cho nhau vào mỗi cuối tuần.",
        en: "My best friend and I currently live in two different cities, but we still video call each other every weekend.",
        accepted: [
            "My best friend and I live in two different cities now, but we still video call each other every weekend.",
            "My best friend and I currently live in different cities, but we still video call each other every weekend.",
            "My best friend and I currently live in two different cities, but we still make video calls to each other every weekend.",
            "My best friend and I currently live in two different cities, but we still have a video call every weekend.",
            "My close friend and I currently live in two different cities, but we still video call each other every weekend.",
            "I and my best friend currently live in two different cities, but we still video call each other every weekend."
        ],
        frame: "My best friend and I + live in ..., but + we + still + video call each other + every weekend",
        hints: [
            "my best friend and I: mình và bạn thân",
            "currently: hiện tại",
            "two different cities: hai thành phố khác nhau",
            "video call each other: gọi video cho nhau",
            "every weekend: mỗi cuối tuần"
        ],
        breakdown: "[Câu đơn 1: My best friend and I currently live in two different cities] + [, but] + [Câu đơn 2: we still video call each other every weekend]",
        note: "Trong tiếng Anh lịch sự và tự nhiên, khi ghép chủ ngữ có bản thân mình, hãy đặt người khác trước: 'My best friend and I' (thay vì 'I and my best friend')."
    },
    {
        id: "cg-24",
        category: "travel_tech",
        categoryLabel: "Speaking • Shopping",
        focus: "Nối bằng , or",
        isCommaTrap: false,
        vn: "Mình thường mua quần áo trực tuyến vào các đợt giảm giá, hoặc mình đi dạo trung tâm thương mại cùng chị gái.",
        en: "I usually buy clothes online during sales, or I go window-shopping at the mall with my sister.",
        accepted: [
            "I usually shop for clothes online during sales, or I go window-shopping at the mall with my sister.",
            "I usually buy clothes online during sales, or I walk around the shopping mall with my sister.",
            "I usually buy clothes online during sales, or I stroll around the mall with my sister.",
            "I usually buy clothes online during sales, or I go to the shopping center with my sister.",
            "I usually buy clothes online during sales, or I go to the mall with my older sister.",
            "I usually buy clothes online on sale, or I walk around the shopping mall with my sister.",
            "I usually buy clothes online during sales, or go window-shopping at the mall with my sister."
        ],
        frame: "I + usually + buy clothes online ..., or + I + go window-shopping / walk around the mall ...",
        hints: [
            "buy / shop for clothes online: mua quần áo trực tuyến",
            "during sales: vào các đợt giảm giá",
            "go window-shopping / walk around the shopping mall: đi dạo trung tâm thương mại",
            "with my sister: cùng chị gái"
        ],
        breakdown: "[Câu đơn 1: I usually buy clothes online during sales] + [, or] + [Câu đơn 2: I go window-shopping at the mall with my sister]",
        note: "'Go window-shopping' (đi dạo ngắm đồ ở trung tâm thương mại) là cụm từ vựng tự nhiên rất hay dùng trong chủ đề Shopping của IELTS / VSTEP Speaking."
    }
];

const CAU_GHEP_ITEMS = CAU_GHEP_SPEAKING_ITEMS;

// ==========================================
// CÁC COMPONENT GIAO DIỆN BÀI HỌC CÂU GHÉP
// ==========================================

// --- PHẦN 1: QUY TẮC SỐNG CÒN — KHÔNG NỐI 2 CÂU ĐƠN BẰNG DẤU PHẨY ---
const CauGhepCoreRuleSection = () => (
    <section id="cau-ghep-core-rule" className="scroll-mt-20 md:scroll-mt-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-6">
            {/* Tiêu đề phần 1 */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                    <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                        Phần 1 • Nguyên tắc sống còn khi viết &amp; nói
                    </div>
                    <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-950">
                        Nối 2 Câu Đơn Thành Câu Ghép: Bắt Buộc Có Từ Nối, Không Dùng Dấu Phẩy Trống!
                    </h2>
                </div>
            </div>

            {/* Thanh công thức trực quan 3 khối */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-3">
                    Công thức cấu tạo 1 câu ghép chuẩn (Compound Sentence)
                </div>
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5 sm:gap-3">
                    <div className="flex-1 rounded-xl bg-white border border-blue-200 px-4 py-3 shadow-sm">
                        <div className="text-[11px] font-extrabold uppercase tracking-wide text-blue-600">Câu đơn 1 (Độc lập)</div>
                        <div className="mt-0.5 font-mono text-sm sm:text-base font-extrabold text-slate-900">S1 + V1 ...</div>
                    </div>

                    <div className="shrink-0 flex items-center justify-center">
                        <div className="rounded-xl bg-emerald-600 text-white px-4 py-2.5 font-mono text-sm sm:text-base font-extrabold shadow-sm text-center">
                            , + and / but / so / or
                        </div>
                    </div>

                    <div className="flex-1 rounded-xl bg-white border border-blue-200 px-4 py-3 shadow-sm">
                        <div className="text-[11px] font-extrabold uppercase tracking-wide text-blue-600">Câu đơn 2 (Độc lập)</div>
                        <div className="mt-0.5 font-mono text-sm sm:text-base font-extrabold text-slate-900">S2 + V2 ...</div>
                    </div>
                </div>
            </div>

            {/* Bảng đối chiếu trực quan SAI (Dấu phẩy trống) vs ĐÚNG (Có từ nối) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Ô SAI */}
                <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/50 p-4 sm:p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-rose-700 font-extrabold text-sm sm:text-base">
                            <XCircle size={20} />
                            <span>SAI NGỮ PHÁP: Ghép 2 câu đơn chỉ bằng dấu phẩy</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                            <span className="rounded-lg bg-white border border-rose-200 px-2.5 py-1 font-bold text-slate-800">
                                S1 + V1
                            </span>
                            <span className="rounded-lg bg-rose-600 text-white px-2.5 py-1 font-black shadow-sm">
                                , (thiếu từ nối!)
                            </span>
                            <span className="rounded-lg bg-white border border-rose-200 px-2.5 py-1 font-bold text-slate-800">
                                S2 + V2
                            </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            Trong tiếng Việt, ta quen nói liền <em>“Quê mình khá nhỏ, nhịp sống ở đây rất yên bình”</em>. Nhưng trong tiếng Anh, <strong>dấu phẩy chỉ tạo nhịp nghỉ chứ KHÔNG có chức năng nối 2 câu đơn</strong> (lỗi <em>Comma Splice</em>).
                        </p>
                    </div>

                    <div className="rounded-xl bg-white border border-rose-200 p-3.5 text-xs sm:text-sm leading-relaxed">
                        <div className="text-[11px] font-extrabold uppercase tracking-wide text-rose-600 mb-1">
                            Ví dụ lỗi dịch theo thói quen tiếng Việt
                        </div>
                        <p className="text-slate-800 line-through decoration-rose-500/80 decoration-2">
                            My hometown is quite small<strong className="text-rose-600 font-black px-0.5">,</strong> the pace of life here is very peaceful.
                        </p>
                    </div>
                </div>

                {/* Ô ĐÚNG */}
                <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-sm sm:text-base">
                            <CheckCircle2 size={20} />
                            <span>ĐÚNG CHUẨN: Thêm từ nối sau dấu phẩy</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
                            <span className="rounded-lg bg-white border border-emerald-200 px-2.5 py-1 font-bold text-slate-800">
                                S1 + V1
                            </span>
                            <span className="rounded-lg bg-emerald-600 text-white px-2.5 py-1 font-black shadow-sm">
                                , + and / but / so / or
                            </span>
                            <span className="rounded-lg bg-white border border-emerald-200 px-2.5 py-1 font-bold text-slate-800">
                                S2 + V2
                            </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            Chỉ cần xác định mối quan hệ ý giữa 2 câu đơn (thêm ý, đối lập, kết quả hay lựa chọn) rồi đặt <strong>dấu phẩy + từ nối tương ứng</strong> vào giữa là bạn có ngay một câu ghép tự nhiên, đúng chuẩn.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white border border-emerald-200 p-3.5 text-xs sm:text-sm leading-relaxed">
                        <div className="text-[11px] font-extrabold uppercase tracking-wide text-emerald-700 mb-1">
                            Ví dụ câu ghép chuẩn trong Speaking
                        </div>
                        <p className="text-slate-900 font-medium">
                            My hometown is quite small<strong className="text-emerald-700 font-black bg-emerald-100 px-1.5 py-0.5 rounded mx-0.5">, but</strong> the pace of life here is very peaceful.
                        </p>
                    </div>
                </div>
            </div>

            {/* Lưu ý ngắn gọn về bẫy However / Therefore */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3.5 flex items-start gap-3">
                <AlertTriangle size={19} className="text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                    <strong>Cẩn thận bẫy từ chuyển ý (However / Therefore / Moreover):</strong> Những từ này <strong>không phải</strong> liên từ nối câu ghép nên <strong>không được viết</strong> <code className="bg-white px-1.5 py-0.5 rounded border border-amber-200 text-rose-700 font-bold">S1 + V1, however, S2 + V2</code>. Khi nói câu ghép, hãy dùng <code className="bg-white px-1.5 py-0.5 rounded border border-amber-200 text-emerald-700 font-bold">, but</code> / <code className="bg-white px-1.5 py-0.5 rounded border border-amber-200 text-emerald-700 font-bold">, so</code> (hoặc phải chấm câu tách hẳn <code className="bg-white px-1.5 py-0.5 rounded border border-amber-200 text-slate-800 font-bold">. However,</code>).
                </p>
            </div>
        </div>
    </section>
);

// --- PHẦN 2: 4 TỪ NỐI VÀNG TRONG IELTS / VSTEP SPEAKING ---
const CauGhepConnectorsSection = () => (
    <section id="cau-ghep-connectors" className="scroll-mt-20 md:scroll-mt-8">
        <div className="rounded-2xl bg-slate-900 text-white p-5 sm:p-7 shadow-md border border-slate-800">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-800">
                <div>
                    <div className="text-xs font-black uppercase tracking-wider text-sky-400">
                        Phần 2 • Mở rộng câu trả lời Speaking
                    </div>
                    <h2 className="mt-1 text-xl sm:text-2xl font-extrabold">
                        4 Từ Nối Cốt Lõi Ghép 2 Câu Đơn Mượt Mà
                    </h2>
                </div>
                <div className="rounded-xl bg-sky-400/15 border border-sky-400/30 px-3.5 py-2 text-xs sm:text-sm text-sky-200 font-medium">
                    <strong>Mẹo dấu câu:</strong> Đặt dấu phẩy <strong>ngay trước</strong> <em>and / but / so / or</em> khi nối 2 mệnh đề đầy đủ <strong>S + V</strong>.
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                {CAU_GHEP_CONNECTORS.map((conn) => (
                    <div
                        key={conn.word}
                        className="rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className={`inline-block rounded-lg border px-3 py-0.5 font-mono text-sm font-black ${conn.badgeClass}`}>
                                    {conn.word}
                                </span>
                                <h3 className="font-extrabold text-sm sm:text-base text-white">
                                    {conn.meaning}
                                </h3>
                            </div>

                            {/* Khung công thức trực quan */}
                            <div className="mt-3.5 flex flex-wrap items-center gap-1.5 font-mono text-xs sm:text-[13px]">
                                <span className="rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1 font-bold text-slate-200">
                                    {conn.formulaLeft}
                                </span>
                                <span className={`rounded-lg border px-2.5 py-1 font-black ${conn.highlightClass}`}>
                                    {conn.connectorToken}
                                </span>
                                <span className="rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1 font-bold text-slate-200">
                                    {conn.formulaRight}
                                </span>
                            </div>

                            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                {conn.desc}
                            </p>
                        </div>

                        <div className="mt-3.5 pt-3 border-t border-white/10 text-xs sm:text-sm text-slate-100 leading-relaxed">
                            <span className="text-slate-400 font-bold">Ví dụ: </span>
                            {conn.exampleLeft}
                            <strong className="text-amber-300 font-extrabold">{conn.exampleConnector}</strong>
                            {conn.exampleRight}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// --- CARD LUYỆN DỊCH TỪNG CÂU GHÉP (KHÔNG CÓ NÚT XEM ĐÁP ÁN) ---
const CauGhepPracticeCard = ({ item, index, resetTick, onSolvedChange }) => {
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
        if (cauGhepIsMatch(answer, item)) {
            setStatus("correct");
            setErrorType("none");
            onSolvedChange(item.id, true);
        } else {
            setStatus("wrong");
            setErrorType(cauGhepDetectErrorType(answer));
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
        hometown: "bg-sky-50 text-sky-800 border-sky-200",
        daily_life: "bg-emerald-50 text-emerald-800 border-emerald-200",
        work_study: "bg-indigo-50 text-indigo-800 border-indigo-200",
        travel_tech: "bg-purple-50 text-purple-800 border-purple-200"
    };
    const badgeStyle = categoryBadgeMap[item.category] || categoryBadgeMap.hometown;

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
                {/* Nhãn chủ đề Speaking & Từ nối trọng tâm */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${badgeStyle}`}>
                            {item.categoryLabel}
                        </span>
                        <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold border ${
                                item.isCommaTrap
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

                {/* Ô nhập bản dịch câu ghép */}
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
                        placeholder="Nhập câu ghép tiếng Anh của bạn (nhớ dùng từ nối and / but / so / or)..."
                        className={`w-full rounded-xl border-2 px-3.5 py-2.5 text-sm sm:text-base leading-relaxed outline-none transition-all resize-none overflow-hidden ${
                            isCorrect
                                ? "border-emerald-400 bg-white text-emerald-900 font-bold"
                                : isWrong
                                ? "border-rose-300 bg-white text-rose-900 animate-shake"
                                : "border-slate-200 bg-slate-50/70 text-slate-800 focus:border-sky-500 focus:bg-white"
                        }`}
                    />

                    {status === "empty" && (
                        <div className="text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                            Hãy nhập câu trả lời của bạn trước khi kiểm tra nhé.
                        </div>
                    )}

                    {/* Cảnh báo chuyên biệt nếu học sinh mắc lỗi nối 2 câu đơn chỉ bằng dấu phẩy */}
                    {isWrong && errorType === "comma_splice" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Phát hiện lỗi nối câu bằng dấu phẩy (Comma Splice)!</strong> Trong tiếng Anh không được ghép 2 câu đơn chỉ bằng dấu phẩy — hãy thêm từ nối (<strong>and, but, so, or</strong>) vào giữa hai mệnh đề nhé!
                            </div>
                        </div>
                    )}

                    {/* Cảnh báo chuyên biệt nếu học sinh dùng nhầm ', however,' / ', therefore,' */}
                    {isWrong && errorType === "conjunctive_adverb_splice" && (
                        <div className="text-xs sm:text-sm font-medium text-amber-900 bg-amber-50 border-2 border-amber-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5">
                            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
                            <div>
                                <strong className="font-extrabold">Cẩn thận bẫy từ nối!</strong> <em>However / Therefore</em> không nối được 2 câu đơn sau dấu phẩy. Để tạo câu ghép tự nhiên trong Speaking, hãy đổi sang <strong>, but</strong> hoặc <strong>, so</strong> nhé!
                            </div>
                        </div>
                    )}

                    {isWrong && errorType === "general" && (
                        <div className="text-xs sm:text-sm font-medium text-rose-700 bg-white border border-rose-200 rounded-xl px-3.5 py-2.5">
                            Chưa khớp với câu mẫu. Hãy bấm <strong>Gợi ý từ vựng</strong> để kiểm tra lại từ nối, chia động từ ở cả 2 mệnh đề và từ vựng nhé!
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

                    {/* Khi làm ĐÚNG hiện sơ đồ tách 2 mệnh đề & ghi chú Speaking */}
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

            {/* Thanh nút thao tác (Không có nút Xem đáp án) */}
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
                            : "bg-sky-600 text-white hover:bg-sky-700 shadow-sm"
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

// --- COMPONENT CHÍNH CỦA BÀI HỌC CÂU GHÉP ---
const LessonCauGhep = () => {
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
        ? CAU_GHEP_SPEAKING_ITEMS
        : CAU_GHEP_SPEAKING_ITEMS.filter((item) => item.category === activeFilter);

    const scrollToId = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="space-y-10 sm:space-y-12 animate-pop pb-20 w-full">
            {/* HERO BANNER */}
            <section className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-5 sm:p-8 shadow-sm relative overflow-hidden">
                <div className="absolute right-6 top-6 hidden lg:block opacity-10 text-sky-900 pointer-events-none">
                    <Layers size={120} />
                </div>
                <div className="relative z-10 max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-700">
                        Cấu trúc câu • Mở rộng ý tự nhiên trong Speaking
                    </div>
                    <h1 className="mt-3.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
                        Câu Ghép (Compound Sentences)
                    </h1>
                    <p className="mt-3 text-sm sm:text-lg text-slate-600 leading-relaxed">
                        Nắm chắc nguyên tắc cốt lõi khi nối 2 câu đơn bằng từ nối <strong>(tuyệt đối không ghép trơ bằng dấu phẩy)</strong> và thực hành dịch 24 câu giao tiếp thường ngày trong <strong>IELTS &amp; VSTEP Speaking</strong>.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2.5">
                        <button
                            type="button"
                            onClick={() => scrollToId("cau-ghep-core-rule")}
                            className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-sky-300 hover:text-sky-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            1. Quy tắc nối câu (Tránh lỗi dấu phẩy)
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("cau-ghep-connectors")}
                            className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-sky-300 hover:text-sky-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            2. 4 Từ nối Speaking cốt lõi
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("cau-ghep-practice")}
                            className="px-4 py-2 rounded-xl bg-sky-600 text-white hover:bg-sky-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                        >
                            3. Luyện dịch 24 câu Speaking →
                        </button>
                    </div>
                </div>
            </section>

            {/* PHẦN 1: QUY TẮC CỐT LÕI — KHÔNG GHÉP 2 CÂU ĐƠN BẰNG DẤU PHẨY */}
            <CauGhepCoreRuleSection />

            {/* PHẦN 2: 4 TỪ NỐI VÀNG TRONG IELTS / VSTEP SPEAKING */}
            <CauGhepConnectorsSection />

            {/* PHẦN 3: LUYỆN DỊCH 24 CÂU GHÉP GIAO TIẾP THƯỜNG NGÀY */}
            <section id="cau-ghep-practice" className="scroll-mt-20 md:scroll-mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 shadow-sm overflow-hidden">
                <div className="p-5 sm:p-6 bg-white border-b border-slate-200">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                                Phần 3 • Thực hành giao tiếp IELTS / VSTEP Speaking
                            </div>
                            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950">
                                Dịch Câu Ghép Giao Tiếp Thường Ngày
                            </h2>
                            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                                Hãy nối 2 mệnh đề bằng <strong>and, but, so, or</strong> (chú ý các câu <em>Bẫy dấu phẩy</em> không có sẵn từ nối trong tiếng Việt).
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-extrabold">
                                Hoàn thành: {solvedCount} / {CAU_GHEP_SPEAKING_ITEMS.length}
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

                    {/* Bộ lọc theo nhóm chủ đề Speaking */}
                    <div className="mt-5 flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1">
                        {CAU_GHEP_FILTER_TABS.map((tab) => {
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
                        const globalIndex = CAU_GHEP_SPEAKING_ITEMS.findIndex((x) => x.id === item.id);
                        return (
                            <CauGhepPracticeCard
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
