const SectionTheoryDaiTu = () => {
    const [revealedRows, setRevealedRows] = useState(new Set());
    const toggleRow = (index) => {
        const newSet = new Set(revealedRows);
        if (newSet.has(index)) newSet.delete(index); else newSet.add(index);
        setRevealedRows(newSet);
    };
    const renderCell = (idx, vi, sub, obj) => {
        const isRev = revealedRows.has(idx);
        return (
        <>
            <td className="border border-slate-200 p-2 sm:p-4 text-center font-semibold cursor-pointer hover:bg-blue-50 hover:text-blue-700 transition-all duration-200" onClick={() => toggleRow(idx)} title="Bấm để xem/ẩn tiếng Anh">{vi}</td>
            <td className={`border border-slate-200 p-2 sm:p-4 text-center font-bold text-blue-600 text-sm sm:text-lg transition-opacity duration-300 ${isRev ? 'opacity-100' : 'opacity-0'}`}>{isRev ? sub : '???'}</td>
            <td className={`border border-slate-200 p-2 sm:p-4 text-center font-bold text-rose-600 text-sm sm:text-lg transition-opacity duration-300 ${isRev ? 'opacity-100' : 'opacity-0'}`}>{isRev ? obj : '???'}</td>
        </>
        );
    };

    return (
        <>
        <section className="mb-10 sm:mb-14">
            <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-900 text-white text-sm sm:text-base shrink-0 shadow-md">1</span> Đại từ là gì?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mt-3 leading-relaxed">Đại từ dùng để <strong className="bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">thay thế danh từ</strong>, nhằm tránh lặp lại danh từ đó. Đại từ đóng vai trò <strong className="text-blue-600">chủ ngữ</strong> và <strong className="text-rose-600">tân ngữ</strong>.</p>
            </div>
            <div className="bg-blue-50/60 border border-blue-200 text-blue-800 p-3 sm:p-4 rounded-xl mb-5 flex items-start gap-3 shadow-sm animate-pop">
                <div className="mt-0.5 text-blue-600"><IconInfo size={20} /></div>
                <div>
                    <strong className="block mb-0.5 font-bold text-sm sm:text-base">Hướng dẫn tương tác:</strong>
                    <p className="text-sm">Bấm vào các từ ở cột <strong>"Nghĩa"</strong> để hiển thị đại từ tiếng Anh tương ứng.</p>
                </div>
            </div>
            <div className="bg-white p-1 sm:p-2 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-xs sm:text-base text-left border-collapse">
                <thead className="bg-slate-50 text-slate-700 uppercase tracking-wider text-[11px] sm:text-sm">
                <tr>
                    <th className="border border-slate-200 p-2 sm:p-4 text-center w-1/4 font-bold">NGÔI</th>
                    <th className="border border-slate-200 p-2 sm:p-4 text-center w-1/4 font-bold">NGHĨA</th>
                    <th className="border border-slate-200 p-2 sm:p-4 text-center w-1/4 font-bold">CHỦ NGỮ <div className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5 sm:mt-1 normal-case tracking-normal">(trước V)</div></th>
                    <th className="border border-slate-200 p-2 sm:p-4 text-center w-1/4 font-bold">TÂN NGỮ <div className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5 sm:mt-1 normal-case tracking-normal">(sau V)</div></th>
                </tr>
                </thead>
                <tbody className="text-slate-700">
                <tr className="hover:bg-slate-50/80 transition-colors">
                    <td rowSpan={2} className="border border-slate-200 p-2 sm:p-4 text-center align-middle bg-slate-50/50"><span className="font-bold text-slate-800 text-xs sm:text-base">Ngôi 1</span><br/><span className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5 sm:mt-1 block">(Người nói)</span></td>
                    {renderCell(0, "Tôi", "I", "me")}
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">{renderCell(1, "Chúng tôi, tụi tui", "We", "us")}</tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                    <td className="border border-slate-200 p-2 sm:p-4 text-center align-middle bg-slate-50/50"><span className="font-bold text-slate-800 text-xs sm:text-base">Ngôi 2</span><br/><span className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5 sm:mt-1 block">(Người nghe)</span></td>
                    {renderCell(2, "Bạn, các bạn, các em", "You", "you")}
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                    <td rowSpan={4} className="border border-slate-200 p-2 sm:p-4 text-center align-middle bg-slate-50/50"><span className="font-bold text-slate-800 text-xs sm:text-base">Ngôi 3</span><br/><span className="text-[10px] sm:text-xs font-medium text-slate-500 mt-0.5 sm:mt-1 block">(Được nhắc đến)</span></td>
                    {renderCell(3, "Anh ta, ông ấy, ổng", "He", "him")}
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">{renderCell(4, "Cô ta, bà ấy, bả", "She", "her")}</tr>
                <tr className="hover:bg-slate-50/80 transition-colors">{renderCell(5, "Nó, chuyện đó", "It", "it")}</tr>
                <tr className="hover:bg-slate-50/80 transition-colors">{renderCell(6, "Bọn họ, tụi nó, đám đó", "They", "them")}</tr>
                </tbody>
            </table>
            </div>
        </section>

        <section className="mb-10 sm:mb-14">
            <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-rose-500 text-white text-sm sm:text-base shrink-0 shadow-md">!</span> Các Đại Từ Dễ Bị Hiểu Lầm
            </h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm relative flex group hover:border-indigo-300 transition-colors overflow-hidden">
                <div className="w-1.5 bg-indigo-500 shrink-0"></div>
                <div className="p-5 sm:p-6 w-full">
                <h3 className="text-lg sm:text-xl font-bold text-indigo-700 mb-3">1. Đại từ "They" và "Them"</h3>
                <p className="text-slate-700 mb-4 text-sm sm:text-base">Thay thế cho <strong className="bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">tất cả</strong> các <span className="text-indigo-600 font-semibold border-b border-indigo-300 border-dashed pb-0.5">danh từ đếm được số nhiều</span>, chứ không phải chỉ có danh từ chỉ người.</p>
                
                <div className="border border-slate-100 rounded-xl mt-3 flex flex-col divide-y divide-slate-100 bg-slate-50/30">
                    <div className="py-4 px-4 sm:px-5 space-y-2">
                    <ClickableSentence en="The students are in class. &rarr; <strong class='text-indigo-600'>They</strong> are in class." vn="Học sinh đang ở trong lớp. &rarr; Họ đang ở trong lớp." />
                    <ClickableSentence en="The teacher is talking to <strong class='text-indigo-600'>them</strong>." vn="Giáo viên đang nói chuyện với họ." />
                    </div>
                    <div className="py-4 px-4 sm:px-5 space-y-2">
                    <div className="text-slate-400 font-bold mb-2 text-[10px] sm:text-xs uppercase tracking-widest">Thay thế cho vật số nhiều:</div>
                    <ClickableSentence en="The keys are on the table. &rarr; <strong class='text-indigo-600'>They</strong> are on the table." vn="Những chiếc chìa khóa ở trên bàn. &rarr; Chúng ở trên bàn." />
                    <ClickableSentence en="I can't find <strong class='text-indigo-600'>them</strong>." vn="Tôi không thể tìm thấy chúng." />
                    </div>
                    <div className="py-4 px-4 sm:px-5 space-y-2">
                    <div className="text-slate-400 font-bold mb-2 text-[10px] sm:text-xs uppercase tracking-widest">Thay thế cho ý tưởng / sự việc số nhiều:</div>
                    <ClickableSentence en="These ideas are great. &rarr; <strong class='text-indigo-600'>They</strong>'re great." vn="Những ý tưởng này rất hay. &rarr; Chúng rất hay." />
                    <ClickableSentence en="Let's talk about <strong class='text-indigo-600'>them</strong> later." vn="Tụi mình nói về chúng sau nhé." />
                    </div>
                </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm relative flex group hover:border-emerald-300 transition-colors overflow-hidden">
                <div className="w-1.5 bg-emerald-500 shrink-0"></div>
                <div className="p-5 sm:p-6 w-full">
                <h3 className="text-lg sm:text-xl font-bold text-emerald-700 mb-3">2. Đại từ "It"</h3>
                <p className="text-slate-700 mb-4 text-sm sm:text-base">Thay thế cho <strong className="bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">tất cả</strong> các <span className="text-emerald-600 font-semibold border-b border-emerald-300 border-dashed pb-0.5">danh từ đếm được số ít</span>, ngoại trừ danh từ chỉ người. Nó cũng dùng để thay thế cho Danh động từ (V-ing).</p>
                
                <div className="border border-slate-100 rounded-xl mt-3 flex flex-col divide-y divide-slate-100 bg-slate-50/30">
                    <div className="py-4 px-4 sm:px-5"><ClickableSentence en="I bought a new phone, and <strong class='text-emerald-600'>it</strong> was really expensive." vn="Tôi mới mua một chiếc điện thoại, và nó rất đắt." /></div>
                    <div className="py-4 px-4 sm:px-5"><ClickableSentence en="This tip is useful &rarr; <strong class='text-emerald-600'>It</strong>'s really useful." vn="Mẹo này rất hữu ích &rarr; Nó rất hữu ích." /></div>
                    <div className="py-4 px-4 sm:px-5"><ClickableSentence en="Swimming is fun &rarr; <strong class='text-emerald-600'>It</strong>'s fun." vn="Bơi lội rất vui &rarr; Nó rất vui." /></div>
                    <div className="py-4 px-4 sm:px-5"><ClickableSentence en="Learning English takes time &rarr; <strong class='text-emerald-600'>It</strong> takes time." vn="Việc học tiếng Anh cần thời gian &rarr; Nó cần thời gian." /></div>
                </div>
                </div>
            </div>
            </div>
        </section>
        </>
    );
};

const DAITU_Q1 = [
    { id: 1, text: "_____ want to buy a new car.", options: ["I", "Me"], correct: "I" },
    { id: 2, text: "The teacher asked _____ to answer the question.", options: ["we", "us"], correct: "us" },
    { id: 3, text: "Mary and John are my friends. I often hang out with _____.", options: ["they", "them"], correct: "them" },
    { id: 4, text: "_____ is a really cute dog.", options: ["It", "Its"], correct: "It" },
    { id: 5, text: "Please give _____ that book.", options: ["she", "her"], correct: "her" },
];

const DAITU_Q2 = [
    { id: 1, text: 'Học sinh thưa thầy: "Dạ, [tụi em] đã làm xong bài tập rồi ạ."', correct: ["we"] },
    { id: 2, text: 'Nói về nhóm bạn đang chơi ngoài sân: "Anh thấy [bọn chúng] đang đá bóng không?"', correct: ["them"] },
    { id: 3, text: 'Sếp nói với nhân viên: "[Các em] cố gắng hoàn thành deadline nhé."', correct: ["you"] },
    { id: 4, text: 'Kể về chiếc xe máy mới mua: "Tôi rất thích [nó], đi rất êm."', correct: ["it"] },
    { id: 5, text: 'Nói về những đôi giày: "Tôi có 3 đôi, và [tụi nó] đều là màu đen."', correct: ["they"] },
    { id: 6, text: 'Kể về ông sếp khó tính: "[Ổng] lúc nào cũng nhăn nhó."', correct: ["he"] },
    { id: 7, text: 'Chỉ vào bà hàng xóm: "[Bả] mới mua xe mới kìa."', correct: ["she"] },
    { id: 8, text: 'Nói về một sự kiện bất ngờ: "[Chuyện đó] làm tôi sốc quá."', correct: ["it"] }
];

const SectionPracticeDaiTu = () => {
    const [ans1, setAns1] = useState({});
    const [showRes1, setShowRes1] = useState(false);

    const [ans2, setAns2] = useState({});
    const [showRes2, setShowRes2] = useState(false);

    return (
        <section className="mb-10 sm:mb-14">
        <div className="mb-6"><h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3"><span className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-900 text-white text-sm sm:text-base shrink-0 shadow-md">3</span> Bài tập thực hành</h2></div>

        {/* Bài tập 1 */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-6 sm:mb-8">
            <h3 className="text-lg font-bold text-slate-800 mb-2">A. Vị trí Chủ ngữ & Tân ngữ</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {DAITU_Q1.map((q) => (
                <div key={q.id} className="p-3 sm:p-4 bg-slate-50/70 hover:bg-slate-50 border border-slate-200 rounded-xl flex flex-col md:flex-row md:items-center gap-3 transition-colors">
                <div className="flex-1 text-sm sm:text-base font-medium text-slate-700"><span className="text-slate-400 mr-2">{q.id}.</span> {q.text.replace("_____", "______")}</div>
                <div className="flex gap-2 items-center">
                    {q.options.map(opt => {
                        const isSelected = ans1[q.id] === opt; const isCorrect = showRes1 && opt === q.correct; const isWrong = showRes1 && isSelected && opt !== q.correct;
                        let btnClass = "px-5 py-2 rounded-lg text-sm font-bold border transition-all duration-200 ";
                        if (!showRes1) btnClass += isSelected ? "bg-blue-600 text-white border-blue-600 shadow-md" : "bg-white text-slate-600 border-slate-300 hover:border-blue-400 hover:text-blue-600";
                        else if (isCorrect) btnClass += "bg-emerald-100 text-emerald-700 border-emerald-400 font-extrabold";
                        else if (isWrong) btnClass += "bg-red-100 text-red-700 border-red-400";
                        else btnClass += "bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed";
                        return <button key={opt} onClick={() => { if(!showRes1) setAns1({...ans1, [q.id]: opt}) }} className={btnClass}>{opt}</button>;
                    })}
                    {showRes1 && <div className="w-8 flex justify-center shrink-0">{ans1[q.id] === q.correct ? <span className="text-emerald-500 font-bold text-lg">✓</span> : <span className="text-red-500 font-bold text-lg">✗</span>}</div>}
                </div>
                </div>
            ))}
            </div>
            <div className="mt-5 flex gap-3">
            {!showRes1 ? <button onClick={() => setShowRes1(true)} disabled={Object.keys(ans1).length < DAITU_Q1.length} className="px-5 py-2 bg-slate-800 text-white rounded-xl text-sm font-semibold hover:bg-slate-900 disabled:bg-slate-300 transition-colors">Kiểm tra Phần A</button>
            : <button onClick={() => { setAns1({}); setShowRes1(false); }} className="px-5 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-200 border border-slate-200">Làm lại</button>}
            </div>
        </div>

        {/* Bài tập 2 */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm mb-6 sm:mb-8">
            <h3 className="text-lg font-bold text-slate-800 mb-2">B. "Dịch" đại từ đời thường</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mt-4">
            {DAITU_Q2.map((ctx) => {
                const parts = ctx.text.split(/\[(.*?)\]/);
                const userAnsClean = (ans2[ctx.id] || "").toLowerCase().trim();
                const isCorrect = ctx.correct.includes(userAnsClean);
                const isErr = ans2[`err_${ctx.id}`] === true; // trạng thái lỗi cục bộ

                return (
                <div key={ctx.id} className="p-3 sm:p-4 bg-orange-50/50 hover:bg-orange-50 border border-orange-100 rounded-xl flex flex-col md:flex-row md:items-center gap-3 transition-colors">
                    <div className="flex-1 text-sm sm:text-base text-slate-700 leading-relaxed"><span className="text-orange-300 font-bold mr-2">{ctx.id}.</span>{parts[0]}<span className="font-bold text-orange-700 bg-orange-100 border border-orange-200 px-1.5 py-0.5 mx-1 rounded">{parts[1]}</span>{parts[2]}</div>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <input 
                            type="text" 
                            className={`flex-1 md:flex-none md:w-32 py-2.5 sm:py-3 px-3 sm:px-4 rounded-xl border-2 text-base font-bold outline-none text-center transition-all ${
                                isCorrect || (showRes2 && isCorrect) 
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm' 
                                : isErr || (showRes2 && !isCorrect) 
                                ? 'border-red-500 bg-red-50 text-red-700 shadow-sm animate-shake' 
                                : 'border-orange-200 focus:border-orange-400 bg-white text-slate-800 focus:shadow-md'
                            }`} 
                            value={ans2[ctx.id] || ""} 
                            onChange={(e) => { 
                                if(!showRes2) setAns2({...ans2, [ctx.id]: e.target.value, [`err_${ctx.id}`]: false}) 
                            }} 
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !showRes2) {
                                    const clean = (ans2[ctx.id] || "").toLowerCase().trim();
                                    if (!ctx.correct.includes(clean) && clean !== '') {
                                        setAns2(prev => ({...prev, [`err_${ctx.id}`]: true}));
                                        setTimeout(() => setAns2(prev => ({...prev, [`err_${ctx.id}`]: false})), 500);
                                    }
                                }
                            }}
                            disabled={showRes2 || isCorrect} 
                            placeholder="" 
                        />
                        {(showRes2 || isCorrect) && <div className="shrink-0 w-24 text-sm">{isCorrect ? <span className="text-emerald-600 font-bold flex items-center gap-1.5 bg-emerald-50 px-2 py-1 rounded-md"><IconCheck size={16}/> Đúng</span> : <span className="text-red-600 font-bold bg-red-100 px-2 py-1 rounded-md flex items-center gap-1.5"><IconX size={16}/> {ctx.correct[0]}</span>}</div>}
                    </div>
                </div>
                );
            })}
            </div>
            <div className="mt-5 flex gap-3">
            {!showRes2 ? <button onClick={() => setShowRes2(true)} className="px-5 py-2 bg-slate-800 text-white rounded-xl text-sm font-semibold hover:bg-slate-900 transition-colors">Kiểm tra Phần B</button>
            : <button onClick={() => { setAns2({}); setShowRes2(false); }} className="px-5 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-200 border border-slate-200">Làm lại</button>}
            </div>
        </div>

        {/* Bài tập 3 - VSTEP */}
        <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4"><h3 className="text-lg font-bold text-slate-800">C. Ứng dụng VSTEP ESSAY</h3></div>
            <div className="p-5 sm:p-6 bg-white border border-slate-100 rounded-2xl font-serif text-base sm:text-[17px] leading-[2] text-slate-700 shadow-sm text-justify">
            <p className="indent-6 sm:indent-8 m-0">
                On the one hand, online shopping has many benefits. One advantage is that <InlinePronounInput expected="it" vietnamese="việc mua sắm trực tuyến" /> is very convenient. 
                People can buy things anytime and anywhere without leaving their homes, which is very helpful for those who are busy with work or study. 
                As a result, <InlinePronounInput expected="they" vietnamese="những người này" /> can save time and use <InlinePronounInput expected="it" vietnamese="thời gian" /> for other activities. 
                For example, a worker can shop in the evening instead of going to crowded stores. 
                Another advantage is that online shopping gives people more choices. Customers can look at many products from different shops and compare prices easily. 
                In addition, <InlinePronounInput expected="they" vietnamese="họ" /> can read reviews from other buyers before making a decision. 
                Therefore, <InlinePronounInput expected="they" vietnamese="họ" /> are more likely to choose suitable products at affordable prices.
            </p>
            </div>
        </div>
        </section>
    );
};

const LessonDaiTu = () => (
    <div className="animate-pop">
        <div className="mb-8 sm:mb-12 border-l-4 border-blue-600 pl-4 sm:pl-5">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">Đại Từ (Pronouns)</h1>
            <p className="text-base sm:text-lg text-slate-500 mt-2 font-medium">Học cách thay thế danh từ để câu văn gọn gàng, tự nhiên hơn và tránh lặp từ.</p>
        </div>
        <SectionTheoryDaiTu />
        <SectionPracticeDaiTu />
    </div>
);