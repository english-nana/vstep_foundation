// ==========================================
// BÀI HỌC: DANH TỪ (NOUNS)
// Thiết kế gọn phẳng theo phong cách Class Manager
// ==========================================

const DT_STRUCTURES = [
    {
        tokens: [
            { id: 's1', label: 'Chủ ngữ', code: 'S', isHighlight: true, type: 'Danh từ / Đại từ', desc: 'Chủ thể gây ra hành động trong câu.' },
            { id: 'v1', label: 'Động từ', code: 'V', isHighlight: false, type: 'Động từ', desc: 'Hành động hoặc trạng thái của chủ ngữ.' },
            { id: 'o1', label: 'Tân ngữ', code: 'O', isHighlight: true, type: 'Danh từ / Đại từ', desc: 'Đối tượng chịu tác động trực tiếp của hành động.' }
        ],
        examples: [
            { id: 1, html: "<span class='text-red-600 font-bold'>Students</span> use <span class='text-red-600 font-bold'>computers</span> every day.", vn: "Học sinh sử dụng máy tính mỗi ngày.", isCorrect: true, exp: "" },
            { id: 2, html: "<span class='text-red-600 font-bold'>My mother</span> cooks <span class='text-red-600 font-bold'>dinner</span> for the family.", vn: "Mẹ tôi nấu bữa tối cho gia đình.", isCorrect: true, exp: "" },
            { id: 3, html: "<span class='text-red-600 font-bold'>Educate</span> changes our lives.", vn: "Giáo dục thay đổi cuộc sống của chúng ta.", isCorrect: false, exp: "Sai vì 'Educate' là Động từ, không thể đứng đầu câu làm Chủ ngữ. Phải dùng Danh từ: Education changes our lives." },
            { id: 4, html: "Money can't buy <span class='text-red-600 font-bold'>happy</span>.", vn: "Tiền không thể mua được hạnh phúc.", isCorrect: false, exp: "Sai vì 'happy' là Tính từ, không thể đứng sau động từ 'buy' để làm Tân ngữ. Phải dùng Danh từ: Money can't buy happiness." }
        ]
    },
    {
        tokens: [
            { id: 's2', label: 'Chủ ngữ', code: 'S', isHighlight: true, type: 'Danh từ / Đại từ', desc: 'Chủ thể được miêu tả.' },
            { id: 'be2', label: 'Động từ tobe', code: 'To be', isHighlight: false, type: 'Động từ liên kết', desc: 'Liên kết chủ ngữ với đặc điểm của nó (am/is/are...).' },
            { id: 'adj2', label: 'Tính từ', code: 'Adj', isHighlight: false, type: 'Tính từ', desc: 'Từ miêu tả tính chất, đặc điểm của chủ ngữ.' }
        ],
        examples: [
            { id: 5, html: "<span class='text-red-600 font-bold'>Health</span> is very important.", vn: "Sức khỏe rất quan trọng.", isCorrect: true, exp: "" },
            { id: 6, html: "<span class='text-red-600 font-bold'>The traffic</span> is terrible today.", vn: "Giao thông hôm nay thật tệ.", isCorrect: true, exp: "" },
            { id: 7, html: "<span class='text-red-600 font-bold'>Healthy</span> is very important.", vn: "Sức khỏe rất quan trọng.", isCorrect: false, exp: "Sai vì 'Healthy' (khỏe mạnh) là Tính từ, không thể làm Chủ ngữ. Phải dùng Danh từ: Health (sức khỏe) is very important." },
            { id: 8, html: "<span class='text-red-600 font-bold'>Learn English</span> is really useful.", vn: "Việc học tiếng Anh rất hữu ích.", isCorrect: false, exp: "Sai vì 'Learn' là Động từ nguyên mẫu, không thể làm Chủ ngữ. Phải chuyển thành Danh động từ (V-ing): Learning English is really useful." }
        ]
    },
    {
        tokens: [
            { id: 's3', label: 'Chủ ngữ', code: 'S', isHighlight: true, type: 'Danh từ', desc: 'Chủ thể thực hiện hành động.' },
            { id: 'v3', label: 'Động từ', code: 'V', isHighlight: false, type: 'Động từ', desc: 'Hành động cho/tặng/gửi...' },
            { id: 'io3', label: 'Tân ngữ gián tiếp', code: 'IO', isHighlight: true, type: 'Danh từ', desc: 'Người/vật nhận được lợi ích từ hành động.' },
            { id: 'do3', label: 'Tân ngữ trực tiếp', code: 'DO', isHighlight: true, type: 'Danh từ', desc: 'Vật bị tác động trực tiếp.' }
        ],
        examples: [
            { id: 9, html: "<span class='text-red-600 font-bold'>The teacher</span> gave <span class='text-red-600 font-bold'>the students</span> <span class='text-red-600 font-bold'>homework</span>.", vn: "Giáo viên đã giao bài tập về nhà cho học sinh.", isCorrect: true, exp: "" },
            { id: 10, html: "<span class='text-red-600 font-bold'>The shop</span> sent <span class='text-red-600 font-bold'>me</span> an <span class='text-red-600 font-bold'>email</span>.", vn: "Cửa hàng đã gửi cho tôi một email.", isCorrect: true, exp: "" },
            { id: 11, html: "My parents gave my brother <span class='text-red-600 font-bold'>some advise</span>.", vn: "Bố mẹ tôi đã cho em trai tôi vài lời khuyên.", isCorrect: false, exp: "Sai vì 'advise' (khuyên bảo) là Động từ, không thể làm Tân ngữ trực tiếp. Phải dùng Danh từ: My parents gave my brother some advice (vài lời khuyên)." },
            { id: 12, html: "The manager offered <span class='text-red-600 font-bold'>an employ</span> a new job.", vn: "Người quản lý đã đề nghị cho một nhân viên công việc mới.", isCorrect: false, exp: "Sai vì 'employ' (tuyển dụng) là Động từ, không thể làm Tân ngữ gián tiếp chỉ người nhận. Phải dùng Danh từ chỉ người: The manager offered an employee (một nhân viên) a new job." }
        ]
    }
];

const DT_CONCRETE_GROUPS = [
    { group: "Người", words: [{ en: "student", vn: "học sinh" }, { en: "teacher", vn: "giáo viên" }, { en: "worker", vn: "công nhân" }, { en: "customer", vn: "khách hàng" }] },
    { group: "Sự vật", words: [{ en: "bicycle", vn: "xe đạp" }, { en: "computer", vn: "máy tính" }, { en: "gift", vn: "món quà" }, { en: "uniform", vn: "đồng phục" }] },
    { group: "Địa điểm", words: [{ en: "school", vn: "trường học" }, { en: "library", vn: "thư viện" }, { en: "hospital", vn: "bệnh viện" }, { en: "museum", vn: "bảo tàng" }] },
    { group: "Hiện tượng", words: [{ en: "rain", vn: "cơn mưa" }, { en: "pollution", vn: "sự ô nhiễm" }, { en: "accident", vn: "tai nạn" }, { en: "flood", vn: "lũ lụt" }] }
];

const DT_ABSTRACT_GROUPS = [
    { group: "Khái niệm", words: [{ en: "health", vn: "sức khỏe" }, { en: "environment", vn: "môi trường" }, { en: "solution", vn: "giải pháp" }, { en: "experience", vn: "kinh nghiệm" }] },
    { group: "Cảm xúc", words: [{ en: "happiness", vn: "hạnh phúc" }, { en: "stress", vn: "căng thẳng" }, { en: "fear", vn: "nỗi sợ" }, { en: "sadness", vn: "nỗi buồn" }] },
    { group: "Hoạt động", note: "V-ing", words: [{ en: "travelling", vn: "việc du lịch" }, { en: "learning", vn: "việc học" }, { en: "shopping", vn: "việc mua sắm" }, { en: "exercising", vn: "tập thể dục" }] }
];

const DT_NOUN_SUFFIXES = [
    {
        category: "Người / Nghề nghiệp",
        items: [
            { suffix: "-er", meaning: "Người làm việc", examples: "teacher, worker" },
            { suffix: "-or", meaning: "Người làm việc", examples: "actor, doctor" },
            { suffix: "-ist", meaning: "Chuyên gia", examples: "scientist, tourist" },
            { suffix: "-ee", meaning: "Người nhận HĐ", examples: "employee, interviewee" }
        ]
    },
    {
        category: "Trạng thái / Tính chất",
        items: [
            { suffix: "-ness", meaning: "Sự / Trạng thái", examples: "happiness, sadness" },
            { suffix: "-ity / -ty", meaning: "Tính chất", examples: "safety, reality" },
            { suffix: "-ship", meaning: "Mối quan hệ", examples: "friendship, scholarship" }
        ]
    },
    {
        category: "Hành động / Kết quả",
        items: [
            { suffix: "-tion / -sion", meaning: "Quá trình", examples: "education, decision" },
            { suffix: "-ment", meaning: "Kết quả HĐ", examples: "improvement, equipment" },
            { suffix: "-ance / -ence", meaning: "Trạng thái", examples: "importance, difference" }
        ]
    }
];

const DT_COUNTABLE_TRAITS = [
    {
        id: 'number',
        label: 'Hình thái (Số lượng)',
        c: 'Có hình thái số ít & số nhiều.',
        exC: 'a car, two cars',
        u: 'Không đổi hình thái (không phân biệt ít/nhiều).',
        exU: 'information'
    },
    {
        id: 'article',
        label: 'Mạo từ (a/an)',
        c: 'Số ít có thể đi với a/an.',
        exC: 'an apple, a book',
        u: 'Không đi với a/an.',
        exU: 'some water (không dùng: a water)'
    },
    {
        id: 'plural',
        label: 'Thêm s/es',
        c: 'Số nhiều được phép thêm s/es.',
        exC: 'chairs, boxes',
        u: 'Không thêm s/es.',
        exU: 'money (không dùng: moneys)'
    },
    {
        id: 'counting',
        label: 'Đếm bằng số (1, 2...)',
        c: 'Đếm trực tiếp được.',
        exC: 'one cat, three cats',
        u: 'Không đếm trực tiếp (mượn đơn vị đo).',
        exU: 'a cup of coffee, two bottles of water'
    }
];

// ================== DỮ LIỆU BÀI TẬP DANH TỪ ==================
const DT_RAW_WORDS = [
    { w: "book", type: "c" }, { w: "information", type: "u" },
    { w: "place", type: "c" }, { w: "money", type: "u" },
    { w: "friend", type: "c" }, { w: "news", type: "u" },
    { w: "student", type: "c" }, { w: "water", type: "u" },
    { w: "class", type: "c" }, { w: "air", type: "u" }
];

const DT_SENTENCES_B = [
    { id: 1, text: "Reading books helps me learn a lot of knowledges.", isCorrectStr: false, wrongWord: "knowledges", correctWord: "knowledge", vn: "Đọc sách giúp tôi học được nhiều kiến thức.", exp: "'knowledge' (kiến thức) là danh từ không đếm được, không được thêm 's'." },
    { id: 2, text: "You should join many activity at school.", isCorrectStr: false, wrongWord: "activity", correctWord: "activities", vn: "Bạn nên tham gia nhiều hoạt động ở trường.", exp: "Sau 'many' (nhiều) phải là danh từ đếm được số nhiều (activities)." },
    { id: 3, text: "We need to buy more furniture for the living room.", isCorrectStr: true, wrongWord: "", correctWord: "", vn: "Chúng ta cần mua thêm đồ nội thất cho phòng khách.", exp: "'furniture' là danh từ không đếm được, dạng nguyên mẫu ở đây là đúng." },
    { id: 4, text: "A cleaner came to my office to clean up my kitchen.", isCorrectStr: true, wrongWord: "", correctWord: "", vn: "Một nhân viên dọn dẹp đã đến văn phòng để dọn bếp của tôi.", exp: "Các danh từ 'cleaner', 'office', 'kitchen' đều được dùng chính xác." },
    { id: 5, text: "I bought some furnitures at your store last week.", isCorrectStr: false, wrongWord: "furnitures", correctWord: "furniture", vn: "Tôi đã mua một vài đồ nội thất tại cửa hàng của bạn tuần trước.", exp: "'furniture' là danh từ không đếm được, tuyệt đối không thêm 's'." },
    { id: 6, text: "The team took a lot of times to finish the job.", isCorrectStr: false, wrongWord: "times", correctWord: "time", vn: "Cả nhóm đã mất rất nhiều thời gian để làm xong việc.", exp: "'time' mang nghĩa thời gian là danh từ không đếm được, không thêm 's'. (Times số nhiều mang nghĩa là 'số lần')." },
    { id: 7, text: "Can you give me some advice?", isCorrectStr: true, wrongWord: "", correctWord: "", vn: "Bạn có thể cho tôi vài lời khuyên không?", exp: "'advice' (lời khuyên) là danh từ không đếm được, dùng 'some advice' là chính xác." },
    { id: 8, text: "They sell a lot of products in Cai Rang floating market.", isCorrectStr: true, wrongWord: "", correctWord: "", vn: "Họ bán rất nhiều sản phẩm ở chợ nổi Cái Răng.", exp: "'products' là danh từ đếm được, đi sau 'a lot of' cần ở dạng số nhiều (thêm 's')." },
    { id: 9, text: "I think you should make friends with native speaker.", isCorrectStr: false, wrongWord: "speaker", correctWord: "speakers", vn: "Tôi nghĩ bạn nên kết bạn với người bản xứ.", exp: "Nói chung về người bản xứ (nhiều người) nên 'speaker' phải ở dạng số nhiều là 'speakers'. Hoặc dùng 'a native speaker'." },
    { id: 10, text: "You should take an English courses at River English Center.", isCorrectStr: false, wrongWord: "courses", correctWord: "course", vn: "Bạn nên tham gia một khóa học tiếng Anh tại Trung tâm Anh ngữ River.", exp: "Có mạo từ 'an' (một) ở phía trước, nên danh từ theo sau phải ở dạng số ít là 'course' (bỏ 's')." }
];

const DT_PARAGRAPH_C = `Dear Alex,\nI am very glad to hear from you. Next month, I will have a travel to your city for a conference. I have to finish a lot of works before leaving. Because this is my first time, I need some informations about the city. Can you give me some advices about the weathers there? I also want to buy some furnitures for my new apartment, so please recommend a good store. I will bring a lot of moneys so we can go shopping together. I heard your city has beautiful scenerys.\nWrite to me soon,\nNam.`;

const DT_ERRORS_C = [
    { id: 1, wrong: "travel", correct: "trip", exp: "Dịch word-by-word 'một chuyến du lịch'. 'Travel' thường là danh từ không đếm được hoặc động từ. Để đếm được (a...), phải dùng 'a trip'." },
    { id: 2, wrong: "works", correct: "work", exp: "'Work' (công việc) là danh từ không đếm được, không thêm 's'. ('Works' thêm 's' thường có nghĩa là tác phẩm nghệ thuật/nhà máy)." },
    { id: 3, wrong: "informations", correct: "information", exp: "'Information' (thông tin) là danh từ không đếm được, không thêm 's'." },
    { id: 4, wrong: "advices", correct: "advice", exp: "'Advice' (lời khuyên) là danh từ không đếm được, không thêm 's'." },
    { id: 5, wrong: "weathers", correct: "weather", exp: "'Weather' (thời tiết) là danh từ không đếm được, không thêm 's'." },
    { id: 6, wrong: "furnitures", correct: "furniture", exp: "'Furniture' (đồ nội thất) là danh từ không đếm được, không thêm 's'." },
    { id: 7, wrong: "moneys", correct: "money", exp: "'Money' (tiền bạc) là danh từ không đếm được, không thêm 's'." },
    { id: 8, wrong: "scenerys", correct: "scenery", exp: "'Scenery' (phong cảnh) là danh từ không đếm được, không có dạng số nhiều." }
];

const createEmptyAnsC = () => Array.from({ length: 8 }, () => ({ wrong: "", correct: "" }));

// --- TIÊU ĐỀ SECTION GỌN ---
const DanhTuHeading = ({ step, title, subtitle, action }) => (
    <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
        <div className="flex items-start gap-3">
            <span className="shrink-0 mt-0.5 inline-flex items-center justify-center h-7 px-2.5 rounded-[6px] bg-[#0f172a] text-white text-xs font-bold">
                {step}
            </span>
            <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight leading-snug">{title}</h2>
                {subtitle && <p className="text-[#475569] mt-0.5 text-sm">{subtitle}</p>}
            </div>
        </div>
        {action}
    </div>
);

// --- PHẦN 2: ĐỊNH NGHĨA DANH TỪ ---
const DanhTuSectionDefinition = () => {
    const [revealed, setRevealed] = useState({});
    const [showAll, setShowAll] = useState(false);

    const toggleWord = (key) => {
        setRevealed(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const renderRow = (item, prefix, openClass) => (
        <div key={item.group} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 py-2.5 border-b border-[#e6e3da] last:border-b-0 last:pb-0 first:pt-0">
            <div className="w-28 shrink-0 flex items-center gap-1.5 text-xs font-bold text-[#475569]">
                <span>{item.group}</span>
                {item.note && (
                    <span className="text-[10.5px] font-semibold bg-[#fef3c7] text-[#b45309] border border-[#fcd34d] px-1.5 py-0.5 rounded-[5px]">
                        {item.note}
                    </span>
                )}
            </div>
            <div className="flex flex-wrap gap-1.5 flex-1">
                {item.words.map((w, wIdx) => {
                    const key = `${prefix}-${wIdx}`;
                    const isOpen = showAll || revealed[key];
                    return (
                        <button
                            key={wIdx}
                            type="button"
                            onClick={() => toggleWord(key)}
                            className={`px-2.5 py-1 rounded-[7px] text-xs sm:text-[13px] transition-colors border ${
                                isOpen
                                    ? openClass
                                    : 'bg-[#f6f5f1] text-[#0f172a] border-[#e6e3da] hover:bg-[#f0eee8] hover:border-[#d4d0c5]'
                            }`}
                        >
                            <span className="font-semibold">{w.en}</span>
                            {isOpen && <span className="ml-1.5 opacity-90 font-normal">({w.vn})</span>}
                        </button>
                    );
                })}
            </div>
        </div>
    );

    return (
        <section id="dt-definition" className="scroll-mt-20">
            <DanhTuHeading
                step="02"
                title="Định nghĩa Danh từ"
                subtitle="Chia làm 2 nhóm chính. Bấm vào từng từ tiếng Anh để xem nghĩa tiếng Việt."
                action={
                    <button
                        type="button"
                        onClick={() => setShowAll(!showAll)}
                        className="self-start sm:self-auto px-3 py-1.5 rounded-[7px] text-xs font-medium border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] transition-colors"
                    >
                        {showAll ? "Ẩn nghĩa tiếng Việt" : "Hiện tất cả nghĩa"}
                    </button>
                }
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                    <div className="pb-3 mb-3 border-b border-[#e6e3da] flex items-center justify-between gap-2">
                        <div>
                            <h3 className="font-bold text-[#0f172a] text-[15px]">1. Nhóm Cụ thể</h3>
                            <p className="text-xs text-[#64748b]">Con người, đồ vật, nơi chốn, hiện tượng quan sát được</p>
                        </div>
                        <span className="shrink-0 px-2 py-0.5 rounded-[5px] bg-[#eff6ff] border border-[#dbeafe] text-[#2563eb] text-[11px] font-semibold">
                            Cụ thể
                        </span>
                    </div>
                    <div>
                        {DT_CONCRETE_GROUPS.map((g, i) => renderRow(g, `c-${i}`, 'bg-[#2563eb] text-white border-[#2563eb]'))}
                    </div>
                </div>

                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between">
                    <div>
                        <div className="pb-3 mb-3 border-b border-[#e6e3da] flex items-center justify-between gap-2">
                            <div>
                                <h3 className="font-bold text-[#0f172a] text-[15px]">2. Nhóm Trừu tượng</h3>
                                <p className="text-xs text-[#64748b]">Dễ nhầm với Tính từ / Động từ trong câu</p>
                            </div>
                            <span className="shrink-0 px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#b45309] text-[11px] font-semibold">
                                Trừu tượng
                            </span>
                        </div>
                        <div>
                            {DT_ABSTRACT_GROUPS.map((g, i) => renderRow(g, `a-${i}`, 'bg-[#fef3c7] text-[#92400e] border-[#fcd34d]'))}
                        </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#e6e3da] text-xs text-[#475569] leading-relaxed">
                        <strong className="text-[#0f172a]">Mẹo nhớ:</strong> Khi nói về <em>sức khỏe (health)</em>, <em>niềm vui (happiness)</em> hay <em>việc học (learning)</em>, chúng đều là danh từ và đứng làm Chủ ngữ / Tân ngữ.
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- PHẦN 3: HẬU TỐ DANH TỪ (THẺ PHẲNG BẤM XEM) ---
const DanhTuSectionSuffix = () => {
    const [openMap, setOpenMap] = useState({});
    const [showAll, setShowAll] = useState(false);

    const toggleItem = (key) => {
        setOpenMap(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <section id="dt-suffix" className="scroll-mt-20">
            <DanhTuHeading
                step="03"
                title="Hậu tố Danh từ"
                subtitle="Bấm vào từng hậu tố để xem ý nghĩa và ví dụ nhận diện."
                action={
                    <button
                        type="button"
                        onClick={() => setShowAll(!showAll)}
                        className="self-start sm:self-auto px-3 py-1.5 rounded-[7px] text-xs font-medium border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] transition-colors"
                    >
                        {showAll ? "Thu gọn tất cả" : "Hiện tất cả"}
                    </button>
                }
            />

            <div className="space-y-4">
                {DT_NOUN_SUFFIXES.map((cat, idx) => (
                    <div key={idx}>
                        <h3 className="text-xs font-bold text-[#64748b] uppercase tracking-wider mb-2">
                            {cat.category}
                        </h3>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                            {cat.items.map((item, iIdx) => {
                                const key = `${idx}-${iIdx}`;
                                const isOpen = showAll || openMap[key];
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => toggleItem(key)}
                                        className={`rounded-[10px] border p-3.5 text-left transition-colors shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between min-h-[78px] ${
                                            isOpen
                                                ? "border-[#bfdbfe] bg-[#eff6ff]"
                                                : "border-[#e6e3da] bg-[#fdfcfa] hover:bg-[#f0eee8]/60 hover:border-[#d4d0c5]"
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="font-mono text-base sm:text-lg font-bold text-[#2563eb]">
                                                {item.suffix}
                                            </span>
                                            <span className="text-[11px] text-[#64748b]">
                                                {isOpen ? "Ẩn" : "Xem"}
                                            </span>
                                        </div>
                                        {isOpen ? (
                                            <div className="mt-1.5 pt-1.5 border-t border-[#dbeafe]">
                                                <div className="text-xs font-semibold text-[#0f172a]">{item.meaning}</div>
                                                <div className="text-xs text-[#475569] mt-0.5">{item.examples}</div>
                                            </div>
                                        ) : (
                                            <span className="text-[11px] text-[#94a3b8] mt-1">Bấm xem nghĩa &amp; ví dụ</span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

// --- PHẦN 4: ĐẾM ĐƯỢC & KHÔNG ĐẾM ĐƯỢC ---
const DanhTuSectionCountable = () => {
    const [activeNode, setActiveNode] = useState('all');
    const visibleTraits = activeNode === 'all'
        ? DT_COUNTABLE_TRAITS
        : DT_COUNTABLE_TRAITS.filter(t => t.id === activeNode);

    return (
        <section id="dt-countable" className="scroll-mt-20">
            <DanhTuHeading
                step="04"
                title="Đếm được & Không đếm được"
                subtitle="Chọn từng đặc điểm để so sánh nhanh Countable và Uncountable."
            />

            <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <div className="flex flex-wrap gap-1.5 pb-4 mb-4 border-b border-[#e6e3da]">
                    <button
                        type="button"
                        onClick={() => setActiveNode('all')}
                        className={`px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors ${
                            activeNode === 'all'
                                ? 'bg-[#0f172a] text-white border-[#0f172a]'
                                : 'bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]'
                        }`}
                    >
                        Tất cả
                    </button>
                    {DT_COUNTABLE_TRAITS.map(t => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setActiveNode(t.id)}
                            className={`px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors ${
                                activeNode === t.id
                                    ? 'bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe] font-semibold'
                                    : 'bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]'
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-3.5">
                        <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#e6e3da]">
                            <h3 className="font-bold text-sm text-[#0f172a]">Countable</h3>
                            <span className="px-2 py-0.5 rounded-[5px] bg-[#eff6ff] border border-[#dbeafe] text-[#2563eb] text-[11px] font-semibold">
                                Đếm được
                            </span>
                        </div>
                        <div className="space-y-2">
                            {visibleTraits.map(t => (
                                <div key={`c-${t.id}`} className="rounded-[7px] border border-[#e6e3da] bg-[#fdfcfa] p-3">
                                    <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wide mb-0.5">{t.label}</div>
                                    <div className="text-sm font-medium text-[#0f172a]">{t.c}</div>
                                    <div className="text-xs text-[#2563eb] mt-1 font-medium">VD: {t.exC}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-3.5">
                        <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#e6e3da]">
                            <h3 className="font-bold text-sm text-[#0f172a]">Uncountable</h3>
                            <span className="px-2 py-0.5 rounded-[5px] bg-[#f0eee8] border border-[#d4d0c5] text-[#475569] text-[11px] font-semibold">
                                Không đếm được
                            </span>
                        </div>
                        <div className="space-y-2">
                            {visibleTraits.map(t => (
                                <div key={`u-${t.id}`} className="rounded-[7px] border border-[#e6e3da] bg-[#fdfcfa] p-3">
                                    <div className="text-[11px] font-semibold text-[#64748b] uppercase tracking-wide mb-0.5">{t.label}</div>
                                    <div className="text-sm font-medium text-[#0f172a]">{t.u}</div>
                                    <div className="text-xs text-[#475569] mt-1">VD: {t.exU}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- PHẦN 5: BÀI TẬP THỰC HÀNH (A, B, C) ---
const DanhTuSectionExercises = () => {
    // PHẦN A
    const [classified, setClassified] = useState({});
    const [part1Done, setPart1Done] = useState(false);
    const [part1Score, setPart1Score] = useState(0);
    const [part1Error, setPart1Error] = useState('');

    const isPart1Complete = Object.keys(classified).length === DT_RAW_WORDS.length;

    const handleClassify = (word, selectedType) => {
        setClassified(prev => ({ ...prev, [word]: selectedType }));
        setPart1Error('');
    };

    const checkPart1 = () => {
        if (!isPart1Complete) {
            setPart1Error(`Bạn mới phân loại ${Object.keys(classified).length}/${DT_RAW_WORDS.length} từ. Vui lòng chọn hết trước khi nộp.`);
            return;
        }
        let count = 0;
        DT_RAW_WORDS.forEach(item => { if (classified[item.w] === item.type) count++; });
        setPart1Score(count);
        setPart1Done(true);
    };

    // PHẦN B
    const [ansB, setAnsB] = useState({});
    const [showResultsB, setShowResultsB] = useState(false);
    const [partBError, setPartBError] = useState('');

    const isPartBComplete = DT_SENTENCES_B.every(q => {
        const ans = ansB[q.id];
        if (!ans || ans.isCorrectStr === undefined) return false;
        if (ans.isCorrectStr === false) {
            return ans.wrongW?.trim() && ans.correctW?.trim();
        }
        return true;
    });

    const updateAnsB = (id, field, value) => {
        setAnsB(prev => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
        setShowResultsB(false);
        setPartBError('');
    };

    const submitPartB = () => {
        if (!isPartBComplete) {
            setPartBError("Vui lòng hoàn thành tất cả các câu (chọn Đúng/Sai; nếu Sai điền từ sai và từ sửa) trước khi nộp.");
            return;
        }
        setPartBError('');
        setShowResultsB(true);
    };

    const checkAnsBIsFullyCorrect = (q, userAns) => {
        if (!userAns) return false;
        if (q.isCorrectStr && userAns.isCorrectStr === true) return true;
        if (!q.isCorrectStr && userAns.isCorrectStr === false) {
            return userAns.wrongW?.trim().toLowerCase() === q.wrongWord.toLowerCase() &&
                userAns.correctW?.trim().toLowerCase() === q.correctWord.toLowerCase();
        }
        return false;
    };

    const scoreB = showResultsB ? DT_SENTENCES_B.filter(q => checkAnsBIsFullyCorrect(q, ansB[q.id])).length : 0;

    // PHẦN C
    const [ansC, setAnsC] = useState(createEmptyAnsC);
    const [showResultsC, setShowResultsC] = useState(false);
    const [partCError, setPartCError] = useState('');

    const isPartCComplete = ansC.every(ans => ans.wrong.trim() !== '' && ans.correct.trim() !== '');

    const handleAnsCChange = (index, field, value) => {
        const newAnsC = [...ansC];
        newAnsC[index] = { ...newAnsC[index], [field]: value };
        setAnsC(newAnsC);
        setShowResultsC(false);
        setPartCError('');
    };

    const submitPartC = () => {
        if (!isPartCComplete) {
            setPartCError("Vui lòng điền đủ cả 8 cặp lỗi (Từ sai và Sửa thành) trước khi nộp.");
            return;
        }
        setPartCError('');
        setShowResultsC(true);
    };

    const scoreC = showResultsC
        ? DT_ERRORS_C.filter(err =>
            ansC.some(a => a.wrong.toLowerCase().trim() === err.wrong.toLowerCase() && a.correct.toLowerCase().trim() === err.correct.toLowerCase())
        ).length
        : 0;

    const getHighlightedParagraph = () => {
        let html = DT_PARAGRAPH_C.replace(/\n/g, '<br/>');
        if (showResultsC) {
            DT_ERRORS_C.forEach(err => {
                const regex = new RegExp(`\\b${err.wrong}\\b`, 'g');
                html = html.replace(
                    regex,
                    `<span class="bg-[#fee2e2] text-[#b91c1c] line-through px-1 rounded-[4px]">${err.wrong}</span> <span class="bg-[#dcfce7] text-[#14532d] font-semibold px-1 rounded-[4px]">${err.correct}</span>`
                );
            });
        }
        return html;
    };

    return (
        <section id="dt-practice" className="space-y-4 scroll-mt-20">
            <DanhTuHeading
                step="05"
                title="Bài tập thực hành"
                subtitle="Hoàn thành đủ từng phần trước khi bấm kiểm tra."
            />

            {/* PHẦN A */}
            <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                        <h3 className="font-bold text-[#0f172a] text-[15.5px]">A. Phân loại danh từ</h3>
                        <p className="text-xs sm:text-sm text-[#64748b]">Chọn Đếm được hoặc Không đếm được cho 10 từ sau.</p>
                    </div>
                    {part1Done && (
                        <span className={`px-2.5 py-1 rounded-[6px] border text-xs font-bold ${
                            part1Score === DT_RAW_WORDS.length
                                ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                                : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]"
                        }`}>
                            Điểm: {part1Score}/{DT_RAW_WORDS.length}
                        </span>
                    )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {DT_RAW_WORDS.map((item, idx) => {
                        const currentStatus = classified[item.w];
                        const isCorrect = part1Done && currentStatus === item.type;
                        const isWrong = part1Done && currentStatus && currentStatus !== item.type;

                        return (
                            <div
                                key={idx}
                                className={`p-3 rounded-[8px] border text-center flex flex-col gap-2 transition-colors ${
                                    isCorrect
                                        ? 'bg-[#dcfce7]/30 border-[#86efac]'
                                        : isWrong
                                        ? 'bg-[#fee2e2]/25 border-[#fca5a5]'
                                        : 'bg-[#f6f5f1]/70 border-[#e6e3da]'
                                }`}
                            >
                                <span className="font-semibold text-[#0f172a] text-sm">{item.w}</span>
                                <div className="grid grid-cols-2 bg-[#f0eee8] rounded-[6px] p-0.5 gap-0.5">
                                    <button
                                        type="button"
                                        onClick={() => handleClassify(item.w, 'c')}
                                        disabled={part1Done}
                                        className={`text-[11px] py-1 rounded-[5px] transition-colors ${
                                            currentStatus === 'c'
                                                ? 'bg-[#2563eb] text-white font-semibold'
                                                : 'text-[#475569] hover:bg-white/70'
                                        }`}
                                    >
                                        Đếm được
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleClassify(item.w, 'u')}
                                        disabled={part1Done}
                                        className={`text-[11px] py-1 rounded-[5px] transition-colors ${
                                            currentStatus === 'u'
                                                ? 'bg-[#0f172a] text-white font-semibold'
                                                : 'text-[#475569] hover:bg-white/70'
                                        }`}
                                    >
                                        K. đếm
                                    </button>
                                </div>
                                {isWrong && (
                                    <span className="text-[11px] font-medium text-[#b91c1c]">
                                        Đáp án: {item.type === 'c' ? 'Đếm được' : 'Không đếm được'}
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5">
                    {!part1Done ? (
                        <button
                            type="button"
                            onClick={checkPart1}
                            className="px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
                        >
                            Kiểm tra Phần A
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => { setPart1Done(false); setClassified({}); setPart1Error(''); }}
                            className="px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
                        >
                            Làm lại
                        </button>
                    )}
                    {part1Error && <span className="text-xs text-[#b91c1c] font-medium">{part1Error}</span>}
                </div>
            </div>

            {/* PHẦN B */}
            <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                        <h3 className="font-bold text-[#0f172a] text-[15.5px]">B. Thám tử Ngữ pháp</h3>
                        <p className="text-xs sm:text-sm text-[#64748b]">Xác định câu Đúng hay Sai. Nếu Sai, ghi từ sai và từ sửa lại.</p>
                    </div>
                    {showResultsB && (
                        <span className={`px-2.5 py-1 rounded-[6px] border text-xs font-bold ${
                            scoreB === DT_SENTENCES_B.length
                                ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                                : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]"
                        }`}>
                            Điểm: {scoreB}/{DT_SENTENCES_B.length}
                        </span>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    {DT_SENTENCES_B.map((q, i) => {
                        const uAns = ansB[q.id] || {};
                        const isFinalCorrect = showResultsB && checkAnsBIsFullyCorrect(q, uAns);
                        const isFinalWrong = showResultsB && !isFinalCorrect;

                        return (
                            <article
                                key={q.id}
                                className={`rounded-[10px] border p-4 flex flex-col justify-between transition-colors ${
                                    isFinalCorrect
                                        ? "border-[#86efac] bg-[#dcfce7]/25"
                                        : isFinalWrong
                                        ? "border-[#fca5a5] bg-[#fee2e2]/20"
                                        : "border-[#e6e3da] bg-[#f6f5f1]/50"
                                }`}
                            >
                                <div className="space-y-3">
                                    <div className="flex items-start gap-2.5">
                                        <span className={`shrink-0 mt-0.5 inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ${
                                            isFinalCorrect ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]"
                                        }`}>
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <p className="text-sm sm:text-[14.5px] font-medium text-[#0f172a] leading-relaxed">{q.text}</p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            disabled={showResultsB}
                                            onClick={() => updateAnsB(q.id, 'isCorrectStr', true)}
                                            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors ${
                                                uAns.isCorrectStr === true
                                                    ? "bg-[#15803d] text-white border-[#15803d]"
                                                    : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]"
                                            }`}
                                        >
                                            Câu Đúng
                                        </button>
                                        <button
                                            type="button"
                                            disabled={showResultsB}
                                            onClick={() => updateAnsB(q.id, 'isCorrectStr', false)}
                                            className={`flex-1 sm:flex-none px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors ${
                                                uAns.isCorrectStr === false
                                                    ? "bg-[#b91c1c] text-white border-[#b91c1c]"
                                                    : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]"
                                            }`}
                                        >
                                            Câu Sai
                                        </button>
                                    </div>

                                    {uAns.isCorrectStr === false && (
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                placeholder="Từ sai"
                                                aria-label={`Từ sai câu ${i + 1}`}
                                                className="flex-1 min-w-0 rounded-[7px] border border-[#d4d0c5] bg-white px-3 py-1.5 text-xs sm:text-sm text-[#0f172a] outline-none focus:border-[#2563eb]"
                                                value={uAns.wrongW || ''}
                                                onChange={e => updateAnsB(q.id, 'wrongW', e.target.value)}
                                                disabled={showResultsB}
                                            />
                                            <span className="shrink-0 text-[#94a3b8] text-sm">→</span>
                                            <input
                                                type="text"
                                                placeholder="Sửa thành"
                                                aria-label={`Từ sửa câu ${i + 1}`}
                                                className="flex-1 min-w-0 rounded-[7px] border border-[#d4d0c5] bg-white px-3 py-1.5 text-xs sm:text-sm text-[#0f172a] outline-none focus:border-[#2563eb]"
                                                value={uAns.correctW || ''}
                                                onChange={e => updateAnsB(q.id, 'correctW', e.target.value)}
                                                disabled={showResultsB}
                                            />
                                        </div>
                                    )}
                                </div>

                                {showResultsB && (
                                    <div className={`mt-3 pt-2.5 border-t text-xs leading-relaxed ${
                                        isFinalCorrect ? 'border-[#86efac] text-[#14532d]' : 'border-[#fca5a5] text-[#7f1d1d]'
                                    }`}>
                                        <div className="font-bold mb-0.5">
                                            {isFinalCorrect ? "Chính xác" : "Chưa đúng"}
                                            {!isFinalCorrect && !q.isCorrectStr && ` · Sửa đúng: ${q.wrongWord} → ${q.correctWord}`}
                                        </div>
                                        <div className="text-[#475569] italic mb-0.5">Dịch: {q.vn}</div>
                                        <div>{q.exp}</div>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>

                <div className="mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5">
                    {!showResultsB ? (
                        <button
                            type="button"
                            onClick={submitPartB}
                            className="px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
                        >
                            Nộp bài Phần B
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => { setAnsB({}); setShowResultsB(false); setPartBError(''); }}
                            className="px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
                        >
                            Làm lại
                        </button>
                    )}
                    {partBError && <span className="text-xs text-[#b91c1c] font-medium">{partBError}</span>}
                </div>
            </div>

            {/* PHẦN C */}
            <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-[#0f172a] text-[15.5px]">C. VSTEP Writing Task 1</h3>
                            <span className="px-2 py-0.5 rounded-[5px] bg-[#f0eee8] border border-[#d4d0c5] text-[#475569] text-[11px] font-semibold">
                                Viết thư điện tử
                            </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#64748b] mt-0.5">
                            Đoạn email dưới đây có <strong>08 lỗi sai</strong> về danh từ đếm được, không đếm được và dịch từng chữ. Tìm và sửa lại cho đúng.
                        </p>
                    </div>
                    {showResultsC && (
                        <span className={`px-2.5 py-1 rounded-[6px] border text-xs font-bold ${
                            scoreC === DT_ERRORS_C.length
                                ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                                : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]"
                        }`}>
                            Điểm: {scoreC}/{DT_ERRORS_C.length}
                        </span>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
                    <div
                        className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1] p-4 text-sm text-[#0f172a] leading-7"
                        dangerouslySetInnerHTML={{ __html: getHighlightedParagraph() }}
                    />

                    <div>
                        {!showResultsC ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {ansC.map((ans, idx) => (
                                    <div key={idx} className="flex items-center gap-1.5 rounded-[7px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-2">
                                        <span className="w-5 text-center text-[11px] font-bold text-[#64748b] shrink-0">{idx + 1}</span>
                                        <input
                                            type="text"
                                            placeholder="Từ sai"
                                            aria-label={`Từ sai lỗi ${idx + 1}`}
                                            className="flex-1 min-w-0 rounded-[6px] border border-[#d4d0c5] bg-white px-2.5 py-1.5 text-xs sm:text-sm text-[#0f172a] outline-none focus:border-[#2563eb]"
                                            value={ans.wrong}
                                            onChange={e => handleAnsCChange(idx, 'wrong', e.target.value)}
                                        />
                                        <span className="text-[#94a3b8] text-xs shrink-0">→</span>
                                        <input
                                            type="text"
                                            placeholder="Sửa thành"
                                            aria-label={`Sửa lỗi ${idx + 1}`}
                                            className="flex-1 min-w-0 rounded-[6px] border border-[#d4d0c5] bg-white px-2.5 py-1.5 text-xs sm:text-sm text-[#0f172a] outline-none focus:border-[#2563eb]"
                                            value={ans.correct}
                                            onChange={e => handleAnsCChange(idx, 'correct', e.target.value)}
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {DT_ERRORS_C.map((err, idx) => {
                                    const userFoundIt = ansC.some(
                                        a => a.wrong.toLowerCase().trim() === err.wrong.toLowerCase() &&
                                            a.correct.toLowerCase().trim() === err.correct.toLowerCase()
                                    );
                                    return (
                                        <div
                                            key={idx}
                                            className={`p-3 rounded-[8px] border text-xs leading-relaxed ${
                                                userFoundIt
                                                    ? 'bg-[#dcfce7]/30 border-[#86efac]'
                                                    : 'bg-[#fee2e2]/20 border-[#fca5a5]'
                                            }`}
                                        >
                                            <div className="flex flex-wrap items-center gap-1.5 font-semibold mb-1">
                                                <span className={userFoundIt ? "text-[#15803d]" : "text-[#b91c1c]"}>
                                                    {userFoundIt ? "Đúng" : "Thiếu"}
                                                </span>
                                                <span className="text-[#94a3b8]">·</span>
                                                <span className="line-through text-[#b91c1c]">{err.wrong}</span>
                                                <span className="text-[#94a3b8]">→</span>
                                                <span className="text-[#14532d]">{err.correct}</span>
                                            </div>
                                            <p className="text-[#475569]">{err.exp}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        <div className="mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5">
                            {!showResultsC ? (
                                <button
                                    type="button"
                                    onClick={submitPartC}
                                    className="px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
                                >
                                    Nộp bài Phần C
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => { setAnsC(createEmptyAnsC()); setShowResultsC(false); setPartCError(''); }}
                                    className="px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
                                >
                                    Làm lại
                                </button>
                            )}
                            {partCError && <span className="text-xs text-[#b91c1c] font-medium">{partCError}</span>}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- COMPONENT CHÍNH ---
const LessonDanhTu = () => {
    const [activeToken, setActiveToken] = useState(null);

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
                    Danh Từ (Nouns)
                </h1>
                <p className="mt-1.5 text-sm text-[#475569]">
                    Vị trí trong câu, phân loại cụ thể – trừu tượng, hậu tố, đếm được / không đếm được và 3 bài tập thực hành.
                </p>
            </header>

            <section id="dt-position" className="scroll-mt-20">
                <DanhTuHeading
                    step="01"
                    title="Vị trí danh từ trong câu"
                    subtitle="Bấm vào thành phần (S, V, O...) để xem chức năng; bấm từng ví dụ để xem giải nghĩa và lỗi sai."
                />
                {DT_STRUCTURES.map((struct, idx) => (
                    <StructureRow key={idx} struct={struct} activeToken={activeToken} setActiveToken={setActiveToken} />
                ))}
            </section>

            <DanhTuSectionDefinition />
            <DanhTuSectionSuffix />
            <DanhTuSectionCountable />
            <DanhTuSectionExercises />
        </div>
    );
};
