"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
// ==========================================
// BÀI HỌC: MỆNH ĐỀ QUAN HỆ (RELATIVE CLAUSES)
// Tập trung vào who, which, that, where, when, why (mở rộng cho Danh từ đứng trước & mở rộng cho Cả mệnh đề bằng ", which")
// Lộ trình thực hành 2 bước: Bước 1 — Dịch 18 Cụm từ mở rộng -> Bước 2 — Dịch 24 Câu giao tiếp & Speaking
// ==========================================

// ==========================================
// HỆ THỐNG CHUẨN HÓA & CHẤM BÀI DỊCH MỆNH ĐỀ QUAN HỆ
// ==========================================

var mdqhExpandContractions = function mdqhExpandContractions(text) {
  return String(text || "").replace(/[‘’`]/g, "'").replace(/\b(i|you|we|they|he|she)'d\s+really\s+like\b/gi, "$1 would really like").replace(/\b(i|you|we|they|he|she)'d\s+like\b/gi, "$1 would like").replace(/\b([a-z]+)'s\s+(not|very|really|quite|pretty|rather|extremely|always|also|still|far|close|near|low|fresh|good|bad|busy|a|an|the|more|less)\b/gi, "$1 is $2").replace(/\bi'm\b/gi, "i am").replace(/\bi'll\b/gi, "i will").replace(/\bi've\b/gi, "i have").replace(/\byou're\b/gi, "you are").replace(/\byou'll\b/gi, "you will").replace(/\byou've\b/gi, "you have").replace(/\bwe're\b/gi, "we are").replace(/\bwe'll\b/gi, "we will").replace(/\bwe've\b/gi, "we have").replace(/\bthey're\b/gi, "they are").replace(/\bthey'll\b/gi, "they will").replace(/\bthey've\b/gi, "they have").replace(/\bhe's\b/gi, "he is").replace(/\bshe's\b/gi, "she is").replace(/\bit's\b/gi, "it is").replace(/\bthere's\b/gi, "there is").replace(/\bthat's\b/gi, "that is").replace(/\bwho's\b/gi, "who is").replace(/\bdon't\b/gi, "do not").replace(/\bdoesn't\b/gi, "does not").replace(/\bdidn't\b/gi, "did not").replace(/\bisn't\b/gi, "is not").replace(/\baren't\b/gi, "are not").replace(/\bwasn't\b/gi, "was not").replace(/\bweren't\b/gi, "were not").replace(/\bwon't\b/gi, "will not").replace(/\bcan't\b/gi, "cannot").replace(/\bcouldn't\b/gi, "could not").replace(/\bshouldn't\b/gi, "should not").replace(/\bwouldn't\b/gi, "would not").replace(/\bhaven't\b/gi, "have not").replace(/\bhasn't\b/gi, "has not");
};
var mdqhNormalizeSpelling = function mdqhNormalizeSpelling(text) {
  return mdqhExpandContractions(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\bco-worker(s)?\b/g, "coworker$1").replace(/\bhome\s+town\b/g, "hometown").replace(/\bwork\s+place\b/g, "workplace").replace(/\bcentre\b/g, "center").replace(/\bcosy\b/g, "cozy").replace(/\bhumour\b/g, "humor").replace(/\bfavourite(s)?\b/g, "favorite$1").replace(/\bpractise(d|s)?\b/g, "practice$1").replace(/\bpractising\b/g, "practicing").replace(/\btravelling\b/g, "traveling").replace(/\btravelled\b/g, "traveled").replace(/\bdalat\b/g, "da lat").replace(/\bdanang\b/g, "da nang").replace(/\b1\b/g, "one").replace(/\b2\b/g, "two").replace(/\b3\b/g, "three").replace(/\b4\b/g, "four").replace(/\b5\b/g, "five").replace(/&/g, "and").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
};
var MDQH_ITEM_SYNONYMS = {
  // --- PHRASES (mp-01 -> mp-18) ---
  "mp-01": [[/^those\s+who\b/g, "people who"], [/\bpeople\s+that\b/g, "people who"], [/\blove\s+pets\b/g, "like pets"]],
  "mp-02": [[/^those\s+who\b/g, "people who"], [/\bpeople\s+that\b/g, "people who"]],
  "mp-03": [[/\ba\s+friend\s+that\b/g, "a friend who"], [/\blistens\s+and\s+supports\b/g, "listens to and supports"]],
  "mp-04": [[/\bstudents\s+that\b/g, "students who"], [/\bwho\s+just\s+graduated\b/g, "who have just graduated"], [/\bfrom\s+college\b/g, "from university"]],
  "mp-05": [[/\byoung\s+people\s+that\b/g, "young people who"], [/\byoung\s+people\s+working\b/g, "young people who work"], [/\bin\s+(the\s+tech\s+industry|the\s+technology\s+industry|technology|tech)\b/g, "in the technology sector"]],
  "mp-06": [[/\ba\s+teacher\s+that\b/g, "a teacher who"], [/\ba\s+teacher\s+with\b/g, "a teacher who has"], [/\b(lots\s+of|much|many\s+years\s+of)\b/g, "a lot of"]],
  "mp-07": [[/\bwith\s+high\s+ranking\b/g, "with a high ranking"], [/\b(that|which)\s+has\s+a?\s*high\s+ranking\b/g, "with a high ranking"]],
  "mp-08": [[/\ba\s+job\s+which\b/g, "a job that"], [/\b(brings|provides|gives)\b/g, "offers"], [/\ba\s+job\s+with\s+a\s+stable\s+income\b/g, "a job that offers a stable income"], [/\bsteady\s+income\b/g, "stable income"]],
  "mp-09": [[/\bactivities\s+which\b/g, "activities that"], [/\brelieve\s+stress\b/g, "reduce stress"]],
  "mp-10": [[/\ba\s+flat\b/g, "an apartment"], [/\b(that|which)\s+has\b/g, "with"], [/\blarge\s+balcony\b/g, "big balcony"], [/\b(lots\s+of|plenty\s+of)\s+natural\s+light\b/g, "a lot of natural light"]],
  "mp-11": [[/\ban\s+application\b/g, "an app"], [/\ban\s+app\s+which\b/g, "an app that"], [/\bstudy\s+english\s+vocabulary\b/g, "learn english vocabulary"]],
  "mp-12": [[/\bfilms\b/g, "movies"], [/\bmovies\s+which\s+are\b/g, "movies that are"], [/\bmovies\s+based\b/g, "movies that are based"], [/\breal\s+stories\b/g, "true stories"]],
  "mp-13": [[/\ba\s+quiet\s+cafe\b/g, "a quiet coffee shop"], [/\bconcentrate\s+on\b/g, "focus on"], [/\bmy\s+studies\b/g, "studying"], [/\bwhere\s+i\s+can\s+study\s+quietly\b/g, "where i can focus on studying"]],
  "mp-14": [[/\bcoastal\s+town\b/g, "coastal city"]],
  "mp-15": [[/\bi\s+got\b/g, "i received"], [/\bcollege\b/g, "university"], [/\buniversity\s+entrance\s+exam\b/g, "university exam"]],
  "mp-16": [[/^the\s+days\s+when\b/g, "days when"], [/\bgets\s+cold\b/g, "becomes cold"]],
  "mp-17": [[/\bprimary\s+reason\b/g, "main reason"], [/\bchose\s+this\s+major\b/g, "chose to study this major"]],
  "mp-18": [[/^a\s+reason\s+why\b/g, "one reason why"], [/\b(like|love)\s+working\b/g, "prefer working"], [/\bprefer\s+to\s+work\b/g, "prefer working"], [/\bworking\s+from\s+home\b/g, "working remotely"]],
  // --- SENTENCES (ms-01 -> ms-24) ---
  "ms-01": [[/\bpeople\s+that\b/g, "people who"], [/\blove\s+pets\b/g, "like pets"], [/\boften\b/g, "usually"], [/\band\s+care\s+about\s+others\b/g, "and caring towards others"], [/\bcaring\s+to\s+others\b/g, "caring towards others"]],
  "ms-02": [[/^(working\s+remotely|working\s+from\s+home)\b/g, "remote work"], [/\b(very|really)\s+suitable\b/g, "extremely suitable"], [/\bpeople\s+that\b/g, "people who"], [/\bfar\s+from\b/g, "far away from"]],
  "ms-03": [[/\bpeople\s+that\b/g, "people who"], [/\bkeep\s+calm\b/g, "stay calm"], [/\bwhen\s+they\s+face\b/g, "when facing"], [/\b(under|when\s+facing)\s+(great|heavy|a\s+lot\s+of|high)\s+pressure\b/g, "when facing high pressure"]],
  "ms-04": [[/\ba\s+best\s+friend\b/g, "a close friend"], [/\bfriend\s+that\b/g, "friend who"], [/\bready\s+to\s+listen\b/g, "willing to listen"], [/\bhelpful\s+advice\b/g, "useful advice"]],
  "ms-05": [[/^my\s+older\s+sister\b/g, "my sister"], [/\bthe\s+type\s+of\s+person\b/g, "the kind of person"], [/\bperson\s+that\b/g, "person who"], [/\breally\s+(likes|enjoys)\b/g, "really loves"], [/\blocal\s+cuisine\b/g, "local food"]],
  "ms-06": [[/^nowadays\s+companies\b/g, "companies nowadays"], [/\boften\b/g, "usually"], [/\bprefer\s+hiring\b/g, "prefer to hire"], [/\bapplicants\b/g, "candidates"], [/\bcandidates\s+(that\s+have|with)\b/g, "candidates who have"]],
  "ms-07": [[/\bworking\s+hard\b/g, "studying hard"], [/\bto\s+(enter|pass\s+the\s+entrance\s+exam\s+to)\b/g, "to get into"], [/\bwith\s+high\s+ranking\b/g, "with a high ranking"], [/\b(that|which)\s+has\s+a?\s*high\s+ranking\b/g, "with a high ranking"]],
  "ms-08": [[/\ba\s+documentary\s+film\b/g, "a documentary"], [/\bdocumentary\s+which\b/g, "documentary that"], [/\btotally\s+changed\b/g, "completely changed"], [/\bmy\s+view\s+on\s+life\b/g, "my perspective on life"]],
  "ms-09": [[/\ban\s+application\b/g, "an app"], [/\bapp\s+which\b/g, "app that"], [/\bmy\s+english\s+pronunciation\b/g, "english pronunciation"]],
  "ms-10": [[/^riding\s+a\s+bike\b/g, "cycling"], [/\bhabit\s+which\b/g, "habit that"], [/\bimprove\s+my\s+physical\s+and\s+mental\s+health\b/g, "improve both my physical and mental health"], [/\bboth\s+physical\s+and\s+mental\s+health\b/g, "both my physical and mental health"]],
  "ms-11": [[/^i\s+just\s+bought\b/g, "i have just bought"], [/\blaptop\s+(which\s+has|with)\b/g, "laptop that has"], [/\bhas\s+impressive\s+battery\s+life\b/g, "has an impressive battery life"]],
  "ms-12": [[/^the\s+coat\b/g, "the jacket"], [/\bjacket\s+(which\s+my|my)\b/g, "jacket that my"], [/\bmother\b/g, "mom"], [/\bfor\s+my\s+birthday\b/g, "on my birthday"]],
  "ms-13": [[/\bsmall\s+cafe\b/g, "small coffee shop"], [/\boften\b/g, "usually"], [/\bgo\s+to\s+study\b/g, "come to study"]],
  "ms-14": [[/\bmove\s+to\s+live\s+in\b/g, "move to"], [/\ba\s+city\s+(that|which)\s+has\b/g, "a city where there are"], [/\ba\s+lot\s+of\s+green\s+spaces\b/g, "many green spaces"], [/\bpublic\s+transportation\b/g, "public transport"]],
  "ms-15": [[/\ban\s+ideal\s+place\b/g, "the ideal place"], [/\bplace\s+that\s+i\s+always\s+go\s+to\b/g, "place where i always go"], [/\bwhen\s+i\s+want\b/g, "whenever i want"], [/\bescape\s+from\b/g, "get away from"]],
  "ms-16": [[/\bthe\s+time\s+of\s+the\s+day\b/g, "the time of day"], [/\bmost\s+awake\b/g, "most alert"]],
  "ms-17": [[/\bthe\s+day\s+that\s+i\b/g, "the day when i"], [/\bgot\s+the\s+admission\b/g, "received the admission"], [/\bacceptance\s+letter\b/g, "admission letter"]],
  "ms-18": [[/\b(love|enjoy)\s+cooking\b/g, "like cooking"], [/\bis\s+because\s+i\s+can\b/g, "is that i can"], [/\bthe\s+quality\s+of\s+the\s+ingredients\b/g, "the quality of ingredients"]],
  "ms-19": [[/^currently\s+i\s+(share|am\s+sharing)\b/g, "i am currently sharing"], [/^i\s+currently\s+share\b/g, "i am currently sharing"], [/\ba\s+flat\b/g, "an apartment"], [/\ba\s+college\s+friend\b/g, "a university friend"], [/\bsave\s+a\s+lot\s+on\s+rent\b/g, "save a lot of money on rent"]],
  "ms-20": [[/\bsleep\s+enough\b/g, "get enough sleep"], [/\bstay\s+awake\s+and\s+focused\b/g, "stay alert and focused"]],
  "ms-21": [[/\bstaff\b/g, "employees"], [/\bwork\s+from\s+home\s+flexibly\b/g, "work flexibly from home"], [/\bvery\s+satisfied\b/g, "very happy"]],
  "ms-22": [[/\bthe\s+habit\s+of\b/g, "a habit of"], [/\b(browse|use|check)\s+their\s+phones\b/g, "scroll through their phones"], [/\bbadly\s+affects\b/g, "negatively affects"]],
  "ms-23": [[/\balmost\s+four\s+hours\b/g, "nearly four hours"], [/\bpretty\s+tired\b/g, "quite tired"], [/\bquite\s+exhausted\b/g, "quite tired"]],
  "ms-24": [[/^my\s+brother\b/g, "my older brother"], [/\bfor\s+the\s+last\s+year\b/g, "for the past year"], [/\bwhich\s+(has\s+made|made|helps|has\s+helped)\s+him\b/g, "which makes him"], [/\ba\s+lot\s+more\s+confident\b/g, "much more confident"], [/\bin\s+job\s+interviews\b/g, "in interviews"]]
};
var mdqhNormalizeForItem = function mdqhNormalizeForItem(text, itemId) {
  var norm = mdqhNormalizeSpelling(text);
  var rules = MDQH_ITEM_SYNONYMS[itemId] || [];
  var _iterator = _createForOfIteratorHelper(rules),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        pattern = _step$value[0],
        replacement = _step$value[1];
      norm = norm.replace(pattern, replacement);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return norm.replace(/\s+/g, " ").trim();
};
var mdqhIsMatch = function mdqhIsMatch(userAnswer, item) {
  var allAccepted = [item.en].concat(_toConsumableArray(item.accepted || []));
  var normUser = mdqhNormalizeForItem(userAnswer, item.id);
  if (!normUser) return false;
  return allAccepted.some(function (ans) {
    return mdqhNormalizeForItem(ans, item.id) === normUser;
  });
};

// Phát hiện 5 lỗi kinh điển khi học sinh viết Mệnh đề quan hệ
var mdqhDetectErrorType = function mdqhDetectErrorType(rawAnswer) {
  var text = String(rawAnswer || "").trim();
  if (!text) return "none";

  // 1. Dùng ", that" sau dấu phẩy thay vì ", which"
  if (/,\s*that\b/i.test(text)) {
    return "comma_that_error";
  }

  // 2. Dùng "where + Động từ" không có chủ ngữ (where has / where is / where offers)
  if (/\bwhere\s+(is|are|was|were|has|have|had|offers|offer|provides|provide|helps|help|makes|make|brings|bring)\b/i.test(text) && !/\bwhere\s+there\s+(is|are)\b/i.test(text)) {
    return "where_plus_verb_error";
  }

  // 3. Lặp lại "there" trong mệnh đề where hoặc lặp lại "it" ở cuối
  if (/\bwhere\b[^.?!]+\bthere\s*[.?!]?$/i.test(text)) {
    return "redundant_there_or_it";
  }

  // 4. Quên chia số ít sau ", which" (ví dụ: ", which help", ", which make", ", which affect")
  if (/,\s*which\s+(help|make|affect|allow|lead|cause|bring|give)\b/i.test(text)) {
    return "which_plural_verb_error";
  }

  // 5. Dùng nhầm "which" cho người hoặc "who" cho vật
  if (/\b(people|person|friend|friends|students|candidates|applicants|sister|brother|teacher)\s+which\b/i.test(text) || /\b(university|job|app|application|apartment|flat|laptop|movie|movies|documentary|habit|jacket|city|cafe|shop)\s+who\b/i.test(text)) {
    return "wrong_relative_pronoun";
  }
  return "general";
};

// ==========================================
// DỮ LIỆU LÝ THUYẾT: 4 LƯU Ý SỐNG CÒN & 6 TỪ QUAN HỆ TRỌNG TÂM
// ==========================================

var MDQH_CRITICAL_NOTES = [{
  num: "Lưu ý 01",
  title: "Chia động từ sau who / which / that theo Danh từ đứng ngay trước",
  desc: "Danh từ phía trước là số ít (a friend, an app) → Động từ thêm -s/es. Danh từ phía trước là số nhiều (people, activities) → Động từ nguyên mẫu.",
  wrong: "I have a close friend who always listen to me.",
  right: "I have a close friend who always listens to me."
}, {
  num: "Lưu ý 02",
  title: "Phân biệt 'which / that + V' và 'where + S + V' khi nói về Nơi chốn",
  desc: "Sau 'where' bắt buộc là Chủ ngữ + Động từ (ai làm gì ở nơi đó). Nếu theo sau là Động từ (nơi đó có/mang lại cái gì), hãy dùng 'which / that' (hoặc 'with + Cụm DT').",
  wrong: "I want to study at a university where has a high ranking.",
  right: "I want to study at a university that has a high ranking. (hoặc: with a high ranking)"
}, {
  num: "Lưu ý 03",
  title: "Không lặp lại từ 'there / it / them' ở cuối mệnh đề quan hệ",
  desc: "Bản thân từ 'where' đã thay cho 'ở đó (there)' và 'which/that' đã thay cho vật đó rồi, nên tuyệt đối không viết lặp lại ở cuối câu.",
  wrong: "There is a quiet cafe where I usually study there.",
  right: "There is a quiet cafe where I usually study."
}, {
  num: "Lưu ý 04",
  title: "Mở rộng cho cả mệnh đề trước: Dùng ', which + V (số ít)' — Không dùng ', that'",
  desc: "Để nối thêm ý nhận xét '..., điều này giúp/khiến...', ta đặt dấu phẩy rồi dùng 'which' + động từ chia số ít (helps, makes, affects). Tuyệt đối không dùng ', that'.",
  wrong: "I sleep early every night, that help me stay focused.",
  right: "I sleep early every night, which helps me stay focused."
}];
var MDQH_CORE_PATTERNS = [{
  id: "who",
  badge: "1. WHO / THAT • Mở rộng cho Người",
  connector: "N (Người) + who / that + V ...",
  badgeClass: "bg-sky-500/20 text-sky-300 border-sky-400/30",
  formula: ["people / a person / a friend", "who / that", "V (chia theo N trước)"],
  usage: "Bổ sung đặc điểm, hành động hoặc tính cách cho danh từ chỉ người đứng ngay trước (Có thể thay 'who has + N' bằng 'with + N').",
  phraseEx: "<strong class='text-sky-300'>people who like pets</strong> (những người thích thú cưng) • <strong class='text-sky-300'>people who live far away</strong> (những người sống ở xa)",
  sentenceEx: "<strong class='text-sky-300'>People who like pets</strong> are usually very patient and caring towards others."
}, {
  id: "which_that",
  badge: "2. WHICH / THAT (hoặc WITH) • Mở rộng cho Vật & Sự việc",
  connector: "N (Vật) + which / that + V (hoặc with + Cụm DT)",
  badgeClass: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
  formula: ["a university / a job / activities", "which / that + V", "hoặc with + Cụm DT"],
  usage: "Giải thích rõ tính năng, lợi ích hoặc đặc điểm của sự vật. Mẹo cực tự nhiên: 'which/that has + Cụm DT' có thể rút gọn thành 'with + Cụm DT'.",
  phraseEx: "<strong class='text-emerald-300'>a university with a high ranking</strong> (= <strong class='text-emerald-300'>that has a high ranking</strong>: một trường đại học có thứ hạng cao)",
  sentenceEx: "My younger brother is studying hard to get into <strong class='text-emerald-300'>a university with a high ranking</strong>."
}, {
  id: "where",
  badge: "3. WHERE • Mở rộng cho Nơi chốn",
  connector: "N (Nơi chốn) + where + S + V",
  badgeClass: "bg-amber-500/20 text-amber-300 border-amber-400/30",
  formula: ["a cafe / a city / the place", "where", "S + V (Không có 'there')"],
  usage: "Mô tả hoạt động diễn ra bên trong nơi chốn đó — dùng cực nhiều khi nói về Hometown, Favorite Place, School, Accommodation.",
  phraseEx: "<strong class='text-amber-300'>a quiet coffee shop where I can focus on studying</strong> (một quán cà phê yên tĩnh nơi mình có thể tập trung học)",
  sentenceEx: "Near my school, there is <strong class='text-amber-300'>a small coffee shop where students usually come</strong> to study in groups."
}, {
  id: "when",
  badge: "4. WHEN • Mở rộng cho Thời gian",
  connector: "N (Thời gian) + when + S + V",
  badgeClass: "bg-purple-500/20 text-purple-300 border-purple-400/30",
  formula: ["the time / the day / the moment", "when", "S + V"],
  usage: "Nhấn mạnh mốc thời gian hoặc khoảnh khắc đáng nhớ khi một sự việc diễn ra (rất hay dùng trong Speaking Part 1 & Part 2).",
  phraseEx: "<strong class='text-purple-300'>the moment when I received my exam results</strong> (khoảnh khắc khi mình nhận được kết quả thi)",
  sentenceEx: "Early morning is <strong class='text-purple-300'>the time of day when I feel</strong> most alert and productive."
}, {
  id: "why",
  badge: "5. WHY • Mở rộng cho Lý do",
  connector: "the reason / one reason + why + S + V",
  badgeClass: "bg-rose-500/20 text-rose-300 border-rose-400/30",
  formula: ["The main reason / One reason", "why", "S + V"],
  usage: "Đóng khung lý do trang trọng và mạch lạc hơn nhiều so với chỉ dùng 'because' đơn thuần khi mở đầu câu trả lời Speaking.",
  phraseEx: "<strong class='text-rose-300'>one reason why many young people prefer working remotely</strong> (một lý do tại sao nhiều người trẻ thích làm việc từ xa)",
  sentenceEx: "<strong class='text-rose-300'>The biggest reason why I like cooking at home</strong> is that I can control the quality of ingredients."
}, {
  id: "comma_which",
  badge: "6. DẤU PHẨY + WHICH • Mở rộng cho CẢ MỆNH ĐỀ trước",
  connector: "S + V ..., which + V (số ít) ...",
  badgeClass: "bg-cyan-500/20 text-cyan-300 border-cyan-400/30",
  formula: ["Mệnh đề hoàn chỉnh (S + V)", ", which", "helps / makes / affects..."],
  usage: "Bổ sung nhận xét hoặc kết quả cho TOÀN BỘ sự việc ở mệnh đề đứng trước (dịch là: '..., điều này giúp / khiến...').",
  phraseEx: "<strong class='text-cyan-300'>, which helps us save a lot of money</strong> (..., điều này giúp bọn mình tiết kiệm rất nhiều tiền)",
  sentenceEx: "I am currently sharing an apartment with a university friend<strong class='text-cyan-300'>, which helps us</strong> save a lot of money on rent."
}];
var MDQH_PHRASE_FILTER_TABS = [{
  id: "all",
  label: "Tất cả (18 cụm từ)"
}, {
  id: "people",
  label: "Người — who / with (6)"
}, {
  id: "things",
  label: "Vật & Tổ chức — that / which / with (6)"
}, {
  id: "place_time_reason",
  label: "Nơi chốn, Thời gian, Lý do — where / when / why (6)"
}];
var MDQH_SENTENCE_FILTER_TABS = [{
  id: "all",
  label: "Tất cả (24 câu)"
}, {
  id: "people_who",
  label: "Người — who / that (6)"
}, {
  id: "things_which_that",
  label: "Vật — which / that / with (6)"
}, {
  id: "place_time_reason",
  label: "where / when / why (6)"
}, {
  id: "whole_clause_which",
  label: "Mở rộng cả mệnh đề — , which (6)"
}];

// ==========================================
// BƯỚC 1: DỮ LIỆU 18 CỤM DANH TỪ MỞ RỘNG (PHRASE TRANSLATION)
// ==========================================

var MDQH_PHRASE_ITEMS = [
// --- NHÓM A: NGƯỜI (WHO / THAT / WITH) (6 CỤM) ---
{
  id: "mp-01",
  category: "people",
  categoryLabel: "Cụm từ • People (who)",
  focus: "people who + V (số nhiều)",
  vn: "những người thích thú cưng",
  en: "people who like pets",
  accepted: ["people that like pets", "people who love pets", "those who like pets"],
  frame: "people + who / that + like pets",
  hints: ["people: những người (số nhiều)", "who / that: người mà", "like / love pets: thích thú cưng"],
  breakdown: "[Danh từ chính: people] + [Mệnh đề quan hệ: who like pets]",
  note: "Vì 'people' là danh từ số nhiều nên động từ 'like' giữ nguyên mẫu (không thêm -s)."
}, {
  id: "mp-02",
  category: "people",
  categoryLabel: "Cụm từ • People (who)",
  focus: "people who + V + trạng từ nơi chốn",
  vn: "những người sống ở xa",
  en: "people who live far away",
  accepted: ["people that live far away", "those who live far away"],
  frame: "people + who / that + live far away",
  hints: ["people: những người", "who / that: người mà", "live far away: sống ở xa"],
  breakdown: "[Danh từ chính: people] + [Mệnh đề quan hệ: who live far away]",
  note: "Cụm 'people who live far away' có thể đóng vai trò làm Chủ ngữ hoặc Tân ngữ cực gọn trong câu hoàn chỉnh."
}, {
  id: "mp-03",
  category: "people",
  categoryLabel: "Cụm từ • A Person (who)",
  focus: "a friend who + V-s/es (số ít)",
  vn: "một người bạn luôn lắng nghe và ủng hộ mình",
  en: "a friend who always listens to and supports me",
  accepted: ["a friend who always listens and supports me", "a friend that always listens to and supports me", "a friend that always listens and supports me"],
  frame: "a friend + who + always + listens (to) and supports me",
  hints: ["a friend: một người bạn (số ít)", "always: luôn luôn", "listen (listens) to and support (supports) me: lắng nghe và ủng hộ mình"],
  breakdown: "[Danh từ số ít: a friend] + [Mệnh đề quan hệ: who always listens to and supports me]",
  note: "Đi sau 'a friend' (số ít), cả hai động từ 'listens' và 'supports' đều phải chia thêm -s!"
}, {
  id: "mp-04",
  category: "people",
  categoryLabel: "Cụm từ • People (who)",
  focus: "students who + Hiện tại hoàn thành",
  vn: "những sinh viên vừa mới tốt nghiệp đại học",
  en: "students who have just graduated from university",
  accepted: ["students who just graduated from university", "students that have just graduated from university", "students who have just graduated from college"],
  frame: "students + who + have just graduated + from university",
  hints: ["students: những sinh viên", "have just graduated: vừa mới tốt nghiệp", "from university: khỏi trường đại học"],
  breakdown: "[Danh từ chính: students] + [Mệnh đề quan hệ: who have just graduated from university]",
  note: "Động từ 'graduate' luôn đi với giới từ 'from' trước tên trường ('graduate from university')."
}, {
  id: "mp-05",
  category: "people",
  categoryLabel: "Cụm từ • People (who)",
  focus: "young people who + V",
  vn: "những người trẻ làm việc trong lĩnh vực công nghệ",
  en: "young people who work in the technology sector",
  accepted: ["young people who work in the tech industry", "young people who work in technology", "young people who work in tech", "young people working in the technology sector"],
  frame: "young people + who work + in the technology sector / in tech",
  hints: ["young people: những người trẻ", "work in: làm việc trong", "the technology sector / the tech industry: lĩnh vực công nghệ"],
  breakdown: "[Danh từ chính: young people] + [Mệnh đề quan hệ: who work in the technology sector]",
  note: "Bạn có thể viết đầy đủ 'young people who work in...' hoặc rút gọn thành 'young people working in...' đều rất tự nhiên."
}, {
  id: "mp-06",
  category: "people",
  categoryLabel: "Cụm từ • People (who / with)",
  focus: "who has ... = with ...",
  vn: "một giáo viên có nhiều kinh nghiệm giảng dạy",
  en: "a teacher who has a lot of teaching experience",
  accepted: ["a teacher with a lot of teaching experience", "a teacher that has a lot of teaching experience", "a teacher who has lots of teaching experience"],
  frame: "a teacher + who has / with + a lot of teaching experience",
  hints: ["a teacher: một giáo viên", "who has / with: có", "a lot of teaching experience: nhiều kinh nghiệm giảng dạy"],
  breakdown: "[Danh từ chính: a teacher] + [Mở rộng: who has a lot of teaching experience / with a lot of teaching experience]",
  note: "Mẹo cực hay: Khi dịch chữ 'có + Cụm danh từ', ngoài 'who/that has...', bạn có thể dùng giới từ 'with...' ('a teacher with a lot of teaching experience')."
},
// --- NHÓM B: VẬT & TỔ CHỨC (WHICH / THAT / WITH) (6 CỤM) ---
{
  id: "mp-07",
  category: "things",
  categoryLabel: "Cụm từ • Organization (with / that)",
  focus: "with + Cụm DT = that/which has + Cụm DT",
  vn: "một trường đại học có thứ hạng cao",
  en: "a university with a high ranking",
  accepted: ["a university with high ranking", "a university that has a high ranking", "a university which has a high ranking", "a university that has high ranking"],
  frame: "a university + with (a) high ranking / that has a high ranking",
  hints: ["a university: một trường đại học (dùng 'a' vì phát âm là /ˌjuː.../)", "with (a) high ranking / that has a high ranking: có thứ hạng cao"],
  breakdown: "[Danh từ chính: a university] + [Cụm mở rộng: with a high ranking / that has a high ranking]",
  note: "Trong tiếng Anh tự nhiên, 'a university with a high ranking' và 'a university that has a high ranking' hoàn toàn tương đương nhau!"
}, {
  id: "mp-08",
  category: "things",
  categoryLabel: "Cụm từ • Work (that / which)",
  focus: "a job that/which + V-s",
  vn: "một công việc mang lại thu nhập ổn định",
  en: "a job that offers a stable income",
  accepted: ["a job which offers a stable income", "a job that brings a stable income", "a job that provides a stable income", "a job with a stable income"],
  frame: "a job + that / which + offers / brings + a stable income",
  hints: ["a job: một công việc", "that / which offers (brings): mang lại", "a stable income: một mức thu nhập ổn định"],
  breakdown: "[Danh từ chính: a job] + [Mệnh đề quan hệ: that offers a stable income]",
  note: "Vì 'a job' là danh từ đếm được số ít nên động từ theo sau 'that/which' phải thêm -s ('offers / brings / provides')."
}, {
  id: "mp-09",
  category: "things",
  categoryLabel: "Cụm từ • Lifestyle (that / which)",
  focus: "activities that/which + V (số nhiều)",
  vn: "những hoạt động giúp mình giảm căng thẳng",
  en: "activities that help me reduce stress",
  accepted: ["activities which help me reduce stress", "activities that help me relieve stress", "activities which help me relieve stress"],
  frame: "activities + that / which + help me + reduce / relieve stress",
  hints: ["activities: những hoạt động (số nhiều)", "that / which help me: giúp mình", "reduce / relieve stress: giảm căng thẳng"],
  breakdown: "[Danh từ số nhiều: activities] + [Mệnh đề quan hệ: that help me reduce stress]",
  note: "Danh từ 'activities' ở dạng số nhiều nên động từ 'help' giữ nguyên mẫu, và theo sau là 'help me + Vo (reduce)'."
}, {
  id: "mp-10",
  category: "things",
  categoryLabel: "Cụm từ • Accommodation (with / that)",
  focus: "an apartment with / that has ...",
  vn: "một căn hộ có ban công rộng và nhiều ánh sáng tự nhiên",
  en: "an apartment with a big balcony and a lot of natural light",
  accepted: ["an apartment that has a big balcony and a lot of natural light", "an apartment which has a big balcony and a lot of natural light", "an apartment with a large balcony and a lot of natural light", "a flat with a big balcony and a lot of natural light"],
  frame: "an apartment + with / that has + a big balcony and a lot of natural light",
  hints: ["an apartment / a flat: một căn hộ", "with / that has: có", "a big / large balcony: một ban công rộng", "a lot of natural light: nhiều ánh sáng tự nhiên"],
  breakdown: "[Danh từ chính: an apartment] + [Mở rộng: with / that has a big balcony and a lot of natural light]",
  note: "Cụm danh từ mở rộng này cực kỳ hữu ích khi miêu tả ngôi nhà mơ ước trong IELTS / VSTEP Speaking."
}, {
  id: "mp-11",
  category: "things",
  categoryLabel: "Cụm từ • Technology (that / which)",
  focus: "an app that/which + helps me + Vo",
  vn: "một ứng dụng giúp mình học từ vựng tiếng Anh mỗi ngày",
  en: "an app that helps me learn English vocabulary every day",
  accepted: ["an app which helps me learn English vocabulary every day", "an application that helps me learn English vocabulary every day", "an application which helps me learn English vocabulary every day"],
  frame: "an app + that / which + helps me learn + English vocabulary + every day",
  hints: ["an app / application: một ứng dụng", "that / which helps me learn: giúp mình học", "English vocabulary: từ vựng tiếng Anh"],
  breakdown: "[Danh từ số ít: an app] + [Mệnh đề quan hệ: that helps me learn English vocabulary every day]",
  note: "Lưu ý 'vocabulary' là danh từ không đếm được (không thêm -s), và 'helps' chia số ít theo 'an app'."
}, {
  id: "mp-12",
  category: "things",
  categoryLabel: "Cụm từ • Entertainment (that / which)",
  focus: "movies that/which are based on ...",
  vn: "những bộ phim dựa trên các câu chuyện có thật",
  en: "movies that are based on true stories",
  accepted: ["movies which are based on true stories", "movies based on true stories", "films that are based on true stories", "films which are based on true stories"],
  frame: "movies + that / which are based on + true stories",
  hints: ["movies / films: những bộ phim", "that / which are based on: dựa trên", "true stories: các câu chuyện có thật"],
  breakdown: "[Danh từ chính: movies] + [Mệnh đề quan hệ: that are based on true stories]",
  note: "Cấu trúc 'be based on + Danh từ' (dựa trên cái gì) đi trong mệnh đề quan hệ 'movies that are based on...' hoặc rút gọn 'movies based on...'."
},
// --- NHÓM C: NƠI CHỐN, THỜI GIAN & LÝ DO (WHERE / WHEN / WHY) (6 CỤM) ---
{
  id: "mp-13",
  category: "place_time_reason",
  categoryLabel: "Cụm từ • Place (where)",
  focus: "Place + where + S + V",
  vn: "một quán cà phê yên tĩnh nơi mình có thể tập trung học bài",
  en: "a quiet coffee shop where I can focus on studying",
  accepted: ["a quiet cafe where I can focus on studying", "a quiet coffee shop where I can concentrate on studying", "a quiet coffee shop where I can study quietly", "a quiet cafe where I can concentrate on my studies"],
  frame: "a quiet coffee shop + where + I can focus on studying",
  hints: ["a quiet coffee shop / cafe: một quán cà phê yên tĩnh", "where: nơi mà (+ S + V)", "focus / concentrate on studying: tập trung học bài"],
  breakdown: "[Danh từ nơi chốn: a quiet coffee shop] + [Mệnh đề where: where I can focus on studying]",
  note: "Sau 'where' là một mệnh đề đầy đủ 'I can focus on studying' và không lặp lại từ 'there' ở cuối."
}, {
  id: "mp-14",
  category: "place_time_reason",
  categoryLabel: "Cụm từ • Place (where)",
  focus: "a coastal city where + S + V",
  vn: "một thành phố ven biển nơi không khí luôn trong lành và mát mẻ",
  en: "a coastal city where the air is always fresh and cool",
  accepted: ["a coastal town where the air is always fresh and cool"],
  frame: "a coastal city + where + the air is always fresh and cool",
  hints: ["a coastal city: một thành phố ven biển", "where: nơi mà", "the air is always fresh and cool: không khí luôn trong lành và mát mẻ"],
  breakdown: "[Danh từ nơi chốn: a coastal city] + [Mệnh đề where: where the air is always fresh and cool]",
  note: "Chủ ngữ trong mệnh đề sau 'where' là 'the air' (không khí - không đếm được) nên đi với động từ tobe 'is'."
}, {
  id: "mp-15",
  category: "place_time_reason",
  categoryLabel: "Cụm từ • Time (when)",
  focus: "the moment when + S + V2/ed",
  vn: "khoảnh khắc khi mình nhận được kết quả kỳ thi đại học",
  en: "the moment when I received my university exam results",
  accepted: ["the moment when I got my university exam results", "the moment when I received my university entrance exam results"],
  frame: "the moment + when + I received + my university exam results",
  hints: ["the moment: khoảnh khắc", "when: khi mà", "receive (received) / get (got): nhận được", "my university exam results: kết quả kỳ thi đại học của mình"],
  breakdown: "[Danh từ thời gian: the moment] + [Mệnh đề when: when I received my university exam results]",
  note: "Khi nói về một khoảnh khắc cụ thể đã xác định, ta dùng mạo từ 'the' ('the moment when...')."
}, {
  id: "mp-16",
  category: "place_time_reason",
  categoryLabel: "Cụm từ • Time (when)",
  focus: "days when + S + V",
  vn: "những ngày khi thời tiết trở nên lạnh và mưa nhiều",
  en: "days when the weather becomes cold and rainy",
  accepted: ["the days when the weather becomes cold and rainy", "days when the weather gets cold and rainy"],
  frame: "(the) days + when + the weather + becomes / gets + cold and rainy",
  hints: ["days: những ngày", "when: khi mà", "become / get cold and rainy: trở nên lạnh và mưa nhiều"],
  breakdown: "[Danh từ thời gian: days] + [Mệnh đề when: when the weather becomes cold and rainy]",
  note: "Sau động từ liên kết 'becomes / gets', ta dùng tính từ 'cold and rainy' để miêu tả thời tiết."
}, {
  id: "mp-17",
  category: "place_time_reason",
  categoryLabel: "Cụm từ • Reason (why)",
  focus: "the main reason why + S + V",
  vn: "lý do chính tại sao mình chọn theo học chuyên ngành này",
  en: "the main reason why I chose to study this major",
  accepted: ["the main reason why I chose this major", "the primary reason why I chose to study this major"],
  frame: "the main reason + why + I chose (to study) this major",
  hints: ["the main / primary reason: lý do chính", "why: tại sao", "choose (quá khứ: chose) to study this major: chọn theo học chuyên ngành này"],
  breakdown: "[Danh từ lý do: the main reason] + [Mệnh đề why: why I chose to study this major]",
  note: "Vì việc chọn chuyên ngành đã diễn ra trong quá khứ nên động từ 'choose' được chia ở Quá khứ đơn là 'chose'."
}, {
  id: "mp-18",
  category: "place_time_reason",
  categoryLabel: "Cụm từ • Reason (why)",
  focus: "one reason why + S + V",
  vn: "một lý do tại sao nhiều người trẻ thích làm việc từ xa",
  en: "one reason why many young people prefer working remotely",
  accepted: ["a reason why many young people prefer working remotely", "one reason why many young people like working remotely", "one reason why many young people prefer to work remotely", "one reason why many young people prefer working from home"],
  frame: "one reason + why + many young people + prefer working remotely",
  hints: ["one reason why: một lý do tại sao", "many young people: nhiều người trẻ", "prefer / like working remotely: thích làm việc từ xa"],
  breakdown: "[Danh từ lý do: one reason] + [Mệnh đề why: why many young people prefer working remotely]",
  note: "Cụm 'One reason why S + V' là phần Chủ ngữ hoàn hảo để mở đầu câu giải thích trong IELTS / VSTEP Speaking Part 3."
}];

// ==========================================
// BƯỚC 2: DỮ LIỆU 24 CÂU HOÀN CHỈNH TRONG GIAO TIẾP & SPEAKING
// ==========================================

var MDQH_SENTENCE_ITEMS = [
// --- NHÓM 1: MỞ RỘNG DANH TỪ CHỈ NGƯỜI VỚI WHO / THAT (6 CÂU) ---
{
  id: "ms-01",
  category: "people_who",
  categoryLabel: "Speaking • Pets & Personality",
  focus: "Cụm People who ... làm Chủ ngữ",
  isTrap: false,
  vn: "Những người thích thú cưng thường rất kiên nhẫn và biết quan tâm đến người khác.",
  en: "People who like pets are usually very patient and caring towards others.",
  accepted: ["People that like pets are usually very patient and caring towards others.", "People who love pets are usually very patient and caring towards others.", "People who like pets are usually very patient and care about others."],
  frame: "People who like pets + are usually + very patient and caring towards others",
  hints: ["People who like pets: những người thích thú cưng (Cụm chủ ngữ từ Bước 1!)", "patient: kiên nhẫn", "caring towards others / care about others: biết quan tâm đến người khác"],
  breakdown: "[Chủ ngữ mở rộng: People who like pets] + [Động từ chính: are usually] + [Bổ ngữ: very patient and caring towards others]",
  note: "Bạn thấy không: Lấy ngay cụm 'People who like pets' ở Bước 1 đặt làm Chủ ngữ, rồi thêm 'are usually...' là thành một câu phức cực chuẩn!"
}, {
  id: "ms-02",
  category: "people_who",
  categoryLabel: "Speaking • Work Style",
  focus: "Cụm people who ... làm Tân ngữ",
  isTrap: false,
  vn: "Công việc từ xa cực kỳ phù hợp với những người sống ở xa trung tâm thành phố.",
  en: "Remote work is extremely suitable for people who live far away from the city center.",
  accepted: ["Remote work is very suitable for people who live far away from the city center.", "Working remotely is extremely suitable for people who live far away from the city center.", "Remote work is extremely suitable for people who live far from the city center."],
  frame: "Remote work + is extremely suitable for + people who live far (away) from the city center",
  hints: ["Remote work / Working remotely: công việc từ xa", "be suitable for: phù hợp với", "people who live far away from the city center: những người sống ở xa trung tâm thành phố"],
  breakdown: "[Mệnh đề chính: Remote work is extremely suitable for people] + [Mệnh đề quan hệ: who live far away from the city center]",
  note: "Ở câu này, cụm 'people who live far away...' đứng sau giới từ 'for' để mở rộng nghĩa cho tân ngữ 'people'."
}, {
  id: "ms-03",
  category: "people_who",
  categoryLabel: "Speaking • People We Admire",
  focus: "people who can + Vo",
  isTrap: false,
  vn: "Mình thật sự ngưỡng mộ những người có thể giữ bình tĩnh khi đối mặt với áp lực lớn.",
  en: "I really admire people who can stay calm when facing high pressure.",
  accepted: ["I really admire people who can keep calm when facing high pressure.", "I really admire people who can stay calm under high pressure.", "I really admire people who can stay calm when facing a lot of pressure."],
  frame: "I really admire + people who can stay calm + when facing / under high pressure",
  hints: ["really admire: thật sự ngưỡng mộ", "people who can stay / keep calm: những người có thể giữ bình tĩnh", "when facing / under high pressure: khi đối mặt với áp lực lớn"],
  breakdown: "[Mệnh đề chính: I really admire people] + [Mệnh đề quan hệ: who can stay calm when facing high pressure]",
  note: "Khung 'I really admire people who...' là mẫu câu tuyệt vời để miêu tả người bạn ngưỡng mộ trong Speaking Part 2."
}, {
  id: "ms-04",
  category: "people_who",
  categoryLabel: "Speaking • Close Friends",
  focus: "Bẫy chia động từ số ít sau a close friend who",
  isTrap: true,
  vn: "Mình có một người bạn thân luôn sẵn sàng lắng nghe và cho mình những lời khuyên hữu ích.",
  en: "I have a close friend who is always willing to listen and give me useful advice.",
  accepted: ["I have a close friend who is always ready to listen and give me useful advice.", "I have a best friend who is always willing to listen and give me useful advice.", "I have a close friend who is always willing to listen and give me helpful advice."],
  frame: "I have a close friend + who is always willing to + listen and give me useful advice",
  hints: ["a close / best friend: một người bạn thân", "who is always willing / ready to: người mà luôn sẵn sàng (nhớ dùng 'is'!)", "give me useful / helpful advice: cho mình những lời khuyên hữu ích"],
  breakdown: "[Mệnh đề chính: I have a close friend] + [Mệnh đề quan hệ: who is always willing to listen and give me useful advice]",
  note: "Lưu ý 2 điểm: 'a close friend' là số ít nên đi với 'who is'; và 'advice' là danh từ không đếm được (không thêm -s, không dùng 'an advice')."
}, {
  id: "ms-05",
  category: "people_who",
  categoryLabel: "Speaking • Family & Travel",
  focus: "the kind of person who + V-s",
  isTrap: false,
  vn: "Chị gái mình là kiểu người rất thích khám phá những nền văn hóa mới và ẩm thực địa phương.",
  en: "My sister is the kind of person who really loves exploring new cultures and local food.",
  accepted: ["My older sister is the kind of person who really loves exploring new cultures and local food.", "My sister is the type of person who really loves exploring new cultures and local food.", "My sister is the kind of person who really enjoys exploring new cultures and local food."],
  frame: "My sister is + the kind of person who + really loves exploring + new cultures and local food",
  hints: ["the kind / type of person who: kiểu người mà...", "really love (loves) / enjoy (enjoys) exploring: rất thích khám phá", "new cultures and local food: những nền văn hóa mới và ẩm thực địa phương"],
  breakdown: "[Mệnh đề chính: My sister is the kind of person] + [Mệnh đề quan hệ: who really loves exploring new cultures and local food]",
  note: "Cấu trúc 'is the kind of person who + V-s/es' giúp bạn miêu tả tính cách của bản thân hoặc người thân cực kỳ tự nhiên trong Speaking."
}, {
  id: "ms-06",
  category: "people_who",
  categoryLabel: "Speaking • Career & Skills",
  focus: "candidates who have / with ...",
  isTrap: false,
  vn: "Các công ty hiện nay thường ưu tiên tuyển dụng những ứng viên có kỹ năng giao tiếp tiếng Anh tốt.",
  en: "Companies nowadays usually prefer to hire candidates who have good English communication skills.",
  accepted: ["Companies nowadays usually prefer to hire candidates with good English communication skills.", "Companies nowadays usually prefer hiring candidates who have good English communication skills.", "Nowadays, companies usually prefer to hire candidates who have good English communication skills."],
  frame: "Companies nowadays + usually prefer to hire + candidates who have (hoặc with) + good English communication skills",
  hints: ["prefer to hire / prefer hiring: ưu tiên tuyển dụng", "candidates who have / candidates with: những ứng viên có", "good English communication skills: kỹ năng giao tiếp tiếng Anh tốt"],
  breakdown: "[Mệnh đề chính: Companies nowadays usually prefer to hire candidates] + [Mệnh đề mở rộng: who have / with good English communication skills]",
  note: "Bạn có thể dùng 'candidates who have...' hoặc rút gọn bằng giới từ 'candidates with...' đều rất chuẩn xác."
},
// --- NHÓM 2: MỞ RỘNG DANH TỪ CHỈ VẬT / SỰ VIỆC VỚI WHICH / THAT / WITH (6 CÂU) ---
{
  id: "ms-07",
  category: "things_which_that",
  categoryLabel: "Speaking • Education",
  focus: "a university with / that has a high ranking",
  isTrap: false,
  vn: "Em trai mình đang học tập rất chăm chỉ để thi đỗ vào một trường đại học có thứ hạng cao.",
  en: "My younger brother is studying very hard to get into a university with a high ranking.",
  accepted: ["My younger brother is studying very hard to get into a university that has a high ranking.", "My younger brother is studying very hard to get into a university which has a high ranking.", "My younger brother is studying very hard to get into a university with high ranking."],
  frame: "My younger brother is studying very hard + to get into + a university with a high ranking (hoặc that has a high ranking)",
  hints: ["study very hard: học tập rất chăm chỉ", "get into: thi đỗ vào / vào học tại", "a university with a high ranking / that has a high ranking: một trường đại học có thứ hạng cao"],
  breakdown: "[Mệnh đề chính: My younger brother is studying very hard to get into a university] + [Mở rộng: with a high ranking / that has a high ranking]",
  note: "Cụm 'a university with a high ranking' (hoặc 'that has a high ranking') từ Bước 1 được ghép thẳng vào sau 'get into' thật dễ dàng!"
}, {
  id: "ms-08",
  category: "things_which_that",
  categoryLabel: "Speaking • Movies & Media",
  focus: "a documentary that/which + V2/ed",
  isTrap: false,
  vn: "Cuối tuần trước, mình đã xem một bộ phim tài liệu khiến mình thay đổi hoàn toàn góc nhìn về cuộc sống.",
  en: "Last weekend, I watched a documentary that completely changed my perspective on life.",
  accepted: ["Last weekend, I watched a documentary which completely changed my perspective on life.", "Last weekend, I watched a documentary that totally changed my perspective on life.", "Last weekend, I watched a documentary that completely changed my view on life."],
  frame: "Last weekend, I watched + a documentary + that / which completely changed + my perspective on life",
  hints: ["a documentary: một bộ phim tài liệu", "that / which completely changed: khiến ... thay đổi hoàn toàn", "my perspective / view on life: góc nhìn của mình về cuộc sống"],
  breakdown: "[Mệnh đề chính: Last weekend, I watched a documentary] + [Mệnh đề quan hệ: that completely changed my perspective on life]",
  note: "Cụm 'changed my perspective on life' (thay đổi góc nhìn về cuộc sống) là collocation cực đắt giá khi kể về một cuốn sách hay bộ phim trong Speaking Part 2."
}, {
  id: "ms-09",
  category: "things_which_that",
  categoryLabel: "Speaking • Learning Apps",
  focus: "Bẫy chia động từ số ít sau a free app that",
  isTrap: true,
  vn: "Mình đang sử dụng một ứng dụng miễn phí giúp mình luyện phát âm tiếng Anh mỗi ngày.",
  en: "I am using a free app that helps me practice English pronunciation every day.",
  accepted: ["I am using a free app which helps me practice English pronunciation every day.", "I am using a free application that helps me practice English pronunciation every day."],
  frame: "I am using + a free app + that / which helps me + practice English pronunciation + every day",
  hints: ["a free app: một ứng dụng miễn phí (số ít)", "that / which helps me: giúp mình (nhớ thêm -s vào 'helps'!)", "practice English pronunciation: luyện phát âm tiếng Anh"],
  breakdown: "[Mệnh đề chính: I am using a free app] + [Mệnh đề quan hệ: that helps me practice English pronunciation every day]",
  note: "Vì 'a free app' là danh từ số ít nên động từ trong mệnh đề quan hệ bắt buộc phải thêm -s ('helps')."
}, {
  id: "ms-10",
  category: "things_which_that",
  categoryLabel: "Speaking • Sports & Health",
  focus: "a healthy habit that/which helps me ...",
  isTrap: false,
  vn: "Đạp xe vào buổi sáng là một thói quen lành mạnh giúp mình cải thiện cả sức khỏe thể chất lẫn tinh thần.",
  en: "Cycling in the morning is a healthy habit that helps me improve both my physical and mental health.",
  accepted: ["Cycling in the morning is a healthy habit which helps me improve both my physical and mental health.", "Cycling in the morning is a healthy habit that helps me improve both physical and mental health.", "Riding a bike in the morning is a healthy habit that helps me improve both my physical and mental health."],
  frame: "Cycling in the morning is + a healthy habit + that / which helps me improve + both my physical and mental health",
  hints: ["Cycling in the morning: đạp xe vào buổi sáng (V-ing làm chủ ngữ)", "a healthy habit that helps me: một thói quen lành mạnh giúp mình", "both (my) physical and mental health: cả sức khỏe thể chất lẫn tinh thần"],
  breakdown: "[Mệnh đề chính: Cycling in the morning is a healthy habit] + [Mệnh đề quan hệ: that helps me improve both my physical and mental health]",
  note: "Khung '... is a healthy habit that helps me improve both physical and mental health' áp dụng được cho mọi môn thể thao trong Speaking!"
}, {
  id: "ms-11",
  category: "things_which_that",
  categoryLabel: "Speaking • Technology",
  focus: "a new laptop that has / with ...",
  isTrap: false,
  vn: "Mình vừa mua một chiếc máy tính xách tay mới có thời lượng pin rất ấn tượng và màn hình sắc nét.",
  en: "I have just bought a new laptop that has an impressive battery life and a sharp screen.",
  accepted: ["I have just bought a new laptop which has an impressive battery life and a sharp screen.", "I have just bought a new laptop with an impressive battery life and a sharp screen.", "I just bought a new laptop that has an impressive battery life and a sharp screen."],
  frame: "I have just bought + a new laptop + that has / with + an impressive battery life and a sharp screen",
  hints: ["have just bought: vừa mới mua", "that has / with: có", "an impressive battery life: thời lượng pin ấn tượng", "a sharp screen: màn hình sắc nét"],
  breakdown: "[Mệnh đề chính: I have just bought a new laptop] + [Mệnh đề mở rộng: that has / with an impressive battery life and a sharp screen]",
  note: "Khi miêu tả đồ công nghệ, cả 2 cách 'a laptop that has...' và 'a laptop with...' đều rất tự nhiên."
}, {
  id: "ms-12",
  category: "things_which_that",
  categoryLabel: "Speaking • Favorite Item",
  focus: "Mệnh đề quan hệ làm tân ngữ: (that/which) + S + V",
  isTrap: false,
  vn: "Chiếc áo khoác mà mẹ tặng mình vào dịp sinh nhật năm ngoái vẫn là món đồ yêu thích nhất của mình.",
  en: "The jacket that my mom gave me on my birthday last year is still my favorite item.",
  accepted: ["The jacket which my mom gave me on my birthday last year is still my favorite item.", "The jacket my mom gave me on my birthday last year is still my favorite item.", "The coat that my mom gave me on my birthday last year is still my favorite item."],
  frame: "The jacket + (that / which) my mom gave me on my birthday last year + is still my favorite item",
  hints: ["The jacket (that / which) my mom gave me: chiếc áo khoác mà mẹ đã tặng mình", "on my birthday last year: vào dịp sinh nhật năm ngoái", "is still my favorite item: vẫn là món đồ yêu thích nhất của mình"],
  breakdown: "[Danh từ chính: The jacket] + [Mệnh đề quan hệ xen giữa: (that) my mom gave me on my birthday last year] + [Động từ chính: is still my favorite item]",
  note: "Khi 'that / which' đóng vai trò làm Tân ngữ (theo sau nó là Chủ ngữ + Động từ 'my mom gave'), trong giao tiếp bạn có thể giữ hoặc lược bỏ 'that' đều đúng!"
},
// --- NHÓM 3: MỞ RỘNG NƠI CHỐN, THỜI GIAN & LÝ DO VỚI WHERE, WHEN, WHY (6 CÂU) ---
{
  id: "ms-13",
  category: "place_time_reason",
  categoryLabel: "Speaking • Study Place",
  focus: "Bẫy lặp từ: Dùng where thì bỏ there",
  isTrap: true,
  vn: "Gần trường mình có một quán cà phê nhỏ nơi sinh viên thường đến để học nhóm và đọc sách.",
  en: "Near my school, there is a small coffee shop where students usually come to study in groups and read books.",
  accepted: ["Near my school, there is a small cafe where students usually come to study in groups and read books.", "Near my school, there is a small coffee shop where students often come to study in groups and read books.", "Near my school, there is a small coffee shop where students usually go to study in groups and read books."],
  frame: "Near my school, there is a small coffee shop + where + students usually come to study in groups and read books",
  hints: ["there is a small coffee shop: có một quán cà phê nhỏ", "where: nơi mà (KHÔNG viết thêm 'there' ở cuối câu!)", "study in groups: học nhóm"],
  breakdown: "[Mệnh đề chính: Near my school, there is a small coffee shop] + [Mệnh đề where: where students usually come to study in groups and read books]",
  note: "Cẩn thận: Từ 'where' đã mang nghĩa 'ở nơi đó' rồi nên tuyệt đối không viết thừa chữ 'there' ở cuối câu."
}, {
  id: "ms-14",
  category: "place_time_reason",
  categoryLabel: "Speaking • Ideal City",
  focus: "a city where there are ... (hoặc that has ...)",
  isTrap: true,
  vn: "Mình muốn chuyển đến một thành phố nơi có nhiều không gian xanh và giao thông công cộng thuận tiện.",
  en: "I want to move to a city where there are many green spaces and convenient public transport.",
  accepted: ["I want to move to a city that has many green spaces and convenient public transport.", "I want to move to a city which has many green spaces and convenient public transport.", "I want to move to live in a city where there are many green spaces and convenient public transport."],
  frame: "I want to move to + a city where there are (hoặc that has) + many green spaces and convenient public transport",
  hints: ["move to a city: chuyển đến một thành phố", "where there are / that has: nơi có (KHÔNG viết 'where has'!)", "many green spaces: nhiều không gian xanh", "convenient public transport: giao thông công cộng thuận tiện"],
  breakdown: "[Mệnh đề chính: I want to move to a city] + [Mệnh đề nơi chốn: where there are many green spaces and convenient public transport]",
  note: "Để dịch 'một thành phố nơi có...', bạn dùng 'a city where there are...' (có chủ ngữ giả 'there') hoặc 'a city that has...', tuyệt đối KHÔNG viết 'a city where has...'!"
}, {
  id: "ms-15",
  category: "place_time_reason",
  categoryLabel: "Speaking • Favorite Destination",
  focus: "the ideal place where + S + V",
  isTrap: false,
  vn: "Đà Lạt là địa điểm lý tưởng nơi mình luôn tìm đến mỗi khi muốn tạm rời xa sự ồn ào của thành phố.",
  en: "Da Lat is the ideal place where I always go whenever I want to get away from the noise of the city.",
  accepted: ["Da Lat is an ideal place where I always go whenever I want to get away from the noise of the city.", "Da Lat is the ideal place where I always go when I want to get away from the noise of the city.", "Da Lat is the ideal place where I always go whenever I want to escape from the noise of the city."],
  frame: "Da Lat is the ideal place + where I always go + whenever I want to get away from + the noise of the city",
  hints: ["the ideal place where I always go: địa điểm lý tưởng nơi mình luôn tìm đến", "whenever I want to: mỗi khi mình muốn", "get away / escape from: tạm rời xa, thoát khỏi", "the noise of the city: sự ồn ào của thành phố"],
  breakdown: "[Mệnh đề chính: Da Lat is the ideal place] + [Mệnh đề where: where I always go] + [Mệnh đề thời gian: whenever I want to get away from the noise of the city]",
  note: "Cụm 'get away from the noise of the city' (tạm rời xa sự ồn ào của phố thị) cực kỳ tự nhiên khi nói về chủ đề Holidays & Travel."
}, {
  id: "ms-16",
  category: "place_time_reason",
  categoryLabel: "Speaking • Daily Routine",
  focus: "the time of day when + S + V",
  isTrap: false,
  vn: "Buổi sáng sớm là khoảng thời gian trong ngày khi mình cảm thấy tỉnh táo và làm việc năng suất nhất.",
  en: "Early morning is the time of day when I feel most alert and productive.",
  accepted: ["Early morning is the time of the day when I feel most alert and productive.", "Early morning is the time of day when I feel most awake and productive."],
  frame: "Early morning is + the time of day + when + I feel most alert and productive",
  hints: ["Early morning: buổi sáng sớm", "the time of day when: khoảng thời gian trong ngày khi mà...", "feel most alert and productive: cảm thấy tỉnh táo và năng suất nhất"],
  breakdown: "[Mệnh đề chính: Early morning is the time of day] + [Mệnh đề when: when I feel most alert and productive]",
  note: "Đây là câu trả lời mẫu điểm 8.0+ cho câu hỏi 'What is your favorite time of the day?' trong IELTS / VSTEP Speaking Part 1."
}, {
  id: "ms-17",
  category: "place_time_reason",
  categoryLabel: "Speaking • Memorable Day",
  focus: "the day when + S + V2/ed",
  isTrap: false,
  vn: "Mình sẽ không bao giờ quên ngày khi mình nhận được giấy báo trúng tuyển từ ngôi trường đại học mơ ước.",
  en: "I will never forget the day when I received the admission letter from my dream university.",
  accepted: ["I will never forget the day when I got the admission letter from my dream university.", "I will never forget the day when I received the acceptance letter from my dream university.", "I will never forget the day that I received the admission letter from my dream university."],
  frame: "I will never forget + the day when + I received the admission letter + from my dream university",
  hints: ["will never forget the day when: sẽ không bao giờ quên ngày khi...", "the admission / acceptance letter: giấy báo trúng tuyển", "my dream university: ngôi trường đại học mơ ước của mình"],
  breakdown: "[Mệnh đề chính: I will never forget the day] + [Mệnh đề when: when I received the admission letter from my dream university]",
  note: "Khung 'I will never forget the day when I...' cực kỳ hữu dụng để kết bài hoặc mở bài cho mọi đề bài kể lại kỷ niệm đáng nhớ."
}, {
  id: "ms-18",
  category: "place_time_reason",
  categoryLabel: "Speaking • Home Cooking",
  focus: "The biggest reason why + S + V + is that ...",
  isTrap: false,
  vn: "Lý do lớn nhất tại sao mình thích tự nấu ăn ở nhà là mình có thể kiểm soát được chất lượng nguyên liệu.",
  en: "The biggest reason why I like cooking at home is that I can control the quality of ingredients.",
  accepted: ["The biggest reason why I love cooking at home is that I can control the quality of ingredients.", "The biggest reason why I enjoy cooking at home is that I can control the quality of ingredients.", "The biggest reason why I like cooking at home is that I can control the quality of the ingredients."],
  frame: "The biggest reason why + I like cooking at home + is that + I can control the quality of ingredients",
  hints: ["The biggest reason why: lý do lớn nhất tại sao...", "is that + S + V: là (rằng)...", "control the quality of ingredients: kiểm soát chất lượng nguyên liệu"],
  breakdown: "[Chủ ngữ có mệnh đề why: The biggest reason why I like cooking at home] + [Động từ tobe: is] + [Mệnh đề bổ ngữ: that I can control the quality of ingredients]",
  note: "Cấu trúc 'The biggest/main reason why S1 + V1 is that S2 + V2' giúp câu giải thích của bạn vừa tự nhiên vừa đạt điểm ngữ pháp tối đa."
},
// --- NHÓM 4: MỞ RỘNG CHO CẢ MỆNH ĐỀ PHÍA TRƯỚC BẰNG ", WHICH" (6 CÂU) ---
{
  id: "ms-19",
  category: "whole_clause_which",
  categoryLabel: "Speaking • Accommodation",
  focus: "Bẫy ', which' + Động từ số ít (helps)",
  isTrap: true,
  vn: "Hiện tại mình đang ở ghép căn hộ với một người bạn đại học, điều này giúp bọn mình tiết kiệm được rất nhiều tiền thuê nhà.",
  en: "I am currently sharing an apartment with a university friend, which helps us save a lot of money on rent.",
  accepted: ["I am currently sharing an apartment with a university friend, which helps us save a lot on rent.", "I am currently sharing a flat with a university friend, which helps us save a lot of money on rent.", "Currently, I am sharing an apartment with a university friend, which helps us save a lot of money on rent."],
  frame: "I am currently sharing an apartment with a university friend, which + helps us save + a lot of money on rent",
  hints: ["share an apartment / a flat with: ở ghép căn hộ với", ", which helps us: điều này giúp bọn mình (CÓ dấu phẩy, chia 'helps' số ít!)", "save a lot of money on rent: tiết kiệm rất nhiều tiền thuê nhà"],
  breakdown: "[Mệnh đề chính: I am currently sharing an apartment with a university friend] + [, which (thay cho cả mệnh đề trước) + helps us save a lot of money on rent]",
  note: "Nhớ quy tắc vàng: Trước 'which' phải có dấu phẩy (,), không được thay bằng 'that', và động từ 'helps' luôn chia số ít!"
}, {
  id: "ms-20",
  category: "whole_clause_which",
  categoryLabel: "Speaking • Daily Habits",
  focus: "Mở rộng cả câu bằng ', which helps me ...'",
  isTrap: false,
  vn: "Mình luôn cố gắng ngủ đủ giấc mỗi đêm, điều này giúp mình giữ được sự tỉnh táo và tập trung vào ngày hôm sau.",
  en: "I always try to get enough sleep every night, which helps me stay alert and focused the next day.",
  accepted: ["I always try to get enough sleep every night, which helps me stay awake and focused the next day.", "I always try to sleep enough every night, which helps me stay alert and focused the next day."],
  frame: "I always try to get enough sleep every night, which + helps me stay alert and focused + the next day",
  hints: ["get enough sleep: ngủ đủ giấc", ", which helps me: điều này giúp mình", "stay alert / awake and focused: giữ được sự tỉnh táo và tập trung", "the next day: vào ngày hôm sau"],
  breakdown: "[Mệnh đề chính: I always try to get enough sleep every night] + [, which helps me stay alert and focused the next day]",
  note: "Khi nói về bất kỳ thói quen tốt nào trong Speaking, bạn chỉ cần bồi thêm ', which helps me...' ở cuối là có ngay câu phức tự nhiên."
}, {
  id: "ms-21",
  category: "whole_clause_which",
  categoryLabel: "Speaking • Workplace",
  focus: "Mở rộng cả câu bằng ', which makes ...'",
  isTrap: true,
  vn: "Công ty mới cho phép nhân viên làm việc linh hoạt tại nhà hai ngày một tuần, điều này làm mọi người rất hài lòng.",
  en: "The new company allows employees to work flexibly from home two days a week, which makes everyone very happy.",
  accepted: ["The new company allows employees to work flexibly from home two days a week, which makes everyone very satisfied.", "The new company allows staff to work flexibly from home two days a week, which makes everyone very happy."],
  frame: "The new company allows employees to work flexibly from home two days a week, which + makes everyone + very happy / satisfied",
  hints: ["allow employees to + Vo: cho phép nhân viên làm gì", "work flexibly from home: làm việc linh hoạt tại nhà", ", which makes everyone very happy / satisfied: điều này làm mọi người rất hài lòng"],
  breakdown: "[Mệnh đề chính: The new company allows employees to work flexibly from home two days a week] + [, which makes everyone very happy]",
  note: "Đừng bị đánh lừa bởi danh từ 'employees' hay 'two days' ở phía trước — vì 'which' thay cho cả việc công ty cho phép làm tại nhà nên động từ vẫn là 'makes' (số ít)!"
}, {
  id: "ms-22",
  category: "whole_clause_which",
  categoryLabel: "Speaking Part 3 • Technology & Health",
  focus: "', which negatively affects ...' (Hệ quả xấu)",
  isTrap: true,
  vn: "Ngày càng nhiều người trẻ có thói quen thức quá khuya để lướt điện thoại, điều này ảnh hưởng xấu đến giấc ngủ của họ.",
  en: "More and more young people have a habit of staying up too late to scroll through their phones, which negatively affects their sleep.",
  accepted: ["More and more young people have the habit of staying up too late to scroll through their phones, which negatively affects their sleep.", "More and more young people have a habit of staying up too late to browse their phones, which negatively affects their sleep.", "More and more young people have a habit of staying up too late to use their phones, which negatively affects their sleep."],
  frame: "More and more young people have a habit of staying up too late to scroll through their phones, which + negatively affects + their sleep",
  hints: ["more and more young people: ngày càng nhiều người trẻ", "have a habit of + V-ing: có thói quen làm gì", "stay up too late to scroll through their phones: thức quá khuya để lướt điện thoại", ", which negatively affects their sleep: điều này ảnh hưởng xấu đến giấc ngủ của họ"],
  breakdown: "[Mệnh đề chính: More and more young people have a habit of staying up too late to scroll through their phones] + [, which negatively affects their sleep]",
  note: "Cụm ', which negatively affects...' (điều này ảnh hưởng xấu đến...) cực kỳ hữu ích khi nêu tác hại trong cả Speaking Part 3 lẫn Writing Task 2."
}, {
  id: "ms-23",
  category: "whole_clause_which",
  categoryLabel: "Speaking • Travel Experience",
  focus: "', which made ...' (Chuyện kể trong quá khứ)",
  isTrap: false,
  vn: "Mùa hè năm ngoái chuyến bay của bọn mình bị hoãn gần bốn tiếng đồng hồ, điều này khiến cả nhóm khá mệt mỏi.",
  en: "Last summer, our flight was delayed for nearly four hours, which made the whole group quite tired.",
  accepted: ["Last summer, our flight was delayed for almost four hours, which made the whole group quite tired.", "Last summer, our flight was delayed for nearly four hours, which made the whole group pretty tired."],
  frame: "Last summer, our flight was delayed for nearly four hours, which + made the whole group + quite tired",
  hints: ["was delayed for nearly four hours: đã bị hoãn gần bốn tiếng", ", which made (quá khứ của make): điều này đã khiến", "the whole group quite tired: cả nhóm khá mệt mỏi"],
  breakdown: "[Mệnh đề chính (Quá khứ bị động): Last summer, our flight was delayed for nearly four hours] + [, which made the whole group quite tired]",
  note: "Vì sự việc diễn ra vào 'Last summer' (mùa hè năm ngoái), động từ sau ', which' cũng lùi về Quá khứ đơn là 'made'."
}, {
  id: "ms-24",
  category: "whole_clause_which",
  categoryLabel: "Speaking • Learning English",
  focus: "Mở rộng kết quả nỗ lực bằng ', which makes ...'",
  isTrap: false,
  vn: "Anh trai mình đã kiên trì luyện nói tiếng Anh mỗi ngày suốt một năm qua, điều này giúp anh ấy tự tin hơn hẳn trong các buổi phỏng vấn.",
  en: "My older brother has persistently practiced speaking English every day for the past year, which makes him much more confident in interviews.",
  accepted: ["My older brother has persistently practiced speaking English every day for the past year, which helps him feel much more confident in interviews.", "My older brother has persistently practiced speaking English every day for the past year, which has made him much more confident in interviews.", "My brother has persistently practiced speaking English every day for the past year, which makes him much more confident in interviews."],
  frame: "My older brother has persistently practiced speaking English every day for the past year, which + makes him much more confident + in interviews",
  hints: ["has persistently practiced speaking English: đã kiên trì luyện nói tiếng Anh", "for the past year: suốt một năm qua", ", which makes him much more confident: điều này giúp anh ấy tự tin hơn hẳn", "in interviews: trong các buổi phỏng vấn"],
  breakdown: "[Mệnh đề chính: My older brother has persistently practiced speaking English every day for the past year] + [, which makes him much more confident in interviews]",
  note: "Sau 'make + Tân ngữ (him)', ta dùng thẳng Tính từ ('much more confident') để diễn tả trạng thái 'giúp/khiến ai trở nên tự tin hơn'."
}];

// ==========================================
// CÁC COMPONENT GIAO DIỆN BÀI HỌC MỆNH ĐỀ QUAN HỆ
// ==========================================

// --- PHẦN 1: TỔNG HỢP NGẮN GỌN 2 CÁCH MỞ RỘNG & 4 LƯU Ý SỐNG CÒN ---
var MdqhCoreRuleSection = function MdqhCoreRuleSection() {
  return /*#__PURE__*/React.createElement("section", {
    id: "mdqh-core-rule",
    className: "scroll-mt-20 md:scroll-mt-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-slate-100"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold uppercase tracking-wider text-teal-600"
  }, "Ph\u1EA7n 1 \u2022 B\u1EA3n ch\u1EA5t & Quy t\u1EAFc c\u1ED1t l\xF5i"), /*#__PURE__*/React.createElement("h2", {
    className: "mt-1 text-xl sm:text-2xl font-extrabold text-slate-950"
  }, "2 C\xE1ch M\u1EDF R\u1ED9ng Ngh\u0129a B\u1EB1ng M\u1EC7nh \u0110\u1EC1 Quan H\u1EC7 & 4 L\u01B0u \xDD Quan Tr\u1ECDng")), /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm text-slate-500 font-medium"
  }, "who \u2022 which \u2022 that \u2022 where \u2022 when \u2022 why \u2022 , which")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between space-y-3.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-teal-100 text-teal-800"
  }, "Ch\u1EE9c n\u0103ng 1 \u2022 M\u1EDF r\u1ED9ng cho Danh t\u1EEB \u0111\u1EE9ng tr\u01B0\u1EDBc"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-slate-700 bg-white border border-slate-200 px-2.5 py-0.5 rounded-lg"
  }, "\u0110\u1EE9ng ngay sau Danh t\u1EEB")), /*#__PURE__*/React.createElement("h3", {
    className: "mt-2.5 font-extrabold text-slate-900 text-sm sm:text-base"
  }, "Danh t\u1EEB + who / which / that / where / when / why ..."), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
  }, "\u0110\u1EB7t m\u1EC7nh \u0111\u1EC1 quan h\u1EC7 (ho\u1EB7c c\u1EE5m gi\u1EDBi t\u1EEB ", /*#__PURE__*/React.createElement("code", {
    className: "font-bold text-teal-700"
  }, "with + C\u1EE5m DT"), ") ngay sau m\u1ED9t danh t\u1EEB \u0111\u1EC3 l\xE0m r\xF5 ", /*#__PURE__*/React.createElement("em", null, "\u201CNg\u01B0\u1EDDi n\xE0o? V\u1EADt n\xE0o? N\u01A1i n\xE0o? Khi n\xE0o? L\xFD do n\xE0o?\u201D"), "."), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "rounded-xl bg-white border border-teal-200 px-3 py-1.5 font-extrabold text-slate-900 shadow-sm"
  }, "Danh t\u1EEB (N)"), /*#__PURE__*/React.createElement("span", {
    className: "rounded-xl bg-teal-600 text-white px-3 py-1.5 font-extrabold shadow-sm"
  }, "+ who / which / that + V (ho\u1EB7c where / when / why + S + V)"))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 space-y-1"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-500"
  }, "C\u1EE5m t\u1EEB: "), /*#__PURE__*/React.createElement("strong", {
    className: "text-teal-700 font-extrabold"
  }, "people who like pets"), " \u2022 ", /*#__PURE__*/React.createElement("strong", {
    className: "text-teal-700 font-extrabold"
  }, "a university with / that has a high ranking")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-500"
  }, "V\xE0o c\xE2u: "), /*#__PURE__*/React.createElement("strong", {
    className: "text-teal-700 font-extrabold"
  }, "People who like pets"), " are usually very patient and caring."))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl bg-slate-50 border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between space-y-3.5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold uppercase tracking-wider bg-cyan-100 text-cyan-900"
  }, "Ch\u1EE9c n\u0103ng 2 \u2022 M\u1EDF r\u1ED9ng cho C\u1EA3 m\u1EC7nh \u0111\u1EC1 tr\u01B0\u1EDBc"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold text-amber-800 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded-lg"
  }, "B\u1EAFt bu\u1ED9c c\xF3 d\u1EA5u ph\u1EA9y + which")), /*#__PURE__*/React.createElement("h3", {
    className: "mt-2.5 font-extrabold text-slate-900 text-sm sm:text-base"
  }, "M\u1EC7nh \u0111\u1EC1 ch\xEDnh (S + V) , + which + \u0110\u1ED9ng t\u1EEB s\u1ED1 \xEDt ..."), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed"
  }, "Khi mu\u1ED1n nh\u1EADn x\xE9t ho\u1EB7c n\xEAu k\u1EBFt qu\u1EA3 c\u1EE7a ", /*#__PURE__*/React.createElement("strong", null, "to\xE0n b\u1ED9 s\u1EF1 vi\u1EC7c \u1EDF m\u1EC7nh \u0111\u1EC1 tr\u01B0\u1EDBc"), " (d\u1ECBch l\xE0 ", /*#__PURE__*/React.createElement("em", null, "\u201C..., \u0111i\u1EC1u n\xE0y gi\xFAp / khi\u1EBFn...\u201D"), "), ta \u0111\u1EB7t ", /*#__PURE__*/React.createElement("strong", null, "d\u1EA5u ph\u1EA9y + which + \u0110\u1ED9ng t\u1EEB s\u1ED1 \xEDt"), "."), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "rounded-xl bg-white border border-cyan-200 px-3 py-1.5 font-extrabold text-slate-900 shadow-sm"
  }, "S + V (C\u1EA3 s\u1EF1 vi\u1EC7c)"), /*#__PURE__*/React.createElement("span", {
    className: "rounded-xl bg-cyan-700 text-white px-3 py-1.5 font-extrabold shadow-sm"
  }, ", which + helps / makes / affects ..."))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl bg-white border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 space-y-1"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-slate-500"
  }, "V\xED d\u1EE5: "), "I always try to get enough sleep every night", /*#__PURE__*/React.createElement("strong", {
    className: "text-cyan-700 font-extrabold"
  }, ", which helps me"), " stay alert the next day."), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500 italic"
  }, "\uD83C\uDDFB\uD83C\uDDF3 M\xECnh lu\xF4n c\u1ED1 g\u1EAFng ng\u1EE7 \u0111\u1EE7 gi\u1EA5c m\u1ED7i \u0111\xEAm, ", /*#__PURE__*/React.createElement("strong", null, "\u0111i\u1EC1u n\xE0y gi\xFAp m\xECnh"), " t\u1EC9nh t\xE1o v\xE0o ng\xE0y h\xF4m sau.")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold uppercase tracking-wider text-rose-600 mb-3 flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement(AlertTriangle, {
    size: 15
  }), /*#__PURE__*/React.createElement("span", null, "4 L\u01B0u \xFD s\u1ED1ng c\xF2n khi vi\u1EBFt c\u1EE5m danh t\u1EEB m\u1EDF r\u1ED9ng & c\xE2u m\u1EC7nh \u0111\u1EC1 quan h\u1EC7")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4"
  }, MDQH_CRITICAL_NOTES.map(function (item) {
    return /*#__PURE__*/React.createElement("div", {
      key: item.num,
      className: "rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col justify-between space-y-3.5 shadow-sm"
    }, /*#__PURE__*/React.createElement("div", {
      className: "space-y-2"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-[11px] font-extrabold uppercase"
    }, item.num), /*#__PURE__*/React.createElement("h3", {
      className: "font-extrabold text-slate-900 text-sm sm:text-base leading-snug"
    }, item.title)), /*#__PURE__*/React.createElement("p", {
      className: "text-xs sm:text-sm text-slate-600 leading-relaxed"
    }, item.desc)), /*#__PURE__*/React.createElement("div", {
      className: "space-y-2 pt-1"
    }, /*#__PURE__*/React.createElement("div", {
      className: "rounded-xl bg-rose-50/70 border border-rose-200 px-3 py-2 text-xs sm:text-[13px] flex items-start gap-2"
    }, /*#__PURE__*/React.createElement(XCircle, {
      size: 16,
      className: "text-rose-600 shrink-0 mt-0.5"
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-rose-900 line-through decoration-rose-500/80 font-medium"
    }, item.wrong)), /*#__PURE__*/React.createElement("div", {
      className: "rounded-xl bg-emerald-50/70 border border-emerald-200 px-3 py-2 text-xs sm:text-[13px] flex items-start gap-2"
    }, /*#__PURE__*/React.createElement(CheckCircle2, {
      size: 16,
      className: "text-emerald-600 shrink-0 mt-0.5"
    }), /*#__PURE__*/React.createElement("span", {
      className: "text-emerald-950 font-bold"
    }, item.right))));
  })))));
};

// --- PHẦN 2: 6 TỪ QUAN HỆ CỐT LÕI (WHO, WHICH, THAT, WHERE, WHEN, WHY) & ", WHICH" ---
var MdqhPatternsSection = function MdqhPatternsSection() {
  return /*#__PURE__*/React.createElement("section", {
    id: "mdqh-patterns",
    className: "scroll-mt-20 md:scroll-mt-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-2xl bg-slate-900 text-white p-5 sm:p-7 shadow-md border border-slate-800"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-800"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-black uppercase tracking-wider text-teal-400"
  }, "Ph\u1EA7n 2 \u2022 T\u1EEB c\u1EE5m t\u1EEB m\u1EDF r\u1ED9ng \u0111\u1EBFn c\xE2u ho\xE0n ch\u1EC9nh"), /*#__PURE__*/React.createElement("h2", {
    className: "mt-1 text-xl sm:text-2xl font-extrabold"
  }, "6 C\u1EA5u Tr\xFAc M\u1EC7nh \u0110\u1EC1 Quan H\u1EC7 C\u1ED1t L\xF5i Trong Giao Ti\u1EBFp & Speaking")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl bg-teal-400/15 border border-teal-400/30 px-3.5 py-2 text-xs sm:text-sm text-teal-200 font-medium"
  }, /*#__PURE__*/React.createElement("strong", null, "B\xED quy\u1EBFt:"), " Th\xE0nh th\u1EA1o t\u1EA1o ", /*#__PURE__*/React.createElement("strong", null, "C\u1EE5m danh t\u1EEB m\u1EDF r\u1ED9ng"), " tr\u01B0\u1EDBc, vi\u1EC7c gh\xE9p v\xE0o ", /*#__PURE__*/React.createElement("strong", null, "C\u1EA3 c\xE2u"), " s\u1EBD tr\u1EDF n\xEAn c\u1EF1c k\u1EF3 nh\u1EB9 nh\xE0ng!")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-5"
  }, MDQH_CORE_PATTERNS.map(function (pat) {
    return /*#__PURE__*/React.createElement("div", {
      key: pat.id,
      className: "rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5 flex flex-col justify-between"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center justify-between gap-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "inline-block rounded-lg border px-3 py-0.5 text-xs font-extrabold ".concat(pat.badgeClass)
    }, pat.badge)), /*#__PURE__*/React.createElement("div", {
      className: "mt-3.5 flex flex-wrap items-center gap-1.5 font-mono text-xs sm:text-[13px]"
    }, pat.formula.map(function (token, i) {
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        className: "rounded-lg bg-slate-800 border border-slate-700 px-2.5 py-1 font-bold text-slate-200"
      }, token);
    })), /*#__PURE__*/React.createElement("p", {
      className: "mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed"
    }, pat.usage)), /*#__PURE__*/React.createElement("div", {
      className: "mt-3.5 pt-3 border-t border-white/10 text-xs sm:text-sm space-y-1.5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-slate-200 leading-relaxed",
      dangerouslySetInnerHTML: {
        __html: "<span class=\"text-slate-400 font-bold\">C\u1EE5m t\u1EEB: </span>".concat(pat.phraseEx)
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "text-slate-100 leading-relaxed",
      dangerouslySetInnerHTML: {
        __html: "<span class=\"text-slate-400 font-bold\">V\xE0o c\xE2u: </span>".concat(pat.sentenceEx)
      }
    })));
  }))));
};

// --- CARD DÙNG CHUNG CHO CẢ BÀI TẬP DỊCH CỤM TỪ (BƯỚC 1) & DỊCH CÂU (BƯỚC 2) ---
var MdqhPracticeCard = function MdqhPracticeCard(_ref) {
  var item = _ref.item,
    index = _ref.index,
    resetTick = _ref.resetTick,
    onSolvedChange = _ref.onSolvedChange,
    _ref$isPhrase = _ref.isPhrase,
    isPhrase = _ref$isPhrase === void 0 ? false : _ref$isPhrase;
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    answer = _useState2[0],
    setAnswer = _useState2[1];
  var _useState3 = useState("idle"),
    _useState4 = _slicedToArray(_useState3, 2),
    status = _useState4[0],
    setStatus = _useState4[1];
  var _useState5 = useState("none"),
    _useState6 = _slicedToArray(_useState5, 2),
    errorType = _useState6[0],
    setErrorType = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    showHint = _useState8[0],
    setShowHint = _useState8[1];
  var textareaRef = useRef(null);
  useEffect(function () {
    setAnswer("");
    setStatus("idle");
    setErrorType("none");
    setShowHint(false);
  }, [resetTick]);
  var isCorrect = status === "correct";
  var isWrong = status === "wrong";
  useEffect(function () {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 4 + "px";
    }
  }, [answer, isCorrect]);
  var handleCheck = function handleCheck() {
    if (!answer.trim()) {
      setStatus("empty");
      setErrorType("none");
      return;
    }
    if (mdqhIsMatch(answer, item)) {
      setStatus("correct");
      setErrorType("none");
      onSolvedChange(item.id, true);
    } else {
      setStatus("wrong");
      setErrorType(mdqhDetectErrorType(answer));
      onSolvedChange(item.id, false);
    }
  };
  var handleReset = function handleReset() {
    setAnswer("");
    setStatus("idle");
    setErrorType("none");
    onSolvedChange(item.id, false);
  };
  var categoryBadgeMap = {
    people: "bg-sky-50 text-sky-800 border-sky-200",
    things: "bg-emerald-50 text-emerald-800 border-emerald-200",
    place_time_reason: "bg-amber-50 text-amber-800 border-amber-200",
    people_who: "bg-sky-50 text-sky-800 border-sky-200",
    things_which_that: "bg-emerald-50 text-emerald-800 border-emerald-200",
    whole_clause_which: "bg-cyan-50 text-cyan-900 border-cyan-200"
  };
  var badgeStyle = categoryBadgeMap[item.category] || categoryBadgeMap.people;
  return /*#__PURE__*/React.createElement("article", {
    className: "rounded-2xl border p-4 sm:p-5 transition-all flex flex-col justify-between ".concat(isCorrect ? "border-emerald-300 bg-emerald-50/50 shadow-sm" : isWrong ? "border-rose-300 bg-rose-50/30" : "border-slate-200 bg-white hover:border-slate-300 shadow-sm")
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-3.5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center justify-between gap-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ".concat(badgeStyle)
  }, item.categoryLabel), /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center px-2 py-0.5 rounded-lg text-[11px] font-semibold border ".concat(item.isTrap ? "bg-amber-50 text-amber-800 border-amber-300" : "bg-slate-100 text-slate-600 border-slate-200")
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
      if (status === "wrong" || status === "empty") {
        setStatus("idle");
        setErrorType("none");
      }
    },
    onKeyDown: function onKeyDown(e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!isCorrect) handleCheck();
      }
    },
    disabled: isCorrect,
    rows: isPhrase ? 1 : 2,
    placeholder: isPhrase ? "Nhập cụm danh từ mở rộng bằng tiếng Anh..." : "Nhập câu hoàn chỉnh bằng tiếng Anh...",
    className: "w-full rounded-xl border-2 px-3.5 py-2.5 text-sm sm:text-base leading-relaxed outline-none transition-all resize-none overflow-hidden ".concat(isCorrect ? "border-emerald-400 bg-white text-emerald-900 font-bold" : isWrong ? "border-rose-300 bg-white text-rose-900 animate-shake" : "border-slate-200 bg-slate-50/70 text-slate-800 focus:border-teal-600 focus:bg-white")
  }), status === "empty" && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2"
  }, "H\xE3y nh\u1EADp c\xE2u tr\u1EA3 l\u1EDDi c\u1EE7a b\u1EA1n tr\u01B0\u1EDBc khi ki\u1EC3m tra nh\xE9."), isWrong && errorType === "comma_that_error" && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement(AlertTriangle, {
    size: 18,
    className: "text-rose-600 shrink-0 mt-0.5"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    className: "font-extrabold"
  }, "Kh\xF4ng d\xF9ng ', that' sau d\u1EA5u ph\u1EA9y!"), " Khi m\u1EDF r\u1ED9ng cho c\u1EA3 m\u1EC7nh \u0111\u1EC1 ph\xEDa tr\u01B0\u1EDBc (d\u1ECBch l\xE0 ", /*#__PURE__*/React.createElement("em", null, "\u201C..., \u0111i\u1EC1u n\xE0y...\u201D"), "), b\u1EA1n b\u1EAFt bu\u1ED9c ph\u1EA3i d\xF9ng ", /*#__PURE__*/React.createElement("strong", null, ", which"), " nh\xE9!")), isWrong && errorType === "where_plus_verb_error" && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-medium text-amber-900 bg-amber-50 border-2 border-amber-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement(AlertTriangle, {
    size: 18,
    className: "text-amber-600 shrink-0 mt-0.5"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    className: "font-extrabold"
  }, "C\u1EA9n th\u1EADn b\u1EABy 'where + \u0110\u1ED9ng t\u1EEB'!"), " Sau ", /*#__PURE__*/React.createElement("strong", null, "where"), " b\u1EAFt bu\u1ED9c ph\u1EA3i l\xE0 ", /*#__PURE__*/React.createElement("strong", null, "Ch\u1EE7 ng\u1EEF + \u0110\u1ED9ng t\u1EEB (S + V)"), " (ho\u1EB7c ", /*#__PURE__*/React.createElement("em", null, "where there is/are"), "). N\u1EBFu theo sau l\xE0 \u0110\u1ED9ng t\u1EEB (", /*#__PURE__*/React.createElement("em", null, "has / offers"), "), h\xE3y d\xF9ng ", /*#__PURE__*/React.createElement("strong", null, "that / which"), " nh\xE9!")), isWrong && errorType === "redundant_there_or_it" && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement(AlertTriangle, {
    size: 18,
    className: "text-rose-600 shrink-0 mt-0.5"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    className: "font-extrabold"
  }, "Ph\xE1t hi\u1EC7n l\u1ED7i l\u1EB7p t\u1EEB 'there'!"), " B\u1EA3n th\xE2n t\u1EEB ", /*#__PURE__*/React.createElement("strong", null, "where"), " \u0111\xE3 thay th\u1EBF cho n\u01A1i ch\u1ED1n r\u1ED3i, n\xEAn kh\xF4ng vi\u1EBFt th\xEAm ", /*#__PURE__*/React.createElement("strong", null, "there"), " \u1EDF cu\u1ED1i c\xE2u n\u1EEFa nh\xE9!")), isWrong && errorType === "which_plural_verb_error" && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-medium text-amber-900 bg-amber-50 border-2 border-amber-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement(AlertTriangle, {
    size: 18,
    className: "text-amber-600 shrink-0 mt-0.5"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    className: "font-extrabold"
  }, "C\u1EA9n th\u1EADn chia \u0111\u1ED9ng t\u1EEB sau ', which'!"), " Khi ", /*#__PURE__*/React.createElement("strong", null, ", which"), " b\u1ED5 ngh\u0129a cho to\xE0n b\u1ED9 m\u1EC7nh \u0111\u1EC1 \u0111\u1EE9ng tr\u01B0\u1EDBc (", /*#__PURE__*/React.createElement("em", null, "\u201C\u0111i\u1EC1u n\xE0y...\u201D"), "), \u0111\u1ED9ng t\u1EEB theo sau lu\xF4n chia \u1EDF ", /*#__PURE__*/React.createElement("strong", null, "ng\xF4i th\u1EE9 3 s\u1ED1 \xEDt"), " (th\xEAm ", /*#__PURE__*/React.createElement("strong", null, "-s/es"), ": ", /*#__PURE__*/React.createElement("em", null, "helps, makes, affects"), ") nh\xE9!")), isWrong && errorType === "wrong_relative_pronoun" && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-medium text-rose-800 bg-rose-50 border-2 border-rose-300 rounded-xl px-3.5 py-2.5 flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement(AlertTriangle, {
    size: 18,
    className: "text-rose-600 shrink-0 mt-0.5"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    className: "font-extrabold"
  }, "Nh\u1EA7m \u0111\u1EA1i t\u1EEB quan h\u1EC7 Ng\u01B0\u1EDDi / V\u1EADt!"), " H\xE3y d\xF9ng ", /*#__PURE__*/React.createElement("strong", null, "who / that"), " cho Ng\u01B0\u1EDDi (", /*#__PURE__*/React.createElement("em", null, "people, friend, candidates..."), ") v\xE0 d\xF9ng ", /*#__PURE__*/React.createElement("strong", null, "which / that"), " cho S\u1EF1 v\u1EADt (", /*#__PURE__*/React.createElement("em", null, "university, job, app, laptop..."), ") nh\xE9!")), isWrong && errorType === "general" && /*#__PURE__*/React.createElement("div", {
    className: "text-xs sm:text-sm font-medium text-rose-700 bg-white border border-rose-200 rounded-xl px-3.5 py-2.5"
  }, "Ch\u01B0a kh\u1EDBp v\u1EDBi \u0111\xE1p \xE1n chu\u1EA9n. H\xE3y b\u1EA5m ", /*#__PURE__*/React.createElement("strong", null, "G\u1EE3i \xFD t\u1EEB v\u1EF1ng"), " \u0111\u1EC3 ki\u1EC3m tra l\u1EA1i t\u1EEB quan h\u1EC7, c\xE1ch chia \u0111\u1ED9ng t\u1EEB v\xE0 t\u1EEB v\u1EF1ng nh\xE9!"), showHint && /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 animate-pop space-y-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-amber-900 flex flex-wrap items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "uppercase tracking-wider bg-amber-200/70 px-2 py-0.5 rounded text-[10px]"
  }, isPhrase ? "Khung cụm từ" : "Khung câu"), /*#__PURE__*/React.createElement("span", {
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
    className: "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors ".concat(isCorrect ? "bg-emerald-600 text-white cursor-default" : "bg-teal-600 text-white hover:bg-teal-700 shadow-sm")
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

// --- COMPONENT CHÍNH CỦA BÀI HỌC MỆNH ĐỀ QUAN HỆ ---
var LessonMenhDeQuanHe = function LessonMenhDeQuanHe() {
  var _useState9 = useState("all"),
    _useState0 = _slicedToArray(_useState9, 2),
    phraseFilter = _useState0[0],
    setPhraseFilter = _useState0[1];
  var _useState1 = useState("all"),
    _useState10 = _slicedToArray(_useState1, 2),
    sentenceFilter = _useState10[0],
    setSentenceFilter = _useState10[1];
  var _useState11 = useState(0),
    _useState12 = _slicedToArray(_useState11, 2),
    phraseResetTick = _useState12[0],
    setPhraseResetTick = _useState12[1];
  var _useState13 = useState(0),
    _useState14 = _slicedToArray(_useState13, 2),
    sentenceResetTick = _useState14[0],
    setSentenceResetTick = _useState14[1];
  var _useState15 = useState({}),
    _useState16 = _slicedToArray(_useState15, 2),
    phraseSolvedMap = _useState16[0],
    setPhraseSolvedMap = _useState16[1];
  var _useState17 = useState({}),
    _useState18 = _slicedToArray(_useState17, 2),
    sentenceSolvedMap = _useState18[0],
    setSentenceSolvedMap = _useState18[1];
  var handlePhraseSolvedChange = function handlePhraseSolvedChange(id, isSolved) {
    setPhraseSolvedMap(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, id, isSolved));
    });
  };
  var handleSentenceSolvedChange = function handleSentenceSolvedChange(id, isSolved) {
    setSentenceSolvedMap(function (prev) {
      return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, id, isSolved));
    });
  };
  var handleResetAllPhrases = function handleResetAllPhrases() {
    setPhraseResetTick(function (t) {
      return t + 1;
    });
    setPhraseSolvedMap({});
  };
  var handleResetAllSentences = function handleResetAllSentences() {
    setSentenceResetTick(function (t) {
      return t + 1;
    });
    setSentenceSolvedMap({});
  };
  var phraseSolvedCount = Object.values(phraseSolvedMap).filter(Boolean).length;
  var sentenceSolvedCount = Object.values(sentenceSolvedMap).filter(Boolean).length;
  var filteredPhrases = phraseFilter === "all" ? MDQH_PHRASE_ITEMS : MDQH_PHRASE_ITEMS.filter(function (item) {
    return item.category === phraseFilter;
  });
  var filteredSentences = sentenceFilter === "all" ? MDQH_SENTENCE_ITEMS : MDQH_SENTENCE_ITEMS.filter(function (item) {
    return item.category === sentenceFilter;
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
    className: "rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50 via-white to-sky-50 p-5 sm:p-8 shadow-sm relative overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute right-6 top-6 hidden lg:block opacity-10 text-teal-900 pointer-events-none"
  }, /*#__PURE__*/React.createElement(Layers, {
    size: 120
  })), /*#__PURE__*/React.createElement("div", {
    className: "relative z-10 max-w-3xl"
  }, /*#__PURE__*/React.createElement("div", {
    className: "inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-teal-700"
  }, "C\u1EA5u tr\xFAc c\xE2u \u2022 M\u1EDF r\u1ED9ng Danh t\u1EEB \u0111\u1EE9ng tr\u01B0\u1EDBc & Nh\u1EADn x\xE9t C\u1EA3 M\u1EC7nh \u0111\u1EC1"), /*#__PURE__*/React.createElement("h1", {
    className: "mt-3.5 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight"
  }, "M\u1EC7nh \u0110\u1EC1 Quan H\u1EC7 (Relative Clauses)"), /*#__PURE__*/React.createElement("p", {
    className: "mt-3 text-sm sm:text-lg text-slate-600 leading-relaxed"
  }, "L\xE0m ch\u1EE7 ", /*#__PURE__*/React.createElement("strong", null, "who, which, that, where, when, why"), " \u0111\u1EC3 m\u1EDF r\u1ED9ng ngh\u0129a cho ", /*#__PURE__*/React.createElement("strong", null, "danh t\u1EEB \u0111\u1EE9ng tr\u01B0\u1EDBc"), " ho\u1EB7c d\xF9ng ", /*#__PURE__*/React.createElement("strong", null, ", which"), " \u0111\u1EC3 m\u1EDF r\u1ED9ng cho ", /*#__PURE__*/React.createElement("strong", null, "c\u1EA3 m\u1ED9t m\u1EC7nh \u0111\u1EC1"), ". Luy\u1EC7n t\u1EADp theo l\u1ED9 tr\xECnh 2 b\u01B0\u1EDBc th\u1EF1c chi\u1EBFn: ", /*#__PURE__*/React.createElement("strong", null, "D\u1ECBch c\u1EE5m t\u1EEB m\u1EDF r\u1ED9ng"), " tr\u01B0\u1EDBc \u2192 ", /*#__PURE__*/React.createElement("strong", null, "D\u1ECBch c\u1EA3 c\xE2u giao ti\u1EBFp & Speaking"), " sau."), /*#__PURE__*/React.createElement("div", {
    className: "mt-5 flex flex-wrap gap-2.5"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return scrollToId("mdqh-core-rule");
    },
    className: "px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-teal-300 hover:text-teal-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
  }, "1. 2 C\xE1ch m\u1EDF r\u1ED9ng & 4 L\u01B0u \xFD"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return scrollToId("mdqh-patterns");
    },
    className: "px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-teal-300 hover:text-teal-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
  }, "2. 6 C\u1EA5u tr\xFAc c\u1ED1t l\xF5i"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return scrollToId("mdqh-phrase-practice");
    },
    className: "px-4 py-2 rounded-xl bg-teal-600 text-white hover:bg-teal-700 text-xs sm:text-sm font-bold shadow-sm transition-colors"
  }, "3. B\u01B0\u1EDBc 1: D\u1ECBch 18 C\u1EE5m t\u1EEB \u2192"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return scrollToId("mdqh-sentence-practice");
    },
    className: "px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs sm:text-sm font-bold shadow-sm transition-colors"
  }, "4. B\u01B0\u1EDBc 2: D\u1ECBch 24 C\xE2u ho\xE0n ch\u1EC9nh \u2192")))), /*#__PURE__*/React.createElement(MdqhCoreRuleSection, null), /*#__PURE__*/React.createElement(MdqhPatternsSection, null), /*#__PURE__*/React.createElement("section", {
    id: "mdqh-phrase-practice",
    className: "scroll-mt-20 md:scroll-mt-8 rounded-2xl border border-teal-200/90 bg-teal-50/30 shadow-sm overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-5 sm:p-6 bg-white border-b border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-teal-100 text-teal-800 text-xs font-extrabold uppercase tracking-wider"
  }, "B\u01B0\u1EDBc 1 \u2022 X\xE2y n\u1EC1n t\u1EA3ng c\u1EE5m danh t\u1EEB m\u1EDF r\u1ED9ng"), /*#__PURE__*/React.createElement("h2", {
    className: "mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-950"
  }, "D\u1ECBch C\u1EE5m Danh T\u1EEB M\u1EDF B\u1EB1ng M\u1EC7nh \u0110\u1EC1 Quan H\u1EC7"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-sm sm:text-base text-slate-600"
  }, "Luy\u1EC7n gh\xE9p nhanh c\xE1c c\u1EE5m t\u1EEB c\u1ED1t l\xF5i nh\u01B0 ", /*#__PURE__*/React.createElement("em", null, "people who like pets, a university with a high ranking, people who live far away..."), " tr\u01B0\u1EDBc khi \u0111\u01B0a v\xE0o c\xE2u ho\xE0n ch\u1EC9nh.")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2.5 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-extrabold"
  }, "Ho\xE0n th\xE0nh: ", phraseSolvedCount, " / ", MDQH_PHRASE_ITEMS.length), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleResetAllPhrases,
    className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
  }, /*#__PURE__*/React.createElement(Repeat, {
    size: 15
  }), "L\xE0m l\u1EA1i t\u1EA5t c\u1EA3"))), /*#__PURE__*/React.createElement("div", {
    className: "mt-5 flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1"
  }, MDQH_PHRASE_FILTER_TABS.map(function (tab) {
    var isActive = phraseFilter === tab.id;
    return /*#__PURE__*/React.createElement("button", {
      key: tab.id,
      type: "button",
      onClick: function onClick() {
        return setPhraseFilter(tab.id);
      },
      className: "shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ".concat(isActive ? "bg-teal-700 text-white border-teal-700 shadow-sm" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900")
    }, tab.label);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4"
  }, filteredPhrases.map(function (item) {
    var globalIndex = MDQH_PHRASE_ITEMS.findIndex(function (x) {
      return x.id === item.id;
    });
    return /*#__PURE__*/React.createElement(MdqhPracticeCard, {
      key: item.id,
      item: item,
      index: globalIndex,
      resetTick: phraseResetTick,
      onSolvedChange: handlePhraseSolvedChange,
      isPhrase: true
    });
  }))), /*#__PURE__*/React.createElement("section", {
    id: "mdqh-sentence-practice",
    className: "scroll-mt-20 md:scroll-mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 shadow-sm overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-5 sm:p-6 bg-white border-b border-slate-200"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col lg:flex-row lg:items-center justify-between gap-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-extrabold uppercase tracking-wider"
  }, "B\u01B0\u1EDBc 2 \u2022 Gh\xE9p v\xE0o c\xE2u giao ti\u1EBFp & Speaking ho\xE0n ch\u1EC9nh"), /*#__PURE__*/React.createElement("h2", {
    className: "mt-1.5 text-2xl sm:text-3xl font-extrabold text-slate-950"
  }, "D\u1ECBch C\xE2u M\u1EC7nh \u0110\u1EC1 Quan H\u1EC7 Th\u1EF1c T\u1EBF Sang Ti\u1EBFng Anh"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-sm sm:text-base text-slate-600"
  }, "24 c\xE2u ch\u1ECDn l\u1ECDc t\u1EF1 nhi\xEAn nh\u1EA5t m\u1EDF r\u1ED9ng cho ", /*#__PURE__*/React.createElement("strong", null, "Danh t\u1EEB \u0111\u1EE9ng tr\u01B0\u1EDBc"), " (", /*#__PURE__*/React.createElement("em", null, "who, which, that, where, when, why"), ") v\xE0 m\u1EDF r\u1ED9ng cho ", /*#__PURE__*/React.createElement("strong", null, "C\u1EA3 m\u1EC7nh \u0111\u1EC1 ph\xEDa tr\u01B0\u1EDBc"), " (", /*#__PURE__*/React.createElement("em", null, ", which"), ").")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap items-center gap-2.5 shrink-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-extrabold"
  }, "Ho\xE0n th\xE0nh: ", sentenceSolvedCount, " / ", MDQH_SENTENCE_ITEMS.length), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleResetAllSentences,
    className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
  }, /*#__PURE__*/React.createElement(Repeat, {
    size: 15
  }), "L\xE0m l\u1EA1i t\u1EA5t c\u1EA3"))), /*#__PURE__*/React.createElement("div", {
    className: "mt-5 flex items-center gap-2 overflow-x-auto hide-scrollbar pb-1"
  }, MDQH_SENTENCE_FILTER_TABS.map(function (tab) {
    var isActive = sentenceFilter === tab.id;
    return /*#__PURE__*/React.createElement("button", {
      key: tab.id,
      type: "button",
      onClick: function onClick() {
        return setSentenceFilter(tab.id);
      },
      className: "shrink-0 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all ".concat(isActive ? "bg-slate-900 text-white border-slate-900 shadow-sm" : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900")
    }, tab.label);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4"
  }, filteredSentences.map(function (item) {
    var globalIndex = MDQH_SENTENCE_ITEMS.findIndex(function (x) {
      return x.id === item.id;
    });
    return /*#__PURE__*/React.createElement(MdqhPracticeCard, {
      key: item.id,
      item: item,
      index: globalIndex,
      resetTick: sentenceResetTick,
      onSolvedChange: handleSentenceSolvedChange,
      isPhrase: false
    });
  }))));
};