"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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
// BÀI HỌC: CỤM DANH TỪ (NOUN PHRASES)
// Thiết kế gọn phẳng theo phong cách Class Manager
// ==========================================

var CDT_POSSESSIVES = [{
  front: "I",
  frontVn: "Tôi",
  back: "my",
  backVn: "của tôi"
}, {
  front: "You",
  frontVn: "Bạn",
  back: "your",
  backVn: "của bạn"
}, {
  front: "He",
  frontVn: "Anh ấy",
  back: "his",
  backVn: "của anh ấy"
}, {
  front: "She",
  frontVn: "Cô ấy",
  back: "her",
  backVn: "của cô ấy"
}, {
  front: "It",
  frontVn: "Nó",
  back: "its",
  backVn: "của nó"
}, {
  front: "We",
  frontVn: "Chúng tôi",
  back: "our",
  backVn: "của chúng tôi"
}, {
  front: "They",
  frontVn: "Họ",
  back: "their",
  backVn: "của họ"
}];
var CDT_QUANTIFIER_QUESTIONS = [{
  id: 1,
  before: "She has",
  hintVn: "nhiều",
  noun: "close friends",
  after: "at school.",
  options: ["much", "many", "a little"],
  correct: "many",
  nounType: "Đếm được số nhiều",
  vn: "Cô ấy có nhiều người bạn thân ở trường.",
  rightExp: "\"friends\" (có -s) là danh từ đếm được số nhiều + nghĩa \"nhiều\" → dùng \"many\" (hoặc \"a lot of\").",
  wrongExp: "\"much\" và \"a little\" chỉ đi với danh từ không đếm được, còn \"friends\" là danh từ đếm được số nhiều."
}, {
  id: 2,
  before: "Hurry up! We don't have",
  hintVn: "nhiều",
  noun: "time",
  after: "left.",
  options: ["many", "much", "several"],
  correct: "much",
  nounType: "Không đếm được",
  vn: "Nhanh lên! Chúng ta không còn nhiều thời gian nữa.",
  rightExp: "\"time\" (thời gian) là danh từ không đếm được + nghĩa \"nhiều\" → dùng \"much\".",
  wrongExp: "\"many\" và \"several\" chỉ đi với danh từ đếm được số nhiều, còn \"time\" không đếm được."
}, {
  id: 3,
  before: "I bought",
  hintVn: "một vài",
  noun: "apples",
  after: "and some milk at the supermarket.",
  options: ["a little", "a few", "much"],
  correct: "a few",
  nounType: "Đếm được số nhiều",
  vn: "Tôi đã mua một vài quả táo và một ít sữa ở siêu thị.",
  rightExp: "\"apples\" (có -s) là danh từ đếm được số nhiều + nghĩa \"một vài\" → dùng \"a few\" (hoặc \"several\").",
  wrongExp: "\"a little\" và \"much\" chỉ đi với danh từ không đếm được, còn \"apples\" đếm được số nhiều."
}, {
  id: 4,
  before: "She only puts",
  hintVn: "một chút",
  noun: "sugar",
  after: "in her coffee.",
  options: ["a few", "a little", "many"],
  correct: "a little",
  nounType: "Không đếm được",
  vn: "Cô ấy chỉ cho một chút đường vào cà phê của mình.",
  rightExp: "\"sugar\" (đường) là danh từ không đếm được + nghĩa \"một chút / một ít\" → dùng \"a little\".",
  wrongExp: "\"a few\" và \"many\" chỉ đi với danh từ đếm được số nhiều, còn \"sugar\" không đếm được."
}, {
  id: 5,
  before: "To stay healthy, you should eat",
  hintVn: "ít ... hơn",
  noun: "fast food",
  after: "every week.",
  options: ["several", "many", "less"],
  correct: "less",
  nounType: "Không đếm được",
  vn: "Để giữ sức khỏe, bạn nên ăn ít đồ ăn nhanh hơn mỗi tuần.",
  rightExp: "\"fast food\" (đồ ăn nhanh) là danh từ không đếm được + nghĩa \"ít hơn\" → dùng \"less\".",
  wrongExp: "\"several\" và \"many\" chỉ đi với danh từ đếm được số nhiều và không mang nghĩa \"ít hơn\"."
}, {
  id: 6,
  before: "In our class,",
  hintVn: "mỗi",
  noun: "student",
  after: "has a textbook.",
  options: ["many", "each", "some"],
  correct: "each",
  nounType: "Đếm được số ít",
  vn: "Trong lớp chúng tôi, mỗi học sinh đều có một cuốn sách giáo khoa.",
  rightExp: "\"student\" đang ở dạng đếm được số ít (không có -s) + nghĩa \"mỗi\" → dùng \"each\" (hoặc \"every\").",
  wrongExp: "\"many\" và \"some\" phải đi với danh từ số nhiều (students), còn \"student\" ở đây là số ít."
}, {
  id: 7,
  before: "Nowadays,",
  hintVn: "đa số",
  noun: "young people",
  after: "use social media every day.",
  options: ["most", "much", "every"],
  correct: "most",
  nounType: "Đếm được số nhiều",
  vn: "Ngày nay, đa số người trẻ sử dụng mạng xã hội mỗi ngày.",
  rightExp: "\"young people\" là danh từ số nhiều + nghĩa \"đa số, hầu hết\" → dùng \"most\".",
  wrongExp: "\"much\" chỉ đi với danh từ không đếm được, còn \"every\" chỉ đi với danh từ số ít."
}];
var CDT_STRUCTURES = [{
  tokens: [{
    id: 'ct_s1',
    label: 'Chủ ngữ',
    code: 'S',
    isHighlight: true,
    type: 'Danh từ / Đại từ / CỤM DANH TỪ',
    desc: 'Chủ thể gây ra hành động trong câu. Cụm danh từ giúp chủ ngữ chi tiết và rõ ràng hơn.'
  }, {
    id: 'ct_v1',
    label: 'Động từ',
    code: 'V',
    isHighlight: false,
    type: 'Động từ',
    desc: 'Hành động của chủ ngữ.'
  }, {
    id: 'ct_o1',
    label: 'Tân ngữ',
    code: 'O',
    isHighlight: true,
    type: 'Danh từ / Đại từ / CỤM DANH TỪ',
    desc: 'Đối tượng chịu tác động. Cụm danh từ giúp miêu tả kỹ tân ngữ.'
  }],
  examples: [{
    id: 1,
    html: "<span class='text-red-600 font-bold'>A lot of young people</span> watch <span class='text-red-600 font-bold'>short videos</span> every day.",
    vn: "Rất nhiều bạn trẻ xem video ngắn mỗi ngày.",
    isCorrect: true,
    exp: ""
  }, {
    id: 2,
    html: "<span class='text-red-600 font-bold'>My older brother</span> just bought <span class='text-red-600 font-bold'>a new laptop</span>.",
    vn: "Anh trai tôi vừa mua một chiếc máy tính xách tay mới.",
    isCorrect: true,
    exp: ""
  }, {
    id: 3,
    html: "She is reading <span class='text-red-600 font-bold'>a book interesting</span>.",
    vn: "Cô ấy đang đọc một cuốn sách thú vị.",
    isCorrect: false,
    exp: "Sai trật tự từ trong Cụm danh từ. Tính từ 'interesting' phải đứng TRƯỚC danh từ 'book' (và đổi 'a' thành 'an'). Sửa thành: She is reading an interesting book."
  }, {
    id: 4,
    html: "<span class='text-red-600 font-bold'>A good students</span> always finishes their homework on time.",
    vn: "Một học sinh giỏi luôn làm xong bài tập đúng giờ.",
    isCorrect: false,
    exp: "Sai vì mạo từ 'A' (một) không thể đi kèm với danh từ số nhiều 'students'. Sửa thành: 'A good student' (số ít) hoặc bỏ 'A': 'Good students always finish their homework...'."
  }]
}, {
  tokens: [{
    id: 'ct_s2',
    label: 'Chủ ngữ',
    code: 'S',
    isHighlight: true,
    type: 'Danh từ / Đại từ / CỤM DANH TỪ',
    desc: 'Chủ thể được miêu tả bằng tính từ phía sau.'
  }, {
    id: 'ct_be2',
    label: 'Động từ tobe',
    code: 'To be',
    isHighlight: false,
    type: 'Động từ liên kết',
    desc: 'Liên kết chủ ngữ với tính từ (am/is/are...).'
  }, {
    id: 'ct_adj2',
    label: 'Tính từ',
    code: 'Adj',
    isHighlight: false,
    type: 'Tính từ',
    desc: 'Từ miêu tả tính chất của chủ ngữ.'
  }],
  examples: [{
    id: 5,
    html: "<span class='text-red-600 font-bold'>The weather today</span> is really nice.",
    vn: "Thời tiết hôm nay thật đẹp.",
    isCorrect: true,
    exp: ""
  }, {
    id: 6,
    html: "<span class='text-red-600 font-bold'>The bus near my house</span> is very cheap.",
    vn: "Tuyến xe buýt gần nhà tôi rất rẻ.",
    isCorrect: true,
    exp: ""
  }, {
    id: 7,
    html: "<span class='text-red-600 font-bold'>These information</span> is really helpful for my job.",
    vn: "Thông tin này rất hữu ích cho công việc của tôi.",
    isCorrect: false,
    exp: "Sai vì 'information' là danh từ không đếm được, không thể đi với từ chỉ định số nhiều 'These'. Sửa thành: This information is really helpful..."
  }, {
    id: 8,
    html: "<span class='text-red-600 font-bold'>Many traffic</span> in the morning is awful.",
    vn: "Giao thông buổi sáng rất tệ.",
    isCorrect: false,
    exp: "Sai vì 'traffic' (giao thông/xe cộ) là danh từ không đếm được nên không đi với 'Many'. Phải sửa thành: Morning traffic is awful hoặc A lot of traffic..."
  }]
}, {
  tokens: [{
    id: 'ct_s3',
    label: 'Chủ ngữ',
    code: 'S',
    isHighlight: true,
    type: 'Danh từ / Đại từ / CỤM DANH TỪ',
    desc: 'Chủ thể thực hiện hành động.'
  }, {
    id: 'ct_v3',
    label: 'Động từ',
    code: 'V',
    isHighlight: false,
    type: 'Động từ',
    desc: 'Hành động cho/tặng/gửi...'
  }, {
    id: 'ct_io3',
    label: 'Tân ngữ gián tiếp',
    code: 'IO',
    isHighlight: true,
    type: 'Danh từ / Đại từ / CỤM DANH TỪ',
    desc: 'Người/vật nhận được lợi ích từ hành động.'
  }, {
    id: 'ct_do3',
    label: 'Tân ngữ trực tiếp',
    code: 'DO',
    isHighlight: true,
    type: 'Danh từ / Đại từ / CỤM DANH TỪ',
    desc: 'Vật bị tác động trực tiếp.'
  }],
  examples: [{
    id: 9,
    html: "<span class='text-red-600 font-bold'>Our English teacher</span> gave <span class='text-red-600 font-bold'>the whole class</span> <span class='text-red-600 font-bold'>some useful tips</span>.",
    vn: "Giáo viên tiếng Anh của chúng tôi đã cho cả lớp một vài mẹo hữu ích.",
    isCorrect: true,
    exp: ""
  }, {
    id: 10,
    html: "<span class='text-red-600 font-bold'>My best friend</span> sent <span class='text-red-600 font-bold'>my family</span> <span class='text-red-600 font-bold'>a nice gift</span>.",
    vn: "Bạn thân của tôi đã gửi cho gia đình tôi một món quà đẹp.",
    isCorrect: true,
    exp: ""
  }, {
    id: 11,
    html: "My friend gave me <span class='text-red-600 font-bold'>a useful advice</span>.",
    vn: "Bạn tôi đã cho tôi một lời khuyên hữu ích.",
    isCorrect: false,
    exp: "Sai vì 'advice' là danh từ không đếm được nên không dùng với mạo từ 'a/an'. Sửa thành: My friend gave me some useful advice."
  }, {
    id: 12,
    html: "The shop sent <span class='text-red-600 font-bold'>our</span> <span class='text-red-600 font-bold'>the wrong order</span>.",
    vn: "Cửa hàng đã gửi nhầm đơn hàng cho chúng tôi.",
    isCorrect: false,
    exp: "Sai vì 'our' là Tính từ sở hữu, bắt buộc phải có Danh từ theo sau (ví dụ: our family) để tạo thành Cụm danh từ, không thể đứng một mình làm Tân ngữ. Sửa thành: The shop sent our family (hoặc us) the wrong order."
  }]
}];
var CDT_EX_A_QUESTIONS = [{
  id: 1,
  vn: "những con chó của hàng xóm tôi",
  ans: ["my neighbor's dogs", "my neighbours dogs", "the dogs of my neighbor", "the dogs of my neighbour"]
}, {
  id: 2,
  vn: "một tách cà phê nóng",
  ans: ["a cup of hot coffee", "a hot cup of coffee"]
}, {
  id: 3,
  vn: "nhiều thông tin quan trọng",
  ans: ["a lot of important information", "much important information", "lots of important information"]
}, {
  id: 4,
  vn: "chiếc xe hơi mới của anh ấy",
  ans: ["his new car"]
}, {
  id: 5,
  vn: "những học sinh trong lớp học này",
  ans: ["the students in this class", "the students of this class", "these students in this class", "this class's students"]
}];
var CDT_PARAGRAPH_B = "Yesterday, my best friend visited me. He brought a large pizza. We watched an interesting movie. After that, we drank some hot coffee. The weather was perfect.";
var CDT_EX_B_QUESTIONS = [{
  id: 1,
  label: "Cụm danh từ làm Chủ ngữ trong câu đầu tiên:",
  start: "my",
  end: "friend"
}, {
  id: 2,
  label: "Cụm danh từ làm Tân ngữ sau từ 'brought':",
  start: "a",
  end: "pizza"
}, {
  id: 3,
  label: "Cụm danh từ làm Tân ngữ sau từ 'watched':",
  start: "an",
  end: "movie"
}, {
  id: 4,
  label: "Cụm danh từ làm Tân ngữ sau từ 'drank':",
  start: "some",
  end: "coffee"
}, {
  id: 5,
  label: "Cụm danh từ làm Chủ ngữ trong câu cuối:",
  start: "The",
  end: "weather"
}];
var CDT_TABS = ['maotu', 'luongtu', 'chidinh', 'sohuu', 'phuctap'];
var CDT_TAB_LABELS = {
  'maotu': '1. Mạo từ',
  'luongtu': '2. Lượng từ',
  'chidinh': '3. Từ chỉ định',
  'sohuu': '4. Tính từ sở hữu',
  'phuctap': '5. Danh từ phức tạp'
};
var CDT_COMPLEX_PATTERNS = [{
  num: "01",
  title: "Danh từ + Danh từ",
  formula: "N1 + N2",
  desc: "Danh từ 1 bổ nghĩa cho danh từ 2.",
  examples: [{
    en: "coffee shop",
    vn: "quán cà phê"
  }, {
    en: "school uniform",
    vn: "đồng phục trường"
  }]
}, {
  num: "02",
  title: "Sở hữu cách",
  formula: "N1's + N2",
  desc: "Sự vật thuộc sở hữu của ai / cái gì.",
  examples: [{
    en: "my mom's cooking",
    vn: "đồ ăn mẹ nấu"
  }, {
    en: "my neighbor's dog",
    vn: "chó của hàng xóm"
  }]
}, {
  num: "03",
  title: "Danh từ + of + Danh từ",
  formula: "N1 + of + N2",
  desc: "Chỉ định lượng hoặc mối quan hệ.",
  examples: [{
    en: "a bottle of water",
    vn: "1 chai nước"
  }, {
    en: "a piece of cake",
    vn: "một miếng bánh"
  }]
}, {
  num: "04",
  title: "Tính từ + Danh từ",
  formula: "Adj + N",
  desc: "Tính từ miêu tả đặc điểm danh từ.",
  examples: [{
    en: "busy street",
    vn: "đường phố đông đúc"
  }, {
    en: "close friend",
    vn: "bạn thân"
  }]
}];
var CDT_DEMONSTRATIVES = [{
  word: "This",
  noun: "apple",
  vn: "Quả táo này",
  badge: "Số ít · Ở gần",
  place: "Here",
  isNear: true,
  count: 1
}, {
  word: "That",
  noun: "apple",
  vn: "Quả táo kia",
  badge: "Số ít · Ở xa",
  place: "Over there",
  isNear: false,
  count: 1
}, {
  word: "These",
  noun: "apples",
  pluralTail: true,
  vn: "Những quả táo này",
  badge: "Số nhiều · Ở gần",
  place: "Here",
  isNear: true,
  count: 3
}, {
  word: "Those",
  noun: "apples",
  pluralTail: true,
  vn: "Những quả táo kia",
  badge: "Số nhiều · Ở xa",
  place: "Over there",
  isNear: false,
  count: 3
}];

// --- TIÊU ĐỀ SECTION GỌN ---
var CumDanhTuHeading = function CumDanhTuHeading(_ref) {
  var step = _ref.step,
    title = _ref.title,
    subtitle = _ref.subtitle;
  return /*#__PURE__*/React.createElement("div", {
    className: "mb-4 flex items-start gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 mt-0.5 inline-flex items-center justify-center h-7 px-2.5 rounded-[6px] bg-[#0f172a] text-white text-xs font-bold"
  }, step), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight leading-snug"
  }, title), subtitle && /*#__PURE__*/React.createElement("p", {
    className: "text-[#475569] mt-0.5 text-sm"
  }, subtitle)));
};

// --- ICON ĐƠN GIẢN CHO SƠ ĐỒ TỪ CHỈ ĐỊNH ---
var SpeakerDot = function SpeakerDot() {
  return /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col items-center shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-8 h-8 rounded-full bg-[#0f172a] text-white flex items-center justify-center"
  }, /*#__PURE__*/React.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "8",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 20a7 7 0 0 1 14 0"
  }))), /*#__PURE__*/React.createElement("span", {
    className: "text-[10px] font-medium text-[#64748b] mt-1"
  }, "Ng\u01B0\u1EDDi n\xF3i"));
};

// --- TAB 4: TÍNH TỪ SỞ HỮU (THẺ PHẲNG BẤM XEM) ---
var PossessiveMemoryCards = function PossessiveMemoryCards() {
  var _useState = useState({}),
    _useState2 = _slicedToArray(_useState, 2),
    openMap = _useState2[0],
    setOpenMap = _useState2[1];
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    showAll = _useState4[0],
    setShowAll = _useState4[1];
  var toggle = function toggle(key) {
    setOpenMap(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, !prev[key]));
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 mb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wide text-[#475569]"
  }, "B\u1EA3ng t\xEDnh t\u1EEB s\u1EDF h\u1EEFu (b\u1EA5m \u0111\u1EC3 xem)"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowAll(!showAll);
    },
    className: "px-2.5 py-1 rounded-[6px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs font-medium transition-colors"
  }, showAll ? "Ẩn tất cả" : "Hiện tất cả")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2"
  }, CDT_POSSESSIVES.map(function (item, i) {
    var isOpen = showAll || openMap[i];
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      onClick: function onClick() {
        return toggle(i);
      },
      className: "rounded-[8px] border p-2.5 text-center transition-colors min-h-[68px] flex flex-col items-center justify-center ".concat(isOpen ? "bg-[#eff6ff] border-[#bfdbfe]" : "bg-[#fdfcfa] border-[#e6e3da] hover:bg-[#f0eee8]/70 hover:border-[#d4d0c5]")
    }, isOpen ? /*#__PURE__*/React.createElement(Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "text-base font-bold text-[#2563eb]"
    }, item.back), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-[#475569] mt-0.5"
    }, item.backVn)) : /*#__PURE__*/React.createElement(Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "text-sm font-bold text-[#0f172a]"
    }, item.front), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-[#64748b] mt-0.5"
    }, "(", item.frontVn, ")")));
  })));
};

// --- TAB 2: MINI QUIZ LƯỢNG TỪ (7 CÂU) ---
var QuantifierMiniPractice = function QuantifierMiniPractice() {
  var _useState5 = useState({}),
    _useState6 = _slicedToArray(_useState5, 2),
    selected = _useState6[0],
    setSelected = _useState6[1];
  var handleSelect = function handleSelect(qId, opt) {
    setSelected(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, qId, opt));
    });
  };
  var completedCount = CDT_QUANTIFIER_QUESTIONS.filter(function (q) {
    return selected[q.id] === q.correct;
  }).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    className: "font-bold text-[#0f172a] text-sm"
  }, "Th\u1EF1c h\xE0nh nhanh: Ch\u1ECDn l\u01B0\u1EE3ng t\u1EEB ph\xF9 h\u1EE3p"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b] mt-0.5"
  }, "Xem ngh\u0129a g\u1EE3i \xFD v\xE0 danh t\u1EEB ph\xEDa sau \u0111\u1EC3 ch\u1ECDn l\u01B0\u1EE3ng t\u1EEB \u0111\xFAng.")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] border text-xs font-bold ".concat(completedCount === CDT_QUANTIFIER_QUESTIONS.length ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]" : "bg-[#fdfcfa] text-[#0f172a] border-[#d4d0c5]")
  }, "\u0110\xFAng: ", completedCount, "/", CDT_QUANTIFIER_QUESTIONS.length), Object.keys(selected).length > 0 && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setSelected({});
    },
    className: "px-2.5 py-1 rounded-[6px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs font-medium transition-colors"
  }, "L\xE0m l\u1EA1i"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-2.5"
  }, CDT_QUANTIFIER_QUESTIONS.map(function (q, idx) {
    var userChoice = selected[q.id];
    var isCorrect = userChoice === q.correct;
    var isWrong = userChoice && userChoice !== q.correct;
    return /*#__PURE__*/React.createElement("div", {
      key: q.id,
      className: "p-3.5 rounded-[8px] border transition-colors bg-[#fdfcfa] ".concat(isCorrect ? 'border-[#86efac] bg-[#dcfce7]/20' : isWrong ? 'border-[#fca5a5] bg-[#fee2e2]/15' : 'border-[#e6e3da]')
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-col gap-2.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-sm leading-relaxed text-[#0f172a]"
    }, /*#__PURE__*/React.createElement("span", {
      className: "inline-flex items-center justify-center h-5 px-1.5 mr-1.5 rounded-[5px] bg-[#f0eee8] text-[#475569] text-[11px] font-bold"
    }, String(idx + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", null, q.before, " "), isCorrect ? /*#__PURE__*/React.createElement("span", {
      className: "highlight-text mx-0.5"
    }, q.correct, " ", q.noun) : /*#__PURE__*/React.createElement(Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "inline-flex items-center px-2 py-0.5 mx-0.5 rounded-[5px] border text-xs font-semibold ".concat(isWrong ? 'bg-[#fee2e2] text-[#b91c1c] border-[#fca5a5] line-through' : 'bg-[#fef3c7] text-[#b45309] border-[#fcd34d]')
    }, isWrong ? userChoice : q.hintVn), /*#__PURE__*/React.createElement("span", {
      className: "font-semibold text-[#0f172a] underline decoration-[#d4d0c5] decoration-2 underline-offset-4"
    }, " ", q.noun)), /*#__PURE__*/React.createElement("span", null, " ", q.after)), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center gap-1.5"
    }, q.options.map(function (opt) {
      var isThisSelected = userChoice === opt;
      var isThisRight = isThisSelected && opt === q.correct;
      var isThisWrong = isThisSelected && opt !== q.correct;
      var btnStyle = "px-2.5 py-1 rounded-[6px] text-xs font-medium border transition-colors ";
      if (isThisRight) {
        btnStyle += "bg-[#15803d] text-white border-[#15803d]";
      } else if (isThisWrong) {
        btnStyle += "bg-[#fee2e2] text-[#b91c1c] border-[#fca5a5]";
      } else if (isCorrect) {
        btnStyle += "bg-[#f6f5f1] text-[#94a3b8] border-[#e6e3da]";
      } else {
        btnStyle += "bg-[#f6f5f1] text-[#0f172a] border-[#d4d0c5] hover:bg-[#eff6ff] hover:border-[#bfdbfe] hover:text-[#2563eb]";
      }
      return /*#__PURE__*/React.createElement("button", {
        key: opt,
        type: "button",
        onClick: function onClick() {
          return handleSelect(q.id, opt);
        },
        className: btnStyle
      }, opt);
    }))), userChoice && /*#__PURE__*/React.createElement("div", {
      className: "mt-2.5 pt-2 border-t text-xs leading-relaxed ".concat(isCorrect ? 'border-[#86efac] text-[#14532d]' : 'border-[#fca5a5] text-[#7f1d1d]')
    }, isCorrect ? /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "font-bold"
    }, "\u0110\xFAng"), /*#__PURE__*/React.createElement("span", {
      className: "mx-1.5 text-[#94a3b8]"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", {
      className: "inline-block text-[11px] font-medium px-1.5 py-0.5 rounded-[4px] bg-white border border-[#86efac] mr-1.5"
    }, q.nounType), q.rightExp, /*#__PURE__*/React.createElement("div", {
      className: "text-[#475569] italic mt-0.5"
    }, "D\u1ECBch: ", q.vn)) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "font-bold"
    }, "Ch\u01B0a \u0111\xFAng:"), " ", q.wrongExp)));
  })));
};

// --- PHẦN 3: BÀI TẬP THỰC HÀNH (A & B) ---
var CumDanhTuSectionExercises = function CumDanhTuSectionExercises() {
  var _useState7 = useState({}),
    _useState8 = _slicedToArray(_useState7, 2),
    ansA = _useState8[0],
    setAnsA = _useState8[1];
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    showResA = _useState0[0],
    setShowResA = _useState0[1];
  var _useState1 = useState(''),
    _useState10 = _slicedToArray(_useState1, 2),
    errA = _useState10[0],
    setErrA = _useState10[1];
  var checkMatch = function checkMatch(userAns, correctArr) {
    if (!userAns) return false;
    var cleanUser = userAns.toLowerCase().trim().replace(/\s+/g, ' ');
    return correctArr.some(function (c) {
      return c.toLowerCase() === cleanUser;
    });
  };
  var submitA = function submitA() {
    var isComplete = CDT_EX_A_QUESTIONS.every(function (q) {
      return (ansA[q.id] || '').trim() !== '';
    });
    if (!isComplete) {
      setErrA("Vui lòng dịch đủ 5 cụm trước khi kiểm tra.");
      return;
    }
    setErrA('');
    setShowResA(true);
  };
  var scoreA = showResA ? CDT_EX_A_QUESTIONS.filter(function (q) {
    return checkMatch(ansA[q.id], q.ans);
  }).length : 0;
  var _useState11 = useState({}),
    _useState12 = _slicedToArray(_useState11, 2),
    ansB = _useState12[0],
    setAnsB = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    showResB = _useState14[0],
    setShowResB = _useState14[1];
  var _useState15 = useState(''),
    _useState16 = _slicedToArray(_useState15, 2),
    errB = _useState16[0],
    setErrB = _useState16[1];
  var checkB = function checkB(q, uStart, uEnd) {
    var uS = (uStart || '').trim().toLowerCase();
    var uE = (uEnd || '').trim().toLowerCase();
    return uS === q.start.toLowerCase() && uE === q.end.toLowerCase();
  };
  var submitB = function submitB() {
    var isComplete = CDT_EX_B_QUESTIONS.every(function (q) {
      var _ansB$q$id, _ansB$q$id2;
      return (((_ansB$q$id = ansB[q.id]) === null || _ansB$q$id === void 0 ? void 0 : _ansB$q$id.start) || '').trim() !== '' && (((_ansB$q$id2 = ansB[q.id]) === null || _ansB$q$id2 === void 0 ? void 0 : _ansB$q$id2.end) || '').trim() !== '';
    });
    if (!isComplete) {
      setErrB("Vui l\xF2ng \u0111i\u1EC1n \u0111\u1EE7 t\u1EEB b\u1EAFt \u0111\u1EA7u v\xE0 k\u1EBFt th\xFAc cho c\u1EA3 ".concat(CDT_EX_B_QUESTIONS.length, " c\xE2u."));
      return;
    }
    setErrB('');
    setShowResB(true);
  };
  var scoreB = showResB ? CDT_EX_B_QUESTIONS.filter(function (q) {
    var _ansB$q$id3, _ansB$q$id4;
    return checkB(q, (_ansB$q$id3 = ansB[q.id]) === null || _ansB$q$id3 === void 0 ? void 0 : _ansB$q$id3.start, (_ansB$q$id4 = ansB[q.id]) === null || _ansB$q$id4 === void 0 ? void 0 : _ansB$q$id4.end);
  }).length : 0;
  return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CumDanhTuHeading, {
    step: "03",
    title: "B\xE0i t\u1EADp th\u1EF1c h\xE0nh",
    subtitle: "Ho\xE0n th\xE0nh \u0111\u1EE7 t\u1EEBng ph\u1EA7n tr\u01B0\u1EDBc khi b\u1EA5m ki\u1EC3m tra."
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-4 items-start"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 mb-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15.5px]"
  }, "A. D\u1ECBch C\u1EE5m Danh T\u1EEB"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-[#64748b]"
  }, "Chuy\u1EC3n c\xE1c c\u1EE5m ti\u1EBFng Vi\u1EC7t sang ti\u1EBFng Anh.")), showResA && /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] border text-xs font-bold ".concat(scoreA === CDT_EX_A_QUESTIONS.length ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]" : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]")
  }, "\u0110i\u1EC3m: ", scoreA, "/", CDT_EX_A_QUESTIONS.length)), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5"
  }, CDT_EX_A_QUESTIONS.map(function (q, i) {
    var uAns = ansA[q.id] || '';
    var isCorrect = showResA && checkMatch(uAns, q.ans);
    var isWrong = showResA && !isCorrect;
    return /*#__PURE__*/React.createElement("div", {
      key: q.id,
      className: "p-3 rounded-[8px] border transition-colors ".concat(isCorrect ? 'bg-[#dcfce7]/25 border-[#86efac]' : isWrong ? 'bg-[#fee2e2]/20 border-[#fca5a5]' : 'bg-[#f6f5f1]/60 border-[#e6e3da]')
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ".concat(isCorrect ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]")
    }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
      className: "text-sm font-medium text-[#0f172a]"
    }, q.vn)), /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "Vi\u1EBFt c\u1EE5m ti\u1EBFng Anh...",
      "aria-label": "D\u1ECBch c\u1EE5m ".concat(i + 1),
      className: "w-full rounded-[7px] border px-3 py-1.5 text-sm outline-none transition-colors ".concat(isCorrect ? 'bg-white border-[#86efac] text-[#14532d] font-medium' : isWrong ? 'bg-white border-[#fca5a5] text-[#7f1d1d]' : 'bg-white border-[#d4d0c5] text-[#0f172a] focus:border-[#2563eb]'),
      value: uAns,
      onChange: function onChange(e) {
        setAnsA(_objectSpread(_objectSpread({}, ansA), {}, _defineProperty({}, q.id, e.target.value)));
        setShowResA(false);
        setErrA('');
      },
      disabled: showResA
    }), isCorrect && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-medium text-[#15803d] mt-1.5"
    }, "Ch\xEDnh x\xE1c"), isWrong && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-medium text-[#b91c1c] mt-1.5"
    }, "Ch\u01B0a \u0111\xFAng \xB7 \u0110\xE1p \xE1n: ", q.ans[0]));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5"
  }, !showResA ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: submitA,
    className: "px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
  }, "Ki\u1EC3m tra Ph\u1EA7n A") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setAnsA({});
      setShowResA(false);
      setErrA('');
    },
    className: "px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
  }, "L\xE0m l\u1EA1i"), errA && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#b91c1c] font-medium"
  }, errA))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 mb-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15.5px]"
  }, "B. X\xE1c \u0111\u1ECBnh C\u1EE5m Danh T\u1EEB"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-[#64748b]"
  }, "\u0110i\u1EC1n t\u1EEB \u0111\u1EA7u ti\xEAn v\xE0 t\u1EEB cu\u1ED1i c\xF9ng c\u1EE7a c\u1EE5m danh t\u1EEB.")), showResB && /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] border text-xs font-bold ".concat(scoreB === CDT_EX_B_QUESTIONS.length ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]" : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]")
  }, "\u0110i\u1EC3m: ", scoreB, "/", CDT_EX_B_QUESTIONS.length)), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1] p-3.5 text-sm text-[#0f172a] italic leading-relaxed mb-3"
  }, "\u201C", CDT_PARAGRAPH_B, "\u201D"), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5"
  }, CDT_EX_B_QUESTIONS.map(function (q, i) {
    var _ansB$q$id5, _ansB$q$id6;
    var uStart = ((_ansB$q$id5 = ansB[q.id]) === null || _ansB$q$id5 === void 0 ? void 0 : _ansB$q$id5.start) || '';
    var uEnd = ((_ansB$q$id6 = ansB[q.id]) === null || _ansB$q$id6 === void 0 ? void 0 : _ansB$q$id6.end) || '';
    var isCorrect = showResB && checkB(q, uStart, uEnd);
    var isWrong = showResB && !isCorrect;
    return /*#__PURE__*/React.createElement("div", {
      key: q.id,
      className: "p-3 rounded-[8px] border transition-colors ".concat(isCorrect ? 'bg-[#dcfce7]/25 border-[#86efac]' : isWrong ? 'bg-[#fee2e2]/20 border-[#fca5a5]' : 'bg-[#f6f5f1]/60 border-[#e6e3da]')
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start gap-2 mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "shrink-0 mt-0.5 inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ".concat(isCorrect ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]")
    }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
      className: "text-xs sm:text-sm font-medium text-[#0f172a] leading-snug"
    }, q.label)), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "T\u1EEB \u0111\u1EA7u",
      "aria-label": "T\u1EEB \u0111\u1EA7u c\xE2u ".concat(i + 1),
      className: "flex-1 min-w-0 rounded-[7px] border px-3 py-1.5 text-sm outline-none transition-colors ".concat(isCorrect ? 'bg-white border-[#86efac] text-[#14532d] font-medium' : isWrong ? 'bg-white border-[#fca5a5] text-[#7f1d1d]' : 'bg-white border-[#d4d0c5] text-[#0f172a] focus:border-[#2563eb]'),
      value: uStart,
      onChange: function onChange(e) {
        setAnsB(_objectSpread(_objectSpread({}, ansB), {}, _defineProperty({}, q.id, _objectSpread(_objectSpread({}, ansB[q.id]), {}, {
          start: e.target.value
        }))));
        setShowResB(false);
        setErrB('');
      },
      disabled: showResB
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-[#94a3b8] text-sm shrink-0"
    }, "\u2026"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "T\u1EEB cu\u1ED1i",
      "aria-label": "T\u1EEB cu\u1ED1i c\xE2u ".concat(i + 1),
      className: "flex-1 min-w-0 rounded-[7px] border px-3 py-1.5 text-sm outline-none transition-colors ".concat(isCorrect ? 'bg-white border-[#86efac] text-[#14532d] font-medium' : isWrong ? 'bg-white border-[#fca5a5] text-[#7f1d1d]' : 'bg-white border-[#d4d0c5] text-[#0f172a] focus:border-[#2563eb]'),
      value: uEnd,
      onChange: function onChange(e) {
        setAnsB(_objectSpread(_objectSpread({}, ansB), {}, _defineProperty({}, q.id, _objectSpread(_objectSpread({}, ansB[q.id]), {}, {
          end: e.target.value
        }))));
        setShowResB(false);
        setErrB('');
      },
      disabled: showResB
    })), isCorrect && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-medium text-[#15803d] mt-1.5"
    }, "Ch\xEDnh x\xE1c"), isWrong && /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-medium text-[#b91c1c] mt-1.5"
    }, "Ch\u01B0a \u0111\xFAng \xB7 \u0110\xE1p \xE1n: ", q.start, " \u2026 ", q.end));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5"
  }, !showResB ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: submitB,
    className: "px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
  }, "Ki\u1EC3m tra Ph\u1EA7n B") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setAnsB({});
      setShowResB(false);
      setErrB('');
    },
    className: "px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
  }, "L\xE0m l\u1EA1i"), errB && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#b91c1c] font-medium"
  }, errB)))));
};

// --- COMPONENT CHÍNH ---
var LessonCumDanhTu = function LessonCumDanhTu() {
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    activeToken = _useState18[0],
    setActiveToken = _useState18[1];
  var _useState19 = useState('maotu'),
    _useState20 = _slicedToArray(_useState19, 2),
    theoryTab = _useState20[0],
    setTheoryTab = _useState20[1];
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
  }, "N\u1EC1n t\u1EA3ng c\u01A1 b\u1EA3n")), /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight"
  }, "C\u1EE5m Danh T\u1EEB (Noun Phrases)"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-sm text-[#475569]"
  }, "C\xE1ch m\u1EDF r\u1ED9ng ngh\u0129a cho danh t\u1EEB v\u1EDBi m\u1EA1o t\u1EEB, l\u01B0\u1EE3ng t\u1EEB, t\u1EEB ch\u1EC9 \u0111\u1ECBnh, t\xEDnh t\u1EEB s\u1EDF h\u1EEFu v\xE0 4 c\u1EA5u tr\xFAc danh t\u1EEB ph\u1EE9c t\u1EA1p.")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CumDanhTuHeading, {
    step: "01",
    title: "T\u1EA1i sao c\u1EA7n d\xF9ng C\u1EE5m Danh T\u1EEB?",
    subtitle: "C\u1EE5m danh t\u1EEB c\xF3 ch\u1EE9c n\u0103ng t\u01B0\u01A1ng \u0111\u01B0\u01A1ng m\u1ED9t danh t\u1EEB nh\u01B0ng r\xF5 \xFD h\u01A1n. B\u1EA5m v\xE0o S, V, O ho\u1EB7c t\u1EEBng v\xED d\u1EE5 \u0111\u1EC3 xem chi ti\u1EBFt."
  }), CDT_STRUCTURES.map(function (struct, idx) {
    return /*#__PURE__*/React.createElement(StructureRow, {
      key: idx,
      struct: struct,
      activeToken: activeToken,
      setActiveToken: setActiveToken
    });
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CumDanhTuHeading, {
    step: "02",
    title: "C\u1EA5u t\u1EA1o C\u1EE5m Danh T\u1EEB",
    subtitle: "M\u1ED9t c\u1EE5m danh t\u1EEB \u0111\u1EA7y \u0111\u1EE7 = T\u1EEB m\u1EDF r\u1ED9ng ngh\u0129a + Danh t\u1EEB ch\xEDnh."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-nowrap overflow-x-auto hide-scrollbar bg-[#f0eee8]/70 border-b border-[#e6e3da]"
  }, CDT_TABS.map(function (tab) {
    return /*#__PURE__*/React.createElement("button", {
      key: tab,
      type: "button",
      onClick: function onClick() {
        return setTheoryTab(tab);
      },
      className: "shrink-0 px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors border-b-2 ".concat(theoryTab === tab ? 'border-[#2563eb] text-[#2563eb] bg-[#fdfcfa] font-semibold' : 'border-transparent text-[#475569] hover:text-[#0f172a]')
    }, CDT_TAB_LABELS[tab]);
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-5 bg-[#fdfcfa]"
  }, theoryTab !== 'luongtu' && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b] mb-3"
  }, "B\u1EA5m v\xE0o c\xE2u ho\u1EB7c t\u1EEB ti\u1EBFng Anh b\xEAn d\u01B0\u1EDBi \u0111\u1EC3 xem ngh\u0129a ti\u1EBFng Vi\u1EC7t."), theoryTab === 'maotu' && /*#__PURE__*/React.createElement("div", {
    className: "animate-pop grid grid-cols-1 lg:grid-cols-2 gap-4 items-start"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold text-[#0f172a] mb-2"
  }, "M\u1EA1o t\u1EEB (a, an, the) + Danh t\u1EEB"), /*#__PURE__*/React.createElement("ul", {
    className: "list-disc pl-5 text-sm text-[#475569] space-y-1.5"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "A / An:"), " \u201Cm\u1ED9t\u201D (n\xF3i chung, nh\u1EAFc l\u1EA7n \u0111\u1EA7u, s\u1ED1 \xEDt)."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "The:"), " \u201Cc\xE1i / ng\u01B0\u1EDDi \u0111\xF3\u201D (\u0111\xE3 x\xE1c \u0111\u1ECBnh r\xF5, nh\u1EAFc l\u1EA1i l\u1EA7n 2)."))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 text-sm text-[#0f172a] leading-relaxed"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wide text-[#64748b] mb-2"
  }, "V\xED d\u1EE5"), /*#__PURE__*/React.createElement(ClickableSentence, {
    en: "Yesterday, I went to <span class='highlight-text'>a caf\xE9</span> and bought <span class='highlight-text'>an iced coffee</span>.",
    vn: "H\xF4m qua t\xF4i gh\xE9 m\u1ED9t qu\xE1n c\xE0 ph\xEA v\xE0 mua m\u1ED9t ly c\xE0 ph\xEA \u0111\xE1."
  }), /*#__PURE__*/React.createElement(ClickableSentence, {
    en: "<span class='highlight-text'>The caf\xE9</span> was near <span class='highlight-text'>a park</span>, and <span class='highlight-text'>the coffee</span> was really good.",
    vn: "Qu\xE1n c\xE0 ph\xEA \u0111\xF3 \u1EDF g\u1EA7n m\u1ED9t c\xF4ng vi\xEAn, v\xE0 c\xE0 ph\xEA r\u1EA5t ngon."
  }), /*#__PURE__*/React.createElement(ClickableSentence, {
    en: "I met <span class='highlight-text'>a friend</span> there, and we chatted for <span class='highlight-text'>an hour</span>.",
    vn: "T\xF4i g\u1EB7p m\u1ED9t ng\u01B0\u1EDDi b\u1EA1n \u1EDF \u0111\xF3 v\xE0 t\u1EE5i t\xF4i n\xF3i chuy\u1EC7n su\u1ED1t m\u1ED9t ti\u1EBFng."
  }))), theoryTab === 'luongtu' && /*#__PURE__*/React.createElement("div", {
    className: "animate-pop space-y-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold text-[#0f172a] mb-2.5"
  }, "L\u01B0\u1EE3ng t\u1EEB + Danh t\u1EEB"), /*#__PURE__*/React.createElement("div", {
    className: "overflow-x-auto rounded-[8px] border border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-xs sm:text-sm text-left border-collapse"
  }, /*#__PURE__*/React.createElement("thead", {
    className: "bg-[#f0eee8] text-[#475569]"
  }, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2 font-semibold w-1/4"
  }, "Ph\xE2n lo\u1EA1i"), /*#__PURE__*/React.createElement("th", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2 font-semibold"
  }, "Nhi\u1EC1u"), /*#__PURE__*/React.createElement("th", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2 font-semibold"
  }, "M\u1ED9t v\xE0i / \xEDt"), /*#__PURE__*/React.createElement("th", {
    className: "border-b border-[#e6e3da] px-3 py-2 font-semibold"
  }, "T\u1EA5t c\u1EA3 / M\u1ED7i"))), /*#__PURE__*/React.createElement("tbody", {
    className: "bg-[#fdfcfa] text-[#0f172a]"
  }, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2 font-semibold text-[#2563eb]"
  }, "\u0110\u1EBFm \u0111\u01B0\u1EE3c"), /*#__PURE__*/React.createElement("td", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2"
  }, "many"), /*#__PURE__*/React.createElement("td", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2"
  }, "several, a few"), /*#__PURE__*/React.createElement("td", {
    className: "border-b border-[#e6e3da] px-3 py-2"
  }, "each, every")), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2 font-semibold text-[#b91c1c]"
  }, "Kh\xF4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c"), /*#__PURE__*/React.createElement("td", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2"
  }, "much"), /*#__PURE__*/React.createElement("td", {
    className: "border-b border-r border-[#e6e3da] px-3 py-2"
  }, "a little, ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#b45309]"
  }, "less"), " ", /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b]"
  }, "(\xEDt h\u01A1n)")), /*#__PURE__*/React.createElement("td", {
    className: "border-b border-[#e6e3da] px-3 py-2 bg-[#f6f5f1] text-[#94a3b8]"
  }, "\u2014")), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    className: "border-r border-[#e6e3da] px-3 py-2 font-semibold text-[#15803d]"
  }, "C\u1EA3 2 lo\u1EA1i"), /*#__PURE__*/React.createElement("td", {
    className: "border-r border-[#e6e3da] px-3 py-2"
  }, "a lot of / lots of"), /*#__PURE__*/React.createElement("td", {
    className: "border-r border-[#e6e3da] px-3 py-2"
  }, "some"), /*#__PURE__*/React.createElement("td", {
    className: "px-3 py-2"
  }, "all, ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#b45309]"
  }, "most"), " ", /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b]"
  }, "(\u0111a s\u1ED1)"))))))), /*#__PURE__*/React.createElement(QuantifierMiniPractice, null)), theoryTab === 'chidinh' && /*#__PURE__*/React.createElement("div", {
    className: "animate-pop space-y-4"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold text-[#0f172a]"
  }, "T\u1EEB ch\u1EC9 \u0111\u1ECBnh (this, that, these, those) + Danh t\u1EEB"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3"
  }, CDT_DEMONSTRATIVES.map(function (d) {
    var accentText = d.isNear ? "text-[#2563eb]" : "text-[#b45309]";
    var badgeCls = d.isNear ? "bg-[#eff6ff] border-[#dbeafe] text-[#2563eb]" : "bg-[#fef3c7] border-[#fcd34d] text-[#b45309]";
    var arrowColor = d.isNear ? "#2563eb" : "#d97706";
    var stripCls = d.isNear ? "bg-[#eff6ff]/60 border-[#dbeafe]" : "bg-[#fef3c7]/50 border-[#fcd34d]/70";
    var dotCls = d.isNear ? "bg-[#2563eb]" : "bg-[#d97706]";
    return /*#__PURE__*/React.createElement("div", {
      key: d.word,
      className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 flex flex-col justify-between"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-2 mb-3"
    }, /*#__PURE__*/React.createElement("span", {
      className: "px-2 py-0.5 rounded-[5px] border text-[11px] font-semibold ".concat(badgeCls)
    }, d.badge), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-[#64748b] font-medium"
    }, d.place)), /*#__PURE__*/React.createElement("div", {
      className: "rounded-[8px] border p-3 flex items-center gap-2.5 min-h-[68px] ".concat(stripCls, " ").concat(d.isNear ? "justify-start" : "justify-between")
    }, /*#__PURE__*/React.createElement(SpeakerDot, null), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-col items-center ".concat(d.isNear ? "w-12 shrink-0" : "flex-1 px-1")
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-[10px] font-semibold mb-0.5 ".concat(accentText)
    }, d.isNear ? "Gần" : "Cách xa"), /*#__PURE__*/React.createElement("svg", {
      viewBox: d.isNear ? "0 0 56 12" : "0 0 120 12",
      className: "w-full h-3"
    }, /*#__PURE__*/React.createElement("line", {
      x1: "2",
      y1: "6",
      x2: d.isNear ? "44" : "108",
      y2: "6",
      stroke: arrowColor,
      strokeWidth: "2.2",
      strokeDasharray: d.isNear ? undefined : "5 4",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: d.isNear ? "43,2 54,6 43,10" : "107,2 118,6 107,10",
      fill: arrowColor
    }))), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-1 bg-white px-2.5 py-2 rounded-[7px] border border-[#e6e3da] shrink-0"
    }, Array.from({
      length: d.count
    }).map(function (_, ci) {
      return /*#__PURE__*/React.createElement("span", {
        key: ci,
        className: "w-3.5 h-3.5 rounded-full ".concat(dotCls)
      });
    }))), /*#__PURE__*/React.createElement("div", {
      className: "mt-3 pt-2.5 border-t border-[#e6e3da] flex items-baseline justify-between gap-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-base font-bold"
    }, /*#__PURE__*/React.createElement("span", {
      className: accentText
    }, d.word), /*#__PURE__*/React.createElement("span", {
      className: "text-[#0f172a]"
    }, " ", d.pluralTail ? /*#__PURE__*/React.createElement(Fragment, null, "apple", /*#__PURE__*/React.createElement("u", {
      className: "text-[#b91c1c]"
    }, "s")) : d.noun)), /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-[#64748b] italic"
    }, d.vn)));
  })), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1] px-3.5 py-2.5 text-xs sm:text-sm text-[#475569]"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "L\u01B0u \xFD:"), " V\u1EDBi danh t\u1EEB kh\xF4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c (water, information, money...), lu\xF4n d\xF9ng nh\u01B0 s\u1ED1 \xEDt: ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#2563eb]"
  }, "this"), " water / ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#b45309]"
  }, "that"), " information."), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 text-sm text-[#0f172a]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wide text-[#64748b] mb-2"
  }, "V\xED d\u1EE5 trong c\xE2u"), /*#__PURE__*/React.createElement("ul", {
    className: "list-disc pl-5 space-y-1.5"
  }, /*#__PURE__*/React.createElement(ClickableItem, {
    en: "<span class='highlight-text'>This book</span> is very interesting.",
    vn: "Quy\u1EC3n s\xE1ch n\xE0y (\u1EDF ngay \u0111\xE2y) r\u1EA5t th\xFA v\u1ECB."
  }), /*#__PURE__*/React.createElement(ClickableItem, {
    en: "<span class='highlight-text'>That building</span> over there is a hospital.",
    vn: "T\xF2a nh\xE0 \u0111\u1EB1ng kia l\xE0 m\u1ED9t b\u1EC7nh vi\u1EC7n."
  }), /*#__PURE__*/React.createElement(ClickableItem, {
    en: "I like <span class='highlight-text'>these shoes</span>, but I don't like <span class='highlight-text'>those ones</span>.",
    vn: "T\xF4i th\xEDch \u0111\xF4i gi\xE0y n\xE0y, nh\u01B0ng kh\xF4ng th\xEDch \u0111\xF4i kia."
  })))), theoryTab === 'sohuu' && /*#__PURE__*/React.createElement("div", {
    className: "animate-pop"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold text-[#0f172a] mb-3"
  }, "T\xEDnh t\u1EEB s\u1EDF h\u1EEFu + Danh t\u1EEB"), /*#__PURE__*/React.createElement(PossessiveMemoryCards, null), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 text-sm text-[#0f172a] leading-relaxed"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wide text-[#64748b] mb-2"
  }, "V\xED d\u1EE5"), /*#__PURE__*/React.createElement(ClickableSentence, {
    en: "Today, <span class='highlight-text'>our class</span> worked on a small group project.",
    vn: "H\xF4m nay l\u1EDBp ch\xFAng t\xF4i l\xE0m m\u1ED9t d\u1EF1 \xE1n nh\xF3m nh\u1ECF."
  }), /*#__PURE__*/React.createElement(ClickableSentence, {
    en: "<span class='highlight-text'>My group</span> talked about food, and <span class='highlight-text'>their group</span> talked about travel.",
    vn: "Nh\xF3m t\xF4i n\xF3i v\u1EC1 \u0111\u1ED3 \u0103n, c\xF2n nh\xF3m h\u1ECD n\xF3i v\u1EC1 du l\u1ECBch."
  }), /*#__PURE__*/React.createElement(ClickableSentence, {
    en: "A classmate forgot <span class='highlight-text'>his notebook</span>, so he borrowed <span class='highlight-text'>my pen</span>.",
    vn: "M\u1ED9t b\u1EA1n c\xF9ng l\u1EDBp qu\xEAn v\u1EDF n\xEAn m\u01B0\u1EE3n b\xFAt c\u1EE7a t\xF4i."
  }), /*#__PURE__*/React.createElement(ClickableSentence, {
    en: "I love my dog, and <span class='highlight-text'>its tail</span> never stops moving.",
    vn: "T\xF4i r\u1EA5t th\xEDch ch\xFA ch\xF3 c\u1EE7a m\xECnh, c\xE1i \u0111u\xF4i c\u1EE7a n\xF3 l\xFAc n\xE0o c\u0169ng v\u1EABy."
  }))), theoryTab === 'phuctap' && /*#__PURE__*/React.createElement("div", {
    className: "animate-pop"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-sm font-bold text-[#0f172a] mb-3"
  }, "C\u1EA5u tr\xFAc Danh t\u1EEB ch\xEDnh ph\u1EE9c t\u1EA1p"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3"
  }, CDT_COMPLEX_PATTERNS.map(function (pat) {
    return /*#__PURE__*/React.createElement("div", {
      key: pat.num,
      className: "rounded-[10px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-4 flex flex-col justify-between"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "px-2 py-0.5 rounded-[5px] bg-[#f0eee8] text-[#0f172a] text-[11px] font-bold"
    }, pat.num), /*#__PURE__*/React.createElement("h4", {
      className: "font-bold text-sm text-[#0f172a]"
    }, pat.title)), /*#__PURE__*/React.createElement("div", {
      className: "font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1 inline-block mb-2"
    }, pat.formula), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-[#475569] mb-2.5"
    }, pat.desc)), /*#__PURE__*/React.createElement("ul", {
      className: "list-disc pl-5 text-sm pt-2 border-t border-[#e6e3da]"
    }, pat.examples.map(function (ex, ei) {
      return /*#__PURE__*/React.createElement(ClickableItem, {
        key: ei,
        textClass: "text-[#2563eb]",
        en: ex.en,
        vn: ex.vn
      });
    })));
  })))))), /*#__PURE__*/React.createElement(CumDanhTuSectionExercises, null));
};
