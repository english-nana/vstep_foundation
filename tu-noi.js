// ==========================================
// BÀI HỌC: TỪ NỐI (CONJUNCTIONS & LINKING WORDS)
// Thiết kế gọn gàng, dễ đọc, câu ví dụ & bài tập sát giao tiếp thực tế và IELTS / VSTEP Speaking
// ==========================================

// Render cụm từ nổi bật từ cú pháp **từ nối** (tránh dùng HTML string)
const renderTuNoiText = (text, highlightClass = "font-semibold text-sky-700 bg-sky-50 px-1 rounded") =>
    String(text).split(/\*\*(.+?)\*\*/g).map((part, idx) =>
        idx % 2 === 1
            ? <strong key={idx} className={highlightClass}>{part}</strong>
            : <Fragment key={idx}>{part}</Fragment>
    );

const TU_NOI_QUICK_MAP = [
    {
        id: "tu-noi-coordinating",
        step: "01",
        title: "Liên từ kết hợp",
        desc: "Nối hai ý ngang hàng trong cùng một câu.",
        chips: ["and", "but", "or", "so"]
    },
    {
        id: "tu-noi-subordinating",
        step: "02",
        title: "Liên từ phụ thuộc",
        desc: "Nêu lý do, thời gian, điều kiện, mục đích hoặc tương phản.",
        chips: ["because", "when", "if", "although"]
    },
    {
        id: "tu-noi-correlative",
        step: "03",
        title: "Liên từ tương quan",
        desc: "Đi theo cặp, yêu cầu hai vế song song cùng loại từ.",
        chips: ["both...and", "not only...but also", "whether...or"]
    },
    {
        id: "tu-noi-linkers",
        step: "04",
        title: "Từ chuyển ý",
        desc: "Mở câu mới để nối mạch khi nói và viết đoạn văn.",
        chips: ["However", "Also", "As a result"]
    }
];

const TU_NOI_COORDINATING = [
    {
        id: "and",
        word: "and",
        ipa: "/ænd/",
        meaning: "và",
        role: "Thêm thông tin cùng chiều.",
        pattern: "A and B  |  S + V, and S + V",
        examples: [
            {
                tag: "Daily routine",
                en: "I usually grab a quick coffee **and** check my emails before starting work.",
                vn: "Mình thường pha nhanh ly cà phê rồi kiểm tra email trước khi bắt đầu làm việc."
            },
            {
                tag: "Hometown",
                en: "My hometown is pretty quiet, **and** most people there are super friendly.",
                vn: "Quê mình khá yên tĩnh, và mọi người ở đó rất thân thiện."
            },
            {
                tag: "Free time",
                en: "On weekends, I like trying new street food **and** hanging out with friends.",
                vn: "Cuối tuần mình thích thử đồ ăn vặt mới và đi chơi với bạn bè."
            }
        ]
    },
    {
        id: "but",
        word: "but",
        ipa: "/bʌt/",
        meaning: "nhưng",
        role: "Đưa ra ý trái ngược hoặc giới hạn nhẹ.",
        pattern: "S + V, but S + V",
        examples: [
            {
                tag: "Giao tiếp",
                en: "I'd love to come tonight, **but** I have an early meeting tomorrow.",
                vn: "Tối nay mình cũng muốn đi lắm, nhưng sáng mai lại có cuộc họp sớm."
            },
            {
                tag: "Living area",
                en: "Living downtown is convenient, **but** the rent can get pretty expensive.",
                vn: "Sống ở trung tâm thì tiện, nhưng tiền thuê nhà khá đắt."
            },
            {
                tag: "Health",
                en: "I try to work out regularly, **but** sometimes I'm just too tired after work.",
                vn: "Mình cố tập thể dục đều, nhưng nhiều hôm đi làm về mệt quá."
            }
        ]
    },
    {
        id: "or",
        word: "or",
        ipa: "/ɔːr/",
        meaning: "hoặc / hay là",
        role: "Đưa ra lựa chọn giữa hai hay nhiều khả năng.",
        pattern: "A or B  |  S + V, or S + V",
        examples: [
            {
                tag: "Giao tiếp",
                en: "Do you want to eat out tonight, **or** should we just order something in?",
                vn: "Tối nay bạn muốn ra ngoài ăn hay đặt đồ ăn về nhà?"
            },
            {
                tag: "Weekends",
                en: "When I have free time, I usually catch up on sleep **or** meet up with friends.",
                vn: "Khi rảnh mình thường ngủ bù hoặc gặp gỡ bạn bè."
            },
            {
                tag: "Transport",
                en: "You can take the bus, **or** we can split a cab if we're running late.",
                vn: "Bạn có thể đi xe buýt, hoặc nếu trễ giờ thì tụi mình bắt taxi chung."
            }
        ]
    },
    {
        id: "so",
        word: "so",
        ipa: "/soʊ/",
        meaning: "nên / vì vậy",
        role: "Nói kết quả tự nhiên từ ý đứng trước.",
        pattern: "S + V, so S + V",
        examples: [
            {
                tag: "Work",
                en: "I work from home most days, **so** I don't have to deal with rush-hour traffic.",
                vn: "Đa số ngày mình làm việc tại nhà nên không phải chịu cảnh kẹt xe giờ cao điểm."
            },
            {
                tag: "Giao tiếp",
                en: "It was pouring rain this morning, **so** I ended up taking a cab to work.",
                vn: "Sáng nay trời mưa như trút nên cuối cùng mình đi taxi đi làm."
            },
            {
                tag: "Giao tiếp",
                en: "My schedule is pretty packed this week, **so** let's catch up next weekend.",
                vn: "Tuần này lịch mình khá kín nên để cuối tuần sau gặp nhau nhé."
            }
        ]
    }
];

const TU_NOI_SUBORDINATING = [
    {
        id: "cause",
        title: "Nguyên nhân",
        hint: "because • since • as",
        tip: "Trong Speaking, 'because' và 'since' rất tự nhiên. Tuyệt đối không dùng chung 'because ... so' trong cùng một câu.",
        items: [
            {
                word: "because",
                ipa: "/bɪˈkɔːz/",
                meaning: "bởi vì",
                note: "Phổ biến nhất khi giải thích lý do trực tiếp.",
                examples: [
                    { en: "I usually take the bus **because** parking near my office is a nightmare.", vn: "Mình hay đi xe buýt vì chỗ gửi xe gần văn phòng rất khó tìm." },
                    { en: "I'm learning English mostly **because** I want better job opportunities.", vn: "Mình học tiếng Anh chủ yếu vì muốn có cơ hội việc làm tốt hơn." }
                ]
            },
            {
                word: "since",
                ipa: "/sɪns/",
                meaning: "vì / kể từ khi",
                note: "Dùng để nêu lý do đã rõ ràng, hoặc mốc thời gian bắt đầu.",
                examples: [
                    { en: "**Since** we're already in the area, why don't we grab lunch nearby?", vn: "Vì tụi mình đang ở gần đây rồi, hay ghé ăn trưa luôn nhé?" },
                    { en: "I've been sleeping better **since** I stopped scrolling before bed.", vn: "Mình ngủ ngon hơn hẳn từ khi bỏ thói quen lướt điện thoại trước lúc ngủ." }
                ]
            },
            {
                word: "as",
                ipa: "/æz/",
                meaning: "vì / do",
                note: "Mềm và gọn hơn 'because', hay đặt ở đầu hoặc giữa câu.",
                examples: [
                    { en: "**As** I don't drink much coffee, I usually go for green tea instead.", vn: "Vì mình ít uống cà phê nên thường chọn trà xanh." },
                    { en: "We left a bit early **as** traffic gets crazy around five.", vn: "Tụi mình về sớm một chút vì tầm 5 giờ đường rất đông." }
                ]
            }
        ]
    },
    {
        id: "time",
        title: "Thời gian",
        hint: "when • while • before • after • as soon as",
        tip: "Khi nói về thói quen hoặc kế hoạch trong tương lai, vế sau từ nối thời gian vẫn chia hiện tại đơn (không dùng 'will').",
        items: [
            {
                word: "when",
                ipa: "/wen/",
                meaning: "khi",
                examples: [
                    { en: "**When** I'm stressed out, I put on some chill music and go for a walk.", vn: "Khi căng thẳng, mình hay mở nhạc nhẹ rồi đi dạo." },
                    { en: "Text me **when** you get home so I know you're back safely.", vn: "Về tới nhà nhắn mình một tiếng cho yên tâm nhé." }
                ]
            },
            {
                word: "while",
                ipa: "/waɪl/",
                meaning: "trong khi / còn",
                examples: [
                    { en: "I love listening to podcasts **while** I'm cooking or doing the dishes.", vn: "Mình thích nghe podcast trong lúc nấu ăn hoặc rửa chén." },
                    { en: "**While** my brother is super outgoing, I'm a bit more introverted.", vn: "Trong khi anh trai mình rất hướng ngoại thì mình lại hơi hướng nội." }
                ]
            },
            {
                word: "before",
                ipa: "/bɪˈfɔːr/",
                meaning: "trước khi",
                examples: [
                    { en: "I always stretch for five minutes **before** I go for a run.", vn: "Mình luôn giãn cơ 5 phút trước khi chạy bộ." },
                    { en: "Let's grab a quick bite **before** the movie starts.", vn: "Tụi mình ăn nhanh gì đó trước khi phim chiếu đi." }
                ]
            },
            {
                word: "after",
                ipa: "/ˈæf.tər/",
                meaning: "sau khi",
                examples: [
                    { en: "I felt so relieved **after** I finally turned in my project.", vn: "Mình thấy nhẹ cả người sau khi nộp xong dự án." },
                    { en: "**After** dinner, my family usually sits together and chats about our day.", vn: "Sau bữa tối, nhà mình thường ngồi trò chuyện về một ngày vừa qua." }
                ]
            },
            {
                word: "as soon as",
                ipa: "/əz suːn əz/",
                meaning: "ngay khi",
                examples: [
                    { en: "**As soon as** I get home, I like to take a hot shower and unwind.", vn: "Vừa về tới nhà là mình thích tắm nước nóng và nghỉ ngơi ngay." },
                    { en: "I'll send you the photos **as soon as** I get back to my laptop.", vn: "Mình sẽ gửi ảnh cho bạn ngay khi mở máy tính." }
                ]
            }
        ]
    },
    {
        id: "condition",
        title: "Điều kiện",
        hint: "if",
        tip: "Câu điều kiện loại 1 cực hữu ích trong IELTS Speaking Part 1 để trả lời tình huống giả định ngắn gọn.",
        items: [
            {
                word: "if",
                ipa: "/ɪf/",
                meaning: "nếu",
                examples: [
                    { en: "**If** I have a day off, I usually stay home and recharge.", vn: "Nếu có ngày nghỉ, mình thường ở nhà nghỉ ngơi lấy lại sức." },
                    { en: "**If** you ever visit Da Nang, definitely try the local noodles.", vn: "Nếu có dịp ghé Đà Nẵng, bạn nhất định nên thử mì Quảng ở đó." },
                    { en: "Just let me know **if** you need a hand with anything.", vn: "Nếu cần phụ gì thì cứ nhắn mình nhé." }
                ]
            }
        ]
    },
    {
        id: "purpose",
        title: "Mục đích",
        hint: "so that",
        tip: "Sau 'so that' luôn là một mệnh đề đầy đủ (S + can / could / won't / don't + V).",
        items: [
            {
                word: "so that",
                ipa: "/soʊ ðæt/",
                meaning: "để mà",
                examples: [
                    { en: "I wake up 30 minutes earlier **so that** I can have breakfast without rushing.", vn: "Mình dậy sớm hơn 30 phút để ăn sáng mà không bị vội." },
                    { en: "I leave my phone in another room **so that** I don't get distracted while studying.", vn: "Mình để điện thoại sang phòng khác để đỡ mất tập trung khi học." },
                    { en: "I saved up for a few months **so that** I could take a short trip with friends.", vn: "Mình tiết kiệm vài tháng để đi du lịch ngắn ngày cùng bạn bè." }
                ]
            }
        ]
    },
    {
        id: "contrast",
        title: "Tương phản",
        hint: "although • even though",
        tip: "Tuyệt đối không dùng chung 'although ... but'. Trong văn nói, 'even though' và 'though' nghe rất tự nhiên.",
        items: [
            {
                word: "although / even though",
                ipa: "/ɔːlˈðoʊ/",
                meaning: "mặc dù",
                examples: [
                    { en: "**Although** I'm not a morning person, I actually enjoy early walks.", vn: "Dù không phải kiểu người thích dậy sớm, mình lại khá thích đi bộ buổi sáng." },
                    { en: "I still love visiting my hometown, **although** it has gotten a lot busier lately.", vn: "Mình vẫn rất thích về thăm quê, dù dạo này ở đó đông đúc hơn nhiều." },
                    { en: "**Even though** public transport is cheap, most people here still ride motorbikes.", vn: "Dù phương tiện công cộng rẻ, đa số người ở đây vẫn đi xe máy." }
                ]
            }
        ]
    }
];

const TU_NOI_CORRELATIVE = [
    {
        pair: "not only A but also B",
        ipa: "/nɒt ˈoʊnli ... bʌt ˈɔːlsoʊ/",
        meaning: "không chỉ A mà còn B",
        note: "A và B phải cùng loại từ (cùng là tính từ, cụm danh từ hoặc cụm động từ).",
        examples: [
            { label: "Tính từ", en: "Working out is **not only** good for your body **but also** great for your mood.", vn: "Tập thể dục không chỉ tốt cho cơ thể mà còn giúp tâm trạng vui hơn." },
            { label: "Động từ", en: "That café **not only** serves great coffee **but also** has a really cozy vibe.", vn: "Quán cà phê đó không chỉ pha ngon mà còn có không gian rất ấm cúng." },
            { label: "Ý tưởng", en: "Learning English **not only** opens up job options **but also** helps you make friends abroad.", vn: "Học tiếng Anh không chỉ mở ra cơ hội việc làm mà còn giúp kết bạn quốc tế." }
        ]
    },
    {
        pair: "both A and B",
        ipa: "/boʊθ ... ænd/",
        meaning: "cả A lẫn B",
        note: "Khi 'Both A and B' làm chủ ngữ, động từ luôn chia ở số nhiều.",
        examples: [
            { label: "Danh từ", en: "I'm lucky to have **both** supportive parents **and** really close friends.", vn: "Mình may mắn có cả bố mẹ luôn ủng hộ lẫn những người bạn rất thân." },
            { label: "Tính từ", en: "Da Lat is **both** peaceful **and** surprisingly affordable for a weekend trip.", vn: "Đà Lạt vừa yên bình vừa có chi phí khá dễ chịu cho chuyến đi cuối tuần." },
            { label: "Danh từ", en: "Online classes save **both** time **and** commuting costs.", vn: "Học online giúp tiết kiệm cả thời gian lẫn chi phí đi lại." }
        ]
    },
    {
        pair: "whether A or B",
        ipa: "/ˈweðər ... ɔːr/",
        meaning: "liệu... hay...",
        note: "Rất tự nhiên khi nói về phân vân, quyết định hoặc hai tình huống đều đúng.",
        examples: [
            { label: "To V", en: "I'm still deciding **whether** to take the exam this year **or** wait a few months.", vn: "Mình vẫn đang phân vân không biết nên thi năm nay hay chờ thêm vài tháng." },
            { label: "Mệnh đề", en: "I'm not sure **whether** I prefer working remotely **or** going into the office.", vn: "Mình không chắc mình thích làm từ xa hơn hay lên văn phòng hơn." },
            { label: "Lựa chọn", en: "**Whether** you travel solo **or** with friends, it's always a great experience.", vn: "Dù bạn đi du lịch một mình hay cùng bạn bè thì đó vẫn là trải nghiệm rất đáng nhớ." }
        ]
    }
];

const TU_NOI_LINKERS = [
    {
        id: "adding",
        title: "Thêm ý",
        en: "Adding ideas",
        use: "Bổ sung thêm một lợi ích, lý do hoặc ý cùng hướng.",
        speaking: ["Also", "Plus", "On top of that"],
        writing: ["Moreover", "In addition", "Furthermore", "Besides"],
        examples: [
            { en: "Cycling keeps you fit. **Also**, it's a great way to save money on gas.", vn: "Đạp xe giúp khỏe người. Ngoài ra còn tiết kiệm được kha khá tiền xăng." },
            { en: "The neighborhood is really safe. **Besides**, everything I need is within walking distance.", vn: "Khu này rất an toàn. Hơn nữa, mọi thứ mình cần đều đi bộ tới được." },
            { en: "Remote work saves commuting time. **In addition**, it gives employees a more flexible schedule.", vn: "Làm việc từ xa tiết kiệm thời gian đi lại. Thêm vào đó, nhân viên có lịch làm linh hoạt hơn." }
        ]
    },
    {
        id: "result",
        title: "Kết quả",
        en: "Showing results",
        use: "Cho biết câu sau là hệ quả từ câu trước.",
        speaking: ["So", "That's why"],
        writing: ["Therefore", "As a result", "Consequently"],
        examples: [
            { en: "More people work online these days. **As a result**, rush-hour traffic has eased a bit.", vn: "Dạo này nhiều người làm online hơn. Kết quả là giờ cao điểm cũng bớt kẹt xe phần nào." },
            { en: "I started speaking English for 20 minutes a day. **Therefore**, I feel much more confident now.", vn: "Mình bắt đầu luyện nói tiếng Anh 20 phút mỗi ngày. Vì vậy giờ mình tự tin hơn hẳn." },
            { en: "Housing prices have gone up sharply. **Consequently**, many young people choose to rent.", vn: "Giá nhà tăng mạnh. Do đó, nhiều bạn trẻ chọn thuê nhà." }
        ]
    },
    {
        id: "contrast",
        title: "Tương phản",
        en: "Contrasting ideas",
        use: "Chuyển sang ý trái ngược hoặc mặt còn lại của vấn đề.",
        speaking: ["But", "Actually", "Still"],
        writing: ["However", "On the other hand", "In contrast"],
        examples: [
            { en: "My job keeps me pretty busy. **However**, I really enjoy the people I work with.", vn: "Công việc của mình khá bận. Tuy nhiên, mình rất thích môi trường và đồng nghiệp." },
            { en: "Living with roommates cuts costs. **On the other hand**, you get less privacy.", vn: "Ở ghép giúp giảm chi phí. Mặt khác, bạn sẽ ít không gian riêng tư hơn." },
            { en: "My dad loves waking up early. **In contrast**, I'm definitely a night owl.", vn: "Bố mình thích dậy sớm. Trái lại, mình đúng kiểu cú đêm." }
        ]
    },
    {
        id: "sequence",
        title: "Trình tự",
        en: "Sequencing",
        use: "Sắp xếp câu trả lời rõ ràng theo từng bước hoặc từng lý do.",
        speaking: ["First of all", "Then", "After that", "Finally"],
        writing: ["Firstly", "To begin with", "Secondly", "Finally"],
        examples: [
            { en: "**First of all**, getting enough sleep makes a huge difference to my focus.", vn: "Trước hết, ngủ đủ giấc tạo khác biệt rất lớn cho sự tập trung của mình." },
            { en: "**Then**, I usually write down three main tasks so I don't feel overwhelmed.", vn: "Sau đó, mình thường ghi ra 3 việc chính để đỡ bị ngợp." },
            { en: "**Finally**, I put my phone away 30 minutes before bed.", vn: "Cuối cùng, mình cất điện thoại trước khi đi ngủ 30 phút." }
        ]
    },
    {
        id: "examples",
        title: "Cho ví dụ",
        en: "Giving examples",
        use: "Làm câu trả lời thuyết phục và cụ thể hơn.",
        speaking: ["For example", "Like"],
        writing: ["For example", "For instance"],
        examples: [
            { en: "I'm into pretty low-key hobbies. **For example**, I love reading or trying new recipes on Sundays.", vn: "Mình thích mấy sở thích nhẹ nhàng thôi. Ví dụ như đọc sách hay nấu món mới vào Chủ nhật." },
            { en: "Tech has made staying in touch way easier. **For instance**, I video call my family almost every night.", vn: "Công nghệ giúp giữ liên lạc dễ hơn nhiều. Chẳng hạn tối nào mình cũng gọi video cho gia đình." }
        ]
    },
    {
        id: "conclusion",
        title: "Kết luận",
        en: "Concluding",
        use: "Chốt lại câu trả lời Part 3 hoặc kết đoạn Writing.",
        speaking: ["Overall", "In short", "At the end of the day"],
        writing: ["In conclusion", "To sum up"],
        examples: [
            { en: "**To sum up**, small daily habits usually matter more than big short-term plans.", vn: "Tóm lại, thói quen nhỏ hằng ngày thường quan trọng hơn những kế hoạch ngắn hạn to tát." },
            { en: "**In conclusion**, balancing study and rest is the key to staying motivated.", vn: "Kết luận lại, cân bằng giữa học tập và nghỉ ngơi là chìa khóa giữ động lực." }
        ]
    }
];

// --- DỮ LIỆU LUYỆN TẬP (20 CÂU MỚI, KHÔNG TRÙNG VÍ DỤ LÝ THUYẾT) ---
const TU_NOI_PRACTICE_TABS = [
    { id: "all", label: "Tất cả (20)" },
    { id: "coordinating", label: "Kết hợp (5)" },
    { id: "subordinating", label: "Phụ thuộc (5)" },
    { id: "correlative", label: "Tương quan (5)" },
    { id: "linkers", label: "Chuyển ý (5)" }
];

const TU_NOI_PRACTICE_QUESTIONS = [
    // Liên từ kết hợp (5)
    {
        id: "c1",
        group: "coordinating",
        context: "Part 1 • Food",
        sentence: "I'm trying to cut down on sugar, ___ I still treat myself to milk tea once a week.",
        options: ["but", "so", "or"],
        answer: "but",
        vn: "Mình đang cố giảm đường, nhưng tuần nào cũng vẫn tự thưởng một ly trà sữa.",
        explain: "Hai ý trái ngược nhau (giảm đường vs vẫn uống trà sữa) → dùng ', but'."
    },
    {
        id: "c2",
        group: "coordinating",
        context: "Giao tiếp",
        sentence: "I missed the last bus, ___ I had to call a Grab to get home.",
        options: ["so", "but", "or"],
        answer: "so",
        vn: "Mình bị lỡ chuyến xe buýt cuối nên phải gọi Grab về nhà.",
        explain: "Vế sau là kết quả của việc lỡ xe buýt → dùng ', so'."
    },
    {
        id: "c3",
        group: "coordinating",
        context: "Part 1 • Study",
        sentence: "Do you prefer studying in a quiet library ___ in a lively café?",
        options: ["or", "so", "but"],
        answer: "or",
        vn: "Bạn thích học ở thư viện yên tĩnh hay ở quán cà phê sôi động hơn?",
        explain: "Đưa ra hai lựa chọn cho câu hỏi → dùng 'or'."
    },
    {
        id: "c4",
        group: "coordinating",
        context: "Part 1 • Daily routine",
        sentence: "After work, I usually hit the gym ___ cook something simple for dinner.",
        options: ["and", "but", "or"],
        answer: "and",
        vn: "Tan làm về mình thường đi tập gym rồi nấu món gì đơn giản ăn tối.",
        explain: "Thêm hoạt động tiếp theo cùng chiều → dùng 'and'."
    },
    {
        id: "c5",
        group: "coordinating",
        context: "Giao tiếp",
        sentence: "The movie had great reviews, ___ I honestly found the ending a bit predictable.",
        options: ["but", "so", "and"],
        answer: "but",
        vn: "Phim được đánh giá cao lắm, nhưng thật lòng mình thấy cái kết hơi dễ đoán.",
        explain: "Cảm nhận cá nhân trái ngược với đánh giá chung → dùng ', but'."
    },

    // Liên từ phụ thuộc (5)
    {
        id: "s1",
        group: "subordinating",
        context: "Part 1 • Hobbies",
        sentence: "I usually put on headphones ___ I'm commuting on the bus.",
        options: ["while", "because", "if"],
        answer: "while",
        vn: "Mình thường đeo tai nghe trong lúc đi xe buýt.",
        explain: "Hai hành động xảy ra song song (đeo tai nghe & đi xe buýt) → dùng 'while'."
    },
    {
        id: "s2",
        group: "subordinating",
        context: "Part 1 • Health",
        sentence: "I set a reminder on my phone ___ I don't forget to drink enough water.",
        options: ["so that", "although", "when"],
        answer: "so that",
        vn: "Mình đặt nhắc nhở trên điện thoại để khỏi quên uống đủ nước.",
        explain: "Nêu mục đích của hành động (kèm mệnh đề S + don't + V) → dùng 'so that'."
    },
    {
        id: "s3",
        group: "subordinating",
        context: "Giao tiếp",
        sentence: "___ we've known each other for years, we rarely disagree on anything.",
        options: ["Since", "Before", "Unless"],
        answer: "Since",
        vn: "Vì tụi mình quen nhau nhiều năm rồi nên hiếm khi bất đồng chuyện gì.",
        explain: "Nêu lý do đã rõ ràng → dùng 'Since'."
    },
    {
        id: "s4",
        group: "subordinating",
        context: "Part 1 • Travel",
        sentence: "___ the flights were pricey, the trip to Phu Quoc was totally worth it.",
        options: ["Although", "Because", "As soon as"],
        answer: "Although",
        vn: "Dù vé máy bay hơi đắt, chuyến đi Phú Quốc vẫn rất đáng tiền.",
        explain: "Hai vế tương phản (giá vé đắt vs vẫn rất đáng) → dùng 'Although'."
    },
    {
        id: "s5",
        group: "subordinating",
        context: "Giao tiếp",
        sentence: "Let me know ___ you land in Hanoi so we can meet for coffee.",
        options: ["as soon as", "although", "so that"],
        answer: "as soon as",
        vn: "Ngay khi bạn hạ cánh xuống Hà Nội nhớ báo mình để tụi mình đi cà phê nhé.",
        explain: "Diễn tả thời điểm ngay lập tức (không dùng 'will' sau từ nối) → 'as soon as'."
    },

    // Liên từ tương quan (5)
    {
        id: "r1",
        group: "correlative",
        context: "Part 2 • Place",
        sentence: "The street market is ___ lively ___ really budget-friendly.",
        options: ["both / and", "whether / or", "because / so"],
        answer: "both / and",
        vn: "Chợ đêm vừa nhộn nhịp vừa rất vừa túi tiền.",
        explain: "Nối hai tính từ song song mang nghĩa 'vừa ... vừa ...' → 'both ... and'."
    },
    {
        id: "r2",
        group: "correlative",
        context: "Part 1 • Music",
        sentence: "Listening to English songs ___ improves my vocabulary ___ helps with pronunciation.",
        options: ["not only / but also", "both / or", "whether / and"],
        answer: "not only / but also",
        vn: "Nghe nhạc tiếng Anh không chỉ giúp tăng từ vựng mà còn cải thiện phát âm.",
        explain: "Nhấn mạnh thêm một lợi ích song song (cùng cụm động từ) → 'not only ... but also'."
    },
    {
        id: "r3",
        group: "correlative",
        context: "Giao tiếp",
        sentence: "I haven't decided ___ to cook tonight ___ grab sushi nearby.",
        options: ["whether / or", "both / and", "not only / but also"],
        answer: "whether / or",
        vn: "Mình chưa quyết định tối nay tự nấu hay ghé mua sushi gần nhà.",
        explain: "Đang phân vân giữa hai lựa chọn (to V ... or V) → 'whether ... or'."
    },
    {
        id: "r4",
        group: "correlative",
        context: "Part 1 • Family",
        sentence: "___ my mom ___ my older sister are amazing cooks.",
        options: ["Both / and", "Whether / or", "Not only / or"],
        answer: "Both / and",
        vn: "Cả mẹ mình lẫn chị gái đều nấu ăn rất ngon.",
        explain: "Hai chủ thể cùng làm chủ ngữ (đi với động từ số nhiều 'are') → 'Both ... and'."
    },
    {
        id: "r5",
        group: "correlative",
        context: "Part 3 • Work",
        sentence: "A great manager should ___ give clear feedback ___ listen to the team.",
        options: ["not only / but also", "whether / or", "either / and"],
        answer: "not only / but also",
        vn: "Một quản lý giỏi không chỉ góp ý rõ ràng mà còn biết lắng nghe đội ngũ.",
        explain: "Hai cụm động từ song song bổ sung cho nhau → 'not only ... but also'."
    },

    // Từ chuyển ý (5)
    {
        id: "l1",
        group: "linkers",
        context: "Part 3 • Work",
        sentence: "Working freelance gives you total freedom. ___, your income isn't always stable.",
        options: ["However", "Therefore", "For example"],
        answer: "However",
        vn: "Làm tự do cho bạn toàn quyền chủ động. Tuy nhiên, thu nhập không phải lúc nào cũng ổn định.",
        explain: "Chuyển từ ưu điểm sang mặt hạn chế → dùng 'However,' ở đầu câu mới."
    },
    {
        id: "l2",
        group: "linkers",
        context: "Part 3 • Environment",
        sentence: "More cafés now charge extra for plastic cups. ___, customers are bringing their own tumblers.",
        options: ["As a result", "On the other hand", "Besides"],
        answer: "As a result",
        vn: "Nhiều quán cà phê giờ thu thêm phí ly nhựa. Kết quả là khách tự mang bình cá nhân nhiều hơn.",
        explain: "Câu sau là kết quả trực tiếp từ chính sách ở câu trước → 'As a result,'."
    },
    {
        id: "l3",
        group: "linkers",
        context: "Part 1 • Hometown",
        sentence: "There are tons of cool spots around my neighborhood. ___, there's a rooftop café just two blocks away.",
        options: ["For example", "Consequently", "To sum up"],
        answer: "For example",
        vn: "Quanh khu mình ở có nhiều chỗ hay lắm. Ví dụ có quán cà phê sân thượng cách chỉ hai dãy nhà.",
        explain: "Đưa ra một ví dụ cụ thể cho nhận xét ở câu trước → 'For example,'."
    },
    {
        id: "l4",
        group: "linkers",
        context: "Part 3 • Living",
        sentence: "Buying a car saves time on rainy days. ___, parking and gas can get really pricey.",
        options: ["On the other hand", "In addition", "Firstly"],
        answer: "On the other hand",
        vn: "Mua ô tô giúp đỡ vất vả những hôm trời mưa. Mặt khác, tiền gửi xe và xăng khá tốn kém.",
        explain: "So sánh mặt lợi và mặt bất lợi → dùng 'On the other hand,'."
    },
    {
        id: "l5",
        group: "linkers",
        context: "Part 3 • Education",
        sentence: "Using flashcards helps you remember new words. ___, it only takes five minutes a day.",
        options: ["In addition", "However", "In contrast"],
        answer: "In addition",
        vn: "Dùng flashcard giúp nhớ từ mới tốt hơn. Thêm vào đó, mỗi ngày chỉ mất tầm 5 phút.",
        explain: "Bổ sung thêm một ưu điểm cùng chiều → 'In addition,'."
    }
];

const TU_NOI_BRIDGE_SAMPLES = [
    {
        id: "and",
        label: "and",
        left: "I love trying new street food",
        right: "hanging out with friends on weekends",
        result: "I love trying new street food and hanging out with friends on weekends.",
        rule: "Nối hai cụm động từ song song → không cần dấu phẩy."
    },
    {
        id: "but",
        label: ", but",
        left: "My job keeps me pretty busy",
        right: "I really enjoy my team",
        result: "My job keeps me pretty busy, but I really enjoy my team.",
        rule: "Nối hai mệnh đề độc lập tương phản → đặt dấu phẩy trước 'but'."
    },
    {
        id: "so",
        label: ", so",
        left: "I live close to the office",
        right: "I usually walk to work",
        result: "I live close to the office, so I usually walk to work.",
        rule: "Vế sau là kết quả → đặt dấu phẩy trước 'so'."
    },
    {
        id: "because",
        label: "because",
        left: "I'm practicing speaking daily",
        right: "I want to sound more natural",
        result: "I'm practicing speaking daily because I want to sound more natural.",
        rule: "Mệnh đề phụ 'because' đứng sau → không cần dấu phẩy."
    },
    {
        id: "although",
        label: "Although ... ,",
        left: "it was raining",
        right: "we still went out for coffee",
        result: "Although it was raining, we still went out for coffee.",
        rule: "Mệnh đề phụ đứng đầu câu → thêm dấu phẩy ở giữa (không dùng thêm 'but')."
    }
];

// --- COMPONENTS DÙNG CHUNG ---
const TuNoiSectionHeading = ({ step, title, subtitle }) => (
    <div className="mb-5">
        <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
            Phần {step}
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
        {subtitle && <p className="text-slate-600 mt-1.5 text-sm sm:text-base">{subtitle}</p>}
    </div>
);

const TuNoiExampleRow = ({ en, vn, tag, forceShow = false }) => {
    const [open, setOpen] = useState(false);
    const visible = forceShow || open;

    return (
        <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="w-full text-left rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-slate-300 transition-colors"
            title="Bấm để hiện/ẩn nghĩa tiếng Việt"
        >
            <div className="flex items-start justify-between gap-3">
                <p className="text-[15px] text-slate-800 leading-relaxed">
                    {renderTuNoiText(en)}
                </p>
                {tag && (
                    <span className="shrink-0 text-[11px] font-semibold text-slate-500 bg-slate-100 rounded-md px-2 py-0.5 mt-0.5">
                        {tag}
                    </span>
                )}
            </div>
            {visible && (
                <p className="mt-2 pt-2 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                    {vn}
                </p>
            )}
        </button>
    );
};

// --- PHẦN 0: TỔNG QUAN ---
const TuNoiOverview = ({ onJump }) => (
    <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {TU_NOI_QUICK_MAP.map((card) => (
            <button
                key={card.id}
                type="button"
                onClick={() => onJump(card.id)}
                className="text-left rounded-2xl border border-slate-200 bg-white p-4 hover:border-sky-300 hover:shadow-sm transition-all"
            >
                <div className="text-xs font-extrabold text-sky-600 tracking-wider">{card.step}</div>
                <h3 className="text-base font-bold text-slate-900 mt-1">{card.title}</h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">{card.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                    {card.chips.map((chip) => (
                        <span key={chip} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium">
                            {chip}
                        </span>
                    ))}
                </div>
            </button>
        ))}
    </section>
);

// --- PHẦN 1: LIÊN TỪ KẾT HỢP ---
const TuNoiCoordinatingSection = ({ showAllVn }) => {
    const [activeId, setActiveId] = useState("and");
    const current = TU_NOI_COORDINATING.find((x) => x.id === activeId) || TU_NOI_COORDINATING[0];

    return (
        <section id="tu-noi-coordinating" className="scroll-mt-20 md:scroll-mt-8">
            <TuNoiSectionHeading
                step="1"
                title="Liên từ kết hợp"
                subtitle="Nối từ, cụm từ hoặc hai câu đơn ngang hàng bằng 4 từ cốt lõi."
            />

            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <div className="flex border-b border-slate-200 overflow-x-auto hide-scrollbar bg-slate-50/70">
                    {TU_NOI_COORDINATING.map((item) => {
                        const active = item.id === activeId;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveId(item.id)}
                                className={`flex-1 min-w-[110px] px-4 py-3 text-left border-b-2 transition-colors ${
                                    active
                                        ? "border-sky-600 bg-white text-slate-900"
                                        : "border-transparent text-slate-500 hover:text-slate-800"
                                }`}
                            >
                                <div className="text-base font-extrabold">{item.word}</div>
                                <div className="text-xs text-slate-500">{item.meaning}</div>
                            </button>
                        );
                    })}
                </div>

                <div className="p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                        <div>
                            <div className="flex items-baseline gap-2.5 flex-wrap">
                                <span className="text-3xl font-extrabold text-slate-900">{current.word}</span>
                                <span className="text-sm text-slate-400 font-medium">{current.ipa}</span>
                                <span className="text-sm font-semibold text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-md">
                                    {current.meaning}
                                </span>
                            </div>
                            <p className="text-sm text-slate-600 mt-1.5">{current.role}</p>
                        </div>
                        <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2 font-mono text-xs sm:text-sm font-semibold text-slate-700 shrink-0">
                            {current.pattern}
                        </div>
                    </div>

                    <div className="space-y-2.5">
                        {current.examples.map((ex, idx) => (
                            <TuNoiExampleRow key={idx} en={ex.en} vn={ex.vn} tag={ex.tag} forceShow={showAllVn} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mt-4">
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">Nối 2 mệnh đề hoàn chỉnh</div>
                    <p className="text-sm text-slate-600 mb-2">Đặt dấu phẩy trước <code className="font-semibold text-slate-800">and / but / or / so</code>.</p>
                    <p className="text-sm text-slate-800 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                        {renderTuNoiText("I was exhausted**, but** I still finished my slides.")}
                    </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 mb-1.5">Liệt kê 3 ý trở lên</div>
                    <p className="text-sm text-slate-600 mb-2">Có thể đặt dấu phẩy trước <code className="font-semibold text-slate-800">and / or</code> cuối danh sách.</p>
                    <p className="text-sm text-slate-800 bg-slate-50 rounded-lg px-3 py-2 border border-slate-100">
                        {renderTuNoiText("I usually bring my laptop, headphones, **and** a water bottle.")}
                    </p>
                </div>
            </div>
        </section>
    );
};

// --- PHẦN 2: LIÊN TỪ PHỤ THUỘC ---
const TuNoiSubordinatingSection = ({ showAllVn }) => {
    const [activeId, setActiveId] = useState("cause");
    const current = TU_NOI_SUBORDINATING.find((x) => x.id === activeId) || TU_NOI_SUBORDINATING[0];

    return (
        <section id="tu-noi-subordinating" className="scroll-mt-20 md:scroll-mt-8">
            <TuNoiSectionHeading
                step="2"
                title="Liên từ phụ thuộc"
                subtitle="Mở rộng ý tự nhiên bằng mệnh đề lý do, thời gian, điều kiện, mục đích và tương phản."
            />

            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-2 text-sm">
                <div className="flex flex-wrap items-center gap-2 text-slate-700">
                    <span className="font-bold text-slate-900">Quy tắc dấu phẩy:</span>
                    <span className="bg-slate-50 border border-slate-200 rounded-md px-2 py-0.5 font-mono text-xs sm:text-sm">
                        Mệnh đề phụ<strong>,</strong> mệnh đề chính.
                    </span>
                    <span className="text-slate-400">↔</span>
                    <span className="bg-slate-50 border border-slate-200 rounded-md px-2 py-0.5 font-mono text-xs sm:text-sm">
                        Mệnh đề chính + mệnh đề phụ.
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
                {TU_NOI_SUBORDINATING.map((cat) => {
                    const active = cat.id === activeId;
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => setActiveId(cat.id)}
                            className={`px-3.5 py-2 rounded-xl border text-sm font-semibold transition-colors ${
                                active
                                    ? "bg-slate-900 text-white border-slate-900"
                                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                            }`}
                        >
                            {cat.title}
                        </button>
                    );
                })}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                    <div>
                        <h3 className="text-xl font-extrabold text-slate-900">{current.title}</h3>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">{current.hint}</p>
                    </div>
                    {current.tip && (
                        <p className="text-xs sm:text-sm text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-3 py-2 max-w-md leading-relaxed">
                            {current.tip}
                        </p>
                    )}
                </div>

                <div className={`grid gap-4 ${current.items.length > 1 ? "lg:grid-cols-2" : "grid-cols-1"}`}>
                    {current.items.map((item) => (
                        <div key={item.word} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
                            <div className="flex flex-wrap items-baseline gap-2 mb-1">
                                <span className="text-lg font-extrabold text-slate-900">{item.word}</span>
                                <span className="text-xs text-slate-400">{item.ipa}</span>
                                <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                                    {item.meaning}
                                </span>
                            </div>
                            {item.note && <p className="text-xs text-slate-500 mb-3">{item.note}</p>}
                            <div className="space-y-2 mt-2.5">
                                {item.examples.map((ex, idx) => (
                                    <TuNoiExampleRow key={idx} en={ex.en} vn={ex.vn} forceShow={showAllVn} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- PHẦN 3: LIÊN TỪ TƯƠNG QUAN ---
const TuNoiCorrelativeSection = ({ showAllVn }) => (
    <section id="tu-noi-correlative" className="scroll-mt-20 md:scroll-mt-8">
        <TuNoiSectionHeading
            step="3"
            title="Liên từ tương quan"
            subtitle="Dùng đúng cặp và giữ hai vế song song để câu nói mạch lạc, nâng band điểm ngữ pháp."
        />

        <div className="space-y-4">
            {TU_NOI_CORRELATIVE.map((item) => (
                <div key={item.pair} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                        <div>
                            <div className="flex flex-wrap items-baseline gap-2.5">
                                <h3 className="text-xl font-extrabold text-slate-900">{item.pair}</h3>
                                <span className="text-xs text-slate-400">{item.ipa}</span>
                                <span className="text-xs font-semibold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                                    {item.meaning}
                                </span>
                            </div>
                            <p className="text-sm text-slate-500 mt-1">{item.note}</p>
                        </div>
                        <span className="self-start sm:self-auto px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-mono text-xs font-semibold shrink-0">
                            A = B (cùng loại từ)
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-3">
                        {item.examples.map((ex, idx) => (
                            <TuNoiExampleRow key={idx} en={ex.en} vn={ex.vn} tag={ex.label} forceShow={showAllVn} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </section>
);

// --- PHẦN 4: TỪ CHUYỂN Ý (SPEAKING & WRITING) ---
const TuNoiLinkersSection = ({ showAllVn }) => {
    const [activeId, setActiveId] = useState("adding");
    const current = TU_NOI_LINKERS.find((x) => x.id === activeId) || TU_NOI_LINKERS[0];

    return (
        <section id="tu-noi-linkers" className="scroll-mt-20 md:scroll-mt-8">
            <TuNoiSectionHeading
                step="4"
                title="Từ chuyển ý (Speaking & Writing)"
                subtitle="Đặt ở đầu câu mới kèm dấu phẩy — không ghép trực tiếp sau dấu phẩy của câu trước."
            />

            <div className="grid sm:grid-cols-2 gap-3 mb-4 text-sm">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-emerald-900">
                    <span className="font-bold">Đúng:</span> The city is crowded<strong>. However,</strong> I still love living here.
                </div>
                <div className="rounded-xl border border-rose-200 bg-rose-50/60 px-4 py-3 text-rose-900">
                    <span className="font-bold">Tránh:</span> The city is crowded<strong>, however,</strong> I still love living here.
                </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <div className="flex border-b border-slate-200 overflow-x-auto hide-scrollbar bg-slate-50/70">
                    {TU_NOI_LINKERS.map((cat) => {
                        const active = cat.id === activeId;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveId(cat.id)}
                                className={`shrink-0 px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                                    active
                                        ? "border-sky-600 bg-white text-slate-900"
                                        : "border-transparent text-slate-500 hover:text-slate-800"
                                }`}
                            >
                                {cat.title}
                            </button>
                        );
                    })}
                </div>

                <div className="p-5 sm:p-6">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
                        <div>
                            <h3 className="text-xl font-extrabold text-slate-900">{current.title}</h3>
                            <p className="text-xs font-medium text-slate-400 mt-0.5">{current.en}</p>
                            <p className="text-sm text-slate-600 mt-2">{current.use}</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-3 lg:min-w-[420px]">
                            <div className="rounded-xl bg-sky-50/70 border border-sky-100 p-3">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700 mb-2">
                                    Tự nhiên khi nói (Speaking)
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {current.speaking.map((w) => (
                                        <span key={w} className="px-2 py-0.5 rounded-md bg-white border border-sky-200 text-slate-800 text-xs font-semibold">
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-2">
                                    Trang trọng hơn (Writing)
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {current.writing.map((w) => (
                                        <span key={w} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-800 text-xs font-semibold">
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2.5">
                        {current.examples.map((ex, idx) => (
                            <TuNoiExampleRow key={idx} en={ex.en} vn={ex.vn} forceShow={showAllVn} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- CẦU NỐI NHANH ---
const TuNoiBridgeBar = () => {
    const [active, setActive] = useState(TU_NOI_BRIDGE_SAMPLES[0]);

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                    <h3 className="text-lg font-extrabold text-slate-900">Xem nhanh cách ghép 2 ý</h3>
                    <p className="text-sm text-slate-500">Chọn từ nối để thấy vị trí dấu phẩy thay đổi ra sao.</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {TU_NOI_BRIDGE_SAMPLES.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setActive(item)}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors ${
                                active.id === item.id
                                    ? "bg-sky-600 text-white border-sky-600"
                                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid md:grid-cols-[1fr_auto_1fr] gap-2.5 items-center">
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-700">{active.left}</div>
                <div className="justify-self-center px-3 py-1.5 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 text-xs font-extrabold">
                    {active.label}
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-700">{active.right}</div>
            </div>

            <div className="mt-3 rounded-xl bg-slate-900 text-white px-4 py-3">
                <p className="text-[15px] font-medium leading-relaxed">{active.result}</p>
                <p className="text-xs text-slate-300 mt-1">{active.rule}</p>
            </div>
        </div>
    );
};

// --- PHẦN 5: LUYỆN TẬP THỰC TẾ ---
const TuNoiPracticeSection = () => {
    const [tab, setTab] = useState("all");
    const [answers, setAnswers] = useState({});

    const visibleQuestions = tab === "all"
        ? TU_NOI_PRACTICE_QUESTIONS
        : TU_NOI_PRACTICE_QUESTIONS.filter((q) => q.group === tab);

    const correctCount = TU_NOI_PRACTICE_QUESTIONS.filter((q) => answers[q.id] === q.answer).length;
    const answeredCount = Object.keys(answers).length;

    return (
        <section id="tu-noi-practice" className="scroll-mt-20 md:scroll-mt-8 space-y-5">
            <TuNoiSectionHeading
                step="5"
                title="Luyện tập thực tế"
                subtitle="20 câu giao tiếp & IELTS Speaking hoàn toàn mới để kiểm tra phản xạ chọn từ nối."
            />

            <TuNoiBridgeBar />

            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                        {TU_NOI_PRACTICE_TABS.map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setTab(t.id)}
                                className={`px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold transition-colors ${
                                    tab === t.id
                                        ? "bg-slate-900 text-white border-slate-900"
                                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <span className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold">
                            Đúng {correctCount}/{TU_NOI_PRACTICE_QUESTIONS.length}
                            {answeredCount > 0 ? ` · Đã làm ${answeredCount}` : ""}
                        </span>
                        <button
                            type="button"
                            onClick={() => setAnswers({})}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 text-xs sm:text-sm font-semibold transition-colors"
                        >
                            <IconRefresh size={14} />
                            Làm lại
                        </button>
                    </div>
                </div>

                <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-2 gap-3.5 bg-slate-50/50">
                    {visibleQuestions.map((q, idx) => {
                        const picked = answers[q.id];
                        const isRight = picked === q.answer;
                        return (
                            <article key={q.id} className="rounded-xl border border-slate-200 bg-white p-4">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="text-xs font-bold text-slate-400">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 rounded-md px-2 py-0.5">
                                        {q.context}
                                    </span>
                                </div>

                                <p className="text-[15px] text-slate-800 leading-relaxed mb-3">{q.sentence}</p>

                                <div className="flex flex-wrap gap-2">
                                    {q.options.map((opt) => {
                                        const isPicked = picked === opt;
                                        const isAnswer = opt === q.answer;
                                        let cls = "bg-white text-slate-700 border-slate-200 hover:bg-slate-50";
                                        if (picked && isAnswer) cls = "bg-emerald-600 text-white border-emerald-600";
                                        if (isPicked && !isAnswer) cls = "bg-rose-600 text-white border-rose-600";

                                        return (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                                                className={`px-3 py-1.5 rounded-lg border text-sm font-semibold transition-colors ${cls}`}
                                            >
                                                {opt}
                                            </button>
                                        );
                                    })}
                                </div>

                                {picked && (
                                    <div className={`mt-3 rounded-lg px-3 py-2 text-sm leading-relaxed ${
                                        isRight
                                            ? "bg-emerald-50 text-emerald-900 border border-emerald-100"
                                            : "bg-rose-50 text-rose-900 border border-rose-100"
                                    }`}>
                                        <p className="font-medium">{q.explain}</p>
                                        <p className="text-xs mt-1 opacity-80">{q.vn}</p>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

// --- COMPONENT CHÍNH ---
const LessonTuNoi = () => {
    const [showAllVn, setShowAllVn] = useState(false);

    const scrollToId = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="space-y-10 sm:space-y-12 animate-pop pb-20 w-full">
            {/* HERO */}
            <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-wider mb-3">
                            Từ đơn • Giao tiếp &amp; IELTS Speaking
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                            Từ Nối (Conjunctions &amp; Linkers)
                        </h1>
                        <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                            Nối ý tự nhiên khi nói và viết mà không bị rời rạc. Bấm trực tiếp vào từng câu ví dụ để xem nghĩa tiếng Việt.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => setShowAllVn((v) => !v)}
                            className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
                                showAllVn
                                    ? "bg-slate-900 text-white border-slate-900"
                                    : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                            }`}
                        >
                            {showAllVn ? "Ẩn bớt nghĩa TV" : "Hiện tất cả nghĩa TV"}
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("tu-noi-practice")}
                            className="px-4 py-2 rounded-xl bg-sky-600 text-white hover:bg-sky-700 text-xs sm:text-sm font-bold transition-colors"
                        >
                            Luyện tập 20 câu →
                        </button>
                    </div>
                </div>
            </header>

            <TuNoiOverview onJump={scrollToId} />
            <TuNoiCoordinatingSection showAllVn={showAllVn} />
            <TuNoiSubordinatingSection showAllVn={showAllVn} />
            <TuNoiCorrelativeSection showAllVn={showAllVn} />
            <TuNoiLinkersSection showAllVn={showAllVn} />
            <TuNoiPracticeSection />
        </div>
    );
};
