// Khai báo React
const { useState, useEffect, useRef, Fragment } = React;

// --- 1. HỆ THỐNG ICONS ---
const IconInfo = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>;
const IconCheck = ({ size = 16 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>;
const IconX = ({ size = 16 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>;
const IconRefresh = ({ size = 16 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" /><path d="M16 21h5v-5" /></svg>;
const IconGamepad = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="6" x2="10" y1="12" y2="12" /><line x1="8" x2="8" y1="10" y2="14" /><line x1="15" x2="15.01" y1="13" y2="13" /><line x1="18" x2="18.01" y1="11" y2="11" /><rect width="20" height="12" x="2" y="6" rx="2" /></svg>;
const Activity = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>;
const Zap = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>;
const Layers = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" /><path d="m2.6 10.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9" /><path d="m2.6 14.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9" /></svg>;
const ArrowRight = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>;
const MapPin = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
const Clock = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
const Settings = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2l-.05.1a2 2 0 0 1-2.81.8l-.12-.07a2 2 0 0 0-2.71.53l-.22.39a2 2 0 0 0 .53 2.71l.1.07a2 2 0 0 1 .8 2.81l-.07.12a2 2 0 0 0 .53 2.71l.22.39a2 2 0 0 0 2.71-.53l.07-.1a2 2 0 0 1 2.81-.8l.12.07a2 2 0 0 0 2.71-.53l.22-.39a2 2 0 0 0-.53-2.71l-.1-.07a2 2 0 0 1-.8-2.81l.07-.12a2 2 0 0 0-.53-2.71l-.22-.39a2 2 0 0 0-2.71.53Z" /><circle cx="12" cy="12" r="3" /></svg>;
const Users = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
const Repeat = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m17 2 4 4-4 4" /><path d="M3 11V9a4 4 0 0 1 4-4h14" /><path d="m7 22-4-4 4-4" /><path d="M21 13v2a4 4 0 0 1-4 4H3" /></svg>;
const HelpCircle = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" x2="12.01" y1="17" y2="17" /></svg>;
const CheckCircle2 = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" /></svg>;
const XCircle = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>;
const ChevronDown = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>;
const ChevronUp = ({ size = 20 }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>;
const AlertTriangle = ({ size = 20, className = "" }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>;
const ShieldAlert = ({ size = 20, className = "" }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M12 8v4" /><path d="M12 16h.01" /></svg>;

// --- 2. DỮ LIỆU MENU MỚI ---
const MENU_DATA = {
    tuDon: [
        { name: "Danh từ" },
        { name: "Cụm Danh Từ" },
        { name: "Đại từ" },
        { name: "Động từ" },
        { name: "Tính từ" },
        { name: "Trạng từ" },
        { name: "Giới từ" },
        { name: "Từ nối" }
    ],
    cau: [
        { name: "Câu đơn" },
        { name: "Câu ghép" },
        { name: "Câu phức" },
        { name: "Mệnh đề quan hệ" }
    ]
};

const ALL_MENU_ITEMS = [...MENU_DATA.tuDon, ...MENU_DATA.cau];

// --- 3. SIDEBAR TRÁI & HEADER MOBILE ---
const Header = ({ activePage, setActivePage }) => {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    // Hàm chuyển bài học
    const handleNavigate = (e, lessonName) => {
        if (e) e.preventDefault();
        setActivePage(lessonName);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsMobileOpen(false);
    };

    const renderNavButton = (item) => {
        const isActive = activePage === item.name;
        return (
            <button
                key={item.name}
                onClick={(e) => handleNavigate(e, item.name)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-[7px] text-left text-[13.5px] transition-colors ${
                    isActive
                        ? 'bg-[#eff6ff] text-[#2563eb] font-semibold'
                        : 'text-[#475569] font-normal hover:bg-[#f0eee8] hover:text-[#0f172a]'
                }`}
            >
                <span className="truncate">{item.name}</span>
                {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] shrink-0"></span>
                )}
            </button>
        );
    };

    const renderSidebarContent = () => (
        <div className="flex flex-col h-full select-none bg-[#fdfcfa]">
            {/* LOGO VÀ TÊN TRANG */}
            <div className="h-[60px] px-4 border-b border-[#e6e3da] flex items-center shrink-0">
                <div
                    className="flex items-center gap-2.5 cursor-pointer group min-w-0"
                    onClick={(e) => handleNavigate(e, "Danh từ")}
                >
                    <div className="w-[34px] h-[34px] bg-[#0f172a] text-white rounded-[9px] flex items-center justify-center shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                        </svg>
                    </div>
                    <div className="min-w-0">
                        <div className="font-extrabold text-[#0f172a] text-[13.5px] uppercase tracking-[0.015em] leading-tight truncate">
                            Lấy Lại Gốc
                        </div>
                        <div className="text-[11px] font-normal text-[#64748b] truncate">
                            Ngữ pháp nền tảng
                        </div>
                    </div>
                </div>
            </div>

            {/* DANH SÁCH BÀI HỌC */}
            <div className="flex-1 overflow-y-auto px-2.5 py-3.5 space-y-4">
                {/* Nhóm 1: Từ & Cụm từ */}
                <div>
                    <div className="px-2.5 pb-2 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748b]">
                            Từ &amp; Cụm từ
                        </span>
                        <span className="text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full bg-[#f0eee8] text-[#64748b]">
                            {MENU_DATA.tuDon.length}
                        </span>
                    </div>
                    <div className="space-y-0.5 pl-2 ml-1.5 border-l-2 border-[#e6e3da]">
                        {MENU_DATA.tuDon.map(renderNavButton)}
                    </div>
                </div>

                <div className="h-px bg-[#e6e3da] mx-2"></div>

                {/* Nhóm 2: Cấu trúc câu */}
                <div>
                    <div className="px-2.5 pb-2 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748b]">
                            Cấu trúc câu
                        </span>
                        <span className="text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full bg-[#f0eee8] text-[#64748b]">
                            {MENU_DATA.cau.length}
                        </span>
                    </div>
                    <div className="space-y-0.5 pl-2 ml-1.5 border-l-2 border-[#e6e3da]">
                        {MENU_DATA.cau.map(renderNavButton)}
                    </div>
                </div>
            </div>

            {/* FOOTER SIDEBAR */}
            <div className="px-4 py-3 border-t border-[#e6e3da] bg-[#f6f5f1]/60 text-[11px] text-[#64748b]">
                {ALL_MENU_ITEMS.length} bài học • Giao tiếp &amp; VSTEP
            </div>
        </div>
    );

    return (
        <Fragment>
            {/* THANH TOP BAR TRÊN MOBILE */}
            <header className="md:hidden sticky top-0 z-40 w-full bg-[#fdfcfa] border-b border-[#e6e3da]">
                <div className="px-3.5 h-[56px] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                        <button
                            onClick={() => setIsMobileOpen(true)}
                            className="p-2 -ml-1 text-[#0f172a] border border-[#d4d0c5] bg-[#fdfcfa] hover:bg-[#f0eee8] rounded-[7px] transition-colors shrink-0"
                            aria-label="Mở danh mục bài học"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="4" x2="20" y1="12" y2="12" />
                                <line x1="4" x2="20" y1="6" y2="6" />
                                <line x1="4" x2="20" y1="18" y2="18" />
                            </svg>
                        </button>
                        <span className="font-extrabold text-[#0f172a] text-[13.5px] uppercase tracking-[0.015em] truncate">Lấy Lại Gốc</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-[6px] bg-[#0f172a] text-white font-semibold text-[11.5px] shrink-0">
                        {activePage}
                    </span>
                </div>
                {/* Thanh cuộn ngang chuyển bài nhanh trên điện thoại */}
                <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar px-3 py-2 bg-[#f6f5f1] border-t border-[#e6e3da]">
                    {ALL_MENU_ITEMS.map((item) => {
                        const isActive = activePage === item.name;
                        return (
                            <button
                                key={item.name}
                                onClick={(e) => handleNavigate(e, item.name)}
                                className={`shrink-0 px-2.5 py-1 rounded-[6px] text-xs transition-colors ${
                                    isActive
                                        ? 'bg-[#2563eb] text-white font-semibold'
                                        : 'bg-[#fdfcfa] text-[#475569] border border-[#e6e3da] font-normal'
                                }`}
                            >
                                {item.name}
                            </button>
                        );
                    })}
                </div>
            </header>

            {/* DRAWER SIDEBAR TRÊN MOBILE */}
            {isMobileOpen && (
                <div className="md:hidden fixed inset-0 z-50 flex">
                    <div
                        className="fixed inset-0 bg-[#0f172a]/40"
                        onClick={() => setIsMobileOpen(false)}
                    ></div>
                    <aside className="relative w-[268px] max-w-[82vw] bg-[#fdfcfa] h-full border-r border-[#e6e3da] shadow-xl flex flex-col z-10 animate-pop">
                        <button
                            onClick={() => setIsMobileOpen(false)}
                            className="absolute top-3.5 right-3 p-1.5 text-[#64748b] hover:text-[#0f172a] hover:bg-[#f0eee8] rounded-[7px]"
                            aria-label="Đóng danh mục"
                        >
                            <IconX size={18} />
                        </button>
                        {renderSidebarContent()}
                    </aside>
                </div>
            )}

            {/* SIDEBAR CỐ ĐỊNH BÊN TRÁI TRÊN DESKTOP */}
            <aside className="hidden md:flex flex-col shrink-0 w-[256px] lg:w-[264px] bg-[#fdfcfa] border-r border-[#e6e3da] sticky top-0 h-screen z-30">
                {renderSidebarContent()}
            </aside>
        </Fragment>
    );
};

// --- 4. COMPONENTS DÙNG CHUNG KHÁC ---

// Dành cho các câu click hiện tiếng Việt
const ClickableSentence = ({ en, vn }) => {
    const [show, setShow] = useState(false);
    return (
        <div className="mb-1.5 last:mb-0 w-full">
            <div className="cursor-pointer group inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 w-full" onClick={() => setShow(!show)}>
                <span className="hover:bg-[#f0eee8] transition-colors rounded-[6px] px-2 py-1 leading-snug text-[#0f172a] font-normal whitespace-normal" dangerouslySetInnerHTML={{ __html: en }}></span>
                {show && (
                    <span className="text-[13px] text-[#475569] bg-[#fdfcfa] px-2.5 py-1 rounded-[6px] border border-[#e6e3da] border-l-[3px] border-l-[#2563eb] animate-pop whitespace-normal">
                        {vn}
                    </span>
                )}
            </div>
        </div>
    );
};

const ClickableSentenceInline = ({ en, vn }) => {
    const [show, setShow] = useState(false);
    return (
        <div className="w-full animate-pop">
            <div className="cursor-pointer group flex flex-row items-center flex-wrap gap-2 w-full" onClick={() => setShow(!show)}>
                <span className="hover:bg-[#f0eee8] transition-colors rounded-[6px] px-2 py-1 leading-relaxed text-[#0f172a] font-normal whitespace-normal" dangerouslySetInnerHTML={{ __html: en }}></span>
                {show && <span className="text-[13px] text-[#78350f] bg-[#fef3c7] px-2.5 py-1 rounded-[6px] border border-[#fcd34d] animate-pop whitespace-normal">{vn}</span>}
            </div>
        </div>
    );
};

const ClickableItem = ({ en, vn, textClass = "text-[#0f172a]" }) => {
    const [show, setShow] = useState(false);
    return (
        <li className="mb-1.5 last:mb-0 text-[#0f172a]">
            <span
                onClick={() => setShow(!show)}
                className={`cursor-pointer transition-colors rounded-[5px] px-1.5 py-0.5 leading-snug font-normal ${show ? 'bg-[#2563eb] text-white' : `hover:bg-[#eff6ff] ${textClass}`}`}
                dangerouslySetInnerHTML={{ __html: en }}
            ></span>
            {show && <span className="ml-2 text-[#64748b] text-sm animate-pop">({vn})</span>}
        </li>
    );
};

// Component xử lý hiệu ứng thu gọn/mở rộng cho từng ví dụ
const StructureExample = ({ ex }) => {
    const [showDetails, setShowDetails] = useState(false);
    return (
        <div className="py-2 border-b border-[#e6e3da] last:border-b-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div
                    className="flex items-start sm:items-center gap-2.5 flex-1 cursor-pointer group"
                    onClick={() => setShowDetails(!showDetails)}
                    title="Bấm để xem/ẩn chi tiết"
                >
                    {ex.isCorrect ? (
                        <div className="w-5 h-5 mt-0.5 sm:mt-0 rounded-[5px] bg-[#dcfce7] border border-[#86efac] text-[#15803d] flex items-center justify-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                    ) : (
                        <div className="w-5 h-5 mt-0.5 sm:mt-0 rounded-[5px] bg-[#fee2e2] border border-[#fca5a5] text-[#b91c1c] flex items-center justify-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        </div>
                    )}
                    <div className="text-sm sm:text-[15px] text-[#0f172a] leading-relaxed" dangerouslySetInnerHTML={{ __html: ex.html }}></div>
                </div>

                <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="self-start sm:self-auto ml-7 sm:ml-0 px-2.5 py-1 rounded-[6px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] text-[11.5px] font-medium hover:bg-[#f0eee8] whitespace-nowrap transition-colors"
                >
                    {showDetails ? "Ẩn giải thích" : "Xem chi tiết"}
                </button>
            </div>

            {showDetails && (
                <div className="mt-2 ml-0 sm:ml-7 pt-2 border-t border-[#e6e3da] animate-pop">
                    <div className="text-xs sm:text-sm text-[#475569] mb-1.5">{ex.vn}</div>
                    {!ex.isCorrect && (
                        <div className="text-xs sm:text-sm text-[#7f1d1d] bg-[#fee2e2]/70 px-3 py-2 rounded-[7px] border border-[#fca5a5] mt-1.5">
                            <strong>Giải thích:</strong> {ex.exp}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

// --- GIAO DIỆN CẤU TRÚC (STRUCTURE ROW) ---
const StructureRow = ({ struct, activeToken, setActiveToken }) => {
    const selectedTokenObj = struct.tokens.find(t => t.id === activeToken);
    return (
    <div className="bg-[#fdfcfa] p-4 sm:p-5 rounded-[10px] border border-[#e6e3da] shadow-[0_1px_2px_rgba(15,23,42,0.05)] mb-4 relative z-10">
        <div className="bg-[#f0eee8]/70 rounded-[8px] py-3 px-2.5 sm:px-3 border border-[#e6e3da] mb-4">
            <div className="flex flex-wrap justify-center items-center gap-1.5 sm:gap-2.5">
            {struct.tokens.map((token, i) => (
                <Fragment key={token.id}>
                    <div className={`relative flex flex-col items-center ${activeToken === token.id ? 'z-30' : 'z-10'}`}>

                        <button
                            onClick={() => setActiveToken(activeToken === token.id ? null : token.id)}
                            className={`flex flex-col items-center justify-center min-w-[58px] sm:min-w-[74px] py-1.5 px-2.5 rounded-[7px] border transition-colors ${activeToken === token.id
                                    ? 'border-[#2563eb] bg-[#eff6ff] text-[#2563eb]'
                                    : token.isHighlight
                                        ? 'bg-[#eff6ff] border-[#bfdbfe] text-[#2563eb] hover:border-[#2563eb]'
                                        : 'bg-[#fdfcfa] border-[#d4d0c5] text-[#0f172a] hover:bg-[#f0eee8]'
                                }`}
                        >
                            <span className="font-bold text-sm sm:text-base">{token.code}</span>
                            <span className="text-[10px] sm:text-[11px] mt-0.5 whitespace-nowrap text-[#475569]">{token.label}</span>
                        </button>

                        {/* Popup trên màn hình sm trở lên */}
                        {activeToken === token.id && (
                            <div className="hidden sm:block absolute top-full left-1/2 -translate-x-1/2 mt-2.5 w-64 z-[100] pointer-events-none">
                                <div className="bg-[#0f172a] text-white p-3.5 rounded-[9px] shadow-xl animate-pop text-center flex flex-col items-center relative pointer-events-auto">
                                    <div className="absolute -top-[7px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-r-[7px] border-b-[7px] border-l-transparent border-r-transparent border-b-[#0f172a]"></div>
                                    <div className="font-semibold text-blue-300 text-xs mb-1">{token.type}</div>
                                    <p className="text-xs sm:text-[13px] leading-snug text-slate-200">{token.desc}</p>
                                </div>
                            </div>
                        )}
                    </div>
                    {i < struct.tokens.length - 1 && <span className="text-[#94a3b8] font-semibold text-base">+</span>}
                </Fragment>
            ))}
            </div>
            {/* Hộp giải thích trên màn hình điện thoại (không bị tràn viền) */}
            {selectedTokenObj && (
                <div className="sm:hidden mt-3 bg-[#0f172a] text-white p-3 rounded-[8px] animate-pop text-center">
                    <div className="font-semibold text-blue-300 text-xs mb-1">{selectedTokenObj.label} ({selectedTokenObj.code}) — {selectedTokenObj.type}</div>
                    <p className="text-xs leading-relaxed text-slate-200">{selectedTokenObj.desc}</p>
                </div>
            )}
        </div>
        <div>
            <div className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider mb-2">Ví dụ phân tích</div>
            <div>
                {struct.examples.map(ex => (
                    <StructureExample key={ex.id} ex={ex} />
                ))}
            </div>
        </div>
    </div>
    );
};

// --- Ô NHẬP LIỆU INLINE (Bấm chữ hiện ô) ---
const InlinePronounInput = ({ expected, vietnamese }) => {
    const [val, setVal] = useState("");
    const [isOk, setIsOk] = useState(false);
    const [isError, setIsError] = useState(false);
    const [isEditing, setIsEditing] = useState(false); // Trạng thái kiểm tra đang gõ hay hiện chữ
    const inputRef = useRef(null);

    // Tự động focus vào ô nhập liệu khi vừa bấm vào chữ
    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            if (val.toLowerCase().trim() === expected.toLowerCase()) {
                setIsOk(true);
                setIsError(false);
            } else if (val.trim() !== "") {
                setIsError(true);
                setTimeout(() => setIsError(false), 500); // Rung báo lỗi
            }
        }
    };

    // Nếu chưa bấm (chưa edit) và cũng chưa làm đúng -> Hiện chữ tiếng Việt
    if (!isEditing && !isOk) {
        return (
            <span
                onClick={() => setIsEditing(true)}
                className="mx-1 font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded cursor-pointer hover:bg-blue-100 transition-colors inline-block shadow-sm border border-blue-200/50"
                title="Bấm để điền từ tiếng Anh"
            >
                {vietnamese}
            </span>
        );
    }

    // Khi đã bấm vào -> Hiện ô nhập liệu
    return (
        <span className="inline-flex items-center mx-1 relative align-middle">
            <input
                ref={inputRef}
                type="text"
                value={isOk ? expected : val}
                onChange={(e) => {
                    setVal(e.target.value);
                    setIsError(false);
                    if (e.target.value.toLowerCase().trim() === expected.toLowerCase()) setIsOk(true);
                }}
                onBlur={() => {
                    // Nếu click ra ngoài mà chưa gõ chữ nào thì tự trả lại chữ tiếng Việt
                    if (val.trim() === "" && !isOk) setIsEditing(false);
                }}
                onKeyDown={handleKeyDown}
                className={`w-16 sm:w-20 border-b-2 outline-none text-center transition-all ${isOk ? 'border-emerald-500 text-emerald-600 font-bold bg-emerald-50'
                        : isError ? 'border-red-500 bg-red-50 text-red-600 font-bold animate-shake'
                            : 'border-blue-500 focus:border-blue-600 bg-blue-50 text-slate-800 font-medium'
                    }`}
                placeholder=""
                disabled={isOk}
            />
        </span>
    );
};
// --- THÊM MỚI: COMPONENT SO SÁNH ĐÚNG/SAI ---
const WrongRightPair = ({ wrong, right, note }) => {
    return (
        <div className="bg-[#fdfcfa] rounded-[10px] border border-[#e6e3da] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden mb-3">
            <div className="p-3 sm:p-3.5 bg-[#fee2e2]/60 border-b border-[#fca5a5]/70 flex items-start gap-2.5">
                <div className="mt-0.5 text-[#b91c1c] shrink-0"><XCircle size={18} /></div>
                <div className="text-[#7f1d1d] line-through decoration-[#b91c1c]/50 text-sm sm:text-[15px]">{wrong}</div>
            </div>
            <div className="p-3 sm:p-3.5 bg-[#dcfce7]/50 flex items-start gap-2.5 border-l-[3px] border-l-[#15803d]">
                <div className="mt-0.5 text-[#15803d] shrink-0"><CheckCircle2 size={18} /></div>
                <div>
                    <div className="text-[#0f172a] font-medium text-sm sm:text-[15px]" dangerouslySetInnerHTML={{ __html: right }}></div>
                    {note && <div className="text-xs text-[#14532d] mt-1 bg-[#dcfce7] border border-[#86efac] inline-block px-2 py-0.5 rounded-[5px]">{note}</div>}
                </div>
            </div>
        </div>
    );
};
