"use strict";

function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
var FormulaBoxGioiTu = function FormulaBoxGioiTu(_ref) {
  var formula = _ref.formula,
    note = _ref.note;
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-slate-800 text-white px-4 sm:px-5 py-2 sm:py-3 rounded-xl shadow-md inline-block border border-slate-700"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-mono text-base sm:text-lg font-bold tracking-wide text-amber-400"
  }, formula), note && /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-300 mt-1 opacity-80"
  }, note));
};

// Component hiển thị Ving với đuôi ing subscript
var Ving = function Ving() {
  return /*#__PURE__*/React.createElement(Fragment, null, "V", /*#__PURE__*/React.createElement("sub", {
    className: "text-[0.65em] font-bold align-sub ml-[1px]"
  }, "ing"));
};

// ==========================================
// KHỐI NỘI DUNG CHÍNH - MÔ ĐUN GIỚI TỪ
// ==========================================
var LessonGioiTu = function LessonGioiTu() {
  return /*#__PURE__*/React.createElement("div", {
    className: "animate-pop w-full"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-8 sm:mb-12 border-l-4 border-indigo-600 pl-4 sm:pl-5"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight"
  }, "Gi\u1EDBi T\u1EEB (Prepositions)"), /*#__PURE__*/React.createElement("p", {
    className: "text-base sm:text-lg text-slate-500 mt-2 font-medium"
  }, "C\xE1c t\u1EEB ng\u1EAFn d\xF9ng \u0111\u1EC3 n\u1ED1i danh t\u1EEB v\u1EDBi th\u1EDDi gian, n\u01A1i ch\u1ED1n v\xE0 c\xE1c th\xE0nh ph\u1EA7n kh\xE1c trong c\xE2u.")), /*#__PURE__*/React.createElement(SectionConcept, null), /*#__PURE__*/React.createElement(SectionCategories, null), /*#__PURE__*/React.createElement(SectionPracticePhrases, null));
};

// ------------------------------------------
// PHẦN 1: KHÁI NIỆM CƠ BẢN
// ------------------------------------------
var ConceptExample = function ConceptExample(_ref2) {
  var prep = _ref2.prep,
    noun = _ref2.noun,
    vn = _ref2.vn;
  return /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap sm:flex-nowrap items-center w-full p-3 sm:p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow gap-2 sm:gap-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 sm:w-20 shrink-0 font-black text-blue-600 bg-blue-50 px-2 py-1.5 sm:py-2 rounded-xl text-base sm:text-lg text-center"
  }, prep), /*#__PURE__*/React.createElement("div", {
    className: "w-8 sm:w-10 shrink-0 text-slate-300 font-bold text-lg sm:text-xl text-center"
  }, "+"), /*#__PURE__*/React.createElement("div", {
    className: "w-24 sm:w-32 shrink-0 font-bold text-amber-600 bg-amber-50 px-2 py-1.5 sm:py-2 rounded-xl text-base sm:text-lg text-center"
  }, noun), /*#__PURE__*/React.createElement("div", {
    className: "hidden sm:block w-px h-8 bg-slate-200 mx-3 sm:mx-4 shrink-0"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-slate-500 font-medium whitespace-nowrap w-full sm:w-auto mt-1 sm:mt-0 ml-1 sm:ml-0 text-sm sm:text-base"
  }, vn));
};
var SectionConcept = function SectionConcept() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mb-14 relative z-20"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-6"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black text-white text-base sm:text-lg shrink-0 shadow-md"
  }, "1"), "Kh\xE1i Ni\u1EC7m C\u01A1 B\u1EA3n"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-2 text-sm sm:text-lg font-medium ml-0 sm:ml-[52px]"
  }, "C\xE1ch d\xF9ng c\u1EE5m gi\u1EDBi t\u1EEB trong c\xE2u.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-[#f0f4f8] rounded-3xl p-5 sm:p-8 flex flex-col md:flex-row gap-6 md:gap-10 items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex-1 w-full max-w-sm mx-auto md:mx-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white px-5 py-5 sm:px-6 sm:py-6 rounded-2xl shadow-sm border border-slate-100 mb-5 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-bold text-slate-400 uppercase tracking-widest mb-3"
  }, "C\xF4ng th\u1EE9c sinh t\u1ED3n"), /*#__PURE__*/React.createElement("div", {
    className: "text-2xl sm:text-3xl font-black flex items-center justify-center gap-2 sm:gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-blue-600"
  }, "Prep"), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-300"
  }, "+"), /*#__PURE__*/React.createElement("span", {
    className: "text-amber-500"
  }, "Noun")), /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-medium text-slate-500 mt-3"
  }, "(Gi\u1EDBi t\u1EEB) + (Danh t\u1EEB / ", /*#__PURE__*/React.createElement(Ving, null), ")")), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-700 text-base sm:text-lg leading-relaxed font-medium text-justify"
  }, "Gi\u1EDBi t\u1EEB ", /*#__PURE__*/React.createElement("strong", {
    className: "text-red-600 font-bold"
  }, "kh\xF4ng bao gi\u1EDD"), " \u0111\u1EE9ng m\u1ED9t m\xECnh. Ph\xEDa sau n\xF3 lu\xF4n ph\u1EA3i c\xF5ng theo m\u1ED9t ", /*#__PURE__*/React.createElement("strong", {
    className: "bg-yellow-200 text-yellow-900 px-1.5 py-0.5 rounded whitespace-nowrap"
  }, "Danh t\u1EEB"), " ho\u1EB7c ", /*#__PURE__*/React.createElement("strong", {
    className: "bg-yellow-200 text-yellow-900 px-1.5 py-0.5 rounded whitespace-nowrap"
  }, "C\u1EE5m danh t\u1EEB"), ".")), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 w-full space-y-3 sm:space-y-4"
  }, /*#__PURE__*/React.createElement(ConceptExample, {
    prep: "in",
    noun: "the city",
    vn: "trong th\xE0nh ph\u1ED1"
  }), /*#__PURE__*/React.createElement(ConceptExample, {
    prep: "at",
    noun: "school",
    vn: "t\u1EA1i tr\u01B0\u1EDDng h\u1ECDc"
  }), /*#__PURE__*/React.createElement(ConceptExample, {
    prep: "with",
    noun: "friends",
    vn: "c\xF9ng v\u1EDBi b\u1EA1n b\xE8"
  }))));
};

// ------------------------------------------
// PHẦN 2: PHÂN LOẠI
// ------------------------------------------
var GT_CATEGORIES = [{
  id: 'place',
  icon: /*#__PURE__*/React.createElement(MapPin, null),
  title: "1. Nơi chốn (Place)",
  color: "blue",
  formula: "in / on / at + place",
  illustration: /*#__PURE__*/React.createElement("div", {
    className: "mt-3 mb-2 flex flex-wrap gap-2 items-center justify-around p-3 sm:p-4 bg-blue-50/50 rounded-xl border border-blue-100 shadow-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 sm:w-12 sm:h-12 border-2 border-blue-400 rounded-lg flex items-center justify-center bg-white shadow-sm relative"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-3 h-3 bg-blue-500 rounded-full"
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] sm:text-[11px] font-black mt-2 text-blue-800 tracking-widest"
  }, "IN")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 sm:w-12 sm:h-12 border-b-4 border-blue-400 flex items-end justify-center pb-1.5 bg-white shadow-sm rounded-t-lg relative"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-3 h-3 bg-blue-500 rounded-full"
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] sm:text-[11px] font-black mt-2 text-blue-800 tracking-widest"
  }, "ON")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white rounded-full shadow-sm border border-blue-200 relative"
  }, /*#__PURE__*/React.createElement(MapPin, {
    className: "text-blue-500 w-5 h-5 sm:w-6 sm:h-6"
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] sm:text-[11px] font-black mt-2 text-blue-800 tracking-widest"
  }, "AT")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white rounded-lg shadow-sm border border-blue-200 relative gap-1.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-3 h-3 bg-slate-300 rounded-sm"
  }), /*#__PURE__*/React.createElement("div", {
    className: "w-3 h-3 bg-blue-500 rounded-full"
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] sm:text-[11px] font-black mt-2 text-blue-800 tracking-widest"
  }, "NEAR"))),
  tips: [{
    t: "in",
    d: "không gian bao quanh (in a room, in an office)"
  }, {
    t: "on",
    d: "trên bề mặt (on the table)"
  }, {
    t: "at",
    d: "điểm nhỏ (at school, at home)"
  }, {
    t: "near / close to",
    d: "gần nơi nào đó (near the park)"
  }],
  examples: [{
    en: "Many people work <span class='highlight-prep'>in</span> <span class='highlight-noun'>an office</span>.",
    vn: "Nhiều người làm việc trong văn phòng."
  }, {
    en: "Students study <span class='highlight-prep'>at</span> <span class='highlight-noun'>school</span>.",
    vn: "Học sinh học tại trường."
  }, {
    en: "The book is <span class='highlight-prep'>on</span> <span class='highlight-noun'>the table</span>.",
    vn: "Quyển sách ở trên bàn."
  }, {
    en: "The hospital is <span class='highlight-prep'>close to</span> <span class='highlight-noun'>my house</span>.",
    vn: "Bệnh viện ở gần nhà tôi."
  }, {
    en: "Please wait <span class='highlight-prep'>outside</span> <span class='highlight-noun'>the office</span>.",
    vn: "Vui lòng đợi bên ngoài văn phòng."
  }, {
    en: "They travel <span class='highlight-prep'>around</span> <span class='highlight-noun'>the world</span>.",
    vn: "Họ đi du lịch vòng quanh thế giới."
  }]
}, {
  id: 'time',
  icon: /*#__PURE__*/React.createElement(Clock, null),
  title: "2. Thời gian (Time)",
  color: "emerald",
  formula: "in / on / at + time",
  tips: [{
    t: "in",
    d: "khoảng thời gian dài (in the past, in recent years)"
  }, {
    t: "on",
    d: "ngày cụ thể (on Monday)"
  }, {
    t: "at",
    d: "thời điểm cụ thể (at 8 AM)"
  }, {
    t: "for",
    d: "khoảng kéo dài (for a long time)"
  }, {
    t: "since",
    d: "từ mốc quá khứ (since 2010)"
  }, {
    t: "during",
    d: "trong suốt (during the meeting)"
  }, {
    t: "until",
    d: "cho đến khi (until tomorrow)"
  }, {
    t: "before / after",
    d: "trước / sau (after dinner)"
  }],
  examples: [{
    en: "We lived there <span class='highlight-prep'>in</span> <span class='highlight-noun'>2018</span>.",
    vn: "Chúng tôi sống ở đó năm 2018."
  }, {
    en: "We will meet <span class='highlight-prep'>on</span> <span class='highlight-noun'>Monday</span>.",
    vn: "Chúng ta sẽ gặp nhau vào thứ Hai."
  }, {
    en: "The class starts <span class='highlight-prep'>at</span> <span class='highlight-noun'>8 AM</span>.",
    vn: "Lớp học bắt đầu lúc 8 giờ sáng."
  }, {
    en: "They've been waiting <span class='highlight-prep'>for</span> <span class='highlight-noun'>a long time</span>.",
    vn: "Họ đã chờ đợi khá lâu rồi."
  }, {
    en: "He has worked here <span class='highlight-prep'>since</span> <span class='highlight-noun'>2020</span>.",
    vn: "Anh ấy đã làm việc ở đây từ năm 2020."
  }, {
    en: "Please turn off your phone <span class='highlight-prep'>during</span> <span class='highlight-noun'>the exam</span>.",
    vn: "Vui lòng tắt điện thoại trong suốt bài thi."
  }, {
    en: "The store will be closed <span class='highlight-prep'>until</span> <span class='highlight-noun'>tomorrow</span>.",
    vn: "Cửa hàng sẽ đóng cửa cho đến ngày mai."
  }]
}, {
  id: 'method',
  icon: /*#__PURE__*/React.createElement(Settings, null),
  title: "3. Cách thức (Method)",
  color: "amber",
  formula: [/*#__PURE__*/React.createElement(Fragment, {
    key: "1"
  }, "by + ", /*#__PURE__*/React.createElement(Ving, null)), "through + N"],
  tips: [{
    t: /*#__PURE__*/React.createElement(Fragment, null, "by ", /*#__PURE__*/React.createElement(Ving, null)),
    d: "bằng cách làm gì đó"
  }, {
    t: "through N",
    d: "thông qua cái gì đó"
  }],
  examples: [{
    en: "We stay in touch <span class='highlight-prep'>through</span> <span class='highlight-noun'>messages</span>.",
    vn: "Chúng tôi giữ liên lạc qua tin nhắn."
  }, {
    en: "We learn English <span class='highlight-prep'>by</span> <span class='highlight-noun'>practicing every day</span>.",
    vn: "Chúng ta học tiếng Anh bằng cách luyện tập mỗi ngày."
  }, {
    en: "You can find it <span class='highlight-prep'>on</span> <span class='highlight-noun'>the Internet</span>.",
    vn: "Bạn có thể tìm thấy nó trên mạng Internet."
  }]
}, {
  id: 'relationship',
  icon: /*#__PURE__*/React.createElement(Users, null),
  title: "4. Mối quan hệ",
  color: "purple",
  formula: "with + person",
  tips: [{
    t: "with",
    d: "cùng với (ai đó/cái gì)"
  }],
  examples: [{
    en: "They study <span class='highlight-prep'>with</span> <span class='highlight-noun'>friends and family</span>.",
    vn: "Họ học cùng với bạn bè và gia đình."
  }, {
    en: "Students should talk <span class='highlight-prep'>with</span> <span class='highlight-noun'>their classmates</span>.",
    vn: "Học sinh nên trò chuyện cùng các bạn cùng lớp."
  }, {
    en: "She is arguing <span class='highlight-prep'>with</span> <span class='highlight-noun'>her brother</span>.",
    vn: "Cô ấy đang cãi nhau với anh trai."
  }]
}, {
  id: 'contrast',
  icon: /*#__PURE__*/React.createElement(Repeat, null),
  title: "5. Thay thế / Tương phản",
  color: "rose",
  formula: /*#__PURE__*/React.createElement(Fragment, null, "instead of / rather than + ", /*#__PURE__*/React.createElement(Ving, null), " / N"),
  tips: [{
    t: "instead of",
    d: /*#__PURE__*/React.createElement(Fragment, null, "thay v\xEC l\xE0m vi\u1EC7c n\xE0y (", /*#__PURE__*/React.createElement(Ving, null), ") th\xEC l\xE0m vi\u1EC7c kia")
  }, {
    t: "rather than",
    d: "hơn là / thay vì"
  }],
  examples: [{
    en: "<span class='highlight-prep'>Instead of</span> <span class='highlight-noun'>studying</span>, they played games.",
    vn: "Thay vì học bài, họ lại chơi game."
  }, {
    en: "We drank tea <span class='highlight-prep'>instead of</span> <span class='highlight-noun'>coffee</span>.",
    vn: "Chúng tôi đã uống trà thay vì cà phê."
  }, {
    en: "We should help <span class='highlight-prep'>rather than</span> <span class='highlight-noun'>complain</span>.",
    vn: "Chúng ta nên giúp đỡ thay vì phàn nàn."
  }]
}];
var GT_THEME_COLORS = {
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-800',
    icon: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-800'
  },
  emerald: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-800',
    icon: 'text-emerald-600',
    badge: 'bg-emerald-100 text-emerald-800'
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-800',
    icon: 'text-amber-600',
    badge: 'bg-amber-100 text-amber-800'
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-800',
    icon: 'text-purple-600',
    badge: 'bg-purple-100 text-purple-800'
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-800',
    icon: 'text-rose-600',
    badge: 'bg-rose-100 text-rose-800'
  }
};
var SectionCategories = function SectionCategories() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mb-14 relative z-20"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-6"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black text-white text-base sm:text-lg shrink-0 shadow-md"
  }, "2"), "B\u1EA3ng T\xF3m T\u1EAFt Ph\xE2n Lo\u1EA1i"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-2 text-sm sm:text-lg font-medium ml-0 sm:ml-[52px]"
  }, "H\u1EC7 th\u1ED1ng h\xF3a c\xE1c gi\u1EDBi t\u1EEB th\xF4ng d\u1EE5ng nh\u1EA5t theo t\u1EEBng m\u1EE5c \u0111\xEDch s\u1EED d\u1EE5ng.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-8"
  }, GT_CATEGORIES.map(function (cat, idx) {
    var t = GT_THEME_COLORS[cat.color];
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "bg-white rounded-2xl border-2 ".concat(t.border, " shadow-sm overflow-hidden flex flex-col transition-all hover:shadow-md ").concat(cat.id === 'contrast' ? 'md:col-span-2' : '')
    }, /*#__PURE__*/React.createElement("div", {
      className: "".concat(t.bg, " p-3 sm:p-4 border-b ").concat(t.border, " flex items-center gap-3")
    }, /*#__PURE__*/React.createElement("div", {
      className: "".concat(t.icon, " bg-white p-2 rounded-lg shadow-sm")
    }, /*#__PURE__*/React.createElement("div", {
      className: "scale-90 sm:scale-100"
    }, cat.icon)), /*#__PURE__*/React.createElement("h3", {
      className: "font-bold text-base sm:text-lg ".concat(t.text)
    }, cat.title)), /*#__PURE__*/React.createElement("div", {
      className: "p-4 flex-1 flex flex-col"
    }, /*#__PURE__*/React.createElement("div", {
      className: "mb-4 flex flex-wrap gap-2 ".concat(cat.id === 'contrast' ? 'justify-center' : '')
    }, Array.isArray(cat.formula) ? cat.formula.map(function (f, i) {
      return /*#__PURE__*/React.createElement(FormulaBoxGioiTu, {
        key: i,
        formula: f
      });
    }) : /*#__PURE__*/React.createElement(FormulaBoxGioiTu, {
      formula: cat.formula
    })), /*#__PURE__*/React.createElement("div", {
      className: "mb-4 flex flex-wrap gap-2 ".concat(cat.id === 'contrast' ? 'justify-center' : '')
    }, cat.tips.map(function (tip, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        className: "text-xs font-semibold px-2 sm:px-2.5 py-1.5 rounded-lg border ".concat(t.border, " bg-slate-50 flex items-center gap-1.5")
      }, /*#__PURE__*/React.createElement("span", {
        className: t.badge + ' px-1.5 py-0.5 rounded whitespace-nowrap'
      }, tip.t), /*#__PURE__*/React.createElement("span", {
        className: "text-slate-600"
      }, tip.d));
    })), cat.illustration && cat.illustration, /*#__PURE__*/React.createElement("div", {
      className: "mt-auto pt-4 border-t border-slate-100 bg-slate-50/50 p-3 rounded-xl space-y-2"
    }, cat.examples.map(function (ex, i) {
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        className: "w-full"
      }, cat.id === 'contrast' ? /*#__PURE__*/React.createElement(ClickableSentenceInline, {
        en: ex.en,
        vn: ex.vn
      }) : /*#__PURE__*/React.createElement(ClickableSentence, {
        en: ex.en,
        vn: ex.vn
      }));
    }))));
  })), /*#__PURE__*/React.createElement("div", {
    className: "bg-rose-50 border-2 border-rose-200 rounded-2xl p-4 sm:p-7 shadow-sm relative"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute top-0 right-0 p-4 opacity-10 pointer-events-none"
  }, /*#__PURE__*/React.createElement(HelpCircle, {
    className: "w-16 h-16 sm:w-24 sm:h-24 text-rose-500"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "text-lg sm:text-xl font-extrabold text-rose-800 mb-3 sm:mb-4 flex items-center gap-2 relative z-10"
  }, /*#__PURE__*/React.createElement(HelpCircle, {
    className: "w-5 h-5 sm:w-6 sm:h-6 shrink-0"
  }), "\u0110\u1EB7c bi\u1EC7t ch\xFA \xFD: Nh\xF3m Nguy\xEAn nh\xE2n (Cause)"), /*#__PURE__*/React.createElement("p", {
    className: "text-rose-900/80 mb-5 relative z-10 font-medium text-sm sm:text-base"
  }, "H\u1ECDc sinh r\u1EA5t hay nh\u1EA7m l\u1EABn gi\u1EEFa T\u1EEB n\u1ED1i (Because) v\xE0 Gi\u1EDBi t\u1EEB (Because of). H\xE3y nh\u1EDB c\xF4ng th\u1EE9c sinh t\u1ED3n:"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 relative z-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-white p-4 rounded-xl border border-rose-200 shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-slate-400 text-xs uppercase tracking-wider mb-2"
  }, "D\xF9ng Li\xEAn T\u1EEB"), /*#__PURE__*/React.createElement("div", {
    className: "text-base sm:text-lg font-black text-slate-800 mb-3 border-b pb-2"
  }, "Because + ", /*#__PURE__*/React.createElement("span", {
    className: "text-blue-600"
  }, "S + V")), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-600"
  }, "I stayed home ", /*#__PURE__*/React.createElement("strong", {
    className: "text-slate-900"
  }, "because"), " ", /*#__PURE__*/React.createElement("span", {
    className: "text-blue-600 border-b border-dashed border-blue-300"
  }, "it rained heavily"), "."), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 mt-1"
  }, "(Theo sau l\xE0 1 m\u1EC7nh \u0111\u1EC1 c\xF3 Ch\u1EE7 ng\u1EEF + \u0110\u1ED9ng t\u1EEB)")), /*#__PURE__*/React.createElement("div", {
    className: "bg-rose-100 p-4 rounded-xl border border-rose-300 shadow-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold text-rose-500 text-xs uppercase tracking-wider mb-2"
  }, "D\xF9ng Gi\u1EDBi T\u1EEB"), /*#__PURE__*/React.createElement("div", {
    className: "text-base sm:text-lg font-black text-rose-900 mb-3 border-b border-rose-200 pb-2"
  }, "Because of + ", /*#__PURE__*/React.createElement("span", {
    className: "text-amber-600"
  }, "Noun")), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-rose-900"
  }, "I stayed home ", /*#__PURE__*/React.createElement("strong", {
    className: "text-rose-700"
  }, "because of"), " ", /*#__PURE__*/React.createElement("span", {
    className: "text-amber-600 border-b border-dashed border-amber-400 font-bold"
  }, "the heavy rain"), "."), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-rose-700/70 mt-1"
  }, "(Theo sau CH\u1EC8 L\xC0 c\u1EE5m danh t\u1EEB)")))));
};

// ------------------------------------------
// PHẦN 3: BÀI TẬP DỊCH CỤM TỪ (THỰC HÀNH MỚI)
// ------------------------------------------
var PhraseInput = function PhraseInput(_ref3) {
  var item = _ref3.item;
  var _useState = useState(''),
    _useState2 = _slicedToArray(_useState, 2),
    val = _useState2[0],
    setVal = _useState2[1];
  var _useState3 = useState('idle'),
    _useState4 = _slicedToArray(_useState3, 2),
    status = _useState4[0],
    setStatus = _useState4[1]; // 'idle', 'correct', 'error'
  var textareaRef = useRef(null);

  // Normalize user input
  var cleanUser = val.trim().toLowerCase().replace(/\s+/g, ' ');

  // Build valid answers list
  var validAnswers = [item.en.trim().toLowerCase().replace(/\s+/g, ' ')];
  if (item.acceptedAnswers) {
    var alt = item.acceptedAnswers.map(function (a) {
      return a.trim().toLowerCase().replace(/\s+/g, ' ');
    });
    validAnswers = [].concat(_toConsumableArray(validAnswers), _toConsumableArray(alt));
  }
  var isMatch = status === 'correct';

  // Tự động co giãn chiều cao của Textarea khi nội dung thay đổi
  useEffect(function () {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 4 + 'px';
    }
  }, [val, status]);
  var handleKeyDown = function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault(); // Ngăn không cho tạo dòng mới khi nhấn Enter
      if (validAnswers.includes(cleanUser)) {
        setStatus('correct');
      } else if (cleanUser !== '') {
        setStatus('error');
        setTimeout(function () {
          return setStatus('idle');
        }, 500); // Tắt hiệu ứng lỗi sau 0.5s
      }
    }
  };
  var handleChange = function handleChange(e) {
    setVal(e.target.value);
    if (status !== 'idle') setStatus('idle');
  };
  var containerClass = 'bg-slate-50 border-slate-200';
  var inputClass = 'border-slate-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-white';
  if (isMatch) {
    containerClass = 'bg-emerald-50 border-emerald-300 shadow-sm';
    inputClass = 'border-emerald-400 bg-emerald-100/50 text-emerald-800 font-bold';
  } else if (status === 'error') {
    inputClass = 'border-red-500 bg-red-50 text-red-800 font-bold animate-shake';
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 transition-colors ".concat(containerClass)
  }, /*#__PURE__*/React.createElement("div", {
    className: "sm:w-1/2 text-sm sm:text-base font-medium text-slate-700"
  }, item.vn), /*#__PURE__*/React.createElement("div", {
    className: "sm:w-1/2 relative flex items-center"
  }, /*#__PURE__*/React.createElement("textarea", {
    ref: textareaRef,
    rows: 1,
    value: val,
    onChange: handleChange,
    onKeyDown: handleKeyDown,
    placeholder: "",
    className: "w-full py-3 px-4 pr-10 rounded-xl border-2 outline-none text-sm sm:text-base transition-colors resize-none overflow-hidden leading-relaxed ".concat(inputClass),
    readOnly: isMatch
  }), isMatch && /*#__PURE__*/React.createElement("div", {
    className: "absolute right-3 top-0 bottom-0 flex items-center justify-center text-emerald-500 font-bold animate-pop pointer-events-none"
  }, /*#__PURE__*/React.createElement(CheckCircle2, {
    className: "w-5 h-5"
  }))));
};
var GT_PHRASE_GROUPS = [{
  title: "📍 Nhóm Nơi Chốn",
  items: [{
    vn: "ở nhà",
    en: "at home"
  }, {
    vn: "ở nơi làm việc",
    en: "at work",
    acceptedAnswers: ["at work", "in the workplace"]
  }, {
    vn: "tại trường học",
    en: "at school"
  }, {
    vn: "trong các thành phố lớn",
    en: "in big cities"
  }, {
    vn: "trong lớp học",
    en: "in class",
    acceptedAnswers: ["in class", "in the classroom"]
  }, {
    vn: "bên ngoài văn phòng",
    en: "outside the office"
  }, {
    vn: "bên trong văn phòng",
    en: "inside the office",
    acceptedAnswers: ["inside the office", "in the office"]
  }, {
    vn: "vòng quanh thế giới",
    en: "around the world"
  }]
}, {
  title: "⏱ Nhóm Thời Gian",
  items: [{
    vn: "trong quá khứ",
    en: "in the past"
  }, {
    vn: "bất cứ lúc nào",
    en: "at any time"
  }, {
    vn: "vào ban ngày",
    en: "during the day",
    acceptedAnswers: ["during the day", "during the daytime"]
  }, {
    vn: "trong một thời gian dài",
    en: "for a long time"
  }, {
    vn: "trong những năm gần đây",
    en: "in recent years"
  }]
}, {
  title: "🎯 Nhóm Nguyên Nhân & Cách Thức",
  items: [{
    vn: "vì trời mưa",
    en: "because of the rain"
  }, {
    vn: "qua email",
    en: "through emails"
  }, {
    vn: "qua các cuộc họp online",
    en: "through online meetings"
  }, {
    vn: "trên mạng Internet",
    en: "on the Internet"
  }, {
    vn: "bằng cách xem video",
    en: "by watching videos"
  }, {
    vn: "bằng cách luyện tập mỗi ngày",
    en: "by practicing every day"
  }]
}, {
  title: "🤝 Nhóm Mối Quan Hệ & Tương Phản",
  items: [{
    vn: "với nhau",
    en: "with each other"
  }, {
    vn: "với bạn bè và gia đình",
    en: "with friends and family"
  }, {
    vn: "với giáo viên",
    en: "with teachers"
  }, {
    vn: "với bạn cùng lớp",
    en: "with classmates",
    acceptedAnswers: ["with classmates", "with their classmates", "with their peers"]
  }, {
    vn: "với những người khác",
    en: "with others",
    acceptedAnswers: ["with others", "with other people"]
  }, {
    vn: "thay vì học bài",
    en: "instead of studying",
    acceptedAnswers: ["instead of studying", "rather than studying"]
  }, {
    vn: "thay vì phàn nàn",
    en: "instead of complaining",
    acceptedAnswers: ["instead of complaining", "rather than complaining"]
  }]
}];
var SectionPracticePhrases = function SectionPracticePhrases() {
  return /*#__PURE__*/React.createElement("section", {
    className: "mb-14 relative z-20"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-6"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black text-white text-base sm:text-lg shrink-0 shadow-md"
  }, "3"), "Th\u1EED Th\xE1ch G\xF5 C\u1EE5m T\u1EEB"), /*#__PURE__*/React.createElement("p", {
    className: "text-slate-600 mt-2 text-sm sm:text-lg font-medium ml-0 sm:ml-[52px]"
  }, "Luy\u1EC7n ghi nh\u1EDB 25 c\u1EE5m gi\u1EDBi t\u1EEB th\u01B0\u1EDDng d\xF9ng khi vi\u1EBFt ti\u1EBFng Anh.")), /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-3xl p-4 sm:p-8 shadow-sm border border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm sm:text-base text-slate-500"
  }, "H\xE3y nh\u1EADp ti\u1EBFng Anh t\u01B0\u01A1ng \u1EE9ng v\xE0o \xF4 tr\u1ED1ng. N\u1EBFu \u0111\xFAng, \xF4 s\u1EBD t\u1EF1 \u0111\u1ED9ng \u0111\u1ED5i m\xE0u xanh.")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-8"
  }, GT_PHRASE_GROUPS.map(function (group, gIdx) {
    return /*#__PURE__*/React.createElement("div", {
      key: gIdx
    }, /*#__PURE__*/React.createElement("h3", {
      className: "font-bold text-slate-800 text-lg mb-4 border-b border-slate-100 pb-2"
    }, group.title), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4"
    }, group.items.map(function (item, iIdx) {
      return /*#__PURE__*/React.createElement(PhraseInput, {
        key: iIdx,
        item: item
      });
    })));
  }))));
};
