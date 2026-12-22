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
// Thiết kế gọn theo phong cách Quản lý lớp học:
// 1. Bảng tóm tắt 8 loại từ | 2. 4 mẫu câu đơn | 3. 26 câu luyện viết (gợi ý vừa phải)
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

// --- 1. TÓM TẮT 8 LOẠI TỪ TRONG CÂU ĐƠN ---
var CAU_DON_WORD_TABLE = [{
  num: "1",
  name: "Danh từ",
  role: "S / O",
  rule: "Đếm được số ít cần mạo từ hoặc từ sở hữu. Không đếm được (information, advice, weather, traffic, equipment) không dùng a/an và không thêm -s.",
  example: "I need some information about the weather.",
  avoid: "some informations / the weathers"
}, {
  num: "2",
  name: "Cụm danh từ",
  role: "S / O chi tiết",
  rule: "Từ hạn định + tính từ + danh từ chính đứng cuối (ngược tiếng Việt).",
  example: "There is a cozy local restaurant near my house.",
  avoid: "a restaurant local cozy"
}, {
  num: "3",
  name: "Đại từ",
  role: "Thay danh từ",
  rule: "Trước V dùng I, we, they, he, she, it. Sau V hoặc giới từ dùng me, us, them, him, her, it.",
  example: "Please send the schedule to me.",
  avoid: "send the schedule to I"
}, {
  num: "4",
  name: "Động từ",
  role: "1 V chính",
  rule: "Mỗi câu đơn chỉ có 1 động từ chính chia thì. Không ghép tobe + Vo (trừ tiếp diễn và bị động).",
  example: "My hometown has many beautiful beaches.",
  avoid: "My hometown is have..."
}, {
  num: "5",
  name: "Tính từ",
  role: "Sau tobe / trước N",
  rule: "Miêu tả đặc điểm. Không đặt a/an trước tính từ nếu phía sau không có danh từ số ít.",
  example: "People here are very friendly.",
  avoid: "People here are a friendly."
}, {
  num: "6",
  name: "Trạng từ",
  role: "Bổ nghĩa V / Adj",
  rule: "Tần suất đứng trước V thường, sau tobe. Mức độ đứng trước Adj. Cách thức (-ly, well) đứng sau O.",
  example: "The air conditioner did not work properly.",
  avoid: "did not work proper"
}, {
  num: "7",
  name: "Giới từ",
  role: "Thời gian · nơi chốn",
  rule: "Sau giới từ (in, on, at, for, about, to...) luôn là danh từ, đại từ tân ngữ hoặc V-ing.",
  example: "I look forward to hearing from you soon.",
  avoid: "look forward to hear"
}, {
  num: "8",
  name: "Từ nối",
  role: "Nối cụm / mở câu",
  rule: "Dùng and/or nối 2 từ ngang hàng. Từ chuyển ý đầu câu (However, / Moreover,) luôn có dấu phẩy phía sau.",
  example: "However, the staff were very polite.",
  avoid: "However the staff were..."
}];

// --- 2. 4 MẪU CÂU ĐƠN CỐT LÕI ---
var CAU_DON_PATTERNS = [{
  num: "01",
  title: "Câu chủ động",
  formula: "S + V (chia thì / Modal + Vo) + (O)",
  desc: "Kể thói quen, sự việc, lời khuyên hoặc mục đích (to + Vo).",
  example: "I usually eat out with my friends on weekends."
}, {
  num: "02",
  title: "Câu với To be",
  formula: "S + am / is / are / was / were + Adj / N",
  desc: "Miêu tả nơi ở, thời tiết, đồ ăn, con người hoặc cảm xúc.",
  example: "My hometown is a quiet city by the sea."
}, {
  num: "03",
  title: "Câu giới thiệu \"Có...\"",
  formula: "There is / are + cụm danh từ + nơi chốn",
  desc: "Giới thiệu địa điểm, hàng quán xung quanh (không dịch là 'Have...').",
  example: "There is a cozy local restaurant near my house."
}, {
  num: "04",
  title: "Câu bị động",
  formula: "S + tobe / Modal + be + V3/ed",
  desc: "Khi chủ ngữ chịu tác động thay vì tự làm hành động.",
  example: "The old machines in the gym should be checked more often."
}];

// --- 3. 26 CÂU LUYỆN VIẾT (GỢI Ý VỪA PHẢI — CHỈ ĐƯA TỪ KHÓ, KHÔNG CHO SẴN KHUNG CÂU) ---
var CAU_DON_PRACTICE_ITEMS = [
// Speaking (10)
{
  id: "cd-01",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Quê mình là một thành phố ven biển rất yên bình ở miền Trung Việt Nam.",
  en: "My hometown is a very peaceful coastal city in central Vietnam.",
  accepted: ["My hometown is a peaceful coastal city in central Vietnam.", "My hometown is a very quiet coastal city in central Vietnam.", "My hometown is a very peaceful coastal town in central Vietnam.", "My hometown is a really peaceful coastal city in central Vietnam."],
  hints: ["peaceful (adj): yên bình", "coastal (adj): ven biển"],
  note: "Cụm danh từ xếp từ ngoài vào trong: a + very + peaceful coastal + city."
}, {
  id: "cd-02",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Quê hương mình nổi tiếng với nhiều bãi biển đẹp và hải sản tươi sống.",
  en: "My hometown is famous for many beautiful beaches and fresh seafood.",
  accepted: ["My hometown is famous for a lot of beautiful beaches and fresh seafood.", "My hometown is famous for lots of beautiful beaches and fresh seafood.", "My hometown is famous for its beautiful beaches and fresh seafood.", "My hometown is famous for beautiful beaches and fresh seafood.", "My hometown is well-known for many beautiful beaches and fresh seafood.", "My hometown is well known for many beautiful beaches and fresh seafood."],
  hints: ["famous for: nổi tiếng về", "seafood (n): hải sản"],
  note: "beaches đếm được số nhiều (-es), còn seafood không đếm được."
}, {
  id: "cd-03",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Người dân ở quê mình rất thân thiện và mến khách.",
  en: "People in my hometown are very friendly and welcoming.",
  accepted: ["The people in my hometown are very friendly and welcoming.", "People in my hometown are really friendly and welcoming.", "Local people in my hometown are very friendly and welcoming.", "People in my hometown are extremely friendly and welcoming.", "People in my hometown are very friendly and hospitable.", "The people in my hometown are very friendly and hospitable.", "People in my hometown are really friendly and hospitable.", "People in my hometown are extremely friendly and hospitable.", "The people in my hometown are extremely friendly and hospitable.", "Local people in my hometown are extremely friendly and hospitable.", "The local people in my hometown are extremely friendly and hospitable."],
  hints: ["welcoming (adj): mến khách"],
  note: "People là số nhiều nên đi với tobe are."
}, {
  id: "cd-04",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Mình thường đi ăn ngoài với bạn bè vào dịp cuối tuần.",
  en: "I usually eat out with my friends on weekends.",
  accepted: ["I often eat out with my friends on weekends.", "I usually eat out with friends on weekends.", "I often eat out with friends on weekends.", "I usually eat out with my friends at the weekend.", "I often eat out with my friends at the weekend.", "I usually eat out with my friends at weekends.", "I often eat out with my friends at weekends.", "I usually eat out with my friends on the weekend.", "I often eat out with my friends on the weekend.", "I usually eat out with my friends every weekend.", "I usually go out to eat with my friends on weekends.", "On weekends, I usually eat out with my friends."],
  hints: ["eat out (v): đi ăn ngoài"],
  note: "Trạng từ tần suất usually/often đứng trước động từ thường."
}, {
  id: "cd-05",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Có một quán ăn địa phương rất ấm cúng ở gần nhà mình.",
  en: "There is a very cozy local restaurant near my house.",
  accepted: ["There is a cozy local restaurant near my house.", "There is a very cozy local restaurant near my home.", "There is a very cozy local restaurant close to my house.", "There is a really cozy local restaurant near my house.", "Near my house, there is a very cozy local restaurant."],
  hints: ["cozy (adj): ấm cúng", "local (adj): địa phương"],
  note: "Dùng There is a... khi giới thiệu một nơi tồn tại (không dùng Have a...)."
}, {
  id: "cd-06",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Đồ ăn đường phố ở thành phố mình rất đa dạng và rẻ.",
  en: "Street food in my city is very varied and cheap.",
  accepted: ["The street food in my city is very varied and cheap.", "Street food in my city is really varied and cheap.", "Street food in my city is very varied and affordable.", "The street food in my city is very varied and affordable.", "Street food in my city is very diverse and cheap.", "The street food in my city is very diverse and cheap.", "Street food in my city is very diverse and affordable.", "The street food in my city is very diverse and affordable.", "Street food in my city is really diverse and affordable.", "The street food in my city is really diverse and affordable.", "Street food in my city is very diverse and budget-friendly.", "Street food in my city is very diverse and reasonably priced."],
  hints: ["varied (adj): đa dạng"],
  note: "Chủ ngữ là Street food (không đếm được) nên dùng is."
}, {
  id: "cd-07",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Mình đã đến thăm Đà Lạt ba lần cùng với gia đình.",
  en: "I have visited Da Lat three times with my family.",
  accepted: ["I have been to Da Lat three times with my family.", "I have visited Da Lat with my family three times.", "I have been to Da Lat with my family three times.", "I have traveled to Da Lat three times with my family.", "I have traveled to Da Lat with my family three times."],
  hints: ["be to / visit: đến thăm"],
  note: "Kể trải nghiệm tính đến hiện tại (ba lần) → dùng Hiện tại hoàn thành."
}, {
  id: "cd-08",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Mùa hè năm ngoái mình đã đi Phú Quốc để tận hưởng không khí biển trong lành.",
  en: "Last summer, I went to Phu Quoc to enjoy the fresh sea air.",
  accepted: ["I went to Phu Quoc last summer to enjoy the fresh sea air.", "I went to Phu Quoc to enjoy the fresh sea air last summer.", "Last summer, I went to Phu Quoc to enjoy fresh sea air.", "I went to Phu Quoc last summer to enjoy fresh sea air.", "Last summer, I traveled to Phu Quoc to enjoy the fresh sea air.", "I traveled to Phu Quoc last summer to enjoy the fresh sea air.", "Last summer, I visited Phu Quoc to enjoy the fresh sea air.", "I visited Phu Quoc last summer to enjoy the fresh sea air."],
  hints: ["fresh sea air: không khí biển trong lành"],
  note: "to + Vo nêu mục đích chuyến đi mà vẫn giữ nguyên cấu trúc câu đơn."
}, {
  id: "cd-09",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Chuyến bay của chúng tôi đã bị hoãn hai tiếng vì thời tiết xấu.",
  en: "Our flight was delayed for two hours because of bad weather.",
  accepted: ["Our flight was delayed for two hours because of the bad weather.", "Our flight was delayed by two hours because of bad weather.", "Our flight was delayed by two hours because of the bad weather.", "Our flight was delayed two hours because of bad weather.", "Our flight was delayed two hours because of the bad weather.", "Our flight was delayed for two hours due to bad weather.", "Our flight was delayed for two hours due to the bad weather.", "Because of bad weather, our flight was delayed for two hours.", "Because of the bad weather, our flight was delayed for two hours."],
  hints: ["delay (v): hoãn", "because of (+ N): vì"],
  note: "Câu bị động quá khứ (was delayed) + cụm giới từ because of bad weather."
}, {
  id: "cd-10",
  category: "speaking",
  categoryLabel: "Speaking",
  vn: "Mình dự định đi du lịch Đà Nẵng cùng nhóm bạn thân vào tháng tới.",
  en: "I plan to travel to Da Nang with my close friends next month.",
  accepted: ["I am planning to travel to Da Nang with my close friends next month.", "I am going to travel to Da Nang with my close friends next month.", "I plan to visit Da Nang with my close friends next month.", "I am planning to visit Da Nang with my close friends next month.", "I am going to visit Da Nang with my close friends next month.", "Next month, I plan to travel to Da Nang with my close friends.", "Next month, I am planning to travel to Da Nang with my close friends.", "Next month, I am going to travel to Da Nang with my close friends.", "I intend to travel to Da Nang with my close friends next month.", "I plan to travel to Da Nang with my best friends next month."],
  hints: ["plan to: dự định"],
  note: "travel to + địa điểm; còn visit đi thẳng với địa điểm (không có to)."
},
// Email thân mật (8)
{
  id: "cd-11",
  category: "informal_email",
  categoryLabel: "Email thân mật",
  vn: "Cảm ơn bạn rất nhiều vì email dễ thương tuần trước.",
  en: "Thank you very much for your nice email last week.",
  accepted: ["Thank you very much for your lovely letter last week.", "Thank you very much for your lovely email last week.", "Thank you so much for your lovely letter last week.", "Thank you so much for your lovely email last week.", "Thank you very much for your nice letter last week.", "Thank you so much for your nice email last week.", "Thank you very much for your sweet letter last week.", "Many thanks for your lovely letter last week.", "Many thanks for your lovely email last week.", "Many thanks for your nice email last week."],
  hints: ["nice / lovely: dễ thương"],
  note: "Sau Thank you for là cụm danh từ hoặc V-ing."
}, {
  id: "cd-12",
  category: "informal_email",
  categoryLabel: "Email thân mật",
  vn: "Mình thực sự xin lỗi vì đã trả lời thư của bạn muộn như vậy.",
  en: "I am really sorry for replying to your letter so late.",
  accepted: ["I am really sorry for replying to your email so late.", "I am very sorry for replying to your letter so late.", "I am very sorry for replying to your email so late.", "I am truly sorry for replying to your letter so late.", "I am truly sorry for replying to your email so late.", "I am really sorry for answering your letter so late.", "I am really sorry for answering your email so late.", "I really apologize for replying to your letter so late.", "I really apologize for replying to your email so late."],
  hints: ["reply to (v): trả lời"],
  note: "Sau giới từ for dùng V-ing (replying), và reply đi với giới từ to."
}, {
  id: "cd-13",
  category: "informal_email",
  categoryLabel: "Email thân mật",
  vn: "Thời tiết ở Đà Nẵng vào mùa thu thường rất mát mẻ và dễ chịu.",
  en: "The weather in Da Nang in autumn is usually very cool and pleasant.",
  accepted: ["The weather in Da Nang is usually very cool and pleasant in autumn.", "In autumn, the weather in Da Nang is usually very cool and pleasant.", "The weather in Da Nang in the autumn is usually very cool and pleasant.", "The weather in Da Nang in fall is usually very cool and pleasant.", "The weather in Da Nang is usually very cool and pleasant in the fall.", "The weather in Da Nang in autumn is usually very cool and comfortable.", "The weather in Da Nang is usually very cool and comfortable in autumn."],
  hints: ["autumn / fall: mùa thu", "pleasant (adj): dễ chịu"],
  note: "Trạng từ tần suất usually đứng sau tobe is."
}, {
  id: "cd-14",
  category: "informal_email",
  categoryLabel: "Email thân mật",
  vn: "Bạn nên mang theo quần áo mỏng nhẹ và một đôi giày đi bộ thoải mái.",
  en: "You should bring light clothes and a pair of comfortable walking shoes.",
  accepted: ["You should pack light clothes and a pair of comfortable walking shoes.", "You should bring some light clothes and a pair of comfortable walking shoes.", "You should pack some light clothes and a pair of comfortable walking shoes.", "You should bring light clothes and comfortable walking shoes.", "You should pack light clothes and comfortable walking shoes."],
  hints: ["light clothes: quần áo mỏng nhẹ", "comfortable (adj): thoải mái"],
  note: "Sau should luôn là động từ nguyên mẫu (bring/pack)."
}, {
  id: "cd-15",
  category: "informal_email",
  categoryLabel: "Email thân mật",
  vn: "Có rất nhiều địa điểm du lịch nổi tiếng gần khu vực trung tâm thành phố.",
  en: "There are many famous tourist attractions near the city center.",
  accepted: ["There are a lot of famous tourist attractions near the city center.", "There are lots of famous tourist attractions near the city center.", "There are many famous tourist spots near the city center.", "There are a lot of famous tourist spots near the city center.", "There are many famous tourist attractions near the downtown area."],
  hints: ["tourist attraction (n): địa điểm du lịch"],
  note: "attractions là số nhiều nên dùng There are."
}, {
  id: "cd-16",
  category: "informal_email",
  categoryLabel: "Email thân mật",
  vn: "Chúng ta có thể thưởng thức nhiều món ăn truyền thống ngon miệng ở chợ đêm.",
  en: "We can enjoy many delicious traditional dishes at the night market.",
  accepted: ["We can enjoy many delicious traditional dishes in the night market.", "We can enjoy a lot of delicious traditional dishes at the night market.", "We can try many delicious traditional dishes at the night market.", "We can enjoy many tasty traditional dishes at the night market.", "We can enjoy a lot of tasty traditional dishes at the night market.", "We can enjoy many delicious traditional foods at the night market."],
  hints: ["traditional (adj): truyền thống", "dish (n): món ăn"],
  note: "Tính từ cảm nhận (delicious) đứng trước tính từ loại (traditional)."
}, {
  id: "cd-17",
  category: "informal_email",
  categoryLabel: "Email thân mật",
  vn: "Mình muốn mời bạn đến dự bữa tiệc sinh nhật của mình vào tối Chủ nhật tuần này.",
  en: "I would like to invite you to my birthday party this Sunday evening.",
  accepted: ["I want to invite you to my birthday party this Sunday evening.", "I would like to invite you to my birthday party on Sunday evening.", "I would like to invite you to my birthday party this Sunday night.", "I want to invite you to my birthday party this Sunday night."],
  hints: ["invite (v): mời"],
  note: "Trước this/next/last + thứ không cần dùng giới từ on."
}, {
  id: "cd-18",
  category: "informal_email",
  categoryLabel: "Email thân mật",
  vn: "Mình rất mong sớm nhận được hồi âm từ bạn.",
  en: "I really look forward to hearing from you soon.",
  accepted: ["I am really looking forward to hearing from you soon.", "I look forward to hearing from you soon.", "I am looking forward to hearing from you soon."],
  hints: ["look forward to + V-ing: mong chờ"],
  note: "to ở đây là giới từ nên động từ theo sau thêm -ing (hearing)."
},
// Email trang trọng (8)
{
  id: "cd-19",
  category: "formal_email",
  categoryLabel: "Email trang trọng",
  vn: "Tôi viết email này để hỏi một số thông tin về khóa học giao tiếp tiếng Anh.",
  en: "I am writing this email to ask for some information about the English communication course.",
  accepted: ["I am writing to ask for some information about the English communication course.", "I am writing this email to ask for information about the English communication course.", "I am writing this email to get some information about the English communication course.", "I am writing this email to inquire about the English communication course.", "I am writing to inquire about the English communication course."],
  hints: ["ask for: hỏi xin", "communication course: khóa học giao tiếp"],
  note: "information là danh từ không đếm được nên không có -s."
}, {
  id: "cd-20",
  category: "formal_email",
  categoryLabel: "Email trang trọng",
  vn: "Tôi muốn đăng ký một lớp học buổi tối cho người mới bắt đầu vào tháng tới.",
  en: "I would like to register for an evening class for beginners next month.",
  accepted: ["I would like to sign up for an evening class for beginners next month.", "I would like to enroll in an evening class for beginners next month.", "Next month, I would like to register for an evening class for beginners.", "I want to register for an evening class for beginners next month."],
  hints: ["register for: đăng ký", "beginner (n): người mới bắt đầu"],
  note: "Dùng mạo từ an trước evening."
}, {
  id: "cd-21",
  category: "formal_email",
  categoryLabel: "Email trang trọng",
  vn: "Bạn vui lòng gửi cho tôi lịch học chi tiết và mức học phí được không?",
  en: "Could you please send me the detailed schedule and the tuition fee?",
  accepted: ["Could you please send me the detailed schedule and tuition fee?", "Could you please send me the detailed schedule and tuition fees?", "Could you please send me the detailed timetable and the tuition fee?", "Could you send me the detailed schedule and the tuition fee, please?", "Can you please send me the detailed schedule and the tuition fee?", "Could you please send the detailed schedule and the tuition fee to me?"],
  hints: ["detailed schedule: lịch học chi tiết", "tuition fee: học phí"],
  note: "Could you please + Vo...? là mẫu câu nhờ vả lịch sự."
}, {
  id: "cd-22",
  category: "formal_email",
  categoryLabel: "Email trang trọng",
  vn: "Tôi viết thư này để phản ánh về chất lượng dịch vụ tại nhà hàng của quý vị tối qua.",
  en: "I am writing this letter to complain about the service quality at your restaurant last night.",
  accepted: ["I am writing to complain about the service quality at your restaurant last night.", "I am writing this letter to complain about the quality of service at your restaurant last night.", "I am writing to complain about the quality of service at your restaurant last night.", "I am writing this email to complain about the service quality at your restaurant last night.", "I am writing this letter to give feedback on the service quality at your restaurant last night.", "I am writing to give feedback on the service quality at your restaurant last night.", "I am writing this letter to give feedback on the quality of service at your restaurant last night."],
  hints: ["complain about: phản ánh về", "service quality: chất lượng dịch vụ"],
  note: "Có thể viết service quality hoặc the quality of service."
}, {
  id: "cd-23",
  category: "formal_email",
  categoryLabel: "Email trang trọng",
  vn: "Hơn nữa, máy điều hòa trong phòng của tôi đã không hoạt động tốt suốt cả đêm.",
  en: "Moreover, the air conditioner in my room did not work properly all night.",
  accepted: ["Moreover, the air conditioner in my room did not work well all night.", "Furthermore, the air conditioner in my room did not work properly all night.", "Furthermore, the air conditioner in my room did not work well all night.", "In addition, the air conditioner in my room did not work properly all night.", "In addition, the air conditioner in my room did not work well all night.", "Moreover, the air conditioner in my room did not work properly throughout the night."],
  hints: ["air conditioner (n): máy điều hòa", "properly (adv): tốt / đúng cách"],
  note: "Từ chuyển ý Moreover, đứng đầu câu cần dấu phẩy."
}, {
  id: "cd-24",
  category: "formal_email",
  categoryLabel: "Email trang trọng",
  vn: "Tuy nhiên, nhân viên lễ tân tại khách sạn lại rất lịch sự và nhiệt tình hỗ trợ.",
  en: "However, the receptionists at the hotel were very polite and helpful.",
  accepted: ["However, the reception staff at the hotel were very polite and helpful.", "However, the front desk staff at the hotel were very polite and helpful.", "However, the receptionist at the hotel was very polite and helpful.", "However, the receptionists at the hotel were very polite and supportive.", "However, the receptionists at the hotel were very polite and enthusiastic.", "However, the reception staff at the hotel were very polite and supportive."],
  hints: ["receptionist (n): nhân viên lễ tân", "polite (adj): lịch sự"],
  note: "However, đứng đầu câu luôn kèm dấu phẩy."
}, {
  id: "cd-25",
  category: "formal_email",
  categoryLabel: "Email trang trọng",
  vn: "Các trang thiết bị cũ trong phòng tập nên được kiểm tra thường xuyên hơn.",
  en: "The old equipment in the gym should be checked more regularly.",
  accepted: ["Old equipment in the gym should be checked more regularly.", "The old equipment in the gym should be checked more often.", "Old equipment in the gym should be checked more often.", "The old equipment in the gym should be checked more frequently.", "The old equipment in the fitness center should be checked more regularly.", "The old equipment in the gym should be inspected more regularly."],
  hints: ["equipment (n): thiết bị", "regularly (adv): thường xuyên"],
  note: "equipment là danh từ không đếm được, không thêm -s."
}, {
  id: "cd-26",
  category: "formal_email",
  categoryLabel: "Email trang trọng",
  vn: "Rất tiếc tôi không thể tham dự buổi hội thảo ngày mai vì một cuộc họp khẩn cấp.",
  en: "Unfortunately, I cannot attend the workshop tomorrow because of an urgent meeting.",
  accepted: ["Unfortunately, I cannot attend tomorrow's workshop because of an urgent meeting.", "Unfortunately, I cannot attend the seminar tomorrow because of an urgent meeting.", "Unfortunately, I cannot join the workshop tomorrow because of an urgent meeting.", "Unfortunately, I cannot attend the workshop tomorrow due to an urgent meeting.", "Regrettably, I cannot attend the workshop tomorrow because of an urgent meeting."],
  hints: ["attend (v): tham dự", "urgent (adj): khẩn cấp"],
  note: "attend đi trực tiếp với tân ngữ (attend the workshop)."
}];
var CAU_DON_FILTER_TABS = [{
  id: "all",
  label: "Tất cả (26)"
}, {
  id: "speaking",
  label: "Speaking (10)"
}, {
  id: "informal_email",
  label: "Email thân mật (8)"
}, {
  id: "formal_email",
  label: "Email trang trọng (8)"
}];

// --- TIÊU ĐỀ SECTION GỌN ---
var CauDonHeading = function CauDonHeading(_ref) {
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

// --- PHẦN 3: THẺ BÀI TẬP ---
var CauDonPracticeCard = function CauDonPracticeCard(_ref2) {
  var item = _ref2.item,
    index = _ref2.index,
    resetTick = _ref2.resetTick,
    onSolvedChange = _ref2.onSolvedChange;
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    answer = _useState2[0],
    setAnswer = _useState2[1];
  var _useState3 = useState("idle"),
    _useState4 = _slicedToArray(_useState3, 2),
    status = _useState4[0],
    setStatus = _useState4[1]; // idle | empty | wrong | correct
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    showHint = _useState6[0],
    setShowHint = _useState6[1];
  var textareaRef = useRef(null);
  useEffect(function () {
    setAnswer("");
    setStatus("idle");
    setShowHint(false);
  }, [resetTick]);
  useEffect(function () {
    var el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + 2 + "px";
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
  return /*#__PURE__*/React.createElement("article", {
    className: "rounded-[10px] border p-4 flex flex-col justify-between transition-colors ".concat(isCorrect ? "border-[#86efac] bg-[#dcfce7]/25" : isWrong ? "border-[#fca5a5] bg-[#fee2e2]/20" : "border-[#e6e3da] bg-[#fdfcfa]")
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] text-[11px] font-bold ".concat(isCorrect ? "bg-[#15803d] text-white" : "bg-[#f0eee8] text-[#475569]")
  }, String(index + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-medium text-[#64748b]"
  }, item.categoryLabel)), /*#__PURE__*/React.createElement("p", {
    className: "text-[14.5px] font-medium text-[#0f172a] leading-relaxed"
  }, item.vn), /*#__PURE__*/React.createElement("textarea", {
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
    placeholder: "Vi\u1EBFt c\xE2u ti\u1EBFng Anh...",
    className: "w-full rounded-[7px] border px-3 py-2 text-sm leading-relaxed outline-none resize-none overflow-hidden transition-colors ".concat(isCorrect ? "border-[#86efac] bg-white text-[#14532d] font-medium" : isWrong ? "border-[#fca5a5] bg-white text-[#7f1d1d] animate-shake" : "border-[#d4d0c5] bg-[#f6f5f1]/60 text-[#0f172a] focus:border-[#2563eb] focus:bg-white")
  }), showHint && /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5 rounded-[7px] bg-[#f0eee8] border border-[#e6e3da] px-3 py-2"
  }, item.hints.map(function (h) {
    return /*#__PURE__*/React.createElement("span", {
      key: h,
      className: "text-xs text-[#475569]"
    }, h);
  }).reduce(function (acc, el, i) {
    return i === 0 ? [el] : [].concat(_toConsumableArray(acc), [/*#__PURE__*/React.createElement("span", {
      key: "sep-".concat(i),
      className: "text-[#94a3b8] text-xs"
    }, "\xB7"), el]);
  }, [])), status === "empty" && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#b45309]"
  }, "Nh\u1EADp c\xE2u tr\u1EA3 l\u1EDDi tr\u01B0\u1EDBc khi ki\u1EC3m tra."), isWrong && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#b91c1c]"
  }, "Ch\u01B0a \u0111\xFAng. Ki\u1EC3m tra l\u1EA1i th\xEC, t\u1EEB lo\u1EA1i v\xE0 tr\u1EADt t\u1EF1 t\u1EEB."), isCorrect && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#14532d] bg-[#dcfce7]/60 border border-[#86efac] rounded-[7px] px-3 py-2 leading-relaxed"
  }, item.note)), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2 mt-3.5 pt-3 border-t border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setShowHint(function (v) {
        return !v;
      });
    },
    className: "text-xs font-medium text-[#64748b] hover:text-[#0f172a] transition-colors"
  }, showHint ? "Ẩn gợi ý" : "Gợi ý"), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, (answer || isCorrect) && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleReset,
    className: "px-2.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#475569] hover:bg-[#f0eee8] text-xs font-medium transition-colors"
  }, "L\xE0m l\u1EA1i"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleCheck,
    disabled: isCorrect,
    className: "px-3.5 py-1.5 rounded-[7px] text-xs font-medium transition-colors ".concat(isCorrect ? "bg-[#15803d] text-white cursor-default" : "bg-[#2563eb] text-white hover:bg-[#1d4ed8]")
  }, isCorrect ? "Đúng" : "Kiểm tra"))));
};

// --- COMPONENT CHÍNH ---
var LessonCauDon = function LessonCauDon() {
  var _useState7 = useState("all"),
    _useState8 = _slicedToArray(_useState7, 2),
    activeFilter = _useState8[0],
    setActiveFilter = _useState8[1];
  var _useState9 = useState(0),
    _useState0 = _slicedToArray(_useState9, 2),
    resetTick = _useState0[0],
    setResetTick = _useState0[1];
  var _useState1 = useState({}),
    _useState10 = _slicedToArray(_useState1, 2),
    solvedMap = _useState10[0],
    setSolvedMap = _useState10[1];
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
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-8 animate-pop w-full text-[#0f172a]"
  }, /*#__PURE__*/React.createElement("header", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 mb-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[6px] bg-[#0f172a] text-white text-[11px] font-bold uppercase tracking-wide"
  }, "C\xE2u"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b] font-medium"
  }, "Speaking & VSTEP Writing Task 1")), /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight"
  }, "C\xE2u \u0110\u01A1n (Simple Sentences)"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-sm text-[#475569]"
  }, "\xD4n g\u1ECDn 8 lo\u1EA1i t\u1EEB, 4 m\u1EABu c\xE2u c\u01A1 b\u1EA3n v\xE0 luy\u1EC7n vi\u1EBFt 26 c\xE2u th\u1EF1c t\u1EBF.")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CauDonHeading, {
    step: "01",
    title: "T\xF3m t\u1EAFt 8 lo\u1EA1i t\u1EEB",
    subtitle: "C\xE1c th\xE0nh ph\u1EA7n gh\xE9p th\xE0nh m\u1ED9t c\xE2u \u0111\u01A1n ho\xE0n ch\u1EC9nh."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-left border-collapse text-sm min-w-[680px]"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "bg-[#f0eee8]/80 border-b border-[#e6e3da] text-[#475569] text-[11.5px] uppercase tracking-wider"
  }, /*#__PURE__*/React.createElement("th", {
    className: "py-3 px-4 font-bold w-40"
  }, "Lo\u1EA1i t\u1EEB"), /*#__PURE__*/React.createElement("th", {
    className: "py-3 px-4 font-bold"
  }, "\u0110i\u1EC3m c\u1EA7n nh\u1EDB"), /*#__PURE__*/React.createElement("th", {
    className: "py-3 px-4 font-bold w-72"
  }, "V\xED d\u1EE5"))), /*#__PURE__*/React.createElement("tbody", {
    className: "divide-y divide-[#e6e3da]"
  }, CAU_DON_WORD_TABLE.map(function (row) {
    return /*#__PURE__*/React.createElement("tr", {
      key: row.num,
      className: "align-top"
    }, /*#__PURE__*/React.createElement("td", {
      className: "py-3 px-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-bold text-[#0f172a]"
    }, row.num, ". ", row.name), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-[#64748b] mt-0.5"
    }, row.role)), /*#__PURE__*/React.createElement("td", {
      className: "py-3 px-4 text-[#475569] leading-relaxed"
    }, row.rule), /*#__PURE__*/React.createElement("td", {
      className: "py-3 px-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[#0f172a] leading-snug"
    }, row.example), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-[#b91c1c] line-through mt-1 opacity-80"
    }, row.avoid)));
  }))))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CauDonHeading, {
    step: "02",
    title: "4 m\u1EABu c\xE2u \u0111\u01A1n c\u01A1 b\u1EA3n",
    subtitle: "M\u1ED7i c\xE2u \u0111\u01A1n ch\u1EC9 c\xF3 1 ch\u1EE7 ng\u1EEF v\xE0 1 \u0111\u1ED9ng t\u1EEB ch\xEDnh chia th\xEC."
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3"
  }, CAU_DON_PATTERNS.map(function (pat) {
    return /*#__PURE__*/React.createElement("div", {
      key: pat.num,
      className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "px-2 py-0.5 rounded-[5px] bg-[#f0eee8] text-[#0f172a] text-[11px] font-bold"
    }, pat.num), /*#__PURE__*/React.createElement("h3", {
      className: "font-bold text-[15px] text-[#0f172a]"
    }, pat.title)), /*#__PURE__*/React.createElement("div", {
      className: "font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1.5 inline-block mb-2.5"
    }, pat.formula), /*#__PURE__*/React.createElement("p", {
      className: "text-sm text-[#475569] leading-relaxed"
    }, pat.desc)), /*#__PURE__*/React.createElement("p", {
      className: "mt-3 pt-2.5 border-t border-[#e6e3da] text-sm text-[#0f172a]"
    }, pat.example));
  }))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CauDonHeading, {
    step: "03",
    title: "Luy\u1EC7n vi\u1EBFt c\xE2u \u0111\u01A1n (26 c\xE2u)",
    subtitle: "T\u1EF1 d\u1ECBch tr\u01B0\u1EDBc; ch\u1EC9 b\u1EA5m G\u1EE3i \xFD khi qu\xEAn t\u1EEB v\u1EF1ng kh\xF3."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-3.5 border-b border-[#e6e3da] bg-[#f0eee8]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, CAU_DON_FILTER_TABS.map(function (tab) {
    return /*#__PURE__*/React.createElement("button", {
      key: tab.id,
      type: "button",
      onClick: function onClick() {
        return setActiveFilter(tab.id);
      },
      className: "px-3 py-1.5 rounded-[7px] border text-xs font-semibold transition-colors ".concat(activeFilter === tab.id ? "bg-[#0f172a] text-white border-[#0f172a]" : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]")
    }, tab.label);
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-[#15803d] bg-[#dcfce7] border border-[#86efac] rounded-[7px] px-2.5 py-1.5"
  }, solvedCount, "/", CAU_DON_PRACTICE_ITEMS.length, " \u0111\xFAng"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleResetAll,
    className: "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#0f172a] hover:bg-[#f0eee8] text-xs font-medium transition-colors"
  }, /*#__PURE__*/React.createElement(IconRefresh, {
    size: 13
  }), "L\xE0m l\u1EA1i"))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 grid grid-cols-1 lg:grid-cols-2 gap-3 bg-[#f6f5f1]/60"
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
  })))));
};
