// BỘ ĐỊNH TUYẾN - Nối tên trên Menu với tên File Component
const LESSON_REGISTRY = {
    "Đại từ": LessonDaiTu,
    "Danh từ": LessonDanhTu,
    "Cụm Danh Từ": LessonCumDanhTu,
    "Động từ": VerbModule,
    "Giới từ": LessonGioiTu,
    "Từ nối": LessonTuNoi,
    "Tính từ": LessonTinhTu,
    "Trạng từ": LessonTrangTu,
    "Câu đơn": LessonCauDon,
    "Câu ghép": LessonCauGhep,
    "Câu phức": LessonVietCau,
    "Mệnh đề quan hệ": LessonMenhDeQuanHe
};

const ComingSoon = ({ lesson }) => {
    return (
        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] flex flex-col items-center justify-center py-16 px-4 text-center shadow-[0_1px_2px_rgba(15,23,42,0.05)] animate-pop">
            <div className="w-14 h-14 bg-[#f0eee8] text-[#64748b] rounded-[10px] flex items-center justify-center mb-4 border border-[#e6e3da]">
                <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v4" /><path d="M12 18v4" /><path d="M4.93 4.93l2.83 2.83" /><path d="M16.24 16.24l2.83 2.83" /><path d="M2 12h4" /><path d="M18 12h4" /><path d="M4.93 19.07l2.83-2.83" /><path d="M16.24 7.76l2.83-2.83" />
                </svg>
            </div>
            <h2 className="text-xl font-bold text-[#0f172a] mb-2">
                Bài học <span className="text-[#2563eb]">"{lesson}"</span> đang được cập nhật
            </h2>
            <p className="text-sm text-[#475569] max-w-md">
                Nội dung đang được biên soạn. Vui lòng chọn bài học khác trong danh mục.
            </p>
        </div>
    );
};

const LESSON_SECTIONS = {
    "Danh từ": [
        { id: "dt-position", label: "Vị trí" },
        { id: "dt-definition", label: "Định nghĩa" },
        { id: "dt-suffix", label: "Hậu tố" },
        { id: "dt-countable", label: "Đếm được" },
        { id: "dt-practice", label: "Bài tập" }
    ],
    "Động từ": [
        { id: "verb-regular", label: "Động từ hành động" },
        { id: "verb-tobe", label: "Động từ tobe" },
        { id: "verb-modals", label: "Động từ khiếm khuyết" },
        { id: "verb-passive", label: "Câu bị động" }
    ],
    "Từ nối": [
        { id: "tu-noi-coordinating", label: "Kết hợp" },
        { id: "tu-noi-subordinating", label: "Phụ thuộc" },
        { id: "tu-noi-correlative", label: "Tương quan" },
        { id: "tu-noi-linkers", label: "Chuyển ý" },
        { id: "tu-noi-practice", label: "Bài tập" }
    ],
    "Mệnh đề quan hệ": [
        { id: "mdqh-rules", label: "Cách dùng" },
        { id: "mdqh-patterns", label: "6 cấu trúc" },
        { id: "mdqh-phrases", label: "Ghép cụm" },
        { id: "mdqh-sentences", label: "Viết câu" }
    ]
};

const App = () => {
    const [activeLesson, setActiveLesson] = useState("Danh từ");
    const [activeSectionId, setActiveSectionId] = useState("");
    const ActiveComponent = LESSON_REGISTRY[activeLesson];

    const currentIdx = ALL_MENU_ITEMS.findIndex((item) => item.name === activeLesson);
    const groupLabel = MENU_DATA.tuDon.some((item) => item.name === activeLesson) ? "Từ & Cụm từ" : "Cấu trúc câu";
    const sectionItems = LESSON_SECTIONS[activeLesson] || [];

    useEffect(() => {
        if (sectionItems.length === 0) {
            setActiveSectionId("");
            return;
        }
        const updateActive = () => {
            let current = sectionItems[0].id;
            for (const sec of sectionItems) {
                const el = document.getElementById(sec.id);
                if (el && el.getBoundingClientRect().top <= 140) {
                    current = sec.id;
                }
            }
            setActiveSectionId(current);
        };
        updateActive();
        window.addEventListener("scroll", updateActive, { passive: true });
        return () => window.removeEventListener("scroll", updateActive);
    }, [activeLesson]);

    const jumpToSection = (id) => {
        const el = document.getElementById(id);
        if (!el) return;
        setActiveSectionId(id);
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-[#f6f5f1] text-[#0f172a]">
            {/* Sidebar bên trái (và thanh điều hướng trên mobile) */}
            <Header activePage={activeLesson} setActivePage={setActiveLesson} />

            {/* Khu vực nội dung chính kiểu Class Manager */}
            <div className="flex-1 min-w-0 flex flex-col">
                <div className="hidden md:flex sticky top-0 z-20 h-[60px] bg-[#fdfcfa] border-b border-[#e6e3da] px-6 lg:px-8 items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 min-w-0 shrink-0">
                        <span className="px-2.5 py-1 rounded-[6px] bg-[#f0eee8] border border-[#e6e3da] text-[#475569] text-[11px] font-bold uppercase tracking-wide shrink-0">
                            {groupLabel}
                        </span>
                        <span className="font-bold text-[15px] text-[#0f172a] truncate">{activeLesson}</span>
                        {currentIdx >= 0 && (
                            <span className="text-xs text-[#64748b] shrink-0">
                                {currentIdx + 1}/{ALL_MENU_ITEMS.length}
                            </span>
                        )}
                    </div>
                    {sectionItems.length > 0 && (
                        <nav aria-label="Điều hướng nhanh các mục" className="flex items-center gap-1 overflow-x-auto hide-scrollbar min-w-0 p-1 rounded-[8px] bg-[#f6f5f1] border border-[#e6e3da]">
                            {sectionItems.map((sec) => {
                                const isActive = activeSectionId === sec.id;
                                return (
                                    <button
                                        key={sec.id}
                                        type="button"
                                        onClick={() => jumpToSection(sec.id)}
                                        className={`shrink-0 px-2.5 py-1 rounded-[6px] text-xs font-medium whitespace-nowrap transition-colors ${
                                            isActive
                                                ? "bg-[#0f172a] text-white font-semibold"
                                                : "text-[#475569] hover:bg-[#f0eee8] hover:text-[#0f172a]"
                                        }`}
                                    >
                                        {sec.label}
                                    </button>
                                );
                            })}
                        </nav>
                    )}
                </div>

                <main id="app-main" className="flex-1 min-w-0 w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-6 pb-16 overflow-x-clip">
                    <div className="app-shell">
                        {ActiveComponent ? <ActiveComponent /> : <ComingSoon lesson={activeLesson} />}
                    </div>
                </main>
            </div>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
