"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// ==========================================
// BÀI HỌC: ĐỘNG TỪ (VERBS)
// Thiết kế gọn phẳng theo phong cách Class Manager
// ==========================================

var VERB_TOKEN_DOCS = {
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
var VerbFormat = function VerbFormat(_ref) {
  var text = _ref.text;
  var subClass = "text-[#b45309] font-bold text-[0.72em] align-sub ml-[1px]";
  switch (text) {
    case "Vo":
      return /*#__PURE__*/React.createElement(Fragment, null, "V", /*#__PURE__*/React.createElement("sub", {
        className: subClass
      }, "0"));
    case "Vo / Vs,es":
      return /*#__PURE__*/React.createElement(Fragment, null, "V", /*#__PURE__*/React.createElement("sub", {
        className: subClass
      }, "0"), " / V", /*#__PURE__*/React.createElement("sub", {
        className: subClass
      }, "s,es"));
    case "V2/ed":
      return /*#__PURE__*/React.createElement(Fragment, null, "V", /*#__PURE__*/React.createElement("sub", {
        className: subClass
      }, "2/ed"));
    case "V3/ed":
      return /*#__PURE__*/React.createElement(Fragment, null, "V", /*#__PURE__*/React.createElement("sub", {
        className: subClass
      }, "3/ed"));
    case "V-ing":
      return /*#__PURE__*/React.createElement(Fragment, null, "V", /*#__PURE__*/React.createElement("sub", {
        className: subClass
      }, "ing"));
    default:
      return text;
  }
};
var VerbHeading = function VerbHeading(_ref2) {
  var step = _ref2.step,
    title = _ref2.title,
    subtitle = _ref2.subtitle,
    action = _ref2.action;
  return /*#__PURE__*/React.createElement("div", {
    className: "mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 mt-0.5 inline-flex items-center justify-center h-7 px-2.5 rounded-[6px] bg-[#0f172a] text-white text-xs font-bold"
  }, step), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight leading-snug"
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    className: "text-[#475569] mt-0.5 text-sm"
  }, subtitle))), action);
};
var VerbFormulaStrip = function VerbFormulaStrip(_ref3) {
  var parts = _ref3.parts,
    _ref3$interactive = _ref3.interactive,
    interactive = _ref3$interactive === void 0 ? true : _ref3$interactive,
    _ref3$accent = _ref3.accent,
    accent = _ref3$accent === void 0 ? "blue" : _ref3$accent,
    _ref3$centered = _ref3.centered,
    centered = _ref3$centered === void 0 ? false : _ref3$centered;
  var _useState = useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    activePart = _useState2[0],
    setActivePart = _useState2[1];
  var accentStyles = {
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
  var isVerbToken = function isVerbToken(p) {
    return p !== "S" && p !== "..." && p !== "+";
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "w-full"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5 sm:gap-2 ".concat(centered ? "justify-center" : "")
  }, parts.map(function (part, idx) {
    if (part === "+") {
      return /*#__PURE__*/React.createElement("span", {
        key: idx,
        className: "text-[#94a3b8] font-bold text-sm px-0.5"
      }, "+");
    }
    var selected = activePart === part;
    var cls = selected ? accentStyles.active : isVerbToken(part) ? accentStyles.highlight : "bg-[#fdfcfa] border-[#d4d0c5] text-[#0f172a]";
    if (!interactive || !VERB_TOKEN_DOCS[part]) {
      return /*#__PURE__*/React.createElement("span", {
        key: idx,
        className: "inline-flex items-center px-2.5 py-1.5 rounded-[7px] border text-xs sm:text-sm font-bold whitespace-nowrap ".concat(cls)
      }, /*#__PURE__*/React.createElement(VerbFormat, {
        text: part
      }));
    }
    return /*#__PURE__*/React.createElement("button", {
      key: idx,
      type: "button",
      onClick: function onClick() {
        return setActivePart(selected ? null : part);
      },
      title: "B\u1EA5m \u0111\u1EC3 xem gi\u1EA3i th\xEDch",
      className: "inline-flex items-center px-2.5 py-1.5 rounded-[7px] border text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ".concat(cls, " ").concat(selected ? "[&_sub]:text-white/85" : "hover:border-[#0f172a]/40")
    }, /*#__PURE__*/React.createElement(VerbFormat, {
      text: part
    }));
  })), interactive && activePart && VERB_TOKEN_DOCS[activePart] && /*#__PURE__*/React.createElement("div", {
    className: "mt-2.5 rounded-[7px] border px-3 py-2 text-xs leading-relaxed animate-pop ".concat(accentStyles.note)
  }, /*#__PURE__*/React.createElement("strong", null, activePart, ":"), " ", VERB_TOKEN_DOCS[activePart]));
};
var VerbTimeline = function VerbTimeline(_ref4) {
  var type = _ref4.type,
    _ref4$accent = _ref4.accent,
    accent = _ref4$accent === void 0 ? "blue" : _ref4$accent;
  var colorMap = {
    blue: "#0f172a",
    emerald: "#b45309"
  };
  var c = colorMap[accent] || "#2563eb";
  var markerId = "vt-arrow-".concat(type, "-").concat(accent);
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/80 p-3.5 h-full flex flex-col justify-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-[#64748b] uppercase tracking-wider mb-1.5"
  }, "Tr\u1EE5c th\u1EDDi gian"), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 380 96",
    className: "w-full h-auto max-w-[380px] mx-auto",
    role: "img",
    "aria-label": "Minh h\u1ECDa tr\u1EE5c th\u1EDDi gian"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("marker", {
    id: "axis-".concat(markerId),
    markerWidth: "8",
    markerHeight: "6",
    refX: "7",
    refY: "3",
    orient: "auto"
  }, /*#__PURE__*/React.createElement("polygon", {
    points: "0 0, 8 3, 0 6",
    fill: "#cbd5e1"
  })), /*#__PURE__*/React.createElement("marker", {
    id: markerId,
    markerWidth: "8",
    markerHeight: "6",
    refX: "7",
    refY: "3",
    orient: "auto"
  }, /*#__PURE__*/React.createElement("polygon", {
    points: "0 0, 8 3, 0 6",
    fill: c
  }))), /*#__PURE__*/React.createElement("line", {
    x1: "22",
    y1: "62",
    x2: "358",
    y2: "62",
    stroke: "#cbd5e1",
    strokeWidth: "2",
    markerEnd: "url(#axis-".concat(markerId, ")")
  }), /*#__PURE__*/React.createElement("line", {
    x1: "90",
    y1: "56",
    x2: "90",
    y2: "68",
    stroke: "#94a3b8",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("text", {
    x: "90",
    y: "84",
    textAnchor: "middle",
    className: "text-[11px] fill-[#64748b]"
  }, "Qu\xE1 kh\u1EE9"), /*#__PURE__*/React.createElement("line", {
    x1: "190",
    y1: "53",
    x2: "190",
    y2: "71",
    stroke: "#0f172a",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("text", {
    x: "190",
    y: "85",
    textAnchor: "middle",
    className: "text-[11px] fill-[#0f172a] font-bold"
  }, "Hi\u1EC7n t\u1EA1i"), /*#__PURE__*/React.createElement("line", {
    x1: "290",
    y1: "56",
    x2: "290",
    y2: "68",
    stroke: "#94a3b8",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("text", {
    x: "290",
    y: "84",
    textAnchor: "middle",
    className: "text-[11px] fill-[#64748b]"
  }, "T\u01B0\u01A1ng lai"), type === "present" && /*#__PURE__*/React.createElement("g", {
    fill: c,
    stroke: c
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 90 48 Q 190 22 290 48",
    fill: "none",
    strokeWidth: "1.5",
    strokeDasharray: "4 3",
    opacity: "0.65"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "110",
    cy: "62",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "150",
    cy: "62",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "190",
    cy: "62",
    r: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "230",
    cy: "62",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "270",
    cy: "62",
    r: "4"
  }), /*#__PURE__*/React.createElement("text", {
    x: "190",
    y: "20",
    textAnchor: "middle",
    className: "text-[11px] font-bold",
    stroke: "none"
  }, "L\u1EB7p l\u1EA1i / s\u1EF1 th\u1EADt hi\u1EC7n t\u1EA1i")), type === "past" && /*#__PURE__*/React.createElement("g", {
    fill: c,
    stroke: c
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "90",
    cy: "62",
    r: "5.5"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "90",
    y1: "30",
    x2: "90",
    y2: "51",
    strokeWidth: "2",
    markerEnd: "url(#".concat(markerId, ")")
  }), /*#__PURE__*/React.createElement("text", {
    x: "90",
    y: "22",
    textAnchor: "middle",
    className: "text-[11px] font-bold",
    stroke: "none"
  }, "\u0110\xE3 k\u1EBFt th\xFAc")), type === "future" && /*#__PURE__*/React.createElement("g", {
    fill: c,
    stroke: c
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "290",
    cy: "62",
    r: "5.5"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "290",
    y1: "30",
    x2: "290",
    y2: "51",
    strokeWidth: "2",
    markerEnd: "url(#".concat(markerId, ")")
  }), /*#__PURE__*/React.createElement("text", {
    x: "290",
    y: "22",
    textAnchor: "middle",
    className: "text-[11px] font-bold",
    stroke: "none"
  }, "S\u1EBD x\u1EA3y ra")), type === "present-cont" && /*#__PURE__*/React.createElement("g", {
    fill: c,
    stroke: c
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "190",
    cy: "62",
    r: "14",
    opacity: "0.14",
    stroke: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "190",
    cy: "62",
    r: "8",
    opacity: "0.3",
    stroke: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "190",
    cy: "62",
    r: "4.5",
    stroke: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 148 62 Q 169 40 190 62 T 232 62",
    fill: "none",
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("text", {
    x: "190",
    y: "22",
    textAnchor: "middle",
    className: "text-[11px] font-bold",
    stroke: "none"
  }, "\u0110ang di\u1EC5n ra l\xFAc n\xF3i / d\u1EA1o n\xE0y")), type === "present-perf" && /*#__PURE__*/React.createElement("g", {
    fill: c,
    stroke: c
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "90",
    cy: "62",
    r: "4.5",
    stroke: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 94 59 Q 140 24 185 57",
    fill: "none",
    strokeWidth: "2",
    markerEnd: "url(#".concat(markerId, ")")
  }), /*#__PURE__*/React.createElement("rect", {
    x: "188",
    y: "54",
    width: "4",
    height: "16",
    rx: "1",
    stroke: "none"
  }), /*#__PURE__*/React.createElement("text", {
    x: "142",
    y: "20",
    textAnchor: "middle",
    className: "text-[11px] font-bold",
    stroke: "none"
  }, "T\u1EEB qu\xE1 kh\u1EE9 k\xE9o t\u1EDBi hi\u1EC7n t\u1EA1i"))));
};
var VerbContextExample = function VerbContextExample(_ref5) {
  var item = _ref5.item;
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    open = _useState4[0],
    setOpen = _useState4[1];
  return /*#__PURE__*/React.createElement("div", {
    className: "py-2.5 border-b border-[#e6e3da] last:border-b-0 first:pt-0 last:pb-0"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setOpen(function (v) {
        return !v;
      });
    },
    title: "B\u1EA5m \u0111\u1EC3 xem ho\u1EB7c \u1EA9n ngh\u0129a ti\u1EBFng Vi\u1EC7t",
    className: "w-full text-left rounded-[7px] px-2 py-1.5 hover:bg-[#f0eee8]/70 transition-colors"
  }, item.context && /*#__PURE__*/React.createElement("span", {
    className: "inline-block text-[11px] font-semibold text-[#64748b] bg-[#f0eee8] border border-[#e6e3da] px-2 py-0.5 rounded-[5px] mb-1"
  }, item.context), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-[#0f172a] leading-relaxed",
    dangerouslySetInnerHTML: {
      __html: item.en
    }
  }), open && /*#__PURE__*/React.createElement("div", {
    className: "mt-1.5 text-xs sm:text-[13px] text-[#475569] border-l-2 border-[#b45309] pl-2.5 animate-pop"
  }, item.vn)));
};
var VerbTenseCard = function VerbTenseCard(_ref6) {
  var tense = _ref6.tense,
    isOpen = _ref6.isOpen,
    onToggle = _ref6.onToggle,
    _ref6$accent = _ref6.accent,
    accent = _ref6$accent === void 0 ? "blue" : _ref6$accent;
  var _useState5 = useState("pos"),
    _useState6 = _slicedToArray(_useState5, 2),
    mode = _useState6[0],
    setMode = _useState6[1];
  var activeForm = mode === "pos" ? tense.pos : tense.neg;
  var accentBadge = accent === "emerald" ? "bg-[#fef3c7] text-[#92400e] border-[#fcd34d]" : "bg-[#f0eee8] text-[#475569] border-[#d4d0c5]";
  var toggleActive = accent === "emerald" ? "bg-[#92400e] text-white border-[#92400e]" : "bg-[#0f172a] text-white border-[#0f172a]";
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden transition-colors ".concat(isOpen ? "border-[#d4d0c5]" : "border-[#e6e3da] hover:border-[#d4d0c5]")
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onToggle,
    "aria-expanded": isOpen,
    className: "w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors ".concat(isOpen ? "bg-[#f6f5f1]/80 border-b border-[#e6e3da]" : "hover:bg-[#f6f5f1]/60")
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-[15.5px] sm:text-base font-bold text-[#0f172a]"
  }, tense.title), tense.enName && /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[5px] border text-[11px] font-semibold ".concat(accentBadge)
  }, tense.enName), !isOpen && /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline text-xs text-[#64748b] font-mono"
  }, tense.summary)), /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 text-[#64748b]"
  }, isOpen ? /*#__PURE__*/React.createElement(ChevronUp, {
    size: 18
  }) : /*#__PURE__*/React.createElement(ChevronDown, {
    size: 18
  }))), isOpen && /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-5 space-y-4 animate-pop"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-7 rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 flex flex-col justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold text-[#64748b] uppercase tracking-wider"
  }, "C\xF4ng th\u1EE9c"), /*#__PURE__*/React.createElement("div", {
    className: "inline-flex bg-[#f0eee8] p-0.5 rounded-[7px] border border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setMode("pos");
    },
    className: "px-2.5 py-1 rounded-[5px] text-xs font-semibold border transition-colors ".concat(mode === "pos" ? toggleActive : "border-transparent text-[#475569] hover:text-[#0f172a]")
  }, "+ Kh\u1EB3ng \u0111\u1ECBnh"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setMode("neg");
    },
    className: "px-2.5 py-1 rounded-[5px] text-xs font-semibold border transition-colors ".concat(mode === "neg" ? "bg-[#0f172a] text-white border-[#0f172a]" : "border-transparent text-[#475569] hover:text-[#0f172a]")
  }, "\u2212 Ph\u1EE7 \u0111\u1ECBnh"))), /*#__PURE__*/React.createElement(VerbFormulaStrip, {
    parts: activeForm,
    accent: accent
  }), tense.note && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#475569] leading-relaxed border-t border-[#e6e3da] pt-2.5"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "Ghi ch\xFA nhanh:"), " ", tense.note)), /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-5"
  }, /*#__PURE__*/React.createElement(VerbTimeline, {
    type: tense.type,
    accent: accent
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-[#64748b] uppercase tracking-wider mb-2.5"
  }, "C\xE1ch d\xF9ng & c\xE2u giao ti\u1EBFp theo ng\u1EEF c\u1EA3nh"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 ".concat(tense.usages.length > 1 ? "md:grid-cols-2" : "", " ").concat(tense.usages.length === 3 ? "xl:grid-cols-3" : "", " gap-3")
  }, tense.usages.map(function (u, idx) {
    var list = mode === "pos" ? u.pos : u.neg;
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/45 p-3.5 flex flex-col"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[13px] font-bold text-[#0f172a] pb-2 mb-2.5 border-b border-[#e6e3da] leading-snug"
    }, u.desc), /*#__PURE__*/React.createElement("div", {
      className: "flex-1"
    }, list.map(function (ex, j) {
      return /*#__PURE__*/React.createElement(VerbContextExample, {
        key: j,
        item: ex
      });
    })));
  })))));
};
var VerbParagraphCard = function VerbParagraphCard(_ref7) {
  var para = _ref7.para,
    _ref7$hideHeader = _ref7.hideHeader,
    hideHeader = _ref7$hideHeader === void 0 ? false : _ref7$hideHeader;
  var _useState7 = useState(""),
    _useState8 = _slicedToArray(_useState7, 2),
    text = _useState8[0],
    setText = _useState8[1];
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    submitted = _useState0[0],
    setSubmitted = _useState0[1];
  var handleSubmit = function handleSubmit() {
    if (!text.trim()) return;
    setSubmitted(true);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] space-y-3.5"
  }, !hideHeader && /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center justify-center h-6 px-2 rounded-[5px] bg-[#0f172a] text-white text-[11px] font-bold"
  }, para.code), /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15.5px]"
  }, para.title), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b]"
  }, "\xB7 ", para.count, " c\xE2u")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-3 items-stretch"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1] p-4 flex flex-col justify-between gap-3"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-sm leading-7 text-[#0f172a]"
  }, para.vn), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b] pt-2.5 border-t border-[#e6e3da] leading-relaxed"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-[#475569]"
  }, "T\u1EEB v\u1EF1ng:"), " ", para.vocab)), /*#__PURE__*/React.createElement("textarea", {
    value: text,
    onChange: function onChange(e) {
      return setText(e.target.value);
    },
    disabled: submitted,
    rows: para.count === 4 ? 5 : 7,
    placeholder: "Vi\u1EBFt c\u1EA3 \u0111o\u1EA1n b\u1EB1ng ti\u1EBFng Anh t\u1EA1i \u0111\xE2y...",
    "aria-label": "".concat(para.code, ": ").concat(para.title),
    className: "w-full h-full min-h-[140px] resize-y rounded-[8px] border border-[#d4d0c5] bg-white p-3.5 text-sm leading-7 text-[#0f172a] outline-none focus:border-[#0f172a] disabled:bg-[#f6f5f1] disabled:text-[#475569] transition-colors"
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, !submitted ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleSubmit,
    disabled: !text.trim(),
    className: "px-4 py-1.5 rounded-[7px] bg-[#0f172a] text-white text-xs sm:text-sm font-medium hover:bg-[#1e293b] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
  }, "N\u1ED9p b\xE0i") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setText("");
      setSubmitted(false);
    },
    className: "px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] text-xs sm:text-sm font-medium hover:bg-[#f0eee8] transition-colors"
  }, "L\xE0m l\u1EA1i")), submitted && /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#d4d0c5] bg-[#f6f5f1] p-4 animate-pop"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold text-[#475569] uppercase tracking-wider mb-1.5"
  }, "B\xE0i vi\u1EBFt m\u1EABu"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm leading-7 text-[#0f172a]",
    dangerouslySetInnerHTML: {
      __html: para.enHtml
    }
  })));
};
var VerbMiniQuiz = function VerbMiniQuiz(_ref8) {
  var code = _ref8.code,
    title = _ref8.title,
    desc = _ref8.desc,
    questions = _ref8.questions;
  var _useState1 = useState({}),
    _useState10 = _slicedToArray(_useState1, 2),
    ans = _useState10[0],
    setAns = _useState10[1];
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    showRes = _useState12[0],
    setShowRes = _useState12[1];
  var answeredCount = Object.keys(ans).length;
  var score = showRes ? questions.filter(function (q, i) {
    return ans[i] === q.correct;
  }).length : 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-start justify-between gap-2 mb-4 pb-3 border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center justify-center h-6 px-2 rounded-[5px] bg-[#0f172a] text-white text-[11px] font-bold"
  }, code), /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15.5px]"
  }, title)), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-[#64748b] mt-1"
  }, desc)), showRes ? /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] border text-xs font-bold ".concat(score === questions.length ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]" : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]")
  }, "\u0110i\u1EC3m: ", score, "/", questions.length) : /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] border border-[#e6e3da] bg-[#f6f5f1] text-[11px] font-semibold text-[#64748b]"
  }, "\u0110\xE3 ch\u1ECDn ", answeredCount, "/", questions.length)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-3"
  }, questions.map(function (q, i) {
    var isRight = showRes && ans[i] === q.correct;
    var isWrong = showRes && ans[i] !== q.correct;
    return /*#__PURE__*/React.createElement("article", {
      key: i,
      className: "rounded-[8px] border p-3.5 flex flex-col justify-between transition-colors ".concat(isRight ? "border-[#86efac] bg-[#dcfce7]/25" : isWrong ? "border-[#fca5a5] bg-[#fee2e2]/20" : "border-[#e6e3da] bg-[#f6f5f1]/50")
    }, /*#__PURE__*/React.createElement("div", {
      className: "space-y-2.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "shrink-0 mt-0.5 inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ".concat(isRight ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]")
    }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("div", {
      className: "min-w-0 flex-1"
    }, q.context && /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center gap-1.5 mb-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-semibold text-[#64748b] bg-[#fdfcfa] border border-[#e6e3da] px-2 py-0.5 rounded-[5px]"
    }, q.context), q.level && /*#__PURE__*/React.createElement("span", {
      className: "text-[10.5px] font-semibold text-[#b45309] bg-[#fef3c7] border border-[#fcd34d] px-1.5 py-0.5 rounded-[5px]"
    }, q.level)), /*#__PURE__*/React.createElement("p", {
      className: "text-sm font-medium text-[#0f172a] leading-relaxed",
      dangerouslySetInnerHTML: {
        __html: q.text
      }
    }))), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap gap-1.5 pl-7"
    }, q.options.map(function (opt) {
      var selected = ans[i] === opt;
      var optCorrect = opt === q.correct;
      var cls = "px-3 py-1.5 rounded-[7px] text-xs font-semibold border transition-colors ";
      if (!showRes) {
        cls += selected ? "bg-[#0f172a] text-white border-[#0f172a]" : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8] hover:text-[#0f172a]";
      } else if (optCorrect) {
        cls += "bg-[#dcfce7] text-[#14532d] border-[#86efac]";
      } else if (selected && !optCorrect) {
        cls += "bg-[#fee2e2] text-[#b91c1c] border-[#fca5a5]";
      } else {
        cls += "bg-[#f6f5f1] text-[#94a3b8] border-[#e6e3da]";
      }
      return /*#__PURE__*/React.createElement("button", {
        key: opt,
        type: "button",
        disabled: showRes,
        onClick: function onClick() {
          return setAns(function (prev) {
            return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, i, opt));
          });
        },
        className: cls
      }, opt);
    }))), showRes && /*#__PURE__*/React.createElement("div", {
      className: "mt-3 pt-2.5 border-t text-xs leading-relaxed ".concat(isRight ? "border-[#86efac] text-[#14532d]" : "border-[#fca5a5] text-[#7f1d1d]")
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-bold mb-0.5"
    }, isRight ? "Chính xác" : "Ch\u01B0a \u0111\xFAng \xB7 \u0110\xE1p \xE1n: ".concat(q.correct)), q.vn && /*#__PURE__*/React.createElement("div", {
      className: "text-[#475569] italic mb-0.5"
    }, "D\u1ECBch: ", q.vn), /*#__PURE__*/React.createElement("div", {
      className: "text-[#475569]"
    }, q.exp)));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5"
  }, !showRes ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowRes(true);
    },
    disabled: answeredCount < questions.length,
    className: "px-4 py-1.5 rounded-[7px] bg-[#0f172a] text-white text-xs sm:text-sm font-medium hover:bg-[#1e293b] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
  }, "Ki\u1EC3m tra \u0111\xE1p \xE1n") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setAns({});
      setShowRes(false);
    },
    className: "px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
  }, "L\xE0m l\u1EA1i")));
};

// ==========================================
// DỮ LIỆU BÀI HỌC: NGỮ CẢNH & GIAO TIẾP TỰ NHIÊN
// ==========================================

var VERB_REGULAR_TENSES = [{
  id: "reg-present",
  type: "present",
  title: "Hiện tại đơn",
  enName: "Present Simple",
  summary: "S + Vo / Vs,es",
  pos: ["S", "+", "Vo / Vs,es"],
  neg: ["S", "+", "don't / doesn't", "+", "Vo"],
  note: "Với he / she / it và danh từ số ít, nhớ thêm -s/-es ở câu khẳng định và dùng doesn't + Vo ở câu phủ định.",
  usages: [{
    desc: "Thói quen, lịch trình lặp đi lặp lại",
    pos: [{
      context: "Kể về nếp sinh hoạt sáng",
      en: "I usually <strong class='text-[#b45309]'>grab</strong> a coffee before I <strong class='text-[#b45309]'>head</strong> to work.",
      vn: "Tôi thường mua một ly cà phê rồi mới đi làm."
    }, {
      context: "Chia sẻ lịch tập luyện",
      en: "My sister <strong class='text-[#b45309]'>goes</strong> jogging with her friends every weekend.",
      vn: "Chị gái tôi chạy bộ cùng bạn vào mỗi cuối tuần."
    }],
    neg: [{
      context: "Từ chối cà phê buổi tối",
      en: "I <strong class='text-[#b45309]'>don't drink</strong> coffee after 5 p.m. because it keeps me awake.",
      vn: "Tôi không uống cà phê sau 5 giờ chiều vì sẽ bị mất ngủ."
    }, {
      context: "Nói về thói quen ăn uống",
      en: "He <strong class='text-[#b45309]'>doesn't skip</strong> breakfast, even on busy days.",
      vn: "Anh ấy không bao giờ bỏ bữa sáng, kể cả những ngày bận rộn."
    }]
  }, {
    desc: "Thông tin cá nhân, sự thật ổn định",
    pos: [{
      context: "Giới thiệu khi mới quen",
      en: "I <strong class='text-[#b45309]'>live</strong> in District 3, just ten minutes from the office.",
      vn: "Tôi sống ở Quận 3, chỉ cách văn phòng chừng mười phút."
    }, {
      context: "Nói về công việc người thân",
      en: "My brother <strong class='text-[#b45309]'>runs</strong> a small bakery near the station.",
      vn: "Anh trai tôi mở một tiệm bánh nhỏ gần nhà ga."
    }],
    neg: [{
      context: "Giải thích về giờ mở cửa",
      en: "The café next door <strong class='text-[#b45309]'>doesn't open</strong> on Mondays.",
      vn: "Quán cà phê kế bên không mở cửa vào thứ Hai."
    }, {
      context: "Nói về sở thích cá nhân",
      en: "We <strong class='text-[#b45309]'>don't eat</strong> out much during the week to save money.",
      vn: "Trong tuần chúng tôi ít ăn ngoài để tiết kiệm chi phí."
    }]
  }]
}, {
  id: "reg-past",
  type: "past",
  title: "Quá khứ đơn",
  enName: "Past Simple",
  summary: "S + V2/ed",
  pos: ["S", "+", "V2/ed"],
  neg: ["S", "+", "didn't", "+", "Vo"],
  note: "Dùng khi có mốc thời gian đã qua rõ ràng (yesterday, last night, this morning, in 2022...). Ở câu phủ định, didn't luôn đi với Vo.",
  usages: [{
    desc: "Sự việc đã xảy ra và kết thúc trong quá khứ",
    pos: [{
      context: "Tám chuyện đầu giờ làm",
      en: "I <strong class='text-[#b45309]'>missed</strong> the early bus this morning, so I got here late.",
      vn: "Sáng nay tôi lỡ chuyến xe buýt sớm nên đến trễ."
    }, {
      context: "Kể lại buổi tối hôm qua",
      en: "We <strong class='text-[#b45309]'>tried</strong> that new noodle place last night, and it was great.",
      vn: "Tối qua bọn tôi ăn thử quán bún mới mở đó, ngon lắm."
    }],
    neg: [{
      context: "Xin lỗi vì chưa nghe máy",
      en: "Sorry, I <strong class='text-[#b45309]'>didn't hear</strong> your call because my phone was on silent.",
      vn: "Xin lỗi nhé, mình không nghe thấy cuộc gọi vì điện thoại đang để im lặng."
    }, {
      context: "Báo tiến độ cho đồng nghiệp",
      en: "She <strong class='text-[#b45309]'>didn't join</strong> the morning call since she had a client visit.",
      vn: "Cô ấy không vào cuộc họp sáng nay vì phải đi gặp khách hàng."
    }]
  }]
}, {
  id: "reg-future",
  type: "future",
  title: "Tương lai đơn",
  enName: "Future Simple",
  summary: "S + will + Vo",
  pos: ["S", "+", "will", "+", "Vo"],
  neg: ["S", "+", "won't", "+", "Vo"],
  note: "Trong giao tiếp thường nói tắt I'll, we'll, won't cho tự nhiên hơn.",
  usages: [{
    desc: "Dự đoán, ước lượng về tương lai",
    pos: [{
      context: "Nhắc bạn trước khi ra ngoài",
      en: "Bring a jacket — I think it<strong class='text-[#b45309]'>'ll get</strong> chilly tonight.",
      vn: "Mang theo áo khoác đi — mình nghĩ tối nay trời sẽ trở lạnh đó."
    }, {
      context: "Động viên bạn trước buổi phỏng vấn",
      en: "Don't worry, you<strong class='text-[#b45309]'>'ll do</strong> great in the interview.",
      vn: "Đừng lo, bạn sẽ làm tốt buổi phỏng vấn thôi."
    }],
    neg: [{
      context: "Nhắn tin khi kẹt xe",
      en: "Traffic is light now, so we <strong class='text-[#b45309]'>won't arrive</strong> too late.",
      vn: "Đường giờ thông thoáng rồi nên tụi mình sẽ không đến quá trễ đâu."
    }, {
      context: "Nhận xét về tiến độ dự án",
      en: "They <strong class='text-[#b45309]'>won't finish</strong> the website this week without extra help.",
      vn: "Họ sẽ không làm xong website tuần này nếu không có thêm người phụ."
    }]
  }, {
    desc: "Quyết định hoặc lời hứa ngay lúc nói",
    pos: [{
      context: "Kết thúc cuộc gọi với đồng nghiệp",
      en: "I<strong class='text-[#b45309]'>'ll text</strong> you the address as soon as I leave home.",
      vn: "Mình sẽ nhắn địa chỉ cho bạn ngay khi rời khỏi nhà."
    }, {
      context: "Phản ứng nhanh khi phòng nóng",
      en: "It's pretty warm in here. I<strong class='text-[#b45309]'>'ll turn on</strong> the fan.",
      vn: "Trong này hơi nóng nhỉ. Để mình bật quạt lên."
    }],
    neg: [{
      context: "Cam kết giữ bí mật",
      en: "Thanks for telling me — I <strong class='text-[#b45309]'>won't mention</strong> it to anyone.",
      vn: "Cảm ơn đã chia sẻ — mình sẽ không nói với ai đâu."
    }, {
      context: "Từ chối lịch hẹn tối nay",
      en: "I'm exhausted today, so I <strong class='text-[#b45309]'>won't stay</strong> out late tonight.",
      vn: "Hôm nay mình mệt rã rời rồi, tối nay mình không đi chơi khuya đâu."
    }]
  }]
}, {
  id: "reg-pres-cont",
  type: "present-cont",
  title: "Hiện tại tiếp diễn",
  enName: "Present Continuous",
  summary: "S + am/is/are + V-ing",
  pos: ["S", "+", "am / is / are", "+", "V-ing"],
  neg: ["S", "+", "am not / isn't / aren't", "+", "V-ing"],
  note: "Ngoài hành động ngay lúc nói, người bản xứ dùng thì này rất nhiều cho lịch hẹn chắc chắn trong tương lai gần.",
  usages: [{
    desc: "Đang xảy ra ngay lúc nói",
    pos: [{
      context: "Nghe điện thoại khi đang bận",
      en: "Hold on, I<strong class='text-[#b45309]'>'m just finishing</strong> an email. Give me two minutes.",
      vn: "Đợi mình chút, mình đang gửi nốt cái email. Cho mình hai phút nhé."
    }, {
      context: "Nhắn tin báo vị trí",
      en: "We<strong class='text-[#b45309]'>'re waiting</strong> for you right outside the main gate.",
      vn: "Tụi mình đang đợi bạn ngay ngoài cổng chính đây."
    }],
    neg: [{
      context: "Giải thích khi chưa bắt đầu họp",
      en: "I<strong class='text-[#b45309]'>'m not sharing</strong> my screen yet — wait a second.",
      vn: "Mình chưa chia sẻ màn hình đâu — đợi mình một chút."
    }, {
      context: "Nhắc khéo trong lớp học",
      en: "Hey, they <strong class='text-[#b45309]'>aren't paying</strong> attention to the instructions.",
      vn: "Này, họ đang không để ý phần hướng dẫn kìa."
    }]
  }, {
    desc: "Đang diễn ra dạo gần đây",
    pos: [{
      context: "Hỏi thăm cuộc sống bạn bè",
      en: "I<strong class='text-[#b45309]'>'m looking</strong> for a quieter room closer to campus.",
      vn: "Dạo này mình đang tìm một phòng trọ yên tĩnh hơn gần trường."
    }, {
      context: "Nói về kế hoạch tự học",
      en: "She<strong class='text-[#b45309]'>'s practicing</strong> speaking every evening for her VSTEP test.",
      vn: "Dạo này tối nào cô ấy cũng luyện nói để thi VSTEP."
    }],
    neg: [{
      context: "Than phiền với bạn thân",
      en: "I<strong class='text-[#b45309]'>'m not sleeping</strong> well lately because of the noisy street.",
      vn: "Dạo gần đây mình ngủ không ngon vì ngoài đường ồn quá."
    }, {
      context: "Cập nhật tình hình công việc",
      en: "Sales <strong class='text-[#b45309]'>aren't growing</strong> as fast as we hoped this month.",
      vn: "Tháng này doanh số chưa tăng nhanh như bên mình kỳ vọng."
    }]
  }, {
    desc: "Kế hoạch đã chốt lịch trong tương lai gần",
    pos: [{
      context: "Rủ nhau đi ăn nhưng bận lịch",
      en: "Sorry, I<strong class='text-[#b45309]'>'m meeting</strong> my team lead for lunch tomorrow.",
      vn: "Tiếc quá, trưa mai mình hẹn ăn trưa với trưởng nhóm rồi."
    }, {
      context: "Kể kế hoạch nghỉ phép",
      en: "We<strong class='text-[#b45309]'>'re flying</strong> to Da Nang on Friday morning.",
      vn: "Sáng thứ Sáu tụi mình bay ra Đà Nẵng."
    }],
    neg: [{
      context: "Báo lại lịch trực cuối tuần",
      en: "I<strong class='text-[#b45309]'>'m not coming</strong> to the office this Saturday.",
      vn: "Thứ Bảy này mình không lên văn phòng đâu."
    }, {
      context: "Cập nhật danh sách tham dự",
      en: "Minh <strong class='text-[#b45309]'>isn't joining</strong> tonight's dinner because he's out of town.",
      vn: "Tối nay Minh không đi ăn cùng vì cậu ấy đang đi công tác rồi."
    }]
  }]
}, {
  id: "reg-pres-perf",
  type: "present-perf",
  title: "Hiện tại hoàn thành",
  enName: "Present Perfect",
  summary: "S + have/has + V3/ed",
  pos: ["S", "+", "have / has", "+", "V3/ed"],
  neg: ["S", "+", "haven't / hasn't", "+", "V3/ed"],
  note: "Đừng kèm mốc thời gian đã đóng (như yesterday, last year) với thì này. Dùng for + khoảng thời gian, since + mốc bắt đầu.",
  usages: [{
    desc: "Trải nghiệm tính tới hiện tại (không nêu rõ lúc nào)",
    pos: [{
      context: "Bàn chuyện chọn quán ăn",
      en: "I<strong class='text-[#b45309]'>'ve eaten</strong> there before, and the portions are huge.",
      vn: "Mình từng ăn ở đó rồi, phần ăn đầy đặn lắm."
    }, {
      context: "Kể kinh nghiệm du lịch",
      en: "She <strong class='text-[#b45309]'>has visited</strong> Hoi An twice and still loves it.",
      vn: "Cô ấy đi Hội An hai lần rồi mà vẫn mê."
    }],
    neg: [{
      context: "Hỏi bạn đã xem phim chưa",
      en: "No spoilers please — I <strong class='text-[#b45309]'>haven't watched</strong> the final episode yet.",
      vn: "Đừng kể trước nhé — mình chưa xem tập cuối đâu."
    }, {
      context: "Trao đổi với quản lý",
      en: "He <strong class='text-[#b45309]'>hasn't used</strong> this software before, so let's show him around.",
      vn: "Anh ấy chưa dùng phần mềm này bao giờ, tụi mình hướng dẫn giúp nhé."
    }]
  }, {
    desc: "Bắt đầu từ quá khứ và vẫn tiếp diễn đến bây giờ",
    pos: [{
      context: "Hỏi thăm thâm niên công việc",
      en: "I<strong class='text-[#b45309]'>'ve worked</strong> at this hospital for nearly four years.",
      vn: "Tôi làm việc ở bệnh viện này gần bốn năm rồi."
    }, {
      context: "Nói về tình bạn lâu năm",
      en: "They <strong class='text-[#b45309]'>have known</strong> each other since high school.",
      vn: "Họ quen nhau từ hồi cấp ba đến giờ."
    }],
    neg: [{
      context: "Gặp lại bạn cũ",
      en: "Long time no see! We <strong class='text-[#b45309]'>haven't caught up</strong> in ages.",
      vn: "Lâu quá không gặp! Bao lâu rồi tụi mình chưa ngồi trò chuyện."
    }, {
      context: "Kiểm tra đơn đặt hàng",
      en: "I <strong class='text-[#b45309]'>haven't received</strong> any confirmation email since Monday.",
      vn: "Từ thứ Hai đến giờ mình vẫn chưa nhận được email xác nhận nào."
    }]
  }]
}];
var VERB_TOBE_TENSES = [{
  id: "be-present",
  type: "present",
  title: "Hiện tại đơn với tobe",
  enName: "am / is / are",
  summary: "S + am/is/are + ...",
  pos: ["S", "+", "am / is / are", "+", "..."],
  neg: ["S", "+", "am not / isn't / aren't", "+", "..."],
  note: "Dùng tobe khi sau chủ ngữ là tính từ (busy, ready), danh từ (a designer) hoặc nơi chốn (at home).",
  usages: [{
    desc: "Tình trạng, đặc điểm, vai trò ở hiện tại",
    pos: [{
      context: "Trả lời đồng nghiệp qua tin nhắn",
      en: "I<strong class='text-[#b45309]'>'m</strong> free after 3 p.m. if you want to chat.",
      vn: "Sau 3 giờ chiều mình rảnh, nếu bạn muốn trao đổi nhé."
    }, {
      context: "Khen quán mới với bạn bè",
      en: "The coffee here <strong class='text-[#b45309]'>is</strong> really good and the staff <strong class='text-[#b45309]'>are</strong> friendly.",
      vn: "Cà phê ở đây rất ngon và nhân viên thân thiện."
    }],
    neg: [{
      context: "Báo tin cho bạn khi xem giá",
      en: "Don't worry, the ticket <strong class='text-[#b45309]'>isn't</strong> as expensive as I thought.",
      vn: "Đừng lo, vé không đắt như mình tưởng đâu."
    }, {
      context: "Giải thích khi chưa sẵn sàng",
      en: "We <strong class='text-[#b45309]'>aren't</strong> ready to launch the new page yet.",
      vn: "Bên mình vẫn chưa sẵn sàng mở trang mới."
    }]
  }]
}, {
  id: "be-past",
  type: "past",
  title: "Quá khứ đơn với tobe",
  enName: "was / were",
  summary: "S + was/were + ...",
  pos: ["S", "+", "was / were", "+", "..."],
  neg: ["S", "+", "wasn't / weren't", "+", "..."],
  note: "I / he / she / it / danh từ số ít → was. You / we / they / danh từ số nhiều → were.",
  usages: [{
    desc: "Trạng thái, nơi chốn đã qua trong quá khứ",
    pos: [{
      context: "Review chuyến đi với bạn bè",
      en: "The trip to Da Lat <strong class='text-[#b45309]'>was</strong> exhausting, but totally worth it.",
      vn: "Chuyến đi Đà Lạt hơi mệt nhưng thật sự rất đáng."
    }, {
      context: "Kể về thời sinh viên",
      en: "Nam and I <strong class='text-[#b45309]'>were</strong> roommates during our first year.",
      vn: "Nam và mình từng ở cùng phòng hồi năm nhất đại học."
    }],
    neg: [{
      context: "Xin lỗi vì phản hồi chậm",
      en: "Sorry, I <strong class='text-[#b45309]'>wasn't</strong> at my desk when you stopped by.",
      vn: "Xin lỗi nhé, lúc bạn ghé qua mình không có ở bàn làm việc."
    }, {
      context: "Nhận xét sau buổi sự kiện",
      en: "The sound system <strong class='text-[#b45309]'>wasn't</strong> clear, so people <strong class='text-[#b45309]'>weren't</strong> happy.",
      vn: "Âm thanh không rõ nên mọi người không hài lòng lắm."
    }]
  }]
}, {
  id: "be-future",
  type: "future",
  title: "Tương lai đơn với tobe",
  enName: "will be / won't be",
  summary: "S + will be + ...",
  pos: ["S", "+", "will be", "+", "..."],
  neg: ["S", "+", "won't be", "+", "..."],
  note: "Sau will / won't luôn là be nguyên mẫu (không dùng will is hay will are).",
  usages: [{
    desc: "Dự đoán trạng thái hoặc lịch có mặt sắp tới",
    pos: [{
      context: "Báo giờ quay lại cho đồng nghiệp",
      en: "I<strong class='text-[#b45309]'>'ll be</strong> back in the office around 2 p.m.",
      vn: "Khoảng 2 giờ chiều mình sẽ quay lại văn phòng."
    }, {
      context: "Tư vấn cho khách hàng",
      en: "Friday mornings <strong class='text-[#b45309]'>will be</strong> much quieter if you want to drop by.",
      vn: "Sáng thứ Sáu sẽ vắng hơn nhiều nếu bạn muốn ghé qua."
    }],
    neg: [{
      context: "Xin đổi lịch hẹn",
      en: "I <strong class='text-[#b45309]'>won't be</strong> available tomorrow morning — can we do 3 p.m.?",
      vn: "Sáng mai mình không rảnh rồi — mình dời sang 3 giờ chiều được không?"
    }, {
      context: "Trấn an đồng đội trước buổi thuyết trình",
      en: "Relax, it <strong class='text-[#b45309]'>won't be</strong> as tough as last week's pitch.",
      vn: "Thư giãn đi, sẽ không căng như buổi trình bày tuần trước đâu."
    }]
  }]
}];
var VERB_PARAGRAPHS = [{
  id: "para-1",
  code: "Đoạn 1",
  title: "Một ngày đi làm bình thường",
  count: 4,
  vn: "Tôi là nhân viên văn phòng và công ty tôi ở khá gần nhà. Mỗi sáng tôi thường đi bộ đi làm để tiết kiệm thời gian. Tối qua trời rất mát nên tôi đã ra công viên chạy bộ cùng bạn. Ngày mai tôi sẽ rảnh sớm hơn nên tôi sẽ nấu một bữa tối ngon ở nhà.",
  vocab: "office worker · pretty close to · walk to work · save time · cool · go jogging · free · earlier · cook dinner",
  enHtml: "<strong class='text-[#b45309]'>I'm</strong> an office worker, and my company <strong class='text-[#b45309]'>is</strong> pretty close to my home. Every morning, I usually <strong class='text-[#0f172a]'>walk</strong> to work to save time. Last night the weather <strong class='text-[#b45309]'>was</strong> really cool, so I <strong class='text-[#0f172a]'>went jogging</strong> in the park with a friend. Tomorrow <strong class='text-[#b45309]'>I'll be</strong> free earlier, so <strong class='text-[#0f172a]'>I'll cook</strong> a nice dinner at home."
}, {
  id: "para-2",
  code: "Đoạn 2",
  title: "Quán cà phê & hẹn bạn cuối tuần",
  count: 6,
  vn: "Cuối tuần này tôi khá bận nhưng chiều Chủ nhật tôi sẽ rảnh. Bạn thân của tôi đã sống ở thành phố này được ba năm rồi. Tuần trước chúng tôi đã thử một quán cà phê mới và đồ uống ở đó rất ngon. Tuy nhiên, quán hơi đông nên chúng tôi không ở lại lâu. Dạo này tôi đang tìm một quán yên tĩnh hơn để ngồi đọc sách. Nếu quán mới ổn, tôi sẽ nhắn bạn ngay và mọi người sẽ rất vui.",
  vocab: "pretty busy · free · best friend · for three years · try · a new cafe · a bit crowded · stay long · look for · quieter · text you · right away",
  enHtml: "<strong class='text-[#b45309]'>I'm</strong> pretty busy this weekend, but <strong class='text-[#b45309]'>I'll be</strong> free on Sunday afternoon. My best friend <strong class='text-[#0f172a]'>has lived</strong> in this city for three years. Last week we <strong class='text-[#0f172a]'>tried</strong> a new cafe, and the drinks there <strong class='text-[#b45309]'>were</strong> really good. However, the place <strong class='text-[#b45309]'>was</strong> a bit crowded, so we <strong class='text-[#0f172a]'>didn't stay</strong> long. These days <strong class='text-[#0f172a]'>I'm looking for</strong> a quieter place to read books. If the new place <strong class='text-[#b45309]'>is</strong> good, <strong class='text-[#0f172a]'>I'll text</strong> you right away, and everyone <strong class='text-[#b45309]'>will be</strong> really happy."
}];
var VERB_MODALS = [{
  name: "can / can't",
  meaning: "Có thể / không thể",
  desc: "Khả năng, kỹ năng hoặc sự cho phép.",
  examples: [{
    en: "I <strong class='text-[#b45309]'>can pay</strong> by QR code, right?",
    vn: "Mình thanh toán bằng mã QR được đúng không?"
  }, {
    en: "Sorry, I <strong class='text-[#b45309]'>can't open</strong> that file on my phone.",
    vn: "Xin lỗi nhé, mình không mở được tệp đó trên điện thoại."
  }]
}, {
  name: "should / shouldn't",
  meaning: "Nên / không nên",
  desc: "Lời khuyên hoặc gợi ý hợp lý.",
  examples: [{
    en: "You <strong class='text-[#b45309]'>should leave</strong> early to avoid traffic.",
    vn: "Bạn nên đi sớm để tránh kẹt xe."
  }, {
    en: "You <strong class='text-[#b45309]'>shouldn't stay</strong> up late before the presentation.",
    vn: "Bạn không nên thức khuya trước buổi thuyết trình."
  }]
}, {
  name: "must / have to",
  meaning: "Phải",
  desc: "Bắt buộc hoặc quy định (he/she/it → has to).",
  examples: [{
    en: "I <strong class='text-[#b45309]'>have to finish</strong> this slide before noon.",
    vn: "Mình phải làm xong slide này trước giờ trưa."
  }, {
    en: "Visitors <strong class='text-[#b45309]'>must sign in</strong> at the front desk.",
    vn: "Khách phải đăng ký ở quầy lễ tân."
  }]
}, {
  name: "will / won't",
  meaning: "Sẽ / sẽ không",
  desc: "Ý định, lời hứa hoặc dự đoán.",
  examples: [{
    en: "I<strong class='text-[#b45309]'>'ll meet</strong> you downstairs in five minutes.",
    vn: "Năm phút nữa mình xuống sảnh gặp bạn nhé."
  }, {
    en: "We <strong class='text-[#b45309]'>won't charge</strong> extra for delivery.",
    vn: "Bên mình sẽ không tính thêm phí giao hàng."
  }]
}, {
  name: "may / might",
  meaning: "Có thể (chưa chắc)",
  desc: "Khả năng xảy ra, chưa chắc chắn.",
  examples: [{
    en: "Bring a raincoat — it <strong class='text-[#b45309]'>might rain</strong> later.",
    vn: "Mang áo mưa đi — lát nữa có thể mưa đó."
  }, {
    en: "We <strong class='text-[#b45309]'>may need</strong> ten more minutes to wrap up.",
    vn: "Bên mình có thể cần thêm mười phút để chốt."
  }]
}, {
  name: "don't / doesn't have to",
  meaning: "Không cần phải",
  desc: "Không bắt buộc (khác mustn't là cấm làm).",
  examples: [{
    en: "You <strong class='text-[#b45309]'>don't have to pay</strong> now — split it later.",
    vn: "Bạn không cần trả ngay đâu — lát nữa chia sau."
  }, {
    en: "She <strong class='text-[#b45309]'>doesn't have to commute</strong> on Fridays.",
    vn: "Thứ Sáu cô ấy không cần lên công ty."
  }]
}];
var VERB_MODAL_PARAGRAPHS = [{
  id: "modal-para-1",
  code: "Đoạn 1",
  title: "Lời khuyên trước buổi phỏng vấn",
  count: 4,
  vn: "Bạn trông hơi căng thẳng vì buổi phỏng vấn ngày mai. Bạn nên đi ngủ sớm tối nay và không nên thức quá khuya. Bạn phải mang theo một bản CV in sẵn, nhưng bạn không cần phải mặc vest quá trang trọng đâu. Nếu bạn giữ bình tĩnh, bạn chắc chắn có thể trả lời tốt mọi câu hỏi.",
  vocab: "nervous · interview · go to bed early · stay up late · printed copy of your CV · formal suit · stay calm · answer every question",
  enHtml: "You look a bit nervous about tomorrow's interview. You <strong class='text-[#b45309]'>should go</strong> to bed early tonight and <strong class='text-[#b45309]'>shouldn't stay</strong> up too late. You <strong class='text-[#b45309]'>have to bring</strong> a printed copy of your CV, though you <strong class='text-[#b45309]'>don't have to wear</strong> a formal suit. If you stay calm, you <strong class='text-[#b45309]'>can answer</strong> every question well."
}, {
  id: "modal-para-2",
  code: "Đoạn 2",
  title: "Quy định & kế hoạch chuyến công tác",
  count: 6,
  vn: "Nhóm chúng tôi sẽ có một chuyến công tác ngắn vào thứ Năm tới. Mọi người phải có mặt ở sân bay trước 7 giờ sáng vì chuyến bay có thể khởi hành đúng giờ. Trưởng nhóm nói chúng tôi phải gửi tài liệu trước cho khách, nên tôi không thể về sớm tối nay. Tuy nhiên, bạn không cần phải mang theo laptop đâu vì phòng họp đã có sẵn máy tính rồi. Chúng ta cũng không được quên thẻ nhân viên khi vào tòa nhà. Tôi sẽ nhắn cho cả nhóm ngay khi xe tới.",
  vocab: "business trip · next Thursday · airport · flight · leave on time · slides · leave early · laptop · meeting room · staff IDs · text the group",
  enHtml: "Our team <strong class='text-[#b45309]'>will have</strong> a short business trip next Thursday. Everyone <strong class='text-[#b45309]'>has to arrive</strong> at the airport before 7 a.m. because the flight <strong class='text-[#b45309]'>might leave</strong> on time. Our lead says we <strong class='text-[#b45309]'>must send</strong> the slides to the client first, so I <strong class='text-[#b45309]'>can't leave</strong> early tonight. However, you <strong class='text-[#b45309]'>don't have to bring</strong> a laptop since the meeting room already has computers. We also <strong class='text-[#b45309]'>mustn't forget</strong> our staff IDs when we enter the building. <strong class='text-[#b45309]'>I'll text</strong> the group as soon as the car arrives."
}];
var VERB_PASSIVE_FORMS = [{
  tense: "Hiện tại đơn",
  tobe: "is / are",
  v3: "sent",
  en: "The report <strong class='text-[#b45309]'>is</strong> <strong class='text-[#0f172a]'>sent</strong> every Friday.",
  vn: "Báo cáo được gửi vào mỗi thứ Sáu."
}, {
  tense: "Quá khứ đơn",
  tobe: "was / were",
  v3: "sent",
  en: "The report <strong class='text-[#b45309]'>was</strong> <strong class='text-[#0f172a]'>sent</strong> yesterday.",
  vn: "Báo cáo đã được gửi hôm qua."
}, {
  tense: "Tương lai đơn",
  tobe: "will be",
  v3: "sent",
  en: "The report <strong class='text-[#b45309]'>will be</strong> <strong class='text-[#0f172a]'>sent</strong> tomorrow.",
  vn: "Báo cáo sẽ được gửi ngày mai."
}, {
  tense: "Can (Modal)",
  tobe: "can be",
  v3: "sent",
  en: "The report <strong class='text-[#b45309]'>can be</strong> <strong class='text-[#0f172a]'>sent</strong> by email.",
  vn: "Báo cáo có thể được gửi qua email."
}, {
  tense: "Should (Modal)",
  tobe: "should be",
  v3: "sent",
  en: "The report <strong class='text-[#b45309]'>should be</strong> <strong class='text-[#0f172a]'>sent</strong> before noon.",
  vn: "Báo cáo nên được gửi trước giờ trưa."
}];
var VERB_PASSIVE_QUIZ_1 = [{
  context: "Cập nhật khi lấy xe ở tiệm sửa",
  text: "The brakes ________ this morning, so it's safe to drive now.",
  options: ["fixed", "were fixed"],
  correct: "were fixed",
  vn: "Phanh xe đã được sửa xong sáng nay, giờ lái an toàn rồi.",
  exp: "Phanh xe không tự sửa mà ĐƯỢC sửa (bị động quá khứ) → were fixed."
}, {
  context: "Kể kế hoạch của anh trai bạn",
  text: "My brother ________ a small coffee shop next month.",
  options: ["will open", "will be opened"],
  correct: "will open",
  vn: "Anh trai tôi sẽ mở một quán cà phê nhỏ vào tháng tới.",
  exp: "Anh trai CHỦ ĐỘNG mở quán → will open."
}, {
  context: "Thông báo lịch vệ sinh văn phòng",
  text: "The kitchen area ________ every Friday afternoon.",
  options: ["cleans", "is cleaned"],
  correct: "is cleaned",
  vn: "Khu vực bếp được dọn dẹp vào mỗi chiều thứ Sáu.",
  exp: "Khu bếp ĐƯỢC dọn (bị động hiện tại đơn) → is cleaned."
}, {
  context: "Nói về nguồn gốc một công cụ trong nhóm",
  text: "Our team ________ this booking app in less than two months.",
  options: ["built", "was built"],
  correct: "built",
  vn: "Nhóm chúng tôi đã xây dựng ứng dụng đặt lịch này trong chưa đầy hai tháng.",
  exp: "Nhóm CHỦ ĐỘNG xây ứng dụng → built."
}, {
  context: "Nhắc khách về ngôn ngữ sử dụng tại quầy",
  text: "English ________ at the front desk, so feel free to ask.",
  options: ["speaks", "is spoken"],
  correct: "is spoken",
  vn: "Ở quầy lễ tân có thể nói tiếng Anh nên bạn cứ thoải mái hỏi nhé.",
  exp: "Tiếng Anh ĐƯỢC nói → is spoken."
}, {
  context: "Giới thiệu tính năng mới của ứng dụng",
  level: "B1–B2",
  text: "The new feature ________ to cut down waiting time at checkout.",
  options: ["designed", "was designed"],
  correct: "was designed",
  vn: "Tính năng mới được thiết kế để rút ngắn thời gian chờ thanh toán.",
  exp: "Tính năng ĐƯỢC thiết kế → was designed."
}, {
  context: "Kết thúc buổi phỏng vấn với ứng viên",
  level: "B1–B2",
  text: "Final results ________ by email early next week.",
  options: ["will send", "will be sent"],
  correct: "will be sent",
  vn: "Kết quả cuối cùng sẽ được gửi qua email vào đầu tuần tới.",
  exp: "Kết quả SẼ ĐƯỢC gửi → will be sent."
}];
var VERB_PASSIVE_PARAGRAPH = {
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

var VerbSectionRegular = function VerbSectionRegular() {
  var _useState13 = useState(["reg-present"]),
    _useState14 = _slicedToArray(_useState13, 2),
    openIds = _useState14[0],
    setOpenIds = _useState14[1];
  var allOpen = openIds.length === VERB_REGULAR_TENSES.length;
  var toggleOne = function toggleOne(id) {
    setOpenIds(function (prev) {
      return prev.includes(id) ? prev.filter(function (x) {
        return x !== id;
      }) : [].concat(_toConsumableArray(prev), [id]);
    });
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "verb-regular",
    className: "space-y-4 scroll-mt-20"
  }, /*#__PURE__*/React.createElement(VerbHeading, {
    step: "01",
    title: "\u0110\u1ED9ng t\u1EEB h\xE0nh \u0111\u1ED9ng",
    subtitle: "B\u1EA5m v\xE0o \xF4 c\xF4ng th\u1EE9c \u0111\u1EC3 xem gi\u1EA3i th\xEDch; b\u1EA5m v\xE0o t\u1EEBng c\xE2u v\xED d\u1EE5 \u0111\u1EC3 xem ngh\u0129a ti\u1EBFng Vi\u1EC7t.",
    action: /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return setOpenIds(allOpen ? [] : VERB_REGULAR_TENSES.map(function (t) {
          return t.id;
        }));
      },
      className: "self-start sm:self-auto px-3 py-1.5 rounded-[7px] text-xs font-medium border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] transition-colors"
    }, allOpen ? "Thu gọn tất cả" : "Mở tất cả 5 thì")
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5"
  }, VERB_REGULAR_TENSES.map(function (tense) {
    return /*#__PURE__*/React.createElement(VerbTenseCard, {
      key: tense.id,
      tense: tense,
      isOpen: openIds.includes(tense.id),
      onToggle: function onToggle() {
        return toggleOne(tense.id);
      },
      accent: "blue"
    });
  })));
};
var VerbSectionToBe = function VerbSectionToBe() {
  var _useState15 = useState(["be-present"]),
    _useState16 = _slicedToArray(_useState15, 2),
    openIds = _useState16[0],
    setOpenIds = _useState16[1];
  var allOpen = openIds.length === VERB_TOBE_TENSES.length;
  var toggleOne = function toggleOne(id) {
    setOpenIds(function (prev) {
      return prev.includes(id) ? prev.filter(function (x) {
        return x !== id;
      }) : [].concat(_toConsumableArray(prev), [id]);
    });
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "verb-tobe",
    className: "space-y-4 scroll-mt-20"
  }, /*#__PURE__*/React.createElement(VerbHeading, {
    step: "02",
    title: "\u0110\u1ED9ng t\u1EEB tobe",
    subtitle: "D\xF9ng \u0111\u1EC3 mi\xEAu t\u1EA3 t\xEDnh ch\u1EA5t, c\u1EA3m x\xFAc, vai tr\xF2 ho\u1EB7c v\u1ECB tr\xED (th\xEC, l\xE0, \u1EDF).",
    action: /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return setOpenIds(allOpen ? [] : VERB_TOBE_TENSES.map(function (t) {
          return t.id;
        }));
      },
      className: "self-start sm:self-auto px-3 py-1.5 rounded-[7px] text-xs font-medium border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] transition-colors"
    }, allOpen ? "Thu gọn tất cả" : "Mở tất cả 3 thì")
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement(VerbFormulaStrip, {
    parts: ["S", "+", "tobe", "+", "Adj"],
    interactive: false,
    accent: "emerald"
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#475569] leading-relaxed"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "Mi\xEAu t\u1EA3 cho ch\u1EE7 ng\u1EEF"), " (c\u1EA3m x\xFAc, t\xEDnh c\xE1ch, \u0111\u1EB7c \u0111i\u1EC3m...).")), /*#__PURE__*/React.createElement("div", {
    className: "pt-2 border-t border-[#e6e3da] mt-auto"
  }, /*#__PURE__*/React.createElement(VerbContextExample, {
    item: {
      en: "I<strong class='text-[#b45309]'>'m</strong> a bit swamped this morning.",
      vn: "Sáng nay mình hơi ngập việc một chút."
    }
  }), /*#__PURE__*/React.createElement(VerbContextExample, {
    item: {
      en: "Everyone on this team <strong class='text-[#b45309]'>is</strong> easy to talk to.",
      vn: "Ai trong nhóm này cũng dễ nói chuyện."
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-1.5"
  }, /*#__PURE__*/React.createElement(VerbFormulaStrip, {
    parts: ["S", "+", "tobe", "+", "Cụm danh từ"],
    interactive: false,
    accent: "emerald"
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#475569] leading-relaxed"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "Gi\u1EDBi thi\u1EC7u ch\u1EE7 ng\u1EEF \u2014 S l\xE0 ..."), " (ngh\u1EC1 nghi\u1EC7p, vai tr\xF2, m\u1ED1i quan h\u1EC7...).")), /*#__PURE__*/React.createElement("div", {
    className: "pt-2 border-t border-[#e6e3da] mt-auto"
  }, /*#__PURE__*/React.createElement(VerbContextExample, {
    item: {
      en: "Lan <strong class='text-[#b45309]'>is</strong> our account manager for this project.",
      vn: "Lan là quản lý phụ trách dự án này bên mình."
    }
  }), /*#__PURE__*/React.createElement(VerbContextExample, {
    item: {
      en: "This <strong class='text-[#b45309]'>is</strong> my new work number.",
      vn: "Đây là số điện thoại công việc mới của mình."
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5"
  }, VERB_TOBE_TENSES.map(function (tense) {
    return /*#__PURE__*/React.createElement(VerbTenseCard, {
      key: tense.id,
      tense: tense,
      isOpen: openIds.includes(tense.id),
      onToggle: function onToggle() {
        return toggleOne(tense.id);
      },
      accent: "emerald"
    });
  })));
};
var VerbSectionComparison = function VerbSectionComparison() {
  return /*#__PURE__*/React.createElement("section", {
    id: "verb-compare",
    className: "space-y-4 scroll-mt-20"
  }, /*#__PURE__*/React.createElement(VerbHeading, {
    step: "03",
    title: "L\u01B0u \xFD: Kh\xF4ng gh\xE9p tobe + \u0111\u1ED9ng t\u1EEB th\u01B0\u1EDDng",
    subtitle: "M\u1ED9t c\xE2u \u0111\u01A1n ch\u1EC9 d\xF9ng m\u1ED9t \u0111\u1ED9ng t\u1EEB ch\xEDnh: ho\u1EB7c h\xE0nh \u0111\u1ED9ng, ho\u1EB7c tobe."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-3.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-[#b45309] mb-1"
  }, "Ngo\u1EA1i l\u1EC7 1 \xB7 Th\xEC ti\u1EBFp di\u1EC5n"), /*#__PURE__*/React.createElement("div", {
    className: "font-mono text-sm font-bold text-[#0f172a] mb-1"
  }, "S + tobe + ", /*#__PURE__*/React.createElement(VerbFormat, {
    text: "V-ing"
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#475569]"
  }, "I'm heading to the office now.")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-3.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-[#0f172a] mb-1"
  }, "Ngo\u1EA1i l\u1EC7 2 \xB7 C\xE2u b\u1ECB \u0111\u1ED9ng"), /*#__PURE__*/React.createElement("div", {
    className: "font-mono text-sm font-bold text-[#0f172a] mb-1"
  }, "S + tobe + ", /*#__PURE__*/React.createElement(VerbFormat, {
    text: "V3/ed"
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#475569]"
  }, "The report is saved on the shared drive."))), /*#__PURE__*/React.createElement("div", {
    className: "divide-y divide-[#e6e3da] rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/40"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-x-2.5 gap-y-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[#b91c1c] line-through"
  }, "I am agree with you."), /*#__PURE__*/React.createElement("span", {
    className: "text-[#94a3b8]"
  }, "\u2192"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-[#14532d]"
  }, "I agree with you.")), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b] shrink-0"
  }, "b\u1ECF am tr\u01B0\u1EDBc \u0111\u1ED9ng t\u1EEB th\u01B0\u1EDDng")), /*#__PURE__*/React.createElement("div", {
    className: "px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-x-2.5 gap-y-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[#b91c1c] line-through"
  }, "She isn't come today."), /*#__PURE__*/React.createElement("span", {
    className: "text-[#94a3b8]"
  }, "\u2192"), /*#__PURE__*/React.createElement("span", {
    className: "font-semibold text-[#14532d]"
  }, "She isn't coming. / She didn't come.")), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b] shrink-0"
  }, "d\xF9ng V-ing ho\u1EB7c m\u01B0\u1EE3n didn't"))), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b]"
  }, "Mu\u1ED1n n\xEAu 2 h\xE0nh \u0111\u1ED9ng trong m\u1ED9t c\xE2u, n\u1ED1i b\u1EB1ng t\u1EEB n\u1ED1i (", /*#__PURE__*/React.createElement("em", null, "and, but, so, because..."), ").")));
};
var VerbSectionParagraphs = function VerbSectionParagraphs() {
  return /*#__PURE__*/React.createElement("section", {
    id: "verb-paragraphs",
    className: "space-y-4 scroll-mt-20"
  }, /*#__PURE__*/React.createElement(VerbHeading, {
    step: "BT",
    title: "Di\u1EC5n \u0111\u1EA1t \u0111o\u1EA1n v\u0103n: \u0110\u1ED9ng t\u1EEB th\u01B0\u1EDDng & tobe",
    subtitle: "Vi\u1EBFt c\u1EA3 \u0111o\u1EA1n sang ti\u1EBFng Anh r\u1ED3i b\u1EA5m N\u1ED9p b\xE0i \u0111\u1EC3 xem b\xE0i vi\u1EBFt m\u1EABu.",
    action: /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-1.5 shrink-0"
    }, /*#__PURE__*/React.createElement("span", {
      className: "px-2 py-0.5 rounded-[5px] bg-[#f0eee8] border border-[#d4d0c5] text-[#0f172a] text-[11px] font-semibold"
    }, "\u0111\u1ED9ng t\u1EEB th\u01B0\u1EDDng"), /*#__PURE__*/React.createElement("span", {
      className: "px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e] text-[11px] font-semibold"
    }, "tobe"))
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, VERB_PARAGRAPHS.map(function (para) {
    return /*#__PURE__*/React.createElement(VerbParagraphCard, {
      key: para.id,
      para: para
    });
  })));
};
var VerbSectionModals = function VerbSectionModals() {
  return /*#__PURE__*/React.createElement("section", {
    id: "verb-modals",
    className: "space-y-4 scroll-mt-20"
  }, /*#__PURE__*/React.createElement(VerbHeading, {
    step: "04",
    title: "\u0110\u1ED9ng t\u1EEB khi\u1EBFm khuy\u1EBFt (Modal Verbs)",
    subtitle: "Th\u1EC3 hi\u1EC7n kh\u1EA3 n\u0103ng, l\u1EDDi khuy\xEAn, quy \u0111\u1ECBnh ho\u1EB7c m\u1EE9c \u0111\u1ED9 ch\u1EAFc ch\u1EAFn."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] px-4 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] text-center space-y-2.5"
  }, /*#__PURE__*/React.createElement(VerbFormulaStrip, {
    parts: ["S", "+", "Modal Verb", "+", "Vo"],
    accent: "amber",
    centered: true
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b]"
  }, "Lu\xF4n \u0111i v\u1EDBi ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, /*#__PURE__*/React.createElement(VerbFormat, {
    text: "Vo"
  }), " nguy\xEAn m\u1EABu"), " \u2014 kh\xF4ng th\xEAm ", /*#__PURE__*/React.createElement("em", null, "-s/-es"), ", ", /*#__PURE__*/React.createElement("em", null, "-ing"), " hay ", /*#__PURE__*/React.createElement("em", null, "to"), " sau Modal Verb.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3"
  }, VERB_MODALS.map(function (m) {
    return /*#__PURE__*/React.createElement("div", {
      key: m.name,
      className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col gap-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "space-y-1.5"
    }, /*#__PURE__*/React.createElement("h3", {
      className: "text-[14.5px] font-extrabold text-[#0f172a] font-mono"
    }, m.name), /*#__PURE__*/React.createElement("span", {
      className: "inline-block px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e] text-[11px] font-semibold"
    }, m.meaning), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-[#475569] leading-relaxed"
    }, m.desc)), /*#__PURE__*/React.createElement("div", {
      className: "pt-2 border-t border-[#e6e3da] mt-auto"
    }, m.examples.map(function (ex, i) {
      return /*#__PURE__*/React.createElement(VerbContextExample, {
        key: i,
        item: ex
      });
    })));
  })), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-[#0f172a] uppercase tracking-wide"
  }, "Ph\xE2n bi\u1EC7t nhanh: must vs have to"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-3 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-mono font-bold text-[#0f172a] text-sm"
  }, "must"), /*#__PURE__*/React.createElement("p", {
    className: "text-[#475569]"
  }, "C\u1EA3m th\u1EA5y t\u1EF1 m\xECnh b\u1EAFt bu\u1ED9c, ho\u1EB7c nh\u1EA5n m\u1EA1nh quy \u0111\u1ECBnh nghi\xEAm."), /*#__PURE__*/React.createElement("p", {
    className: "text-[#0f172a]"
  }, /*#__PURE__*/React.createElement("em", null, "VD: I ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#b45309]"
  }, "must call"), " my mom tonight."), " (t\u1EF1 nh\u1EAFc m\xECnh)")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-3 space-y-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-mono font-bold text-[#0f172a] text-sm"
  }, "have to / has to"), /*#__PURE__*/React.createElement("p", {
    className: "text-[#475569]"
  }, "Do ho\xE0n c\u1EA3nh, l\u1ECBch tr\xECnh ho\u1EB7c lu\u1EADt l\u1EC7 b\xEAn ngo\xE0i y\xEAu c\u1EA7u."), /*#__PURE__*/React.createElement("p", {
    className: "text-[#0f172a]"
  }, /*#__PURE__*/React.createElement("em", null, "VD: She ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#b45309]"
  }, "has to wear"), " a uniform at work."), " (quy \u0111\u1ECBnh c\xF4ng ty)"))), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b] pt-2 border-t border-[#e6e3da]"
  }, "\u1EDE d\u1EA1ng ph\u1EE7 \u0111\u1ECBnh, ngh\u0129a kh\xE1c h\u1EB3n nhau: ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "mustn't"), " = c\u1EA5m l\xE0m \xB7 ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "don't / doesn't have to"), " = kh\xF4ng c\u1EA7n ph\u1EA3i l\xE0m.")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3 pt-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-end justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center justify-center h-6 px-2 rounded-[5px] bg-[#0f172a] text-white text-[11px] font-bold"
  }, "BT"), /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-extrabold text-[#0f172a]"
  }, "Di\u1EC5n \u0111\u1EA1t \u0111o\u1EA1n v\u0103n: \u0110\u1ED9ng t\u1EEB khi\u1EBFm khuy\u1EBFt")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-[#475569] mt-0.5"
  }, "Vi\u1EBFt c\u1EA3 \u0111o\u1EA1n sang ti\u1EBFng Anh r\u1ED3i b\u1EA5m N\u1ED9p b\xE0i \u0111\u1EC3 xem b\xE0i vi\u1EBFt m\u1EABu.")), /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e] text-[11px] font-semibold"
  }, "modal verb + Vo")), VERB_MODAL_PARAGRAPHS.map(function (para) {
    return /*#__PURE__*/React.createElement(VerbParagraphCard, {
      key: para.id,
      para: para
    });
  })));
};
var VerbSectionPassive = function VerbSectionPassive() {
  return /*#__PURE__*/React.createElement("section", {
    id: "verb-passive",
    className: "space-y-4 scroll-mt-20"
  }, /*#__PURE__*/React.createElement(VerbHeading, {
    step: "05",
    title: "C\xE2u b\u1ECB \u0111\u1ED9ng (Passive Voice)",
    subtitle: "D\xF9ng khi mu\u1ED1n nh\u1EA5n m\u1EA1nh s\u1EF1 vi\u1EC7c ho\u1EB7c \u0111\u1ED1i t\u01B0\u1EE3ng nh\u1EADn t\xE1c \u0111\u1ED9ng h\u01A1n l\xE0 ai l\xE0m."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] px-4 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] text-center space-y-2.5"
  }, /*#__PURE__*/React.createElement(VerbFormulaStrip, {
    parts: ["S", "+", "tobe (chia theo thì)", "+", "V3/ed"],
    accent: "amber",
    centered: true
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b]"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, /*#__PURE__*/React.createElement(VerbFormat, {
    text: "V3/ed"
  }), " lu\xF4n \u0111\u1EE9ng y\xEAn"), " \u2014 ch\u1EC9 c\u1EA7n \u0111\u1ED5i ", /*#__PURE__*/React.createElement("strong", null, "tobe"), " theo th\xEC c\u1EE7a c\xE2u.")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "divide-y divide-[#e6e3da] rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/50"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#64748b] sm:w-32 shrink-0"
  }, "Ch\u1EE7 \u0111\u1ED9ng \xB7 S t\u1EF1 l\xE0m"), /*#__PURE__*/React.createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/React.createElement(VerbContextExample, {
    item: {
      en: "Our team <strong class='text-[#0f172a]'>sent</strong> the proposal this morning.",
      vn: "Sáng nay nhóm chúng tôi đã gửi bản đề xuất."
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-[#92400e] sm:w-32 shrink-0"
  }, "B\u1ECB \u0111\u1ED9ng \xB7 S nh\u1EADn"), /*#__PURE__*/React.createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/React.createElement(VerbContextExample, {
    item: {
      en: "The proposal <strong class='text-[#b45309]'>was sent</strong> this morning.",
      vn: "Bản đề xuất đã được gửi sáng nay."
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto"
  }, /*#__PURE__*/React.createElement("div", {
    className: "min-w-[600px]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-12 gap-2 px-2 pb-2 border-b border-[#e6e3da] text-[10.5px] font-bold uppercase tracking-wider items-end"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col-span-2 text-[#64748b]"
  }, "Th\xEC / D\u1EA1ng"), /*#__PURE__*/React.createElement("div", {
    className: "col-span-2 text-center text-[#92400e]"
  }, "tobe \xB7 \u0110\u1ED5i theo th\xEC"), /*#__PURE__*/React.createElement("div", {
    className: "col-span-2 text-center text-[#475569]"
  }, /*#__PURE__*/React.createElement(VerbFormat, {
    text: "V3/ed"
  }), " \xB7 Gi\u1EEF nguy\xEAn"), /*#__PURE__*/React.createElement("div", {
    className: "col-span-6 text-[#64748b] pl-2"
  }, "C\xF9ng 1 c\xE2u v\xED d\u1EE5 (ch\u1EC9 \u0111\u1ED5i tobe)")), /*#__PURE__*/React.createElement("div", {
    className: "divide-y divide-[#e6e3da]"
  }, VERB_PASSIVE_FORMS.map(function (f) {
    return /*#__PURE__*/React.createElement("div", {
      key: f.tense,
      className: "grid grid-cols-12 gap-2 px-2 py-2 items-center"
    }, /*#__PURE__*/React.createElement("div", {
      className: "col-span-2 text-xs sm:text-[13px] font-semibold text-[#0f172a]"
    }, f.tense), /*#__PURE__*/React.createElement("div", {
      className: "col-span-2 flex justify-center"
    }, /*#__PURE__*/React.createElement("span", {
      className: "w-full text-center font-mono text-xs font-bold px-2 py-1 rounded-[6px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e]"
    }, f.tobe)), /*#__PURE__*/React.createElement("div", {
      className: "col-span-2 flex items-center gap-1.5"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-[#94a3b8] text-xs font-bold"
    }, "+"), /*#__PURE__*/React.createElement("span", {
      className: "flex-1 text-center font-mono text-xs font-bold px-2 py-1 rounded-[6px] bg-[#f0eee8] border border-[#d4d0c5] text-[#0f172a]"
    }, f.v3)), /*#__PURE__*/React.createElement("div", {
      className: "col-span-6 pl-2"
    }, /*#__PURE__*/React.createElement(VerbContextExample, {
      item: {
        en: f.en,
        vn: f.vn
      }
    })));
  }))))), /*#__PURE__*/React.createElement(VerbMiniQuiz, {
    code: "BT 5A",
    title: "Ph\xE2n bi\u1EC7t Ch\u1EE7 \u0111\u1ED9ng hay B\u1ECB \u0111\u1ED9ng",
    desc: "X\xE9t xem ch\u1EE7 ng\u1EEF t\u1EF1 l\xE0m h\xE0nh \u0111\u1ED9ng hay nh\u1EADn t\xE1c \u0111\u1ED9ng c\u1EE7a h\xE0nh \u0111\u1ED9ng (7 c\xE2u).",
    questions: VERB_PASSIVE_QUIZ_1
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3 pt-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-end justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center justify-center h-6 px-2 rounded-[5px] bg-[#0f172a] text-white text-[11px] font-bold"
  }, "BT 5B"), /*#__PURE__*/React.createElement("h3", {
    className: "text-base sm:text-lg font-extrabold text-[#0f172a]"
  }, "Di\u1EC5n \u0111\u1EA1t \u0111o\u1EA1n v\u0103n: Ch\u1EE7 \u0111\u1ED9ng & B\u1ECB \u0111\u1ED9ng")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-[#475569] mt-0.5"
  }, "Vi\u1EBFt c\u1EA3 \u0111o\u1EA1n sang ti\u1EBFng Anh r\u1ED3i b\u1EA5m N\u1ED9p b\xE0i \u0111\u1EC3 xem b\xE0i vi\u1EBFt m\u1EABu.")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1.5 shrink-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[5px] bg-[#f0eee8] border border-[#d4d0c5] text-[#0f172a] text-[11px] font-semibold"
  }, "ch\u1EE7 \u0111\u1ED9ng"), /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#92400e] text-[11px] font-semibold"
  }, "b\u1ECB \u0111\u1ED9ng"))), /*#__PURE__*/React.createElement(VerbParagraphCard, {
    para: VERB_PASSIVE_PARAGRAPH,
    hideHeader: true
  })));
};
var VerbModule = function VerbModule() {
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-8 animate-pop w-full text-[#0f172a]"
  }, /*#__PURE__*/React.createElement("header", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 mb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[6px] bg-[#0f172a] text-white text-[11px] font-bold uppercase tracking-wide"
  }, "T\u1EEB & C\u1EE5m t\u1EEB"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b] font-medium"
  }, "N\u1EC1n t\u1EA3ng c\u1ED1t l\xF5i")), /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight"
  }, "\u0110\u1ED9ng T\u1EEB (Verbs)"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-sm text-[#475569]"
  }, "C\xE1ch chia \u0111\u1ED9ng t\u1EEB th\u01B0\u1EDDng, \u0111\u1ED9ng t\u1EEB tobe, Modal Verbs v\xE0 c\xE2u b\u1ECB \u0111\u1ED9ng \u2014 k\xE8m v\xED d\u1EE5 giao ti\u1EBFp theo t\xECnh hu\u1ED1ng th\u1EF1c t\u1EBF v\xE0 b\xE0i t\u1EADp th\u1EF1c h\xE0nh.")), /*#__PURE__*/React.createElement(VerbSectionRegular, null), /*#__PURE__*/React.createElement(VerbSectionToBe, null), /*#__PURE__*/React.createElement(VerbSectionComparison, null), /*#__PURE__*/React.createElement(VerbSectionParagraphs, null), /*#__PURE__*/React.createElement(VerbSectionModals, null), /*#__PURE__*/React.createElement(VerbSectionPassive, null));
};