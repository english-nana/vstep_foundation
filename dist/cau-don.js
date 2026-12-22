"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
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
// ==========================================
// BÀI HỌC: CÂU ĐƠN (SIMPLE SENTENCES)
// Tổng hợp trực quan nhóm "Từ & Cụm từ" + 4 mẫu câu đơn + Luyện dịch Speaking & VSTEP Task 1
// ==========================================

var cauDonExpandContractions = function cauDonExpandContractions(text) {
  return String(text || "").replace(/[‘’`]/g, "'").replace(/\b(i|you|we|they|he|she)'d\s+like\b/gi, "$1 would like").replace(/\b([a-z]+)'s\s+(been|worked|lived|finished|gone|done|made|had|just|already|never|visited|traveled|travelled)\b/gi, "$1 has $2").replace(/\b([a-z]+)'s\s+(very|really|quite|extremely|famous|well|so|too)\b/gi, "$1 is $2").replace(/\bi'm\b/gi, "i am").replace(/\bi'll\b/gi, "i will").replace(/\bi've\b/gi, "i have").replace(/\byou're\b/gi, "you are").replace(/\byou'll\b/gi, "you will").replace(/\byou've\b/gi, "you have").replace(/\bwe're\b/gi, "we are").replace(/\bwe'll\b/gi, "we will").replace(/\bwe've\b/gi, "we have").replace(/\bthey're\b/gi, "they are").replace(/\bthey'll\b/gi, "they will").replace(/\bthey've\b/gi, "they have").replace(/\bhe's\b/gi, "he is").replace(/\bshe's\b/gi, "she is").replace(/\bit's\b/gi, "it is").replace(/\bthere's\b/gi, "there is").replace(/\bthat's\b/gi, "that is").replace(/\bdon't\b/gi, "do not").replace(/\bdoesn't\b/gi, "does not").replace(/\bdidn't\b/gi, "did not").replace(/\bisn't\b/gi, "is not").replace(/\baren't\b/gi, "are not").replace(/\bwasn't\b/gi, "was not").replace(/\bweren't\b/gi, "were not").replace(/\bwon't\b/gi, "will not").replace(/\bcan't\b/gi, "cannot").replace(/\bcouldn't\b/gi, "could not").replace(/\bshouldn't\b/gi, "should not").replace(/\bwouldn't\b/gi, "would not").replace(/\bhaven't\b/gi, "have not").replace(/\bhasn't\b/gi, "has not");
};
var cauDonNormalizeSpelling = function cauDonNormalizeSpelling(text) {
  return cauDonExpandContractions(text).toLowerCase().replace(/\be-mail(s)?\b/g, "email$1").replace(/\bco-worker(s)?\b/g, "coworker$1").replace(/\bwi-fi\b/g, "wifi").replace(/\bhome\s+town\b/g, "hometown").replace(/\bcentre\b/g, "center").replace(/\bcosy\b/g, "cozy").replace(/\bapologise(d|s)?\b/g, "apologize$1").replace(/\bapologising\b/g, "apologizing").replace(/\borganise(d|s)?\b/g, "organize$1").replace(/\bfavourite(s)?\b/g, "favorite$1").replace(/\bcolour(s)?\b/g, "color$1").replace(/\btravelling\b/g, "traveling").replace(/\btravelled\b/g, "traveled").replace(/\bcancelled\b/g, "canceled").replace(/\bprogramme(s)?\b/g, "program$1").replace(/\benrol\b/g, "enroll").replace(/\benrolling\b/g, "enrolling").replace(/\bdanang\b/g, "da nang").replace(/\bdalat\b/g, "da lat").replace(/\bphuquoc\b/g, "phu quoc").replace(/\b1\b/g, "one").replace(/\b2\b/g, "two").replace(/\b3\b/g, "three").replace(/\b4\b/g, "four").replace(/\b5\b/g, "five").replace(/&/g, "and").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
};
var cauDonIsMatch = function cauDonIsMatch(userAnswer, item) {
  var allAccepted = [item.en].concat(_toConsumableArray(item.accepted || []));
  var normUser = cauDonNormalizeSpelling(userAnswer);
  if (!normUser) return false;
  return allAccepted.some(function (ans) {
    return cauDonNormalizeSpelling(ans) === normUser;
  });
};

// --- 1. DỮ LIỆU TỔNG HỢP NHÓM "TỪ & CỤM TỪ" THEO VỊ TRÍ TRONG CÂU ---
var CAU_DON_SLOTS = [{
  slotId: "subject_object",
  slotTitle: "1. Nhóm Chủ thể (Làm S / O)",
  slotDesc: "Đứng đầu câu làm Chủ ngữ hoặc sau V/Giới từ làm Tân ngữ",
  accent: "blue",
  items: ["noun", "noun_phrase", "pronoun"]
}, {
  slotId: "main_verb",
  slotTitle: "2. Nhóm Hành động (Làm V)",
  slotDesc: "Trái tim của câu — mỗi câu đơn chỉ có 1 V chia thì",
  accent: "rose",
  items: ["verb"]
}, {
  slotId: "modifiers",
  slotTitle: "3. Nhóm Miêu tả & Bổ nghĩa",
  slotDesc: "Làm rõ đặc điểm của danh từ hoặc cách thức của hành động",
  accent: "amber",
  items: ["adjective", "adverb"]
}, {
  slotId: "expansion",
  slotTitle: "4. Nhóm Ngữ cảnh & Liên kết",
  slotDesc: "Gắn thời gian, nơi chốn, lý do và nối mạch ý",
  accent: "emerald",
  items: ["preposition", "connector"]
}];
var CAU_DON_WORD_TYPES = {
  noun: {
    id: "noun",
    num: "1",
    shortName: "Danh từ",
    fullName: "Danh từ (Nouns)",
    roleBadge: "Chủ ngữ (S) · Tân ngữ (O)",
    accent: "blue",
    formulaParts: ["a / an / the", "+", "Danh từ đếm được", "|", "Danh từ không đếm được (ø)"],
    rules: ["Đếm được số ít bắt buộc có từ đi kèm (a beach, my hometown); số nhiều thêm -s/-es (beaches).", "Không đếm được (information, advice, weather, food, traffic, equipment...) KHÔNG dùng a/an và KHÔNG thêm -s.", "Muốn lấy hành động làm Chủ ngữ đầu câu → chuyển thành V-ing (Travelling is fun)."],
    wrong: "I need some informations about the weathers.",
    right: "I need some <strong>information</strong> about the <strong>weather</strong>.",
    tip: "Information và weather đều là danh từ không đếm được."
  },
  noun_phrase: {
    id: "noun_phrase",
    num: "2",
    shortName: "Cụm Danh Từ",
    fullName: "Cụm Danh Từ (Noun Phrases)",
    roleBadge: "Mở rộng chi tiết cho S / O",
    accent: "blue",
    formulaParts: ["Từ hạn định (a / my / many...)", "+", "Tính từ", "+", "Danh từ chính"],
    rules: ["Danh từ chính luôn đứng CUỐI cụm; các từ miêu tả đặt phía trước (ngược trật tự tiếng Việt).", "Chọn đúng lượng từ: many / a few + N số nhiều; much / a little + N không đếm được; a lot of + cả hai.", "Có thể ghép 2 danh từ (street food, city center) hoặc dùng N1 + of + N2 (the quality of service)."],
    wrong: "There is a restaurant local cozy near my house.",
    right: "There is <strong>a cozy local restaurant</strong> near my house.",
    tip: "Mạo từ (a) + Tính từ (cozy local) + Danh từ chính (restaurant) đứng cuối."
  },
  pronoun: {
    id: "pronoun",
    num: "3",
    shortName: "Đại từ",
    fullName: "Đại từ (Pronouns)",
    roleBadge: "Thay thế danh từ, tránh lặp",
    accent: "blue",
    formulaParts: ["Chủ ngữ (I, we, they...)", "+", "V", "+", "Tân ngữ (me, us, them...)"],
    rules: ["Đứng TRƯỚC động từ dùng đại từ Chủ ngữ: I, you, we, they, he, she, it.", "Đứng SAU động từ hoặc sau giới từ dùng đại từ Tân ngữ: me, you, us, them, him, her, it.", "It thay thế vật/việc số ít; They / Them thay thế cho cả người lẫn vật số nhiều."],
    wrong: "Please send the detailed schedule to I.",
    right: "Please send the detailed schedule to <strong>me</strong>.",
    tip: "Đứng sau giới từ 'to' bắt buộc dùng đại từ tân ngữ 'me'."
  },
  verb: {
    id: "verb",
    num: "4",
    shortName: "Động từ",
    fullName: "Động từ (Verbs)",
    roleBadge: "Trái tim của câu (01 V chính)",
    accent: "rose",
    formulaParts: ["V thường (chia thì)", "|", "tobe (am/is/are...)", "|", "Modal + Vo"],
    rules: ["Một câu đơn CHỈ CÓ 01 động từ chính được chia thì (Hành động → V thường; Trạng thái/Tính chất → tobe).", "Tuyệt đối không ghép tobe + Vo (I am agree ✗), trừ tiếp diễn (tobe + V-ing) và bị động (tobe + V3/ed).", "Sau Modal Verbs (can, should, will, must, could) động từ luôn giữ nguyên mẫu Vo."],
    wrong: "My hometown is have many beautiful beaches.",
    right: "My hometown <strong>has</strong> many beautiful beaches.",
    tip: "Đã có động từ thường 'has' thì không dùng thêm 'is'."
  },
  adjective: {
    id: "adjective",
    num: "5",
    shortName: "Tính từ",
    fullName: "Tính từ (Adjectives)",
    roleBadge: "Miêu tả đặc điểm, cảm xúc",
    accent: "amber",
    formulaParts: ["S + tobe + Tính từ", "|", "(a/an) + Tính từ + Danh từ"],
    rules: ["Vị trí 1: Đứng SAU tobe (hoặc feel, look, become) để miêu tả chủ ngữ.", "Vị trí 2: Đứng TRƯỚC danh từ để bổ nghĩa cho danh từ đó.", "Không dùng mạo từ a/an trước tính từ đứng một mình nếu phía sau không có danh từ."],
    wrong: "People in my hometown are a friendly.",
    right: "People in my hometown are <strong>friendly</strong>.",
    tip: "Sau 'are' chỉ dùng tính từ 'friendly' (không có 'a' vì không có danh từ số ít theo sau)."
  },
  adverb: {
    id: "adverb",
    num: "6",
    shortName: "Trạng từ",
    fullName: "Trạng từ (Adverbs)",
    roleBadge: "Tần suất · Mức độ · Cách thức · Mục đích",
    accent: "amber",
    formulaParts: ["usually + V thường", "|", "very + Adj/Adv", "|", "V + O + Adv(-ly)", "|", "to + Vo"],
    rules: ["Tần suất (usually, often, always): đứng TRƯỚC động từ thường, nhưng đứng SAU tobe.", "Mức độ (very, really, extremely): đứng ngay trước Tính từ hoặc Trạng từ; Cách thức (-ly, well): đặt sau Tân ngữ.", "Chỉ mục đích 'để làm gì' trong câu đơn: dùng cụm to + Vo (to enjoy the fresh air, to ask for information)."],
    wrong: "The air conditioner did not work proper.",
    right: "The air conditioner did not work <strong>properly</strong>.",
    tip: "Bổ nghĩa cho động từ thường 'work' phải dùng trạng từ đuôi -ly (properly / well)."
  },
  preposition: {
    id: "preposition",
    num: "7",
    shortName: "Giới từ",
    fullName: "Giới từ (Prepositions)",
    roleBadge: "Thời gian · Nơi chốn · Lý do",
    accent: "emerald",
    formulaParts: ["Giới từ (in, on, at, for, about, because of...)", "+", "Cụm DT / V-ing"],
    rules: ["Sau mọi giới từ bắt buộc là Danh từ / Cụm danh từ / Đại từ tân ngữ hoặc động từ dạng V-ing.", "Cấu trúc cốt lõi khi viết Email: thank you for..., sorry for + V-ing, look forward to + V-ing.", "Nêu lý do gọn trong câu đơn: dùng because of / due to + Cụm danh từ (thay vì because + S + V)."],
    wrong: "I look forward to hear from you soon.",
    right: "I look forward <strong>to hearing</strong> from you soon.",
    tip: "Chữ 'to' trong 'look forward to' là giới từ nên động từ theo sau phải thêm -ing."
  },
  connector: {
    id: "connector",
    num: "8",
    shortName: "Từ nối",
    fullName: "Từ nối & Từ liên kết (Trong câu đơn)",
    roleBadge: "Nối cụm từ · Chuyển ý đầu câu",
    accent: "emerald",
    formulaParts: ["Adj1 + and + Adj2", "|", "However, / Moreover, + S + V"],
    rules: ["Dùng and / or để nối 2 từ hoặc cụm từ ngang hàng (cool and pleasant, beaches and seafood) trong 1 câu đơn.", "Đặt từ liên kết đầu câu có dấu phẩy (However, / Moreover, / Unfortunately,) để nối ý với câu trước mà câu hiện tại vẫn là câu đơn.", "Tránh nhầm: Nếu nối thêm 1 mệnh đề S + V bằng because, when, if, that... thì câu sẽ thành Câu phức."],
    wrong: "However the receptionists were very polite.",
    right: "<strong>However,</strong> the receptionists were very polite.",
    tip: "Từ liên kết chuyển ý đứng đầu câu đơn luôn có dấu phẩy ngay phía sau."
  }
};
var CAU_DON_ALL_TYPES_LIST = Object.values(CAU_DON_WORD_TYPES);

// --- 2. DỮ LIỆU 4 MẪU CÂU ĐƠN (TÁCH RIÊNG CÂU BỊ ĐỘNG) ---
var CAU_DON_PATTERNS = [{
  num: "Mẫu 1",
  title: "Câu chủ động (Hành động)",
  badgeClass: "bg-blue-500/20 text-blue-300 border-blue-400/30",
  formula: ["S", "+", "V (chia thì / Modal + Vo)", "+", "(O)", "+", "(Mở rộng)"],
  desc: "Chủ ngữ trực tiếp thực hiện hành động, kể thói quen, trải nghiệm, đưa lời khuyên hoặc nêu mục đích (to + Vo).",
  example: "I usually eat out with my friends on weekends."
}, {
  num: "Mẫu 2",
  title: "Câu miêu tả & Trạng thái (To be)",
  badgeClass: "bg-amber-500/20 text-amber-300 border-amber-400/30",
  formula: ["S", "+", "am / is / are / was / were", "+", "Adj / Cụm DT"],
  desc: "Miêu tả đặc điểm quê hương, thời tiết, món ăn, giá cả, dịch vụ hoặc cảm xúc của người nói.",
  example: "My hometown is a quiet city by the sea in central Vietnam."
}, {
  num: "Mẫu 3",
  title: "Câu giới thiệu \"Có...\" (There + be)",
  badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
  formula: ["There", "+", "is / are", "+", "Cụm danh từ", "+", "(Nơi chốn)"],
  desc: "Giới thiệu sự tồn tại của địa điểm, hàng quán, tiện ích xung quanh (tránh lỗi dịch từng chữ 'Have many...').",
  example: "There is a very cozy local restaurant near my house."
}, {
  num: "Mẫu 4",
  title: "Câu bị động (Passive Voice)",
  badgeClass: "bg-purple-500/20 text-purple-300 border-purple-400/30",
  formula: ["S (chịu tác động)", "+", "tobe / Modal + be", "+", "V3/ed", "+", "(...)"],
  desc: "Dùng khi chủ ngữ (chuyến bay, thiết bị, căn phòng, quy định...) nhận tác động thay vì tự thực hiện hành động.",
  example: "The old machines in the gym should be checked more often."
}];

// --- 3. DỮ LIỆU 26 CÂU ĐƠN THỰC TẾ (SPEAKING & VSTEP WRITING TASK 1) ---
var CAU_DON_PRACTICE_ITEMS = [
// NHÓM A: GIAO TIẾP SPEAKING THỰC TẾ — MY HOMETOWN, EATING OUT, TRAVELLING (10 câu)
{
  id: "cd-01",
  category: "speaking",
  categoryLabel: "Speaking • My Hometown",
  focus: "To be + Cụm danh từ",
  vn: "Quê mình là một thành phố ven biển rất yên bình ở miền Trung Việt Nam.",
  en: "My hometown is a very peaceful coastal city in central Vietnam.",
  accepted: ["My hometown is a peaceful coastal city in central Vietnam.", "My hometown is a very quiet coastal city in central Vietnam.", "My hometown is a very peaceful coastal town in central Vietnam.", "My hometown is a really peaceful coastal city in central Vietnam."],
  frame: "My hometown + is + a + very + Adj + Cụm DT + in + Nơi chốn",
  hints: ["my hometown: quê mình", "a very peaceful coastal city: một thành phố ven biển rất yên bình", "in central Vietnam: ở miền Trung Việt Nam"],
  breakdown: "[S: My hometown] + [V: is] + [Bổ ngữ: a very peaceful coastal city] + [Nơi chốn: in central Vietnam]",
  note: "Trong cụm danh từ, mạo từ 'a' đứng đầu, tiếp theo là trạng từ 'very' + tính từ 'peaceful coastal' + danh từ chính 'city' ở cuối."
}, {
  id: "cd-02",
  category: "speaking",
  categoryLabel: "Speaking • My Hometown",
  focus: "be famous for + Cụm DT",
  vn: "Quê hương mình nổi tiếng với nhiều bãi biển đẹp và hải sản tươi sống.",
  en: "My hometown is famous for many beautiful beaches and fresh seafood.",
  accepted: ["My hometown is famous for a lot of beautiful beaches and fresh seafood.", "My hometown is famous for lots of beautiful beaches and fresh seafood.", "My hometown is famous for its beautiful beaches and fresh seafood.", "My hometown is famous for beautiful beaches and fresh seafood.", "My hometown is well-known for many beautiful beaches and fresh seafood.", "My hometown is well known for many beautiful beaches and fresh seafood."],
  frame: "My hometown + is famous for + Cụm DT 1 + and + Cụm DT 2",
  hints: ["be famous for...: nổi tiếng với...", "many beautiful beaches: nhiều bãi biển đẹp", "fresh seafood (không đếm được): hải sản tươi sống"],
  breakdown: "[S: My hometown] + [V + Adj: is famous] + [Giới từ + Cụm DT: for many beautiful beaches and fresh seafood]",
  note: "'Beaches' là danh từ đếm được số nhiều (có -es), còn 'seafood' là danh từ không đếm được nên giữ nguyên không thêm -s."
}, {
  id: "cd-03",
  category: "speaking",
  categoryLabel: "Speaking • My Hometown",
  focus: "To be + cặp Tính từ",
  vn: "Người dân ở quê mình rất thân thiện và mến khách.",
  en: "People in my hometown are very friendly and welcoming.",
  accepted: ["The people in my hometown are extremely friendly and hospitable.", "People in my hometown are very friendly and hospitable.", "The people in my hometown are very friendly and hospitable.", "People in my hometown are really friendly and hospitable.", "Local people in my hometown are extremely friendly and hospitable.", "The local people in my hometown are extremely friendly and hospitable.", "People in my hometown are extremely friendly and welcoming.", "The people in my hometown are very friendly and welcoming.", "People in my hometown are really friendly and welcoming.", "People in my hometown are extremely friendly and hospitable."],
  frame: "People in my hometown + are + extremely/very + Adj1 and Adj2",
  hints: ["people in my hometown: người dân ở quê mình", "very / really: rất", "friendly and welcoming: thân thiện và mến khách"],
  breakdown: "[S: People in my hometown] + [V: are] + [Bổ ngữ: extremely friendly and hospitable]",
  note: "'People' là danh từ số nhiều nên đi với động từ tobe là 'are' (không dùng 'is')."
}, {
  id: "cd-04",
  category: "speaking",
  categoryLabel: "Speaking • Eating Out",
  focus: "Hiện tại đơn + Trạng từ tần suất",
  vn: "Mình thường đi ăn ngoài với bạn bè vào dịp cuối tuần.",
  en: "I usually eat out with my friends on weekends.",
  accepted: ["I often eat out with my friends on weekends.", "I usually eat out with friends on weekends.", "I often eat out with friends on weekends.", "I usually eat out with my friends at the weekend.", "I often eat out with my friends at the weekend.", "I usually eat out with my friends at weekends.", "I often eat out with my friends at weekends.", "I usually eat out with my friends on the weekend.", "I often eat out with my friends on the weekend.", "I usually eat out with my friends every weekend.", "I usually go out to eat with my friends on weekends.", "On weekends, I usually eat out with my friends."],
  frame: "I + usually/often + eat out + with + Cụm DT + Thời gian",
  hints: ["usually / often: thường", "eat out (v): đi ăn ngoài", "with my friends: với bạn bè", "on weekends / at the weekend: vào dịp cuối tuần"],
  breakdown: "[S: I] + [Adv: usually] + [V: eat out] + [Giới từ: with my friends] + [Thời gian: on weekends]",
  note: "Cụm động từ 'eat out' cực kỳ tự nhiên trong chủ đề Eating Out của Speaking Part 1; trạng từ 'usually' đặt ngay trước động từ thường."
}, {
  id: "cd-05",
  category: "speaking",
  categoryLabel: "Speaking • Eating Out",
  focus: "Cấu trúc There is + Cụm DT",
  vn: "Có một quán ăn địa phương rất ấm cúng ở gần nhà mình.",
  en: "There is a very cozy local restaurant near my house.",
  accepted: ["There is a cozy local restaurant near my house.", "There is a very cozy local restaurant near my home.", "There is a very cozy local restaurant close to my house.", "There is a really cozy local restaurant near my house.", "Near my house, there is a very cozy local restaurant."],
  frame: "There is + a + very + Adj + Cụm DT + near my house",
  hints: ["There is...: Có... (dùng với 1 sự vật số ít)", "a very cozy local restaurant: một quán ăn địa phương rất ấm cúng", "near my house: ở gần nhà mình"],
  breakdown: "[Cấu trúc: There is] + [Cụm DT: a very cozy local restaurant] + [Nơi chốn: near my house]",
  note: "Khi giới thiệu 'Có một quán ăn...' trong bài nói, luôn mở đầu bằng 'There is a...' thay vì dịch từng chữ 'Have a...'."
}, {
  id: "cd-06",
  category: "speaking",
  categoryLabel: "Speaking • Eating Out",
  focus: "DT không đếm được + Tính từ",
  vn: "Đồ ăn đường phố ở thành phố mình rất đa dạng và rẻ.",
  en: "Street food in my city is very varied and cheap.",
  accepted: ["The street food in my city is very diverse and affordable.", "Street food in my city is really diverse and affordable.", "The street food in my city is really diverse and affordable.", "Street food in my city is very varied and affordable.", "The street food in my city is very varied and affordable.", "Street food in my city is very diverse and budget-friendly.", "The street food in my city is very diverse and budget-friendly.", "Street food in my city is very diverse and cheap.", "The street food in my city is very varied and cheap.", "Street food in my city is really varied and cheap.", "Street food in my city is very diverse and affordable.", "The street food in my city is very diverse and cheap.", "Street food in my city is very diverse and reasonably priced.", "The street food in my city is very diverse and reasonably priced."],
  frame: "Street food in my city + is + very + Adj1 and Adj2",
  hints: ["street food in my city: đồ ăn đường phố ở thành phố của mình", "varied / diverse (adj): đa dạng", "cheap / affordable (adj): rẻ / giá phải chăng"],
  breakdown: "[S: Street food in my city] + [V: is] + [Bổ ngữ: very varied and cheap]",
  note: "Chủ ngữ chính là 'Street food' (danh từ không đếm được) nên động từ tobe chia số ít là 'is'."
}, {
  id: "cd-07",
  category: "speaking",
  categoryLabel: "Speaking • Travelling",
  focus: "Hiện tại hoàn thành (Trải nghiệm)",
  vn: "Mình đã đến thăm Đà Lạt ba lần cùng với gia đình.",
  en: "I have visited Da Lat three times with my family.",
  accepted: ["I have been to Da Lat three times with my family.", "I have visited Da Lat with my family three times.", "I have been to Da Lat with my family three times.", "I have traveled to Da Lat three times with my family.", "I have traveled to Da Lat with my family three times."],
  frame: "I + have visited / have been to + Địa danh + số lần + with my family",
  hints: ["have visited / have been to: đã đến thăm (trải nghiệm)", "three times: ba lần", "with my family: cùng với gia đình"],
  breakdown: "[S: I] + [V: have visited] + [O: Da Lat] + [Số lần: three times] + [Giới từ: with my family]",
  note: "Kể về trải nghiệm du lịch tính đến hiện tại ('đã đi ba lần') là tình huống ăn điểm nhất để dùng thì Hiện tại hoàn thành trong Speaking."
}, {
  id: "cd-08",
  category: "speaking",
  categoryLabel: "Speaking • Travelling",
  focus: "Quá khứ đơn + Mục đích to Vo",
  vn: "Mùa hè năm ngoái mình đã đi Phú Quốc để tận hưởng không khí biển trong lành.",
  en: "Last summer, I went to Phu Quoc to enjoy the fresh sea air.",
  accepted: ["I went to Phu Quoc last summer to enjoy the fresh sea air.", "I went to Phu Quoc to enjoy the fresh sea air last summer.", "Last summer, I went to Phu Quoc to enjoy fresh sea air.", "I went to Phu Quoc last summer to enjoy fresh sea air.", "Last summer, I traveled to Phu Quoc to enjoy the fresh sea air.", "I traveled to Phu Quoc last summer to enjoy the fresh sea air.", "Last summer, I visited Phu Quoc to enjoy the fresh sea air.", "I visited Phu Quoc last summer to enjoy the fresh sea air."],
  frame: "Last summer, + I + went to + Địa danh + to Vo + Cụm DT",
  hints: ["last summer: mùa hè năm ngoái", "went to / traveled to Phu Quoc: đã đi Phú Quốc", "to enjoy the fresh sea air: để tận hưởng không khí biển trong lành"],
  breakdown: "[Thời gian: Last summer,] + [S: I] + [V: went] + [Nơi chốn: to Phu Quoc] + [Mục đích: to enjoy the fresh sea air]",
  note: "Cấu trúc 'to + Vo' (to enjoy...) giúp giải thích mục đích chuyến đi rất tự nhiên mà vẫn giữ câu gọn trong 1 mệnh đề đơn."
}, {
  id: "cd-09",
  category: "speaking",
  categoryLabel: "Speaking • Travelling",
  focus: "Câu bị động + because of + Cụm DT",
  vn: "Chuyến bay của chúng tôi đã bị hoãn hai tiếng vì thời tiết xấu.",
  en: "Our flight was delayed for two hours because of bad weather.",
  accepted: ["Our flight was delayed for two hours because of the bad weather.", "Our flight was delayed by two hours because of bad weather.", "Our flight was delayed by two hours because of the bad weather.", "Our flight was delayed two hours because of bad weather.", "Our flight was delayed two hours because of the bad weather.", "Our flight was delayed for two hours due to bad weather.", "Our flight was delayed for two hours due to the bad weather.", "Because of bad weather, our flight was delayed for two hours.", "Because of the bad weather, our flight was delayed for two hours."],
  frame: "Our flight + was delayed + for two hours + because of + Cụm DT",
  hints: ["our flight: chuyến bay của chúng tôi", "was delayed (for) two hours: đã bị hoãn hai tiếng", "because of bad weather: vì thời tiết xấu"],
  breakdown: "[S: Our flight] + [V bị động: was delayed] + [Thời lượng: for two hours] + [Nguyên nhân: because of bad weather]",
  note: "Kết hợp Câu bị động quá khứ (was delayed) với cụm giới từ 'because of + Cụm danh từ' (bad weather không dùng mạo từ a)."
}, {
  id: "cd-10",
  category: "speaking",
  categoryLabel: "Speaking • Travelling",
  focus: "Dự định tương lai plan to + Vo",
  vn: "Mình dự định đi du lịch Đà Nẵng cùng nhóm bạn thân vào tháng tới.",
  en: "I plan to travel to Da Nang with my close friends next month.",
  accepted: ["I am planning to travel to Da Nang with my close friends next month.", "I am going to travel to Da Nang with my close friends next month.", "I plan to visit Da Nang with my close friends next month.", "I am planning to visit Da Nang with my close friends next month.", "I am going to visit Da Nang with my close friends next month.", "Next month, I plan to travel to Da Nang with my close friends.", "Next month, I am planning to travel to Da Nang with my close friends.", "Next month, I am going to travel to Da Nang with my close friends.", "I intend to travel to Da Nang with my close friends next month.", "I plan to travel to Da Nang with my best friends next month."],
  frame: "I + plan to / am planning to + travel to + Địa danh + with + Cụm DT + Thời gian",
  hints: ["plan to / be planning to: dự định", "travel to Da Nang: đi du lịch Đà Nẵng", "with my close friends: cùng nhóm bạn thân", "next month: vào tháng tới"],
  breakdown: "[S: I] + [V: plan] + [To Vo: to travel to Da Nang] + [Giới từ: with my close friends] + [Thời gian: next month]",
  note: "Chú ý 'travel' đi kèm giới từ 'to' khi nói đến điểm đến (travel to Da Nang), còn nếu dùng 'visit' thì không có 'to' (visit Da Nang)."
},
// NHÓM B: EMAIL THÂN MẬT — VSTEP WRITING TASK 1 (8 câu)
{
  id: "cd-11",
  category: "informal_email",
  categoryLabel: "Email thân mật • VSTEP",
  focus: "Mở đầu thư + Giới từ for",
  vn: "Cảm ơn bạn rất nhiều vì email dễ thương tuần trước.",
  en: "Thank you very much for your nice email last week.",
  accepted: ["Thank you very much for your lovely letter last week.", "Thank you very much for your lovely email last week.", "Thank you so much for your lovely letter last week.", "Thank you so much for your lovely email last week.", "Thank you very much for your nice letter last week.", "Thank you very much for your nice email last week.", "Thank you very much for your sweet letter last week.", "Many thanks for your lovely letter last week.", "Many thanks for your lovely email last week."],
  frame: "Thank you very much + for + Cụm danh từ + Thời gian",
  hints: ["Thank you very much for...: Cảm ơn bạn rất nhiều vì...", "your lovely letter / email: bức thư dễ thương của bạn", "last week: tuần trước"],
  breakdown: "[Cụm cảm ơn: Thank you very much] + [Giới từ + Cụm DT: for your nice email] + [Thời gian: last week]",
  note: "Câu mở đầu kinh điển cho VSTEP Writing Task 1 (thư thân mật): sau 'Thank you for' luôn là một Cụm danh từ hoặc V-ing."
}, {
  id: "cd-12",
  category: "informal_email",
  categoryLabel: "Email thân mật • VSTEP",
  focus: "To be + sorry for + V-ing",
  vn: "Mình thực sự xin lỗi vì đã trả lời thư của bạn muộn như vậy.",
  en: "I am really sorry for replying to your letter so late.",
  accepted: ["I am really sorry for replying to your email so late.", "I am very sorry for replying to your letter so late.", "I am very sorry for replying to your email so late.", "I am truly sorry for replying to your letter so late.", "I am truly sorry for replying to your email so late.", "I am really sorry for answering your letter so late.", "I am really sorry for answering your email so late.", "I really apologize for replying to your letter so late.", "I really apologize for replying to your email so late."],
  frame: "I + am + really sorry + for + V-ing + ...",
  hints: ["be really sorry for + V-ing: thực sự xin lỗi vì đã làm gì", "reply to your letter / email: trả lời thư của bạn", "so late: muộn như vậy"],
  breakdown: "[S: I] + [V: am] + [Adj: really sorry] + [Giới từ + V-ing: for replying to your letter so late]",
  note: "Sau giới từ 'for' động từ phải thêm '-ing' (replying), và 'reply' luôn đi kèm giới từ 'to' (reply to your letter)."
}, {
  id: "cd-13",
  category: "informal_email",
  categoryLabel: "Email thân mật • VSTEP",
  focus: "To be + cặp Tính từ (and)",
  vn: "Thời tiết ở Đà Nẵng vào mùa thu thường rất mát mẻ và dễ chịu.",
  en: "The weather in Da Nang in autumn is usually very cool and pleasant.",
  accepted: ["The weather in Da Nang is usually very cool and pleasant in autumn.", "In autumn, the weather in Da Nang is usually very cool and pleasant.", "The weather in Da Nang in the autumn is usually very cool and pleasant.", "The weather in Da Nang in fall is usually very cool and pleasant.", "The weather in Da Nang is usually very cool and pleasant in the fall.", "The weather in Da Nang in autumn is usually very cool and comfortable.", "The weather in Da Nang is usually very cool and comfortable in autumn."],
  frame: "The weather in Da Nang in autumn + is + usually + very + Adj1 and Adj2",
  hints: ["the weather in Da Nang: thời tiết ở Đà Nẵng", "in autumn / in fall: vào mùa thu", "cool and pleasant: mát mẻ và dễ chịu"],
  breakdown: "[S: The weather in Da Nang in autumn] + [V: is] + [Adv: usually] + [Bổ ngữ: very cool and pleasant]",
  note: "Trạng từ 'usually' đứng SAU tobe 'is'; liên từ 'and' nối hai tính từ cùng loại (cool and pleasant) trong cùng một câu đơn."
}, {
  id: "cd-14",
  category: "informal_email",
  categoryLabel: "Email thân mật • VSTEP",
  focus: "Lời khuyên should + Cụm DT",
  vn: "Bạn nên mang theo quần áo mỏng nhẹ và một đôi giày đi bộ thoải mái.",
  en: "You should bring light clothes and a pair of comfortable walking shoes.",
  accepted: ["You should pack light clothes and a pair of comfortable walking shoes.", "You should bring some light clothes and a pair of comfortable walking shoes.", "You should pack some light clothes and a pair of comfortable walking shoes.", "You should bring light clothes and comfortable walking shoes.", "You should pack light clothes and comfortable walking shoes."],
  frame: "You + should + Vo + Cụm DT 1 + and + Cụm DT 2",
  hints: ["should bring / should pack: nên mang theo", "light clothes: quần áo mỏng nhẹ", "a pair of comfortable walking shoes: một đôi giày đi bộ thoải mái"],
  breakdown: "[S: You] + [V: should bring] + [O: light clothes and a pair of comfortable walking shoes]",
  note: "Khi viết thư khuyên bạn bè trong VSTEP Task 1, dùng trực tiếp 'You should + Vo' vừa tự nhiên vừa đúng chuẩn câu đơn."
}, {
  id: "cd-15",
  category: "informal_email",
  categoryLabel: "Email thân mật • VSTEP",
  focus: "Cấu trúc There are + Cụm DT",
  vn: "Có rất nhiều địa điểm du lịch nổi tiếng gần khu vực trung tâm thành phố.",
  en: "There are many famous tourist attractions near the city center.",
  accepted: ["There are a lot of famous tourist attractions near the city center.", "There are lots of famous tourist attractions near the city center.", "There are many famous tourist spots near the city center.", "There are a lot of famous tourist spots near the city center.", "There are many famous tourist attractions near the downtown area."],
  frame: "There are + many / a lot of + Adj + N(số nhiều) + near + Cụm DT",
  hints: ["There are...: Có... (dùng cho danh từ số nhiều)", "famous tourist attractions: các địa điểm du lịch nổi tiếng", "near the city center: gần khu vực trung tâm thành phố"],
  breakdown: "[Cấu trúc: There are] + [Cụm DT: many famous tourist attractions] + [Nơi chốn: near the city center]",
  note: "Danh từ 'attractions' ở dạng số nhiều nên bắt buộc đi với 'There are'."
}, {
  id: "cd-16",
  category: "informal_email",
  categoryLabel: "Email thân mật • VSTEP",
  focus: "Modal can + Cụm danh từ dài",
  vn: "Chúng ta có thể thưởng thức nhiều món ăn truyền thống ngon miệng ở chợ đêm.",
  en: "We can enjoy many delicious traditional dishes at the night market.",
  accepted: ["We can enjoy many delicious traditional dishes in the night market.", "We can enjoy a lot of delicious traditional dishes at the night market.", "We can try many delicious traditional dishes at the night market.", "We can enjoy many tasty traditional dishes at the night market.", "We can enjoy a lot of tasty traditional dishes at the night market.", "We can enjoy many delicious traditional foods at the night market."],
  frame: "We + can + Vo + many + Adj + Adj + N(số nhiều) + at + Nơi chốn",
  hints: ["enjoy / try (v): thưởng thức / thử", "delicious traditional dishes: các món ăn truyền thống ngon miệng", "at the night market: ở chợ đêm"],
  breakdown: "[S: We] + [V: can enjoy] + [O: many delicious traditional dishes] + [Nơi chốn: at the night market]",
  note: "Tính từ chỉ đánh giá cảm nhận (delicious) đứng trước tính từ phân loại (traditional), và danh từ chính 'dishes' đặt ở cuối cụm."
}, {
  id: "cd-17",
  category: "informal_email",
  categoryLabel: "Email thân mật • VSTEP",
  focus: "Lời mời lịch sự would like to",
  vn: "Mình muốn mời bạn đến dự bữa tiệc sinh nhật của mình vào tối Chủ nhật tuần này.",
  en: "I would like to invite you to my birthday party this Sunday evening.",
  accepted: ["I want to invite you to my birthday party this Sunday evening.", "I would like to invite you to my birthday party on Sunday evening.", "I would like to invite you to my birthday party this Sunday night.", "I want to invite you to my birthday party this Sunday night."],
  frame: "I + would like to invite + you + to + Cụm DT + Thời gian",
  hints: ["would like to invite you to...: muốn mời bạn đến...", "my birthday party: bữa tiệc sinh nhật của mình", "this Sunday evening: tối Chủ nhật tuần này"],
  breakdown: "[S: I] + [V: would like to invite] + [O: you] + [Giới từ: to my birthday party] + [Thời gian: this Sunday evening]",
  note: "Khi đi kèm 'this / next / last / every' (như 'this Sunday evening'), không cần thêm giới từ 'on' ở phía trước."
}, {
  id: "cd-18",
  category: "informal_email",
  categoryLabel: "Kết thư • VSTEP Task 1",
  focus: "look forward to + V-ing",
  vn: "Mình rất mong sớm nhận được hồi âm từ bạn.",
  en: "I really look forward to hearing from you soon.",
  accepted: ["I am really looking forward to hearing from you soon.", "I look forward to hearing from you soon.", "I am looking forward to hearing from you soon."],
  frame: "I + (really) + look forward to + V-ing + ...",
  hints: ["look forward to + V-ing: mong chờ làm gì", "hearing from you: nhận được hồi âm từ bạn", "soon (adv): sớm"],
  breakdown: "[S: I] + [V: really look forward] + [Giới từ + V-ing: to hearing from you] + [Adv: soon]",
  note: "Câu kết thư ăn điểm mọi đề VSTEP Task 1! Nhớ kỹ 'to' trong 'look forward to' là GIỚI TỪ nên theo sau bắt buộc là 'hearing'."
},
// NHÓM C: EMAIL TRANG TRỌNG — VSTEP WRITING TASK 1 (8 câu)
{
  id: "cd-19",
  category: "formal_email",
  categoryLabel: "Email trang trọng • VSTEP",
  focus: "Mục đích viết thư + information",
  vn: "Tôi viết email này để hỏi một số thông tin về khóa học giao tiếp tiếng Anh.",
  en: "I am writing this email to ask for some information about the English communication course.",
  accepted: ["I am writing to ask for some information about the English communication course.", "I am writing this email to ask for information about the English communication course.", "I am writing this email to get some information about the English communication course.", "I am writing this email to inquire about the English communication course.", "I am writing to inquire about the English communication course."],
  frame: "I am writing this email + to ask for + some information + about + Cụm DT",
  hints: ["I am writing this email to...: Tôi viết email này để...", "ask for some information: hỏi một số thông tin", "the English communication course: khóa học giao tiếp tiếng Anh"],
  breakdown: "[S: I] + [V: am writing] + [O: this email] + [Mục đích: to ask for some information about the English communication course]",
  note: "Mẫu câu mở đầu chuẩn mực nhất cho thư hỏi thông tin trong VSTEP Task 1. Lưu ý 'information' không bao giờ có '-s'."
}, {
  id: "cd-20",
  category: "formal_email",
  categoryLabel: "Email trang trọng • VSTEP",
  focus: "would like to + Mạo từ an",
  vn: "Tôi muốn đăng ký một lớp học buổi tối cho người mới bắt đầu vào tháng tới.",
  en: "I would like to register for an evening class for beginners next month.",
  accepted: ["I would like to sign up for an evening class for beginners next month.", "I would like to enroll in an evening class for beginners next month.", "Next month, I would like to register for an evening class for beginners.", "I want to register for an evening class for beginners next month."],
  frame: "I would like to + register for + an + Cụm DT + for beginners + Thời gian",
  hints: ["would like to register for / enroll in: muốn đăng ký", "an evening class: một lớp học buổi tối", "for beginners: cho người mới bắt đầu", "next month: vào tháng tới"],
  breakdown: "[S: I] + [V: would like to register] + [Giới từ: for an evening class for beginners] + [Thời gian: next month]",
  note: "Trong email trang trọng, 'would like to' lịch sự hơn 'want to'. Dùng mạo từ 'an' trước âm nguyên âm 'evening'."
}, {
  id: "cd-21",
  category: "formal_email",
  categoryLabel: "Email trang trọng • VSTEP",
  focus: "Yêu cầu lịch sự Could you please",
  vn: "Bạn vui lòng gửi cho tôi lịch học chi tiết và mức học phí được không?",
  en: "Could you please send me the detailed schedule and the tuition fee?",
  accepted: ["Could you please send me the detailed schedule and tuition fee?", "Could you please send me the detailed schedule and tuition fees?", "Could you please send me the detailed timetable and the tuition fee?", "Could you please send me the detailed timetable and tuition fee?", "Could you send me the detailed schedule and the tuition fee, please?", "Can you please send me the detailed schedule and the tuition fee?", "Could you please send the detailed schedule and the tuition fee to me?"],
  frame: "Could you please + send + me + Cụm DT 1 + and + Cụm DT 2?",
  hints: ["Could you please send me...: Bạn vui lòng gửi cho tôi...", "the detailed schedule / timetable: lịch học chi tiết", "the tuition fee: mức học phí"],
  breakdown: "[Yêu cầu lịch sự: Could you please send] + [IO: me] + [DO: the detailed schedule and the tuition fee]",
  note: "'Could you please + Vo...?' là câu đơn nghi vấn rất lịch sự khi cần hỏi thông tin chi tiết trong VSTEP Task 1."
}, {
  id: "cd-22",
  category: "formal_email",
  categoryLabel: "Email trang trọng • VSTEP",
  focus: "Mở đầu thư phản ánh dịch vụ",
  vn: "Tôi viết thư này để phản ánh về chất lượng dịch vụ tại nhà hàng của quý vị tối qua.",
  en: "I am writing this letter to complain about the service quality at your restaurant last night.",
  accepted: ["I am writing to complain about the service quality at your restaurant last night.", "I am writing this letter to complain about the quality of service at your restaurant last night.", "I am writing to complain about the quality of service at your restaurant last night.", "I am writing this email to complain about the service quality at your restaurant last night.", "I am writing this letter to give feedback on the service quality at your restaurant last night.", "I am writing to give feedback on the service quality at your restaurant last night.", "I am writing this letter to give feedback on the quality of service at your restaurant last night."],
  frame: "I am writing this letter + to complain about + Cụm DT + at your restaurant + last night",
  hints: ["complain about / give feedback on: phản ánh / góp ý về", "the service quality / the quality of service: chất lượng dịch vụ", "at your restaurant last night: tại nhà hàng của quý vị tối qua"],
  breakdown: "[S: I] + [V: am writing] + [O: this letter] + [Mục đích: to complain about the service quality at your restaurant last night]",
  note: "Cấu trúc 'service quality' (N1 + N2) hoặc 'the quality of service' (N1 + of + N2) giúp câu mở đầu thư phản ánh rất chuyên nghiệp."
}, {
  id: "cd-23",
  category: "formal_email",
  categoryLabel: "Email trang trọng • VSTEP",
  focus: "Từ liên kết đầu câu + Quá khứ phủ định",
  vn: "Hơn nữa, máy điều hòa trong phòng của tôi đã không hoạt động tốt suốt cả đêm.",
  en: "Moreover, the air conditioner in my room did not work properly all night.",
  accepted: ["Moreover, the air conditioner in my room did not work well all night.", "Furthermore, the air conditioner in my room did not work properly all night.", "Furthermore, the air conditioner in my room did not work well all night.", "In addition, the air conditioner in my room did not work properly all night.", "In addition, the air conditioner in my room did not work well all night.", "Moreover, the air conditioner in my room did not work properly throughout the night."],
  frame: "Moreover, + S (Cụm DT) + did not + work + properly/well + all night",
  hints: ["Moreover, / Furthermore, / In addition,: Hơn nữa,", "the air conditioner in my room: máy điều hòa trong phòng của tôi", "did not work properly / well: đã không hoạt động tốt", "all night: suốt cả đêm"],
  breakdown: "[Liên kết: Moreover,] + [S: the air conditioner in my room] + [V: did not work] + [Adv: properly] + [Thời gian: all night]",
  note: "Đặt 'Moreover,' ở đầu câu giúp nối thêm ý phàn nàn thứ hai mạch lạc mà câu vẫn giữ nguyên là một Câu đơn."
}, {
  id: "cd-24",
  category: "formal_email",
  categoryLabel: "Email trang trọng • VSTEP",
  focus: "Từ liên kết However, + To be quá khứ",
  vn: "Tuy nhiên, nhân viên lễ tân tại khách sạn lại rất lịch sự và nhiệt tình hỗ trợ.",
  en: "However, the receptionists at the hotel were very polite and helpful.",
  accepted: ["However, the reception staff at the hotel were very polite and helpful.", "However, the front desk staff at the hotel were very polite and helpful.", "However, the receptionist at the hotel was very polite and helpful.", "However, the receptionists at the hotel were very polite and supportive.", "However, the receptionists at the hotel were very polite and enthusiastic.", "However, the reception staff at the hotel were very polite and supportive."],
  frame: "However, + S (số nhiều) + were + very + Adj1 and Adj2",
  hints: ["However,: Tuy nhiên,", "the receptionists / the reception staff: nhân viên lễ tân", "polite and helpful / supportive: lịch sự và nhiệt tình hỗ trợ"],
  breakdown: "[Liên kết: However,] + [S: the receptionists at the hotel] + [V: were] + [Bổ ngữ: very polite and helpful]",
  note: "'However,' đứng đầu câu luôn đi kèm dấu phẩy ngay phía sau."
}, {
  id: "cd-25",
  category: "formal_email",
  categoryLabel: "Email trang trọng • VSTEP",
  focus: "Câu bị động should be V3/ed",
  vn: "Các trang thiết bị cũ trong phòng tập nên được kiểm tra thường xuyên hơn.",
  en: "The old equipment in the gym should be checked more regularly.",
  accepted: ["Old equipment in the gym should be checked more regularly.", "The old equipment in the gym should be checked more often.", "Old equipment in the gym should be checked more often.", "The old equipment in the gym should be checked more frequently.", "The old equipment in the fitness center should be checked more regularly.", "The old equipment in the gym should be inspected more regularly."],
  frame: "The old equipment in the gym + should be + V3/ed + Trạng từ",
  hints: ["the old equipment (không đếm được): các trang thiết bị cũ", "in the gym: trong phòng tập", "should be checked / inspected: nên được kiểm tra", "more regularly / more often: thường xuyên hơn"],
  breakdown: "[S: The old equipment in the gym] + [V bị động: should be checked] + [Adv: more regularly]",
  note: "Dù tiếng Việt nói 'Các trang thiết bị', từ 'equipment' là danh từ KHÔNG đếm được nên tuyệt đối không thêm '-s'!"
}, {
  id: "cd-26",
  category: "formal_email",
  categoryLabel: "Email công việc • VSTEP",
  focus: "Modal cannot + because of + Cụm DT",
  vn: "Rất tiếc tôi không thể tham dự buổi hội thảo ngày mai vì một cuộc họp khẩn cấp.",
  en: "Unfortunately, I cannot attend the workshop tomorrow because of an urgent meeting.",
  accepted: ["Unfortunately, I cannot attend tomorrow's workshop because of an urgent meeting.", "Unfortunately, I cannot attend the seminar tomorrow because of an urgent meeting.", "Unfortunately, I cannot join the workshop tomorrow because of an urgent meeting.", "Unfortunately, I cannot attend the workshop tomorrow due to an urgent meeting.", "Regrettably, I cannot attend the workshop tomorrow because of an urgent meeting."],
  frame: "Unfortunately, + I + cannot + attend + Cụm DT + tomorrow + because of + Cụm DT",
  hints: ["Unfortunately,: Rất tiếc,", "attend (v): tham dự (không đi kèm giới từ to)", "the workshop / the seminar: buổi hội thảo", "because of an urgent meeting: vì một cuộc họp khẩn cấp"],
  breakdown: "[Adv: Unfortunately,] + [S: I] + [V: cannot attend] + [O: the workshop] + [Thời gian: tomorrow] + [Lý do: because of an urgent meeting]",
  note: "Động từ 'attend' cộng trực tiếp tân ngữ (attend the workshop). Dùng mạo từ 'an' trước nguyên âm 'urgent'."
}];
var CAU_DON_FILTER_TABS = [{
  id: "all",
  label: "Tất cả (26 câu)"
}, {
  id: "speaking",
  label: "Giao tiếp Speaking (10)"
}, {
  id: "informal_email",
  label: "Email thân mật - VSTEP (8)"
}, {
  id: "formal_email",
  label: "Email trang trọng - VSTEP (8)"
}];
var CAU_DON_SLOT_ACCENTS = {
  blue: {
    slotBg: "bg-blue-50/60 border-blue-200",
    slotTitle: "text-blue-900",
    btnActive: "bg-blue-600 text-white border-blue-600 shadow-sm",
    btnIdle: "bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:text-blue-700",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    chip: "bg-blue-50 text-blue-800 border-blue-200"
  },
  rose: {
    slotBg: "bg-rose-50/60 border-rose-200",
    slotTitle: "text-rose-900",
    btnActive: "bg-rose-600 text-white border-rose-600 shadow-sm",
    btnIdle: "bg-white text-slate-700 border-slate-200 hover:border-rose-400 hover:text-rose-700",
    badge: "bg-rose-50 text-rose-700 border-rose-200",
    chip: "bg-rose-50 text-rose-800 border-rose-200"
  },
  amber: {
    slotBg: "bg-amber-50/60 border-amber-200",
    slotTitle: "text-amber-950",
    btnActive: "bg-amber-500 text-white border-amber-500 shadow-sm",
    btnIdle: "bg-white text-slate-700 border-slate-200 hover:border-amber-400 hover:text-amber-800",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    chip: "bg-amber-50 text-amber-900 border-amber-200"
  },
  emerald: {
    slotBg: "bg-emerald-50/60 border-emerald-200",
    slotTitle: "text-emerald-900",
    btnActive: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
    btnIdle: "bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:text-emerald-700",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    chip: "bg-emerald-50 text-emerald-800 border-emerald-200"
  }
};

// --- COMPONENT PHẦN 1: TỔNG HỢP TRỰC QUAN "TỪ & CỤM TỪ" ---
var CauDonWordSummarySection = function CauDonWordSummarySection() {
  var _useState = useState("noun"),
    _useState2 = _slicedToArray(_useState, 2),
    selectedId = _useState2[0],
    setSelectedId = _useState2[1];
  var _useState3 = useState("interactive"),
    _useState4 = _slicedToArray(_useState3, 2),
    viewMode = _useState4[0],
    setViewMode = _useState4[1]; // interactive | table

  var current = CAU_DON_WORD_TYPES[selectedId] || CAU_DON_WORD_TYPES.noun;
  var currentAccent = CAU_DON_SLOT_ACCENTS[current.accent];
  return /*#__PURE__*/React.createElement("section", {
    id: "cau-don-summary",
    className: "scroll-mt-20 md:scroll-mt-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-slate-900 text-white text-sm sm:text-base shrink-0 shadow-sm"
  }, "1"), "T\u1ED5ng H\u1EE3p Nhanh Nh\xF3m \u201CT\u1EEB & C\u1EE5m T\u1EEB\u201D"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm sm:text-base text-slate-600 mt-1.5 sm:ml-12"
  }, "8 b\xE0i h\u1ECDc tr\u01B0\u1EDBc ch\xEDnh l\xE0 8 m\u1EA3nh gh\xE9p x\u1EBFp v\xE0o ", /*#__PURE__*/React.createElement("strong", null, "4 nh\xF3m ch\u1EE9c n\u0103ng"), " \u0111\u1EC3 t\u1EA1o th\xE0nh m\u1ED9t c\xE2u \u0111\u01A1n:")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setViewMode(viewMode === "interactive" ? "table" : "interactive");
    },
    className: "self-start sm:self-auto px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors shrink-0"
  }, viewMode === "interactive" ? "Xem bảng tóm tắt 8 mục" : "Xem sơ đồ tương tác")), viewMode === "interactive" ? /*#__PURE__*/React.createElement("div", {
    className: "bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-6 bg-slate-50/70 border-b border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-3"
  }, "B\u1EA5m ch\u1ECDn t\u1EEBng lo\u1EA1i t\u1EEB \u0111\u1EC3 xem quy t\u1EAFc c\u1ED1t l\xF5i & l\u1ED7i c\u1EA7n tr\xE1nh:"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3"
  }, CAU_DON_SLOTS.map(function (slot) {
    var acc = CAU_DON_SLOT_ACCENTS[slot.accent];
    return /*#__PURE__*/React.createElement("div", {
      key: slot.slotId,
      className: "rounded-xl border p-3.5 flex flex-col justify-between ".concat(acc.slotBg)
    }, /*#__PURE__*/React.createElement("div", {
      className: "mb-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-sm font-extrabold ".concat(acc.slotTitle)
    }, slot.slotTitle), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-slate-500 mt-0.5 leading-snug"
    }, slot.slotDesc)), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap gap-1.5"
    }, slot.items.map(function (typeKey) {
      var wt = CAU_DON_WORD_TYPES[typeKey];
      var isSelected = selectedId === wt.id;
      return /*#__PURE__*/React.createElement("button", {
        key: wt.id,
        type: "button",
        onClick: function onClick() {
          return setSelectedId(wt.id);
        },
        className: "px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold border transition-all ".concat(isSelected ? acc.btnActive : acc.btnIdle)
      }, wt.num, ". ", wt.shortName);
    })));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-5 sm:p-6 animate-pop",
    key: current.id
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2.5 mb-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-black"
  }, "M\u1EA3nh gh\xE9p ", current.num, "/8"), /*#__PURE__*/React.createElement("h3", {
    className: "text-xl sm:text-2xl font-extrabold text-slate-900"
  }, current.fullName), /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-lg text-xs font-bold border ".concat(currentAccent.badge)
  }, current.roleBadge)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5 sm:gap-2 py-2.5 px-3.5 rounded-xl bg-slate-50 border border-slate-200 mb-4"
  }, current.formulaParts.map(function (part, idx) {
    if (part === "+" || part === "|") {
      return /*#__PURE__*/React.createElement("span", {
        key: idx,
        className: "text-slate-400 font-black text-sm px-0.5"
      }, part);
    }
    return /*#__PURE__*/React.createElement("span", {
      key: idx,
      className: "px-2.5 py-1 rounded-lg text-xs sm:text-sm font-bold border ".concat(currentAccent.chip)
    }, part);
  })), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-2 text-sm sm:text-[15px] text-slate-700 leading-relaxed"
  }, current.rules.map(function (r, idx) {
    return /*#__PURE__*/React.createElement("li", {
      key: idx,
      className: "flex items-start gap-2.5"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"
    }), /*#__PURE__*/React.createElement("span", null, r));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-4 py-2.5 bg-slate-100 border-b border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-600"
  }, "L\u1ED7i kinh \u0111i\u1EC3n c\u1EA7n tr\xE1nh khi d\u1ECBch c\xE2u"), /*#__PURE__*/React.createElement("div", {
    className: "p-4 bg-rose-50/50 border-b border-rose-100 flex items-start gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mt-0.5 text-rose-500 shrink-0"
  }, /*#__PURE__*/React.createElement(XCircle, {
    size: 19
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-sm sm:text-base text-slate-600 line-through decoration-rose-400"
  }, current.wrong)), /*#__PURE__*/React.createElement("div", {
    className: "p-4 bg-emerald-50/50 flex items-start gap-3"
  }, /*#__PURE__*/React.createElement("span", {
    className: "mt-0.5 text-emerald-600 shrink-0"
  }, /*#__PURE__*/React.createElement(CheckCircle2, {
    size: 19
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm sm:text-base text-slate-900 font-medium",
    dangerouslySetInnerHTML: {
      __html: current.right
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-emerald-800 mt-1.5 bg-emerald-100/70 inline-block px-2.5 py-1 rounded-lg font-medium"
  }, current.tip))))))) :
  /*#__PURE__*/
  /* Chế độ xem bảng tóm tắt gọn gàng trên 1 mặt phẳng */
  React.createElement("div", {
    className: "bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto animate-pop"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-left border-collapse text-sm"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "bg-slate-50 border-b border-slate-200 text-slate-700 text-xs uppercase tracking-wider"
  }, /*#__PURE__*/React.createElement("th", {
    className: "py-3.5 px-4 font-extrabold w-48"
  }, "T\u1EEB & C\u1EE5m t\u1EEB"), /*#__PURE__*/React.createElement("th", {
    className: "py-3.5 px-4 font-extrabold w-64"
  }, "V\u1ECB tr\xED / C\xF4ng th\u1EE9c"), /*#__PURE__*/React.createElement("th", {
    className: "py-3.5 px-4 font-extrabold"
  }, "\u0110i\u1EC3m nh\u1EDB c\u1ED1t l\xF5i"), /*#__PURE__*/React.createElement("th", {
    className: "py-3.5 px-4 font-extrabold w-72"
  }, "V\xED d\u1EE5 chu\u1EA9n"))), /*#__PURE__*/React.createElement("tbody", {
    className: "divide-y divide-slate-100"
  }, CAU_DON_ALL_TYPES_LIST.map(function (wt) {
    return /*#__PURE__*/React.createElement("tr", {
      key: wt.id,
      className: "hover:bg-slate-50/70 transition-colors align-top"
    }, /*#__PURE__*/React.createElement("td", {
      className: "py-3.5 px-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-extrabold text-slate-900"
    }, wt.num, ". ", wt.shortName), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-slate-500 mt-0.5"
    }, wt.roleBadge)), /*#__PURE__*/React.createElement("td", {
      className: "py-3.5 px-4 font-mono text-xs text-slate-700 leading-relaxed"
    }, wt.formulaParts.join(" ")), /*#__PURE__*/React.createElement("td", {
      className: "py-3.5 px-4 text-slate-700 leading-relaxed"
    }, wt.rules[0], " ", wt.rules[1]), /*#__PURE__*/React.createElement("td", {
      className: "py-3.5 px-4 text-slate-800 leading-relaxed",
      dangerouslySetInnerHTML: {
        __html: wt.right
      }
    }));
  })))));
};

// --- COMPONENT TỪNG CÂU BÀI TẬP DỊCH (ĐÃ BỎ NÚT XEM ĐÁP ÁN) ---
var CauDonPracticeCard = function CauDonPracticeCard(_ref) {
  var item = _ref.item,
    index = _ref.index,
    resetTick = _ref.resetTick,
    onSolvedChange = _ref.onSolvedChange;
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    answer = _useState6[0],
    setAnswer = _useState6[1];
  var _useState7 = useState("idle"),
    _useState8 = _slicedToArray(_useState7, 2),
    status = _useState8[0],
    setStatus = _useState8[1]; // idle | empty | wrong | correct
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    showHint = _useState0[0],
    setShowHint = _useState0[1];
  var textareaRef = useRef(null);
  useEffect(function () {
    setAnswer("");
    setStatus("idle");
    setShowHint(false);
  }, [resetTick]);
  var resizeTextarea = function resizeTextarea(el) {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + 2 + "px";
  };
  useEffect(function () {
    resizeTextarea(textareaRef.current);
  }, [answer, status]);
  var isCorrect = status === "correct";
  var isWrong = status === "wrong";
  var handleCheck = function handleCheck() {
    if (!answer.trim()) {
      setStatus("empty");
      return;
    }
    if (cauDonIsMatch(answer, item)) {
      if (status !== "correct") onSolvedChange(item.id, true);
      setStatus("correct");
    } else {
      setStatus("wrong");
    }
  };
  var handleReset = function handleReset() {
    if (status === "correct") onSolvedChange(item.id, false);
    setAnswer("");
    setStatus("idle");
  };
  var badgeStyle = item.category === "speaking" ? "bg-sky-50 text-sky-700 border-sky-200" : item.category === "informal_email" ? "bg-amber-50 text-amber-800 border-amber-200" : "bg-indigo-50 text-indigo-700 border-indigo-200";
  return /*#__PURE__*/React.createElement("article", {
    className: "rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between ".concat(isCorrect ? "border-emerald-300 bg-emerald-50/40 shadow-sm" : isWrong ? "border-rose-200 bg-rose-50/30" : "border-slate-200 bg-white hover:border-slate-300 shadow-sm")
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-3.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ".concat(badgeStyle)
  }, item.categoryLabel), /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200"
  }, item.focus))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-start gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shrink-0 h-7 w-7 rounded-lg flex items-center justify-center text-xs font-black mt-0.5 ".concat(isCorrect ? "bg-emerald-600 text-white" : "bg-slate-900 text-white")
  }, isCorrect ? /*#__PURE__*/React.createElement(CheckCircle2, {
    size: 15
  }) : String(index + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("p", {
    className: "text-[15px] sm:text-base font-bold text-slate-900 leading-relaxed flex-1"
  }, item.vn)), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2.5"
  }, /*#__PURE__*/React.createElement("textarea", {
    ref: textareaRef,
    value: isCorrect ? item.en : answer,
    onChange: function onChange(e) {
      setAnswer(e.target.value);
      if (status === "wrong" || status === "empty") setStatus("idle");
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!isCorrect) handleCheck();
      }
    },
    disabled: isCorrect,
    rows: 2,
    placeholder: "Nh\u1EADp c\xE2u \u0111\u01A1n ti\u1EBFng Anh c\u1EE7a b\u1EA1n...",
    className: "w-full rounded-xl border-2 px-3.5 py-2.5 text-sm sm:text-base leading-relaxed outline-none transition-all resize-none overflow-hidden ".concat(isCorrect ? "border-emerald-400 bg-white text-emerald-900 font-bold" : isWrong ? "border-rose-300 bg-white text-rose-900 animate-shake" : "border-slate-200 bg-slate-50/70 text-slate-800 focus:border-blue-500 focus:bg-white")
  }), status === "empty" && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2"
  }, "H\xE3y nh\u1EADp c\xE2u tr\u1EA3 l\u1EDDi c\u1EE7a b\u1EA1n tr\u01B0\u1EDBc khi ki\u1EC3m tra nh\xE9."), isWrong && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-medium text-rose-700 bg-white border border-rose-200 rounded-xl px-3.5 py-2.5"
  }, "Ch\u01B0a kh\u1EDBp v\u1EDBi c\xE2u m\u1EABu. H\xE3y b\u1EA5m ", /*#__PURE__*/React.createElement("strong", null, "G\u1EE3i \xFD t\u1EEB v\u1EF1ng"), " \u0111\u1EC3 ki\u1EC3m tra l\u1EA1i t\u1EEB v\u1EF1ng, th\xEC c\u1EE7a \u0111\u1ED9ng t\u1EEB v\xE0 tr\u1EADt t\u1EF1 c\u1EE5m t\u1EEB nh\xE9!"), showHint && /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 animate-pop space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-amber-900 flex flex-wrap items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "uppercase tracking-wider bg-amber-200/70 px-2 py-0.5 rounded text-[10px]"
  }, "Khung c\xE2u"), /*#__PURE__*/React.createElement("span", {
    className: "font-mono text-amber-950"
  }, item.frame)), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5 pt-1"
  }, item.hints.map(function (h) {
    return /*#__PURE__*/React.createElement("span", {
      key: h,
      className: "rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-xs sm:text-[13px] font-semibold text-slate-800"
    }, h);
  }))), isCorrect && /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl border border-emerald-200 bg-white p-3.5 animate-pop space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-mono text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 leading-relaxed"
  }, item.breakdown), /*#__PURE__*/React.createElement("p", {
    className: "text-xs sm:text-[13px] text-slate-600 leading-relaxed"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-slate-800"
  }, "L\u01B0u \xFD:"), " ", item.note)))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowHint(function (v) {
        return !v;
      });
    },
    className: "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs sm:text-sm font-bold transition-colors ".concat(showHint ? "border-amber-300 bg-amber-100 text-amber-900" : "border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:text-amber-800")
  }, /*#__PURE__*/React.createElement(HelpCircle, {
    size: 15
  }), showHint ? "Ẩn gợi ý" : "Gợi ý từ vựng"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleCheck,
    disabled: isCorrect,
    className: "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors ".concat(isCorrect ? "bg-emerald-600 text-white cursor-default" : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm")
  }, /*#__PURE__*/React.createElement(IconCheck, {
    size: 15
  }), isCorrect ? "Đã đúng" : "Kiểm tra"), (answer || isCorrect) && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleReset,
    className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-800 hover:border-slate-300 transition-colors"
  }, /*#__PURE__*/React.createElement(Repeat, {
    size: 14
  }), "L\xE0m l\u1EA1i")));
};

// --- COMPONENT CHÍNH CỦA BÀI HỌC ---
var LessonCauDon = function LessonCauDon() {
  var _useState1 = useState("all"),
    _useState10 = _slicedToArray(_useState1, 2),
    activeFilter = _useState10[0],
    setActiveFilter = _useState10[1];
  var _useState11 = useState(0),
    _useState12 = _slicedToArray(_useState11, 2),
    resetTick = _useState12[0],
    setResetTick = _useState12[1];
  var _useState13 = useState({}),
    _useState14 = _slicedToArray(_useState13, 2),
    solvedMap = _useState14[0],
    setSolvedMap = _useState14[1];
  var handleSolvedChange = function handleSolvedChange(id, isSolved) {
    setSolvedMap(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, id, isSolved));
    });
  };
  var handleResetAll = function handleResetAll() {
    setResetTick(function (t) {
      return t + 1;
    });
    setSolvedMap({});
  };
  var solvedCount = Object.values(solvedMap).filter(Boolean).length;
  var filteredItems = activeFilter === "all" ? CAU_DON_PRACTICE_ITEMS : CAU_DON_PRACTICE_ITEMS.filter(function (item) {
    return item.category === activeFilter;
  });
  var scrollToId = function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-10 sm:space-y-12 animate-pop pb-20 w-full"
  }, /*#__PURE__*/React.createElement("section", {
    className: "rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-teal-50 p-5 sm:p-8 shadow-sm relative overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute right-6 top-6 hidden lg:block opacity-10 text-blue-900 pointer-events-none"
  }, /*#__PURE__*/React.createElement(Layers, {
    size: 120
  })), /*#__PURE__*/React.createElement("div", {
    className: "relative z-10 max-w-3xl"
  }, /*#__PURE__*/React.createElement("div", {
    className: "inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-blue-700"
  }, "C\u1EA5u tr\xFAc c\xE2u \u2022 N\u1EC1n t\u1EA3ng vi\u1EBFt & n\xF3i"), /*#__PURE__*/React.createElement("h1", {
    className: "mt-3.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight"
  }, "C\xE2u \u0110\u01A1n (Simple Sentences)"), /*#__PURE__*/React.createElement("p", {
    className: "mt-3 text-sm sm:text-lg text-slate-600 leading-relaxed"
  }, "H\u1EC7 th\u1ED1ng tr\u1EF1c quan c\xE1c quy t\u1EAFc quan tr\u1ECDng nh\u1EA5t c\u1EE7a nh\xF3m ", /*#__PURE__*/React.createElement("strong", null, "T\u1EEB & C\u1EE5m t\u1EEB"), ", n\u1EAFm v\u1EEFng ", /*#__PURE__*/React.createElement("strong", null, "4 m\u1EABu c\xE2u \u0111\u01A1n"), " c\u1ED1t l\xF5i v\xE0 th\u1EF1c h\xE0nh d\u1ECBch c\xE2u \u1EE9ng d\u1EE5ng tr\u1EF1c ti\u1EBFp v\xE0o ", /*#__PURE__*/React.createElement("strong", null, "Speaking"), " (", /*#__PURE__*/React.createElement("em", null, "My hometown, Eating out, Travelling"), ") c\xF9ng ", /*#__PURE__*/React.createElement("strong", null, "VSTEP Writing Task 1"), "."), /*#__PURE__*/React.createElement("div", {
    className: "mt-5 flex flex-wrap gap-2.5"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return scrollToId("cau-don-summary");
    },
    className: "px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
  }, "1. S\u01A1 \u0111\u1ED3 T\u1EEB & C\u1EE5m t\u1EEB"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return scrollToId("cau-don-blueprint");
    },
    className: "px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
  }, "2. 4 M\u1EABu C\xE2u \u0111\u01A1n"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return scrollToId("cau-don-practice");
    },
    className: "px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
  }, "3. Luy\u1EC7n d\u1ECBch 26 c\xE2u th\u1EF1c t\u1EBF \u2192")))), /*#__PURE__*/React.createElement(CauDonWordSummarySection, null), /*#__PURE__*/React.createElement("section", {
    id: "cau-don-blueprint",
    className: "scroll-mt-20 md:scroll-mt-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl bg-slate-900 text-white p-5 sm:p-7 shadow-md border border-slate-800"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-800"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-black uppercase tracking-wider text-blue-400"
  }, "Ph\u1EA7n 2 \u2022 Khung vi\u1EBFt nhanh"), /*#__PURE__*/React.createElement("h2", {
    className: "mt-1 text-xl sm:text-2xl font-extrabold"
  }, "4 M\u1EABu C\xE2u \u0110\u01A1n C\u1ED1t L\xF5i C\u1EA7n Nh\u1EDB")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl bg-amber-400/15 border border-amber-400/30 px-3.5 py-2 text-xs sm:text-sm text-amber-200 font-medium"
  }, /*#__PURE__*/React.createElement("strong", null, "Nguy\xEAn t\u1EAFc v\xE0ng:"), " Ch\u1EC9 c\xF3 ", /*#__PURE__*/React.createElement("strong", null, "01 c\u1EE5m Ch\u1EE7 ng\u1EEF + \u0110\u1ED9ng t\u1EEB ch\xEDnh chia th\xEC"), " trong m\u1ED9t c\xE2u \u0111\u01A1n.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-5"
  }, CAU_DON_PATTERNS.map(function (pat) {
    return /*#__PURE__*/React.createElement("div", {
      key: pat.num,
      className: "rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 flex flex-col justify-between"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2.5"
    }, /*#__PURE__*/React.createElement("span", {
      className: "inline-block rounded-lg border px-2.5 py-0.5 text-xs font-extrabold ".concat(pat.badgeClass)
    }, pat.num), /*#__PURE__*/React.createElement("h3", {
      className: "font-extrabold text-base sm:text-lg text-white"
    }, pat.title)), /*#__PURE__*/React.createElement("div", {
      className: "mt-3.5 flex flex-wrap items-center gap-1.5"
    }, pat.formula.map(function (token, idx) {
      return token === "+" ? /*#__PURE__*/React.createElement("span", {
        key: idx,
        className: "text-slate-500 font-black text-sm"
      }, "+") : /*#__PURE__*/React.createElement("span", {
        key: idx,
        className: "rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1 font-mono text-xs sm:text-[13px] font-bold text-amber-300"
      }, token);
    })), /*#__PURE__*/React.createElement("p", {
      className: "mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed"
    }, pat.desc)), /*#__PURE__*/React.createElement("div", {
      className: "mt-3.5 pt-3 border-t border-white/10 text-xs sm:text-sm text-slate-100"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-slate-400 font-bold"
    }, "V\xED d\u1EE5: "), pat.example));
  })))), /*#__PURE__*/React.createElement("section", {
    id: "cau-don-practice",
    className: "scroll-mt-20 md:scroll-mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 shadow-sm overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-5 sm:p-6 bg-white border-b border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold uppercase tracking-wider text-blue-600"
  }, "Ph\u1EA7n 3 \u2022 Th\u1EF1c h\xE0nh vi\u1EBFt c\xE2u \u0111\u01A1n"), /*#__PURE__*/React.createElement("h2", {
    className: "mt-1 text-2xl sm:text-3xl font-extrabold text-slate-950"
  }, "D\u1ECBch C\xE2u \u0110\u01A1n Th\u1EF1c T\u1EBF Sang Ti\u1EBFng Anh"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-sm sm:text-base text-slate-600"
  }, "C\xE1c c\xE2u \u0111\u01A1n t\u1EF1 nhi\xEAn \u1EE9ng d\u1EE5ng tr\u1EF1c ti\u1EBFp trong ", /*#__PURE__*/React.createElement("strong", null, "Speaking"), " (", /*#__PURE__*/React.createElement("em", null, "My hometown, Eating out, Travelling"), ") v\xE0 vi\u1EBFt th\u01B0 ", /*#__PURE__*/React.createElement("strong", null, "VSTEP Writing Task 1"), ".")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2.5 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-extrabold"
  }, "Ho\xE0n th\xE0nh: ", solvedCount, " / ", CAU_DON_PRACTICE_ITEMS.length), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleResetAll,
    className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
  }, /*#__PURE__*/React.createElement(Repeat, {
    size: 15
  }), "L\xE0m l\u1EA1i t\u1EA5t c\u1EA3"))), /*#__PURE__*/React.createElement("div", {
    className: "mt-5 flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1"
  }, CAU_DON_FILTER_TABS.map(function (tab) {
    var isActive = activeFilter === tab.id;
    return /*#__PURE__*/React.createElement("button", {
      key: tab.id,
      type: "button",
      onClick: function onClick() {
        return setActiveFilter(tab.id);
      },
      className: "shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ".concat(isActive ? "bg-slate-900 text-white border-slate-900 shadow-sm" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900")
    }, tab.label);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4"
  }, filteredItems.map(function (item) {
    var globalIndex = CAU_DON_PRACTICE_ITEMS.findIndex(function (x) {
      return x.id === item.id;
    });
    return /*#__PURE__*/React.createElement(CauDonPracticeCard, {
      key: item.id,
      item: item,
      index: globalIndex,
      resetTick: resetTick,
      onSolvedChange: handleSolvedChange
    });
  }))));
};