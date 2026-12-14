// 1. 商周青銅酒器資料庫（img 指向專案內 images/ 資料夾）
const artifacts = [
    {
        name: "子父辛爵",
        era: "商代晚期",
        category: "drink",
        categoryName: "飲酒與溫酒之器",
        img: "images/jue1.jpg",
        summary: "商代晚期標準青銅爵形制，具備三棱尖足、長流、尖尾與雙柱結構。",
        form: "圓筒狀深腹，底部承以三條向外微撇的尖錐狀三棱足；口沿前方伸出長槽狀「流」，後方為尖銳的「尾」，一側設有半環形「鋬」，流與腹交界處聳立兩根帶有菌狀頂帽的立柱。",
        culture: "三足便於架設炭火溫酒；雙柱可綁縛茅草過濾未過濾穀物酒中的酒糟（縮酌用茅），周代更賦予雙柱「觸眉警示」的禮教意義，提醒飲酒有度。"
    },
    {
        name: "父丙爵",
        era: "商代晚期",
        category: "drink",
        categoryName: "飲酒與溫酒之器",
        img: "images/jue2.jpg",
        summary: "罕見的「帶蓋爵」，器蓋作昂首展翅的立體獸首形雕塑。",
        form: "保留三棱尖足與側鋬結構，器口上方加鑄立體獸首形器蓋，雙角向後微翹，蓋背中央設小鈕以便揭蓋，蓋面布滿對稱雲雷紋與獸面紋。",
        culture: "加蓋設計在溫酒時能減少酒氣揮發並防止灰塵落入。「爵」與「雀」諧音，象徵高飛尊貴，成語「加官進爵」即源自此器。"
    },
    {
        name: "觚形器（乳丁蓋）",
        era: "商代晚期",
        category: "drink",
        categoryName: "飲酒與溫酒之器",
        img: "images/gu.jpg",
        summary: "修長挺拔的喇叭形敞口飲酒器，與青銅爵構成「一爵一觚」標準禮器組合。",
        form: "呈敞口、細長束腰、微鼓腹與高圈足結構，器身中段與足部飾有四道凸起的扉稜，比例優雅洗鍊。",
        culture: "在商代酒禮制度中，「爵」與「觚」必須成對組合使用，是貴族身分地位的標準配置。"
    },
    {
        name: "亞行文方彝",
        era: "商代晚期",
        category: "store",
        categoryName: "盛酒與貯酒之器",
        img: "images/fangyi.jpg",
        summary: "造型宛如微縮商代宗廟宮殿的方形盛酒重器，滿飾三層花獸面紋。",
        form: "器身作長方體，直口、平底、高圈足；器蓋作「四阿式」（廡殿頂）屋頂狀，四隅與四壁正中皆鑄有厚實的鋸齒狀扉稜，器表滿飾饕餮紋與雲雷紋。",
        culture: "「亞」字在甲骨文與金文中為王室貴族或高級武官的族徽標誌，表明此器乃商代顯赫宗族用於宗廟大祭盛酒之重器。"
    },
    {
        name: "商壺",
        era: "商代晚期",
        category: "store",
        categoryName: "盛酒與貯酒之器",
        img: "images/hu.jpg",
        summary: "線條柔和圓潤的小型盛酒器，頸部兩側設有對稱貫耳。",
        form: "體型小巧精緻，呈敞口、束頸、垂腹、圈足的柔和曲線，頸部兩側設有對稱貫耳，便於穿繩提攜或固定器蓋。",
        culture: "主要用於盛裝酒漿或清水，展現出商代青銅器在方正威嚴之外的溫潤審美。"
    },
    {
        name: "祖辛尊、祖乙尊",
        era: "商末周初",
        category: "store",
        categoryName: "盛酒與貯酒之器",
        img: "images/zun.jpg",
        summary: "大型圓筒形大口盛酒禮器，以先祖天干廟號命名。",
        form: "器身呈圓筒形或微鼓腹大口造型，口沿外撇，圈足厚實，腹部飾以莊嚴的獸面紋與扉稜。",
        culture: "商周貴族遵循以先祖天干廟號（如祖辛、祖乙）為祭器命名的禮俗，藉以銘記先祖功德並凝聚宗族血緣認同。"
    },
    {
        name: "鳥獸尊（豬形尊、百福鳥）",
        era: "商或周初",
        category: "store",
        categoryName: "盛酒與貯酒之器",
        img: "images/beast.jpg",
        summary: "取法自然動物的仿生盛酒器，蘊含財富豐收與溝通陰陽的宗教寓意。",
        form: "〈豬形尊〉體態豐腴健碩、四足短小、背部開橢圓注酒口；〈百福鳥〉作貓頭鷹（鴞）立鳥造型，雙目圓睜，羽毛作鱗片狀紋飾。",
        culture: "豬在農耕文明中象徵財富與豐收；貓頭鷹為夜行猛禽，被商人視為溝通陰陽、守護先祖靈魂的神聖戰神之鳥。"
    },
    {
        name: "陳伯元匜",
        era: "西周晚期",
        category: "pour",
        categoryName: "注酒與盥洗禮器",
        img: "images/yi.jpg",
        summary: "西周晚期陳國國君為女兒出嫁鑄造的陪嫁禮器，飾以流暢竊曲紋。",
        form: "器身呈橢圓瓢形，前端伸出寬長流口，後端設龍首形鋬，底部承四足，口沿飾有西周晚期典型的竊曲紋與重環紋。",
        culture: "用於婚禮與祭祀前的「沃盥之禮」，侍者捧匜傾倒清水或香酒為貴族潔手，下方以青銅盤承接，是西周諸侯聯姻媵器制度的實物見證。"
    },
    {
        name: "乳丁紋簋",
        era: "商周時期",
        category: "pour",
        categoryName: "注酒與盥洗禮器",
        img: "images/gui.jpg",
        summary: "外壁布滿立體尖錐狀乳釘的深腹禮器，兼具視覺張力與防滑功能。",
        form: "圓形深腹、高圈足，器腹外壁整齊排列立體尖錐狀乳釘，每枚乳釘皆置於菱形格紋之中。",
        culture: "主要用於盛裝黍稷穀物祭品，部分深腹圓簋亦兼具盛酒或溫酒功能，突出的乳釘在手持搬運時具備防滑實用效果。"
    }
];

// 渲染文物卡片
const artifactGrid = document.getElementById("artifactGrid");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderArtifacts(filter = "all") {
    artifactGrid.innerHTML = "";
    const filtered = filter === "all" ? artifacts : artifacts.filter(item => item.category === filter);

    filtered.forEach((item) => {
        const card = document.createElement("div");
        card.className = "artifact-card";
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="artifact-img" loading="lazy" onerror="this.style.display='none'">
            <div class="artifact-banner">
                <span class="artifact-era">${item.era}</span>
                <h3>${item.name}</h3>
            </div>
            <div class="artifact-body">
                <p class="artifact-use">類別：${item.categoryName}</p>
                <p>${item.summary}</p>
            </div>
            <div class="artifact-footer">
                <button class="detail-btn" onclick="openModal('${item.name}')">深入賞析</button>
            </div>
        `;
        artifactGrid.appendChild(card);
    });
}

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderArtifacts(btn.dataset.filter);
    });
});

// 彈出視窗邏輯
const modal = document.getElementById("artifactModal");
const closeModal = document.getElementById("closeModal");

window.openModal = function(name) {
    const item = artifacts.find(a => a.name === name);
    if (!item) return;
    document.getElementById("modalEra").textContent = item.era;
    document.getElementById("modalTitle").textContent = item.name;
    document.getElementById("modalType").textContent = item.categoryName;
    const modalImg = document.getElementById("modalImg");
    modalImg.style.display = "block";
    modalImg.src = item.img;
    modalImg.alt = item.name;
    document.getElementById("modalForm").textContent = item.form;
    document.getElementById("modalCulture").textContent = item.culture;
    modal.classList.remove("hidden");
};

closeModal.addEventListener("click", () => modal.classList.add("hidden"));
window.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
});

// 2. 觀影感互動小故事劇場
const cinemaScenes = [
    {
        code: "REEL 01 / 03",
        era: "商代晚期・安陽殷墟",
        timecode: "00:01:14:02",
        img: "images/jue1.jpg",
        glow: "radial-gradient(circle at 24% 32%, rgba(184, 147, 82, 0.24), transparent 58%)",
        note: "【鏡頭推近】青銅爵三足立於炭火餘燼之上，酒氣與茅草香交織。",
        title: "第一幕：祀典與酒香",
        subtitle: "「國之大事，在祀與戎。」——酒不只是飲品，更是通神的祭媒。",
        narration: "殷墟宗廟的清晨，青銅爵與青銅觚成套陳設。商代祭祀重酒尊神，工匠以塊范法鑄出繁複獸面紋，三足承火溫酒，雙柱之間繫著茅草，準備為先祖獻上第一盞祭酒。",
        prompt: "觀影互動：你站在祭祀隊伍旁，會先觀察哪一個細節？",
        choices: [
            {
                label: "查看爵柱與茅草",
                outcome: "【特寫鏡頭】古代穀物釀造的酒常帶有酒糟，祭祀時於爵柱間綁縛茅草（縮酌用茅），傾酒時可過濾酒渣；周代更賦予雙柱「觸眉警示」的禮教意味。"
            },
            {
                label: "查看一爵一觚配置",
                outcome: "【廣角鏡頭】商代貴族祭祀與宴飲常以「爵」與「觚」成對搭配，展現嚴謹的禮器組合秩序與身分地位。"
            }
        ]
    },
    {
        code: "REEL 02 / 03",
        era: "商末周初・禮制轉折",
        timecode: "00:04:28:19",
        img: "images/zun.jpg",
        glow: "radial-gradient(circle at 75% 28%, rgba(168, 74, 56, 0.24), transparent 58%)",
        note: "【鏡頭拉遠】從朝歌長夜的喧囂，轉入西周初年肅穆的宗廟訓誡。",
        title: "第二幕：從狂飲到《酒誥》",
        subtitle: "當酒池肉林成為亡國警鐘，節制飲酒成為新王朝的治國之道。",
        narration: "《史記》記商紂王「以酒為池，懸肉為林，為長夜之飲」，終致王朝傾頹。西周建立後，周公頒布《尚書·酒誥》，明定唯祭祀可用酒，群飲酗酒者重罰，酒器禮制也隨之走向節制與秩序。",
        prompt: "觀影互動：若你是西周初年的禮官，如何向貴族宣導《酒誥》精神？",
        choices: [
            {
                label: "強調「祀茲酒」祭祀本義",
                outcome: "【史料旁白】《酒誥》主張飲酒應限於祭祀敬祖（祀茲酒），而非無度宴樂，將酒從感官享樂拉回宗法禮儀。"
            },
            {
                label: "觀察酒器組合的演變",
                outcome: "【畫面轉場】隨著西周禮制調整，商代盛行的爵、觚逐漸退場，壺、盤、匜等盛酒與沃盥禮器更受重視。"
            }
        ]
    },
    {
        code: "REEL 03 / 03",
        era: "西周晚期・諸侯聯姻",
        timecode: "00:08:05:11",
        img: "images/yi.jpg",
        glow: "radial-gradient(circle at 30% 70%, rgba(74, 107, 93, 0.28), transparent 58%)",
        note: "【慢動作跟拍】侍者捧起陳伯元匜，清冽水流注入下方的青銅盤。",
        title: "第三幕：陳伯元匜與沃盥之禮",
        subtitle: "一件陪嫁禮器，映照出西周宗法婚姻與潔淨敬神的禮儀。",
        narration: "西周晚期，陳國國君為女兒出嫁鑄造〈陳伯元匜〉作為媵器。婚禮或祭祀前，侍者持匜傾水為貴族潔手，下有青銅盤承接，口沿流暢的竊曲紋在光影下顯得溫潤而莊重。",
        prompt: "觀影互動：你如何理解這件「陪嫁青銅匜」的時代意義？",
        choices: [
            {
                label: "認識「沃盥之禮」",
                outcome: "【禮儀解析】行禮前先「沃盥」潔手，象徵心神澄明與對祭祀、婚姻儀式的敬重，是西周日常與禮儀生活中的重要環節。"
            },
            {
                label: "認識「媵器」與聯姻",
                outcome: "【歷史脈絡】諸侯聯姻時隨嫁的青銅禮器稱為媵器，既見證宗族往來，也將禮制規範帶入新的家族之中。"
            }
        ]
    }
];

let currentSceneIdx = 0;
let typingTimer = null;

const cinemaScreenEl = document.getElementById("cinemaScreen");
const reelCodeEl = document.getElementById("reelCode");
const reelEraEl = document.getElementById("reelEra");
const sceneTimecodeEl = document.getElementById("sceneTimecode");
const sceneBgImgEl = document.getElementById("sceneBgImg");
const ambientGlowEl = document.getElementById("ambientGlow");
const directorNoteEl = document.getElementById("directorNote");
const sceneTitleEl = document.getElementById("sceneTitle");
const sceneSubtitleEl = document.getElementById("sceneSubtitle");
const narrationTextEl = document.getElementById("narrationText");
const choicePromptEl = document.getElementById("choicePrompt");
const choiceButtonsEl = document.getElementById("choiceButtons");
const choiceOutcomeEl = document.getElementById("choiceOutcome");
const progressFillEl = document.getElementById("progressFill");
const sceneIndicatorEl = document.getElementById("sceneIndicator");
const prevSceneBtn = document.getElementById("prevSceneBtn");
const nextSceneBtn = document.getElementById("nextSceneBtn");
const chapterPills = document.querySelectorAll(".chapter-pill");

function typeNarration(text) {
    clearInterval(typingTimer);
    narrationTextEl.textContent = "";
    let i = 0;
    typingTimer = setInterval(() => {
        narrationTextEl.textContent += text.charAt(i);
        i++;
        if (i >= text.length) {
            clearInterval(typingTimer);
        }
    }, 22);
}

function renderScene(index) {
    currentSceneIdx = index;
    const s = cinemaScenes[index];

    reelCodeEl.textContent = s.code;
    reelEraEl.textContent = s.era;
    sceneTimecodeEl.textContent = s.timecode;
    directorNoteEl.textContent = s.note;
    sceneTitleEl.textContent = s.title;
    sceneSubtitleEl.textContent = s.subtitle;
    choicePromptEl.textContent = s.prompt;

    ambientGlowEl.style.background = s.glow;
    sceneBgImgEl.style.opacity = "0";
    setTimeout(() => {
        sceneBgImgEl.src = s.img;
        sceneBgImgEl.alt = s.title;
        sceneBgImgEl.style.opacity = "0.24";
    }, 180);

    cinemaScreenEl.classList.remove("ken-burns");
    void cinemaScreenEl.offsetWidth;
    cinemaScreenEl.classList.add("ken-burns");

    typeNarration(s.narration);

    choiceButtonsEl.innerHTML = "";
    choiceOutcomeEl.classList.add("hidden");
    choiceOutcomeEl.textContent = "";

    s.choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = choice.label;
        btn.addEventListener("click", () => {
            choiceButtonsEl.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            choiceOutcomeEl.textContent = choice.outcome;
            choiceOutcomeEl.classList.remove("hidden");
        });
        choiceButtonsEl.appendChild(btn);
    });

    progressFillEl.style.width = `${((index + 1) / cinemaScenes.length) * 100}%`;
    sceneIndicatorEl.textContent = `${index + 1} / ${cinemaScenes.length}`;
    prevSceneBtn.disabled = index === 0;
    nextSceneBtn.disabled = index === cinemaScenes.length - 1;

    chapterPills.forEach((pill, idx) => {
        pill.classList.toggle("active", idx === index);
    });
}

prevSceneBtn.addEventListener("click", () => {
    if (currentSceneIdx > 0) renderScene(currentSceneIdx - 1);
});

nextSceneBtn.addEventListener("click", () => {
    if (currentSceneIdx < cinemaScenes.length - 1) renderScene(currentSceneIdx + 1);
});

chapterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
        const idx = parseInt(pill.dataset.scene, 10);
        renderScene(idx);
    });
});

document.getElementById("replaySceneBtn").addEventListener("click", () => {
    typeNarration(cinemaScenes[currentSceneIdx].narration);
});

const toggleLetterboxBtn = document.getElementById("toggleLetterboxBtn");
let letterboxOn = true;
toggleLetterboxBtn.addEventListener("click", () => {
    letterboxOn = !letterboxOn;
    cinemaScreenEl.classList.toggle("no-letterbox", !letterboxOn);
    toggleLetterboxBtn.textContent = letterboxOn ? "寬銀幕：開" : "寬銀幕：關";
});

document.addEventListener("keydown", (e) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowRight" && currentSceneIdx < cinemaScenes.length - 1) {
        renderScene(currentSceneIdx + 1);
    } else if (e.key === "ArrowLeft" && currentSceneIdx > 0) {
        renderScene(currentSceneIdx - 1);
    }
});

// 3. 互動測驗一：商周酒禮與器物功能辨識
const quizData = [
    {
        q: "青銅爵口沿上方聳立的兩根「柱」，除了在周代具有「觸眉警示」意義外，在商代最主要的實用功能為何？",
        options: ["綁縛茅草以過濾酒糟", "用來掛在牆上收納", "測量酒液溫度高低", "防止飲酒時酒液灑出"],
        answer: 0,
        explain: "正確！古代釀酒多為未過濾的穀物濁酒，飲用時於雙柱間綁縛茅草（縮酌用茅），傾倒時可濾除酒糟。"
    },
    {
        q: "1976年安陽殷墟「婦好墓」出土的青銅器中，哪一種禮器數量最多，佔比超過七成？",
        options: ["青銅兵器", "青銅樂器", "青銅酒器", "青銅農具"],
        answer: 2,
        explain: "正確！婦好墓出土468件青銅器中，酒器逾300件（含40件爵、53件觚），印證商代「重酒尊神」的禮制。"
    },
    {
        q: "西周建立後，周公頒布了中國歷史上第一部系統性的禁酒法令，這部文獻名稱為何？",
        options: ["《禮記·表記》", "《尚書·酒誥》", "《左傳·成公十三年》", "《史記·殷本紀》"],
        answer: 1,
        explain: "正確！周公鑑於商紂王酒池肉林亡國之教訓，頒布《尚書·酒誥》，規定僅祭祀可用酒（「祀茲酒」）。"
    },
    {
        q: "西周晚期〈陳伯元匜〉在禮制儀式中主要用於「沃盥之禮」，請問該禮儀的內容為何？",
        options: ["將酒加熱溫熱", "祭祀或宴飲前傾水洗手潔淨", "占卜吉凶禍福", "盛裝五穀雜糧"],
        answer: 1,
        explain: "正確！「沃盥之禮」指行禮前侍者手持「匜」傾倒清水或香酒為貴族潔手，下方以青銅「盤」承接水流。"
    },
    {
        q: "商代晚期青銅酒器（如〈亞行文方彝〉）身上凸起的鋸齒狀「扉稜」，其最初的工藝起源為何？",
        options: ["純粹為了防滑好拿", "遮掩多塊陶范拼接時留下的合范線", "用來計算飲酒杯數", "方便用繩索懸掛"],
        answer: 1,
        explain: "正確！古代工匠化缺陷為美學，將多塊陶范合范澆鑄產生的接縫線設計成威嚴的鋸齒狀扉稜。"
    }
];

let currentQ = 0;
let score = 0;

function loadQuiz() {
    const qObj = quizData[currentQ];
    document.getElementById("qCurrent").textContent = currentQ + 1;
    document.getElementById("qScore").textContent = score;
    document.getElementById("qQuestion").textContent = qObj.q;

    const optionsDiv = document.getElementById("qOptions");
    optionsDiv.innerHTML = "";
    document.getElementById("qFeedback").classList.add("hidden");
    document.getElementById("qNextBtn").classList.add("hidden");

    qObj.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.textContent = `${String.fromCharCode(65 + idx)}. ${opt}`;
        btn.onclick = () => checkAnswer(idx, btn);
        optionsDiv.appendChild(btn);
    });
}

function checkAnswer(selectedIdx, btn) {
    const qObj = quizData[currentQ];
    const allBtns = document.querySelectorAll("#qOptions button");
    allBtns.forEach(b => b.disabled = true);

    const feedback = document.getElementById("qFeedback");
    if (selectedIdx === qObj.answer) {
        btn.classList.add("correct");
        score += 20;
        document.getElementById("qScore").textContent = score;
        feedback.textContent = qObj.explain;
    } else {
        btn.classList.add("wrong");
        allBtns[qObj.answer].classList.add("correct");
        feedback.textContent = "答錯囉！" + qObj.explain;
    }

    feedback.classList.remove("hidden");
    const nextBtn = document.getElementById("qNextBtn");
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = currentQ < quizData.length - 1 ? "下一題" : "查看總成績";
}

function bindNextBtn() {
    document.getElementById("qNextBtn").addEventListener("click", () => {
        currentQ++;
        if (currentQ < quizData.length) {
            loadQuiz();
        } else {
            document.getElementById("quizContainer").innerHTML = `
                <h4>測驗完成！得分：${score} / 100 分</h4>
                <p style="margin: 12px 0;">${score >= 80 ? "表現優異，已掌握商周青銅酒器形制、工藝與酒禮演變重點。" : "可再對照上方器物考析與歷史禮制段落複習。"}</p>
                <button class="btn-primary" onclick="restartQuiz()">重新測驗</button>
            `;
        }
    });
}

window.restartQuiz = function() {
    currentQ = 0;
    score = 0;
    document.getElementById("quizContainer").innerHTML = `
        <div class="quiz-progress">第 <span id="qCurrent">1</span> / 5 題 ｜ 得分：<span id="qScore">0</span></div>
        <h4 id="qQuestion" class="quiz-question"></h4>
        <div id="qOptions" class="quiz-options"></div>
        <div id="qFeedback" class="quiz-feedback hidden"></div>
        <button id="qNextBtn" class="btn-primary hidden">下一題</button>
    `;
    bindNextBtn();
    loadQuiz();
};

// 4. 互動測驗二：塊范法鑄造工序排序
let currentStep = 1;
let userOrders = [];
const slots = document.querySelectorAll(".slot");
const poolCards = document.querySelectorAll(".pool-card");
const castingResult = document.getElementById("castingResult");

poolCards.forEach(card => {
    card.addEventListener("click", () => {
        if (currentStep > 4) return;
        const order = parseInt(card.dataset.order);
        userOrders.push(order);

        const targetSlot = slots[currentStep - 1];
        targetSlot.textContent = `步驟 ${currentStep}：${card.textContent}`;
        targetSlot.classList.add("filled");
        card.disabled = true;
        currentStep++;

        if (currentStep > 4) {
            const isWin = userOrders.every((val, idx) => val === idx + 1);
            castingResult.classList.remove("hidden");
            if (isWin) {
                castingResult.innerHTML = "<strong>排序正確！</strong>順序為：塑製泥模 → 翻製外范 → 合范澆鑄 → 拆范修整。";
            } else {
                castingResult.innerHTML = "<strong>順序有誤！</strong>正確工序為：1.塑製泥模 → 2.翻製外范 → 3.合范澆鑄 → 4.拆范修整，請按「重新排序」再試一次。";
            }
        }
    });
});

document.getElementById("resetCastingBtn").addEventListener("click", () => {
    currentStep = 1;
    userOrders = [];
    slots.forEach((slot, idx) => {
        slot.textContent = `步驟 ${idx + 1}：尚未選擇`;
        slot.classList.remove("filled");
    });
    poolCards.forEach(card => card.disabled = false);
    castingResult.classList.add("hidden");
});

// 初始化
renderArtifacts();
renderScene(0);
bindNextBtn();
loadQuiz();