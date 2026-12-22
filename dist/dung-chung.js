"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
// Khai báo React
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef,
  Fragment = _React.Fragment;

// --- 1. HỆ THỐNG ICONS ---
var IconInfo = function IconInfo(_ref) {
  var _ref$size = _ref.size,
    size = _ref$size === void 0 ? 20 : _ref$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 16v-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8h.01"
  }));
};
var IconCheck = function IconCheck(_ref2) {
  var _ref2$size = _ref2.size,
    size = _ref2$size === void 0 ? 16 : _ref2$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 12 2 2 4-4"
  }));
};
var IconX = function IconX(_ref3) {
  var _ref3$size = _ref3.size,
    size = _ref3$size === void 0 ? 16 : _ref3$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m15 9-6 6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 9 6 6"
  }));
};
var IconRefresh = function IconRefresh(_ref4) {
  var _ref4$size = _ref4.size,
    size = _ref4$size === void 0 ? 16 : _ref4$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 3v5h5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 21h5v-5"
  }));
};
var IconGamepad = function IconGamepad(_ref5) {
  var _ref5$size = _ref5.size,
    size = _ref5$size === void 0 ? 20 : _ref5$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "6",
    x2: "10",
    y1: "12",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    x2: "8",
    y1: "10",
    y2: "14"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "15",
    x2: "15.01",
    y1: "13",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "18",
    x2: "18.01",
    y1: "11",
    y2: "11"
  }), /*#__PURE__*/React.createElement("rect", {
    width: "20",
    height: "12",
    x: "2",
    y: "6",
    rx: "2"
  }));
};
var Activity = function Activity(_ref6) {
  var _ref6$size = _ref6.size,
    size = _ref6$size === void 0 ? 20 : _ref6$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 12h-4l-3 9L9 3l-3 9H2"
  }));
};
var Zap = function Zap(_ref7) {
  var _ref7$size = _ref7.size,
    size = _ref7$size === void 0 ? 20 : _ref7$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M13 2L3 14h9l-1 8 10-12h-9l1-8z"
  }));
};
var Layers = function Layers(_ref8) {
  var _ref8$size = _ref8.size,
    size = _ref8$size === void 0 ? 20 : _ref8$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m2.6 10.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m2.6 14.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9"
  }));
};
var ArrowRight = function ArrowRight(_ref9) {
  var _ref9$size = _ref9.size,
    size = _ref9$size === void 0 ? 20 : _ref9$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 5 7 7-7 7"
  }));
};
var MapPin = function MapPin(_ref0) {
  var _ref0$size = _ref0.size,
    size = _ref0$size === void 0 ? 20 : _ref0$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  }));
};
var Clock = function Clock(_ref1) {
  var _ref1$size = _ref1.size,
    size = _ref1$size === void 0 ? 20 : _ref1$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 6v6l4 2"
  }));
};
var Settings = function Settings(_ref10) {
  var _ref10$size = _ref10.size,
    size = _ref10$size === void 0 ? 20 : _ref10$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12.22 2h-.44a2 2 0 0 0-2 2l-.05.1a2 2 0 0 1-2.81.8l-.12-.07a2 2 0 0 0-2.71.53l-.22.39a2 2 0 0 0 .53 2.71l.1.07a2 2 0 0 1 .8 2.81l-.07.12a2 2 0 0 0 .53 2.71l.22.39a2 2 0 0 0 2.71-.53l.07-.1a2 2 0 0 1 2.81-.8l.12.07a2 2 0 0 0 2.71-.53l.22-.39a2 2 0 0 0-.53-2.71l-.1-.07a2 2 0 0 1-.8-2.81l.07-.12a2 2 0 0 0-.53-2.71l-.22-.39a2 2 0 0 0-2.71.53Z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }));
};
var Users = function Users(_ref11) {
  var _ref11$size = _ref11.size,
    size = _ref11$size === void 0 ? 20 : _ref11$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "7",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75"
  }));
};
var Repeat = function Repeat(_ref12) {
  var _ref12$size = _ref12.size,
    size = _ref12$size === void 0 ? 20 : _ref12$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m17 2 4 4-4 4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 11V9a4 4 0 0 1 4-4h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m7 22-4-4 4-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 13v2a4 4 0 0 1-4 4H3"
  }));
};
var HelpCircle = function HelpCircle(_ref13) {
  var _ref13$size = _ref13.size,
    size = _ref13$size === void 0 ? 20 : _ref13$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    x2: "12.01",
    y1: "17",
    y2: "17"
  }));
};
var CheckCircle2 = function CheckCircle2(_ref14) {
  var _ref14$size = _ref14.size,
    size = _ref14$size === void 0 ? 20 : _ref14$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 12 2 2 4-4"
  }));
};
var XCircle = function XCircle(_ref15) {
  var _ref15$size = _ref15.size,
    size = _ref15$size === void 0 ? 20 : _ref15$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m15 9-6 6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 9 6 6"
  }));
};
var ChevronDown = function ChevronDown(_ref16) {
  var _ref16$size = _ref16.size,
    size = _ref16$size === void 0 ? 20 : _ref16$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  }));
};
var ChevronUp = function ChevronUp(_ref17) {
  var _ref17$size = _ref17.size,
    size = _ref17$size === void 0 ? 20 : _ref17$size;
  return /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m18 15-6-6-6 6"
  }));
};
var AlertTriangle = function AlertTriangle(_ref18) {
  var _ref18$size = _ref18.size,
    size = _ref18$size === void 0 ? 20 : _ref18$size,
    _ref18$className = _ref18.className,
    className = _ref18$className === void 0 ? "" : _ref18$className;
  return /*#__PURE__*/React.createElement("svg", {
    className: className,
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "9",
    x2: "12",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "17",
    x2: "12.01",
    y2: "17"
  }));
};
var ShieldAlert = function ShieldAlert(_ref19) {
  var _ref19$size = _ref19.size,
    size = _ref19$size === void 0 ? 20 : _ref19$size,
    _ref19$className = _ref19.className,
    className = _ref19$className === void 0 ? "" : _ref19$className;
  return /*#__PURE__*/React.createElement("svg", {
    className: className,
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 16h.01"
  }));
};

// --- 2. DỮ LIỆU MENU MỚI ---
var MENU_DATA = {
  tuDon: [{
    name: "Danh từ"
  }, {
    name: "Cụm Danh Từ"
  }, {
    name: "Đại từ"
  }, {
    name: "Động từ"
  }, {
    name: "Tính từ"
  }, {
    name: "Trạng từ"
  }, {
    name: "Giới từ"
  }, {
    name: "Từ nối"
  }],
  cau: [{
    name: "Câu đơn"
  }, {
    name: "Câu ghép"
  }, {
    name: "Câu phức"
  }, {
    name: "Mệnh đề quan hệ"
  }]
};
var ALL_MENU_ITEMS = [].concat(_toConsumableArray(MENU_DATA.tuDon), _toConsumableArray(MENU_DATA.cau));

// --- 3. SIDEBAR TRÁI & HEADER MOBILE ---
var Header = function Header(_ref20) {
  var activePage = _ref20.activePage,
    setActivePage = _ref20.setActivePage;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    isMobileOpen = _useState2[0],
    setIsMobileOpen = _useState2[1];

  // Hàm chuyển bài học
  var handleNavigate = function handleNavigate(e, lessonName) {
    if (e) e.preventDefault();
    setActivePage(lessonName);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setIsMobileOpen(false);
  };
  var renderNavButton = function renderNavButton(item) {
    var isActive = activePage === item.name;
    return /*#__PURE__*/React.createElement("button", {
      key: item.name,
      onClick: function onClick(e) {
        return handleNavigate(e, item.name);
      },
      className: "w-full flex items-center justify-between px-3 py-2 rounded-[7px] text-left text-[13.5px] transition-colors ".concat(isActive ? 'bg-[#eff6ff] text-[#2563eb] font-semibold' : 'text-[#475569] font-normal hover:bg-[#f0eee8] hover:text-[#0f172a]')
    }, /*#__PURE__*/React.createElement("span", {
      className: "truncate"
    }, item.name), isActive && /*#__PURE__*/React.createElement("span", {
      className: "w-1.5 h-1.5 rounded-full bg-[#2563eb] shrink-0"
    }));
  };
  var renderSidebarContent = function renderSidebarContent() {
    return /*#__PURE__*/React.createElement("div", {
      className: "flex flex-col h-full select-none bg-[#fdfcfa]"
    }, /*#__PURE__*/React.createElement("div", {
      className: "h-[60px] px-4 border-b border-[#e6e3da] flex items-center shrink-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2.5 cursor-pointer group min-w-0",
      onClick: function onClick(e) {
        return handleNavigate(e, "Danh từ");
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-[34px] h-[34px] bg-[#0f172a] text-white rounded-[9px] flex items-center justify-center shrink-0"
    }, /*#__PURE__*/React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: "17",
      height: "17",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2.2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "min-w-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-extrabold text-[#0f172a] text-[13.5px] uppercase tracking-[0.015em] leading-tight truncate"
    }, "L\u1EA5y L\u1EA1i G\u1ED1c"), /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-normal text-[#64748b] truncate"
    }, "Ng\u1EEF ph\xE1p n\u1EC1n t\u1EA3ng")))), /*#__PURE__*/React.createElement("div", {
      className: "flex-1 overflow-y-auto px-2.5 py-3.5 space-y-4"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "px-2.5 pb-2 flex items-center justify-between"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748b]"
    }, "T\u1EEB & C\u1EE5m t\u1EEB"), /*#__PURE__*/React.createElement("span", {
      className: "text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full bg-[#f0eee8] text-[#64748b]"
    }, MENU_DATA.tuDon.length)), /*#__PURE__*/React.createElement("div", {
      className: "space-y-0.5 pl-2 ml-1.5 border-l-2 border-[#e6e3da]"
    }, MENU_DATA.tuDon.map(renderNavButton))), /*#__PURE__*/React.createElement("div", {
      className: "h-px bg-[#e6e3da] mx-2"
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "px-2.5 pb-2 flex items-center justify-between"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-bold uppercase tracking-[0.05em] text-[#64748b]"
    }, "C\u1EA5u tr\xFAc c\xE2u"), /*#__PURE__*/React.createElement("span", {
      className: "text-[10.5px] font-semibold px-1.5 py-0.5 rounded-full bg-[#f0eee8] text-[#64748b]"
    }, MENU_DATA.cau.length)), /*#__PURE__*/React.createElement("div", {
      className: "space-y-0.5 pl-2 ml-1.5 border-l-2 border-[#e6e3da]"
    }, MENU_DATA.cau.map(renderNavButton)))), /*#__PURE__*/React.createElement("div", {
      className: "px-4 py-3 border-t border-[#e6e3da] bg-[#f6f5f1]/60 text-[11px] text-[#64748b]"
    }, ALL_MENU_ITEMS.length, " b\xE0i h\u1ECDc \u2022 Giao ti\u1EBFp & VSTEP"));
  };
  return /*#__PURE__*/React.createElement(Fragment, null, /*#__PURE__*/React.createElement("header", {
    className: "md:hidden sticky top-0 z-40 w-full bg-[#fdfcfa] border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3.5 h-[56px] flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 min-w-0"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setIsMobileOpen(true);
    },
    className: "p-2 -ml-1 text-[#0f172a] border border-[#d4d0c5] bg-[#fdfcfa] hover:bg-[#f0eee8] rounded-[7px] transition-colors shrink-0",
    "aria-label": "M\u1EDF danh m\u1EE5c b\xE0i h\u1ECDc"
  }, /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "4",
    x2: "20",
    y1: "12",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "4",
    x2: "20",
    y1: "6",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "4",
    x2: "20",
    y1: "18",
    y2: "18"
  }))), /*#__PURE__*/React.createElement("span", {
    className: "font-extrabold text-[#0f172a] text-[13.5px] uppercase tracking-[0.015em] truncate"
  }, "L\u1EA5y L\u1EA1i G\u1ED1c")), /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] bg-[#0f172a] text-white font-semibold text-[11.5px] shrink-0"
  }, activePage)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5 overflow-x-auto hide-scrollbar px-3 py-2 bg-[#f6f5f1] border-t border-[#e6e3da]"
  }, ALL_MENU_ITEMS.map(function (item) {
    var isActive = activePage === item.name;
    return /*#__PURE__*/React.createElement("button", {
      key: item.name,
      onClick: function onClick(e) {
        return handleNavigate(e, item.name);
      },
      className: "shrink-0 px-2.5 py-1 rounded-[6px] text-xs transition-colors ".concat(isActive ? 'bg-[#2563eb] text-white font-semibold' : 'bg-[#fdfcfa] text-[#475569] border border-[#e6e3da] font-normal')
    }, item.name);
  }))), isMobileOpen && /*#__PURE__*/React.createElement("div", {
    className: "md:hidden fixed inset-0 z-50 flex"
  }, /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 bg-[#0f172a]/40",
    onClick: function onClick() {
      return setIsMobileOpen(false);
    }
  }), /*#__PURE__*/React.createElement("aside", {
    className: "relative w-[268px] max-w-[82vw] bg-[#fdfcfa] h-full border-r border-[#e6e3da] shadow-xl flex flex-col z-10 animate-pop"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setIsMobileOpen(false);
    },
    className: "absolute top-3.5 right-3 p-1.5 text-[#64748b] hover:text-[#0f172a] hover:bg-[#f0eee8] rounded-[7px]",
    "aria-label": "\u0110\xF3ng danh m\u1EE5c"
  }, /*#__PURE__*/React.createElement(IconX, {
    size: 18
  })), renderSidebarContent())), /*#__PURE__*/React.createElement("aside", {
    className: "hidden md:flex flex-col shrink-0 w-[256px] lg:w-[264px] bg-[#fdfcfa] border-r border-[#e6e3da] sticky top-0 h-screen z-30"
  }, renderSidebarContent()));
};

// --- 4. COMPONENTS DÙNG CHUNG KHÁC ---

// Dành cho các câu click hiện tiếng Việt
var ClickableSentence = function ClickableSentence(_ref21) {
  var en = _ref21.en,
    vn = _ref21.vn;
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    show = _useState4[0],
    setShow = _useState4[1];
  return /*#__PURE__*/React.createElement("div", {
    className: "mb-1.5 last:mb-0 w-full"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cursor-pointer group inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 w-full",
    onClick: function onClick() {
      return setShow(!show);
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "hover:bg-[#f0eee8] transition-colors rounded-[6px] px-2 py-1 leading-snug text-[#0f172a] font-normal whitespace-normal",
    dangerouslySetInnerHTML: {
      __html: en
    }
  }), show && /*#__PURE__*/React.createElement("span", {
    className: "text-[13px] text-[#475569] bg-[#fdfcfa] px-2.5 py-1 rounded-[6px] border border-[#e6e3da] border-l-[3px] border-l-[#2563eb] animate-pop whitespace-normal"
  }, vn)));
};
var ClickableSentenceInline = function ClickableSentenceInline(_ref22) {
  var en = _ref22.en,
    vn = _ref22.vn;
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    show = _useState6[0],
    setShow = _useState6[1];
  return /*#__PURE__*/React.createElement("div", {
    className: "w-full animate-pop"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cursor-pointer group flex flex-row items-center flex-wrap gap-2 w-full",
    onClick: function onClick() {
      return setShow(!show);
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "hover:bg-[#f0eee8] transition-colors rounded-[6px] px-2 py-1 leading-relaxed text-[#0f172a] font-normal whitespace-normal",
    dangerouslySetInnerHTML: {
      __html: en
    }
  }), show && /*#__PURE__*/React.createElement("span", {
    className: "text-[13px] text-[#78350f] bg-[#fef3c7] px-2.5 py-1 rounded-[6px] border border-[#fcd34d] animate-pop whitespace-normal"
  }, vn)));
};
var ClickableItem = function ClickableItem(_ref23) {
  var en = _ref23.en,
    vn = _ref23.vn,
    _ref23$textClass = _ref23.textClass,
    textClass = _ref23$textClass === void 0 ? "text-[#0f172a]" : _ref23$textClass;
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    show = _useState8[0],
    setShow = _useState8[1];
  return /*#__PURE__*/React.createElement("li", {
    className: "mb-1.5 last:mb-0 text-[#0f172a]"
  }, /*#__PURE__*/React.createElement("span", {
    onClick: function onClick() {
      return setShow(!show);
    },
    className: "cursor-pointer transition-colors rounded-[5px] px-1.5 py-0.5 leading-snug font-normal ".concat(show ? 'bg-[#2563eb] text-white' : "hover:bg-[#eff6ff] ".concat(textClass)),
    dangerouslySetInnerHTML: {
      __html: en
    }
  }), show && /*#__PURE__*/React.createElement("span", {
    className: "ml-2 text-[#64748b] text-sm animate-pop"
  }, "(", vn, ")"));
};

// Component xử lý hiệu ứng thu gọn/mở rộng cho từng ví dụ
var StructureExample = function StructureExample(_ref24) {
  var ex = _ref24.ex;
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    showDetails = _useState0[0],
    setShowDetails = _useState0[1];
  return /*#__PURE__*/React.createElement("div", {
    className: "py-2 border-b border-[#e6e3da] last:border-b-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start sm:items-center gap-2.5 flex-1 cursor-pointer group",
    onClick: function onClick() {
      return setShowDetails(!showDetails);
    },
    title: "B\u1EA5m \u0111\u1EC3 xem/\u1EA9n chi ti\u1EBFt"
  }, ex.isCorrect ? /*#__PURE__*/React.createElement("div", {
    className: "w-5 h-5 mt-0.5 sm:mt-0 rounded-[5px] bg-[#dcfce7] border border-[#86efac] text-[#15803d] flex items-center justify-center shrink-0"
  }, /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-3.5 w-3.5",
    viewBox: "0 0 20 20",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    fillRule: "evenodd",
    d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",
    clipRule: "evenodd"
  }))) : /*#__PURE__*/React.createElement("div", {
    className: "w-5 h-5 mt-0.5 sm:mt-0 rounded-[5px] bg-[#fee2e2] border border-[#fca5a5] text-[#b91c1c] flex items-center justify-center shrink-0"
  }, /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m6 6 12 12"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "text-sm sm:text-[15px] text-[#0f172a] leading-relaxed",
    dangerouslySetInnerHTML: {
      __html: ex.html
    }
  })), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setShowDetails(!showDetails);
    },
    className: "self-start sm:self-auto ml-7 sm:ml-0 px-2.5 py-1 rounded-[6px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] text-[11.5px] font-medium hover:bg-[#f0eee8] whitespace-nowrap transition-colors"
  }, showDetails ? "Ẩn giải thích" : "Xem chi tiết")), showDetails && /*#__PURE__*/React.createElement("div", {
    className: "mt-2 ml-0 sm:ml-7 pt-2 border-t border-[#e6e3da] animate-pop"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm text-[#475569] mb-1.5"
  }, ex.vn), !ex.isCorrect && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm text-[#7f1d1d] bg-[#fee2e2]/70 px-3 py-2 rounded-[7px] border border-[#fca5a5] mt-1.5"
  }, /*#__PURE__*/React.createElement("strong", null, "Gi\u1EA3i th\xEDch:"), " ", ex.exp)));
};

// --- GIAO DIỆN CẤU TRÚC (STRUCTURE ROW) ---
var StructureRow = function StructureRow(_ref25) {
  var struct = _ref25.struct,
    activeToken = _ref25.activeToken,
    setActiveToken = _ref25.setActiveToken;
  var selectedTokenObj = struct.tokens.find(function (t) {
    return t.id === activeToken;
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-[#fdfcfa] p-4 sm:p-5 rounded-[10px] border border-[#e6e3da] shadow-[0_1px_2px_rgba(15,23,42,0.05)] mb-4 relative z-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bg-[#f0eee8]/70 rounded-[8px] py-3 px-2.5 sm:px-3 border border-[#e6e3da] mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap justify-center items-center gap-1.5 sm:gap-2.5"
  }, struct.tokens.map(function (token, i) {
    return /*#__PURE__*/React.createElement(Fragment, {
      key: token.id
    }, /*#__PURE__*/React.createElement("div", {
      className: "relative flex flex-col items-center ".concat(activeToken === token.id ? 'z-30' : 'z-10')
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setActiveToken(activeToken === token.id ? null : token.id);
      },
      className: "flex flex-col items-center justify-center min-w-[58px] sm:min-w-[74px] py-1.5 px-2.5 rounded-[7px] border transition-colors ".concat(activeToken === token.id ? 'border-[#2563eb] bg-[#eff6ff] text-[#2563eb]' : token.isHighlight ? 'bg-[#eff6ff] border-[#bfdbfe] text-[#2563eb] hover:border-[#2563eb]' : 'bg-[#fdfcfa] border-[#d4d0c5] text-[#0f172a] hover:bg-[#f0eee8]')
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-bold text-sm sm:text-base"
    }, token.code), /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] sm:text-[11px] mt-0.5 whitespace-nowrap text-[#475569]"
    }, token.label)), activeToken === token.id && /*#__PURE__*/React.createElement("div", {
      className: "hidden sm:block absolute top-full left-1/2 -translate-x-1/2 mt-2.5 w-64 z-[100] pointer-events-none"
    }, /*#__PURE__*/React.createElement("div", {
      className: "bg-[#0f172a] text-white p-3.5 rounded-[9px] shadow-xl animate-pop text-center flex flex-col items-center relative pointer-events-auto"
    }, /*#__PURE__*/React.createElement("div", {
      className: "absolute -top-[7px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[7px] border-r-[7px] border-b-[7px] border-l-transparent border-r-transparent border-b-[#0f172a]"
    }), /*#__PURE__*/React.createElement("div", {
      className: "font-semibold text-blue-300 text-xs mb-1"
    }, token.type), /*#__PURE__*/React.createElement("p", {
      className: "text-xs sm:text-[13px] leading-snug text-slate-200"
    }, token.desc)))), i < struct.tokens.length - 1 && /*#__PURE__*/React.createElement("span", {
      className: "text-[#94a3b8] font-semibold text-base"
    }, "+"));
  })), selectedTokenObj && /*#__PURE__*/React.createElement("div", {
    className: "sm:hidden mt-3 bg-[#0f172a] text-white p-3 rounded-[8px] animate-pop text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-blue-300 text-xs mb-1"
  }, selectedTokenObj.label, " (", selectedTokenObj.code, ") \u2014 ", selectedTokenObj.type), /*#__PURE__*/React.createElement("p", {
    className: "text-xs leading-relaxed text-slate-200"
  }, selectedTokenObj.desc))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-[#64748b] uppercase tracking-wider mb-2"
  }, "V\xED d\u1EE5 ph\xE2n t\xEDch"), /*#__PURE__*/React.createElement("div", null, struct.examples.map(function (ex) {
    return /*#__PURE__*/React.createElement(StructureExample, {
      key: ex.id,
      ex: ex
    });
  }))));
};

// --- Ô NHẬP LIỆU INLINE (Bấm chữ hiện ô) ---
var InlinePronounInput = function InlinePronounInput(_ref26) {
  var expected = _ref26.expected,
    vietnamese = _ref26.vietnamese;
  var _useState1 = useState(""),
    _useState10 = _slicedToArray(_useState1, 2),
    val = _useState10[0],
    setVal = _useState10[1];
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    isOk = _useState12[0],
    setIsOk = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    isError = _useState14[0],
    setIsError = _useState14[1];
  var _useState15 = useState(false),
    _useState16 = _slicedToArray(_useState15, 2),
    isEditing = _useState16[0],
    setIsEditing = _useState16[1]; // Trạng thái kiểm tra đang gõ hay hiện chữ
  var inputRef = useRef(null);

  // Tự động focus vào ô nhập liệu khi vừa bấm vào chữ
  useEffect(function () {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);
  var handleKeyDown = function handleKeyDown(e) {
    if (e.key === 'Enter') {
      if (val.toLowerCase().trim() === expected.toLowerCase()) {
        setIsOk(true);
        setIsError(false);
      } else if (val.trim() !== "") {
        setIsError(true);
        setTimeout(function () {
          return setIsError(false);
        }, 500); // Rung báo lỗi
      }
    }
  };

  // Nếu chưa bấm (chưa edit) và cũng chưa làm đúng -> Hiện chữ tiếng Việt
  if (!isEditing && !isOk) {
    return /*#__PURE__*/React.createElement("span", {
      onClick: function onClick() {
        return setIsEditing(true);
      },
      className: "mx-1 font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded cursor-pointer hover:bg-blue-100 transition-colors inline-block shadow-sm border border-blue-200/50",
      title: "B\u1EA5m \u0111\u1EC3 \u0111i\u1EC1n t\u1EEB ti\u1EBFng Anh"
    }, vietnamese);
  }

  // Khi đã bấm vào -> Hiện ô nhập liệu
  return /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center mx-1 relative align-middle"
  }, /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    type: "text",
    value: isOk ? expected : val,
    onChange: function onChange(e) {
      setVal(e.target.value);
      setIsError(false);
      if (e.target.value.toLowerCase().trim() === expected.toLowerCase()) setIsOk(true);
    },
    onBlur: function onBlur() {
      // Nếu click ra ngoài mà chưa gõ chữ nào thì tự trả lại chữ tiếng Việt
      if (val.trim() === "" && !isOk) setIsEditing(false);
    },
    onKeyDown: handleKeyDown,
    className: "w-16 sm:w-20 border-b-2 outline-none text-center transition-all ".concat(isOk ? 'border-emerald-500 text-emerald-600 font-bold bg-emerald-50' : isError ? 'border-red-500 bg-red-50 text-red-600 font-bold animate-shake' : 'border-blue-500 focus:border-blue-600 bg-blue-50 text-slate-800 font-medium'),
    placeholder: "",
    disabled: isOk
  }));
};
// --- THÊM MỚI: COMPONENT SO SÁNH ĐÚNG/SAI ---
var WrongRightPair = function WrongRightPair(_ref27) {
  var wrong = _ref27.wrong,
    right = _ref27.right,
    note = _ref27.note;
  return /*#__PURE__*/React.createElement("div", {
    className: "bg-[#fdfcfa] rounded-[10px] border border-[#e6e3da] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden mb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3 sm:p-3.5 bg-[#fee2e2]/60 border-b border-[#fca5a5]/70 flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mt-0.5 text-[#b91c1c] shrink-0"
  }, /*#__PURE__*/React.createElement(XCircle, {
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    className: "text-[#7f1d1d] line-through decoration-[#b91c1c]/50 text-sm sm:text-[15px]"
  }, wrong)), /*#__PURE__*/React.createElement("div", {
    className: "p-3 sm:p-3.5 bg-[#dcfce7]/50 flex items-start gap-2.5 border-l-[3px] border-l-[#15803d]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mt-0.5 text-[#15803d] shrink-0"
  }, /*#__PURE__*/React.createElement(CheckCircle2, {
    size: 18
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[#0f172a] font-medium text-sm sm:text-[15px]",
    dangerouslySetInnerHTML: {
      __html: right
    }
  }), note && /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-[#14532d] mt-1 bg-[#dcfce7] border border-[#86efac] inline-block px-2 py-0.5 rounded-[5px]"
  }, note))));
};