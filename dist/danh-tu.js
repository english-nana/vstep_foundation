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
// BÀI HỌC: DANH TỪ (NOUNS)
// Thiết kế gọn phẳng theo phong cách Class Manager
// ==========================================

var DT_STRUCTURES = [{
  tokens: [{
    id: 's1',
    label: 'Chủ ngữ',
    code: 'S',
    isHighlight: true,
    type: 'Danh từ / Đại từ',
    desc: 'Chủ thể gây ra hành động trong câu.'
  }, {
    id: 'v1',
    label: 'Động từ',
    code: 'V',
    isHighlight: false,
    type: 'Động từ',
    desc: 'Hành động hoặc trạng thái của chủ ngữ.'
  }, {
    id: 'o1',
    label: 'Tân ngữ',
    code: 'O',
    isHighlight: true,
    type: 'Danh từ / Đại từ',
    desc: 'Đối tượng chịu tác động trực tiếp của hành động.'
  }],
  examples: [{
    id: 1,
    html: "<span class='text-red-600 font-bold'>Students</span> use <span class='text-red-600 font-bold'>computers</span> every day.",
    vn: "Học sinh sử dụng máy tính mỗi ngày.",
    isCorrect: true,
    exp: ""
  }, {
    id: 2,
    html: "<span class='text-red-600 font-bold'>My mother</span> cooks <span class='text-red-600 font-bold'>dinner</span> for the family.",
    vn: "Mẹ tôi nấu bữa tối cho gia đình.",
    isCorrect: true,
    exp: ""
  }, {
    id: 3,
    html: "<span class='text-red-600 font-bold'>Educate</span> changes our lives.",
    vn: "Giáo dục thay đổi cuộc sống của chúng ta.",
    isCorrect: false,
    exp: "Sai vì 'Educate' là Động từ, không thể đứng đầu câu làm Chủ ngữ. Phải dùng Danh từ: Education changes our lives."
  }, {
    id: 4,
    html: "Money can't buy <span class='text-red-600 font-bold'>happy</span>.",
    vn: "Tiền không thể mua được hạnh phúc.",
    isCorrect: false,
    exp: "Sai vì 'happy' là Tính từ, không thể đứng sau động từ 'buy' để làm Tân ngữ. Phải dùng Danh từ: Money can't buy happiness."
  }]
}, {
  tokens: [{
    id: 's2',
    label: 'Chủ ngữ',
    code: 'S',
    isHighlight: true,
    type: 'Danh từ / Đại từ',
    desc: 'Chủ thể được miêu tả.'
  }, {
    id: 'be2',
    label: 'Động từ tobe',
    code: 'To be',
    isHighlight: false,
    type: 'Động từ liên kết',
    desc: 'Liên kết chủ ngữ với đặc điểm của nó (am/is/are...).'
  }, {
    id: 'adj2',
    label: 'Tính từ',
    code: 'Adj',
    isHighlight: false,
    type: 'Tính từ',
    desc: 'Từ miêu tả tính chất, đặc điểm của chủ ngữ.'
  }],
  examples: [{
    id: 5,
    html: "<span class='text-red-600 font-bold'>Health</span> is very important.",
    vn: "Sức khỏe rất quan trọng.",
    isCorrect: true,
    exp: ""
  }, {
    id: 6,
    html: "<span class='text-red-600 font-bold'>The traffic</span> is terrible today.",
    vn: "Giao thông hôm nay thật tệ.",
    isCorrect: true,
    exp: ""
  }, {
    id: 7,
    html: "<span class='text-red-600 font-bold'>Healthy</span> is very important.",
    vn: "Sức khỏe rất quan trọng.",
    isCorrect: false,
    exp: "Sai vì 'Healthy' (khỏe mạnh) là Tính từ, không thể làm Chủ ngữ. Phải dùng Danh từ: Health (sức khỏe) is very important."
  }, {
    id: 8,
    html: "<span class='text-red-600 font-bold'>Learn English</span> is really useful.",
    vn: "Việc học tiếng Anh rất hữu ích.",
    isCorrect: false,
    exp: "Sai vì 'Learn' là Động từ nguyên mẫu, không thể làm Chủ ngữ. Phải chuyển thành Danh động từ (V-ing): Learning English is really useful."
  }]
}, {
  tokens: [{
    id: 's3',
    label: 'Chủ ngữ',
    code: 'S',
    isHighlight: true,
    type: 'Danh từ',
    desc: 'Chủ thể thực hiện hành động.'
  }, {
    id: 'v3',
    label: 'Động từ',
    code: 'V',
    isHighlight: false,
    type: 'Động từ',
    desc: 'Hành động cho/tặng/gửi...'
  }, {
    id: 'io3',
    label: 'Tân ngữ gián tiếp',
    code: 'IO',
    isHighlight: true,
    type: 'Danh từ',
    desc: 'Người/vật nhận được lợi ích từ hành động.'
  }, {
    id: 'do3',
    label: 'Tân ngữ trực tiếp',
    code: 'DO',
    isHighlight: true,
    type: 'Danh từ',
    desc: 'Vật bị tác động trực tiếp.'
  }],
  examples: [{
    id: 9,
    html: "<span class='text-red-600 font-bold'>The teacher</span> gave <span class='text-red-600 font-bold'>the students</span> <span class='text-red-600 font-bold'>homework</span>.",
    vn: "Giáo viên đã giao bài tập về nhà cho học sinh.",
    isCorrect: true,
    exp: ""
  }, {
    id: 10,
    html: "<span class='text-red-600 font-bold'>The shop</span> sent <span class='text-red-600 font-bold'>me</span> an <span class='text-red-600 font-bold'>email</span>.",
    vn: "Cửa hàng đã gửi cho tôi một email.",
    isCorrect: true,
    exp: ""
  }, {
    id: 11,
    html: "My parents gave my brother <span class='text-red-600 font-bold'>some advise</span>.",
    vn: "Bố mẹ tôi đã cho em trai tôi vài lời khuyên.",
    isCorrect: false,
    exp: "Sai vì 'advise' (khuyên bảo) là Động từ, không thể làm Tân ngữ trực tiếp. Phải dùng Danh từ: My parents gave my brother some advice (vài lời khuyên)."
  }, {
    id: 12,
    html: "The manager offered <span class='text-red-600 font-bold'>an employ</span> a new job.",
    vn: "Người quản lý đã đề nghị cho một nhân viên công việc mới.",
    isCorrect: false,
    exp: "Sai vì 'employ' (tuyển dụng) là Động từ, không thể làm Tân ngữ gián tiếp chỉ người nhận. Phải dùng Danh từ chỉ người: The manager offered an employee (một nhân viên) a new job."
  }]
}];
var DT_CONCRETE_GROUPS = [{
  group: "Người",
  words: [{
    en: "student",
    vn: "học sinh"
  }, {
    en: "teacher",
    vn: "giáo viên"
  }, {
    en: "worker",
    vn: "công nhân"
  }, {
    en: "customer",
    vn: "khách hàng"
  }]
}, {
  group: "Sự vật",
  words: [{
    en: "bicycle",
    vn: "xe đạp"
  }, {
    en: "computer",
    vn: "máy tính"
  }, {
    en: "gift",
    vn: "món quà"
  }, {
    en: "uniform",
    vn: "đồng phục"
  }]
}, {
  group: "Địa điểm",
  words: [{
    en: "school",
    vn: "trường học"
  }, {
    en: "library",
    vn: "thư viện"
  }, {
    en: "hospital",
    vn: "bệnh viện"
  }, {
    en: "museum",
    vn: "bảo tàng"
  }]
}, {
  group: "Hiện tượng",
  words: [{
    en: "rain",
    vn: "cơn mưa"
  }, {
    en: "pollution",
    vn: "sự ô nhiễm"
  }, {
    en: "accident",
    vn: "tai nạn"
  }, {
    en: "flood",
    vn: "lũ lụt"
  }]
}];
var DT_ABSTRACT_GROUPS = [{
  group: "Khái niệm",
  words: [{
    en: "health",
    vn: "sức khỏe"
  }, {
    en: "environment",
    vn: "môi trường"
  }, {
    en: "solution",
    vn: "giải pháp"
  }, {
    en: "experience",
    vn: "kinh nghiệm"
  }]
}, {
  group: "Cảm xúc",
  words: [{
    en: "happiness",
    vn: "hạnh phúc"
  }, {
    en: "stress",
    vn: "căng thẳng"
  }, {
    en: "fear",
    vn: "nỗi sợ"
  }, {
    en: "sadness",
    vn: "nỗi buồn"
  }]
}, {
  group: "Hoạt động",
  note: "V-ing",
  words: [{
    en: "travelling",
    vn: "việc du lịch"
  }, {
    en: "learning",
    vn: "việc học"
  }, {
    en: "shopping",
    vn: "việc mua sắm"
  }, {
    en: "exercising",
    vn: "tập thể dục"
  }]
}];
var DT_NOUN_SUFFIXES = [{
  category: "Người / Nghề nghiệp",
  items: [{
    suffix: "-er",
    meaning: "Người làm việc",
    examples: "teacher, worker"
  }, {
    suffix: "-or",
    meaning: "Người làm việc",
    examples: "actor, doctor"
  }, {
    suffix: "-ist",
    meaning: "Chuyên gia",
    examples: "scientist, tourist"
  }, {
    suffix: "-ee",
    meaning: "Người nhận HĐ",
    examples: "employee, interviewee"
  }]
}, {
  category: "Trạng thái / Tính chất",
  items: [{
    suffix: "-ness",
    meaning: "Sự / Trạng thái",
    examples: "happiness, sadness"
  }, {
    suffix: "-ity / -ty",
    meaning: "Tính chất",
    examples: "safety, reality"
  }, {
    suffix: "-ship",
    meaning: "Mối quan hệ",
    examples: "friendship, scholarship"
  }]
}, {
  category: "Hành động / Kết quả",
  items: [{
    suffix: "-tion / -sion",
    meaning: "Quá trình",
    examples: "education, decision"
  }, {
    suffix: "-ment",
    meaning: "Kết quả HĐ",
    examples: "improvement, equipment"
  }, {
    suffix: "-ance / -ence",
    meaning: "Trạng thái",
    examples: "importance, difference"
  }]
}];
var DT_COUNTABLE_TRAITS = [{
  id: 'number',
  label: 'Hình thái (Số lượng)',
  c: 'Có hình thái số ít & số nhiều.',
  exC: 'a car, two cars',
  u: 'Không đổi hình thái (không phân biệt ít/nhiều).',
  exU: 'information'
}, {
  id: 'article',
  label: 'Mạo từ (a/an)',
  c: 'Số ít có thể đi với a/an.',
  exC: 'an apple, a book',
  u: 'Không đi với a/an.',
  exU: 'some water (không dùng: a water)'
}, {
  id: 'plural',
  label: 'Thêm s/es',
  c: 'Số nhiều được phép thêm s/es.',
  exC: 'chairs, boxes',
  u: 'Không thêm s/es.',
  exU: 'money (không dùng: moneys)'
}, {
  id: 'counting',
  label: 'Đếm bằng số (1, 2...)',
  c: 'Đếm trực tiếp được.',
  exC: 'one cat, three cats',
  u: 'Không đếm trực tiếp (mượn đơn vị đo).',
  exU: 'a cup of coffee, two bottles of water'
}];

// ================== DỮ LIỆU BÀI TẬP DANH TỪ ==================
var DT_RAW_WORDS = [{
  w: "book",
  type: "c"
}, {
  w: "information",
  type: "u"
}, {
  w: "place",
  type: "c"
}, {
  w: "money",
  type: "u"
}, {
  w: "friend",
  type: "c"
}, {
  w: "news",
  type: "u"
}, {
  w: "student",
  type: "c"
}, {
  w: "water",
  type: "u"
}, {
  w: "class",
  type: "c"
}, {
  w: "air",
  type: "u"
}];
var DT_SENTENCES_B = [{
  id: 1,
  text: "Reading books helps me learn a lot of knowledges.",
  isCorrectStr: false,
  wrongWord: "knowledges",
  correctWord: "knowledge",
  vn: "Đọc sách giúp tôi học được nhiều kiến thức.",
  exp: "'knowledge' (kiến thức) là danh từ không đếm được, không được thêm 's'."
}, {
  id: 2,
  text: "You should join many activity at school.",
  isCorrectStr: false,
  wrongWord: "activity",
  correctWord: "activities",
  vn: "Bạn nên tham gia nhiều hoạt động ở trường.",
  exp: "Sau 'many' (nhiều) phải là danh từ đếm được số nhiều (activities)."
}, {
  id: 3,
  text: "We need to buy more furniture for the living room.",
  isCorrectStr: true,
  wrongWord: "",
  correctWord: "",
  vn: "Chúng ta cần mua thêm đồ nội thất cho phòng khách.",
  exp: "'furniture' là danh từ không đếm được, dạng nguyên mẫu ở đây là đúng."
}, {
  id: 4,
  text: "A cleaner came to my office to clean up my kitchen.",
  isCorrectStr: true,
  wrongWord: "",
  correctWord: "",
  vn: "Một nhân viên dọn dẹp đã đến văn phòng để dọn bếp của tôi.",
  exp: "Các danh từ 'cleaner', 'office', 'kitchen' đều được dùng chính xác."
}, {
  id: 5,
  text: "I bought some furnitures at your store last week.",
  isCorrectStr: false,
  wrongWord: "furnitures",
  correctWord: "furniture",
  vn: "Tôi đã mua một vài đồ nội thất tại cửa hàng của bạn tuần trước.",
  exp: "'furniture' là danh từ không đếm được, tuyệt đối không thêm 's'."
}, {
  id: 6,
  text: "The team took a lot of times to finish the job.",
  isCorrectStr: false,
  wrongWord: "times",
  correctWord: "time",
  vn: "Cả nhóm đã mất rất nhiều thời gian để làm xong việc.",
  exp: "'time' mang nghĩa thời gian là danh từ không đếm được, không thêm 's'. (Times số nhiều mang nghĩa là 'số lần')."
}, {
  id: 7,
  text: "Can you give me some advice?",
  isCorrectStr: true,
  wrongWord: "",
  correctWord: "",
  vn: "Bạn có thể cho tôi vài lời khuyên không?",
  exp: "'advice' (lời khuyên) là danh từ không đếm được, dùng 'some advice' là chính xác."
}, {
  id: 8,
  text: "They sell a lot of products in Cai Rang floating market.",
  isCorrectStr: true,
  wrongWord: "",
  correctWord: "",
  vn: "Họ bán rất nhiều sản phẩm ở chợ nổi Cái Răng.",
  exp: "'products' là danh từ đếm được, đi sau 'a lot of' cần ở dạng số nhiều (thêm 's')."
}, {
  id: 9,
  text: "I think you should make friends with native speaker.",
  isCorrectStr: false,
  wrongWord: "speaker",
  correctWord: "speakers",
  vn: "Tôi nghĩ bạn nên kết bạn với người bản xứ.",
  exp: "Nói chung về người bản xứ (nhiều người) nên 'speaker' phải ở dạng số nhiều là 'speakers'. Hoặc dùng 'a native speaker'."
}, {
  id: 10,
  text: "You should take an English courses at River English Center.",
  isCorrectStr: false,
  wrongWord: "courses",
  correctWord: "course",
  vn: "Bạn nên tham gia một khóa học tiếng Anh tại Trung tâm Anh ngữ River.",
  exp: "Có mạo từ 'an' (một) ở phía trước, nên danh từ theo sau phải ở dạng số ít là 'course' (bỏ 's')."
}];
var DT_PARAGRAPH_C = "Dear Alex,\nI am very glad to hear from you. Next month, I will have a travel to your city for a conference. I have to finish a lot of works before leaving. Because this is my first time, I need some informations about the city. Can you give me some advices about the weathers there? I also want to buy some furnitures for my new apartment, so please recommend a good store. I will bring a lot of moneys so we can go shopping together. I heard your city has beautiful scenerys.\nWrite to me soon,\nNam.";
var DT_ERRORS_C = [{
  id: 1,
  wrong: "travel",
  correct: "trip",
  exp: "Dịch word-by-word 'một chuyến du lịch'. 'Travel' thường là danh từ không đếm được hoặc động từ. Để đếm được (a...), phải dùng 'a trip'."
}, {
  id: 2,
  wrong: "works",
  correct: "work",
  exp: "'Work' (công việc) là danh từ không đếm được, không thêm 's'. ('Works' thêm 's' thường có nghĩa là tác phẩm nghệ thuật/nhà máy)."
}, {
  id: 3,
  wrong: "informations",
  correct: "information",
  exp: "'Information' (thông tin) là danh từ không đếm được, không thêm 's'."
}, {
  id: 4,
  wrong: "advices",
  correct: "advice",
  exp: "'Advice' (lời khuyên) là danh từ không đếm được, không thêm 's'."
}, {
  id: 5,
  wrong: "weathers",
  correct: "weather",
  exp: "'Weather' (thời tiết) là danh từ không đếm được, không thêm 's'."
}, {
  id: 6,
  wrong: "furnitures",
  correct: "furniture",
  exp: "'Furniture' (đồ nội thất) là danh từ không đếm được, không thêm 's'."
}, {
  id: 7,
  wrong: "moneys",
  correct: "money",
  exp: "'Money' (tiền bạc) là danh từ không đếm được, không thêm 's'."
}, {
  id: 8,
  wrong: "scenerys",
  correct: "scenery",
  exp: "'Scenery' (phong cảnh) là danh từ không đếm được, không có dạng số nhiều."
}];
var createEmptyAnsC = function createEmptyAnsC() {
  return Array.from({
    length: 8
  }, function () {
    return {
      wrong: "",
      correct: ""
    };
  });
};

// --- TIÊU ĐỀ SECTION GỌN ---
var DanhTuHeading = function DanhTuHeading(_ref) {
  var step = _ref.step,
    title = _ref.title,
    subtitle = _ref.subtitle,
    action = _ref.action;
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

// --- PHẦN 2: ĐỊNH NGHĨA DANH TỪ ---
var DanhTuSectionDefinition = function DanhTuSectionDefinition() {
  var _useState = useState({}),
    _useState2 = _slicedToArray(_useState, 2),
    revealed = _useState2[0],
    setRevealed = _useState2[1];
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    showAll = _useState4[0],
    setShowAll = _useState4[1];
  var toggleWord = function toggleWord(key) {
    setRevealed(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, !prev[key]));
    });
  };
  var renderRow = function renderRow(item, prefix, openClass) {
    return /*#__PURE__*/React.createElement("div", {
      key: item.group,
      className: "flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 py-2.5 border-b border-[#e6e3da] last:border-b-0 last:pb-0 first:pt-0"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-28 shrink-0 flex items-center gap-1.5 text-xs font-bold text-[#475569]"
    }, /*#__PURE__*/React.createElement("span", null, item.group), item.note && /*#__PURE__*/React.createElement("span", {
      className: "text-[10.5px] font-semibold bg-[#fef3c7] text-[#b45309] border border-[#fcd34d] px-1.5 py-0.5 rounded-[5px]"
    }, item.note)), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap gap-1.5 flex-1"
    }, item.words.map(function (w, wIdx) {
      var key = "".concat(prefix, "-").concat(wIdx);
      var isOpen = showAll || revealed[key];
      return /*#__PURE__*/React.createElement("button", {
        key: wIdx,
        type: "button",
        onClick: function onClick() {
          return toggleWord(key);
        },
        className: "px-2.5 py-1 rounded-[7px] text-xs sm:text-[13px] transition-colors border ".concat(isOpen ? openClass : 'bg-[#f6f5f1] text-[#0f172a] border-[#e6e3da] hover:bg-[#f0eee8] hover:border-[#d4d0c5]')
      }, /*#__PURE__*/React.createElement("span", {
        className: "font-semibold"
      }, w.en), isOpen && /*#__PURE__*/React.createElement("span", {
        className: "ml-1.5 opacity-90 font-normal"
      }, "(", w.vn, ")"));
    })));
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "dt-definition",
    className: "scroll-mt-20"
  }, /*#__PURE__*/React.createElement(DanhTuHeading, {
    step: "02",
    title: "\u0110\u1ECBnh ngh\u0129a Danh t\u1EEB",
    subtitle: "Chia l\xE0m 2 nh\xF3m ch\xEDnh. B\u1EA5m v\xE0o t\u1EEBng t\u1EEB ti\u1EBFng Anh \u0111\u1EC3 xem ngh\u0129a ti\u1EBFng Vi\u1EC7t.",
    action: /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return setShowAll(!showAll);
      },
      className: "self-start sm:self-auto px-3 py-1.5 rounded-[7px] text-xs font-medium border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] transition-colors"
    }, showAll ? "Ẩn nghĩa tiếng Việt" : "Hiện tất cả nghĩa")
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pb-3 mb-3 border-b border-[#e6e3da] flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15px]"
  }, "1. Nh\xF3m C\u1EE5 th\u1EC3"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b]"
  }, "Con ng\u01B0\u1EDDi, \u0111\u1ED3 v\u1EADt, n\u01A1i ch\u1ED1n, hi\u1EC7n t\u01B0\u1EE3ng quan s\xE1t \u0111\u01B0\u1EE3c")), /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 px-2 py-0.5 rounded-[5px] bg-[#eff6ff] border border-[#dbeafe] text-[#2563eb] text-[11px] font-semibold"
  }, "C\u1EE5 th\u1EC3")), /*#__PURE__*/React.createElement("div", null, DT_CONCRETE_GROUPS.map(function (g, i) {
    return renderRow(g, "c-".concat(i), 'bg-[#2563eb] text-white border-[#2563eb]');
  }))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "pb-3 mb-3 border-b border-[#e6e3da] flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15px]"
  }, "2. Nh\xF3m Tr\u1EEBu t\u01B0\u1EE3ng"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b]"
  }, "D\u1EC5 nh\u1EA7m v\u1EDBi T\xEDnh t\u1EEB / \u0110\u1ED9ng t\u1EEB trong c\xE2u")), /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 px-2 py-0.5 rounded-[5px] bg-[#fef3c7] border border-[#fcd34d] text-[#b45309] text-[11px] font-semibold"
  }, "Tr\u1EEBu t\u01B0\u1EE3ng")), /*#__PURE__*/React.createElement("div", null, DT_ABSTRACT_GROUPS.map(function (g, i) {
    return renderRow(g, "a-".concat(i), 'bg-[#fef3c7] text-[#92400e] border-[#fcd34d]');
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-[#e6e3da] text-xs text-[#475569] leading-relaxed"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "M\u1EB9o nh\u1EDB:"), " Khi n\xF3i v\u1EC1 ", /*#__PURE__*/React.createElement("em", null, "s\u1EE9c kh\u1ECFe (health)"), ", ", /*#__PURE__*/React.createElement("em", null, "ni\u1EC1m vui (happiness)"), " hay ", /*#__PURE__*/React.createElement("em", null, "vi\u1EC7c h\u1ECDc (learning)"), ", ch\xFAng \u0111\u1EC1u l\xE0 danh t\u1EEB v\xE0 \u0111\u1EE9ng l\xE0m Ch\u1EE7 ng\u1EEF / T\xE2n ng\u1EEF."))));
};

// --- PHẦN 3: HẬU TỐ DANH TỪ (THẺ PHẲNG BẤM XEM) ---
var DanhTuSectionSuffix = function DanhTuSectionSuffix() {
  var _useState5 = useState({}),
    _useState6 = _slicedToArray(_useState5, 2),
    openMap = _useState6[0],
    setOpenMap = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    showAll = _useState8[0],
    setShowAll = _useState8[1];
  var toggleItem = function toggleItem(key) {
    setOpenMap(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, key, !prev[key]));
    });
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "dt-suffix",
    className: "scroll-mt-20"
  }, /*#__PURE__*/React.createElement(DanhTuHeading, {
    step: "03",
    title: "H\u1EADu t\u1ED1 Danh t\u1EEB",
    subtitle: "B\u1EA5m v\xE0o t\u1EEBng h\u1EADu t\u1ED1 \u0111\u1EC3 xem \xFD ngh\u0129a v\xE0 v\xED d\u1EE5 nh\u1EADn di\u1EC7n.",
    action: /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return setShowAll(!showAll);
      },
      className: "self-start sm:self-auto px-3 py-1.5 rounded-[7px] text-xs font-medium border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] transition-colors"
    }, showAll ? "Thu gọn tất cả" : "Hiện tất cả")
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, DT_NOUN_SUFFIXES.map(function (cat, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx
    }, /*#__PURE__*/React.createElement("h3", {
      className: "text-xs font-bold text-[#64748b] uppercase tracking-wider mb-2"
    }, cat.category), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-2 lg:grid-cols-4 gap-2.5"
    }, cat.items.map(function (item, iIdx) {
      var key = "".concat(idx, "-").concat(iIdx);
      var isOpen = showAll || openMap[key];
      return /*#__PURE__*/React.createElement("button", {
        key: key,
        type: "button",
        onClick: function onClick() {
          return toggleItem(key);
        },
        className: "rounded-[10px] border p-3.5 text-left transition-colors shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between min-h-[78px] ".concat(isOpen ? "border-[#bfdbfe] bg-[#eff6ff]" : "border-[#e6e3da] bg-[#fdfcfa] hover:bg-[#f0eee8]/60 hover:border-[#d4d0c5]")
      }, /*#__PURE__*/React.createElement("div", {
        className: "flex items-center justify-between gap-2"
      }, /*#__PURE__*/React.createElement("span", {
        className: "font-mono text-base sm:text-lg font-bold text-[#2563eb]"
      }, item.suffix), /*#__PURE__*/React.createElement("span", {
        className: "text-[11px] text-[#64748b]"
      }, isOpen ? "Ẩn" : "Xem")), isOpen ? /*#__PURE__*/React.createElement("div", {
        className: "mt-1.5 pt-1.5 border-t border-[#dbeafe]"
      }, /*#__PURE__*/React.createElement("div", {
        className: "text-xs font-semibold text-[#0f172a]"
      }, item.meaning), /*#__PURE__*/React.createElement("div", {
        className: "text-xs text-[#475569] mt-0.5"
      }, item.examples)) : /*#__PURE__*/React.createElement("span", {
        className: "text-[11px] text-[#94a3b8] mt-1"
      }, "B\u1EA5m xem ngh\u0129a & v\xED d\u1EE5"));
    })));
  })));
};

// --- PHẦN 4: ĐẾM ĐƯỢC & KHÔNG ĐẾM ĐƯỢC ---
var DanhTuSectionCountable = function DanhTuSectionCountable() {
  var _useState9 = useState('all'),
    _useState0 = _slicedToArray(_useState9, 2),
    activeNode = _useState0[0],
    setActiveNode = _useState0[1];
  var visibleTraits = activeNode === 'all' ? DT_COUNTABLE_TRAITS : DT_COUNTABLE_TRAITS.filter(function (t) {
    return t.id === activeNode;
  });
  return /*#__PURE__*/React.createElement("section", {
    id: "dt-countable",
    className: "scroll-mt-20"
  }, /*#__PURE__*/React.createElement(DanhTuHeading, {
    step: "04",
    title: "\u0110\u1EBFm \u0111\u01B0\u1EE3c & Kh\xF4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c",
    subtitle: "Ch\u1ECDn t\u1EEBng \u0111\u1EB7c \u0111i\u1EC3m \u0111\u1EC3 so s\xE1nh nhanh Countable v\xE0 Uncountable."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5 pb-4 mb-4 border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setActiveNode('all');
    },
    className: "px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors ".concat(activeNode === 'all' ? 'bg-[#0f172a] text-white border-[#0f172a]' : 'bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]')
  }, "T\u1EA5t c\u1EA3"), DT_COUNTABLE_TRAITS.map(function (t) {
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      type: "button",
      onClick: function onClick() {
        return setActiveNode(t.id);
      },
      className: "px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors ".concat(activeNode === t.id ? 'bg-[#eff6ff] text-[#2563eb] border-[#bfdbfe] font-semibold' : 'bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]')
    }, t.label);
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-3.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-sm text-[#0f172a]"
  }, "Countable"), /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[5px] bg-[#eff6ff] border border-[#dbeafe] text-[#2563eb] text-[11px] font-semibold"
  }, "\u0110\u1EBFm \u0111\u01B0\u1EE3c")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, visibleTraits.map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: "c-".concat(t.id),
      className: "rounded-[7px] border border-[#e6e3da] bg-[#fdfcfa] p-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-semibold text-[#64748b] uppercase tracking-wide mb-0.5"
    }, t.label), /*#__PURE__*/React.createElement("div", {
      className: "text-sm font-medium text-[#0f172a]"
    }, t.c), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-[#2563eb] mt-1 font-medium"
    }, "VD: ", t.exC));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-3.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-sm text-[#0f172a]"
  }, "Uncountable"), /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[5px] bg-[#f0eee8] border border-[#d4d0c5] text-[#475569] text-[11px] font-semibold"
  }, "Kh\xF4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, visibleTraits.map(function (t) {
    return /*#__PURE__*/React.createElement("div", {
      key: "u-".concat(t.id),
      className: "rounded-[7px] border border-[#e6e3da] bg-[#fdfcfa] p-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[11px] font-semibold text-[#64748b] uppercase tracking-wide mb-0.5"
    }, t.label), /*#__PURE__*/React.createElement("div", {
      className: "text-sm font-medium text-[#0f172a]"
    }, t.u), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-[#475569] mt-1"
    }, "VD: ", t.exU));
  }))))));
};

// --- PHẦN 5: BÀI TẬP THỰC HÀNH (A, B, C) ---
var DanhTuSectionExercises = function DanhTuSectionExercises() {
  // PHẦN A
  var _useState1 = useState({}),
    _useState10 = _slicedToArray(_useState1, 2),
    classified = _useState10[0],
    setClassified = _useState10[1];
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    part1Done = _useState12[0],
    setPart1Done = _useState12[1];
  var _useState13 = useState(0),
    _useState14 = _slicedToArray(_useState13, 2),
    part1Score = _useState14[0],
    setPart1Score = _useState14[1];
  var _useState15 = useState(''),
    _useState16 = _slicedToArray(_useState15, 2),
    part1Error = _useState16[0],
    setPart1Error = _useState16[1];
  var isPart1Complete = Object.keys(classified).length === DT_RAW_WORDS.length;
  var handleClassify = function handleClassify(word, selectedType) {
    setClassified(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, word, selectedType));
    });
    setPart1Error('');
  };
  var checkPart1 = function checkPart1() {
    if (!isPart1Complete) {
      setPart1Error("B\u1EA1n m\u1EDBi ph\xE2n lo\u1EA1i ".concat(Object.keys(classified).length, "/").concat(DT_RAW_WORDS.length, " t\u1EEB. Vui l\xF2ng ch\u1ECDn h\u1EBFt tr\u01B0\u1EDBc khi n\u1ED9p."));
      return;
    }
    var count = 0;
    DT_RAW_WORDS.forEach(function (item) {
      if (classified[item.w] === item.type) count++;
    });
    setPart1Score(count);
    setPart1Done(true);
  };

  // PHẦN B
  var _useState17 = useState({}),
    _useState18 = _slicedToArray(_useState17, 2),
    ansB = _useState18[0],
    setAnsB = _useState18[1];
  var _useState19 = useState(false),
    _useState20 = _slicedToArray(_useState19, 2),
    showResultsB = _useState20[0],
    setShowResultsB = _useState20[1];
  var _useState21 = useState(''),
    _useState22 = _slicedToArray(_useState21, 2),
    partBError = _useState22[0],
    setPartBError = _useState22[1];
  var isPartBComplete = DT_SENTENCES_B.every(function (q) {
    var ans = ansB[q.id];
    if (!ans || ans.isCorrectStr === undefined) return false;
    if (ans.isCorrectStr === false) {
      var _ans$wrongW, _ans$correctW;
      return ((_ans$wrongW = ans.wrongW) === null || _ans$wrongW === void 0 ? void 0 : _ans$wrongW.trim()) && ((_ans$correctW = ans.correctW) === null || _ans$correctW === void 0 ? void 0 : _ans$correctW.trim());
    }
    return true;
  });
  var updateAnsB = function updateAnsB(id, field, value) {
    setAnsB(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, id, _objectSpread(_objectSpread({}, prev[id]), {}, _defineProperty({}, field, value))));
    });
    setShowResultsB(false);
    setPartBError('');
  };
  var submitPartB = function submitPartB() {
    if (!isPartBComplete) {
      setPartBError("Vui lòng hoàn thành tất cả các câu (chọn Đúng/Sai; nếu Sai điền từ sai và từ sửa) trước khi nộp.");
      return;
    }
    setPartBError('');
    setShowResultsB(true);
  };
  var checkAnsBIsFullyCorrect = function checkAnsBIsFullyCorrect(q, userAns) {
    if (!userAns) return false;
    if (q.isCorrectStr && userAns.isCorrectStr === true) return true;
    if (!q.isCorrectStr && userAns.isCorrectStr === false) {
      var _userAns$wrongW, _userAns$correctW;
      return ((_userAns$wrongW = userAns.wrongW) === null || _userAns$wrongW === void 0 ? void 0 : _userAns$wrongW.trim().toLowerCase()) === q.wrongWord.toLowerCase() && ((_userAns$correctW = userAns.correctW) === null || _userAns$correctW === void 0 ? void 0 : _userAns$correctW.trim().toLowerCase()) === q.correctWord.toLowerCase();
    }
    return false;
  };
  var scoreB = showResultsB ? DT_SENTENCES_B.filter(function (q) {
    return checkAnsBIsFullyCorrect(q, ansB[q.id]);
  }).length : 0;

  // PHẦN C
  var _useState23 = useState(createEmptyAnsC),
    _useState24 = _slicedToArray(_useState23, 2),
    ansC = _useState24[0],
    setAnsC = _useState24[1];
  var _useState25 = useState(false),
    _useState26 = _slicedToArray(_useState25, 2),
    showResultsC = _useState26[0],
    setShowResultsC = _useState26[1];
  var _useState27 = useState(''),
    _useState28 = _slicedToArray(_useState27, 2),
    partCError = _useState28[0],
    setPartCError = _useState28[1];
  var isPartCComplete = ansC.every(function (ans) {
    return ans.wrong.trim() !== '' && ans.correct.trim() !== '';
  });
  var handleAnsCChange = function handleAnsCChange(index, field, value) {
    var newAnsC = _toConsumableArray(ansC);
    newAnsC[index] = _objectSpread(_objectSpread({}, newAnsC[index]), {}, _defineProperty({}, field, value));
    setAnsC(newAnsC);
    setShowResultsC(false);
    setPartCError('');
  };
  var submitPartC = function submitPartC() {
    if (!isPartCComplete) {
      setPartCError("Vui lòng điền đủ cả 8 cặp lỗi (Từ sai và Sửa thành) trước khi nộp.");
      return;
    }
    setPartCError('');
    setShowResultsC(true);
  };
  var scoreC = showResultsC ? DT_ERRORS_C.filter(function (err) {
    return ansC.some(function (a) {
      return a.wrong.toLowerCase().trim() === err.wrong.toLowerCase() && a.correct.toLowerCase().trim() === err.correct.toLowerCase();
    });
  }).length : 0;
  var getHighlightedParagraph = function getHighlightedParagraph() {
    var html = DT_PARAGRAPH_C.replace(/\n/g, '<br/>');
    if (showResultsC) {
      DT_ERRORS_C.forEach(function (err) {
        var regex = new RegExp("\\b".concat(err.wrong, "\\b"), 'g');
        html = html.replace(regex, "<span class=\"bg-[#fee2e2] text-[#b91c1c] line-through px-1 rounded-[4px]\">".concat(err.wrong, "</span> <span class=\"bg-[#dcfce7] text-[#14532d] font-semibold px-1 rounded-[4px]\">").concat(err.correct, "</span>"));
      });
    }
    return html;
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "dt-practice",
    className: "space-y-4 scroll-mt-20"
  }, /*#__PURE__*/React.createElement(DanhTuHeading, {
    step: "05",
    title: "B\xE0i t\u1EADp th\u1EF1c h\xE0nh",
    subtitle: "Ho\xE0n th\xE0nh \u0111\u1EE7 t\u1EEBng ph\u1EA7n tr\u01B0\u1EDBc khi b\u1EA5m ki\u1EC3m tra."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 mb-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15.5px]"
  }, "A. Ph\xE2n lo\u1EA1i danh t\u1EEB"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-[#64748b]"
  }, "Ch\u1ECDn \u0110\u1EBFm \u0111\u01B0\u1EE3c ho\u1EB7c Kh\xF4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c cho 10 t\u1EEB sau.")), part1Done && /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] border text-xs font-bold ".concat(part1Score === DT_RAW_WORDS.length ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]" : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]")
  }, "\u0110i\u1EC3m: ", part1Score, "/", DT_RAW_WORDS.length)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5"
  }, DT_RAW_WORDS.map(function (item, idx) {
    var currentStatus = classified[item.w];
    var isCorrect = part1Done && currentStatus === item.type;
    var isWrong = part1Done && currentStatus && currentStatus !== item.type;
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "p-3 rounded-[8px] border text-center flex flex-col gap-2 transition-colors ".concat(isCorrect ? 'bg-[#dcfce7]/30 border-[#86efac]' : isWrong ? 'bg-[#fee2e2]/25 border-[#fca5a5]' : 'bg-[#f6f5f1]/70 border-[#e6e3da]')
    }, /*#__PURE__*/React.createElement("span", {
      className: "font-semibold text-[#0f172a] text-sm"
    }, item.w), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-2 bg-[#f0eee8] rounded-[6px] p-0.5 gap-0.5"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return handleClassify(item.w, 'c');
      },
      disabled: part1Done,
      className: "text-[11px] py-1 rounded-[5px] transition-colors ".concat(currentStatus === 'c' ? 'bg-[#2563eb] text-white font-semibold' : 'text-[#475569] hover:bg-white/70')
    }, "\u0110\u1EBFm \u0111\u01B0\u1EE3c"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: function onClick() {
        return handleClassify(item.w, 'u');
      },
      disabled: part1Done,
      className: "text-[11px] py-1 rounded-[5px] transition-colors ".concat(currentStatus === 'u' ? 'bg-[#0f172a] text-white font-semibold' : 'text-[#475569] hover:bg-white/70')
    }, "K. \u0111\u1EBFm")), isWrong && /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-medium text-[#b91c1c]"
    }, "\u0110\xE1p \xE1n: ", item.type === 'c' ? 'Đếm được' : 'Không đếm được'));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5"
  }, !part1Done ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: checkPart1,
    className: "px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
  }, "Ki\u1EC3m tra Ph\u1EA7n A") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setPart1Done(false);
      setClassified({});
      setPart1Error('');
    },
    className: "px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
  }, "L\xE0m l\u1EA1i"), part1Error && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#b91c1c] font-medium"
  }, part1Error))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 mb-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15.5px]"
  }, "B. Th\xE1m t\u1EED Ng\u1EEF ph\xE1p"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-[#64748b]"
  }, "X\xE1c \u0111\u1ECBnh c\xE2u \u0110\xFAng hay Sai. N\u1EBFu Sai, ghi t\u1EEB sai v\xE0 t\u1EEB s\u1EEDa l\u1EA1i.")), showResultsB && /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] border text-xs font-bold ".concat(scoreB === DT_SENTENCES_B.length ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]" : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]")
  }, "\u0110i\u1EC3m: ", scoreB, "/", DT_SENTENCES_B.length)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-3"
  }, DT_SENTENCES_B.map(function (q, i) {
    var uAns = ansB[q.id] || {};
    var isFinalCorrect = showResultsB && checkAnsBIsFullyCorrect(q, uAns);
    var isFinalWrong = showResultsB && !isFinalCorrect;
    return /*#__PURE__*/React.createElement("article", {
      key: q.id,
      className: "rounded-[10px] border p-4 flex flex-col justify-between transition-colors ".concat(isFinalCorrect ? "border-[#86efac] bg-[#dcfce7]/25" : isFinalWrong ? "border-[#fca5a5] bg-[#fee2e2]/20" : "border-[#e6e3da] bg-[#f6f5f1]/50")
    }, /*#__PURE__*/React.createElement("div", {
      className: "space-y-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-start gap-2.5"
    }, /*#__PURE__*/React.createElement("span", {
      className: "shrink-0 mt-0.5 inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ".concat(isFinalCorrect ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]")
    }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("p", {
      className: "text-sm sm:text-[14.5px] font-medium text-[#0f172a] leading-relaxed"
    }, q.text)), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      disabled: showResultsB,
      onClick: function onClick() {
        return updateAnsB(q.id, 'isCorrectStr', true);
      },
      className: "flex-1 sm:flex-none px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors ".concat(uAns.isCorrectStr === true ? "bg-[#15803d] text-white border-[#15803d]" : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]")
    }, "C\xE2u \u0110\xFAng"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      disabled: showResultsB,
      onClick: function onClick() {
        return updateAnsB(q.id, 'isCorrectStr', false);
      },
      className: "flex-1 sm:flex-none px-3 py-1.5 rounded-[7px] text-xs font-medium border transition-colors ".concat(uAns.isCorrectStr === false ? "bg-[#b91c1c] text-white border-[#b91c1c]" : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]")
    }, "C\xE2u Sai")), uAns.isCorrectStr === false && /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "T\u1EEB sai",
      "aria-label": "T\u1EEB sai c\xE2u ".concat(i + 1),
      className: "flex-1 min-w-0 rounded-[7px] border border-[#d4d0c5] bg-white px-3 py-1.5 text-xs sm:text-sm text-[#0f172a] outline-none focus:border-[#2563eb]",
      value: uAns.wrongW || '',
      onChange: function onChange(e) {
        return updateAnsB(q.id, 'wrongW', e.target.value);
      },
      disabled: showResultsB
    }), /*#__PURE__*/React.createElement("span", {
      className: "shrink-0 text-[#94a3b8] text-sm"
    }, "\u2192"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "S\u1EEDa th\xE0nh",
      "aria-label": "T\u1EEB s\u1EEDa c\xE2u ".concat(i + 1),
      className: "flex-1 min-w-0 rounded-[7px] border border-[#d4d0c5] bg-white px-3 py-1.5 text-xs sm:text-sm text-[#0f172a] outline-none focus:border-[#2563eb]",
      value: uAns.correctW || '',
      onChange: function onChange(e) {
        return updateAnsB(q.id, 'correctW', e.target.value);
      },
      disabled: showResultsB
    }))), showResultsB && /*#__PURE__*/React.createElement("div", {
      className: "mt-3 pt-2.5 border-t text-xs leading-relaxed ".concat(isFinalCorrect ? 'border-[#86efac] text-[#14532d]' : 'border-[#fca5a5] text-[#7f1d1d]')
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-bold mb-0.5"
    }, isFinalCorrect ? "Chính xác" : "Chưa đúng", !isFinalCorrect && !q.isCorrectStr && " \xB7 S\u1EEDa \u0111\xFAng: ".concat(q.wrongWord, " \u2192 ").concat(q.correctWord)), /*#__PURE__*/React.createElement("div", {
      className: "text-[#475569] italic mb-0.5"
    }, "D\u1ECBch: ", q.vn), /*#__PURE__*/React.createElement("div", null, q.exp)));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5"
  }, !showResultsB ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: submitPartB,
    className: "px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
  }, "N\u1ED9p b\xE0i Ph\u1EA7n B") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setAnsB({});
      setShowResultsB(false);
      setPartBError('');
    },
    className: "px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
  }, "L\xE0m l\u1EA1i"), partBError && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#b91c1c] font-medium"
  }, partBError))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 sm:p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2 mb-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "font-bold text-[#0f172a] text-[15.5px]"
  }, "C. VSTEP Writing Task 1"), /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[5px] bg-[#f0eee8] border border-[#d4d0c5] text-[#475569] text-[11px] font-semibold"
  }, "Vi\u1EBFt th\u01B0 \u0111i\u1EC7n t\u1EED")), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-sm text-[#64748b] mt-0.5"
  }, "\u0110o\u1EA1n email d\u01B0\u1EDBi \u0111\xE2y c\xF3 ", /*#__PURE__*/React.createElement("strong", null, "08 l\u1ED7i sai"), " v\u1EC1 danh t\u1EEB \u0111\u1EBFm \u0111\u01B0\u1EE3c, kh\xF4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c v\xE0 d\u1ECBch t\u1EEBng ch\u1EEF. T\xECm v\xE0 s\u1EEDa l\u1EA1i cho \u0111\xFAng.")), showResultsC && /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-[6px] border text-xs font-bold ".concat(scoreC === DT_ERRORS_C.length ? "bg-[#dcfce7] text-[#14532d] border-[#86efac]" : "bg-[#f0eee8] text-[#0f172a] border-[#d4d0c5]")
  }, "\u0110i\u1EC3m: ", scoreC, "/", DT_ERRORS_C.length)), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-4 items-start"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1] p-4 text-sm text-[#0f172a] leading-7",
    dangerouslySetInnerHTML: {
      __html: getHighlightedParagraph()
    }
  }), /*#__PURE__*/React.createElement("div", null, !showResultsC ? /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2"
  }, ansC.map(function (ans, idx) {
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "flex items-center gap-1.5 rounded-[7px] border border-[#e6e3da] bg-[#f6f5f1]/60 p-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "w-5 text-center text-[11px] font-bold text-[#64748b] shrink-0"
    }, idx + 1), /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "T\u1EEB sai",
      "aria-label": "T\u1EEB sai l\u1ED7i ".concat(idx + 1),
      className: "flex-1 min-w-0 rounded-[6px] border border-[#d4d0c5] bg-white px-2.5 py-1.5 text-xs sm:text-sm text-[#0f172a] outline-none focus:border-[#2563eb]",
      value: ans.wrong,
      onChange: function onChange(e) {
        return handleAnsCChange(idx, 'wrong', e.target.value);
      }
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-[#94a3b8] text-xs shrink-0"
    }, "\u2192"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "S\u1EEDa th\xE0nh",
      "aria-label": "S\u1EEDa l\u1ED7i ".concat(idx + 1),
      className: "flex-1 min-w-0 rounded-[6px] border border-[#d4d0c5] bg-white px-2.5 py-1.5 text-xs sm:text-sm text-[#0f172a] outline-none focus:border-[#2563eb]",
      value: ans.correct,
      onChange: function onChange(e) {
        return handleAnsCChange(idx, 'correct', e.target.value);
      }
    }));
  })) : /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5"
  }, DT_ERRORS_C.map(function (err, idx) {
    var userFoundIt = ansC.some(function (a) {
      return a.wrong.toLowerCase().trim() === err.wrong.toLowerCase() && a.correct.toLowerCase().trim() === err.correct.toLowerCase();
    });
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      className: "p-3 rounded-[8px] border text-xs leading-relaxed ".concat(userFoundIt ? 'bg-[#dcfce7]/30 border-[#86efac]' : 'bg-[#fee2e2]/20 border-[#fca5a5]')
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center gap-1.5 font-semibold mb-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: userFoundIt ? "text-[#15803d]" : "text-[#b91c1c]"
    }, userFoundIt ? "Đúng" : "Thiếu"), /*#__PURE__*/React.createElement("span", {
      className: "text-[#94a3b8]"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", {
      className: "line-through text-[#b91c1c]"
    }, err.wrong), /*#__PURE__*/React.createElement("span", {
      className: "text-[#94a3b8]"
    }, "\u2192"), /*#__PURE__*/React.createElement("span", {
      className: "text-[#14532d]"
    }, err.correct)), /*#__PURE__*/React.createElement("p", {
      className: "text-[#475569]"
    }, err.exp));
  })), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-[#e6e3da] flex flex-wrap items-center gap-2.5"
  }, !showResultsC ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: submitPartC,
    className: "px-4 py-1.5 rounded-[7px] bg-[#2563eb] text-white text-xs sm:text-sm font-medium hover:bg-[#1d4ed8] transition-colors"
  }, "N\u1ED9p b\xE0i Ph\u1EA7n C") : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      setAnsC(createEmptyAnsC());
      setShowResultsC(false);
      setPartCError('');
    },
    className: "px-3.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
  }, "L\xE0m l\u1EA1i"), partCError && /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#b91c1c] font-medium"
  }, partCError))))));
};

// --- COMPONENT CHÍNH ---
var LessonDanhTu = function LessonDanhTu() {
  var _useState29 = useState(null),
    _useState30 = _slicedToArray(_useState29, 2),
    activeToken = _useState30[0],
    setActiveToken = _useState30[1];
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
  }, "Danh T\u1EEB (Nouns)"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-sm text-[#475569]"
  }, "V\u1ECB tr\xED trong c\xE2u, ph\xE2n lo\u1EA1i c\u1EE5 th\u1EC3 \u2013 tr\u1EEBu t\u01B0\u1EE3ng, h\u1EADu t\u1ED1, \u0111\u1EBFm \u0111\u01B0\u1EE3c / kh\xF4ng \u0111\u1EBFm \u0111\u01B0\u1EE3c v\xE0 3 b\xE0i t\u1EADp th\u1EF1c h\xE0nh.")), /*#__PURE__*/React.createElement("section", {
    id: "dt-position",
    className: "scroll-mt-20"
  }, /*#__PURE__*/React.createElement(DanhTuHeading, {
    step: "01",
    title: "V\u1ECB tr\xED danh t\u1EEB trong c\xE2u",
    subtitle: "B\u1EA5m v\xE0o th\xE0nh ph\u1EA7n (S, V, O...) \u0111\u1EC3 xem ch\u1EE9c n\u0103ng; b\u1EA5m t\u1EEBng v\xED d\u1EE5 \u0111\u1EC3 xem gi\u1EA3i ngh\u0129a v\xE0 l\u1ED7i sai."
  }), DT_STRUCTURES.map(function (struct, idx) {
    return /*#__PURE__*/React.createElement(StructureRow, {
      key: idx,
      struct: struct,
      activeToken: activeToken,
      setActiveToken: setActiveToken
    });
  })), /*#__PURE__*/React.createElement(DanhTuSectionDefinition, null), /*#__PURE__*/React.createElement(DanhTuSectionSuffix, null), /*#__PURE__*/React.createElement(DanhTuSectionCountable, null), /*#__PURE__*/React.createElement(DanhTuSectionExercises, null));
};