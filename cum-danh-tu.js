// ==========================================
// BÀI HỌC: CỤM DANH TỪ (NOUN PHRASES)
// Thiết kế gọn phẳng theo phong cách Class Manager
// ==========================================

const CDT_POSSESSIVES = [
    { front: "I", frontVn: "Tôi", back: "my", backVn: "của tôi" },
    { front: "You", frontVn: "Bạn", back: "your", backVn: "của bạn" },
    { front: "He", frontVn: "Anh ấy", back: "his", backVn: "của anh ấy" },
    { front: "She", frontVn: "Cô ấy", back: "her", backVn: "của cô ấy" },
    { front: "It", frontVn: "Nó", back: "its", backVn: "của nó" },
    { front: "We", frontVn: "Chúng tôi", back: "our", backVn: "của chúng tôi" },
    { front: "They", frontVn: "Họ", back: "their", backVn: "của họ" }
];

const CDT_QUANTIFIER_QUESTIONS = [
    {
        id: 1,
        before: "She has",
        hintVn: "nhiều",
        noun: "close friends",
        after: "at school.",
        options: ["much", "many", "a little"],
        correct: "many",
        nounType: "Đếm được số nhiều",
        vn: "Cô ấy có nhiều người bạn thân ở trường.",
        rightExp: "\"friends\" (có -s) là danh từ đếm được số nhiều + nghĩa \"nhiều\" → dùng \"many\" (hoặc \"a lot of\").",
        wrongExp: "\"much\" và \"a little\" chỉ đi với danh từ không đếm được, còn \"friends\" là danh từ đếm được số nhiều."
    },
    {
        id: 2,
        before: "Hurry up! We don't have",
        hintVn: "nhiều",
        noun: "time",
        after: "left.",
        options: ["many", "much", "several"],
        correct: "much",
        nounType: "Không đếm được",
        vn: "Nhanh lên! Chúng ta không còn nhiều thời gian nữa.",
        rightExp: "\"time\" (thời gian) là danh từ không đếm được + nghĩa \"nhiều\" → dùng \"much\".",
        wrongExp: "\"many\" và \"several\" chỉ đi với danh từ đếm được số nhiều, còn \"time\" không đếm được."
    },
    {
        id: 3,
        before: "I bought",
        hintVn: "một vài",
        noun: "apples",
        after: "and some milk at the supermarket.",
        options: ["a little", "a few", "much"],
        correct: "a few",
        nounType: "Đếm được số nhiều",
        vn: "Tôi đã mua một vài quả táo và một ít sữa ở siêu thị.",
        rightExp: "\"apples\" (có -s) là danh từ đếm được số nhiều + nghĩa \"một vài\" → dùng \"a few\" (hoặc \"several\").",
        wrongExp: "\"a little\" và \"much\" chỉ đi với danh từ không đếm được, còn \"apples\" đếm được số nhiều."
    },
    {
        id: 4,
        before: "She only puts",
        hintVn: "một chút",
        noun: "sugar",
        after: "in her coffee.",
        options: ["a few", "a little", "many"],
        correct: "a little",
        nounType: "Không đếm được",
        vn: "Cô ấy chỉ cho một chút đường vào cà phê của mình.",
        rightExp: "\"sugar\" (đường) là danh từ không đếm được + nghĩa \"một chút / một ít\" → dùng \"a little\".",
        wrongExp: "\"a few\" và \"many\" chỉ đi với danh từ đếm được số nhiều, còn \"sugar\" không đếm được."
    },
    {
        id: 5,
        before: "To stay healthy, you should eat",
        hintVn: "ít ... hơn",
        noun: "fast food",
        after: "every week.",
        options: ["several", "many", "less"],
        correct: "less",
        nounType: "Không đếm được",
        vn: "Để giữ sức khỏe, bạn nên ăn ít đồ ăn nhanh hơn mỗi tuần.",
        rightExp: "\"fast food\" (đồ ăn nhanh) là danh từ không đếm được + nghĩa \"ít hơn\" → dùng \"less\".",
        wrongExp: "\"several\" và \"many\" chỉ đi với danh từ đếm được số nhiều và không mang nghĩa \"ít hơn\"."
    },
    {
        id: 6,
        before: "In our class,",
        hintVn: "mỗi",
        noun: "student",
        after: "has a textbook.",
        options: ["many", "each", "some"],
        correct: "each",
        nounType: "Đếm được số ít",
        vn: "Trong lớp chúng tôi, mỗi học sinh đều có một cuốn sách giáo khoa.",
        rightExp: "\"student\" đang ở dạng đếm được số ít (không có -s) + nghĩa \"mỗi\" → dùng \"each\" (hoặc \"every\").",
        wrongExp: "\"many\" và \"some\" phải đi với danh từ số nhiều (students), còn \"student\" ở đây là số ít."
    },
    {
        id: 7,
        before: "Nowadays,",
        hintVn: "đa số",
        noun: "young people",
        after: "use social media every day.",
        options: ["most", "much", "every"],
        correct: "most",
        nounType: "Đếm được số nhiều",
        vn: "Ngày nay, đa số người trẻ sử dụng mạng xã hội mỗi ngày.",
        rightExp: "\"young people\" là danh từ số nhiều + nghĩa \"đa số, hầu hết\" → dùng \"most\".",
        wrongExp: "\"much\" chỉ đi với danh từ không đếm được, còn \"every\" chỉ đi với danh từ số ít."
    }
];

const CDT_STRUCTURES = [
    {
        tokens: [
            { id: 'ct_s1', label: 'Chủ ngữ', code: 'S', isHighlight: true, type: 'Danh từ / Đại từ / CỤM DANH TỪ', desc: 'Chủ thể gây ra hành động trong câu. Cụm danh từ giúp chủ ngữ chi tiết và rõ ràng hơn.' },
            { id: 'ct_v1', label: 'Động từ', code: 'V', isHighlight: false, type: 'Động từ', desc: 'Hành động của chủ ngữ.' },
            { id: 'ct_o1', label: 'Tân ngữ', code: 'O', isHighlight: true, type: 'Danh từ / Đại từ / CỤM DANH TỪ', desc: 'Đối tượng chịu tác động. Cụm danh từ giúp miêu tả kỹ tân ngữ.' }
        ],
        examples: [
            { id: 1, html: "<span class='text-red-600 font-bold'>A lot of young people</span> watch <span class='text-red-600 font-bold'>short videos</span> every day.", vn: "Rất nhiều bạn trẻ xem video ngắn mỗi ngày.", isCorrect: true, exp: "" },
            { id: 2, html: "<span class='text-red-600 font-bold'>My older brother</span> just bought <span class='text-red-600 font-bold'>a new laptop</span>.", vn: "Anh trai tôi vừa mua một chiếc máy tính xách tay mới.", isCorrect: true, exp: "" },
            { id: 3, html: "She is reading <span class='text-red-600 font-bold'>a book interesting</span>.", vn: "Cô ấy đang đọc một cuốn sách thú vị.", isCorrect: false, exp: "Sai trật tự từ trong Cụm danh từ. Tính từ 'interesting' phải đứng TRƯỚC danh từ 'book' (và đổi 'a' thành 'an'). Sửa thành: She is reading an interesting book." },
            { id: 4, html: "<span class='text-red-600 font-bold'>A good students</span> always finishes their homework on time.", vn: "Một học sinh giỏi luôn làm xong bài tập đúng giờ.", isCorrect: false, exp: "Sai vì mạo từ 'A' (một) không thể đi kèm với danh từ số nhiều 'students'. Sửa thành: 'A good student' (số ít) hoặc bỏ 'A': 'Good students always finish their homework...'." }
        ]
    },
    {
        tokens: [
            { id: 'ct_s2', label: 'Chủ ngữ', code: 'S', isHighlight: true, type: 'Danh từ / Đại từ / CỤM DANH TỪ', desc: 'Chủ thể được miêu tả bằng tính từ phía sau.' },
            { id: 'ct_be2', label: 'Động từ tobe', code: 'To be', isHighlight: false, type: 'Động từ liên kết', desc: 'Liên kết chủ ngữ với tính từ (am/is/are...).' },
            { id: 'ct_adj2', label: 'Tính từ', code: 'Adj', isHighlight: false, type: 'Tính từ', desc: 'Từ miêu tả tính chất của chủ ngữ.' }
        ],
        examples: [
            { id: 5, html: "<span class='text-red-600 font-bold'>The weather today</span> is really nice.", vn: "Thời tiết hôm nay thật đẹp.", isCorrect: true, exp: "" },
            { id: 6, html: "<span class='text-red-600 font-bold'>The bus near my house</span> is very cheap.", vn: "Tuyến xe buýt gần nhà tôi rất rẻ.", isCorrect: true, exp: "" },
            { id: 7, html: "<span class='text-red-600 font-bold'>These information</span> is really helpful for my job.", vn: "Thông tin này rất hữu ích cho công việc của tôi.", isCorrect: false, exp: "Sai vì 'information' là danh từ không đếm được, không thể đi với từ chỉ định số nhiều 'These'. Sửa thành: This information is really helpful..." },
            { id: 8, html: "<span class='text-red-600 font-bold'>Many traffic</span> in the morning is awful.", vn: "Giao thông buổi sáng rất tệ.", isCorrect: false, exp: "Sai vì 'traffic' (giao thông/xe cộ) là danh từ không đếm được nên không đi với 'Many'. Phải sửa thành: Morning traffic is awful hoặc A lot of traffic..." }
        ]
    },
    {
        tokens: [
            { id: 'ct_s3', label: 'Chủ ngữ', code: 'S', isHighlight: true, type: 'Danh từ / Đại từ / CỤM DANH TỪ', desc: 'Chủ thể thực hiện hành động.' },
            { id: 'ct_v3', label: 'Động từ', code: 'V', isHighlight: false, type: 'Động từ', desc: 'Hành động cho/tặng/gửi...' },
            { id: 'ct_io3', label: 'Tân ngữ gián tiếp', code: 'IO', isHighlight: true, type: 'Danh từ / Đại từ / CỤM DANH TỪ', desc: 'Người/vật nhận được lợi ích từ hành động.' },
            { id: 'ct_do3', label: 'Tân ngữ trực tiếp', code: 'DO', isHighlight: true, type: 'Danh từ / Đại từ / CỤM DANH TỪ', desc: 'Vật bị tác động trực tiếp.' }
        ],
        examples: [
            { id: 9, html: "<span class='text-red-600 font-bold'>Our English teacher</span> gave <span class='text-red-600 font-bold'>the whole class</span> <span class='text-red-600 font-bold'>some useful tips</span>.", vn: "Giáo viên tiếng Anh của chúng tôi đã cho cả lớp một vài mẹo hữu ích.", isCorrect: true, exp: "" },
            { id: 10, html: "<span class='text-red-600 font-bold'>My best friend</span> sent <span class='text-red-600 font-bold'>my family</span> <span class='text-red-600 font-bold'>a nice gift</span>.", vn: "Bạn thân của tôi đã gửi cho gia đình tôi một món quà đẹp.", isCorrect: true, exp: "" },
            { id: 11, html: "My friend gave me <span class='text-red-600 font-bold'>a useful advice</span>.", vn: "Bạn tôi đã cho tôi một lời khuyên hữu ích.", isCorrect: false, exp: "Sai vì 'advice' là danh từ không đếm được nên không dùng với mạo từ 'a/an'. Sửa thành: My friend gave me some useful advice." },
            { id: 12, html: "The shop sent <span class='text-red-600 font-bold'>our</span> <span class='text-red-600 font-bold'>the wrong order</span>.", vn: "Cửa hàng đã gửi nhầm đơn hàng cho chúng tôi.", isCorrect: false, exp: "Sai vì 'our' là Tính từ sở hữu, bắt buộc phải có Danh từ theo sau (ví dụ: our family) để tạo thành Cụm danh từ, không thể đứng một mình làm Tân ngữ. Sửa thành: The shop sent our family (hoặc us) the wrong order." }
        ]
    }
];

const CDT_EX_A_QUESTIONS = [
    { id: 1, vn: "những con chó của hàng xóm tôi", ans: ["my neighbor's dogs", "my neighbours dogs", "the dogs of my neighbor", "the dogs of my neighbour"] },
    { id: 2, vn: "một tách cà phê nóng", ans: ["a cup of hot coffee", "a hot cup of coffee"] },
    { id: 3, vn: "nhiều thông tin quan trọng", ans: ["a lot of important information", "much important information", "lots of important information"] },
    { id: 4, vn: "chiếc xe hơi mới của anh ấy", ans: ["his new car"] },
    { id: 5, vn: "những học sinh trong lớp học này", ans: ["the students in this class", "the students of this class", "these students in this class", "this class's students"] }
];

const CDT_PARAGRAPH_B = "Yesterday, my best friend visited me. He brought a large pizza. We watched an interesting movie. After that, we drank some hot coffee. The weather was perfect.";

const CDT_EX_B_QUESTIONS = [
    { id: 1, label: "Cụm danh từ làm Chủ ngữ trong câu đầu tiên:", start: "my", end: "friend" },
    { id: 2, label: "Cụm danh từ làm Tân ngữ sau từ 'brought':", start: "a", end: "pizza" },
    { id: 3, label: "Cụm danh từ làm Tân ngữ sau từ 'watched':", start: "an", end: "movie" },
    { id: 4, label: "Cụm danh từ làm Tân ngữ sau từ 'drank':", start: "some", end: "coffee" },
    { id: 5, label: "Cụm danh từ làm Chủ ngữ trong câu cuối:", start: "The", end: "weather" }
];

const CDT_TABS = ['maotu', 'luongtu', 'chidinh', 'sohuu', 'phuctap'];
const CDT_TAB_LABELS = {
    'maotu': '1. Mạo từ',
    'luongtu': '2. Lượng từ',
    'chidinh': '3. Từ chỉ định',
    'sohuu': '4. Tính từ sở hữu',
    'phuctap': '5. Danh từ phức tạp'
};

const CDT_COMPLEX_PATTERNS = [
    {
        num: "01",
        title: "Danh từ + Danh từ",
        formula: "N1 + N2",
        desc: "Danh từ 1 bổ nghĩa cho danh từ 2.",
        examples: [
            { en: "coffee shop", vn: "quán cà phê" },
            { en: "school uniform", vn: "đồng phục trường" }
        ]
    },
    {
        num: "02",
        title: "Sở hữu cách",
        formula: "N1's + N2",
        desc: "Sự vật thuộc sở hữu của ai / cái gì.",
        examples: [
            { en: "my mom's cooking", vn: "đồ ăn mẹ nấu" },
            { en: "my neighbor's dog", vn: "chó của hàng xóm" }
        ]
    },
    {
        num: "03",
        title: "Danh từ + of + Danh từ",
        formula: "N1 + of + N2",
        desc: "Chỉ định lượng hoặc mối quan hệ.",
        examples: [
            { en: "a bottle of water", vn: "1 chai nước" },
            { en: "a piece of cake", vn: "một miếng bánh" }
        ]
    },
    {
        num: "04",
        title: "Tính từ + Danh từ",
        formula: "Adj + N",
        desc: "Tính từ miêu tả đặc điểm danh từ.",
        examples: [
            { en: "busy street", vn: "đường phố đông đúc" },
            { en: "close friend", vn: "bạn thân" }
        ]
    }
];

const CDT_DEMONSTRATIVES = [
    {
        word: "This",
        noun: "apple",
        vn: "Quả táo này",
        badge: "Số ít · Ở gần",
        place: "Here",
        isNear: true,
        count: 1
    },
    {
        word: "That",
        noun: "apple",
        vn: "Quả táo kia",
        badge: "Số ít · Ở xa",
        place: "Over there",
        isNear: false,
        count: 1
    },
    {
        word: "These",
        noun: "apples",
        pluralTail: true,
        vn: "Những quả táo này",
        badge: "Số nhiều · Ở gần",
        place: "Here",
        isNear: true,
        count: 3
    },
    {
        word: "Those",
        noun: "apples",
        pluralTail: true,
        vn: "Những quả táo kia",
        badge: "Số nhiều · Ở xa",
        place: "Over there",
        isNear: false,
        count: 3
    }
];

// --- TIÊU ĐỀ SECTION GỌN ---
const CumDanhTuHeading = ({ step, title, subtitle }) => (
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

// --- ICON ĐƠN GIẢN CHO SƠ ĐỒ TỪ CHỈ ĐỊNH ---
const SpeakerDot = () => (
    <div className="flex flex-col items-center shrink-0">
        <div className="w-8 h-8 rounded-full bg-[#0f172a] text-white flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
        </div>
        <span className="text-[10px] font-medium text-[#64748b] mt-1">Người nói</span>
    </div>
);

// --- TAB 4: TÍNH TỪ SỞ HỮU (THẺ PHẲNG BẤM XEM) ---
const PossessiveMemoryCards = () => {
    const [openMap, setOpenMap] = useState({});
    const [showAll, setShowAll] = useState(false);

    const toggle = (key) => {
        setOpenMap(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="rounded-[10px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 mb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Bảng tính từ sở hữu (bấm để xem)
                </span>
                <button
                    type="button"
                    onClick={() => setShowAll(!showAll)}
                    className="px-2.5 py-1 rounded-[6px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs font-medium transition-colors"
                >
                    {showAll ? "Ẩn tất cả" : "Hiện tất cả"}
                </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {CDT_POSSESSIVES.map((item, i) => {
                    const isOpen = showAll || openMap[i];
                    return (
                        <button
                            key={i}
                            type="button"
                            onClick={() => toggle(i)}
                            className={`rounded-[8px] border p-2.5 text-center transition-colors min-h-[68px] flex flex-col items-center justify-center ${
                                isOpen
                                    ? "bg-[#eff6ff] border-[#bfdbfe]"
                                    : "bg-[#fdfcfa] border-[#e6e3da] hover:bg-[#f0eee8]/70 hover:border-[#d4d0c5]"
                            }`}
                        >
                            {isOpen ? (
                                <Fragment>
                                    <span className="text-base font-bold text-[#2563eb]">{item.back}</span>
                                    <span className="text-[11px] text-[#475569] mt-0.5">{item.backVn}</span>
                                </Fragment>
                            ) : (
                                <Fragment>
                                    <span className="text-sm font-bold text-[#0f172a]">{item.front}</span>
                                    <span className="text-[11px] text-[#64748b] mt-0.5">({item.frontVn})</span>
                                </Fragment>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

// --- TAB 2: MINI QUIZ LƯỢNG TỪ (7 CÂU) ---
const QuantifierMiniPractice = () => {
    const [selected, setSelected] = useState({});

    const handleSelect = (qId, opt) => {
        setSelected(prev => ({ ...prev, [qId]: opt }));
    };

    const completedCount = CDT_QUANTIFIER_QUESTIONS.filter(q => selected[q.id] === q.correct).length;

    return (
        <div className="rounded-[10px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-[#e6e3da]">
                <div>
                    <h4 className="font-bold text-[#0f172a] text-sm">Thực hành nhanh: Chọn lượng từ phù hợp</h4>
                    <p className="text-xs text-[#64748b] mt-0.5">
                        Xem nghĩa gợi ý và danh từ phía sau để chọn lượng từ đúng.
                    </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2.5 py-1 rounded-[6px] border text-xs font-bold ${
                        completedCount === CDT_QUANTIFIER_QUESTIONS.length
                            ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                            : "bg-[#fdfcfa] text-[#0f172a] border-[#d4d0c5]"
                    }`}>
                        Đúng: {completedCount}/{CDT_QUANTIFIER_QUESTIONS.length}
                    </span>
                    {Object.keys(selected).length > 0 && (
                        <button
                            type="button"
                            onClick={() => setSelected({})}
                            className="px-2.5 py-1 rounded-[6px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs font-medium transition-colors"
                        >
                            Làm lại
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                {CDT_QUANTIFIER_QUESTIONS.map((q, idx) => {
                    const userChoice = selected[q.id];
                    const isCorrect = userChoice === q.correct;
                    const isWrong = userChoice && userChoice !== q.correct;

                    return (
                        <div
                            key={q.id}
                            className={`p-3.5 rounded-[8px] border transition-colors bg-[#fdfcfa] ${
                                isCorrect ? 'border-[#86efac] bg-[#dcfce7]/20' : isWrong ? 'border-[#fca5a5] bg-[#fee2e2]/15' : 'border-[#e6e3da]'
                            }`}
                        >
                            <div className="flex flex-col gap-2.5">
                                <div className="text-sm leading-relaxed text-[#0f172a]">
                                    <span className="inline-flex items-center justify-center h-5 px-1.5 mr-1.5 rounded-[5px] bg-[#f0eee8] text-[#475569] text-[11px] font-bold">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span>{q.before} </span>
                                    {isCorrect ? (
                                        <span className="highlight-text mx-0.5">{q.correct} {q.noun}</span>
                                    ) : (
                                        <Fragment>
                                            <span className={`inline-flex items-center px-2 py-0.5 mx-0.5 rounded-[5px] border text-xs font-semibold ${
                                                isWrong
                                                    ? 'bg-[#fee2e2] text-[#b91c1c] border-[#fca5a5] line-through'
                                                    : 'bg-[#fef3c7] text-[#b45309] border-[#fcd34d]'
                                            }`}>
                                                {isWrong ? userChoice : q.hintVn}
                                            </span>
                                            <span className="font-semibold text-[#0f172a] underline decoration-[#d4d0c5] decoration-2 underline-offset-4"> {q.noun}</span>
                                        </Fragment>
                                    )}
                                    <span> {q.after}</span>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    {q.options.map(opt => {
                                        const isThisSelected = userChoice === opt;
                                        const isThisRight = isThisSelected && opt === q.correct;
                                        const isThisWrong = isThisSelected && opt !== q.correct;

                                        let btnStyle = "px-2.5 py-1 rounded-[6px] text-xs font-medium border transition-colors ";
                                        if (isThisRight) {
                                            btnStyle += "bg-[#15803d] text-white border-[#15803d]";
                                        } else if (isThisWrong) {
                                            btnStyle += "bg-[#fee2e2] text-[#b91c1c] border-[#fca5a5]";
                                        } else if (isCorrect) {
                                            btnStyle += "bg-[#f6f5f1] text-[#94a3b8] border-[#e6e3da]";
                                        } else {
                                            btnStyle += "bg-[#f6f5f1] text-[#0f172a] border-[#d4d0c5] hover:bg-[#eff6ff] hover:border-[#bfdbfe] hover:text-[#2563eb]";
                                        }

                                        return (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() => handleSelect(q.id, opt)}
                                                className={btnStyle}
                                            >
                                                {opt}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {userChoice && (
                                <div className={`mt-2.5 pt-2 border-t text-xs leading-relaxed ${
                                    isCorrect ? 'border-[#86efac] text-[#14532d]' : 'border-[#fca5a5] text-[#7f1d1d]'
                                }`}>
                                    {isCorrect ? (
                                        <div>
                                            <span className="font-bold">Đúng</span>
                                            <span className="mx-1.5 text-[#94a3b8]">·</span>
                                            <span className="inline-block text-[11px] font-medium px-1.5 py-0.5 rounded-[4px] bg-white border border-[#86efac] mr-1.5">{q.nounType}</span>
                                            {q.rightExp}
                                            <div className="text-[#475569] italic mt-0.5">Dịch: {q.vn}</div>
                                        </div>
                                    ) : (
                                        <div>
                                            <span className="font-bold">Chưa đúng:</span> {q.wrongExp}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// --- PHẦN 3: BÀI TẬP THỰC HÀNH (A & B) ---
const CumDanhTuSectionExercises = () => {
    const [ansA, setAnsA] = useState({});
    const [showResA, setShowResA] = useState(false);
    const [errA, setErrA] = useState('');

    const checkMatch = (userAns, correctArr) => {
        if (!userAns) return false;
        const cleanUser = userAns.toLowerCase().trim().replace(/\s+/g, ' ');
        return correctArr.some(c => c.toLowerCase() === cleanUser);
    };

    const submitA = () => {
        const isComplete = CDT_EX_A_QUESTIONS.every(q => (ansA[q.id] || '').trim() !== '');
        if (!isComplete) {
            setErrA("Vui lòng dịch đủ 5 cụm trước khi kiểm tra.");
            return;
        }
        setErrA('');
        setShowResA(true);
    };

    const scoreA = showResA ? CDT_EX_A_QUESTIONS.filter(q => checkMatch(ansA[q.id], q.ans)).length : 0;

    const [ansB, setAnsB] = useState({});
    const [showResB, setShowResB] = useState(false);
    const [errB, setErrB] = useState('');

    const checkB = (q, uStart, uEnd) => {
        const uS = (uStart || '').trim().toLowerCase();
        const uE = (uEnd || '').trim().toLowerCase();
        return uS === q.start.toLowerCase() && uE === q.end.toLowerCase();
    };

    const submitB = () => {
        const isComplete = CDT_EX_B_QUESTIONS.every(q => (ansB[q.id]?.start || '').trim() !== '' && (ansB[q.id]?.end || '').trim() !== '');
        if (!isComplete) {
            setErrB(`Vui lòng điền đủ từ bắt đầu và kết thúc cho cả ${CDT_EX_B_QUESTIONS.length} câu.`);
            return;
        }
        setErrB('');
        setShowResB(true);
    };

    const scoreB = showResB ? CDT_EX_B_QUESTIONS.filter(q => checkB(q, ansB[q.id]?.start, ansB[q.id]?.end)).length : 0;

    return (
        <section>
            <CumDanhTuHeading
                step="03"
                title="Bài tập thực hành"
                subtitle="Hoàn thành đủ từng phần trước khi bấm kiểm tra."
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                {/* PHẦN A */}
                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                            <h3 className="font-bold text-[#0f172a] text-[15.5px]">A. Dịch Cụm Danh Từ</h3>
                            <p className="text-xs sm:text-sm text-[#64748b]">Chuyển các cụm tiếng Việt sang tiếng Anh.</p>
                        </div>
                        {showResA && (
                            <span className={`px-2.5 py-1 rounded-[6px] border text-xs font-bold ${
                                scoreA === CDT_EX_A_QUESTIONS.length
                                    ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                                    : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]"
                            }`}>
                                Điểm: {scoreA}/{CDT_EX_A_QUESTIONS.length}
                            </span>
                        )}
                    </div>

                    <div className="space-y-2.5">
                        {CDT_EX_A_QUESTIONS.map((q, i) => {
                            const uAns = ansA[q.id] || '';
                            const isCorrect = showResA && checkMatch(uAns, q.ans);
                            const isWrong = showResA && !isCorrect;
                            return (
                                <div
                                    key={q.id}
                                    className={`p-3 rounded-[8px] border transition-colors ${
                                        isCorrect
                                            ? 'bg-[#dcfce7]/25 border-[#86efac]'
                                            : isWrong
                                            ? 'bg-[#fee2e2]/20 border-[#fca5a5]'
                                            : 'bg-[#f6f5f1]/60 border-[#e6e3da]'
                                    }`}
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className={`inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ${
                                            isCorrect ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]"
                                        }`}>
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span className="text-sm font-medium text-[#0f172a]">{q.vn}</span>
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Viết cụm tiếng Anh..."
                                        aria-label={`Dịch cụm ${i + 1}`}
                                        className={`w-full rounded-[7px] border px-3 py-1.5 text-sm outline-none transition-colors ${
                                            isCorrect
                                                ? 'bg-white border-[#86efac] text-[#14532d] font-medium'
                                                : isWrong
                                                ? 'bg-white border-[#fca5a5] text-[#7f1d1d]'
                                                : 'bg-white border-[#d4d0c5] text-[#0f172a] focus:border-[#2563eb]'
                                        }`}
                                        value={uAns}
                                        onChange={e => { setAnsA({ ...ansA, [q.id]: e.target.value }); setShowResA(false); setErrA(''); }}
                                        disabled={showResA}
                                    />
                                    {isCorrect && <div className="text-xs font-medium text-[#15803d] mt-1.5">Chính xác</div>}
                                    {isWrong && <div className="text-xs font-medium text-[#b91c1c] mt-1.5">Chưa đúng · Đáp án: {q.ans[0]}</div>}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5">
                        {!showResA ? (
                            <button
                                type="button"
                                onClick={submitA}
                                className="px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
                            >
                                Kiểm tra Phần A
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => { setAnsA({}); setShowResA(false); setErrA(''); }}
                                className="px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
                            >
                                Làm lại
                            </button>
                        )}
                        {errA && <span className="text-xs text-[#b91c1c] font-medium">{errA}</span>}
                    </div>
                </div>

                {/* PHẦN B */}
                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                            <h3 className="font-bold text-[#0f172a] text-[15.5px]">B. Xác định Cụm Danh Từ</h3>
                            <p className="text-xs sm:text-sm text-[#64748b]">Điền từ đầu tiên và từ cuối cùng của cụm danh từ.</p>
                        </div>
                        {showResB && (
                            <span className={`px-2.5 py-1 rounded-[6px] border text-xs font-bold ${
                                scoreB === CDT_EX_B_QUESTIONS.length
                                    ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                                    : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]"
                            }`}>
                                Điểm: {scoreB}/{CDT_EX_B_QUESTIONS.length}
                            </span>
                        )}
                    </div>

                    <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1] p-3.5 text-sm text-[#0f172a] italic leading-relaxed mb-3">
                        &ldquo;{CDT_PARAGRAPH_B}&rdquo;
                    </div>

                    <div className="space-y-2.5">
                        {CDT_EX_B_QUESTIONS.map((q, i) => {
                            const uStart = ansB[q.id]?.start || '';
                            const uEnd = ansB[q.id]?.end || '';
                            const isCorrect = showResB && checkB(q, uStart, uEnd);
                            const isWrong = showResB && !isCorrect;

                            return (
                                <div
                                    key={q.id}
                                    className={`p-3 rounded-[8px] border transition-colors ${
                                        isCorrect
                                            ? 'bg-[#dcfce7]/25 border-[#86efac]'
                                            : isWrong
                                            ? 'bg-[#fee2e2]/20 border-[#fca5a5]'
                                            : 'bg-[#f6f5f1]/60 border-[#e6e3da]'
                                    }`}
                                >
                                    <div className="flex items-start gap-2 mb-2">
                                        <span className={`shrink-0 mt-0.5 inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ${
                                            isCorrect ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]"
                                        }`}>
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span className="text-xs sm:text-sm font-medium text-[#0f172a] leading-snug">{q.label}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            placeholder="Từ đầu"
                                            aria-label={`Từ đầu câu ${i + 1}`}
                                            className={`flex-1 min-w-0 rounded-[7px] border px-3 py-1.5 text-sm outline-none transition-colors ${
                                                isCorrect
                                                    ? 'bg-white border-[#86efac] text-[#14532d] font-medium'
                                                    : isWrong
                                                    ? 'bg-white border-[#fca5a5] text-[#7f1d1d]'
                                                    : 'bg-white border-[#d4d0c5] text-[#0f172a] focus:border-[#2563eb]'
                                            }`}
                                            value={uStart}
                                            onChange={e => { setAnsB({ ...ansB, [q.id]: { ...ansB[q.id], start: e.target.value } }); setShowResB(false); setErrB(''); }}
                                            disabled={showResB}
                                        />
                                        <span className="text-[#94a3b8] text-sm shrink-0">…</span>
                                        <input
                                            type="text"
                                            placeholder="Từ cuối"
                                            aria-label={`Từ cuối câu ${i + 1}`}
                                            className={`flex-1 min-w-0 rounded-[7px] border px-3 py-1.5 text-sm outline-none transition-colors ${
                                                isCorrect
                                                    ? 'bg-white border-[#86efac] text-[#14532d] font-medium'
                                                    : isWrong
                                                    ? 'bg-white border-[#fca5a5] text-[#7f1d1d]'
                                                    : 'bg-white border-[#d4d0c5] text-[#0f172a] focus:border-[#2563eb]'
                                            }`}
                                            value={uEnd}
                                            onChange={e => { setAnsB({ ...ansB, [q.id]: { ...ansB[q.id], end: e.target.value } }); setShowResB(false); setErrB(''); }}
                                            disabled={showResB}
                                        />
                                    </div>
                                    {isCorrect && <div className="text-xs font-medium text-[#15803d] mt-1.5">Chính xác</div>}
                                    {isWrong && <div className="text-xs font-medium text-[#b91c1c] mt-1.5">Chưa đúng · Đáp án: {q.start} … {q.end}</div>}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5">
                        {!showResB ? (
                            <button
                                type="button"
                                onClick={submitB}
                                className="px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
                            >
                                Kiểm tra Phần B
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => { setAnsB({}); setShowResB(false); setErrB(''); }}
                                className="px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
                            >
                                Làm lại
                            </button>
                        )}
                        {errB && <span className="text-xs text-[#b91c1c] font-medium">{errB}</span>}
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- COMPONENT CHÍNH ---
const LessonCumDanhTu = () => {
    const [activeToken, setActiveToken] = useState(null);
    const [theoryTab, setTheoryTab] = useState('maotu');

    return (
        <div className="space-y-8 animate-pop w-full text-[#0f172a]">
            <header className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-[6px] bg-[#0f172a] text-white text-[11px] font-bold uppercase tracking-wide">
                        Từ &amp; Cụm từ
                    </span>
                    <span className="text-xs text-[#64748b] font-medium">
                        Nền tảng cơ bản
                    </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
                    Cụm Danh Từ (Noun Phrases)
                </h1>
                <p className="mt-1.5 text-sm text-[#475569]">
                    Cách mở rộng nghĩa cho danh từ với mạo từ, lượng từ, từ chỉ định, tính từ sở hữu và 4 cấu trúc danh từ phức tạp.
                </p>
            </header>

            <section>
                <CumDanhTuHeading
                    step="01"
                    title="Tại sao cần dùng Cụm Danh Từ?"
                    subtitle="Cụm danh từ có chức năng tương đương một danh từ nhưng rõ ý hơn. Bấm vào S, V, O hoặc từng ví dụ để xem chi tiết."
                />
                {CDT_STRUCTURES.map((struct, idx) => (
                    <StructureRow key={idx} struct={struct} activeToken={activeToken} setActiveToken={setActiveToken} />
                ))}
            </section>

            <section>
                <CumDanhTuHeading
                    step="02"
                    title="Cấu tạo Cụm Danh Từ"
                    subtitle="Một cụm danh từ đầy đủ = Từ mở rộng nghĩa + Danh từ chính."
                />

                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden">
                    <div className="flex flex-nowrap overflow-x-auto hide-scrollbar bg-[#f0eee8]/70 border-b border-[#e6e3da]">
                        {CDT_TABS.map(tab => (
                            <button
                                key={tab}
                                type="button"
                                onClick={() => setTheoryTab(tab)}
                                className={`shrink-0 px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors border-b-2 ${
                                    theoryTab === tab
                                        ? 'border-[#2563eb] text-[#2563eb] bg-[#fdfcfa] font-semibold'
                                        : 'border-transparent text-[#475569] hover:text-[#0f172a]'
                                }`}
                            >
                                {CDT_TAB_LABELS[tab]}
                            </button>
                        ))}
                    </div>

                    <div className="p-4 sm:p-5 bg-[#fdfcfa]">
                        {theoryTab !== 'luongtu' && (
                            <p className="text-xs text-[#64748b] mb-3">
                                Bấm vào câu hoặc từ tiếng Anh bên dưới để xem nghĩa tiếng Việt.
                            </p>
                        )}

                        {theoryTab === 'maotu' && (
                            <div className="animate-pop grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4">
                                    <h3 className="text-sm font-bold text-[#0f172a] mb-2">Mạo từ (a, an, the) + Danh từ</h3>
                                    <ul className="list-disc pl-5 text-sm text-[#475569] space-y-1.5">
                                        <li><strong className="text-[#0f172a]">A / An:</strong> &ldquo;một&rdquo; (nói chung, nhắc lần đầu, số ít).</li>
                                        <li><strong className="text-[#0f172a]">The:</strong> &ldquo;cái / người đó&rdquo; (đã xác định rõ, nhắc lại lần 2).</li>
                                    </ul>
                                </div>
                                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 text-sm text-[#0f172a] leading-relaxed">
                                    <div className="text-xs font-bold uppercase tracking-wide text-[#64748b] mb-2">Ví dụ</div>
                                    <ClickableSentence en="Yesterday, I went to <span class='highlight-text'>a café</span> and bought <span class='highlight-text'>an iced coffee</span>." vn="Hôm qua tôi ghé một quán cà phê và mua một ly cà phê đá." />
                                    <ClickableSentence en="<span class='highlight-text'>The café</span> was near <span class='highlight-text'>a park</span>, and <span class='highlight-text'>the coffee</span> was really good." vn="Quán cà phê đó ở gần một công viên, và cà phê rất ngon." />
                                    <ClickableSentence en="I met <span class='highlight-text'>a friend</span> there, and we chatted for <span class='highlight-text'>an hour</span>." vn="Tôi gặp một người bạn ở đó và tụi tôi nói chuyện suốt một tiếng." />
                                </div>
                            </div>
                        )}

                        {theoryTab === 'luongtu' && (
                            <div className="animate-pop space-y-4">
                                <div>
                                    <h3 className="text-sm font-bold text-[#0f172a] mb-2.5">Lượng từ + Danh từ</h3>
                                    <div className="overflow-x-auto rounded-[8px] border border-[#e6e3da]">
                                        <table className="w-full text-xs sm:text-sm text-left border-collapse">
                                            <thead className="bg-[#f0eee8] text-[#475569]">
                                                <tr>
                                                    <th className="border-b border-r border-[#e6e3da] px-3 py-2 font-semibold w-1/4">Phân loại</th>
                                                    <th className="border-b border-r border-[#e6e3da] px-3 py-2 font-semibold">Nhiều</th>
                                                    <th className="border-b border-r border-[#e6e3da] px-3 py-2 font-semibold">Một vài / ít</th>
                                                    <th className="border-b border-[#e6e3da] px-3 py-2 font-semibold">Tất cả / Mỗi</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-[#fdfcfa] text-[#0f172a]">
                                                <tr>
                                                    <td className="border-b border-r border-[#e6e3da] px-3 py-2 font-semibold text-[#2563eb]">Đếm được</td>
                                                    <td className="border-b border-r border-[#e6e3da] px-3 py-2">many</td>
                                                    <td className="border-b border-r border-[#e6e3da] px-3 py-2">several, a few</td>
                                                    <td className="border-b border-[#e6e3da] px-3 py-2">each, every</td>
                                                </tr>
                                                <tr>
                                                    <td className="border-b border-r border-[#e6e3da] px-3 py-2 font-semibold text-[#b91c1c]">Không đếm được</td>
                                                    <td className="border-b border-r border-[#e6e3da] px-3 py-2">much</td>
                                                    <td className="border-b border-r border-[#e6e3da] px-3 py-2">a little, <strong className="text-[#b45309]">less</strong> <span className="text-xs text-[#64748b]">(ít hơn)</span></td>
                                                    <td className="border-b border-[#e6e3da] px-3 py-2 bg-[#f6f5f1] text-[#94a3b8]">—</td>
                                                </tr>
                                                <tr>
                                                    <td className="border-r border-[#e6e3da] px-3 py-2 font-semibold text-[#15803d]">Cả 2 loại</td>
                                                    <td className="border-r border-[#e6e3da] px-3 py-2">a lot of / lots of</td>
                                                    <td className="border-r border-[#e6e3da] px-3 py-2">some</td>
                                                    <td className="px-3 py-2">all, <strong className="text-[#b45309]">most</strong> <span className="text-xs text-[#64748b]">(đa số)</span></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <QuantifierMiniPractice />
                            </div>
                        )}

                        {theoryTab === 'chidinh' && (
                            <div className="animate-pop space-y-4">
                                <h3 className="text-sm font-bold text-[#0f172a]">Từ chỉ định (this, that, these, those) + Danh từ</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {CDT_DEMONSTRATIVES.map((d) => {
                                        const accentText = d.isNear ? "text-[#2563eb]" : "text-[#b45309]";
                                        const badgeCls = d.isNear
                                            ? "bg-[#eff6ff] border-[#dbeafe] text-[#2563eb]"
                                            : "bg-[#fef3c7] border-[#fcd34d] text-[#b45309]";
                                        const arrowColor = d.isNear ? "#2563eb" : "#d97706";
                                        const stripCls = d.isNear
                                            ? "bg-[#eff6ff]/60 border-[#dbeafe]"
                                            : "bg-[#fef3c7]/50 border-[#fcd34d]/70";
                                        const dotCls = d.isNear ? "bg-[#2563eb]" : "bg-[#d97706]";

                                        return (
                                            <div key={d.word} className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 flex flex-col justify-between">
                                                <div className="flex items-center justify-between gap-2 mb-3">
                                                    <span className={`px-2 py-0.5 rounded-[5px] border text-[11px] font-semibold ${badgeCls}`}>
                                                        {d.badge}
                                                    </span>
                                                    <span className="text-[11px] text-[#64748b] font-medium">{d.place}</span>
                                                </div>

                                                <div className={`rounded-[8px] border p-3 flex items-center gap-2.5 min-h-[68px] ${stripCls} ${d.isNear ? "justify-start" : "justify-between"}`}>
                                                    <SpeakerDot />
                                                    <div className={`flex flex-col items-center ${d.isNear ? "w-12 shrink-0" : "flex-1 px-1"}`}>
                                                        <span className={`text-[10px] font-semibold mb-0.5 ${accentText}`}>
                                                            {d.isNear ? "Gần" : "Cách xa"}
                                                        </span>
                                                        <svg viewBox={d.isNear ? "0 0 56 12" : "0 0 120 12"} className="w-full h-3">
                                                            <line
                                                                x1="2"
                                                                y1="6"
                                                                x2={d.isNear ? "44" : "108"}
                                                                y2="6"
                                                                stroke={arrowColor}
                                                                strokeWidth="2.2"
                                                                strokeDasharray={d.isNear ? undefined : "5 4"}
                                                                strokeLinecap="round"
                                                            />
                                                            <polygon
                                                                points={d.isNear ? "43,2 54,6 43,10" : "107,2 118,6 107,10"}
                                                                fill={arrowColor}
                                                            />
                                                        </svg>
                                                    </div>
                                                    <div className="flex items-center gap-1 bg-white px-2.5 py-2 rounded-[7px] border border-[#e6e3da] shrink-0">
                                                        {Array.from({ length: d.count }).map((_, ci) => (
                                                            <span key={ci} className={`w-3.5 h-3.5 rounded-full ${dotCls}`}></span>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="mt-3 pt-2.5 border-t border-[#e6e3da] flex items-baseline justify-between gap-2">
                                                    <div className="text-base font-bold">
                                                        <span className={accentText}>{d.word}</span>
                                                        <span className="text-[#0f172a]"> {d.pluralTail ? <Fragment>apple<u className="text-[#b91c1c]">s</u></Fragment> : d.noun}</span>
                                                    </div>
                                                    <span className="text-xs text-[#64748b] italic">{d.vn}</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1] px-3.5 py-2.5 text-xs sm:text-sm text-[#475569]">
                                    <strong className="text-[#0f172a]">Lưu ý:</strong> Với danh từ không đếm được (water, information, money...), luôn dùng như số ít: <strong className="text-[#2563eb]">this</strong> water / <strong className="text-[#b45309]">that</strong> information.
                                </div>

                                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 text-sm text-[#0f172a]">
                                    <div className="text-xs font-bold uppercase tracking-wide text-[#64748b] mb-2">Ví dụ trong câu</div>
                                    <ul className="list-disc pl-5 space-y-1.5">
                                        <ClickableItem en="<span class='highlight-text'>This book</span> is very interesting." vn="Quyển sách này (ở ngay đây) rất thú vị." />
                                        <ClickableItem en="<span class='highlight-text'>That building</span> over there is a hospital." vn="Tòa nhà đằng kia là một bệnh viện." />
                                        <ClickableItem en="I like <span class='highlight-text'>these shoes</span>, but I don't like <span class='highlight-text'>those ones</span>." vn="Tôi thích đôi giày này, nhưng không thích đôi kia." />
                                    </ul>
                                </div>
                            </div>
                        )}

                        {theoryTab === 'sohuu' && (
                            <div className="animate-pop">
                                <h3 className="text-sm font-bold text-[#0f172a] mb-3">Tính từ sở hữu + Danh từ</h3>
                                <PossessiveMemoryCards />
                                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 text-sm text-[#0f172a] leading-relaxed">
                                    <div className="text-xs font-bold uppercase tracking-wide text-[#64748b] mb-2">Ví dụ</div>
                                    <ClickableSentence en="Today, <span class='highlight-text'>our class</span> worked on a small group project." vn="Hôm nay lớp chúng tôi làm một dự án nhóm nhỏ." />
                                    <ClickableSentence en="<span class='highlight-text'>My group</span> talked about food, and <span class='highlight-text'>their group</span> talked about travel." vn="Nhóm tôi nói về đồ ăn, còn nhóm họ nói về du lịch." />
                                    <ClickableSentence en="A classmate forgot <span class='highlight-text'>his notebook</span>, so he borrowed <span class='highlight-text'>my pen</span>." vn="Một bạn cùng lớp quên vở nên mượn bút của tôi." />
                                    <ClickableSentence en="I love my dog, and <span class='highlight-text'>its tail</span> never stops moving." vn="Tôi rất thích chú chó của mình, cái đuôi của nó lúc nào cũng vẫy." />
                                </div>
                            </div>
                        )}

                        {theoryTab === 'phuctap' && (
                            <div className="animate-pop">
                                <h3 className="text-sm font-bold text-[#0f172a] mb-3">Cấu trúc Danh từ chính phức tạp</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {CDT_COMPLEX_PATTERNS.map((pat) => (
                                        <div key={pat.num} className="rounded-[10px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className="px-2 py-0.5 rounded-[5px] bg-[#f0eee8] text-[#0f172a] text-[11px] font-bold">
                                                        {pat.num}
                                                    </span>
                                                    <h4 className="font-bold text-sm text-[#0f172a]">{pat.title}</h4>
                                                </div>
                                                <div className="font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1 inline-block mb-2">
                                                    {pat.formula}
                                                </div>
                                                <p className="text-xs text-[#475569] mb-2.5">{pat.desc}</p>
                                            </div>
                                            <ul className="list-disc pl-5 text-sm pt-2 border-t border-[#e6e3da]">
                                                {pat.examples.map((ex, ei) => (
                                                    <ClickableItem key={ei} textClass="text-[#2563eb]" en={ex.en} vn={ex.vn} />
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <CumDanhTuSectionExercises />
        </div>
    );
};
