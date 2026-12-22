"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// BỘ ĐỊNH TUYẾN - Nối tên trên Menu với tên File Component
var LESSON_REGISTRY = {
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
var ComingSoon = function ComingSoon(_ref) {
  var lesson = _ref.lesson;
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] flex flex-col items-center justify-center py-16 px-4 text-center shadow-[0_1px_2px_rgba(15,23,42,0.05)] animate-pop"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-14 h-14 bg-[#f0eee8] text-[#64748b] rounded-[10px] flex items-center justify-center mb-4 border border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 18v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4.93 4.93l2.83 2.83"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16.24 16.24l2.83 2.83"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12h4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18 12h4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4.93 19.07l2.83-2.83"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16.24 7.76l2.83-2.83"
  }))), /*#__PURE__*/React.createElement("h2", {
    className: "text-xl font-bold text-[#0f172a] mb-2"
  }, "B\xE0i h\u1ECDc ", /*#__PURE__*/React.createElement("span", {
    className: "text-[#2563eb]"
  }, "\"", lesson, "\""), " \u0111ang \u0111\u01B0\u1EE3c c\u1EADp nh\u1EADt"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-[#475569] max-w-md"
  }, "N\u1ED9i dung \u0111ang \u0111\u01B0\u1EE3c bi\xEAn so\u1EA1n. Vui l\xF2ng ch\u1ECDn b\xE0i h\u1ECDc kh\xE1c trong danh m\u1EE5c."));
};
var App = function App() {
  var _useState = useState("Danh từ"),
    _useState2 = _slicedToArray(_useState, 2),
    activeLesson = _useState2[0],
    setActiveLesson = _useState2[1];
  var ActiveComponent = LESSON_REGISTRY[activeLesson];
  var currentIdx = ALL_MENU_ITEMS.findIndex(function (item) {
    return item.name === activeLesson;
  });
  var prevLesson = currentIdx > 0 ? ALL_MENU_ITEMS[currentIdx - 1].name : null;
  var nextLesson = currentIdx >= 0 && currentIdx < ALL_MENU_ITEMS.length - 1 ? ALL_MENU_ITEMS[currentIdx + 1].name : null;
  var groupLabel = MENU_DATA.tuDon.some(function (item) {
    return item.name === activeLesson;
  }) ? "Từ & Cụm từ" : "Cấu trúc câu";
  var goToLesson = function goToLesson(name) {
    if (!name) return;
    setActiveLesson(name);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen flex flex-col md:flex-row bg-[#f6f5f1] text-[#0f172a]"
  }, /*#__PURE__*/React.createElement(Header, {
    activePage: activeLesson,
    setActivePage: setActiveLesson
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 min-w-0 flex flex-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hidden md:flex sticky top-0 z-20 h-[60px] bg-[#fdfcfa] border-b border-[#e6e3da] px-6 lg:px-8 items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5 min-w-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] bg-[#0f172a] text-white text-[11px] font-bold uppercase tracking-wide shrink-0"
  }, groupLabel), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-[15px] text-[#0f172a] truncate"
  }, activeLesson), currentIdx >= 0 && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b] shrink-0"
  }, currentIdx + 1, "/", ALL_MENU_ITEMS.length)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return goToLesson(prevLesson);
    },
    disabled: !prevLesson,
    className: "px-3 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#0f172a] text-xs font-medium hover:bg-[#f0eee8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
  }, "\u2190 B\xE0i tr\u01B0\u1EDBc"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return goToLesson(nextLesson);
    },
    disabled: !nextLesson,
    className: "px-3 py-1.5 rounded-[7px] border border-[#2563eb] bg-[#2563eb] text-white text-xs font-medium hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
  }, "B\xE0i ti\u1EBFp \u2192"))), /*#__PURE__*/React.createElement("main", {
    id: "app-main",
    className: "flex-1 min-w-0 w-full px-3 sm:px-6 lg:px-8 py-5 sm:py-6 pb-16 overflow-x-clip"
  }, /*#__PURE__*/React.createElement("div", {
    className: "app-shell"
  }, ActiveComponent ? /*#__PURE__*/React.createElement(ActiveComponent, null) : /*#__PURE__*/React.createElement(ComingSoon, {
    lesson: activeLesson
  })))));
};
var root = ReactDOM.createRoot(document.getElementById('root'));
root.render(/*#__PURE__*/React.createElement(App, null));