// ==========================================
// BÀI HỌC: ĐỘNG TỪ (VERBS)
// Thiết kế gọn phẳng theo phong cách Class Manager
// ==========================================

const VERB_TOKEN_DOCS = {
    "S": "Chủ ngữ (Subject): người hoặc vật thực hiện hành động (I, you, we, they, he, she, it, my team...).",
    "Vo": "Động từ nguyên mẫu không chia (go, check, send, work...).",
    "Vo / Vs,es": "Giữ nguyên (Vo) với I/you/we/they/số nhiều; thêm -s/-es với he/she/it/số ít.",
    "don't / doesn't": "Trợ động từ phủ định hiện tại (don't cho I/you/we/they; doesn't cho he/she/it).",
    "V2/ed": "Động từ quá khứ (thêm -ed hoặc cột 2 bất quy tắc: went, met, sent...).",
    "didn't": "Trợ động từ phủ định quá khứ, dùng chung cho mọi chủ ngữ (theo sau luôn là Vo).",
    "will": "Trợ động từ tương lai (sẽ), dùng cho mọi chủ ngữ.",
    "won't": "Phủ định của will (will not — sẽ không).",
    "will be": "Dạng tương lai của tobe (sẽ thì / sẽ là / sẽ ở).",
    "won't be": "Phủ định tương lai của tobe (sẽ không).",
    "am / is / are": "Tobe ở hiện tại: I am · he/she/it is · you/we/they are.",
    "am not / isn't / aren't": "Phủ định của tobe ở hiện tại.",
    "was / were": "Tobe ở quá khứ: I/he/she/it was · you/we/they were.",
    "wasn't / weren't": "Phủ định của tobe ở quá khứ.",
    "V-ing": "Động từ thêm đuôi -ing (working, waiting, looking...).",
    "have / has": "Trợ động từ hoàn thành (have cho I/you/we/they; has cho he/she/it).",
    "haven't / hasn't": "Phủ định của have / has (chưa).",
    "V3/ed": "Phân từ 2 (thêm -ed hoặc cột 3 bất quy tắc: been, done, sent, built...).",
    "tobe": "Động từ tobe (am/is/are, was/were, will be... chia theo chủ ngữ và thì).",
    "tobe (chia theo thì)": "Thay đổi tobe theo thì (is/are, was/were, will be, can be, should be...), còn V3/ed giữ nguyên.",
    "Modal Verb": "Động từ khiếm khuyết (can, should, must, have to, will, may, might...).",
    "Adj": "Tính từ: miêu tả cảm xúc, tính chất, tình trạng (busy, tired, helpful, expensive...).",
    "Cụm danh từ": "Danh từ hoặc cụm danh từ: nghề nghiệp, vai trò, mối quan hệ, tên sự vật.",
    "...": "Phần còn lại của câu (tính từ, danh từ, nơi chốn, thời gian...)."
};

const VerbFormat = ({ text }) => {
    const subClass = "text-[#b45309] font-bold text-[0.72em] align-sub ml-[1px]";
    switch (text) {
        case "Vo": return <Fragment>V<sub className={subClass}>0</sub></Fragment>;
        case "Vo / Vs,es": return <Fragment>V<sub className={subClass}>0</sub> / V<sub className={subClass}>s,es</sub></Fragment>;
        case "V2/ed": return <Fragment>V<sub className={subClass}>2/ed</sub></Fragment>;
        case "V3/ed": return <Fragment>V<sub className={subClass}>3/ed</sub></Fragment>;
        case "V-ing": return <Fragment>V<sub className={subClass}>ing</sub></Fragment>;
        default: return text;
    }
};

const VerbHeading = ({ step, title, subtitle, action }) => (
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

const VerbFormulaStrip = ({ parts, interactive = true, accent = "blue", centered = false }) => {
    const [activePart, setActivePart] = useState(null);

    const accentStyles = {
        blue: {
            highlight: "bg-[#f0eee8] border-[#d4d0c5] text-[#0f172a]",
            active: "bg-[#0f172a] border-[#0f172a] text-white",
            note: "bg-[#f0eee8] border-[#d4d0c5] text-[#0f172a]"
        },
        emerald: {
            highlight: "bg-[#fef3c7]/80 border-[#fcd34d] text-[#92400e]",
            active: "bg-[#92400e] border-[#92400e] text-white",
            note: "bg-[#fef3c7]/70 border-[#fcd34d] text-[#78350f]"
        },
        amber: {
            highlight: "bg-[#fef3c7]/80 border-[#fcd34d] text-[#92400e]",
            active: "bg-[#b45309] border-[#b45309] text-white",
            note: "bg-[#fef3c7]/80 border-[#fcd34d] text-[#78350f]"
        },
        slate: {
            highlight: "bg-[#f0eee8] border-[#d4d0c5] text-[#0f172a]",
            active: "bg-[#0f172a] border-[#0f172a] text-white",
            note: "bg-[#f0eee8] border-[#d4d0c5] text-[#0f172a]"
        }
    }[accent] || {};

    const isVerbToken = (p) => p !== "S" && p !== "..." && p !== "+";

    return (
        <div className="w-full">
            <div className={`flex flex-wrap items-center gap-1.5 sm:gap-2 ${centered ? "justify-center" : ""}`}>
                {parts.map((part, idx) => {
                    if (part === "+") {
                        return <span key={idx} className="text-[#94a3b8] font-bold text-sm px-0.5">+</span>;
                    }
                    const selected = activePart === part;
                    const cls = selected
                        ? accentStyles.active
                        : isVerbToken(part)
                        ? accentStyles.highlight
                        : "bg-[#fdfcfa] border-[#d4d0c5] text-[#0f172a]";

                    if (!interactive || !VERB_TOKEN_DOCS[part]) {
                        return (
                            <span
                                key={idx}
                                className={`inline-flex items-center px-2.5 py-1.5 rounded-[7px] border text-xs sm:text-sm font-bold whitespace-nowrap ${cls}`}
                            >
                                <VerbFormat text={part} />
                            </span>
                        );
                    }

                    return (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setActivePart(selected ? null : part)}
                            title="Bấm để xem giải thích"
                            className={`inline-flex items-center px-2.5 py-1.5 rounded-[7px] border text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${cls} ${selected ? "[&_sub]:text-white/85" : "hover:border-[#0f172a]/40"}`}
                        >
                            <VerbFormat text={part} />
                        </button>
                    );
                })}
            </div>
            {interactive && activePart && VERB_TOKEN_DOCS[activePart] && (
                <div className={`mt-2.5 rounded-[7px] border px-3 py-2 text-xs leading-relaxed animate-pop ${accentStyles.note}`}>
                    <strong>{activePart}:</strong> {VERB_TOKEN_DOCS[activePart]}
                </div>
            )}
        </div>
    );
};

const VerbTimeline = ({ type, accent = "blue" }) => {
    const colorMap = { blue: "#0f172a", emerald: "#b45309" };
    const c = colorMap[accent] || "#2563eb";
    const markerId = `vt-arrow-${type}-${accent}`;

    return (
        <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/80 p-3.5 h-full flex flex-col justify-center">
            <div className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">
                Trục thời gian
            </div>
            <svg viewBox="0 0 380 96" className="w-full h-auto max-w-[380px] mx-auto" role="img" aria-label="Minh họa trục thời gian">
                <defs>
                    <marker id={`axis-${markerId}`} markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill="#cbd5e1" />
                    </marker>
                    <marker id={markerId} markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                        <polygon points="0 0, 8 3, 0 6" fill={c} />
                    </marker>
                </defs>

                <line x1="22" y1="62" x2="358" y2="62" stroke="#cbd5e1" strokeWidth="2" markerEnd={`url(#axis-${markerId})`} />

                <line x1="90" y1="56" x2="90" y2="68" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="90" y="84" textAnchor="middle" className="text-[11px] fill-[#64748b]">Quá khứ</text>

                <line x1="190" y1="53" x2="190" y2="71" stroke="#0f172a" strokeWidth="2" />
                <text x="190" y="85" textAnchor="middle" className="text-[11px] fill-[#0f172a] font-bold">Hiện tại</text>

                <line x1="290" y1="56" x2="290" y2="68" stroke="#94a3b8" strokeWidth="1.5" />
                <text x="290" y="84" textAnchor="middle" className="text-[11px] fill-[#64748b]">Tương lai</text>

                {type === "present" && (
                    <g fill={c} stroke={c}>
                        <path d="M 90 48 Q 190 22 290 48" fill="none" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.65" />
                        <circle cx="110" cy="62" r="4" />
                        <circle cx="150" cy="62" r="4" />
                        <circle cx="190" cy="62" r="5" />
                        <circle cx="230" cy="62" r="4" />
                        <circle cx="270" cy="62" r="4" />
                        <text x="190" y="20" textAnchor="middle" className="text-[11px] font-bold" stroke="none">Lặp lại / sự thật hiện tại</text>
                    </g>
                )}

                {type === "past" && (
                    <g fill={c} stroke={c}>
                        <circle cx="90" cy="62" r="5.5" />
                        <line x1="90" y1="30" x2="90" y2="51" strokeWidth="2" markerEnd={`url(#${markerId})`} />
                        <text x="90" y="22" textAnchor="middle" className="text-[11px] font-bold" stroke="none">Đã kết thúc</text>
                    </g>
                )}

                {type === "future" && (
                    <g fill={c} stroke={c}>
                        <circle cx="290" cy="62" r="5.5" />
                        <line x1="290" y1="30" x2="290" y2="51" strokeWidth="2" markerEnd={`url(#${markerId})`} />
                        <text x="290" y="22" textAnchor="middle" className="text-[11px] font-bold" stroke="none">Sẽ xảy ra</text>
                    </g>
                )}

                {type === "present-cont" && (
                    <g fill={c} stroke={c}>
                        <circle cx="190" cy="62" r="14" opacity="0.14" stroke="none" />
                        <circle cx="190" cy="62" r="8" opacity="0.3" stroke="none" />
                        <circle cx="190" cy="62" r="4.5" stroke="none" />
                        <path d="M 148 62 Q 169 40 190 62 T 232 62" fill="none" strokeWidth="2" />
                        <text x="190" y="22" textAnchor="middle" className="text-[11px] font-bold" stroke="none">Đang diễn ra lúc nói / dạo này</text>
                    </g>
                )}

                {type === "present-perf" && (
                    <g fill={c} stroke={c}>
                        <circle cx="90" cy="62" r="4.5" stroke="none" />
                        <path d="M 94 59 Q 140 24 185 57" fill="none" strokeWidth="2" markerEnd={`url(#${markerId})`} />
                        <rect x="188" y="54" width="4" height="16" rx="1" stroke="none" />
                        <text x="142" y="20" textAnchor="middle" className="text-[11px] font-bold" stroke="none">Từ quá khứ kéo tới hiện tại</text>
                    </g>
                )}
            </svg>
        </div>
    );
};

const VerbContextExample = ({ item }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="py-2.5 border-b border-[#e6e3da] last:border-b-0 first:pt-0 last:pb-0">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                title="Bấm để xem hoặc ẩn nghĩa tiếng Việt"
                className="w-full text-left rounded-[7px] px-2 py-1.5 hover:bg-[#f0eee8]/70 transition-colors"
            >
                {item.context && (
                    <span className="inline-block text-[11px] font-semibold text-[#64748b] bg-[#f0eee8] border border-[#e6e3da] px-2 py-0.5 rounded-[5px] mb-1">
                        {item.context}
                    </span>
                )}
                <div
                    className="text-sm text-[#0f172a] leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: item.en }}
                />
                {open && (
                    <div className="mt-1.5 text-xs sm:text-[13px] text-[#475569] border-l-2 border-[#b45309] pl-2.5 animate-pop">
                        {item.vn}
                    </div>
                )}
            </button>
        </div>
    );
};

const VerbTenseCard = ({ tense, isOpen, onToggle, accent = "blue" }) => {
    const [mode, setMode] = useState("pos");

    const activeForm = mode === "pos" ? tense.pos : tense.neg;
    const accentBadge = accent === "emerald"
        ? "bg-[#fef3c7] text-[#92400e] border-[#fcd34d]"
        : "bg-[#f0eee8] text-[#475569] border-[#d4d0c5]";
    const toggleActive = accent === "emerald"
        ? "bg-[#92400e] text-white border-[#92400e]"
        : "bg-[#0f172a] text-white border-[#0f172a]";

    return (
        <div className={`rounded-[10px] border bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden transition-colors ${isOpen ? "border-[#d4d0c5]" : "border-[#e6e3da] hover:border-[#d4d0c5]"}`}>
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors ${isOpen ? "bg-[#f6f5f1]/80 border-b border-[#e6e3da]" : "hover:bg-[#f6f5f1]/60"}`}
            >
                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
                    <h3 className="text-[15.5px] sm:text-base font-bold text-[#0f172a]">{tense.title}</h3>
                    {tense.enName && (
                        <span className={`px-2 py-0.5 rounded-[5px] border text-[11px] font-semibold ${accentBadge}`}>
                            {tense.enName}
                        </span>
                    )}
                    {!isOpen && (
                        <span className="hidden sm:inline text-xs text-[#64748b] font-mono">
                            {tense.summary}
                        </span>
                    )}
                </div>
                <span className="shrink-0 text-[#64748b]">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
            </button>

            {isOpen && (
                <div className="p-4 sm:p-5 space-y-4 animate-pop">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
                        <div className="lg:col-span-7 rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 flex flex-col justify-between gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider">
                                    Công thức
                                </span>
                                <div className="inline-flex bg-[#f0eee8] p-0.5 rounded-[7px] border border-[#e6e3da]">
                                    <button
                                        type="button"
                                        onClick={() => setMode("pos")}
                                        className={`px-2.5 py-1 rounded-[5px] text-xs font-semibold border transition-colors ${mode === "pos" ? toggleActive : "border-transparent text-[#475569] hover:text-[#0f172a]"}`}
                                    >
                                        + Khẳng định
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setMode("neg")}
                                        className={`px-2.5 py-1 rounded-[5px] text-xs font-semibold border transition-colors ${mode === "neg" ? "bg-[#0f172a] text-white border-[#0f172a]" : "border-transparent text-[#475569] hover:text-[#0f172a]"}`}
                                    >
                                        − Phủ định
                                    </button>
                                </div>
                            </div>
                            <VerbFormulaStrip parts={activeForm} accent={accent} />
                            {tense.note && (
                                <p className="text-xs text-[#475569] leading-relaxed border-t border-[#e6e3da] pt-2.5">
                                    <strong className="text-[#0f172a]">Ghi chú nhanh:</strong> {tense.note}
                                </p>
                            )}
                        </div>
                        <div className="lg:col-span-5">
                            <VerbTimeline type={tense.type} accent={accent} />
                        </div>
                    </div>

                    <div>
                        <div className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider mb-2.5">
                            Cách dùng &amp; câu giao tiếp theo ngữ cảnh
                        </div>

                        <div className={`grid grid-cols-1 ${tense.usages.length > 1 ? "md:grid-cols-2" : ""} ${tense.usages.length === 3 ? "xl:grid-cols-3" : ""} gap-3`}>
                            {tense.usages.map((u, idx) => {
                                const list = mode === "pos" ? u.pos : u.neg;
                                return (
                                    <div key={idx} className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/45 p-3.5 flex flex-col">
                                        <div className="text-[13px] font-bold text-[#0f172a] pb-2 mb-2.5 border-b border-[#e6e3da] leading-snug">
                                            {u.desc}
                                        </div>
                                        <div className="flex-1">
                                            {list.map((ex, j) => (
                                                <VerbContextExample key={j} item={ex} />
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const VerbParagraphCard = ({ para, hideHeader = false }) => {
    const [text, setText] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = () => {
        if (!text.trim()) return;
        setSubmitted(true);
    };

    return (
        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] space-y-3.5">
            {!hideHeader && (
                <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center justify-center h-6 px-2 rounded-[5px] bg-[#0f172a] text-white text-[11px] font-bold">
                        {para.code}
                    </span>
                    <h3 className="font-bold text-[#0f172a] text-[15.5px]">{para.title}</h3>
                    <span className="text-xs text-[#64748b]">· {para.count} câu</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-stretch">
                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1] p-4 flex flex-col justify-between gap-3">
                    <p className="text-sm leading-7 text-[#0f172a]">{para.vn}</p>
                    <p className="text-xs text-[#64748b] pt-2.5 border-t border-[#e6e3da] leading-relaxed">
                        <span className="font-semibold text-[#475569]">Từ vựng:</span> {para.vocab}
                    </p>
                </div>

                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    disabled={submitted}
                    rows={para.count === 4 ? 5 : 7}
                    placeholder="Viết cả đoạn bằng tiếng Anh tại đây..."
                    aria-label={`${para.code}: ${para.title}`}
                    className="w-full h-full min-h-[140px] resize-y rounded-[8px] border border-[#d4d0c5] bg-white p-3.5 text-sm leading-7 text-[#0f172a] outline-none focus:border-[#0f172a] disabled:bg-[#f6f5f1] disabled:text-[#475569] transition-colors"
                />
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {!submitted ? (
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={!text.trim()}
                        className="px-4 py-1.5 rounded-[7px] bg-[#0f172a] text-white text-xs sm:text-sm font-medium hover:bg-[#1e293b] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        Nộp bài
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={() => { setText(""); setSubmitted(false); }}
                        className="px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] text-xs sm:text-sm font-medium hover:bg-[#f0eee8] transition-colors"
                    >
                        Làm lại
                    </button>
                )}
            </div>

            {submitted && (
                <div className="rounded-[8px] border border-[#d4d0c5] bg-[#f6f5f1] p-4 animate-pop">
                    <div className="text-[11px] font-bold text-[#475569] uppercase tracking-wider mb-1.5">
                        Bài viết mẫu
                    </div>
                    <p
                        className="text-sm leading-7 text-[#0f172a]"
                        dangerouslySetInnerHTML={{ __html: para.enHtml }}
                    />
                </div>
            )}
        </div>
    );
};

const VerbMiniQuiz = ({ code, title, desc, questions }) => {
    const [ans, setAns] = useState({});
    const [showRes, setShowRes] = useState(false);

    const answeredCount = Object.keys(ans).length;
    const score = showRes ? questions.filter((q, i) => ans[i] === q.correct).length : 0;

    return (
        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
            <div className="flex flex-wrap items-start justify-between gap-2 mb-4 pb-3 border-b border-[#e6e3da]">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-6 px-2 rounded-[5px] bg-[#0f172a] text-white text-[11px] font-bold">
                            {code}
                        </span>
                        <h3 className="font-bold text-[#0f172a] text-[15.5px]">{title}</h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#64748b] mt-1">{desc}</p>
                </div>
                {showRes ? (
                    <span className={`px-2.5 py-1 rounded-[6px] border text-xs font-bold ${
                        score === questions.length
                            ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]"
                            : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]"
                    }`}>
                        Điểm: {score}/{questions.length}
                    </span>
                ) : (
                    <span className="px-2.5 py-1 rounded-[6px] border border-[#e6e3da] bg-[#f6f5f1] text-[11px] font-semibold text-[#64748b]">
                        Đã chọn {answeredCount}/{questions.length}
                    </span>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {questions.map((q, i) => {
                    const isRight = showRes && ans[i] === q.correct;
                    const isWrong = showRes && ans[i] !== q.correct;
                    return (
                        <article
                            key={i}
                            className={`rounded-[8px] border p-3.5 flex flex-col justify-between transition-colors ${
                                isRight
                                    ? "border-[#86efac] bg-[#dcfce7]/25"
                                    : isWrong
                                    ? "border-[#fca5a5] bg-[#fee2e2]/20"
                                    : "border-[#e6e3da] bg-[#f6f5f1]/50"
                            }`}
                        >
                            <div className="space-y-2.5">
                                <div className="flex items-start gap-2">
                                    <span className={`shrink-0 mt-0.5 inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ${
                                        isRight ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]"
                                    }`}>
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        {q.context && (
                                            <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                                <span className="text-[11px] font-semibold text-[#64748b] bg-[#fdfcfa] border border-[#e6e3da] px-2 py-0.5 rounded-[5px]">
                                                    {q.context}
                                                </span>
                                                {q.level && (
                                                    <span className="text-[10.5px] font-semibold text-[#b45309] bg-[#fef3c7] border border-[#fcd34d] px-1.5 py-0.5 rounded-[5px]">
                                                        {q.level}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                        <p
                                            className="text-sm font-medium text-[#0f172a] leading-relaxed"
                                            dangerouslySetInnerHTML={{ __html: q.text }}
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-1.5 pl-7">
                                    {q.options.map((opt) => {
                                        const selected = ans[i] === opt;
                                        const optCorrect = opt === q.correct;
                                        let cls = "px-3 py-1.5 rounded-[7px] text-xs font-semibold border transition-colors ";
                                        if (!showRes) {
                                            cls += selected
                                                ? "bg-[#0f172a] text-white border-[#0f172a]"
                                                : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8] hover:text-[#0f172a]";
                                        } else if (optCorrect) {
                                            cls += "bg-[#dcfce7] text-[#14532d] border-[#86efac]";
                                        } else if (selected && !optCorrect) {
                                            cls += "bg-[#fee2e2] text-[#b91c1c] border-[#fca5a5]";
                                        } else {
                                            cls += "bg-[#f6f5f1] text-[#94a3b8] border-[#e6e3da]";
                                        }
                                        return (
                                            <button
                                                key={opt}
                                                type="button"
                                                disabled={showRes}
                                                onClick={() => setAns((prev) => ({ ...prev, [i]: opt }))}
                                                className={cls}
                                            >
                                                {opt}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {showRes && (
                                <div className={`mt-3 pt-2.5 border-t text-xs leading-relaxed ${
                                    isRight ? "border-[#86efac] text-[#14532d]" : "border-[#fca5a5] text-[#7f1d1d]"
                                }`}>
                                    <div className="font-bold mb-0.5">
                                        {isRight ? "Chính xác" : `Chưa đúng · Đáp án: ${q.correct}`}
                                    </div>
                                    {q.vn && <div className="text-[#475569] italic mb-0.5">Dịch: {q.vn}</div>}
                                    <div className="text-[#475569]">{q.exp}</div>
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5">
                {!showRes ? (
                    <button
                        type="button"
                        onClick={() => setShowRes(true)}
                        disabled={answeredCount < questions.length}
                        className="px-4 py-1.5 rounded-[7px] bg-[#0f172a] text-white text-xs sm:text-sm font-medium hover:bg-[#1e293b] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                        Kiểm tra đáp án
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={() => { setAns({}); setShowRes(false); }}
                        className="px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
                    >
                        Làm lại
                    </button>
                )}
            </div>
        </div>
    );
};

// ==========================================
// DỮ LIỆU BÀI HỌC: NGỮ CẢNH & GIAO TIẾP TỰ NHIÊN
// ==========================================

const VERB_REGULAR_TENSES = [
    {
        id: "reg-present",
        type: "present",
        title: "Hiện tại đơn",
        enName: "Present Simple",
        summary: "S + Vo / Vs,es",
        pos: ["S", "+", "Vo / Vs,es"],
        neg: ["S", "+", "don't / doesn't", "+", "Vo"],
        note: "Với he / she / it và danh từ số ít, nhớ thêm -s/-es ở câu khẳng định và dùng doesn't + Vo ở câu phủ định.",
        usages: [
            {
                desc: "Thói quen, lịch trình lặp đi lặp lại",
                pos: [
                    { context: "Kể về nếp sinh hoạt sáng", en: "I usually <strong class='text-[#b45309]'>grab</strong> a coffee before I <strong class='text-[#b45309]'>head</strong> to work.", vn: "Tôi thường mua một ly cà phê rồi mới đi làm." },
                    { context: "Chia sẻ lịch tập luyện", en: "My sister <strong class='text-[#b45309]'>goes</strong> jogging with her friends every weekend.", vn: "Chị gái tôi chạy bộ cùng bạn vào mỗi cuối tuần." }
                ],
                neg: [
                    { context: "Từ chối cà phê buổi tối", en: "I <strong class='text-[#b45309]'>don't drink</strong> coffee after 5 p.m. because it keeps me awake.", vn: "Tôi không uống cà phê sau 5 giờ chiều vì sẽ bị mất ngủ." },
                    { context: "Nói về thói quen ăn uống", en: "He <strong class='text-[#b45309]'>doesn't skip</strong> breakfast, even on busy days.", vn: "Anh ấy không bao giờ bỏ bữa sáng, kể cả những ngày bận rộn." }
                ]
            },
            {
                desc: "Thông tin cá nhân, sự thật ổn định",
                pos: [
                    { context: "Giới thiệu khi mới quen", en: "I <strong class='text-[#b45309]'>live</strong> in District 3, just ten minutes from the office.", vn: "Tôi sống ở Quận 3, chỉ cách văn phòng chừng mười phút." },
                    { context: "Nói về công việc người thân", en: "My brother <strong class='text-[#b45309]'>runs</strong> a small bakery near the station.", vn: "Anh trai tôi mở một tiệm bánh nhỏ gần nhà ga." }
                ],
                neg: [
                    { context: "Giải thích về giờ mở cửa", en: "The café next door <strong class='text-[#b45309]'>doesn't open</strong> on Mondays.", vn: "Quán cà phê kế bên không mở cửa vào thứ Hai." },
                    { context: "Nói về sở thích cá nhân", en: "We <strong class='text-[#b45309]'>don't eat</strong> out much during the week to save money.", vn: "Trong tuần chúng tôi ít ăn ngoài để tiết kiệm chi phí." }
                ]
            }
        ]
    },
    {
        id: "reg-past",
        type: "past",
        title: "Quá khứ đơn",
        enName: "Past Simple",
        summary: "S + V2/ed",
        pos: ["S", "+", "V2/ed"],
        neg: ["S", "+", "didn't", "+", "Vo"],
        note: "Dùng khi có mốc thời gian đã qua rõ ràng (yesterday, last night, this morning, in 2022...). Ở câu phủ định, didn't luôn đi với Vo.",
        usages: [
            {
                desc: "Sự việc đã xảy ra và kết thúc trong quá khứ",
                pos: [
                    { context: "Tám chuyện đầu giờ làm", en: "I <strong class='text-[#b45309]'>missed</strong> the early bus this morning, so I got here late.", vn: "Sáng nay tôi lỡ chuyến xe buýt sớm nên đến trễ." },
                    { context: "Kể lại buổi tối hôm qua", en: "We <strong class='text-[#b45309]'>tried</strong> that new noodle place last night, and it was great.", vn: "Tối qua bọn tôi ăn thử quán bún mới mở đó, ngon lắm." }
                ],
                neg: [
                    { context: "Xin lỗi vì chưa nghe máy", en: "Sorry, I <strong class='text-[#b45309]'>didn't hear</strong> your call because my phone was on silent.", vn: "Xin lỗi nhé, mình không nghe thấy cuộc gọi vì điện thoại đang để im lặng." },
                    { context: "Báo tiến độ cho đồng nghiệp", en: "She <strong class='text-[#b45309]'>didn't join</strong> the morning call since she had a client visit.", vn: "Cô ấy không vào cuộc họp sáng nay vì phải đi gặp khách hàng." }
                ]
            }
        ]
    },
    {
        id: "reg-future",
        type: "future",
        title: "Tương lai đơn",
        enName: "Future Simple",
        summary: "S + will + Vo",
        pos: ["S", "+", "will", "+", "Vo"],
        neg: ["S", "+", "won't", "+", "Vo"],
        note: "Trong giao tiếp thường nói tắt I'll, we'll, won't cho tự nhiên hơn.",
        usages: [
            {
                desc: "Dự đoán, ước lượng về tương lai",
                pos: [
                    { context: "Nhắc bạn trước khi ra ngoài", en: "Bring a jacket — I think it<strong class='text-[#b45309]'>'ll get</strong> chilly tonight.", vn: "Mang theo áo khoác đi — mình nghĩ tối nay trời sẽ trở lạnh đó." },
                    { context: "Động viên bạn trước buổi phỏng vấn", en: "Don't worry, you<strong class='text-[#b45309]'>'ll do</strong> great in the interview.", vn: "Đừng lo, bạn sẽ làm tốt buổi phỏng vấn thôi." }
                ],
                neg: [
                    { context: "Nhắn tin khi kẹt xe", en: "Traffic is light now, so we <strong class='text-[#b45309]'>won't arrive</strong> too late.", vn: "Đường giờ thông thoáng rồi nên tụi mình sẽ không đến quá trễ đâu." },
                    { context: "Nhận xét về tiến độ dự án", en: "They <strong class='text-[#b45309]'>won't finish</strong> the website this week without extra help.", vn: "Họ sẽ không làm xong website tuần này nếu không có thêm người phụ." }
                ]
            },
            {
                desc: "Quyết định hoặc lời hứa ngay lúc nói",
                pos: [
                    { context: "Kết thúc cuộc gọi với đồng nghiệp", en: "I<strong class='text-[#b45309]'>'ll text</strong> you the address as soon as I leave home.", vn: "Mình sẽ nhắn địa chỉ cho bạn ngay khi rời khỏi nhà." },
                    { context: "Phản ứng nhanh khi phòng nóng", en: "It's pretty warm in here. I<strong class='text-[#b45309]'>'ll turn on</strong> the fan.", vn: "Trong này hơi nóng nhỉ. Để mình bật quạt lên." }
                ],
                neg: [
                    { context: "Cam kết giữ bí mật", en: "Thanks for telling me — I <strong class='text-[#b45309]'>won't mention</strong> it to anyone.", vn: "Cảm ơn đã chia sẻ — mình sẽ không nói với ai đâu." },
                    { context: "Từ chối lịch hẹn tối nay", en: "I'm exhausted today, so I <strong class='text-[#b45309]'>won't stay</strong> out late tonight.", vn: "Hôm nay mình mệt rã rời rồi, tối nay mình không đi chơi khuya đâu." }
                ]
            }
        ]
    },
    {
        id: "reg-pres-cont",
        type: "present-cont",
        title: "Hiện tại tiếp diễn",
        enName: "Present Continuous",
        summary: "S + am/is/are + V-ing",
        pos: ["S", "+", "am / is / are", "+", "V-ing"],
        neg: ["S", "+", "am not / isn't / aren't", "+", "V-ing"],
        note: "Ngoài hành động ngay lúc nói, người bản xứ dùng thì này rất nhiều cho lịch hẹn chắc chắn trong tương lai gần.",
        usages: [
            {
                desc: "Đang xảy ra ngay lúc nói",
                pos: [
                    { context: "Nghe điện thoại khi đang bận", en: "Hold on, I<strong class='text-[#b45309]'>'m just finishing</strong> an email. Give me two minutes.", vn: "Đợi mình chút, mình đang gửi nốt cái email. Cho mình hai phút nhé." },
                    { context: "Nhắn tin báo vị trí", en: "We<strong class='text-[#b45309]'>'re waiting</strong> for you right outside the main gate.", vn: "Tụi mình đang đợi bạn ngay ngoài cổng chính đây." }
                ],
                neg: [
                    { context: "Giải thích khi chưa bắt đầu họp", en: "I<strong class='text-[#b45309]'>'m not sharing</strong> my screen yet — wait a second.", vn: "Mình chưa chia sẻ màn hình đâu — đợi mình một chút." },
                    { context: "Nhắc khéo trong lớp học", en: "Hey, they <strong class='text-[#b45309]'>aren't paying</strong> attention to the instructions.", vn: "Này, họ đang không để ý phần hướng dẫn kìa." }
                ]
            },
            {
                desc: "Đang diễn ra dạo gần đây",
                pos: [
                    { context: "Hỏi thăm cuộc sống bạn bè", en: "I<strong class='text-[#b45309]'>'m looking</strong> for a quieter room closer to campus.", vn: "Dạo này mình đang tìm một phòng trọ yên tĩnh hơn gần trường." },
                    { context: "Nói về kế hoạch tự học", en: "She<strong class='text-[#b45309]'>'s practicing</strong> speaking every evening for her VSTEP test.", vn: "Dạo này tối nào cô ấy cũng luyện nói để thi VSTEP." }
                ],
                neg: [
                    { context: "Than phiền với bạn thân", en: "I<strong class='text-[#b45309]'>'m not sleeping</strong> well lately because of the noisy street.", vn: "Dạo gần đây mình ngủ không ngon vì ngoài đường ồn quá." },
                    { context: "Cập nhật tình hình công việc", en: "Sales <strong class='text-[#b45309]'>aren't growing</strong> as fast as we hoped this month.", vn: "Tháng này doanh số chưa tăng nhanh như bên mình kỳ vọng." }
                ]
            },
            {
                desc: "Kế hoạch đã chốt lịch trong tương lai gần",
                pos: [
                    { context: "Rủ nhau đi ăn nhưng bận lịch", en: "Sorry, I<strong class='text-[#b45309]'>'m meeting</strong> my team lead for lunch tomorrow.", vn: "Tiếc quá, trưa mai mình hẹn ăn trưa với trưởng nhóm rồi." },
                    { context: "Kể kế hoạch nghỉ phép", en: "We<strong class='text-[#b45309]'>'re flying</strong> to Da Nang on Friday morning.", vn: "Sáng thứ Sáu tụi mình bay ra Đà Nẵng." }
                ],
                neg: [
                    { context: "Báo lại lịch trực cuối tuần", en: "I<strong class='text-[#b45309]'>'m not coming</strong> to the office this Saturday.", vn: "Thứ Bảy này mình không lên văn phòng đâu." },
                    { context: "Cập nhật danh sách tham dự", en: "Minh <strong class='text-[#b45309]'>isn't joining</strong> tonight's dinner because he's out of town.", vn: "Tối nay Minh không đi ăn cùng vì cậu ấy đang đi công tác rồi." }
                ]
            }
        ]
    },
    {
        id: "reg-pres-perf",
        type: "present-perf",
        title: "Hiện tại hoàn thành",
        enName: "Present Perfect",
        summary: "S + have/has + V3/ed",
        pos: ["S", "+", "have / has", "+", "V3/ed"],
        neg: ["S", "+", "haven't / hasn't", "+", "V3/ed"],
        note: "Đừng kèm mốc thời gian đã đóng (như yesterday, last year) với thì này. Dùng for + khoảng thời gian, since + mốc bắt đầu.",
        usages: [
            {
                desc: "Trải nghiệm tính tới hiện tại (không nêu rõ lúc nào)",
                pos: [
                    { context: "Bàn chuyện chọn quán ăn", en: "I<strong class='text-[#b45309]'>'ve eaten</strong> there before, and the portions are huge.", vn: "Mình từng ăn ở đó rồi, phần ăn đầy đặn lắm." },
                    { context: "Kể kinh nghiệm du lịch", en: "She <strong class='text-[#b45309]'>has visited</strong> Hoi An twice and still loves it.", vn: "Cô ấy đi Hội An hai lần rồi mà vẫn mê." }
                ],
                neg: [
                    { context: "Hỏi bạn đã xem phim chưa", en: "No spoilers please — I <strong class='text-[#b45309]'>haven't watched</strong> the final episode yet.", vn: "Đừng kể trước nhé — mình chưa xem tập cuối đâu." },
                    { context: "Trao đổi với quản lý", en: "He <strong class='text-[#b45309]'>hasn't used</strong> this software before, so let's show him around.", vn: "Anh ấy chưa dùng phần mềm này bao giờ, tụi mình hướng dẫn giúp nhé." }
                ]
            },
            {
                desc: "Bắt đầu từ quá khứ và vẫn tiếp diễn đến bây giờ",
                pos: [
                    { context: "Hỏi thăm thâm niên công việc", en: "I<strong class='text-[#b45309]'>'ve worked</strong> at this hospital for nearly four years.", vn: "Tôi làm việc ở bệnh viện này gần bốn năm rồi." },
                    { context: "Nói về tình bạn lâu năm", en: "They <strong class='text-[#b45309]'>have known</strong> each other since high school.", vn: "Họ quen nhau từ hồi cấp ba đến giờ." }
                ],
                neg: [
                    { context: "Gặp lại bạn cũ", en: "Long time no see! We <strong class='text-[#b45309]'>haven't caught up</strong> in ages.", vn: "Lâu quá không gặp! Bao lâu rồi tụi mình chưa ngồi trò chuyện." },
                    { context: "Kiểm tra đơn đặt hàng", en: "I <strong class='text-[#b45309]'>haven't received</strong> any confirmation email since Monday.", vn: "Từ thứ Hai đến giờ mình vẫn chưa nhận được email xác nhận nào." }
                ]
            }
        ]
    }
];

const VERB_TOBE_TENSES = [
    {
        id: "be-present",
        type: "present",
        title: "Hiện tại đơn với tobe",
        enName: "am / is / are",
        summary: "S + am/is/are + ...",
        pos: ["S", "+", "am / is / are", "+", "..."],
        neg: ["S", "+", "am not / isn't / aren't", "+", "..."],
        note: "Dùng tobe khi sau chủ ngữ là tính từ (busy, ready), danh từ (a designer) hoặc nơi chốn (at home).",
        usages: [
            {
                desc: "Tình trạng, đặc điểm, vai trò ở hiện tại",
                pos: [
                    { context: "Trả lời đồng nghiệp qua tin nhắn", en: "I<strong class='text-[#b45309]'>'m</strong> free after 3 p.m. if you want to chat.", vn: "Sau 3 giờ chiều mình rảnh, nếu bạn muốn trao đổi nhé." },
                    { context: "Khen quán mới với bạn bè", en: "The coffee here <strong class='text-[#b45309]'>is</strong> really good and the staff <strong class='text-[#b45309]'>are</strong> friendly.", vn: "Cà phê ở đây rất ngon và nhân viên thân thiện." }
                ],
                neg: [
                    { context: "Báo tin cho bạn khi xem giá", en: "Don't worry, the ticket <strong class='text-[#b45309]'>isn't</strong> as expensive as I thought.", vn: "Đừng lo, vé không đắt như mình tưởng đâu." },
                    { context: "Giải thích khi chưa sẵn sàng", en: "We <strong class='text-[#b45309]'>aren't</strong> ready to launch the new page yet.", vn: "Bên mình vẫn chưa sẵn sàng mở trang mới." }
                ]
            }
        ]
    },
    {
        id: "be-past",
        type: "past",
        title: "Quá khứ đơn với tobe",
        enName: "was / were",
        summary: "S + was/were + ...",
        pos: ["S", "+", "was / were", "+", "..."],
        neg: ["S", "+", "wasn't / weren't", "+", "..."],
        note: "I / he / she / it / danh từ số ít → was. You / we / they / danh từ số nhiều → were.",
        usages: [
            {
                desc: "Trạng thái, nơi chốn đã qua trong quá khứ",
                pos: [
                    { context: "Review chuyến đi với bạn bè", en: "The trip to Da Lat <strong class='text-[#b45309]'>was</strong> exhausting, but totally worth it.", vn: "Chuyến đi Đà Lạt hơi mệt nhưng thật sự rất đáng." },
                    { context: "Kể về thời sinh viên", en: "Nam and I <strong class='text-[#b45309]'>were</strong> roommates during our first year.", vn: "Nam và mình từng ở cùng phòng hồi năm nhất đại học." }
                ],
                neg: [
                    { context: "Xin lỗi vì phản hồi chậm", en: "Sorry, I <strong class='text-[#b45309]'>wasn't</strong> at my desk when you stopped by.", vn: "Xin lỗi nhé, lúc bạn ghé qua mình không có ở bàn làm việc." },
                    { context: "Nhận xét sau buổi sự kiện", en: "The sound system <strong class='text-[#b45309]'>wasn't</strong> clear, so people <strong class='text-[#b45309]'>weren't</strong> happy.", vn: "Âm thanh không rõ nên mọi người không hài lòng lắm." }
                ]
            }
        ]
    },
    {
        id: "be-future",
        type: "future",
        title: "Tương lai đơn với tobe",
        enName: "will be / won't be",
        summary: "S + will be + ...",
        pos: ["S", "+", "will be", "+", "..."],
        neg: ["S", "+", "won't be", "+", "..."],
        note: "Sau will / won't luôn là be nguyên mẫu (không dùng will is hay will are).",
        usages: [
            {
                desc: "Dự đoán trạng thái hoặc lịch có mặt sắp tới",
                pos: [
                    { context: "Báo giờ quay lại cho đồng nghiệp", en: "I<strong class='text-[#b45309]'>'ll be</strong> back in the office around 2 p.m.", vn: "Khoảng 2 giờ chiều mình sẽ quay lại văn phòng." },
                    { context: "Tư vấn cho khách hàng", en: "Friday mornings <strong class='text-[#b45309]'>will be</strong> much quieter if you want to drop by.", vn: "Sáng thứ Sáu sẽ vắng hơn nhiều nếu bạn muốn ghé qua." }
                ],
                neg: [
                    { context: "Xin đổi lịch hẹn", en: "I <strong class='text-[#b45309]'>won't be</strong> available tomorrow morning — can we do 3 p.m.?", vn: "Sáng mai mình không rảnh rồi — mình dời sang 3 giờ chiều được không?" },
                    { context: "Trấn an đồng đội trước buổi thuyết trình", en: "Relax, it <strong class='text-[#b45309]'>won't be</strong> as tough as last week's pitch.", vn: "Thư giãn đi, sẽ không căng như buổi trình bày tuần trước đâu." }
                ]
            }
        ]
    }
];

const VERB_PARAGRAPHS = [
    {
        id: "para-1",
        code: "Đoạn 1",
        title: "Một ngày đi làm bình thường",
        count: 4,
        vn: "Tôi là nhân viên văn phòng và công ty tôi ở khá gần nhà. Mỗi sáng tôi thường đi bộ đi làm để tiết kiệm thời gian. Tối qua trời rất mát nên tôi đã ra công viên chạy bộ cùng bạn. Ngày mai tôi sẽ rảnh sớm hơn nên tôi sẽ nấu một bữa tối ngon ở nhà.",
        vocab: "office worker · pretty close to · walk to work · save time · cool · go jogging · free · earlier · cook dinner",
        enHtml: "<strong class='text-[#b45309]'>I'm</strong> an office worker, and my company <strong class='text-[#b45309]'>is</strong> pretty close to my home. Every morning, I usually <strong class='text-[#0f172a]'>walk</strong> to work to save time. Last night the weather <strong class='text-[#b45309]'>was</strong> really cool, so I <strong class='text-[#0f172a]'>went jogging</strong> in the park with a friend. Tomorrow <strong class='text-[#b45309]'>I'll be</strong> free earlier, so <strong class='text-[#0f172a]'>I'll cook</strong> a nice dinner at home."
    },
    {
        id: "para-2",
        code: "Đoạn 2",
        title: "Quán cà phê & hẹn bạn cuối tuần",
        count: 6,
        vn: "Cuối tuần này tôi khá bận nhưng chiều Chủ nhật tôi sẽ rảnh. Bạn thân của tôi đã sống ở thành phố này được ba năm rồi. Tuần trước chúng tôi đã thử một quán cà phê mới và đồ uống ở đó rất ngon. Tuy nhiên, quán hơi đông nên chúng tôi không ở lại lâu. Dạo này tôi đang tìm một quán yên tĩnh hơn để ngồi đọc sách. Nếu quán mới ổn, tôi sẽ nhắn bạn ngay và mọi người sẽ rất vui.",
        vocab: "pretty busy · free · best friend · for three years · try · a new cafe · a bit crowded · stay long · look for · quieter · text you · right away",
        enHtml: "<strong class='text-[#b45309]'>I'm</strong> pretty busy this weekend, but <strong class='text-[#b45309]'>I'll be</strong> free on Sunday afternoon. My best friend <strong class='text-[#0f172a]'>has lived</strong> in this city for three years. Last week we <strong class='text-[#0f172a]'>tried</strong> a new cafe, and the drinks there <strong class='text-[#b45309]'>were</strong> really good. However, the place <strong class='text-[#b45309]'>was</strong> a bit crowded, so we <strong class='text-[#0f172a]'>didn't stay</strong> long. These days <strong class='text-[#0f172a]'>I'm looking for</strong> a quieter place to read books. If the new place <strong class='text-[#b45309]'>is</strong> good, <strong class='text-[#0f172a]'>I'll text</strong> you right away, and everyone <strong class='text-[#b45309]'>will be</strong> really happy."
    }
];

const VERB_MODALS = [
    {
        name: "can / can't",
        meaning: "Có thể / không thể",
        desc: "Khả năng, kỹ năng hoặc sự cho phép.",
        examples: [
            { en: "I <strong class='text-[#b45309]'>can pay</strong> by QR code, right?", vn: "Mình thanh toán bằng mã QR được đúng không?" },
            { en: "Sorry, I <strong class='text-[#b45309]'>can't open</strong> that file on my phone.", vn: "Xin lỗi nhé, mình không mở được tệp đó trên điện thoại." }
        ]
    },
    {
        name: "should / shouldn't",
        meaning: "Nên / không nên",
        desc: "Lời khuyên hoặc gợi ý hợp lý.",
        examples: [
            { en: "You <strong class='text-[#b45309]'>should leave</strong> early to avoid traffic.", vn: "Bạn nên đi sớm để tránh kẹt xe." },
            { en: "You <strong class='text-[#b45309]'>shouldn't stay</strong> up late before the presentation.", vn: "Bạn không nên thức khuya trước buổi thuyết trình." }
        ]
    },
    {
        name: "must / have to",
        meaning: "Phải",
        desc: "Bắt buộc hoặc quy định (he/she/it → has to).",
        examples: [
            { en: "I <strong class='text-[#b45309]'>have to finish</strong> this slide before noon.", vn: "Mình phải làm xong slide này trước giờ trưa." },
            { en: "Visitors <strong class='text-[#b45309]'>must sign in</strong> at the front desk.", vn: "Khách phải đăng ký ở quầy lễ tân." }
        ]
    },
    {
        name: "will / won't",
        meaning: "Sẽ / sẽ không",
        desc: "Ý định, lời hứa hoặc dự đoán.",
        examples: [
            { en: "I<strong class='text-[#b45309]'>'ll meet</strong> you downstairs in five minutes.", vn: "Năm phút nữa mình xuống sảnh gặp bạn nhé." },
            { en: "We <strong class='text-[#b45309]'>won't charge</strong> extra for delivery.", vn: "Bên mình sẽ không tính thêm phí giao hàng." }
        ]
    },
    {
        name: "may / might",
        meaning: "Có thể (chưa chắc)",
        desc: "Khả năng xảy ra, chưa chắc chắn.",
        examples: [
            { en: "Bring a raincoat — it <strong class='text-[#b45309]'>might rain</strong> later.", vn: "Mang áo mưa đi — lát nữa có thể mưa đó." },
            { en: "We <strong class='text-[#b45309]'>may need</strong> ten more minutes to wrap up.", vn: "Bên mình có thể cần thêm mười phút để chốt." }
        ]
    },
    {
        name: "don't / doesn't have to",
        meaning: "Không cần phải",
        desc: "Không bắt buộc (khác mustn't là cấm làm).",
        examples: [
            { en: "You <strong class='text-[#b45309]'>don't have to pay</strong> now — split it later.", vn: "Bạn không cần trả ngay đâu — lát nữa chia sau." },
            { en: "She <strong class='text-[#b45309]'>doesn't have to commute</strong> on Fridays.", vn: "Thứ Sáu cô ấy không cần lên công ty." }
        ]
    }
];

const VERB_MODAL_PARAGRAPHS = [
    {
        id: "modal-para-1",
        code: "Đoạn 1",
        title: "Lời khuyên trước buổi phỏng vấn",
        count: 4,
        vn: "Bạn trông hơi căng thẳng vì buổi phỏng vấn ngày mai. Bạn nên đi ngủ sớm tối nay và không nên thức quá khuya. Bạn phải mang theo một bản CV in sẵn, nhưng bạn không cần phải mặc vest quá trang trọng đâu. Nếu bạn giữ bình tĩnh, bạn chắc chắn có thể trả lời tốt mọi câu hỏi.",
        vocab: "nervous · interview · go to bed early · stay up late · printed copy of your CV · formal suit · stay calm · answer every question",
        enHtml: "You look a bit nervous about tomorrow's interview. You <strong class='text-[#b45309]'>should go</strong> to bed early tonight and <strong class='text-[#b45309]'>shouldn't stay</strong> up too late. You <strong class='text-[#b45309]'>have to bring</strong> a printed copy of your CV, though you <strong class='text-[#b45309]'>don't have to wear</strong> a formal suit. If you stay calm, you <strong class='text-[#b45309]'>can answer</strong> every question well."
    },
    {
        id: "modal-para-2",
        code: "Đoạn 2",
        title: "Quy định & kế hoạch chuyến công tác",
        count: 6,
        vn: "Nhóm chúng tôi sẽ có một chuyến công tác ngắn vào thứ Năm tới. Mọi người phải có mặt ở sân bay trước 7 giờ sáng vì chuyến bay có thể khởi hành đúng giờ. Trưởng nhóm nói chúng tôi phải gửi tài liệu trước cho khách, nên tôi không thể về sớm tối nay. Tuy nhiên, bạn không cần phải mang theo laptop đâu vì phòng họp đã có sẵn máy tính rồi. Chúng ta cũng không được quên thẻ nhân viên khi vào tòa nhà. Tôi sẽ nhắn cho cả nhóm ngay khi xe tới.",
        vocab: "business trip · next Thursday · airport · flight · leave on time · slides · leave early · laptop · meeting room · staff IDs · text the group",
        enHtml: "Our team <strong class='text-[#b45309]'>will have</strong> a short business trip next Thursday. Everyone <strong class='text-[#b45309]'>has to arrive</strong> at the airport before 7 a.m. because the flight <strong class='text-[#b45309]'>might leave</strong> on time. Our lead says we <strong class='text-[#b45309]'>must send</strong> the slides to the client first, so I <strong class='text-[#b45309]'>can't leave</strong> early tonight. However, you <strong class='text-[#b45309]'>don't have to bring</strong> a laptop since the meeting room already has computers. We also <strong class='text-[#b45309]'>mustn't forget</strong> our staff IDs when we enter the building. <strong class='text-[#b45309]'>I'll text</strong> the group as soon as the car arrives."
    }
];

const VERB_PASSIVE_FORMS = [
    {
        tense: "Hiện tại đơn",
        tobe: "is / are",
        v3: "sent",
        en: "The report <strong class='text-[#b45309]'>is</strong> <strong class='text-[#0f172a]'>sent</strong> every Friday.",
        vn: "Báo cáo được gửi vào mỗi thứ Sáu."
    },
    {
        tense: "Quá khứ đơn",
        tobe: "was / were",
        v3: "sent",
        en: "The report <strong class='text-[#b45309]'>was</strong> <strong class='text-[#0f172a]'>sent</strong> yesterday.",
        vn: "Báo cáo đã được gửi hôm qua."
    },
    {
        tense: "Tương lai đơn",
        tobe: "will be",
        v3: "sent",
        en: "The report <strong class='text-[#b45309]'>will be</strong> <strong class='text-[#0f172a]'>sent</strong> tomorrow.",
        vn: "Báo cáo sẽ được gửi ngày mai."
    },
    {
        tense: "Can (Modal)",
        tobe: "can be",
        v3: "sent",
        en: "The report <strong class='text-[#b45309]'>can be</strong> <strong class='text-[#0f172a]'>sent</strong> by email.",
        vn: "Báo cáo có thể được gửi qua email."
    },
    {
        tense: "Should (Modal)",
        tobe: "should be",
        v3: "sent",
        en: "The report <strong class='text-[#b45309]'>should be</strong> <strong class='text-[#0f172a]'>sent</strong> before noon.",
        vn: "Báo cáo nên được gửi trước giờ trưa."
    }
];

const VERB_PASSIVE_QUIZ_1 = [
    {
        context: "Cập nhật khi lấy xe ở tiệm sửa",
        text: "The brakes ________ this morning, so it's safe to drive now.",
        options: ["fixed", "were fixed"],
        correct: "were fixed",
        vn: "Phanh xe đã được sửa xong sáng nay, giờ lái an toàn rồi.",
        exp: "Phanh xe không tự sửa mà ĐƯỢC sửa (bị động quá khứ) → were fixed."
    },
    {
        context: "Kể kế hoạch của anh trai bạn",
        text: "My brother ________ a small coffee shop next month.",
        options: ["will open", "will be opened"],
        correct: "will open",
        vn: "Anh trai tôi sẽ mở một quán cà phê nhỏ vào tháng tới.",
        exp: "Anh trai CHỦ ĐỘNG mở quán → will open."
    },
    {
        context: "Thông báo lịch vệ sinh văn phòng",
        text: "The kitchen area ________ every Friday afternoon.",
        options: ["cleans", "is cleaned"],
        correct: "is cleaned",
        vn: "Khu vực bếp được dọn dẹp vào mỗi chiều thứ Sáu.",
        exp: "Khu bếp ĐƯỢC dọn (bị động hiện tại đơn) → is cleaned."
    },
    {
        context: "Nói về nguồn gốc một công cụ trong nhóm",
        text: "Our team ________ this booking app in less than two months.",
        options: ["built", "was built"],
        correct: "built",
        vn: "Nhóm chúng tôi đã xây dựng ứng dụng đặt lịch này trong chưa đầy hai tháng.",
        exp: "Nhóm CHỦ ĐỘNG xây ứng dụng → built."
    },
    {
        context: "Nhắc khách về ngôn ngữ sử dụng tại quầy",
        text: "English ________ at the front desk, so feel free to ask.",
        options: ["speaks", "is spoken"],
        correct: "is spoken",
        vn: "Ở quầy lễ tân có thể nói tiếng Anh nên bạn cứ thoải mái hỏi nhé.",
        exp: "Tiếng Anh ĐƯỢC nói → is spoken."
    },
    {
        context: "Giới thiệu tính năng mới của ứng dụng",
        level: "B1–B2",
        text: "The new feature ________ to cut down waiting time at checkout.",
        options: ["designed", "was designed"],
        correct: "was designed",
        vn: "Tính năng mới được thiết kế để rút ngắn thời gian chờ thanh toán.",
        exp: "Tính năng ĐƯỢC thiết kế → was designed."
    },
    {
        context: "Kết thúc buổi phỏng vấn với ứng viên",
        level: "B1–B2",
        text: "Final results ________ by email early next week.",
        options: ["will send", "will be sent"],
        correct: "will be sent",
        vn: "Kết quả cuối cùng sẽ được gửi qua email vào đầu tuần tới.",
        exp: "Kết quả SẼ ĐƯỢC gửi → will be sent."
    }
];

const VERB_PASSIVE_PARAGRAPH = {
    id: "passive-para-1",
    code: "BT 5B",
    title: "Chuyện đặt hàng online",
    count: 6,
    vn: "Hôm qua tôi đã đặt một chiếc đèn bàn mới trên mạng. Ngay sau khi tôi thanh toán, một email xác nhận được gửi tới hộp thư của tôi. Ở cửa hàng này, mọi đơn hàng đều được đóng gói cẩn thận trong ngày. Hộp hàng của tôi đã được giao đến nhà vào sáng nay và tôi rất thích nó. Tuy nhiên, nếu sản phẩm bị hỏng, nó có thể được đổi miễn phí trong vòng bảy ngày. Lần tới tôi sẽ mua thêm vài món đồ nữa ở đó.",
    vocab: "order · desk lamp · online · confirmation email · inbox · pack carefully · deliver · damaged · exchange · for free · within seven days",
    enHtml: "Yesterday I <strong class='text-[#0f172a]'>ordered</strong> a new desk lamp online. Right after I <strong class='text-[#0f172a]'>paid</strong>, a confirmation email <strong class='text-[#b45309]'>was sent</strong> to my inbox. At this shop, all orders <strong class='text-[#b45309]'>are packed</strong> carefully on the same day. My package <strong class='text-[#b45309]'>was delivered</strong> this morning, and I really <strong class='text-[#0f172a]'>like</strong> it. However, if a product <strong class='text-[#b45309]'>is damaged</strong>, it <strong class='text-[#b45309]'>can be exchanged</strong> for free within seven days. Next time, <strong class='text-[#0f172a]'>I'll buy</strong> a few more things there."
};

// ==========================================
// COMPONENT CHÍNH: VerbModule (được gọi từ main.js)
// ==========================================

const VerbSectionRegular = () => {
    const [openIds, setOpenIds] = useState(["reg-present"]);
    const allOpen = openIds.length === VERB_REGULAR_TENSES.length;

    const toggleOne = (id) => {
        setOpenIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
    };

    return (
        <section id="verb-regular" className="space-y-4 scroll-mt-20">
            <VerbHeading
                step="01"
                title="Động từ hành động"
                subtitle="Bấm vào ô công thức để xem giải thích; bấm vào từng câu ví dụ để xem nghĩa tiếng Việt."
                action={
                    <button
                        type="button"
                        onClick={() => setOpenIds(allOpen ? [] : VERB_REGULAR_TENSES.map((t) => t.id))}
                        className="self-start sm:self-auto px-3 py-1.5 rounded-[7px] text-xs font-medium border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] transition-colors"
                    >
                        {allOpen ? "Thu gọn tất cả" : "Mở tất cả 5 thì"}
                    </button>
                }
            />

            <div className="space-y-2.5">
                {VERB_REGULAR_TENSES.map((tense) => (
                    <VerbTenseCard
                        key={tense.id}
                        tense={tense}
                        isOpen={openIds.includes(tense.id)}
                        onToggle={() => toggleOne(tense.id)}
                        accent="blue"
                    />
                ))}
            </div>

        </section>
    );
};

const VerbSectionToBe = () => {
    const [openIds, setOpenIds] = useState(["be-present"]);
    const allOpen = openIds.length === VERB_TOBE_TENSES.length;

    const toggleOne = (id) => {
        setOpenIds((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
    };

    return (
        <section id="verb-tobe" className="space-y-4 scroll-mt-20">
            <VerbHeading
                step="02"
                title="Động từ tobe"
                subtitle="Dùng để miêu tả tính chất, cảm xúc, vai trò hoặc vị trí (thì, là, ở)."
                action={
                    <button
                        type="button"
                        onClick={() => setOpenIds(allOpen ? [] : VERB_TOBE_TENSES.map((t) => t.id))}
                        className="self-start sm:self-auto px-3 py-1.5 rounded-[7px] text-xs font-medium border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] transition-colors"
                    >
                        {allOpen ? "Thu gọn tất cả" : "Mở tất cả 3 thì"}
                    </button>
                }
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col gap-3">
                    <div className="space-y-1.5">
                        <VerbFormulaStrip parts={["S", "+", "tobe", "+", "Adj"]} interactive={false} accent="emerald" />
                        <p className="text-xs text-[#475569] leading-relaxed">
                            <strong className="text-[#0f172a]">Miêu tả cho chủ ngữ</strong> (cảm xúc, tính cách, đặc điểm...).
                        </p>
                    </div>
                    <div className="pt-2 border-t border-[#e6e3da] mt-auto">
                        <VerbContextExample item={{ en: "I<strong class='text-[#b45309]'>'m</strong> a bit swamped this morning.", vn: "Sáng nay mình hơi ngập việc một chút." }} />
                        <VerbContextExample item={{ en: "Everyone on this team <strong class='text-[#b45309]'>is</strong> easy to talk to.", vn: "Ai trong nhóm này cũng dễ nói chuyện." }} />
                    </div>
                </div>

                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col gap-3">
                    <div className="space-y-1.5">
                        <VerbFormulaStrip parts={["S", "+", "tobe", "+", "Cụm danh từ"]} interactive={false} accent="emerald" />
                        <p className="text-xs text-[#475569] leading-relaxed">
                            <strong className="text-[#0f172a]">Giới thiệu chủ ngữ — S là ...</strong> (nghề nghiệp, vai trò, mối quan hệ...).
                        </p>
                    </div>
                    <div className="pt-2 border-t border-[#e6e3da] mt-auto">
                        <VerbContextExample item={{ en: "Lan <strong class='text-[#b45309]'>is</strong> our account manager for this project.", vn: "Lan là quản lý phụ trách dự án này bên mình." }} />
                        <VerbContextExample item={{ en: "This <strong class='text-[#b45309]'>is</strong> my new work number.", vn: "Đây là số điện thoại công việc mới của mình." }} />
                    </div>
                </div>
            </div>

            <div className="space-y-2.5">
                {VERB_TOBE_TENSES.map((tense) => (
                    <VerbTenseCard
                        key={tense.id}
                        tense={tense}
                        isOpen={openIds.includes(tense.id)}
                        onToggle={() => toggleOne(tense.id)}
                        accent="emerald"
                    />
                ))}
            </div>

        </section>
    );
};

const VerbSectionComparison = () => (
    <section id="verb-compare" className="space-y-4 scroll-mt-20">
        <VerbHeading
            step="03"
            title="Lưu ý: Không ghép tobe + động từ thường"
            subtitle="Một câu đơn chỉ dùng một động từ chính: hoặc hành động, hoặc tobe."
        />

        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-3.5">
                    <div className="text-xs font-bold text-[#b45309] mb-1">Ngoại lệ 1 · Thì tiếp diễn</div>
                    <div className="font-mono text-sm font-bold text-[#0f172a] mb-1">
                        S + tobe + <VerbFormat text="V-ing" />
                    </div>
                    <p className="text-xs text-[#475569]">I'm heading to the office now.</p>
                </div>
                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-3.5">
                    <div className="text-xs font-bold text-[#0f172a] mb-1">Ngoại lệ 2 · Câu bị động</div>
                    <div className="font-mono text-sm font-bold text-[#0f172a] mb-1">
                        S + tobe + <VerbFormat text="V3/ed" />
                    </div>
                    <p className="text-xs text-[#475569]">The report is saved on the shared drive.</p>
                </div>
            </div>

            <div className="divide-y divide-[#e6e3da] rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/40">
                <div className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-sm">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="text-[#b91c1c] line-through">I am agree with you.</span>
                        <span className="text-[#94a3b8]">→</span>
                        <span className="font-semibold text-[#14532d]">I agree with you.</span>
                    </div>
                    <span className="text-xs text-[#64748b] shrink-0">bỏ am trước động từ thường</span>
                </div>
                <div className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-sm">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="text-[#b91c1c] line-through">She isn't come today.</span>
                        <span className="text-[#94a3b8]">→</span>
                        <span className="font-semibold text-[#14532d]">She isn't coming. / She didn't come.</span>
                    </div>
                    <span className="text-xs text-[#64748b] shrink-0">dùng V-ing hoặc mượn didn't</span>
                </div>
            </div>

            <p className="text-xs text-[#64748b]">
                Muốn nêu 2 hành động trong một câu, nối bằng từ nối (<em>and, but, so, because...</em>).
            </p>
        </div>
    </section>
);

const VerbSectionParagraphs = () => (
    <section id="verb-paragraphs" className="space-y-4 scroll-mt-20">
        <VerbHeading
            step="BT"
            title="Diễn đạt đoạn văn: Động từ thường & tobe"
            subtitle="Viết cả đoạn sang tiếng Anh rồi bấm Nộp bài để xem bài viết mẫu."
            action={
                <div className="flex items-center gap-1.5 shrink-0">
                    <span className="px-2 py-0.5 rounded-[5px] bg-[#f0eee8] border border-[#d4d0c5] text-[#0f172a] text-[11px] font-semibold">
                        động từ thường
                    </span>
                    <span className="px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e] text-[11px] font-semibold">
                        tobe
                    </span>
                </div>
            }
        />

        <div className="space-y-3">
            {VERB_PARAGRAPHS.map((para) => (
                <VerbParagraphCard key={para.id} para={para} />
            ))}
        </div>

    </section>
);

const VerbSectionModals = () => (
    <section id="verb-modals" className="space-y-4 scroll-mt-20">
        <VerbHeading
            step="04"
            title="Động từ khiếm khuyết (Modal Verbs)"
            subtitle="Thể hiện khả năng, lời khuyên, quy định hoặc mức độ chắc chắn."
        />

        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] px-4 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] text-center space-y-2.5">
            <VerbFormulaStrip parts={["S", "+", "Modal Verb", "+", "Vo"]} accent="amber" centered={true} />
            <p className="text-xs text-[#64748b]">
                Luôn đi với <strong className="text-[#0f172a]"><VerbFormat text="Vo" /> nguyên mẫu</strong> — không thêm <em>-s/-es</em>, <em>-ing</em> hay <em>to</em> sau Modal Verb.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {VERB_MODALS.map((m) => (
                <div key={m.name} className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col gap-3">
                    <div className="space-y-1.5">
                        <h3 className="text-[14.5px] font-extrabold text-[#0f172a] font-mono">{m.name}</h3>
                        <span className="inline-block px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e] text-[11px] font-semibold">
                            {m.meaning}
                        </span>
                        <p className="text-xs text-[#475569] leading-relaxed">{m.desc}</p>
                    </div>

                    <div className="pt-2 border-t border-[#e6e3da] mt-auto">
                        {m.examples.map((ex, i) => (
                            <VerbContextExample key={i} item={ex} />
                        ))}
                    </div>
                </div>
            ))}
        </div>

        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] space-y-3">
            <div className="text-xs font-bold text-[#0f172a] uppercase tracking-wide">
                Phân biệt nhanh: must vs have to
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-3 space-y-1">
                    <div className="font-mono font-bold text-[#0f172a] text-sm">must</div>
                    <p className="text-[#475569]">Cảm thấy tự mình bắt buộc, hoặc nhấn mạnh quy định nghiêm.</p>
                    <p className="text-[#0f172a]"><em>VD: I <strong className="text-[#b45309]">must call</strong> my mom tonight.</em> (tự nhắc mình)</p>
                </div>
                <div className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-3 space-y-1">
                    <div className="font-mono font-bold text-[#0f172a] text-sm">have to / has to</div>
                    <p className="text-[#475569]">Do hoàn cảnh, lịch trình hoặc luật lệ bên ngoài yêu cầu.</p>
                    <p className="text-[#0f172a]"><em>VD: She <strong className="text-[#b45309]">has to wear</strong> a uniform at work.</em> (quy định công ty)</p>
                </div>
            </div>
            <p className="text-xs text-[#64748b] pt-2 border-t border-[#e6e3da]">
                Ở dạng phủ định, nghĩa khác hẳn nhau: <strong className="text-[#0f172a]">mustn't</strong> = cấm làm · <strong className="text-[#0f172a]">don't / doesn't have to</strong> = không cần phải làm.
            </p>
        </div>

        <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-6 px-2 rounded-[5px] bg-[#0f172a] text-white text-[11px] font-bold">
                            BT
                        </span>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                            Diễn đạt đoạn văn: Động từ khiếm khuyết
                        </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                        Viết cả đoạn sang tiếng Anh rồi bấm Nộp bài để xem bài viết mẫu.
                    </p>
                </div>
                <span className="px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e] text-[11px] font-semibold">
                    modal verb + Vo
                </span>
            </div>

            {VERB_MODAL_PARAGRAPHS.map((para) => (
                <VerbParagraphCard key={para.id} para={para} />
            ))}
        </div>
    </section>
);

const VerbSectionPassive = () => (
    <section id="verb-passive" className="space-y-4 scroll-mt-20">
        <VerbHeading
            step="05"
            title="Câu bị động (Passive Voice)"
            subtitle="Dùng khi muốn nhấn mạnh sự việc hoặc đối tượng nhận tác động hơn là ai làm."
        />

        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] px-4 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] text-center space-y-2.5">
            <VerbFormulaStrip parts={["S", "+", "tobe (chia theo thì)", "+", "V3/ed"]} accent="amber" centered={true} />
            <p className="text-xs text-[#64748b]">
                <strong className="text-[#0f172a]"><VerbFormat text="V3/ed" /> luôn đứng yên</strong> — chỉ cần đổi <strong>tobe</strong> theo thì của câu.
            </p>
        </div>

        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] space-y-3">
            <div className="divide-y divide-[#e6e3da] rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/50">
                <div className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                    <span className="text-xs font-bold text-[#64748b] sm:w-32 shrink-0">Chủ động · S tự làm</span>
                    <div className="flex-1">
                        <VerbContextExample item={{ en: "Our team <strong class='text-[#0f172a]'>sent</strong> the proposal this morning.", vn: "Sáng nay nhóm chúng tôi đã gửi bản đề xuất." }} />
                    </div>
                </div>
                <div className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                    <span className="text-xs font-bold text-[#92400e] sm:w-32 shrink-0">Bị động · S nhận</span>
                    <div className="flex-1">
                        <VerbContextExample item={{ en: "The proposal <strong class='text-[#b45309]'>was sent</strong> this morning.", vn: "Bản đề xuất đã được gửi sáng nay." }} />
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <div className="min-w-[600px]">
                    <div className="grid grid-cols-12 gap-2 px-2 pb-2 border-b border-[#e6e3da] text-[10.5px] font-bold uppercase tracking-wider items-end">
                        <div className="col-span-2 text-[#64748b]">Thì / Dạng</div>
                        <div className="col-span-2 text-center text-[#92400e]">tobe · Đổi theo thì</div>
                        <div className="col-span-2 text-center text-[#475569]"><VerbFormat text="V3/ed" /> · Giữ nguyên</div>
                        <div className="col-span-6 text-[#64748b] pl-2">Cùng 1 câu ví dụ (chỉ đổi tobe)</div>
                    </div>

                    <div className="divide-y divide-[#e6e3da]">
                        {VERB_PASSIVE_FORMS.map((f) => (
                            <div key={f.tense} className="grid grid-cols-12 gap-2 px-2 py-2 items-center">
                                <div className="col-span-2 text-xs sm:text-[13px] font-semibold text-[#0f172a]">
                                    {f.tense}
                                </div>
                                <div className="col-span-2 flex justify-center">
                                    <span className="w-full text-center font-mono text-xs font-bold px-2 py-1 rounded-[6px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e]">
                                        {f.tobe}
                                    </span>
                                </div>
                                <div className="col-span-2 flex items-center gap-1.5">
                                    <span className="text-[#94a3b8] text-xs font-bold">+</span>
                                    <span className="flex-1 text-center font-mono text-xs font-bold px-2 py-1 rounded-[6px] bg-[#f0eee8] border border-[#d4d0c5] text-[#0f172a]">
                                        {f.v3}
                                    </span>
                                </div>
                                <div className="col-span-6 pl-2">
                                    <VerbContextExample item={{ en: f.en, vn: f.vn }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        <VerbMiniQuiz
            code="BT 5A"
            title="Phân biệt Chủ động hay Bị động"
            desc="Xét xem chủ ngữ tự làm hành động hay nhận tác động của hành động (7 câu)."
            questions={VERB_PASSIVE_QUIZ_1}
        />

        <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center h-6 px-2 rounded-[5px] bg-[#0f172a] text-white text-[11px] font-bold">
                            BT 5B
                        </span>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#0f172a]">
                            Diễn đạt đoạn văn: Chủ động &amp; Bị động
                        </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] mt-0.5">
                        Viết cả đoạn sang tiếng Anh rồi bấm Nộp bài để xem bài viết mẫu.
                    </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                    <span className="px-2 py-0.5 rounded-[5px] bg-[#f0eee8] border border-[#d4d0c5] text-[#0f172a] text-[11px] font-semibold">
                        chủ động
                    </span>
                    <span className="px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e] text-[11px] font-semibold">
                        bị động
                    </span>
                </div>
            </div>

            <VerbParagraphCard para={VERB_PASSIVE_PARAGRAPH} hideHeader={true} />
        </div>
    </section>
);

const VerbModule = () => (
    <div className="space-y-8 animate-pop w-full text-[#0f172a]">
        <header className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded-[6px] bg-[#0f172a] text-white text-[11px] font-bold uppercase tracking-wide">
                    Từ &amp; Cụm từ
                </span>
                <span className="text-xs text-[#64748b] font-medium">
                    Nền tảng cốt lõi
                </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
                Động Từ (Verbs)
            </h1>
            <p className="mt-1.5 text-sm text-[#475569]">
                Cách chia động từ thường, động từ tobe, Modal Verbs và câu bị động — kèm ví dụ giao tiếp theo tình huống thực tế và bài tập thực hành.
            </p>
        </header>

        <VerbSectionRegular />
        <VerbSectionToBe />
        <VerbSectionComparison />
        <VerbSectionParagraphs />
        <VerbSectionModals />
        <VerbSectionPassive />
    </div>
);
