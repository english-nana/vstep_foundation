"use strict";

function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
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
var LESSON_SECTIONS = {
  "Danh từ": [{
    id: "dt-position",
    label: "Vị trí"
  }, {
    id: "dt-definition",
    label: "Định nghĩa"
  }, {
    id: "dt-suffix",
    label: "Hậu tố"
  }, {
    id: "dt-countable",
    label: "Đếm được"
  }, {
    id: "dt-practice",
    label: "Bài tập"
  }],
  "Động từ": [{
    id: "verb-regular",
    label: "Động từ hành động"
  }, {
    id: "verb-tobe",
    label: "Động từ tobe"
  }, {
    id: "verb-modals",
    label: "Động từ khiếm khuyết"
  }, {
    id: "verb-passive",
    label: "Câu bị động"
  }],
  "Từ nối": [{
    id: "tu-noi-coordinating",
    label: "Kết hợp"
  }, {
    id: "tu-noi-subordinating",
    label: "Phụ thuộc"
  }, {
    id: "tu-noi-correlative",
    label: "Tương quan"
  }, {
    id: "tu-noi-linkers",
    label: "Chuyển ý"
  }, {
    id: "tu-noi-practice",
    label: "Bài tập"
  }],
  "Mệnh đề quan hệ": [{
    id: "mdqh-rules",
    label: "Cách dùng"
  }, {
    id: "mdqh-patterns",
    label: "6 cấu trúc"
  }, {
    id: "mdqh-phrases",
    label: "Ghép cụm"
  }, {
    id: "mdqh-sentences",
    label: "Viết câu"
  }]
};
var App = function App() {
  var _useState = useState("Danh từ"),
    _useState2 = _slicedToArray(_useState, 2),
    activeLesson = _useState2[0],
    setActiveLesson = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    activeSectionId = _useState4[0],
    setActiveSectionId = _useState4[1];
  var ActiveComponent = LESSON_REGISTRY[activeLesson];
  var currentIdx = ALL_MENU_ITEMS.findIndex(function (item) {
    return item.name === activeLesson;
  });
  var groupLabel = MENU_DATA.tuDon.some(function (item) {
    return item.name === activeLesson;
  }) ? "Từ & Cụm từ" : "Cấu trúc câu";
  var sectionItems = LESSON_SECTIONS[activeLesson] || [];
  useEffect(function () {
    if (sectionItems.length === 0) {
      setActiveSectionId("");
      return;
    }
    var updateActive = function updateActive() {
      var current = sectionItems[0].id;
      var _iterator = _createForOfIteratorHelper(sectionItems),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var sec = _step.value;
          var el = document.getElementById(sec.id);
          if (el && el.getBoundingClientRect().top <= 140) {
            current = sec.id;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      setActiveSectionId(current);
    };
    updateActive();
    window.addEventListener("scroll", updateActive, {
      passive: true
    });
    return function () {
      return window.removeEventListener("scroll", updateActive);
    };
  }, [activeLesson]);
  var jumpToSection = function jumpToSection(id) {
    var el = document.getElementById(id);
    if (!el) return;
    setActiveSectionId(id);
    el.scrollIntoView({
      behavior: "smooth",
      block: "start"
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
    className: "flex items-center gap-2.5 min-w-0 shrink-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] bg-[#f0eee8] border border-[#e6e3da] text-[#475569] text-[11px] font-bold uppercase tracking-wide shrink-0"
  }, groupLabel), /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-[15px] text-[#0f172a] truncate"
  }, activeLesson), currentIdx >= 0 && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b] shrink-0"
  }, currentIdx + 1, "/", ALL_MENU_ITEMS.length)), sectionItems.length > 0 && /*#__PURE__*/React.createElement("nav", {
    "aria-label": "\u0110i\u1EC1u h\u01B0\u1EDBng nhanh c\xE1c m\u1EE5c",
    className: "flex items-center gap-1 overflow-x-auto hide-scrollbar min-w-0 p-1 rounded-[8px] bg-[#f6f5f1] border border-[#e6e3da]"
  }, sectionItems.map(function (sec) {
    var isActive = activeSectionId === sec.id;
    return /*#__PURE__*/React.createElement("button", {
      key: sec.id,
      type: "button",
      onClick: function onClick() {
        return jumpToSection(sec.id);
      },
      className: "shrink-0 px-2.5 py-1 rounded-[6px] text-xs font-medium whitespace-nowrap transition-colors ".concat(isActive ? "bg-[#0f172a] text-white font-semibold" : "text-[#475569] hover:bg-[#f0eee8] hover:text-[#0f172a]")
    }, sec.label);
  }))), /*#__PURE__*/React.createElement("main", {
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