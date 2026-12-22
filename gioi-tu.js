const FormulaBoxGioiTu = ({ formula, note }) => (
    <div className="bg-slate-800 text-white px-4 sm:px-5 py-2 sm:py-3 rounded-xl shadow-md inline-block border border-slate-700">
        <div className="font-mono text-base sm:text-lg font-bold tracking-wide text-amber-400">{formula}</div>
        {note && <div className="text-xs text-slate-300 mt-1 opacity-80">{note}</div>}
    </div>
);

// Component hiển thị Ving với đuôi ing subscript
const Ving = () => <Fragment>V<sub className="text-[0.65em] font-bold align-sub ml-[1px]">ing</sub></Fragment>;

// ==========================================
// KHỐI NỘI DUNG CHÍNH - MÔ ĐUN GIỚI TỪ
// ==========================================
const LessonGioiTu = () => {
    return (
        <div className="animate-pop w-full">
            {/* HERO SECTION */}
            <div className="mb-8 sm:mb-12 border-l-4 border-indigo-600 pl-4 sm:pl-5">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">Giới Từ (Prepositions)</h1>
                <p className="text-base sm:text-lg text-slate-500 mt-2 font-medium">Các từ ngắn dùng để nối danh từ với thời gian, nơi chốn và các thành phần khác trong câu.</p>
            </div>

            <SectionConcept />
            <SectionCategories />
            <SectionPracticePhrases />
        </div>
    );
};

// ------------------------------------------
// PHẦN 1: KHÁI NIỆM CƠ BẢN
// ------------------------------------------
const ConceptExample = ({ prep, noun, vn }) => (
    <div className="flex flex-wrap sm:flex-nowrap items-center w-full p-3 sm:p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow gap-2 sm:gap-0">
        {/* Cố định chiều rộng ô Giới từ để thẳng hàng */}
        <div className="w-16 sm:w-20 shrink-0 font-black text-blue-600 bg-blue-50 px-2 py-1.5 sm:py-2 rounded-xl text-base sm:text-lg text-center">{prep}</div>
        
        {/* Cố định chiều rộng dấu + */}
        <div className="w-8 sm:w-10 shrink-0 text-slate-300 font-bold text-lg sm:text-xl text-center">+</div>
        
        {/* Cố định chiều rộng ô Danh từ để thẳng hàng */}
        <div className="w-24 sm:w-32 shrink-0 font-bold text-amber-600 bg-amber-50 px-2 py-1.5 sm:py-2 rounded-xl text-base sm:text-lg text-center">{noun}</div>
        
        {/* Đường gạch dọc sẽ tự động thẳng tắp vì các ô phía trước đã cố định kích thước */}
        <div className="hidden sm:block w-px h-8 bg-slate-200 mx-3 sm:mx-4 shrink-0"></div>
        
        <div className="text-slate-500 font-medium whitespace-nowrap w-full sm:w-auto mt-1 sm:mt-0 ml-1 sm:ml-0 text-sm sm:text-base">{vn}</div>
    </div>
);

const SectionConcept = () => (
    <section className="mb-14 relative z-20">
        <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black text-white text-base sm:text-lg shrink-0 shadow-md">1</span>
                Khái Niệm Cơ Bản
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-lg font-medium ml-0 sm:ml-[52px]">Cách dùng cụm giới từ trong câu.</p>
        </div>

        <div className="bg-[#f0f4f8] rounded-3xl p-5 sm:p-8 flex flex-col md:flex-row gap-6 md:gap-10 items-center">
            <div className="flex-1 w-full max-w-sm mx-auto md:mx-0">
                <div className="bg-white px-5 py-5 sm:px-6 sm:py-6 rounded-2xl shadow-sm border border-slate-100 mb-5 text-center">
                    <div className="text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Công thức sinh tồn</div>
                    <div className="text-2xl sm:text-3xl font-black flex items-center justify-center gap-2 sm:gap-3">
                        <span className="text-blue-600">Prep</span>
                        <span className="text-slate-300">+</span>
                        <span className="text-amber-500">Noun</span>
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-slate-500 mt-3">(Giới từ) + (Danh từ / <Ving />)</div>
                </div>
                <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium text-justify">
                    Giới từ <strong className="text-red-600 font-bold">không bao giờ</strong> đứng một mình. Phía sau nó luôn phải cõng theo một <strong className="bg-yellow-200 text-yellow-900 px-1.5 py-0.5 rounded whitespace-nowrap">Danh từ</strong> hoặc <strong className="bg-yellow-200 text-yellow-900 px-1.5 py-0.5 rounded whitespace-nowrap">Cụm danh từ</strong>.
                </p>
            </div>
            
            <div className="flex-1 w-full space-y-3 sm:space-y-4">
                <ConceptExample prep="in" noun="the city" vn="trong thành phố" />
                <ConceptExample prep="at" noun="school" vn="tại trường học" />
                <ConceptExample prep="with" noun="friends" vn="cùng với bạn bè" />
            </div>
        </div>
    </section>
);

// ------------------------------------------
// PHẦN 2: PHÂN LOẠI
// ------------------------------------------
const GT_CATEGORIES = [
    {
        id: 'place', icon: <MapPin/>, title: "1. Nơi chốn (Place)", color: "blue",
        formula: "in / on / at + place", 
        illustration: (
            <div className="mt-3 mb-2 flex flex-wrap gap-2 items-center justify-around p-3 sm:p-4 bg-blue-50/50 rounded-xl border border-blue-100 shadow-inner">
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-blue-400 rounded-lg flex items-center justify-center bg-white shadow-sm relative">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-black mt-2 text-blue-800 tracking-widest">IN</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 border-b-4 border-blue-400 flex items-end justify-center pb-1.5 bg-white shadow-sm rounded-t-lg relative">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-black mt-2 text-blue-800 tracking-widest">ON</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white rounded-full shadow-sm border border-blue-200 relative">
                        <MapPin className="text-blue-500 w-5 h-5 sm:w-6 sm:h-6"/>
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-black mt-2 text-blue-800 tracking-widest">AT</span>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white rounded-lg shadow-sm border border-blue-200 relative gap-1.5">
                        <div className="w-3 h-3 bg-slate-300 rounded-sm"></div>
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-black mt-2 text-blue-800 tracking-widest">NEAR</span>
                </div>
            </div>
        ),
        tips: [
            { t: "in", d: "không gian bao quanh (in a room, in an office)" },
            { t: "on", d: "trên bề mặt (on the table)" },
            { t: "at", d: "điểm nhỏ (at school, at home)" },
            { t: "near / close to", d: "gần nơi nào đó (near the park)" }
        ],
        examples: [
            { en: "Many people work <span class='highlight-prep'>in</span> <span class='highlight-noun'>an office</span>.", vn: "Nhiều người làm việc trong văn phòng." },
            { en: "Students study <span class='highlight-prep'>at</span> <span class='highlight-noun'>school</span>.", vn: "Học sinh học tại trường." },
            { en: "The book is <span class='highlight-prep'>on</span> <span class='highlight-noun'>the table</span>.", vn: "Quyển sách ở trên bàn." },
            { en: "The hospital is <span class='highlight-prep'>close to</span> <span class='highlight-noun'>my house</span>.", vn: "Bệnh viện ở gần nhà tôi." },
            { en: "Please wait <span class='highlight-prep'>outside</span> <span class='highlight-noun'>the office</span>.", vn: "Vui lòng đợi bên ngoài văn phòng." },
            { en: "They travel <span class='highlight-prep'>around</span> <span class='highlight-noun'>the world</span>.", vn: "Họ đi du lịch vòng quanh thế giới." }
        ]
    },
    {
        id: 'time', icon: <Clock/>, title: "2. Thời gian (Time)", color: "emerald",
        formula: "in / on / at + time", 
        tips: [
            { t: "in", d: "khoảng thời gian dài (in the past, in recent years)" },
            { t: "on", d: "ngày cụ thể (on Monday)" },
            { t: "at", d: "thời điểm cụ thể (at 8 AM)" },
            { t: "for", d: "khoảng kéo dài (for a long time)" },
            { t: "since", d: "từ mốc quá khứ (since 2010)" },
            { t: "during", d: "trong suốt (during the meeting)" },
            { t: "until", d: "cho đến khi (until tomorrow)" },
            { t: "before / after", d: "trước / sau (after dinner)" }
        ],
        examples: [
            { en: "We lived there <span class='highlight-prep'>in</span> <span class='highlight-noun'>2018</span>.", vn: "Chúng tôi sống ở đó năm 2018." },
            { en: "We will meet <span class='highlight-prep'>on</span> <span class='highlight-noun'>Monday</span>.", vn: "Chúng ta sẽ gặp nhau vào thứ Hai." },
            { en: "The class starts <span class='highlight-prep'>at</span> <span class='highlight-noun'>8 AM</span>.", vn: "Lớp học bắt đầu lúc 8 giờ sáng." },
            { en: "They've been waiting <span class='highlight-prep'>for</span> <span class='highlight-noun'>a long time</span>.", vn: "Họ đã chờ đợi khá lâu rồi." },
            { en: "He has worked here <span class='highlight-prep'>since</span> <span class='highlight-noun'>2020</span>.", vn: "Anh ấy đã làm việc ở đây từ năm 2020." },
            { en: "Please turn off your phone <span class='highlight-prep'>during</span> <span class='highlight-noun'>the exam</span>.", vn: "Vui lòng tắt điện thoại trong suốt bài thi." },
            { en: "The store will be closed <span class='highlight-prep'>until</span> <span class='highlight-noun'>tomorrow</span>.", vn: "Cửa hàng sẽ đóng cửa cho đến ngày mai." }
        ]
    },
    {
        id: 'method', icon: <Settings/>, title: "3. Cách thức (Method)", color: "amber",
        formula: [<Fragment key="1">by + <Ving /></Fragment>, "through + N"], 
        tips: [
            { t: <Fragment>by <Ving/></Fragment>, d: "bằng cách làm gì đó" },
            { t: "through N", d: "thông qua cái gì đó" }
        ],
        examples: [
            { en: "We stay in touch <span class='highlight-prep'>through</span> <span class='highlight-noun'>messages</span>.", vn: "Chúng tôi giữ liên lạc qua tin nhắn." },
            { en: "We learn English <span class='highlight-prep'>by</span> <span class='highlight-noun'>practicing every day</span>.", vn: "Chúng ta học tiếng Anh bằng cách luyện tập mỗi ngày." },
            { en: "You can find it <span class='highlight-prep'>on</span> <span class='highlight-noun'>the Internet</span>.", vn: "Bạn có thể tìm thấy nó trên mạng Internet." }
        ]
    },
    {
        id: 'relationship', icon: <Users/>, title: "4. Mối quan hệ", color: "purple",
        formula: "with + person", 
        tips: [
            { t: "with", d: "cùng với (ai đó/cái gì)" }
        ],
        examples: [
            { en: "They study <span class='highlight-prep'>with</span> <span class='highlight-noun'>friends and family</span>.", vn: "Họ học cùng với bạn bè và gia đình." },
            { en: "Students should talk <span class='highlight-prep'>with</span> <span class='highlight-noun'>their classmates</span>.", vn: "Học sinh nên trò chuyện cùng các bạn cùng lớp." },
            { en: "She is arguing <span class='highlight-prep'>with</span> <span class='highlight-noun'>her brother</span>.", vn: "Cô ấy đang cãi nhau với anh trai." }
        ]
    },
    {
        id: 'contrast', icon: <Repeat/>, title: "5. Thay thế / Tương phản", color: "rose",
        formula: <Fragment>instead of / rather than + <Ving/> / N</Fragment>, 
        tips: [
            { t: "instead of", d: <Fragment>thay vì làm việc này (<Ving/>) thì làm việc kia</Fragment> },
            { t: "rather than", d: "hơn là / thay vì" }
        ],
        examples: [
            { en: "<span class='highlight-prep'>Instead of</span> <span class='highlight-noun'>studying</span>, they played games.", vn: "Thay vì học bài, họ lại chơi game." },
            { en: "We drank tea <span class='highlight-prep'>instead of</span> <span class='highlight-noun'>coffee</span>.", vn: "Chúng tôi đã uống trà thay vì cà phê." },
            { en: "We should help <span class='highlight-prep'>rather than</span> <span class='highlight-noun'>complain</span>.", vn: "Chúng ta nên giúp đỡ thay vì phàn nàn." }
        ]
    }
];

const GT_THEME_COLORS = {
    blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', icon: 'text-blue-600', badge: 'bg-blue-100 text-blue-800' },
    emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-800', icon: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-800' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-800', icon: 'text-amber-600', badge: 'bg-amber-100 text-amber-800' },
    purple: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', icon: 'text-purple-600', badge: 'bg-purple-100 text-purple-800' },
    rose: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-800', icon: 'text-rose-600', badge: 'bg-rose-100 text-rose-800' },
};

const SectionCategories = () => (
    <section className="mb-14 relative z-20">
        <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black text-white text-base sm:text-lg shrink-0 shadow-md">2</span>
                Bảng Tóm Tắt Phân Loại
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-lg font-medium ml-0 sm:ml-[52px]">Hệ thống hóa các giới từ thông dụng nhất theo từng mục đích sử dụng.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8">
            {GT_CATEGORIES.map((cat, idx) => {
                const t = GT_THEME_COLORS[cat.color];
                return (
                    <div key={idx} className={`bg-white rounded-2xl border-2 ${t.border} shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-md ${cat.id === 'contrast' ? 'md:col-span-2' : ''}`}>
                        <div className={`${t.bg} p-3 sm:p-4 border-b ${t.border} flex items-center gap-3`}>
                            <div className={`${t.icon} bg-white p-2 rounded-lg shadow-sm`}><div className="scale-90 sm:scale-100">{cat.icon}</div></div>
                            <h3 className={`font-bold text-base sm:text-lg ${t.text}`}>{cat.title}</h3>
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                            <div className={`mb-4 flex flex-wrap gap-2 ${cat.id === 'contrast' ? 'justify-center' : ''}`}>
                                {Array.isArray(cat.formula) ? cat.formula.map((f, i) => <FormulaBoxGioiTu key={i} formula={f} />) : <FormulaBoxGioiTu formula={cat.formula} />}
                            </div>
                            
                            <div className={`mb-4 flex flex-wrap gap-2 ${cat.id === 'contrast' ? 'justify-center' : ''}`}>
                                {cat.tips.map((tip, i) => (
                                    <div key={i} className={`text-xs font-semibold px-2 sm:px-2.5 py-1.5 rounded-lg border ${t.border} bg-slate-50 flex items-center gap-1.5`}>
                                        <span className={t.badge + ' px-1.5 py-0.5 rounded whitespace-nowrap'}>{tip.t}</span>
                                        <span className="text-slate-600">{tip.d}</span>
                                    </div>
                                ))}
                            </div>

                            {cat.illustration && cat.illustration}

                            <div className="mt-auto pt-4 border-t border-slate-100 bg-slate-50/50 p-3 rounded-xl space-y-2">
                                {cat.examples.map((ex, i) => (
                                    <div key={i} className="w-full">
                                        {cat.id === 'contrast' ? (
                                            <ClickableSentenceInline en={ex.en} vn={ex.vn} />
                                        ) : (
                                            <ClickableSentence en={ex.en} vn={ex.vn} />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>

        {/* Hộp đặc biệt: So sánh Because vs Because of */}
        <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 sm:p-7 shadow-sm relative">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none"><HelpCircle className="w-16 h-16 sm:w-24 sm:h-24 text-rose-500" /></div>
            <h3 className="text-lg sm:text-xl font-extrabold text-rose-800 mb-3 sm:mb-4 flex items-center gap-2 relative z-10">
                <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                Đặc biệt chú ý: Nhóm Nguyên nhân (Cause)
            </h3>
            <p className="text-rose-900/80 mb-5 relative z-10 font-medium text-sm sm:text-base">Học sinh rất hay nhầm lẫn giữa Từ nối (Because) và Giới từ (Because of). Hãy nhớ công thức sinh tồn:</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 relative z-10">
                <div className="bg-white p-4 rounded-xl border border-rose-200 shadow-sm">
                    <div className="font-bold text-slate-400 text-xs uppercase tracking-wider mb-2">Dùng Liên Từ</div>
                    <div className="text-base sm:text-lg font-black text-slate-800 mb-3 border-b pb-2">Because + <span className="text-blue-600">S + V</span></div>
                    <p className="text-sm text-slate-600">I stayed home <strong className="text-slate-900">because</strong> <span className="text-blue-600 border-b border-dashed border-blue-300">it rained heavily</span>.</p>
                    <p className="text-xs text-slate-400 mt-1">(Theo sau là 1 mệnh đề có Chủ ngữ + Động từ)</p>
                </div>
                <div className="bg-rose-100 p-4 rounded-xl border border-rose-300 shadow-inner">
                    <div className="font-bold text-rose-500 text-xs uppercase tracking-wider mb-2">Dùng Giới Từ</div>
                    <div className="text-base sm:text-lg font-black text-rose-900 mb-3 border-b border-rose-200 pb-2">Because of + <span className="text-amber-600">Noun</span></div>
                    <p className="text-sm text-rose-900">I stayed home <strong className="text-rose-700">because of</strong> <span className="text-amber-600 border-b border-dashed border-amber-400 font-bold">the heavy rain</span>.</p>
                    <p className="text-xs text-rose-700/70 mt-1">(Theo sau CHỈ LÀ cụm danh từ)</p>
                </div>
            </div>
        </div>
    </section>
);

// ------------------------------------------
// PHẦN 3: BÀI TẬP DỊCH CỤM TỪ (THỰC HÀNH MỚI)
// ------------------------------------------
const PhraseInput = ({ item }) => {
    const [val, setVal] = useState('');
    const [status, setStatus] = useState('idle'); // 'idle', 'correct', 'error'
    const textareaRef = useRef(null);

    // Normalize user input
    const cleanUser = val.trim().toLowerCase().replace(/\s+/g, ' ');
    
    // Build valid answers list
    let validAnswers = [item.en.trim().toLowerCase().replace(/\s+/g, ' ')];
    if (item.acceptedAnswers) {
        const alt = item.acceptedAnswers.map(a => a.trim().toLowerCase().replace(/\s+/g, ' '));
        validAnswers = [...validAnswers, ...alt];
    }
    
    const isMatch = status === 'correct';

    // Tự động co giãn chiều cao của Textarea khi nội dung thay đổi
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = (textareaRef.current.scrollHeight + 4) + 'px';
        }
    }, [val, status]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); // Ngăn không cho tạo dòng mới khi nhấn Enter
            if (validAnswers.includes(cleanUser)) {
                setStatus('correct');
            } else if (cleanUser !== '') {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 500); // Tắt hiệu ứng lỗi sau 0.5s
            }
        }
    };

    const handleChange = (e) => {
        setVal(e.target.value);
        if (status !== 'idle') setStatus('idle');
    };

    let containerClass = 'bg-slate-50 border-slate-200';
    let inputClass = 'border-slate-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-white';
    
    if (isMatch) {
        containerClass = 'bg-emerald-50 border-emerald-300 shadow-sm';
        inputClass = 'border-emerald-400 bg-emerald-100/50 text-emerald-800 font-bold';
    } else if (status === 'error') {
        inputClass = 'border-red-500 bg-red-50 text-red-800 font-bold animate-shake';
    }

    return (
        <div className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 transition-colors ${containerClass}`}>
            <div className="sm:w-1/2 text-sm sm:text-base font-medium text-slate-700">{item.vn}</div>
            <div className="sm:w-1/2 relative flex items-center">
                <textarea 
                    ref={textareaRef}
                    rows={1}
                    value={val} 
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder=""
                    className={`w-full py-3 px-4 pr-10 rounded-xl border-2 outline-none text-sm sm:text-base transition-colors resize-none overflow-hidden leading-relaxed ${inputClass}`}
                    readOnly={isMatch}
                />
                {isMatch && <div className="absolute right-3 top-0 bottom-0 flex items-center justify-center text-emerald-500 font-bold animate-pop pointer-events-none"><CheckCircle2 className="w-5 h-5"/></div>}
            </div>
        </div>
    );
};

const GT_PHRASE_GROUPS = [
    {
        title: "📍 Nhóm Nơi Chốn",
        items: [
            { vn: "ở nhà", en: "at home" },
            { vn: "ở nơi làm việc", en: "at work", acceptedAnswers: ["at work", "in the workplace"] },
            { vn: "tại trường học", en: "at school" },
            { vn: "trong các thành phố lớn", en: "in big cities" },
            { vn: "trong lớp học", en: "in class", acceptedAnswers: ["in class", "in the classroom"] },
            { vn: "bên ngoài văn phòng", en: "outside the office" },
            { vn: "bên trong văn phòng", en: "inside the office", acceptedAnswers: ["inside the office", "in the office"] },
            { vn: "vòng quanh thế giới", en: "around the world" }
        ]
    },
    {
        title: "⏱ Nhóm Thời Gian",
        items: [
            { vn: "trong quá khứ", en: "in the past" },
            { vn: "bất cứ lúc nào", en: "at any time" },
            { vn: "vào ban ngày", en: "during the day", acceptedAnswers: ["during the day", "during the daytime"] },
            { vn: "trong một thời gian dài", en: "for a long time" },
            { vn: "trong những năm gần đây", en: "in recent years" }
        ]
    },
    {
        title: "🎯 Nhóm Nguyên Nhân & Cách Thức",
        items: [
            { vn: "vì trời mưa", en: "because of the rain" },
            { vn: "qua email", en: "through emails" },
            { vn: "qua các cuộc họp online", en: "through online meetings" },
            { vn: "trên mạng Internet", en: "on the Internet" },
            { vn: "bằng cách xem video", en: "by watching videos" },
            { vn: "bằng cách luyện tập mỗi ngày", en: "by practicing every day" }
        ]
    },
    {
        title: "🤝 Nhóm Mối Quan Hệ & Tương Phản",
        items: [
            { vn: "với nhau", en: "with each other" },
            { vn: "với bạn bè và gia đình", en: "with friends and family" },
            { vn: "với giáo viên", en: "with teachers" },
            { vn: "với bạn cùng lớp", en: "with classmates", acceptedAnswers: ["with classmates", "with their classmates", "with their peers"] },
            { vn: "với những người khác", en: "with others", acceptedAnswers: ["with others", "with other people"] },
            { vn: "thay vì học bài", en: "instead of studying", acceptedAnswers: ["instead of studying", "rather than studying"] },
            { vn: "thay vì phàn nàn", en: "instead of complaining", acceptedAnswers: ["instead of complaining", "rather than complaining"] }
        ]
    }
];

const SectionPracticePhrases = () => (
    <section className="mb-14 relative z-20">
        <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black text-white text-base sm:text-lg shrink-0 shadow-md">3</span>
                Thử Thách Gõ Cụm Từ
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-lg font-medium ml-0 sm:ml-[52px]">Luyện ghi nhớ 25 cụm giới từ thường dùng khi viết tiếng Anh.</p>
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-8 shadow-sm border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
                <p className="text-sm sm:text-base text-slate-500">Hãy nhập tiếng Anh tương ứng vào ô trống. Nếu đúng, ô sẽ tự động đổi màu xanh.</p>
            </div>

            <div className="space-y-8">
                {GT_PHRASE_GROUPS.map((group, gIdx) => (
                    <div key={gIdx}>
                        <h3 className="font-bold text-slate-800 text-lg mb-4 border-b border-slate-100 pb-2">{group.title}</h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
                            {group.items.map((item, iIdx) => (
                                <PhraseInput key={iIdx} item={item} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);