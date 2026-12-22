// ==========================================
// BÀI HỌC: TỪ NỐI (CONJUNCTIONS & LINKING WORDS)
// Phong cách ấm, tối giản, dễ đọc lấy cảm hứng từ hệ thống Quản lý lớp học
// Ví dụ & bài tập dùng từ vựng gần gũi, dễ hiểu, tự nhiên trong giao tiếp & Speaking
// ==========================================

const renderTuNoiText = (text) =>
    String(text).split(/\*\*(.+?)\*\*/g).map((part, idx) =>
        idx % 2 === 1
            ? <strong key={idx} className="font-semibold text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] px-1.5 py-0.5 rounded-[5px]">{part}</strong>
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
        desc: "Nói lý do, thời gian, điều kiện, mục đích, tương phản.",
        chips: ["because", "when", "if", "although"]
    },
    {
        id: "tu-noi-correlative",
        step: "03",
        title: "Liên từ tương quan",
        desc: "Đi theo cặp, hai vế cùng loại từ.",
        chips: ["both...and", "not only...but also", "whether...or"]
    },
    {
        id: "tu-noi-linkers",
        step: "04",
        title: "Từ chuyển ý",
        desc: "Đặt đầu câu mới để nối mạch khi nói và viết.",
        chips: ["However", "Also", "As a result"]
    }
];

const TU_NOI_COORDINATING = [
    {
        id: "and",
        word: "and",
        ipa: "/ænd/",
        meaning: "và",
        role: "Thêm thông tin cùng ý.",
        pattern: "A and B  |  S + V, and S + V",
        examples: [
            {
                tag: "Daily routine",
                en: "I wake up early **and** drink a cup of coffee.",
                vn: "Mình dậy sớm và uống một ly cà phê."
            },
            {
                tag: "Hometown",
                en: "My hometown is quiet, **and** the people are very friendly.",
                vn: "Quê mình yên tĩnh, và mọi người rất thân thiện."
            },
            {
                tag: "Free time",
                en: "On weekends, I like watching movies **and** meeting my friends.",
                vn: "Cuối tuần mình thích xem phim và gặp bạn bè."
            }
        ]
    },
    {
        id: "but",
        word: "but",
        ipa: "/bʌt/",
        meaning: "nhưng",
        role: "Nối hai ý trái ngược nhau.",
        pattern: "S + V, but S + V",
        examples: [
            {
                tag: "Giao tiếp",
                en: "I want to go out tonight, **but** I have work tomorrow.",
                vn: "Tối nay mình muốn đi chơi, nhưng mai mình phải đi làm."
            },
            {
                tag: "City life",
                en: "Living in the city is fun, **but** the rent is very high.",
                vn: "Sống ở thành phố vui, nhưng tiền thuê nhà rất cao."
            },
            {
                tag: "Health",
                en: "I like running, **but** sometimes I feel too tired after work.",
                vn: "Mình thích chạy bộ, nhưng đôi khi đi làm về thấy mệt quá."
            }
        ]
    },
    {
        id: "or",
        word: "or",
        ipa: "/ɔːr/",
        meaning: "hoặc / hay là",
        role: "Đưa ra lựa chọn.",
        pattern: "A or B  |  S + V, or S + V",
        examples: [
            {
                tag: "Giao tiếp",
                en: "Do you want to eat out, **or** should we cook at home?",
                vn: "Bạn muốn ra ngoài ăn hay nấu ở nhà?"
            },
            {
                tag: "Free time",
                en: "In my free time, I usually read a book **or** listen to music.",
                vn: "Lúc rảnh mình thường đọc sách hoặc nghe nhạc."
            },
            {
                tag: "Giao tiếp",
                en: "You can take the bus, **or** we can walk together.",
                vn: "Bạn có thể đi xe buýt, hoặc tụi mình cùng đi bộ."
            }
        ]
    },
    {
        id: "so",
        word: "so",
        ipa: "/soʊ/",
        meaning: "nên / vì vậy",
        role: "Nói kết quả của ý trước.",
        pattern: "S + V, so S + V",
        examples: [
            {
                tag: "Work",
                en: "I live near my office, **so** I don't need to wake up too early.",
                vn: "Mình sống gần công ty nên không cần dậy quá sớm."
            },
            {
                tag: "Giao tiếp",
                en: "It rained heavily this morning, **so** I took a taxi to work.",
                vn: "Sáng nay trời mưa to nên mình đi taxi đi làm."
            },
            {
                tag: "Giao tiếp",
                en: "I am very busy this week, **so** let's meet next weekend.",
                vn: "Tuần này mình rất bận nên để cuối tuần sau gặp nhé."
            }
        ]
    }
];

const TU_NOI_SUBORDINATING = [
    {
        id: "cause",
        title: "Nguyên nhân",
        hint: "because • since • as",
        tip: "Chỉ dùng 1 từ nối trong câu: không viết 'because ... so'.",
        items: [
            {
                word: "because",
                ipa: "/bɪˈkɔːz/",
                meaning: "bởi vì",
                note: "Dùng nhiều nhất khi giải thích lý do.",
                examples: [
                    { en: "I take the bus **because** it is cheap and easy.", vn: "Mình đi xe buýt vì nó rẻ và tiện." },
                    { en: "I learn English **because** I want to get a better job.", vn: "Mình học tiếng Anh vì muốn có công việc tốt hơn." }
                ]
            },
            {
                word: "since",
                ipa: "/sɪns/",
                meaning: "vì / kể từ khi",
                note: "Dùng khi lý do đã rõ hoặc nói mốc thời gian.",
                examples: [
                    { en: "**Since** it is already late, let's go home now.", vn: "Vì trời muộn rồi nên mình về nhà thôi." },
                    { en: "I feel much better **since** I started sleeping early.", vn: "Mình thấy khỏe hơn nhiều từ khi ngủ sớm." }
                ]
            },
            {
                word: "as",
                ipa: "/æz/",
                meaning: "vì / do",
                note: "Ngắn gọn, hay đặt ở đầu hoặc giữa câu.",
                examples: [
                    { en: "**As** I don't like coffee, I usually drink green tea.", vn: "Vì không thích cà phê nên mình thường uống trà xanh." },
                    { en: "We left early **as** the road is busy at 5 p.m.", vn: "Tụi mình về sớm vì đường đông lúc 5 giờ chiều." }
                ]
            }
        ]
    },
    {
        id: "time",
        title: "Thời gian",
        hint: "when • while • before • after • as soon as",
        tip: "Nói về tương lai, động từ sau từ nối thời gian chia hiện tại đơn (không dùng 'will').",
        items: [
            {
                word: "when",
                ipa: "/wen/",
                meaning: "khi",
                examples: [
                    { en: "**When** I feel tired, I listen to music and take a short walk.", vn: "Khi thấy mệt, mình nghe nhạc và đi dạo một chút." },
                    { en: "Call me **when** you get home.", vn: "Về tới nhà nhớ gọi mình nhé." }
                ]
            },
            {
                word: "while",
                ipa: "/waɪl/",
                meaning: "trong khi / còn",
                examples: [
                    { en: "I like listening to music **while** I cook dinner.", vn: "Mình thích nghe nhạc trong khi nấu bữa tối." },
                    { en: "**While** my brother likes sports, I prefer reading books.", vn: "Trong khi anh trai thích thể thao, mình thích đọc sách hơn." }
                ]
            },
            {
                word: "before",
                ipa: "/bɪˈfɔːr/",
                meaning: "trước khi",
                examples: [
                    { en: "I always check my bag **before** I leave the house.", vn: "Mình luôn kiểm tra túi trước khi ra khỏi nhà." },
                    { en: "Let's buy some snacks **before** the movie starts.", vn: "Mua ít đồ ăn vặt trước khi phim bắt đầu nhé." }
                ]
            },
            {
                word: "after",
                ipa: "/ˈæf.tər/",
                meaning: "sau khi",
                examples: [
                    { en: "I felt happy **after** I finished the test.", vn: "Mình thấy vui sau khi làm xong bài kiểm tra." },
                    { en: "**After** dinner, my family sits together and watches TV.", vn: "Sau bữa tối, nhà mình ngồi cùng nhau xem TV." }
                ]
            },
            {
                word: "as soon as",
                ipa: "/əz suːn əz/",
                meaning: "ngay khi",
                examples: [
                    { en: "**As soon as** I get home, I take a warm shower.", vn: "Ngay khi về nhà, mình đi tắm nước ấm." },
                    { en: "I will text you **as soon as** I arrive.", vn: "Mình sẽ nhắn bạn ngay khi tới nơi." }
                ]
            }
        ]
    },
    {
        id: "condition",
        title: "Điều kiện",
        hint: "if",
        tip: "Rất hay dùng trong Speaking Part 1 khi trả lời 'bạn thường làm gì nếu...'.",
        items: [
            {
                word: "if",
                ipa: "/ɪf/",
                meaning: "nếu",
                examples: [
                    { en: "**If** I have free time, I stay home and rest.", vn: "Nếu có thời gian rảnh, mình ở nhà nghỉ ngơi." },
                    { en: "**If** you visit Da Nang, you should try the local food.", vn: "Nếu bạn đi Đà Nẵng, nhớ thử đồ ăn địa phương nhé." },
                    { en: "Ask me **if** you need any help.", vn: "Cứ hỏi mình nếu bạn cần giúp đỡ nhé." }
                ]
            }
        ]
    },
    {
        id: "purpose",
        title: "Mục đích",
        hint: "so that",
        tip: "Sau 'so that' dùng một mệnh đề đầy đủ (S + can / could / don't + V).",
        items: [
            {
                word: "so that",
                ipa: "/soʊ ðæt/",
                meaning: "để mà",
                examples: [
                    { en: "I wake up early **so that** I can eat breakfast slowly.", vn: "Mình dậy sớm để ăn sáng từ từ, không bị vội." },
                    { en: "I turn off my phone **so that** I can focus on studying.", vn: "Mình tắt điện thoại để tập trung học." },
                    { en: "I save money every month **so that** I can travel with my friends.", vn: "Mình tiết kiệm tiền mỗi tháng để đi du lịch cùng bạn bè." }
                ]
            }
        ]
    },
    {
        id: "contrast",
        title: "Tương phản",
        hint: "although • even though",
        tip: "Không dùng chung 'although ... but'. Khi nói, 'even though' rất tự nhiên.",
        items: [
            {
                word: "although / even though",
                ipa: "/ɔːlˈðoʊ/",
                meaning: "mặc dù",
                examples: [
                    { en: "**Although** I am tired, I still go for a short walk.", vn: "Mặc dù mệt, mình vẫn đi bộ một chút." },
                    { en: "I still love my hometown, **although** it is much busier now.", vn: "Mình vẫn yêu quê, mặc dù giờ ở đó đông hơn nhiều." },
                    { en: "**Even though** the bus is cheap, most people here ride motorbikes.", vn: "Dù xe buýt rẻ, hầu hết mọi người ở đây vẫn đi xe máy." }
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
        note: "A và B phải cùng loại từ (tính từ, danh từ hoặc động từ).",
        examples: [
            { label: "Tính từ", en: "Exercise is **not only** good for your body **but also** good for your mind.", vn: "Tập thể dục không chỉ tốt cho cơ thể mà còn tốt cho tinh thần." },
            { label: "Động từ", en: "That café **not only** has good coffee **but also** plays nice music.", vn: "Quán cà phê đó không chỉ có cà phê ngon mà còn mở nhạc hay." },
            { label: "Lợi ích", en: "English **not only** helps you find a job **but also** helps you make new friends.", vn: "Tiếng Anh không chỉ giúp bạn tìm việc mà còn giúp kết bạn mới." }
        ]
    },
    {
        pair: "both A and B",
        ipa: "/boʊθ ... ænd/",
        meaning: "cả A và B",
        note: "Khi làm chủ ngữ, động từ chia số nhiều (are / have / like...).",
        examples: [
            { label: "Danh từ", en: "I love **both** my family **and** my close friends.", vn: "Mình yêu cả gia đình lẫn những người bạn thân." },
            { label: "Tính từ", en: "Da Lat is **both** peaceful **and** cheap for a weekend trip.", vn: "Đà Lạt vừa yên bình vừa rẻ cho chuyến đi cuối tuần." },
            { label: "Danh từ", en: "Online classes save **both** time **and** money.", vn: "Học online giúp tiết kiệm cả thời gian lẫn tiền bạc." }
        ]
    },
    {
        pair: "whether A or B",
        ipa: "/ˈweðər ... ɔːr/",
        meaning: "liệu... hay...",
        note: "Dùng khi nói về sự phân vân hoặc hai lựa chọn.",
        examples: [
            { label: "To V", en: "I don't know **whether** to study now **or** wait until tomorrow.", vn: "Mình không biết nên học bây giờ hay chờ tới ngày mai." },
            { label: "Lựa chọn", en: "I'm not sure **whether** I like working from home **or** in an office.", vn: "Mình không chắc thích làm ở nhà hay ở văn phòng hơn." },
            { label: "Du lịch", en: "**Whether** you travel alone **or** with friends, it is always fun.", vn: "Dù bạn đi du lịch một mình hay với bạn bè thì lúc nào cũng vui." }
        ]
    }
];

const TU_NOI_LINKERS = [
    {
        id: "adding",
        title: "Thêm ý",
        en: "Adding ideas",
        use: "Thêm một ý hoặc một lợi ích cùng chiều.",
        speaking: ["Also", "Plus", "Besides"],
        writing: ["Moreover", "In addition", "Furthermore"],
        examples: [
            { en: "Walking keeps you healthy. **Also**, it helps you save money.", vn: "Đi bộ giúp khỏe người. Ngoài ra còn tiết kiệm tiền." },
            { en: "My neighborhood is safe. **Besides**, there is a supermarket near my house.", vn: "Khu mình ở an toàn. Hơn nữa, gần nhà có siêu thị." },
            { en: "Working from home saves time. **In addition**, you can have a flexible schedule.", vn: "Làm việc ở nhà tiết kiệm thời gian. Thêm vào đó, lịch làm linh hoạt hơn." }
        ]
    },
    {
        id: "result",
        title: "Kết quả",
        en: "Showing results",
        use: "Câu sau là kết quả của câu trước.",
        speaking: ["So", "That's why"],
        writing: ["Therefore", "As a result", "Consequently"],
        examples: [
            { en: "More people buy things online now. **As a result**, many shops offer delivery.", vn: "Giờ nhiều người mua đồ online hơn. Kết quả là nhiều cửa hàng có giao tận nơi." },
            { en: "I practice speaking every day. **Therefore**, I feel more confident now.", vn: "Mình luyện nói mỗi ngày. Vì vậy giờ mình tự tin hơn." },
            { en: "Food prices went up this year. **Consequently**, many students cook at home.", vn: "Giá đồ ăn năm nay tăng. Do đó, nhiều sinh viên tự nấu ở nhà." }
        ]
    },
    {
        id: "contrast",
        title: "Tương phản",
        en: "Contrasting ideas",
        use: "Đưa ra ý ngược lại hoặc mặt khác.",
        speaking: ["But", "Actually", "Still"],
        writing: ["However", "On the other hand", "In contrast"],
        examples: [
            { en: "My job is quite busy. **However**, I really like my coworkers.", vn: "Công việc của mình khá bận. Tuy nhiên, mình rất thích đồng nghiệp." },
            { en: "Living with friends is cheaper. **On the other hand**, you have less private space.", vn: "Ở cùng bạn thì rẻ hơn. Mặt khác, bạn ít không gian riêng hơn." },
            { en: "My dad wakes up very early. **In contrast**, I like sleeping late.", vn: "Bố mình dậy rất sớm. Trái lại, mình thích ngủ nướng." }
        ]
    },
    {
        id: "sequence",
        title: "Trình tự",
        en: "Sequencing",
        use: "Sắp xếp ý theo thứ tự bước 1, 2, 3.",
        speaking: ["First of all", "Then", "After that", "Finally"],
        writing: ["Firstly", "To begin with", "Secondly", "Finally"],
        examples: [
            { en: "**First of all**, good sleep helps me feel fresh every morning.", vn: "Đầu tiên, ngủ ngon giúp mình thấy tỉnh táo mỗi sáng." },
            { en: "**Then**, I write a short list of things to do for the day.", vn: "Sau đó, mình viết một danh sách ngắn các việc cần làm." },
            { en: "**Finally**, I put my phone away before I go to bed.", vn: "Cuối cùng, mình cất điện thoại trước khi đi ngủ." }
        ]
    },
    {
        id: "examples",
        title: "Cho ví dụ",
        en: "Giving examples",
        use: "Cho ví dụ cụ thể để ý rõ ràng hơn.",
        speaking: ["For example", "Like"],
        writing: ["For example", "For instance"],
        examples: [
            { en: "I enjoy simple hobbies. **For example**, I like reading and cooking on Sundays.", vn: "Mình thích các sở thích đơn giản. Ví dụ như đọc sách và nấu ăn vào Chủ nhật." },
            { en: "Smartphones make life much easier. **For instance**, I video call my parents every night.", vn: "Điện thoại giúp cuộc sống dễ hơn nhiều. Chẳng hạn tối nào mình cũng gọi video cho bố mẹ." }
        ]
    },
    {
        id: "conclusion",
        title: "Kết luận",
        en: "Concluding",
        use: "Tóm lại ý chính ở cuối câu trả lời hoặc cuối đoạn.",
        speaking: ["Overall", "In short"],
        writing: ["In conclusion", "To sum up"],
        examples: [
            { en: "**To sum up**, small daily habits are very important for learning English.", vn: "Tóm lại, thói quen nhỏ hằng ngày rất quan trọng khi học tiếng Anh." },
            { en: "**In conclusion**, resting well helps us study and work better.", vn: "Kết luận lại, nghỉ ngơi tốt giúp chúng ta học và làm việc hiệu quả hơn." }
        ]
    }
];

// --- 20 CÂU BÀI TẬP TỪ VỰNG DỄ, GẦN GŨI, KHÔNG TRÙNG VÍ DỤ LÝ THUYẾT ---
const TU_NOI_PRACTICE_TABS = [
    { id: "all", label: "Tất cả (20)" },
    { id: "coordinating", label: "Kết hợp (5)" },
    { id: "subordinating", label: "Phụ thuộc (5)" },
    { id: "correlative", label: "Tương quan (5)" },
    { id: "linkers", label: "Chuyển ý (5)" }
];

const TU_NOI_PRACTICE_QUESTIONS = [
    {
        id: "c1",
        group: "coordinating",
        context: "Shopping",
        sentence: "I want to buy that jacket, ___ it is too expensive.",
        options: ["but", "so", "or"],
        answer: "but",
        vn: "Mình muốn mua cái áo khoác đó, nhưng nó đắt quá.",
        explain: "Hai ý trái ngược (muốn mua vs đắt quá) → dùng ', but'."
    },
    {
        id: "c2",
        group: "coordinating",
        context: "Daily life",
        sentence: "I woke up late, ___ I missed the morning bus.",
        options: ["so", "but", "or"],
        answer: "so",
        vn: "Mình dậy muộn nên lỡ chuyến xe buýt buổi sáng.",
        explain: "Vế sau là kết quả của việc dậy muộn → dùng ', so'."
    },
    {
        id: "c3",
        group: "coordinating",
        context: "Food & drink",
        sentence: "Do you like tea ___ coffee in the morning?",
        options: ["or", "so", "but"],
        answer: "or",
        vn: "Buổi sáng bạn thích uống trà hay cà phê?",
        explain: "Hỏi hai lựa chọn → dùng 'or'."
    },
    {
        id: "c4",
        group: "coordinating",
        context: "Routine",
        sentence: "After work, I go to the gym ___ cook dinner at home.",
        options: ["and", "but", "or"],
        answer: "and",
        vn: "Tan làm về mình đi tập gym rồi nấu bữa tối ở nhà.",
        explain: "Thêm hoạt động tiếp theo cùng chiều → dùng 'and'."
    },
    {
        id: "c5",
        group: "coordinating",
        context: "Food",
        sentence: "The restaurant is very small, ___ the food is amazing.",
        options: ["but", "so", "and"],
        answer: "but",
        vn: "Quán ăn nhỏ lắm, nhưng đồ ăn ngon tuyệt.",
        explain: "Hai ý trái ngược (quán nhỏ vs đồ ăn ngon) → dùng ', but'."
    },

    {
        id: "s1",
        group: "subordinating",
        context: "Hobbies",
        sentence: "I like listening to music ___ I am cleaning my room.",
        options: ["while", "because", "if"],
        answer: "while",
        vn: "Mình thích nghe nhạc trong lúc dọn phòng.",
        explain: "Hai việc làm cùng một lúc → dùng 'while'."
    },
    {
        id: "s2",
        group: "subordinating",
        context: "Study",
        sentence: "I write down new words ___ I can remember them better.",
        options: ["so that", "although", "when"],
        answer: "so that",
        vn: "Mình ghi lại từ mới để nhớ kỹ hơn.",
        explain: "Chỉ mục đích (sau đó là S + can + V) → dùng 'so that'."
    },
    {
        id: "s3",
        group: "subordinating",
        context: "Friends",
        sentence: "___ we are good friends, we help each other a lot.",
        options: ["Since", "Before", "Unless"],
        answer: "Since",
        vn: "Vì tụi mình là bạn tốt nên hay giúp đỡ nhau.",
        explain: "Nêu lý do đã rõ ràng → dùng 'Since'."
    },
    {
        id: "s4",
        group: "subordinating",
        context: "Travel",
        sentence: "___ the weather was cold, we went to the beach.",
        options: ["Although", "Because", "As soon as"],
        answer: "Although",
        vn: "Mặc dù trời lạnh, tụi mình vẫn ra biển.",
        explain: "Hai ý trái ngược → dùng 'Although'."
    },
    {
        id: "s5",
        group: "subordinating",
        context: "Giao tiếp",
        sentence: "Call me ___ you arrive at the airport.",
        options: ["as soon as", "although", "so that"],
        answer: "as soon as",
        vn: "Gọi mình ngay khi bạn tới sân bay nhé.",
        explain: "Chỉ thời điểm ngay lập tức → dùng 'as soon as'."
    },

    {
        id: "r1",
        group: "correlative",
        context: "Place",
        sentence: "The night market is ___ fun ___ cheap.",
        options: ["both / and", "whether / or", "because / so"],
        answer: "both / and",
        vn: "Chợ đêm vừa vui vừa rẻ.",
        explain: "Nối hai tính từ song song → dùng 'both ... and'."
    },
    {
        id: "r2",
        group: "correlative",
        context: "Hobbies",
        sentence: "Reading books ___ gives you knowledge ___ helps you relax.",
        options: ["not only / but also", "both / or", "whether / and"],
        answer: "not only / but also",
        vn: "Đọc sách không chỉ cho bạn kiến thức mà còn giúp thư giãn.",
        explain: "Nhấn mạnh hai lợi ích song song → 'not only ... but also'."
    },
    {
        id: "r3",
        group: "correlative",
        context: "Food",
        sentence: "I don't know ___ to eat pizza ___ noodles tonight.",
        options: ["whether / or", "both / and", "not only / but also"],
        answer: "whether / or",
        vn: "Tối nay mình chưa biết nên ăn pizza hay mì.",
        explain: "Phân vân giữa hai lựa chọn → 'whether ... or'."
    },
    {
        id: "r4",
        group: "correlative",
        context: "Family",
        sentence: "___ my mom ___ my sister can cook very well.",
        options: ["Both / and", "Whether / or", "Not only / or"],
        answer: "Both / and",
        vn: "Cả mẹ mình và chị gái đều nấu ăn rất ngon.",
        explain: "Nối hai chủ ngữ ngang hàng → 'Both ... and'."
    },
    {
        id: "r5",
        group: "correlative",
        context: "School",
        sentence: "A good teacher should ___ explain clearly ___ listen to students.",
        options: ["not only / but also", "whether / or", "either / and"],
        answer: "not only / but also",
        vn: "Một giáo viên tốt không chỉ giảng dễ hiểu mà còn biết lắng nghe học sinh.",
        explain: "Hai hành động song song → 'not only ... but also'."
    },

    {
        id: "l1",
        group: "linkers",
        context: "Work",
        sentence: "Working online gives you free time. ___, you may feel lonely.",
        options: ["However", "Therefore", "For example"],
        answer: "However",
        vn: "Làm việc online giúp bạn có nhiều thời gian hơn. Tuy nhiên, bạn có thể thấy cô đơn.",
        explain: "Chuyển sang ý trái ngược → dùng 'However,' ở đầu câu mới."
    },
    {
        id: "l2",
        group: "linkers",
        context: "Weather",
        sentence: "It rained all day. ___, we stayed at home and watched movies.",
        options: ["As a result", "On the other hand", "Besides"],
        answer: "As a result",
        vn: "Trời mưa cả ngày. Kết quả là tụi mình ở nhà xem phim.",
        explain: "Câu sau là kết quả của câu trước → 'As a result,'."
    },
    {
        id: "l3",
        group: "linkers",
        context: "Hometown",
        sentence: "There are many nice places near my house. ___, there is a big park next door.",
        options: ["For example", "Consequently", "To sum up"],
        answer: "For example",
        vn: "Gần nhà mình có nhiều chỗ đẹp lắm. Ví dụ có một công viên lớn ngay bên cạnh.",
        explain: "Nêu ví dụ cụ thể → 'For example,'."
    },
    {
        id: "l4",
        group: "linkers",
        context: "Transport",
        sentence: "A bike is slow on rainy days. ___, it is very cheap and good for your health.",
        options: ["On the other hand", "In addition", "Firstly"],
        answer: "On the other hand",
        vn: "Đi xe đạp chậm vào những ngày mưa. Mặt khác, nó rất rẻ và tốt cho sức khỏe.",
        explain: "Nêu mặt còn lại (trái hướng) → 'On the other hand,'."
    },
    {
        id: "l5",
        group: "linkers",
        context: "Study",
        sentence: "Listening to podcasts is fun. ___, it helps improve your English.",
        options: ["In addition", "However", "In contrast"],
        answer: "In addition",
        vn: "Nghe podcast rất vui. Thêm vào đó, nó giúp tiếng Anh của bạn tốt hơn.",
        explain: "Thêm một lợi ích cùng chiều → 'In addition,'."
    }
];

const TU_NOI_BRIDGE_SAMPLES = [
    {
        id: "and",
        label: "and",
        left: "I like watching movies",
        right: "playing badminton on weekends",
        result: "I like watching movies and playing badminton on weekends.",
        rule: "Nối hai cụm giống nhau → không cần dấu phẩy."
    },
    {
        id: "but",
        label: ", but",
        left: "My job is busy",
        right: "I really like my team",
        result: "My job is busy, but I really like my team.",
        rule: "Nối hai mệnh đề trái ý → đặt dấu phẩy trước 'but'."
    },
    {
        id: "so",
        label: ", so",
        left: "I live near my school",
        right: "I usually walk there",
        result: "I live near my school, so I usually walk there.",
        rule: "Vế sau là kết quả → đặt dấu phẩy trước 'so'."
    },
    {
        id: "because",
        label: "because",
        left: "I study English every day",
        right: "I want a good job",
        result: "I study English every day because I want a good job.",
        rule: "Mệnh đề 'because' đứng sau → không cần dấu phẩy."
    },
    {
        id: "although",
        label: "Although ... ,",
        left: "it was raining",
        right: "we still went out for coffee",
        result: "Although it was raining, we still went out for coffee.",
        rule: "Mệnh đề phụ đứng đầu câu → thêm dấu phẩy ở giữa."
    }
];

// --- COMPONENTS THEO PHONG CÁCH CLASS MANAGER (#f6f5f1, #fdfcfa, #e6e3da, #0f172a, #2563eb) ---
const TuNoiSectionHeading = ({ step, title, subtitle }) => (
    <div className="mb-4 flex items-start gap-3">
        <span className="shrink-0 mt-0.5 inline-flex items-center justify-center h-7 px-2.5 rounded-[6px] bg-[#0f172a] text-white text-xs font-bold">
            {step}
        </span>
        <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] tracking-tight leading-snug">{title}</h2>
            {subtitle && <p className="text-[#475569] mt-0.5 text-sm">{subtitle}</p>}
        </div>
    </div>
);

const TuNoiExampleRow = ({ en, vn, tag, forceShow = false }) => {
    const [open, setOpen] = useState(false);
    const visible = forceShow || open;

    return (
        <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="w-full text-left rounded-[8px] border border-[#e6e3da] bg-[#fdfcfa] px-4 py-3 hover:border-[#2563eb] hover:bg-[#eff6ff]/40 transition-colors"
            title="Bấm để hiện/ẩn nghĩa tiếng Việt"
        >
            <div className="flex items-start justify-between gap-3">
                <p className="text-[14.5px] text-[#0f172a] leading-relaxed font-normal">
                    {renderTuNoiText(en)}
                </p>
                {tag && (
                    <span className="shrink-0 text-[11px] font-medium text-[#64748b] bg-[#f0eee8] border border-[#e6e3da] rounded-full px-2.5 py-0.5 mt-0.5">
                        {tag}
                    </span>
                )}
            </div>
            {visible && (
                <p className="mt-2 pt-2 border-t border-[#e6e3da] text-sm text-[#475569] leading-relaxed">
                    {vn}
                </p>
            )}
        </button>
    );
};

// --- TỔNG QUAN (STAT BOX STYLE) ---
const TuNoiOverview = ({ onJump }) => (
    <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {TU_NOI_QUICK_MAP.map((card) => (
            <button
                key={card.id}
                type="button"
                onClick={() => onJump(card.id)}
                className="text-left rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:border-[#2563eb] hover:bg-[#eff6ff]/40 transition-colors"
            >
                <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">Nhóm {card.step}</span>
                    <span className="text-xs font-bold text-[#2563eb]">→</span>
                </div>
                <h3 className="text-[15px] font-bold text-[#0f172a]">{card.title}</h3>
                <p className="text-xs sm:text-[13px] text-[#475569] mt-1 leading-relaxed">{card.desc}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                    {card.chips.map((chip) => (
                        <span key={chip} className="px-2 py-0.5 rounded-[5px] bg-[#f0eee8] text-[#0f172a] text-[11.5px] font-medium">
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
                step="01"
                title="Liên từ kết hợp"
                subtitle="4 từ cơ bản để nối từ, cụm từ hoặc hai câu ngắn ngang hàng."
            />

            <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden">
                <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#e6e3da] bg-[#f0eee8]/70">
                    {TU_NOI_COORDINATING.map((item) => {
                        const active = item.id === activeId;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveId(item.id)}
                                className={`px-4 py-3 text-left border-b-2 transition-colors ${
                                    active
                                        ? "border-[#2563eb] bg-[#fdfcfa] text-[#0f172a]"
                                        : "border-transparent text-[#64748b] hover:bg-[#f0eee8] hover:text-[#0f172a]"
                                }`}
                            >
                                <div className="text-[15px] font-bold">{item.word}</div>
                                <div className="text-xs text-[#64748b]">{item.meaning}</div>
                            </button>
                        );
                    })}
                </div>

                <div className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-4 border-b border-[#e6e3da]">
                        <div>
                            <div className="flex items-baseline gap-2.5 flex-wrap">
                                <span className="text-2xl font-extrabold text-[#0f172a]">{current.word}</span>
                                <span className="text-xs text-[#64748b]">{current.ipa}</span>
                                <span className="text-xs font-semibold text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] px-2.5 py-0.5 rounded-full">
                                    {current.meaning}
                                </span>
                            </div>
                            <p className="text-sm text-[#475569] mt-1">{current.role}</p>
                        </div>
                        <div className="rounded-[7px] bg-[#f0eee8] border border-[#e6e3da] px-3 py-1.5 font-mono text-xs font-semibold text-[#0f172a] shrink-0">
                            {current.pattern}
                        </div>
                    </div>

                    <div className="space-y-2">
                        {current.examples.map((ex, idx) => (
                            <TuNoiExampleRow key={idx} en={ex.en} vn={ex.vn} tag={ex.tag} forceShow={showAllVn} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 mt-3">
                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748b] mb-1">Nối 2 câu đầy đủ</div>
                    <p className="text-xs text-[#475569] mb-2">Đặt dấu phẩy trước <strong className="text-[#0f172a]">and / but / or / so</strong>.</p>
                    <p className="text-sm text-[#0f172a] bg-[#f0eee8]/70 rounded-[7px] px-3 py-2 border border-[#e6e3da]">
                        {renderTuNoiText("I was tired**, but** I finished my homework.")}
                    </p>
                </div>
                <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#64748b] mb-1">Liệt kê 3 thứ trở lên</div>
                    <p className="text-xs text-[#475569] mb-2">Dùng dấu phẩy giữa các mục, trước <strong className="text-[#0f172a]">and / or</strong>.</p>
                    <p className="text-sm text-[#0f172a] bg-[#f0eee8]/70 rounded-[7px] px-3 py-2 border border-[#e6e3da]">
                        {renderTuNoiText("I bought apples, bread, **and** milk.")}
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
                step="02"
                title="Liên từ phụ thuộc"
                subtitle="Giải thích lý do, thời gian, điều kiện, mục đích và ý tương phản."
            />

            <div className="rounded-[8px] border border-[#e6e3da] bg-[#fdfcfa] px-4 py-3 mb-3 flex flex-wrap items-center gap-2 text-sm text-[#475569]">
                <span className="font-bold text-[#0f172a]">Vị trí dấu phẩy:</span>
                <span className="bg-[#f0eee8] border border-[#e6e3da] rounded-[6px] px-2 py-0.5 font-mono text-xs text-[#0f172a]">
                    Mệnh đề phụ, mệnh đề chính.
                </span>
                <span className="text-[#64748b]">↔</span>
                <span className="bg-[#f0eee8] border border-[#e6e3da] rounded-[6px] px-2 py-0.5 font-mono text-xs text-[#0f172a]">
                    Mệnh đề chính + mệnh đề phụ.
                </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
                {TU_NOI_SUBORDINATING.map((cat) => {
                    const active = cat.id === activeId;
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => setActiveId(cat.id)}
                            className={`px-3.5 py-2 rounded-[7px] border text-[13px] font-semibold transition-colors ${
                                active
                                    ? "bg-[#0f172a] text-white border-[#0f172a]"
                                    : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8] hover:text-[#0f172a]"
                            }`}
                        >
                            {cat.title}
                        </button>
                    );
                })}
            </div>

            <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#e6e3da]">
                    <div>
                        <h3 className="text-lg font-bold text-[#0f172a]">{current.title}</h3>
                        <p className="text-xs text-[#64748b] mt-0.5">{current.hint}</p>
                    </div>
                    {current.tip && (
                        <div className="rounded-[7px] bg-[#fef3c7] border border-[#fcd34d] px-3 py-2 text-xs text-[#78350f] max-w-md leading-relaxed">
                            {current.tip}
                        </div>
                    )}
                </div>

                <div className={`grid gap-3 ${current.items.length > 1 ? "lg:grid-cols-2" : "grid-cols-1"}`}>
                    {current.items.map((item) => (
                        <div key={item.word} className="rounded-[8px] border border-[#e6e3da] bg-[#f6f5f1]/70 p-4">
                            <div className="flex flex-wrap items-baseline gap-2 mb-1">
                                <span className="text-base font-bold text-[#0f172a]">{item.word}</span>
                                <span className="text-xs text-[#64748b]">{item.ipa}</span>
                                <span className="text-[11px] font-semibold text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] px-2 py-0.5 rounded-full">
                                    {item.meaning}
                                </span>
                            </div>
                            {item.note && <p className="text-xs text-[#64748b] mb-2.5">{item.note}</p>}
                            <div className="space-y-2 mt-2">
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
            step="03"
            title="Liên từ tương quan"
            subtitle="Dùng đúng cặp và giữ hai vế A, B cùng loại từ."
        />

        <div className="space-y-3">
            {TU_NOI_CORRELATIVE.map((item) => (
                <div key={item.pair} className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-[#e6e3da]">
                        <div>
                            <div className="flex flex-wrap items-baseline gap-2">
                                <h3 className="text-lg font-bold text-[#0f172a]">{item.pair}</h3>
                                <span className="text-xs text-[#64748b]">{item.ipa}</span>
                                <span className="text-[11px] font-semibold text-[#2563eb] bg-[#eff6ff] border border-[#dbeafe] px-2 py-0.5 rounded-full">
                                    {item.meaning}
                                </span>
                            </div>
                            <p className="text-xs sm:text-[13px] text-[#475569] mt-1">{item.note}</p>
                        </div>
                        <span className="self-start sm:self-auto px-2.5 py-1 rounded-[6px] bg-[#f0eee8] border border-[#e6e3da] text-[#0f172a] font-mono text-xs font-semibold shrink-0">
                            A = B
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-2.5">
                        {item.examples.map((ex, idx) => (
                            <TuNoiExampleRow key={idx} en={ex.en} vn={ex.vn} tag={ex.label} forceShow={showAllVn} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </section>
);

// --- PHẦN 4: TỪ CHUYỂN Ý ---
const TuNoiLinkersSection = ({ showAllVn }) => {
    const [activeId, setActiveId] = useState("adding");
    const current = TU_NOI_LINKERS.find((x) => x.id === activeId) || TU_NOI_LINKERS[0];

    return (
        <section id="tu-noi-linkers" className="scroll-mt-20 md:scroll-mt-8">
            <TuNoiSectionHeading
                step="04"
                title="Từ chuyển ý (Speaking & Writing)"
                subtitle="Đặt đầu câu mới kèm dấu phẩy — không ghép trực tiếp sau dấu phẩy."
            />

            <div className="grid sm:grid-cols-2 gap-3 mb-3 text-sm">
                <div className="rounded-[8px] border border-[#86efac] bg-[#dcfce7]/70 px-4 py-2.5 text-[#14532d]">
                    <strong>Đúng:</strong> The city is busy<strong>. However,</strong> I love living here.
                </div>
                <div className="rounded-[8px] border border-[#fca5a5] bg-[#fee2e2]/70 px-4 py-2.5 text-[#7f1d1d]">
                    <strong>Sai:</strong> The city is busy<strong>, however,</strong> I love living here.
                </div>
            </div>

            <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden">
                <div className="flex border-b border-[#e6e3da] overflow-x-auto hide-scrollbar bg-[#f0eee8]/70">
                    {TU_NOI_LINKERS.map((cat) => {
                        const active = cat.id === activeId;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveId(cat.id)}
                                className={`shrink-0 px-4 py-3 text-[13px] font-semibold border-b-2 transition-colors ${
                                    active
                                        ? "border-[#2563eb] bg-[#fdfcfa] text-[#0f172a]"
                                        : "border-transparent text-[#64748b] hover:bg-[#f0eee8] hover:text-[#0f172a]"
                                }`}
                            >
                                {cat.title}
                            </button>
                        );
                    })}
                </div>

                <div className="p-5">
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-4 mb-4 border-b border-[#e6e3da]">
                        <div>
                            <h3 className="text-lg font-bold text-[#0f172a]">{current.title}</h3>
                            <p className="text-xs text-[#64748b] mt-0.5">{current.en}</p>
                            <p className="text-sm text-[#475569] mt-1.5">{current.use}</p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-2.5 lg:min-w-[400px]">
                            <div className="rounded-[8px] bg-[#eff6ff] border border-[#dbeafe] p-3">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2563eb] mb-1.5">
                                    Khi nói (Speaking)
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {current.speaking.map((w) => (
                                        <span key={w} className="px-2 py-0.5 rounded-[5px] bg-white border border-[#dbeafe] text-[#0f172a] text-xs font-medium">
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="rounded-[8px] bg-[#f0eee8]/80 border border-[#e6e3da] p-3">
                                <div className="text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1.5">
                                    Khi viết (Writing)
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {current.writing.map((w) => (
                                        <span key={w} className="px-2 py-0.5 rounded-[5px] bg-white border border-[#e6e3da] text-[#0f172a] text-xs font-medium">
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        {current.examples.map((ex, idx) => (
                            <TuNoiExampleRow key={idx} en={ex.en} vn={ex.vn} forceShow={showAllVn} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// --- XEM NHANH CÁCH GHÉP 2 Ý ---
const TuNoiBridgeBar = () => {
    const [active, setActive] = useState(TU_NOI_BRIDGE_SAMPLES[0]);

    return (
        <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                    <h3 className="text-[15px] font-bold text-[#0f172a]">Xem nhanh cách ghép 2 ý</h3>
                    <p className="text-xs text-[#64748b]">Bấm từng từ nối để xem cách đặt dấu phẩy.</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {TU_NOI_BRIDGE_SAMPLES.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setActive(item)}
                            className={`px-3 py-1.5 rounded-[7px] border text-xs font-semibold transition-colors ${
                                active.id === item.id
                                    ? "bg-[#2563eb] text-white border-[#2563eb]"
                                    : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid md:grid-cols-[1fr_auto_1fr] gap-2.5 items-center">
                <div className="rounded-[7px] bg-[#f6f5f1] border border-[#e6e3da] px-3.5 py-2.5 text-sm text-[#0f172a]">{active.left}</div>
                <div className="justify-self-center px-3 py-1 rounded-[6px] bg-[#eff6ff] border border-[#dbeafe] text-[#2563eb] text-xs font-bold">
                    {active.label}
                </div>
                <div className="rounded-[7px] bg-[#f6f5f1] border border-[#e6e3da] px-3.5 py-2.5 text-sm text-[#0f172a]">{active.right}</div>
            </div>

            <div className="mt-3 rounded-[8px] bg-[#0f172a] text-white px-4 py-3">
                <p className="text-[14.5px] font-medium leading-relaxed">{active.result}</p>
                <p className="text-xs text-slate-300 mt-1">{active.rule}</p>
            </div>
        </div>
    );
};

// --- PHẦN 5: LUYỆN TẬP (20 CÂU DỄ HIỂU) ---
const TuNoiPracticeSection = () => {
    const [tab, setTab] = useState("all");
    const [answers, setAnswers] = useState({});

    const visibleQuestions = tab === "all"
        ? TU_NOI_PRACTICE_QUESTIONS
        : TU_NOI_PRACTICE_QUESTIONS.filter((q) => q.group === tab);

    const correctCount = TU_NOI_PRACTICE_QUESTIONS.filter((q) => answers[q.id] === q.answer).length;
    const answeredCount = Object.keys(answers).length;

    return (
        <section id="tu-noi-practice" className="scroll-mt-20 md:scroll-mt-8 space-y-4">
            <TuNoiSectionHeading
                step="05"
                title="Luyện tập nhanh (20 câu)"
                subtitle="Câu ngắn, từ vựng dễ, sát tình huống nói hằng ngày."
            />

            <TuNoiBridgeBar />

            <div className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] shadow-[0_1px_2px_rgba(15,23,42,0.05)] overflow-hidden">
                <div className="p-4 border-b border-[#e6e3da] bg-[#f0eee8]/60 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                        {TU_NOI_PRACTICE_TABS.map((t) => (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setTab(t.id)}
                                className={`px-3 py-1.5 rounded-[7px] border text-xs font-semibold transition-colors ${
                                    tab === t.id
                                        ? "bg-[#0f172a] text-white border-[#0f172a]"
                                        : "bg-[#fdfcfa] text-[#475569] border-[#d4d0c5] hover:bg-[#f0eee8]"
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <span className="px-3 py-1.5 rounded-[7px] bg-[#dcfce7] border border-[#86efac] text-[#15803d] text-xs font-bold">
                            Đúng {correctCount}/{TU_NOI_PRACTICE_QUESTIONS.length}
                            {answeredCount > 0 ? ` · Đã làm ${answeredCount}` : ""}
                        </span>
                        <button
                            type="button"
                            onClick={() => setAnswers({})}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] border border-[#d4d0c5] bg-[#fdfcfa] text-[#0f172a] hover:bg-[#f0eee8] text-xs font-medium transition-colors"
                        >
                            <IconRefresh size={13} />
                            Làm lại
                        </button>
                    </div>
                </div>

                <div className="p-4 grid grid-cols-1 lg:grid-cols-2 gap-3 bg-[#f6f5f1]/60">
                    {visibleQuestions.map((q, idx) => {
                        const picked = answers[q.id];
                        const isRight = picked === q.answer;
                        return (
                            <article key={q.id} className="rounded-[8px] border border-[#e6e3da] bg-[#fdfcfa] p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="inline-flex items-center justify-center h-5 px-1.5 rounded-[5px] bg-[#f0eee8] text-[#475569] text-[11px] font-bold">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <span className="text-[11px] font-medium text-[#64748b] bg-[#f0eee8] border border-[#e6e3da] rounded-full px-2.5 py-0.5">
                                        {q.context}
                                    </span>
                                </div>

                                <p className="text-[14.5px] text-[#0f172a] leading-relaxed mb-3">{q.sentence}</p>

                                <div className="flex flex-wrap gap-1.5">
                                    {q.options.map((opt) => {
                                        const isPicked = picked === opt;
                                        const isAnswer = opt === q.answer;
                                        let cls = "bg-[#fdfcfa] text-[#0f172a] border-[#d4d0c5] hover:bg-[#f0eee8]";
                                        if (picked && isAnswer) cls = "bg-[#15803d] text-white border-[#15803d]";
                                        if (isPicked && !isAnswer) cls = "bg-[#b91c1c] text-white border-[#b91c1c]";

                                        return (
                                            <button
                                                key={opt}
                                                type="button"
                                                onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                                                className={`px-3 py-1.5 rounded-[7px] border text-[13px] font-medium transition-colors ${cls}`}
                                            >
                                                {opt}
                                            </button>
                                        );
                                    })}
                                </div>

                                {picked && (
                                    <div className={`mt-3 rounded-[7px] px-3 py-2 text-xs leading-relaxed border ${
                                        isRight
                                            ? "bg-[#dcfce7]/70 text-[#14532d] border-[#86efac]"
                                            : "bg-[#fee2e2]/70 text-[#7f1d1d] border-[#fca5a5]"
                                    }`}>
                                        <p className="font-semibold">{q.explain}</p>
                                        <p className="mt-1 opacity-90">{q.vn}</p>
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
        <div className="rounded-[12px] bg-[#f6f5f1] border border-[#e6e3da] p-4 sm:p-6 lg:p-7 space-y-8 sm:space-y-10 animate-pop w-full text-[#0f172a]">
            {/* HEADER */}
            <header className="rounded-[10px] border border-[#e6e3da] bg-[#fdfcfa] p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="max-w-2xl">
                        <div className="flex items-center gap-2 mb-2.5">
                            <span className="px-2 py-0.5 rounded-[6px] bg-[#0f172a] text-white text-[11px] font-bold uppercase tracking-wide">
                                Từ đơn
                            </span>
                            <span className="text-xs text-[#64748b] font-medium">
                                Giao tiếp cơ bản &amp; IELTS Speaking
                            </span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
                            Từ Nối (Conjunctions &amp; Linkers)
                        </h1>
                        <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                            Học cách nối các ý ngắn thành câu tự nhiên, dễ hiểu. Bấm vào từng câu ví dụ để xem nghĩa tiếng Việt.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => setShowAllVn((v) => !v)}
                            className={`px-3.5 py-2 rounded-[7px] border text-[13px] font-medium transition-colors ${
                                showAllVn
                                    ? "bg-[#0f172a] text-white border-[#0f172a]"
                                    : "bg-[#fdfcfa] text-[#0f172a] border-[#d4d0c5] hover:bg-[#f0eee8]"
                            }`}
                        >
                            {showAllVn ? "Ẩn nghĩa tiếng Việt" : "Hiện tất cả nghĩa TV"}
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollToId("tu-noi-practice")}
                            className="px-4 py-2 rounded-[7px] bg-[#2563eb] text-white border border-[#2563eb] hover:bg-[#1d4ed8] text-[13px] font-medium transition-colors"
                        >
                            Làm bài tập (20 câu) →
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
