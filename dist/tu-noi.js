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
// BÀI HỌC: TỪ NỐI (CONJUNCTIONS & LINKING WORDS)
// Phong cách ấm, tối giản, dễ đọc lấy cảm hứng từ hệ thống Quản lý lớp học
// Ví dụ & bài tập dùng từ vựng gần gũi, dễ hiểu, tự nhiên trong giao tiếp & Speaking
// ==========================================

var renderTuNoiText = function renderTuNoiText(text) {
  return String(text).split(/\*\*(.+?)\*\*/g).map(function (part, idx) {
    return idx % 2 === 1 ? /*#__PURE__*/React.createElement("strong", {
      key: idx,
      className: "font-semibold text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] px-1.5 py-0.5 rounded-[5px]"
    }, part) : /*#__PURE__*/React.createElement(Fragment, {
      key: idx
    }, part);
  });
};
var TU_NOI_QUICK_MAP = [{
  id: "tu-noi-coordinating",
  step: "01",
  title: "Liên từ kết hợp",
  desc: "Nối hai ý ngang hàng trong cùng một câu.",
  chips: ["and", "but", "or", "so"]
}, {
  id: "tu-noi-subordinating",
  step: "02",
  title: "Liên từ phụ thuộc",
  desc: "Nói lý do, thời gian, điều kiện, mục đích, tương phản.",
  chips: ["because", "when", "if", "although"]
}, {
  id: "tu-noi-correlative",
  step: "03",
  title: "Liên từ tương quan",
  desc: "Đi theo cặp, hai vế cùng loại từ.",
  chips: ["both...and", "not only...but also", "whether + S + V"]
}, {
  id: "tu-noi-linkers",
  step: "04",
  title: "Từ chuyển ý",
  desc: "Đặt đầu câu mới để nối mạch khi nói và viết.",
  chips: ["However", "Also", "As a result"]
}];
var TU_NOI_COORDINATING = [{
  id: "and",
  word: "and",
  ipa: "/ænd/",
  meaning: "và",
  role: "Thêm thông tin cùng ý.",
  pattern: "A and B  |  S + V, and S + V",
  examples: [{
    tag: "Daily routine",
    en: "I wake up early **and** drink a cup of coffee.",
    vn: "Mình dậy sớm và uống một ly cà phê."
  }, {
    tag: "Hometown",
    en: "My hometown is quiet, **and** the people are very friendly.",
    vn: "Quê mình yên tĩnh, và mọi người rất thân thiện."
  }, {
    tag: "Free time",
    en: "On weekends, I like watching movies **and** meeting my friends.",
    vn: "Cuối tuần mình thích xem phim và gặp bạn bè."
  }]
}, {
  id: "but",
  word: "but",
  ipa: "/bʌt/",
  meaning: "nhưng",
  role: "Nối hai ý trái ngược nhau.",
  pattern: "S + V, but S + V",
  examples: [{
    tag: "Giao tiếp",
    en: "I want to go out tonight, **but** I have work tomorrow.",
    vn: "Tối nay mình muốn đi chơi, nhưng mai mình phải đi làm."
  }, {
    tag: "City life",
    en: "Living in the city is fun, **but** the rent is very high.",
    vn: "Sống ở thành phố vui, nhưng tiền thuê nhà rất cao."
  }, {
    tag: "Health",
    en: "I like running, **but** sometimes I feel too tired after work.",
    vn: "Mình thích chạy bộ, nhưng đôi khi đi làm về thấy mệt quá."
  }]
}, {
  id: "or",
  word: "or",
  ipa: "/ɔːr/",
  meaning: "hoặc / hay là",
  role: "Đưa ra lựa chọn.",
  pattern: "A or B  |  S + V, or S + V",
  examples: [{
    tag: "Giao tiếp",
    en: "Do you want to eat out, **or** should we cook at home?",
    vn: "Bạn muốn ra ngoài ăn hay nấu ở nhà?"
  }, {
    tag: "Free time",
    en: "In my free time, I usually read a book **or** listen to music.",
    vn: "Lúc rảnh mình thường đọc sách hoặc nghe nhạc."
  }, {
    tag: "Giao tiếp",
    en: "You can take the bus, **or** we can walk together.",
    vn: "Bạn có thể đi xe buýt, hoặc tụi mình cùng đi bộ."
  }]
}, {
  id: "so",
  word: "so",
  ipa: "/soʊ/",
  meaning: "nên / vì vậy",
  role: "Nói kết quả của ý trước.",
  pattern: "S + V, so S + V",
  examples: [{
    tag: "Work",
    en: "I live near my office, **so** I don't need to wake up too early.",
    vn: "Mình sống gần công ty nên không cần dậy quá sớm."
  }, {
    tag: "Giao tiếp",
    en: "It rained heavily this morning, **so** I took a taxi to work.",
    vn: "Sáng nay trời mưa to nên mình đi taxi đi làm."
  }, {
    tag: "Giao tiếp",
    en: "I am very busy this week, **so** let's meet next weekend.",
    vn: "Tuần này mình rất bận nên để cuối tuần sau gặp nhé."
  }]
}];
var TU_NOI_SUBORDINATING = [{
  id: "cause",
  title: "Nguyên nhân",
  hint: "because • since",
  tip: "Chỉ dùng 1 từ nối trong câu: không viết 'because ... so'.",
  items: [{
    word: "because",
    ipa: "/bɪˈkɔːz/",
    meaning: "bởi vì",
    note: "Dùng nhiều nhất khi giải thích lý do.",
    examples: [{
      en: "I take the bus **because** it is cheap and convenient.",
      vn: "Mình đi xe buýt vì nó rẻ và tiện."
    }, {
      en: "I learn English **because** I want to get a better job.",
      vn: "Mình học tiếng Anh vì muốn có công việc tốt hơn."
    }]
  }, {
    word: "since",
    ipa: "/sɪns/",
    meaning: "vì / kể từ khi",
    note: "Dùng khi lý do đã rõ hoặc nói mốc thời gian.",
    examples: [{
      en: "**Since** it is already late, let's go home now.",
      vn: "Vì trời muộn rồi nên mình về nhà thôi."
    }, {
      en: "I feel much better **since** I started sleeping early.",
      vn: "Mình thấy khỏe hơn nhiều từ khi ngủ sớm."
    }]
  }]
}, {
  id: "time",
  title: "Thời gian",
  hint: "when • while • before • after • as soon as",
  tip: "Nói về tương lai, động từ sau từ nối thời gian chia hiện tại đơn (không dùng 'will').",
  items: [{
    word: "when",
    ipa: "/wen/",
    meaning: "khi",
    examples: [{
      en: "**When** I feel tired, I listen to music and take a short walk.",
      vn: "Khi thấy mệt, mình nghe nhạc và đi dạo một chút."
    }, {
      en: "Call me **when** you get home.",
      vn: "Về tới nhà nhớ gọi mình nhé."
    }]
  }, {
    word: "while",
    ipa: "/waɪl/",
    meaning: "trong khi / còn",
    examples: [{
      en: "I like listening to music **while** I cook dinner.",
      vn: "Mình thích nghe nhạc trong khi nấu bữa tối."
    }, {
      en: "**While** my brother likes sports, I prefer reading books.",
      vn: "Trong khi anh trai thích thể thao, mình thích đọc sách hơn."
    }]
  }, {
    word: "before",
    ipa: "/bɪˈfɔːr/",
    meaning: "trước khi",
    examples: [{
      en: "I always check my bag **before** I leave the house.",
      vn: "Mình luôn kiểm tra túi trước khi ra khỏi nhà."
    }, {
      en: "Let's buy some snacks **before** the movie starts.",
      vn: "Mua ít đồ ăn vặt trước khi phim bắt đầu nhé."
    }]
  }, {
    word: "after",
    ipa: "/ˈæf.tər/",
    meaning: "sau khi",
    examples: [{
      en: "I felt happy **after** I finished the test.",
      vn: "Mình thấy vui sau khi làm xong bài kiểm tra."
    }, {
      en: "**After** dinner, my family sits together and watches TV.",
      vn: "Sau bữa tối, nhà mình ngồi cùng nhau xem TV."
    }]
  }, {
    word: "as soon as",
    ipa: "/əz suːn əz/",
    meaning: "ngay khi",
    examples: [{
      en: "**As soon as** I get home, I take a warm shower.",
      vn: "Ngay khi về nhà, mình đi tắm nước ấm."
    }, {
      en: "I will text you **as soon as** I arrive.",
      vn: "Mình sẽ nhắn bạn ngay khi tới nơi."
    }]
  }]
}, {
  id: "condition",
  title: "Điều kiện",
  hint: "if",
  tip: "Mệnh đề 'if' chia hiện tại đơn; mệnh đề chính dùng will hoặc modal verbs (can, should, may...).",
  items: [{
    word: "if",
    ipa: "/ɪf/",
    meaning: "nếu",
    examples: [{
      en: "**If** it rains tomorrow, I will stay home and rest.",
      vn: "Nếu ngày mai trời mưa, mình sẽ ở nhà nghỉ ngơi."
    }, {
      en: "**If** you visit Da Nang, you should try the local food.",
      vn: "Nếu bạn đi Đà Nẵng, bạn nên thử đồ ăn địa phương."
    }, {
      en: "**If** you need help, you can call me anytime.",
      vn: "Nếu bạn cần giúp đỡ, bạn có thể gọi cho mình bất cứ lúc nào."
    }]
  }]
}, {
  id: "purpose",
  title: "Mục đích",
  hint: "so that",
  tip: "Sau 'so that' dùng một mệnh đề đầy đủ (S + can / could / don't + V).",
  items: [{
    word: "so that",
    ipa: "/soʊ ðæt/",
    meaning: "để mà",
    examples: [{
      en: "I wake up early **so that** I can eat breakfast slowly.",
      vn: "Mình dậy sớm để ăn sáng từ từ, không bị vội."
    }, {
      en: "I turn off my phone **so that** I can focus on studying.",
      vn: "Mình tắt điện thoại để tập trung học."
    }, {
      en: "I save money every month **so that** I can travel with my friends.",
      vn: "Mình tiết kiệm tiền mỗi tháng để đi du lịch cùng bạn bè."
    }]
  }]
}, {
  id: "contrast",
  title: "Tương phản",
  hint: "although • even though",
  tip: "Không dùng chung 'although ... but'. Khi nói, 'even though' rất tự nhiên.",
  items: [{
    word: "although / even though",
    ipa: "/ɔːlˈðoʊ/",
    meaning: "mặc dù",
    examples: [{
      en: "**Although** I am tired, I still go for a short walk.",
      vn: "Mặc dù mệt, mình vẫn đi bộ một chút."
    }, {
      en: "I still love my hometown **although** it is much busier now.",
      vn: "Mình vẫn yêu quê, mặc dù giờ ở đó đông hơn nhiều."
    }, {
      en: "**Even though** the bus is cheap, most people here ride motorbikes.",
      vn: "Dù xe buýt rẻ, hầu hết mọi người ở đây vẫn đi xe máy."
    }]
  }]
}];
var TU_NOI_CORRELATIVE = [{
  pair: "not only A but also B",
  ipa: "/nɒt ˈoʊnli ... bʌt ˈɔːlsoʊ/",
  meaning: "không chỉ A mà còn B",
  note: "A và B phải cùng loại từ (tính từ, danh từ hoặc động từ).",
  examples: [{
    label: "Tính từ",
    en: "Exercise is **not only** good for your body **but also** good for your mind.",
    vn: "Tập thể dục không chỉ tốt cho cơ thể mà còn tốt cho tinh thần."
  }, {
    label: "Động từ",
    en: "That café **not only** has good coffee **but also** plays nice music.",
    vn: "Quán cà phê đó không chỉ có cà phê ngon mà còn mở nhạc hay."
  }, {
    label: "Lợi ích",
    en: "English **not only** helps you find a job **but also** helps you make new friends.",
    vn: "Tiếng Anh không chỉ giúp bạn tìm việc mà còn giúp kết bạn mới."
  }]
}, {
  pair: "both A and B",
  ipa: "/boʊθ ... ænd/",
  meaning: "cả A và B",
  note: "Khi làm chủ ngữ, động từ chia số nhiều (are / have / like...).",
  examples: [{
    label: "Danh từ",
    en: "I love **both** my family **and** my close friends.",
    vn: "Mình yêu cả gia đình lẫn những người bạn thân."
  }, {
    label: "Tính từ",
    en: "Da Lat is **both** peaceful **and** cheap for a weekend trip.",
    vn: "Đà Lạt vừa yên bình vừa rẻ cho chuyến đi cuối tuần."
  }, {
    label: "Danh từ",
    en: "Online classes save **both** time **and** money.",
    vn: "Học online giúp tiết kiệm cả thời gian lẫn tiền bạc."
  }]
}, {
  pair: "whether + S + V + (O)",
  badge: "Mệnh đề",
  ipa: "/ˈweðər/",
  meaning: "liệu ...",
  note: "Thường đứng sau 'not sure', 'don't know', 'ask', 'wonder' để nói về điều chưa chắc chắn.",
  examples: [{
    label: "Not sure",
    en: "I'm not sure **whether** he will come tonight.",
    vn: "Mình không chắc liệu tối nay anh ấy có đến không."
  }, {
    label: "Don't know",
    en: "I don't know **whether** I can finish this today.",
    vn: "Mình không biết liệu hôm nay mình có làm xong việc này không."
  }, {
    label: "Ask",
    en: "She asked me **whether** I liked the movie.",
    vn: "Cô ấy hỏi mình liệu mình có thích bộ phim đó không."
  }]
}];
var TU_NOI_LINKERS = [{
  id: "adding",
  title: "Thêm ý",
  en: "Adding ideas",
  use: "Thêm một ý hoặc một lợi ích cùng chiều.",
  speaking: ["Also", "Plus", "Besides"],
  writing: ["Moreover", "In addition", "Furthermore"],
  speakingExamples: [{
    en: "Walking keeps you healthy. **Also**, it saves money.",
    vn: "Đi bộ giúp khỏe người. Ngoài ra còn tiết kiệm tiền."
  }, {
    en: "My room is clean. **Plus**, it is very quiet.",
    vn: "Phòng mình sạch sẽ. Thêm nữa, nó rất yên tĩnh."
  }],
  writingExamples: [{
    en: "Working from home saves time. **In addition**, the schedule is flexible.",
    vn: "Làm việc ở nhà tiết kiệm thời gian. Thêm vào đó, lịch làm việc linh hoạt."
  }, {
    en: "Public buses are cheap. **Moreover**, they help reduce traffic.",
    vn: "Xe buýt công cộng rẻ. Hơn nữa, chúng giúp giảm kẹt xe."
  }]
}, {
  id: "result",
  title: "Kết quả",
  en: "Showing results",
  use: "Câu sau là kết quả của câu trước.",
  speaking: ["So", "That's why"],
  writing: ["Therefore", "As a result", "Consequently"],
  speakingExamples: [{
    en: "I live near my school, **so** I usually walk there.",
    vn: "Mình sống gần trường nên thường đi bộ tới lớp."
  }, {
    en: "I love coffee. **That's why** I drink a cup every morning.",
    vn: "Mình thích cà phê. Đó là lý do sáng nào mình cũng uống một ly."
  }],
  writingExamples: [{
    en: "More people shop online now. **As a result**, many shops offer delivery.",
    vn: "Giờ nhiều người mua online hơn. Kết quả là nhiều cửa hàng có giao hàng."
  }, {
    en: "He practiced English every day. **Therefore**, his speaking improved fast.",
    vn: "Anh ấy luyện tiếng Anh mỗi ngày. Vì vậy kỹ năng nói tiến bộ nhanh."
  }]
}, {
  id: "contrast",
  title: "Tương phản",
  en: "Contrasting ideas",
  use: "Đưa ra ý ngược lại hoặc mặt khác.",
  speaking: ["But", "Actually", "Still"],
  writing: ["However", "On the other hand", "In contrast"],
  speakingExamples: [{
    en: "My job is busy, **but** I really like my team.",
    vn: "Công việc mình bận, nhưng mình rất thích đồng nghiệp."
  }, {
    en: "It looks expensive. **Actually**, the price is pretty cheap.",
    vn: "Trông nó có vẻ đắt. Thật ra giá khá rẻ đấy."
  }],
  writingExamples: [{
    en: "City life is convenient. **However**, the rent is very high.",
    vn: "Sống ở thành phố tiện lợi. Tuy nhiên, tiền thuê nhà rất cao."
  }, {
    en: "Living with friends is cheaper. **On the other hand**, you have less private space.",
    vn: "Ở cùng bạn thì rẻ hơn. Mặt khác, bạn ít không gian riêng hơn."
  }]
}, {
  id: "sequence",
  title: "Trình tự",
  en: "Sequencing",
  use: "Sắp xếp ý theo thứ tự bước 1, 2, 3.",
  speaking: ["First of all", "Then", "After that", "Finally"],
  writing: ["Firstly", "To begin with", "Secondly", "Finally"],
  speakingExamples: [{
    en: "**First of all**, I wash my face and drink a glass of water.",
    vn: "Đầu tiên, mình rửa mặt và uống một ly nước."
  }, {
    en: "**After that**, I make breakfast and get ready for work.",
    vn: "Sau đó, mình làm bữa sáng và chuẩn bị đi làm."
  }],
  writingExamples: [{
    en: "**Firstly**, students should make a clear study plan.",
    vn: "Thứ nhất, học sinh nên lập kế hoạch học tập rõ ràng."
  }, {
    en: "**Finally**, they need to practice speaking every day.",
    vn: "Cuối cùng, các bạn cần luyện nói mỗi ngày."
  }]
}, {
  id: "examples",
  title: "Cho ví dụ",
  en: "Giving examples",
  use: "Cho ví dụ cụ thể để ý rõ ràng hơn.",
  speaking: ["For example", "Like", "Such as"],
  writing: ["For example", "For instance"],
  speakingExamples: [{
    en: "I like easy hobbies, **like** reading books and listening to music.",
    vn: "Mình thích các sở thích nhẹ nhàng như đọc sách và nghe nhạc."
  }, {
    en: "I eat healthy food, **such as** fruit, vegetables, and fish.",
    vn: "Mình ăn đồ lành mạnh, chẳng hạn như trái cây, rau và cá."
  }],
  writingExamples: [{
    en: "There are many ways to stay fit. **For example**, you can jog every morning.",
    vn: "Có nhiều cách để khỏe mạnh. Ví dụ, bạn có thể chạy bộ mỗi sáng."
  }, {
    en: "Technology makes studying easier. **For instance**, students can learn with free apps.",
    vn: "Công nghệ giúp việc học dễ hơn. Chẳng hạn, học sinh có thể học qua ứng dụng miễn phí."
  }]
}, {
  id: "conclusion",
  title: "Kết luận",
  en: "Concluding",
  use: "Tóm lại ý chính ở cuối câu trả lời hoặc cuối đoạn.",
  speaking: ["In conclusion", "To sum up"],
  writing: ["In conclusion"],
  speakingExamples: [{
    en: "**To sum up**, I really love living in my hometown.",
    vn: "Tóm lại, mình rất thích sống ở quê mình."
  }, {
    en: "**In conclusion**, daily practice is the best way to learn English.",
    vn: "Kết luận lại, luyện tập mỗi ngày là cách tốt nhất để học tiếng Anh."
  }],
  writingExamples: [{
    en: "**In conclusion**, good sleep helps us study and work better.",
    vn: "Kết luận lại, ngủ ngon giúp chúng ta học và làm việc tốt hơn."
  }, {
    en: "**In conclusion**, online learning brings many benefits to students.",
    vn: "Kết luận lại, học trực tuyến mang lại nhiều lợi ích cho học sinh."
  }]
}];

// --- 20 CÂU BÀI TẬP TỪ VỰNG DỄ, GẦN GŨI, KHÔNG TRÙNG VÍ DỤ LÝ THUYẾT ---
var TU_NOI_PRACTICE_QUESTIONS = [{
  id: "c1",
  group: "coordinating",
  context: "Shopping",
  sentence: "I want to buy that jacket, ___ it is too expensive.",
  options: ["but", "so", "or"],
  answer: "but",
  vn: "Mình muốn mua cái áo khoác đó, nhưng nó đắt quá.",
  explain: "Hai ý trái ngược (muốn mua vs đắt quá) → dùng ', but'."
}, {
  id: "c2",
  group: "coordinating",
  context: "Daily life",
  sentence: "I woke up late, ___ I missed the morning bus.",
  options: ["so", "but", "or"],
  answer: "so",
  vn: "Mình dậy muộn nên lỡ chuyến xe buýt buổi sáng.",
  explain: "Vế sau là kết quả của việc dậy muộn → dùng ', so'."
}, {
  id: "c3",
  group: "coordinating",
  context: "Food & drink",
  sentence: "Do you like tea ___ coffee in the morning?",
  options: ["or", "so", "but"],
  answer: "or",
  vn: "Buổi sáng bạn thích uống trà hay cà phê?",
  explain: "Hỏi hai lựa chọn → dùng 'or'."
}, {
  id: "c4",
  group: "coordinating",
  context: "Routine",
  sentence: "After work, I go to the gym ___ cook dinner at home.",
  options: ["and", "but", "or"],
  answer: "and",
  vn: "Tan làm về mình đi tập gym rồi nấu bữa tối ở nhà.",
  explain: "Thêm hoạt động tiếp theo cùng chiều → dùng 'and'."
}, {
  id: "c5",
  group: "coordinating",
  context: "Food",
  sentence: "The restaurant is very small, ___ the food is amazing.",
  options: ["but", "so", "and"],
  answer: "but",
  vn: "Quán ăn nhỏ lắm, nhưng đồ ăn ngon tuyệt.",
  explain: "Hai ý trái ngược (quán nhỏ vs đồ ăn ngon) → dùng ', but'."
}, {
  id: "s1",
  group: "subordinating",
  context: "Hobbies",
  sentence: "I like listening to music ___ I am cleaning my room.",
  options: ["while", "because", "if"],
  answer: "while",
  vn: "Mình thích nghe nhạc trong lúc dọn phòng.",
  explain: "Hai việc làm cùng một lúc → dùng 'while'."
}, {
  id: "s2",
  group: "subordinating",
  context: "Study",
  sentence: "I write down new words ___ I can remember them better.",
  options: ["so that", "although", "when"],
  answer: "so that",
  vn: "Mình ghi lại từ mới để nhớ kỹ hơn.",
  explain: "Chỉ mục đích (sau đó là S + can + V) → dùng 'so that'."
}, {
  id: "s3",
  group: "subordinating",
  context: "Friends",
  sentence: "___ we are good friends, we help each other a lot.",
  options: ["Since", "Before", "Unless"],
  answer: "Since",
  vn: "Vì tụi mình là bạn tốt nên hay giúp đỡ nhau.",
  explain: "Nêu lý do đã rõ ràng → dùng 'Since'."
}, {
  id: "s4",
  group: "subordinating",
  context: "Travel",
  sentence: "___ the weather was cold, we went to the beach.",
  options: ["Although", "Because", "As soon as"],
  answer: "Although",
  vn: "Mặc dù trời lạnh, tụi mình vẫn ra biển.",
  explain: "Hai ý trái ngược → dùng 'Although'."
}, {
  id: "s5",
  group: "subordinating",
  context: "Giao tiếp",
  sentence: "Call me ___ you arrive at the airport.",
  options: ["as soon as", "although", "so that"],
  answer: "as soon as",
  vn: "Gọi mình ngay khi bạn tới sân bay nhé.",
  explain: "Chỉ thời điểm ngay lập tức → dùng 'as soon as'."
}, {
  id: "r1",
  group: "correlative",
  context: "Place",
  sentence: "The night market is ___ fun ___ cheap.",
  options: ["both / and", "whether / or", "because / so"],
  answer: "both / and",
  vn: "Chợ đêm vừa vui vừa rẻ.",
  explain: "Nối hai tính từ song song → dùng 'both ... and'."
}, {
  id: "r2",
  group: "correlative",
  context: "Hobbies",
  sentence: "Reading books ___ gives you knowledge ___ helps you relax.",
  options: ["not only / but also", "both / or", "whether / and"],
  answer: "not only / but also",
  vn: "Đọc sách không chỉ cho bạn kiến thức mà còn giúp thư giãn.",
  explain: "Nhấn mạnh hai lợi ích song song → 'not only ... but also'."
}, {
  id: "r3",
  group: "correlative",
  context: "Food",
  sentence: "I don't know ___ to eat pizza ___ noodles tonight.",
  options: ["whether / or", "both / and", "not only / but also"],
  answer: "whether / or",
  vn: "Tối nay mình chưa biết nên ăn pizza hay mì.",
  explain: "Phân vân giữa hai lựa chọn → 'whether ... or'."
}, {
  id: "r4",
  group: "correlative",
  context: "Family",
  sentence: "___ my mom ___ my sister can cook very well.",
  options: ["Both / and", "Whether / or", "Not only / or"],
  answer: "Both / and",
  vn: "Cả mẹ mình và chị gái đều nấu ăn rất ngon.",
  explain: "Nối hai chủ ngữ ngang hàng → 'Both ... and'."
}, {
  id: "r5",
  group: "correlative",
  context: "School",
  sentence: "A good teacher should ___ explain clearly ___ listen to students.",
  options: ["not only / but also", "whether / or", "either / and"],
  answer: "not only / but also",
  vn: "Một giáo viên tốt không chỉ giảng dễ hiểu mà còn biết lắng nghe học sinh.",
  explain: "Hai hành động song song → 'not only ... but also'."
}, {
  id: "l1",
  group: "linkers",
  context: "Work",
  sentence: "Working online gives you free time. ___, you may feel lonely.",
  options: ["However", "Therefore", "For example"],
  answer: "However",
  vn: "Làm việc online giúp bạn có nhiều thời gian hơn. Tuy nhiên, bạn có thể thấy cô đơn.",
  explain: "Chuyển sang ý trái ngược → dùng 'However,' ở đầu câu mới."
}, {
  id: "l2",
  group: "linkers",
  context: "Weather",
  sentence: "It rained all day. ___, we stayed at home and watched movies.",
  options: ["As a result", "On the other hand", "Besides"],
  answer: "As a result",
  vn: "Trời mưa cả ngày. Kết quả là tụi mình ở nhà xem phim.",
  explain: "Câu sau là kết quả của câu trước → 'As a result,'."
}, {
  id: "l3",
  group: "linkers",
  context: "Hometown",
  sentence: "There are many nice places near my house. ___, there is a big park next door.",
  options: ["For example", "Consequently", "To sum up"],
  answer: "For example",
  vn: "Gần nhà mình có nhiều chỗ đẹp lắm. Ví dụ có một công viên lớn ngay bên cạnh.",
  explain: "Nêu ví dụ cụ thể → 'For example,'."
}, {
  id: "l4",
  group: "linkers",
  context: "Transport",
  sentence: "A bike is slow on rainy days. ___, it is very cheap and good for your health.",
  options: ["On the other hand", "In addition", "Firstly"],
  answer: "On the other hand",
  vn: "Đi xe đạp chậm vào những ngày mưa. Mặt khác, nó rất rẻ và tốt cho sức khỏe.",
  explain: "Nêu mặt còn lại (trái hướng) → 'On the other hand,'."
}, {
  id: "l5",
  group: "linkers",
  context: "Study",
  sentence: "Listening to podcasts is fun. ___, it helps improve your English.",
  options: ["In addition", "However", "In contrast"],
  answer: "In addition",
  vn: "Nghe podcast rất vui. Thêm vào đó, nó giúp tiếng Anh của bạn tốt hơn.",
  explain: "Thêm một lợi ích cùng chiều → 'In addition,'."
}];

// --- COMPONENTS THEO PHONG CÁCH CLASS MANAGER (#f6f5f1, #fdfcfa, #e6e3da, #0f172a, #2563eb) ---
var TuNoiSectionHeading = function TuNoiSectionHeading(_ref) {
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
var TuNoiExampleRow = function TuNoiExampleRow(_ref2) {
  var en = _ref2.en,
    vn = _ref2.vn,
    tag = _ref2.tag,
    _ref2$forceShow = _ref2.forceShow,
    forceShow = _ref2$forceShow === void 0 ? false : _ref2$forceShow;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    open = _useState2[0],
    setOpen = _useState2[1];
  var visible = forceShow || open;
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setOpen(function (v) {
        return !v;
      });
    },
    className: "w-full text-left rounded-[8px] border border-[#e6e3da] bg-[#fdfcfa] px-4 py-3 hover:border-[#2563eb] hover:bg-[#eff6ff]/40 transition-colors",
    title: "B\u1EA5m \u0111\u1EC3 hi\u1EC7n/\u1EA9n ngh\u0129a ti\u1EBFng Vi\u1EC7t"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start justify-between gap-3"
  }, /*#__PURE__*/React.createElement("p", {
    className: "text-[14.5px] text-[#0f172a] leading-relaxed font-normal"
  }, renderTuNoiText(en)), tag && /*#__PURE__*/React.createElement("span", {
    className: "shrink-0 text-[11px] font-medium text-[#64748b] bg-[#f0eee8] border border-[#e6e3da] rounded-full px-2.5 py-0.5 mt-0.5"
  }, tag)), visible && /*#__PURE__*/React.createElement("p", {
    className: "mt-2 pt-2 border-t border-[#e6e3da] text-sm text-[#475569] leading-relaxed"
  }, vn));
};

// --- TỔNG QUAN (STAT BOX STYLE) ---
var TuNoiOverview = function TuNoiOverview(_ref3) {
  var onJump = _ref3.onJump;
  return /*#__PURE__*/React.createElement("section", {
    className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-3"
  }, TU_NOI_QUICK_MAP.map(function (card) {
    return /*#__PURE__*/React.createElement("button", {
      key: card.id,
      type: "button",
      onClick: function onClick() {
        return onJump(card.id);
      },
      className: "text-left rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:border-[#2563eb] hover:bg-[#eff6ff]/40 transition-colors"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-2 mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-bold uppercase tracking-wider text-[#64748b]"
    }, "Nh\xF3m ", card.step), /*#__PURE__*/React.createElement("span", {
      className: "text-xs font-bold text-[#2563eb]"
    }, "\u2192")), /*#__PURE__*/React.createElement("h3", {
      className: "text-[15px] font-bold text-[#0f172a]"
    }, card.title), /*#__PURE__*/React.createElement("p", {
      className: "text-xs sm:text-[13px] text-[#475569] mt-1 leading-relaxed"
    }, card.desc), /*#__PURE__*/React.createElement("div", {
      className: "mt-3 flex flex-wrap gap-1.5"
    }, card.chips.map(function (chip) {
      return /*#__PURE__*/React.createElement("span", {
        key: chip,
        className: "px-2 py-0.5 rounded-[5px] bg-[#f0eee8] text-[#0f172a] text-[11.5px] font-medium"
      }, chip);
    })));
  }));
};

// --- PHẦN 1: LIÊN TỪ KẾT HỢP ---
var TuNoiCoordinatingSection = function TuNoiCoordinatingSection(_ref4) {
  var showAllVn = _ref4.showAllVn;
  var _useState3 = useState("and"),
    _useState4 = _slicedToArray(_useState3, 2),
    activeId = _useState4[0],
    setActiveId = _useState4[1];
  var current = TU_NOI_COORDINATING.find(function (x) {
    return x.id === activeId;
  }) || TU_NOI_COORDINATING[0];
  return /*#__PURE__*/React.createElement("section", {
    id: "tu-noi-coordinating",
    className: "scroll-mt-20 md:scroll-mt-8"
  }, /*#__PURE__*/React.createElement(TuNoiSectionHeading, {
    step: "01",
    title: "Li\xEAn t\u1EEB k\u1EBFt h\u1EE3p",
    subtitle: "4 t\u1EEB c\u01A1 b\u1EA3n \u0111\u1EC3 n\u1ED1i t\u1EEB, c\u1EE5m t\u1EEB ho\u1EB7c hai c\xE2u ng\u1EAFn ngang h\xE0ng."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 sm:grid-cols-4 border-b border-[#e6e3da] bg-[#f0eee8]/70"
  }, TU_NOI_COORDINATING.map(function (item) {
    var active = item.id === activeId;
    return /*#__PURE__*/React.createElement("button", {
      key: item.id,
      type: "button",
      onClick: function onClick() {
        return setActiveId(item.id);
      },
      className: "px-4 py-3 text-left border-b-2 transition-colors ".concat(active ? "border-[#2563eb] bg-[#fdfcfa] text-[#0f172a]" : "border-transparent text-[#64748b] hover:bg-[#f0eee8] hover:text-[#0f172a]")
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[15px] font-bold"
    }, item.word), /*#__PURE__*/React.createElement("div", {
      className: "text-xs text-[#64748b]"
    }, item.meaning));
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex items-baseline gap-2.5 flex-wrap"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl font-extrabold text-[#0f172a]"
  }, current.word), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b]"
  }, current.ipa), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-semibold text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] px-2.5 py-0.5 rounded-full"
  }, current.meaning)), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-[#475569] mt-1"
  }, current.role)), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[7px] bg-[#f0eee8] border border-[#e6e3da] px-3 py-1.5 font-mono text-xs font-semibold text-[#0f172a] shrink-0"
  }, current.pattern)), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, current.examples.map(function (ex, idx) {
    return /*#__PURE__*/React.createElement(TuNoiExampleRow, {
      key: idx,
      en: ex.en,
      vn: ex.vn,
      tag: ex.tag,
      forceShow: showAllVn
    });
  })))));
};

// --- PHẦN 2: LIÊN TỪ PHỤ THUỘC ---
var TuNoiSubordinatingSection = function TuNoiSubordinatingSection(_ref5) {
  var showAllVn = _ref5.showAllVn;
  var _useState5 = useState("cause"),
    _useState6 = _slicedToArray(_useState5, 2),
    activeId = _useState6[0],
    setActiveId = _useState6[1];
  var current = TU_NOI_SUBORDINATING.find(function (x) {
    return x.id === activeId;
  }) || TU_NOI_SUBORDINATING[0];
  return /*#__PURE__*/React.createElement("section", {
    id: "tu-noi-subordinating",
    className: "scroll-mt-20 md:scroll-mt-8"
  }, /*#__PURE__*/React.createElement(TuNoiSectionHeading, {
    step: "02",
    title: "Li\xEAn t\u1EEB ph\u1EE5 thu\u1ED9c",
    subtitle: "Gi\u1EA3i th\xEDch l\xFD do, th\u1EDDi gian, \u0111i\u1EC1u ki\u1EC7n, m\u1EE5c \u0111\xEDch v\xE0 \xFD t\u01B0\u01A1ng ph\u1EA3n."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#e6e3da] bg-[#fdfcfa] px-4 py-3 mb-3 flex flex-wrap items-center gap-2 text-sm text-[#475569]"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-bold text-[#0f172a]"
  }, "V\u1ECB tr\xED d\u1EA5u ph\u1EA9y:"), /*#__PURE__*/React.createElement("span", {
    className: "bg-[#f0eee8] border border-[#e6e3da] rounded-[6px] px-2 py-0.5 font-mono text-xs text-[#0f172a]"
  }, "M\u1EC7nh \u0111\u1EC1 ph\u1EE5, m\u1EC7nh \u0111\u1EC1 ch\xEDnh."), /*#__PURE__*/React.createElement("span", {
    className: "text-[#64748b]"
  }, "\u2194"), /*#__PURE__*/React.createElement("span", {
    className: "bg-[#f0eee8] border border-[#e6e3da] rounded-[6px] px-2 py-0.5 font-mono text-xs text-[#0f172a]"
  }, "M\u1EC7nh \u0111\u1EC1 ch\xEDnh + m\u1EC7nh \u0111\u1EC1 ph\u1EE5.")), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5 mb-3"
  }, TU_NOI_SUBORDINATING.map(function (cat) {
    var active = cat.id === activeId;
    return /*#__PURE__*/React.createElement("button", {
      key: cat.id,
      type: "button",
      onClick: function onClick() {
        return setActiveId(cat.id);
      },
      className: "px-3.5 py-2 rounded-[7px] border text-[13px] font-semibold transition-colors ".concat(active ? "bg-[#0f172a] text-white border-[#0f172a]" : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8] hover:text-[#0f172a]")
    }, cat.title);
  })), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-bold text-[#0f172a]"
  }, current.title), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b] mt-0.5"
  }, current.hint)), current.tip && /*#__PURE__*/React.createElement("div", {
    className: "rounded-[7px] bg-[#fef3c7] border border-[#fcd34d] px-3 py-2 text-xs text-[#78350f] max-w-md leading-relaxed"
  }, current.tip)), /*#__PURE__*/React.createElement("div", {
    className: "grid gap-3 ".concat(current.items.length > 1 ? "lg:grid-cols-2" : "grid-cols-1")
  }, current.items.map(function (item) {
    return /*#__PURE__*/React.createElement("div", {
      key: item.word,
      className: "rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-baseline gap-2 mb-1"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-base font-bold text-[#0f172a]"
    }, item.word), /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-[#64748b]"
    }, item.ipa), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-semibold text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] px-2 py-0.5 rounded-full"
    }, item.meaning)), item.note && /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-[#64748b] mb-2.5"
    }, item.note), /*#__PURE__*/React.createElement("div", {
      className: "space-y-2 mt-2"
    }, item.examples.map(function (ex, idx) {
      return /*#__PURE__*/React.createElement(TuNoiExampleRow, {
        key: idx,
        en: ex.en,
        vn: ex.vn,
        forceShow: showAllVn
      });
    })));
  }))));
};

// --- PHẦN 3: LIÊN TỪ TƯƠNG QUAN ---
var TuNoiCorrelativeSection = function TuNoiCorrelativeSection(_ref6) {
  var showAllVn = _ref6.showAllVn;
  return /*#__PURE__*/React.createElement("section", {
    id: "tu-noi-correlative",
    className: "scroll-mt-20 md:scroll-mt-8"
  }, /*#__PURE__*/React.createElement(TuNoiSectionHeading, {
    step: "03",
    title: "Li\xEAn t\u1EEB t\u01B0\u01A1ng quan",
    subtitle: "D\xF9ng \u0111\xFAng c\u1EB7p v\xE0 gi\u1EEF hai v\u1EBF A, B c\xF9ng lo\u1EA1i t\u1EEB."
  }), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, TU_NOI_CORRELATIVE.map(function (item) {
    return /*#__PURE__*/React.createElement("div", {
      key: item.pair,
      className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-[#e6e3da]"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-baseline gap-2"
    }, /*#__PURE__*/React.createElement("h3", {
      className: "text-lg font-bold text-[#0f172a]"
    }, item.pair), /*#__PURE__*/React.createElement("span", {
      className: "text-xs text-[#64748b]"
    }, item.ipa), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-semibold text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] px-2 py-0.5 rounded-full"
    }, item.meaning)), /*#__PURE__*/React.createElement("p", {
      className: "text-xs sm:text-[13px] text-[#475569] mt-1"
    }, item.note)), /*#__PURE__*/React.createElement("span", {
      className: "self-start sm:self-auto px-2.5 py-1 rounded-[6px] bg-[#f0eee8] border border-[#e6e3da] text-[#0f172a] font-mono text-xs font-semibold shrink-0"
    }, item.badge || "A = B")), /*#__PURE__*/React.createElement("div", {
      className: "grid lg:grid-cols-3 gap-2.5"
    }, item.examples.map(function (ex, idx) {
      return /*#__PURE__*/React.createElement(TuNoiExampleRow, {
        key: idx,
        en: ex.en,
        vn: ex.vn,
        tag: ex.label,
        forceShow: showAllVn
      });
    })));
  })));
};

// --- PHẦN 4: TỪ CHUYỂN Ý ---
var TuNoiLinkersSection = function TuNoiLinkersSection(_ref7) {
  var showAllVn = _ref7.showAllVn;
  var _useState7 = useState("adding"),
    _useState8 = _slicedToArray(_useState7, 2),
    activeId = _useState8[0],
    setActiveId = _useState8[1];
  var current = TU_NOI_LINKERS.find(function (x) {
    return x.id === activeId;
  }) || TU_NOI_LINKERS[0];
  return /*#__PURE__*/React.createElement("section", {
    id: "tu-noi-linkers",
    className: "scroll-mt-20 md:scroll-mt-8"
  }, /*#__PURE__*/React.createElement(TuNoiSectionHeading, {
    step: "04",
    title: "T\u1EEB chuy\u1EC3n \xFD (Speaking & Writing)",
    subtitle: "\u0110\u1EB7t \u0111\u1EA7u c\xE2u m\u1EDBi k\xE8m d\u1EA5u ph\u1EA9y \u2014 kh\xF4ng gh\xE9p tr\u1EF1c ti\u1EBFp sau d\u1EA5u ph\u1EA9y."
  }), /*#__PURE__*/React.createElement("div", {
    className: "grid sm:grid-cols-2 gap-3 mb-3 text-sm"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#86efac] bg-[#dcfce7]/70 px-4 py-2.5 text-[#14532d]"
  }, /*#__PURE__*/React.createElement("strong", null, "\u0110\xFAng:"), " The city is busy", /*#__PURE__*/React.createElement("strong", null, ". However,"), " I love living here."), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] border border-[#fca5a5] bg-[#fee2e2]/70 px-4 py-2.5 text-[#7f1d1d]"
  }, /*#__PURE__*/React.createElement("strong", null, "Sai:"), " The city is busy", /*#__PURE__*/React.createElement("strong", null, ", however,"), " I love living here.")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex border-b border-[#e6e3da] overflow-x-auto hide-scrollbar bg-[#f0eee8]/70"
  }, TU_NOI_LINKERS.map(function (cat) {
    var active = cat.id === activeId;
    return /*#__PURE__*/React.createElement("button", {
      key: cat.id,
      type: "button",
      onClick: function onClick() {
        return setActiveId(cat.id);
      },
      className: "shrink-0 px-4 py-3 text-[13px] font-semibold border-b-2 transition-colors ".concat(active ? "border-[#2563eb] bg-[#fdfcfa] text-[#0f172a]" : "border-transparent text-[#64748b] hover:bg-[#f0eee8] hover:text-[#0f172a]")
    }, cat.title);
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pb-4 mb-4 border-b border-[#e6e3da]"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-bold text-[#0f172a]"
  }, current.title), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-[#64748b] mt-0.5"
  }, current.en), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-[#475569] mt-1.5"
  }, current.use)), /*#__PURE__*/React.createElement("div", {
    className: "grid md:grid-cols-2 gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] bg-[#eff6ff]/70 border border-[#dbeafe] p-4 flex flex-col gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-[#2563eb] mb-2"
  }, "Khi n\xF3i (Speaking)"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, current.speaking.map(function (w) {
    return /*#__PURE__*/React.createElement("span", {
      key: w,
      className: "px-2 py-0.5 rounded-[5px] bg-white border border-[#dbeafe] text-[#0f172a] text-xs font-medium"
    }, w);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, current.speakingExamples.map(function (ex, idx) {
    return /*#__PURE__*/React.createElement(TuNoiExampleRow, {
      key: idx,
      en: ex.en,
      vn: ex.vn
    });
  }))), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[8px] bg-[#f0eee8]/70 border border-[#e6e3da] p-4 flex flex-col gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-2"
  }, "Khi vi\u1EBFt (Writing)"), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-1.5"
  }, current.writing.map(function (w) {
    return /*#__PURE__*/React.createElement("span", {
      key: w,
      className: "px-2 py-0.5 rounded-[5px] bg-white border border-[#e6e3da] text-[#0f172a] text-xs font-medium"
    }, w);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "space-y-2"
  }, current.writingExamples.map(function (ex, idx) {
    return /*#__PURE__*/React.createElement(TuNoiExampleRow, {
      key: idx,
      en: ex.en,
      vn: ex.vn
    });
  })))))));
};

// --- PHẦN 5: LUYỆN TẬP (20 CÂU — LÀM HẾT RỒI MỚI NỘP BÀI XEM ĐÁP ÁN) ---
var TuNoiPracticeSection = function TuNoiPracticeSection() {
  var _useState9 = useState({}),
    _useState0 = _slicedToArray(_useState9, 2),
    answers = _useState0[0],
    setAnswers = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    submitted = _useState10[0],
    setSubmitted = _useState10[1];
  var total = TU_NOI_PRACTICE_QUESTIONS.length;
  var answeredCount = Object.keys(answers).length;
  var allAnswered = answeredCount === total;
  var correctCount = TU_NOI_PRACTICE_QUESTIONS.filter(function (q) {
    return answers[q.id] === q.answer;
  }).length;
  var handleReset = function handleReset() {
    setAnswers({});
    setSubmitted(false);
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "tu-noi-practice",
    className: "scroll-mt-20 md:scroll-mt-8 space-y-4"
  }, /*#__PURE__*/React.createElement(TuNoiSectionHeading, {
    step: "05",
    title: "Luy\u1EC7n t\u1EADp nhanh (20 c\xE2u)",
    subtitle: "Ch\u1ECDn \u0111\xE1p \xE1n cho \u0111\u1EE7 20 c\xE2u r\u1ED3i b\u1EA5m N\u1ED9p b\xE0i \u0111\u1EC3 xem \u0111i\u1EC3m v\xE0 gi\u1EA3i th\xEDch."
  }), /*#__PURE__*/React.createElement("div", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "p-4 grid grid-cols-1 lg:grid-cols-2 gap-3 bg-[#f6f5f1]/60"
  }, TU_NOI_PRACTICE_QUESTIONS.map(function (q, idx) {
    var picked = answers[q.id];
    var isRight = picked === q.answer;
    return /*#__PURE__*/React.createElement("article", {
      key: q.id,
      className: "rounded-[8px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between gap-2 mb-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] bg-[#f0eee8] text-[#475569] text-[11px] font-bold"
    }, String(idx + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-medium text-[#64748b] bg-[#f0eee8] border border-[#e6e3da] rounded-full px-2.5 py-0.5"
    }, q.context)), /*#__PURE__*/React.createElement("p", {
      className: "text-[14.5px] text-[#0f172a] leading-relaxed mb-3"
    }, q.sentence), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap gap-1.5"
    }, q.options.map(function (opt) {
      var isPicked = picked === opt;
      var isAnswer = opt === q.answer;
      var cls = "bg-[#fdfcfa] text-[#0f172a] border-[#d4d0c5] hover:bg-[#f0eee8]";
      if (!submitted && isPicked) {
        cls = "bg-[#eff6ff] text-[#2563eb] border-[#2563eb] font-semibold";
      }
      if (submitted && isAnswer) {
        cls = "bg-[#15803d] text-white border-[#15803d]";
      }
      if (submitted && isPicked && !isAnswer) {
        cls = "bg-[#b91c1c] text-white border-[#b91c1c]";
      }
      return /*#__PURE__*/React.createElement("button", {
        key: opt,
        type: "button",
        disabled: submitted,
        onClick: function onClick() {
          return setAnswers(function (prev) {
            return _objectSpread(_objectSpread({}, prev), {}, _defineProperty({}, q.id, opt));
          });
        },
        className: "px-3 py-1.5 rounded-[7px] border text-[13px] font-medium transition-colors disabled:cursor-default ".concat(cls)
      }, opt);
    })), submitted && /*#__PURE__*/React.createElement("div", {
      className: "mt-3 rounded-[7px] px-3 py-2 text-xs leading-relaxed border ".concat(isRight ? "bg-[#dcfce7]/70 text-[#14532d] border-[#86efac]" : "bg-[#fee2e2]/70 text-[#7f1d1d] border-[#fca5a5]")
    }, /*#__PURE__*/React.createElement("p", {
      className: "font-semibold"
    }, q.explain), /*#__PURE__*/React.createElement("p", {
      className: "mt-1 opacity-90"
    }, q.vn)));
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-4 border-t border-[#e6e3da] bg-[#fdfcfa] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-[#475569]"
  }, submitted ? /*#__PURE__*/React.createElement("span", {
    className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-[7px] bg-[#dcfce7] border border-[#86efac] text-[#15803d] font-bold"
  }, "K\u1EBFt qu\u1EA3: ", correctCount, "/", total, " c\xE2u \u0111\xFAng") : /*#__PURE__*/React.createElement("span", null, "\u0110\xE3 ch\u1ECDn ", /*#__PURE__*/React.createElement("strong", {
    className: "text-[#0f172a]"
  }, answeredCount, "/", total), " c\xE2u", !allAnswered ? " — hãy hoàn thành hết để nộp bài." : " — sẵn sàng nộp bài!")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 shrink-0"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: handleReset,
    className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#0f172a] hover:bg-[#f0eee8] text-xs sm:text-sm font-medium transition-colors"
  }, /*#__PURE__*/React.createElement(IconRefresh, {
    size: 14
  }), "L\xE0m l\u1EA1i"), !submitted && /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !allAnswered,
    onClick: function onClick() {
      return setSubmitted(true);
    },
    className: "px-4 py-2 rounded-[7px] bg-[#2563eb] text-white border border-[#2563eb] hover:bg-[#1d4ed8] disabled:bg-[#cbd5e1] disabled:border-[#cbd5e1] disabled:text-[#64748b] disabled:cursor-not-allowed text-xs sm:text-sm font-semibold transition-colors"
  }, "N\u1ED9p b\xE0i")))));
};

// --- COMPONENT CHÍNH ---
var LessonTuNoi = function LessonTuNoi() {
  var scrollToId = function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) el.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-7 sm:space-y-8 animate-pop w-full text-[#0f172a]"
  }, /*#__PURE__*/React.createElement("header", {
    className: "rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-2xl"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2 mb-2.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-2 py-0.5 rounded-[6px] bg-[#0f172a] text-white text-[11px] font-bold uppercase tracking-wide"
  }, "T\u1EEB \u0111\u01A1n"), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-[#64748b] font-medium"
  }, "Giao ti\u1EBFp c\u01A1 b\u1EA3n & IELTS Speaking")), /*#__PURE__*/React.createElement("h1", {
    className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight"
  }, "T\u1EEB N\u1ED1i (Conjunctions & Linkers)"), /*#__PURE__*/React.createElement("p", {
    className: "mt-2 text-sm text-[#475569] leading-relaxed"
  }, "H\u1ECDc c\xE1ch n\u1ED1i c\xE1c \xFD ng\u1EAFn th\xE0nh c\xE2u t\u1EF1 nhi\xEAn, d\u1EC5 hi\u1EC3u. B\u1EA5m v\xE0o t\u1EEBng c\xE2u v\xED d\u1EE5 \u0111\u1EC3 xem ngh\u0129a ti\u1EBFng Vi\u1EC7t."))), /*#__PURE__*/React.createElement(TuNoiOverview, {
    onJump: scrollToId
  }), /*#__PURE__*/React.createElement(TuNoiCoordinatingSection, null), /*#__PURE__*/React.createElement(TuNoiSubordinatingSection, null), /*#__PURE__*/React.createElement(TuNoiCorrelativeSection, null), /*#__PURE__*/React.createElement(TuNoiLinkersSection, null), /*#__PURE__*/React.createElement(TuNoiPracticeSection, null));
};
