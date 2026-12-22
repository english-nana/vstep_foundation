"use strict";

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
// BÀI HỌC: CÂU GHÉP (COMPOUND SENTENCES)
// Thiết kế gọn theo phong cách Quản lý lớp học:
// 1. Quy tắc nối câu | 2. 4 từ nối cốt lõi | 3. 20 câu luyện viết (gợi ý vừa phải)
// ==========================================

var cauGhepExpandContractions = function cauGhepExpandContractions(text) {
  return String(text || "").replace(/[‘’`]/g, "'").replace(/\b(i|you|we|they|he|she)'d\s+really\s+like\b/gi, "$1 would really like").replace(/\b(i|you|we|they|he|she)'d\s+like\b/gi, "$1 would like").replace(/\b([a-z]+)'s\s+(not|very|really|quite|pretty|rather|extremely|always|also|cool|small|near|close|located|in|essential|important|necessary)\b/gi, "$1 is $2").replace(/\bi'm\b/gi, "i am").replace(/\bi'll\b/gi, "i will").replace(/\bi've\b/gi, "i have").replace(/\byou're\b/gi, "you are").replace(/\byou'll\b/gi, "you will").replace(/\byou've\b/gi, "you have").replace(/\bwe're\b/gi, "we are").replace(/\bwe'll\b/gi, "we will").replace(/\bwe've\b/gi, "we have").replace(/\bthey're\b/gi, "they are").replace(/\bthey'll\b/gi, "they will").replace(/\bthey've\b/gi, "they have").replace(/\bhe's\b/gi, "he is").replace(/\bshe's\b/gi, "she is").replace(/\bit's\b/gi, "it is").replace(/\bthere's\b/gi, "there is").replace(/\bthat's\b/gi, "that is").replace(/\bdon't\b/gi, "do not").replace(/\bdoesn't\b/gi, "does not").replace(/\bdidn't\b/gi, "did not").replace(/\bisn't\b/gi, "is not").replace(/\baren't\b/gi, "are not").replace(/\bwasn't\b/gi, "was not").replace(/\bweren't\b/gi, "were not").replace(/\bwon't\b/gi, "will not").replace(/\bcan't\b/gi, "cannot").replace(/\bcouldn't\b/gi, "could not").replace(/\bshouldn't\b/gi, "should not").replace(/\bwouldn't\b/gi, "would not").replace(/\bhaven't\b/gi, "have not").replace(/\bhasn't\b/gi, "has not");
};
var cauGhepNormalizeSpelling = function cauGhepNormalizeSpelling(text) {
  return cauGhepExpandContractions(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\bco-worker(s)?\b/g, "coworker$1").replace(/\bhome\s+town\b/g, "hometown").replace(/\bcentre\b/g, "center").replace(/\bcosy\b/g, "cozy").replace(/\bfavourite(s)?\b/g, "favorite$1").replace(/\bpractise(d|s)?\b/g, "practice$1").replace(/\bpractising\b/g, "practicing").replace(/\btravelling\b/g, "traveling").replace(/\btravelled\b/g, "traveled").replace(/\bdalat\b/g, "da lat").replace(/\bdanang\b/g, "da nang").replace(/\b1\b/g, "one").replace(/\b2\b/g, "two").replace(/\b3\b/g, "three").replace(/\b4\b/g, "four").replace(/\b5\b/g, "five").replace(/&/g, "and").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
};
var CAU_GHEP_ITEM_SYNONYMS = {
  "cg-01": [[/\b(pretty|rather)\s+small\b/g, "quite small"], [/\breally\s+peaceful\b/g, "very peaceful"], [/\bcomfortable\b/g, "pleasant"], [/\bbut\s+life\s+here\b/g, "but the pace of life here"]],
  "cg-02": [[/^(the\s+people|locals)\b/g, "people"], [/\breally\s+friendly\b/g, "very friendly"], [/\bso\s+they\b/g, "and they"], [/\bready\s+to\s+help\b/g, "willing to help"], [/\bvisitors\b/g, "tourists"]],
  "cg-03": [[/\bflat\b/g, "apartment"], [/^my\s+apartment\b/g, "my current apartment"], [/\bnot\s+too\b/g, "not very"], [/\b(big|large)\b/g, "spacious"], [/\breally\s+cozy\b/g, "very cozy"]],
  "cg-05": [[/^the\s+summer\b/g, "summer"], [/\b(really|very)\s+hot\b/g, "extremely hot"], [/\bmuggy\b/g, "humid"], [/\bprefer\s+to\s+stay\b/g, "prefer staying"]],
  "cg-06": [[/\bpretty\b/g, "quite"], [/\baffordable\b/g, "reasonable"], [/\b(the\s+)?public\s+transportation\b/g, "public transport"], [/\bthe\s+public\s+transport\b/g, "public transport"], [/\breally\s+convenient\b/g, "very convenient"]],
  "cg-07": [[/\breally\s+(like|enjoy)\b/g, "really love"], [/\blove\s+to\s+cook\b/g, "love cooking"], [/\boften\b/g, "usually"]],
  "cg-08": [[/\b(stay\s+alert|keep\s+awake)\b/g, "stay awake"], [/\b(more\s+focused|concentrate\s+better)\b/g, "focused"], [/\bhave\s+a\s+cup\b/g, "drink a cup"]],
  "cg-09": [[/\b(little\s+restaurant|small\s+eatery)\b/g, "small restaurant"], [/\bis\s+located\s+in\b/g, "is in"], [/\band\s+the\s+food\b/g, "but the food"], [/\b(extremely|very)\s+(good|delicious|tasty)\b/g, "really good"], [/\b(delicious|tasty)\b/g, "good"], [/\baffordable\b/g, "cheap"]],
  "cg-11": [[/\boften\b/g, "usually"], [/\b(light|gentle)\s+music\b/g, "soft music"], [/\bto\s+unwind\b/g, "to relax"], [/\bor\s+chat\b/g, "or i chat"], [/\btalk\s+(with|to)\b/g, "chat with"]],
  "cg-12": [[/\bcomplete\b/g, "finish"], [/\bhomework\b/g, "assignment"], [/\ba\s+little\s+tired\b/g, "a bit tired"]],
  "cg-13": [[/\bpretty\b/g, "quite"], [/\bdemanding\b/g, "challenging"], [/\bcollege\s+major\b/g, "university major"], [/\bprofessors\b/g, "lecturers"], [/\bhelpful\s+to\b/g, "supportive of"]],
  "cg-14": [[/\b((very|really)\s+)?(essential|necessary|important)\b/g, "very important"], [/\bfuture\s+job\b/g, "future career"]],
  "cg-15": [[/^at\s+weekends\b/g, "on weekends"], [/\boften\b/g, "usually"], [/\ba\s+cafe\b/g, "a coffee shop"], [/\bmy\s+best\s+friends?\b/g, "my close friends"], [/\bor\s+just\s+stay\b/g, "or i just stay"], [/\bstay\s+home\b/g, "stay at home"], [/\bhome\s+and\s+read\b/g, "home to read"]],
  "cg-16": [[/\bat\s+the\s+park\b/g, "in the park"], [/\b(helps\s+me\s+(reduce|relieve)\s+stress(\s+very\s+effectively|\s+effectively)?|helps\s+me\s+relax\s+a\s+lot)\b/g, "really helps me relax"], [/\band\s+this\s+habit\s+(really\s+)?helps\b/g, "and it really helps"], [/\band\s+it\s+helps\s+me\s+relax\b/g, "and it really helps me relax"]],
  "cg-18": [[/\bcolleagues\b/g, "coworkers"], [/\b(easygoing|friendly)\b/g, "sociable"], [/\b(and|so)\s+the\s+work(ing)?\b/g, "so the working"], [/\benvironment\b/g, "atmosphere"], [/\bfun\s+and\s+comfortable\b/g, "cheerful and comfortable"]],
  "cg-19": [[/^the\s+traffic\b/g, "traffic"], [/\bat\s+rush\s+hour\b/g, "during rush hour"], [/\b(extremely|very)\s+(heavy|bad|congested)\b/g, "really heavy"], [/\b(congested|bad)\b/g, "heavy"], [/\boften\b/g, "usually"], [/\bgo\s+to\s+school\s+by\s+bus\b/g, "take the bus to school"]],
  "cg-20": [[/\b(very\s+beautiful|stunning|breathtaking|gorgeous)\b/g, "beautiful"], [/\bhas\s+beautiful\s+scenery\b/g, "has beautiful natural scenery"]],
  "cg-21": [[/\b(traveling\s+on\s+my\s+own|solo\s+travel|independent\s+travel)\b/g, "traveling independently"], [/\btakes\s+more\b/g, "requires more"], [/\bbrings\s+me\b/g, "gives me"], [/\bmore\s+freedom\b/g, "freedom"]],
  "cg-23": [[/\bmy\s+close\s+friend\s+and\s+i\b/g, "my best friend and i"], [/\bmake\s+video\s+calls\s+to\s+each\s+other\b/g, "video call each other"]],
  "cg-24": [[/\boften\b/g, "usually"], [/\bshop\s+for\s+clothes\b/g, "buy clothes"], [/\bon\s+sale\b/g, "during sales"], [/\bor\s+go\b/g, "or i go"], [/\bshopping\s+(mall|center)\b/g, "mall"], [/\b(walk|stroll)\s+around\s+the\s+mall\b/g, "go window shopping at the mall"], [/\bolder\s+sister\b/g, "sister"]]
};
var cauGhepNormalizeForItem = function cauGhepNormalizeForItem(text, itemId) {
  var norm = cauGhepNormalizeSpelling(text);
  var rules = CAU_GHEP_ITEM_SYNONYMS[itemId] || [];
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
var cauGhepIsMatch = function cauGhepIsMatch(userAnswer, item) {
  var allAccepted = [item.en].concat(_toConsumableArray(item.accepted || []));
  var normUser = cauGhepNormalizeForItem(userAnswer, item.id);
  if (!normUser) return false;
  return allAccepted.some(function (ans) {
    return cauGhepNormalizeForItem(ans, item.id) === normUser;
  });
};

// Phát hiện lỗi nối 2 câu đơn bằng dấu phẩy (Comma Splice) hoặc dùng nhầm ', however,'
var cauGhepDetectErrorType = function cauGhepDetectErrorType(rawAnswer) {
  var text = String(rawAnswer || "").trim();
  if (!text) return "none";
  if (/,\s*(however|therefore|moreover|furthermore|nevertheless|consequently)\b/i.test(text)) {
    return "conjunctive_adverb_splice";
  }
  if (text.includes(",") && !text.includes(";")) {
    var strippedIntro = text.replace(/^(on weekends|at weekends|on weekdays|after dinner|after school|after work|last night|this morning|every morning|every evening|every day|every weekend|in summer|in winter|in my free time|in my hometown|during rush hour|right now|currently|nowadays|honestly|personally|actually)\s*,\s*/i, "");
    var commaIndex = strippedIntro.indexOf(",");
    if (commaIndex !== -1) {
      var leftClause = strippedIntro.slice(0, commaIndex).trim();
      var rightClause = strippedIntro.slice(commaIndex + 1).trim();
      var leftWordCount = leftClause ? leftClause.split(/\s+/).length : 0;
      var rightWordCount = rightClause ? rightClause.split(/\s+/).length : 0;
      var startsWithConjunction = /^(and|but|so|or|yet|nor|because|since|although|though|while|whereas|if|when|which|who)\b/i.test(rightClause);
      var rightLooksLikeClause = /\b(i|you|we|they|he|she|it|there|am|is|are|was|were|be|have|has|had|do|does|did|can|could|will|would|should|i'm|it's|they're|we're|don't|doesn't|isn't|aren't|prefer|feel|feels|go|goes|stay|stays|chat|chats|talk|talks|live|lives|help|helps|make|makes|give|gives|require|requires|practice|practise|drink|drinks|buy|buys|shop|shops|take|takes|walk|walks|video)\b/i.test(rightClause);
      if (leftWordCount >= 3 && rightWordCount >= 3 && !startsWithConjunction && rightLooksLikeClause) {
        return "comma_splice";
      }
    }
  }
  return "general";
};

// --- 2. 4 TỪ NỐI CỐT LÕI ---
var CAU_GHEP_CONNECTORS = [{
  num: "01",
  title: "Thêm ý (và)",
  formula: "S1 + V1, and S2 + V2",
  desc: "Nối hai ý cùng chiều để bổ sung thêm đặc điểm hoặc lợi ích liên quan.",
  exampleLeft: "Da Lat has nice views",
  exampleConnector: ", and ",
  exampleRight: "the weather is cool all year."
}, {
  num: "02",
  title: "Tương phản (nhưng)",
  formula: "S1 + V1, but S2 + V2",
  desc: "Khen một điểm rồi nêu hạn chế (hoặc ngược lại) khi mở rộng câu trả lời.",
  exampleLeft: "I really love cooking at home",
  exampleConnector: ", but ",
  exampleRight: "I am usually too busy on weekdays."
}, {
  num: "03",
  title: "Kết quả (nên / vì vậy)",
  formula: "S1 + V1, so S2 + V2",
  desc: "Nêu lý do ở vế trước và kết quả/thói quen ở vế sau (tự nhiên hơn 'therefore').",
  exampleLeft: "Coffee helps me stay awake and focused",
  exampleConnector: ", so ",
  exampleRight: "I always drink a cup every morning."
}, {
  num: "04",
  title: "Lựa chọn (hoặc)",
  formula: "S1 + V1, or S2 + V2",
  desc: "Kể 2 hoạt động thay đổi tùy hoàn cảnh khi nói về thói quen, cuối tuần.",
  exampleLeft: "On weekends, I usually go to a cafe with friends",
  exampleConnector: ", or ",
  exampleRight: "I just stay at home to read books."
}];

// --- 3. 20 CÂU LUYỆN VIẾT (GỢI Ý VỪA PHẢI — CHỈ ĐƯA TỪ KHÓ, KHÔNG CHO SẴN KHUNG CÂU HAY TỪ NỐI) ---
var CAU_GHEP_SPEAKING_ITEMS = [
// Quê hương, nhà ở & thời tiết (5)
{
  id: "cg-01",
  categoryLabel: "My Hometown",
  vn: "Quê mình khá nhỏ, nhưng nhịp sống ở đây rất yên bình và dễ chịu.",
  en: "My hometown is quite small, but the pace of life here is very peaceful and pleasant.",
  accepted: ["My hometown is pretty small, but the pace of life here is very peaceful and pleasant.", "My hometown is rather small, but the pace of life here is very peaceful and pleasant.", "My hometown is quite small, but the pace of life here is really peaceful and pleasant.", "My hometown is quite small, but the pace of life here is very peaceful and comfortable.", "My hometown is pretty small, but the pace of life here is very peaceful and comfortable.", "My hometown is quite small, but life here is very peaceful and pleasant.", "My hometown is quite small, but life here is very peaceful and comfortable."],
  hints: ["the pace of life: nhịp sống", "pleasant (adj): dễ chịu"],
  note: "Cả hai vế đều có S + V riêng nên cần ', but' ở giữa."
}, {
  id: "cg-02",
  categoryLabel: "My Hometown",
  vn: "Người dân ở quê mình rất thân thiện, họ luôn sẵn sàng giúp đỡ khách du lịch.",
  en: "People in my hometown are very friendly, and they are always willing to help tourists.",
  accepted: ["People in my hometown are very friendly, and they are always ready to help tourists.", "People in my hometown are really friendly, and they are always willing to help tourists.", "People in my hometown are very friendly, so they are always willing to help tourists.", "People in my hometown are very friendly, so they are always ready to help tourists.", "The people in my hometown are very friendly, and they are always willing to help tourists.", "The people in my hometown are very friendly, and they are always ready to help tourists.", "Locals in my hometown are very friendly, and they are always willing to help tourists.", "People in my hometown are very friendly, and they are always willing to help visitors.", "People in my hometown are very friendly, so they are always willing to help visitors."],
  hints: ["be willing to: sẵn sàng"],
  note: "Tiếng Việt nối bằng dấu phẩy nhưng tiếng Anh bắt buộc thêm ', and' hoặc ', so' trước 'they'."
}, {
  id: "cg-03",
  categoryLabel: "Accommodation",
  vn: "Căn hộ hiện tại của mình không quá rộng, nhưng nó rất ấm cúng và tràn ngập ánh sáng tự nhiên.",
  en: "My current apartment is not very spacious, but it is very cozy and full of natural light.",
  accepted: ["My current flat is not very spacious, but it is very cozy and full of natural light.", "My current apartment is not too spacious, but it is very cozy and full of natural light.", "My current flat is not too spacious, but it is very cozy and full of natural light.", "My current apartment is not too big, but it is very cozy and full of natural light.", "My current flat is not too big, but it is very cozy and full of natural light.", "My current apartment is not very large, but it is very cozy and full of natural light.", "My apartment is not very spacious, but it is very cozy and full of natural light.", "My current apartment is not very spacious, but it is really cozy and full of natural light."],
  hints: ["spacious (adj): rộng rãi", "cozy (adj): ấm cúng"],
  note: "Mẫu 'is not very ..., but it is ...' dùng rất tự nhiên khi mô tả nhà cửa hoặc phòng ở."
}, {
  id: "cg-05",
  categoryLabel: "Weather",
  vn: "Mùa hè ở thành phố của mình cực kỳ nóng và oi bức, nên mình thích ở trong phòng có máy lạnh hơn.",
  en: "Summer in my city is extremely hot and humid, so I prefer staying in an air-conditioned room.",
  accepted: ["The summer in my city is extremely hot and humid, so I prefer staying in an air-conditioned room.", "Summer in my city is extremely hot and humid, so I prefer to stay in an air-conditioned room.", "The summer in my city is extremely hot and humid, so I prefer to stay in an air-conditioned room.", "Summers in my city are extremely hot and humid, so I prefer staying in an air-conditioned room.", "Summer in my city is really hot and humid, so I prefer staying in an air-conditioned room.", "Summer in my city is very hot and humid, so I prefer staying in an air-conditioned room.", "Summer in my city is extremely hot and muggy, so I prefer staying in an air-conditioned room."],
  hints: ["humid (adj): oi bức", "air-conditioned: có máy lạnh"],
  note: "Sau prefer dùng V-ing hoặc to Vo; dùng 'an' trước air-conditioned room."
}, {
  id: "cg-06",
  categoryLabel: "City Life",
  vn: "Chi phí sinh hoạt ở đây khá hợp lý, và giao thông công cộng cũng rất thuận tiện.",
  en: "The cost of living here is quite reasonable, and public transport is also very convenient.",
  accepted: ["The cost of living here is quite reasonable, and public transportation is also very convenient.", "The cost of living here is pretty reasonable, and public transport is also very convenient.", "The cost of living here is quite affordable, and public transport is also very convenient.", "The cost of living here is quite reasonable, and the public transport is also very convenient.", "The cost of living here is quite reasonable, and public transport is very convenient too.", "Living costs here are quite reasonable, and public transport is also very convenient."],
  hints: ["cost of living: chi phí sinh hoạt", "reasonable (adj): hợp lý"],
  note: "The cost (số ít) và public transport (không đếm được) đều đi với động từ is."
},
// Ăn uống & thói quen hằng ngày (5)
{
  id: "cg-07",
  categoryLabel: "Home Cooking",
  vn: "Mình rất thích tự nấu ăn ở nhà, nhưng các ngày trong tuần mình thường quá bận rộn.",
  en: "I really love cooking at home, but I am usually too busy on weekdays.",
  accepted: ["I really like cooking at home, but I am usually too busy on weekdays.", "I really enjoy cooking at home, but I am usually too busy on weekdays.", "I really love cooking at home, but I am often too busy on weekdays.", "I really like cooking at home, but I am often too busy on weekdays.", "I really enjoy cooking at home, but I am often too busy on weekdays.", "I really love to cook at home, but I am usually too busy on weekdays.", "I really love cooking by myself at home, but I am usually too busy on weekdays.", "I really love cooking at home, but on weekdays I am usually too busy."],
  hints: ["on weekdays: các ngày trong tuần"],
  note: "Trạng từ tần suất usually/often đứng sau tobe (I am usually too busy)."
}, {
  id: "cg-08",
  categoryLabel: "Morning Routine",
  vn: "Cà phê giúp mình tỉnh táo và tập trung hơn, vì vậy mình luôn uống một tách vào mỗi buổi sáng.",
  en: "Coffee helps me stay awake and focused, so I always drink a cup every morning.",
  accepted: ["Coffee helps me stay awake and more focused, so I always drink a cup every morning.", "Coffee helps me stay awake and concentrate better, so I always drink a cup every morning.", "Coffee helps me stay alert and focused, so I always drink a cup every morning.", "Coffee helps me stay awake and focused, so I always have a cup every morning.", "Coffee helps me stay awake and more focused, so I always have a cup every morning.", "Coffee helps me keep awake and focused, so I always drink a cup every morning."],
  hints: ["stay awake: tỉnh táo", "focused (adj): tập trung"],
  note: "Coffee không đếm được nên chia động từ số ít (helps)."
}, {
  id: "cg-09",
  categoryLabel: "Eating Out",
  vn: "Quán ăn nhỏ đó nằm trong một con hẻm yên tĩnh, đồ ăn ở đó lại rất ngon và rẻ.",
  en: "That small restaurant is in a quiet alley, but the food there is really good and cheap.",
  accepted: ["That small restaurant is located in a quiet alley, but the food there is really good and cheap.", "That small restaurant is in a quiet alley, and the food there is really good and cheap.", "That small restaurant is in a quiet alley, but the food there is really delicious and cheap.", "That small restaurant is in a quiet alley, and the food there is really delicious and cheap.", "That little restaurant is in a quiet alley, but the food there is really good and cheap.", "That small restaurant is in a quiet alley, but the food there is really tasty and affordable.", "That small restaurant is in a quiet alley, but the food there is very tasty and cheap.", "That small restaurant is in a quiet alley, but the food there is very good and cheap."],
  hints: ["alley (n): con hẻm"],
  note: "Dù tiếng Việt không có chữ 'nhưng', tiếng Anh vẫn bắt buộc thêm ', but' (hoặc ', and') giữa hai mệnh đề."
}, {
  id: "cg-11",
  categoryLabel: "Evening Routine",
  vn: "Sau bữa tối, mình thường nghe nhạc nhẹ để thư giãn, hoặc mình trò chuyện với bố mẹ ở phòng khách.",
  en: "After dinner, I usually listen to soft music to relax, or I chat with my parents in the living room.",
  accepted: ["After dinner, I usually listen to soft music to relax, or chat with my parents in the living room.", "After dinner, I often listen to soft music to relax, or I chat with my parents in the living room.", "After dinner, I usually listen to light music to relax, or I chat with my parents in the living room.", "After dinner, I usually listen to gentle music to relax, or I chat with my parents in the living room.", "After dinner, I usually listen to soft music to unwind, or I chat with my parents in the living room.", "After dinner, I usually listen to soft music to relax, or I talk with my parents in the living room.", "After dinner, I usually listen to soft music to relax, or I talk to my parents in the living room."],
  hints: ["soft music: nhạc nhẹ", "chat with: trò chuyện với"],
  note: "Dùng ', or' để nêu 2 lựa chọn thói quen; listen luôn đi với giới từ to."
}, {
  id: "cg-12",
  categoryLabel: "Daily Life",
  vn: "Tối qua mình đã thức quá khuya để hoàn thành bài tập, nên sáng nay mình cảm thấy hơi mệt.",
  en: "Last night I stayed up too late to finish my assignment, so I feel a bit tired this morning.",
  accepted: ["I stayed up too late to finish my assignment last night, so I feel a bit tired this morning.", "Last night I stayed up too late to finish my homework, so I feel a bit tired this morning.", "I stayed up too late to finish my homework last night, so I feel a bit tired this morning.", "Last night I stayed up too late to complete my assignment, so I feel a little tired this morning.", "Last night I stayed up too late to finish my assignment, so I feel a little tired this morning.", "Last night I stayed up too late to finish my homework, so I feel a little tired this morning.", "Last night I stayed up too late to finish my assignment, so this morning I feel a bit tired.", "Last night I stayed up too late to finish my homework, so this morning I feel a bit tired."],
  hints: ["stay up late: thức khuya", "assignment (n): bài tập"],
  note: "Hai vế có thể chia 2 thì khác nhau theo mốc thời gian: Last night → stayed, this morning → feel."
},
// Học tập, công việc & sở thích (5)
{
  id: "cg-13",
  categoryLabel: "Study & Major",
  vn: "Chuyên ngành đại học của mình khá thử thách, nhưng các giảng viên luôn hỗ trợ sinh viên rất nhiệt tình.",
  en: "My university major is quite challenging, but the lecturers are always very supportive of students.",
  accepted: ["My major at university is quite challenging, but the lecturers are always very supportive of students.", "My university major is quite challenging, but the lecturers always support students enthusiastically.", "My university major is pretty challenging, but the lecturers are always very supportive.", "My university major is quite challenging, but the lecturers are always very supportive.", "My university major is quite challenging, but the lecturers are always very helpful to students.", "My college major is quite challenging, but the professors are always very supportive of students.", "My university major is quite demanding, but the lecturers are always very supportive of students."],
  hints: ["major (n): chuyên ngành", "supportive of: hỗ trợ nhiệt tình"],
  note: "supportive đi với giới từ of khi chỉ người được hỗ trợ."
}, {
  id: "cg-14",
  categoryLabel: "Learning English",
  vn: "Tiếng Anh rất cần thiết cho công việc tương lai của mình, vì vậy mình luyện nghe podcast mỗi ngày.",
  en: "English is very important for my future career, so I practice listening to podcasts every day.",
  accepted: ["English is essential for my future career, so I practice listening to podcasts every day.", "English is very necessary for my future job, so I practice listening to podcasts every day.", "English is very important for my future job, so I practice listening to podcasts every day.", "English is really essential for my future career, so I practice listening to podcasts every day.", "English is very essential for my future career, so I practice listening to podcasts every day.", "English is essential for my future job, so I practice listening to podcasts every day.", "English is necessary for my future career, so I practice listening to podcasts every day."],
  hints: ["practice + V-ing: luyện tập", "future career: công việc tương lai"],
  note: "Sau practice luôn dùng V-ing (practice listening), không dùng to listen."
}, {
  id: "cg-15",
  categoryLabel: "Free Time",
  vn: "Vào cuối tuần, mình thường đi cà phê với bạn thân, hoặc mình chỉ ở nhà đọc sách.",
  en: "On weekends, I usually go to a coffee shop with my close friends, or I just stay at home to read books.",
  accepted: ["On weekends, I usually go to a cafe with my close friends, or I just stay at home to read books.", "On weekends, I usually go to a coffee shop with my close friends, or I just stay home and read books.", "On weekends, I usually go to a cafe with my close friends, or I just stay home and read books.", "On weekends, I usually go to a coffee shop with my best friend, or I just stay at home to read books.", "On weekends, I usually go to a cafe with my best friend, or I just stay at home to read books.", "At weekends, I usually go to a coffee shop with my close friends, or I just stay at home to read books.", "On weekends, I usually hang out at a cafe with my close friends, or I just stay at home to read books.", "On weekends, I usually go to a cafe with my close friends, or just stay at home to read books."],
  hints: ["close friends: bạn thân"],
  note: "Dấu phẩy sau 'On weekends,' tách trạng ngữ thời gian; còn ', or' nối hai mệnh đề."
}, {
  id: "cg-16",
  categoryLabel: "Sports & Health",
  vn: "Mình chạy bộ ở công viên ba lần một tuần, và điều đó giúp mình thư giãn rất nhiều.",
  en: "I go jogging in the park three times a week, and it really helps me relax.",
  accepted: ["I jog in the park three times a week, and it really helps me relax.", "I go for a jog in the park three times a week, and it really helps me relax.", "I go jogging in the park three times a week, and it helps me relax a lot.", "I go jogging in the park three times a week, and it helps me reduce stress.", "I go jogging in the park three times a week, and this habit helps me reduce stress very effectively.", "I jog in the park three times a week, and this habit helps me reduce stress very effectively."],
  hints: ["go jogging: chạy bộ"],
  note: "Dùng ', and it / this habit helps me...' để nối thêm lợi ích của hoạt động."
}, {
  id: "cg-18",
  categoryLabel: "Workplace",
  vn: "Đồng nghiệp ở công ty mình rất hòa đồng, không khí làm việc lúc nào cũng vui vẻ và thoải mái.",
  en: "My coworkers are very sociable, so the working atmosphere is always cheerful and comfortable.",
  accepted: ["My colleagues are very sociable, so the working atmosphere is always cheerful and comfortable.", "My coworkers are very friendly, so the working atmosphere is always cheerful and comfortable.", "My colleagues are very easygoing, so the working atmosphere is always cheerful and comfortable.", "My coworkers are very sociable, and the working atmosphere is always cheerful and comfortable.", "My colleagues are very sociable, and the working atmosphere is always cheerful and comfortable.", "Coworkers at my company are very sociable, so the working atmosphere is always cheerful and comfortable.", "Colleagues at my company are very sociable, so the working atmosphere is always cheerful and comfortable.", "Coworkers at my company are very sociable, so the working environment is always cheerful and comfortable.", "My colleagues are very sociable, so the work environment is always fun and comfortable."],
  hints: ["sociable (adj): hòa đồng", "working atmosphere: không khí làm việc"],
  note: "Dù tiếng Việt không có 'vì vậy' hay 'và', sang tiếng Anh vẫn cần ', so' hoặc ', and' nối hai câu đơn."
},
// Du lịch, đi lại & đời sống (5)
{
  id: "cg-19",
  categoryLabel: "Transport",
  vn: "Giao thông giờ cao điểm rất đông xe, nên mình thường đi xe buýt đi học.",
  en: "Traffic during rush hour is really heavy, so I usually take the bus to school.",
  accepted: ["The traffic during rush hour is really heavy, so I usually take the bus to school.", "Traffic during rush hour is very heavy, so I usually take the bus to school.", "Traffic during rush hour is really heavy, so I usually go to school by bus.", "The traffic during rush hour is very heavy, so I usually go to school by bus.", "Traffic during rush hour is really bad, so I usually take the bus to school.", "Traffic during rush hour is extremely heavy, so I usually take the bus to school.", "Traffic during rush hour is extremely heavy, so I usually go to school by bus."],
  hints: ["rush hour: giờ cao điểm", "heavy traffic: giao thông đông"],
  note: "Traffic không đếm được (dùng is); giao thông đông dùng heavy/bad thay vì crowded."
}, {
  id: "cg-20",
  categoryLabel: "Travelling",
  vn: "Đà Lạt có phong cảnh thiên nhiên tuyệt đẹp, và thời tiết ở đó mát mẻ quanh năm.",
  en: "Da Lat has beautiful natural scenery, and the weather there is cool all year round.",
  accepted: ["Da Lat has stunning natural scenery, and the weather there is cool all year round.", "Da Lat has breathtaking natural scenery, and the weather there is cool all year round.", "Da Lat has gorgeous natural scenery, and the weather there is cool all year round.", "Da Lat has very beautiful natural scenery, and the weather there is cool all year round.", "Da Lat has beautiful scenery, and the weather there is cool all year round.", "Da Lat has stunning scenery, and the weather there is cool all year round."],
  hints: ["natural scenery: phong cảnh thiên nhiên", "all year round: quanh năm"],
  note: "scenery và weather đều không đếm được nên không dùng a/an hay -s."
}, {
  id: "cg-21",
  categoryLabel: "Travel Style",
  vn: "Đi du lịch tự túc đòi hỏi nhiều sự chuẩn bị hơn, nhưng nó mang lại cho mình sự tự do và linh hoạt.",
  en: "Travelling independently requires more preparation, but it gives me freedom and flexibility.",
  accepted: ["Solo travel requires more preparation, but it gives me freedom and flexibility.", "Independent travel requires more preparation, but it gives me freedom and flexibility.", "Travelling on my own requires more preparation, but it gives me freedom and flexibility.", "Travelling independently requires more preparation, but it brings me freedom and flexibility.", "Travelling independently takes more preparation, but it gives me freedom and flexibility.", "Travelling independently requires more preparation, but it gives me more freedom and flexibility."],
  hints: ["travel independently: du lịch tự túc", "flexibility (n): sự linh hoạt"],
  note: "Chủ ngữ V-ing (Travelling independently) chia động từ số ít (requires)."
}, {
  id: "cg-23",
  categoryLabel: "Friends",
  vn: "Mình và bạn thân hiện sống ở hai thành phố khác nhau, nhưng bọn mình vẫn gọi video cho nhau vào mỗi cuối tuần.",
  en: "My best friend and I currently live in two different cities, but we still video call each other every weekend.",
  accepted: ["My best friend and I live in two different cities now, but we still video call each other every weekend.", "My best friend and I currently live in different cities, but we still video call each other every weekend.", "My best friend and I currently live in two different cities, but we still make video calls to each other every weekend.", "My best friend and I currently live in two different cities, but we still have a video call every weekend.", "My close friend and I currently live in two different cities, but we still video call each other every weekend.", "I and my best friend currently live in two different cities, but we still video call each other every weekend."],
  hints: ["video call each other: gọi video cho nhau"],
  note: "Khi ghép chủ ngữ có mình, thường đặt người khác trước: My best friend and I."
}, {
  id: "cg-24",
  categoryLabel: "Shopping",
  vn: "Mình thường mua quần áo trực tuyến vào các đợt giảm giá, hoặc mình đi dạo trung tâm thương mại cùng chị gái.",
  en: "I usually buy clothes online during sales, or I go window-shopping at the mall with my sister.",
  accepted: ["I usually shop for clothes online during sales, or I go window-shopping at the mall with my sister.", "I usually buy clothes online during sales, or I walk around the shopping mall with my sister.", "I usually buy clothes online during sales, or I stroll around the mall with my sister.", "I usually buy clothes online during sales, or I go to the shopping center with my sister.", "I usually buy clothes online during sales, or I go to the mall with my older sister.", "I usually buy clothes online on sale, or I walk around the shopping mall with my sister.", "I usually buy clothes online during sales, or go window-shopping at the mall with my sister."],
  hints: ["during sales: dịp giảm giá", "window-shopping: đi dạo ngắm đồ"],
  note: "go window-shopping là cụm tự nhiên nghĩa là đi dạo xem đồ mà không nhất thiết mua."
}];

// --- TIÊU ĐỀ SECTION GỌN ---
var CauGhepHeading = function CauGhepHeading(_ref) {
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
var CauGhepPracticeCard = function CauGhepPracticeCard(_ref2) {
  var item = _ref2.item,
    index = _ref2.index;
  var _useState = useState(""),
    _useState2 = _slicedToArray(_useState, 2),
    answer = _useState2[0],
    setAnswer = _useState2[1];
  var _useState3 = useState("idle"),
    _useState4 = _slicedToArray(_useState3, 2),
    status = _useState4[0],
    setStatus = _useState4[1]; // idle | empty | wrong | correct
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
      setErrorType("none");
      return;
    }
    if (cauGhepIsMatch(answer, item)) {
      setStatus("correct");
      setErrorType("none");
    } else {
      setStatus("wrong");
      setErrorType(cauGhepDetectErrorType(answer));
    }
  };
  var handleReset = function handleReset() {
    setAnswer("");
    setStatus("idle");
    setErrorType("none");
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
  }, "Nh\u1EADp c\xE2u tr\u1EA3 l\u1EDDi tr\u01B0\u1EDBc khi ki\u1EC3m tra."), isWrong && errorType === "comma_splice" && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#b91c1c]"
  }, "L\u1ED7i n\u1ED1i b\u1EB1ng d\u1EA5u ph\u1EA9y (Comma Splice). Th\xEAm t\u1EEB n\u1ED1i (and, but, so, or) gi\u1EEFa hai m\u1EC7nh \u0111\u1EC1."), isWrong && errorType === "conjunctive_adverb_splice" && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#b45309]"
  }, "However / Therefore kh\xF4ng n\u1ED1i \u0111\u01B0\u1EE3c 2 c\xE2u sau d\u1EA5u ph\u1EA9y. \u0110\u1ED5i sang , but ho\u1EB7c , so."), isWrong && errorType === "general" && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#b91c1c]"
  }, "Ch\u01B0a \u0111\xFAng. Ki\u1EC3m tra l\u1EA1i t\u1EEB n\u1ED1i, th\xEC \u0111\u1ED9ng t\u1EEB v\xE0 tr\u1EADt t\u1EF1 t\u1EEB \u1EDF c\u1EA3 hai v\u1EBF."), isCorrect && /*#__PURE__*/React.createElement("p", {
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
var LessonCauGhep = function LessonCauGhep() {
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
  }, "Speaking \xB7 IELTS & VSTEP")), /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight"
  }, "C\xE2u Gh\xE9p (Compound Sentences)"), /*#__PURE__*/React.createElement("p", {
    className: "mt-1.5 text-sm text-[#475569]"
  }, "N\u1EAFm quy t\u1EAFc n\u1ED1i 2 c\xE2u \u0111\u01A1n, 4 t\u1EEB n\u1ED1i c\u1ED1t l\xF5i v\xE0 luy\u1EC7n vi\u1EBFt 20 c\xE2u giao ti\u1EBFp.")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CauGhepHeading, {
    step: "01",
    title: "Quy t\u1EAFc n\u1ED1i 2 c\xE2u \u0111\u01A1n",
    subtitle: "Kh\xF4ng n\u1ED1i tr\u01A1 b\u1EB1ng d\u1EA5u ph\u1EA9y; b\u1EAFt bu\u1ED9c c\xF3 t\u1EEB n\u1ED1i sau d\u1EA5u ph\u1EA9y."
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#fca5a5] bg-[#fee2e2]/20 p-4 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wide text-[#b91c1c] mb-2"
  }, "Sai \xB7 N\u1ED1i ch\u1EC9 b\u1EB1ng d\u1EA5u ph\u1EA9y"), /*#__PURE__*/React.createElement("div", {
    className: "font-mono text-xs text-[#b91c1c] bg-white border border-[#fca5a5] rounded-[6px] px-2.5 py-1.5 inline-block mb-2.5"
  }, "S1 + V1 , S2 + V2"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-[#475569] leading-relaxed"
  }, "Trong ti\u1EBFng Anh, d\u1EA5u ph\u1EA9y kh\xF4ng c\xF3 ch\u1EE9c n\u0103ng n\u1ED1i 2 c\xE2u \u0111\u01A1n (l\u1ED7i Comma Splice).")), /*#__PURE__*/React.createElement("p", {
    className: "mt-3 pt-2.5 border-t border-[#fca5a5]/60 text-sm text-[#7f1d1d] line-through"
  }, "My hometown is small, life here is peaceful.")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#86efac] bg-[#dcfce7]/25 p-4 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold uppercase tracking-wide text-[#15803d] mb-2"
  }, "\u0110\xFAng \xB7 D\u1EA5u ph\u1EA9y + t\u1EEB n\u1ED1i"), /*#__PURE__*/React.createElement("div", {
    className: "font-mono text-xs text-[#15803d] bg-white border border-[#86efac] rounded-[6px] px-2.5 py-1.5 inline-block mb-2.5"
  }, "S1 + V1 , and / but / so / or S2 + V2"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-[#475569] leading-relaxed"
  }, "Ch\u1ECDn t\u1EEB n\u1ED1i theo quan h\u1EC7 \xFD gi\u1EEFa 2 v\u1EBF (th\xEAm \xFD, t\u01B0\u01A1ng ph\u1EA3n, k\u1EBFt qu\u1EA3, l\u1EF1a ch\u1ECDn).")), /*#__PURE__*/React.createElement("p", {
    className: "mt-3 pt-2.5 border-t border-[#86efac]/70 text-sm text-[#14532d]"
  }, "My hometown is small", /*#__PURE__*/React.createElement("strong", {
    className: "font-bold text-[#15803d]"
  }, ", but"), " life here is peaceful."))), /*#__PURE__*/React.createElement("p", {
    className: "mt-3 rounded-[10px] border border-[#e6e3da] bg-[#f0eee8]/70 px-4 py-2.5 text-xs sm:text-sm text-[#475569] leading-relaxed"
  }, /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, "L\u01B0u \xFD b\u1EABy t\u1EEB chuy\u1EC3n \xFD:"), " ", /*#__PURE__*/React.createElement("em", null, "however / therefore / moreover"), " kh\xF4ng n\u1ED1i 2 c\xE2u sau d\u1EA5u ph\u1EA9y (sai:", " ", /*#__PURE__*/React.createElement("code", {
    className: "font-mono text-xs text-[#b91c1c]"
  }, ", however,"), "). D\xF9ng", " ", /*#__PURE__*/React.createElement("code", {
    className: "font-mono text-xs text-[#0f172a]"
  }, ", but"), " /", " ", /*#__PURE__*/React.createElement("code", {
    className: "font-mono text-xs text-[#0f172a]"
  }, ", so"), " ho\u1EB7c t\xE1ch c\xE2u b\u1EB1ng d\u1EA5u ch\u1EA5m (", /*#__PURE__*/React.createElement("code", {
    className: "font-mono text-xs text-[#0f172a]"
  }, ". However,"), ").")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CauGhepHeading, {
    step: "02",
    title: "4 t\u1EEB n\u1ED1i c\u1ED1t l\xF5i",
    subtitle: "\u0110\u1EB7t d\u1EA5u ph\u1EA9y ngay tr\u01B0\u1EDBc t\u1EEB n\u1ED1i khi hai v\u1EBF \u0111\u1EC1u c\xF3 ch\u1EE7 ng\u1EEF v\xE0 \u0111\u1ED9ng t\u1EEB ri\xEAng."
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-3"
  }, CAU_GHEP_CONNECTORS.map(function (conn) {
    return /*#__PURE__*/React.createElement("div", {
      key: conn.num,
      className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] flex flex-col justify-between"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "px-2 py-0.5 rounded-[5px] bg-[#f0eee8] text-[#0f172a] text-[11px] font-bold"
    }, conn.num), /*#__PURE__*/React.createElement("h3", {
      className: "font-bold text-[15px] text-[#0f172a]"
    }, conn.title)), /*#__PURE__*/React.createElement("div", {
      className: "font-mono text-xs text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] rounded-[6px] px-2.5 py-1.5 inline-block mb-2.5"
    }, conn.formula), /*#__PURE__*/React.createElement("p", {
      className: "text-sm text-[#475569] leading-relaxed"
    }, conn.desc)), /*#__PURE__*/React.createElement("p", {
      className: "mt-3 pt-2.5 border-t border-[#e6e3da] text-sm text-[#0f172a]"
    }, conn.exampleLeft, /*#__PURE__*/React.createElement("strong", {
      className: "font-semibold text-[#2563eb]"
    }, conn.exampleConnector), conn.exampleRight));
  }))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(CauGhepHeading, {
    step: "03",
    title: "Luy\u1EC7n vi\u1EBFt c\xE2u gh\xE9p (20 c\xE2u)",
    subtitle: "T\u1EF1 d\u1ECBch tr\u01B0\u1EDBc; ch\xFA \xFD c\xE2u kh\xF4ng c\xF3 s\u1EB5n t\u1EEB n\u1ED1i ti\u1EBFng Vi\u1EC7t v\xE0 ch\u1EC9 b\u1EA5m G\u1EE3i \xFD khi c\u1EA7n."
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-2 gap-3"
  }, CAU_GHEP_SPEAKING_ITEMS.map(function (item, idx) {
    return /*#__PURE__*/React.createElement(CauGhepPracticeCard, {
      key: item.id,
      item: item,
      index: idx
    });
  }))));
};
