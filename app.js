// 크리에이터(포털 소유자) 브랜드 — 모든 카드의 창업자 표기는 이 이름 하나로 통일합니다.
const CREATOR_NAME = "줌덕잉";

// Pre-seeded sites list
// featured: true 인 항목은 목록·카드 그리드에서 항상 상단에 고정됩니다.
const DEFAULT_SITES = [
    {
        id: "k-portrait-studio",
        name: "K-Portrait Studio",
        url: "https://www.k-portrait.cloud",
        category: "ai",
        status: "active",
        desc: "셀카 한 장으로 AI 프로필·헤드샷·여권·증명사진을 만들어 주는 사진 생성 서비스. 6가지 스타일과 국가별 여권 규격 크롭, 6개 언어 안내를 지원하고 토스페이먼츠·PayPal로 이용권을 판매합니다.",
        tags: ["AI Portrait", "Headshot", "Passport Photo", "Toss Payments", "PayPal"],
        dateAdded: "2026-12-07T09:00:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "AI Profile Photo & Passport",
        logoIcon: "📸",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        featured: true
    },
    {
        id: "nakwon-house",
        name: "낙원하우스 (NAKWON HOUSE)",
        url: "https://nakwon-house.vercel.app",
        category: "business",
        status: "active",
        desc: "서울 마포구에서 운영하는 외국인도시민박업 게스트하우스 낙원하우스의 소개 사이트. 객실·위치·예약 안내를 한 페이지에서 보여 줍니다.",
        tags: ["Guesthouse", "Hospitality", "Booking", "Vercel"],
        dateAdded: "2026-11-20T09:00:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "Guesthouse & Hospitality",
        logoIcon: "🏠",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        featured: true
    },
    {
        id: "aioscore-kr",
        name: "AIO Score (에이아이오 스코어)",
        url: "https://aioscore.kr",
        category: "ai",
        status: "active",
        desc: "차세대 AI 검색 엔진(Perplexity, ChatGPT, Gemini, Claude 등)의 브랜드 및 웹사이트 노출 지수(AIO Score) 측정 서비스. AI 답변 엔진에서의 브랜드점유율과 가시성을 실시간 인덱싱하여 분석 리포트를 제공합니다.",
        tags: ["AIO", "SEO AI", "AI Search Index", "Analytics", "Brand Score"],
        dateAdded: "2026-08-18T10:20:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "3,000만원",
        niche: "AI Search Engine Optimization (AIO)",
        logoIcon: "📈",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        domainExpires: "2027-09-10",
        sslExpires: "2027-09-10",
        gaId: "G-AIOSCOREK",
        featured: true
    },
    {
        id: "mirai-studio",
        name: "MIRAI STUDIO (미래 스튜디오)",
        url: "https://miraistudio.co.kr",
        category: "ai",
        status: "active",
        desc: "실시간 Web 3D AI 버튜버 & 아바타 메이커. 스마트폰이나 노트북 웹캠만으로 사용자의 표정과 10개 손가락 관절 모션을 추적하여 3D 아바타(.vrm)에 리깅하는 실시간 라이브 방송 솔루션입니다.",
        tags: ["Three.js", "MediaPipe", "WebGL", "Kalidokit", "3D AI"],
        dateAdded: "2026-07-15T10:57:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        gaId: "G-NPZW5DX2NJ",
        askingPrice: "5,000만원",
        niche: "3D AI Avatar",
        logoIcon: "🧙",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "echo-shadowing",
        name: "Echo Shadowing (실시간 AI 다국어 섀도잉 발음 튜터)",
        url: "https://echoshadow.life",
        category: "ai",
        status: "active",
        desc: "사용자의 발음을 실시간으로 듣고 원어민 발음과의 유사도를 분석하여 정밀한 피드백을 제공하는 AI 외국어 학습 섀도잉 튜터 서비스입니다.",
        tags: ["Gemini Live API", "Web Speech API", "React", "AI Shadowing", "Vite"],
        dateAdded: "2026-07-16T08:05:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$10k",
        niche: "AI EdTech",
        logoIcon: "🗣️",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "v-taxflow",
        name: "Vanguard Tax Flow (뱅가드 텍스 플로우)",
        url: "https://v-taxflow.cloud",
        category: "business",
        status: "active",
        desc: "미국 독립 계약자, 1인 사업자 및 프리랜서를 위한 AI 세금 및 현금 흐름 최적화 솔루션. Plaid 연동으로 세금 공제 비용을 찾고 Form 1040-ES 납부서를 내보냅니다.",
        tags: ["Plaid API", "AI Tax", "FinTech", "Freelance", "TailwindCSS"],
        dateAdded: "2026-07-16T08:08:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$60k",
        niche: "Private Venture",
        logoIcon: "🕵️",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "magic-kids-ar",
        name: "MagicKids AR (매직키즈 AR)",
        url: "https://magickidsar.com",
        category: "game",
        status: "active",
        desc: "AI와 증강현실(AR) 기술을 결합하여 구연동화, 낱말 놀이, 동물 변신 등을 즐기는 인터랙티브 유아 교육 플랫폼입니다. 신체 움직임으로 상호작용합니다.",
        tags: ["MediaPipe", "WebXR", "Toss Payments", "HTML5 Canvas", "EdTech"],
        dateAdded: "2026-07-16T08:09:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$5k",
        niche: "AR Kids Game",
        logoIcon: "🦄",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "petpic-ai",
        name: "PetPic AI (펫픽 AI)",
        url: "https://petpicai.art",
        category: "ai",
        status: "active",
        desc: "반려동물 사진을 업로드하여 다양한 테마 스타일의 예쁜 고해상도 AI 프로필 이미지로 변환해 주는 반려동물 특화 AI 이미지 생성 서비스입니다.",
        tags: ["Stable Diffusion", "AI Image Gen", "Canvas API", "Pet Art"],
        dateAdded: "2026-07-16T08:10:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$5k",
        niche: "Mobile Apps",
        logoIcon: "🐱",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "bridge-global-ai",
        name: "Bridge Global AI (브릿지 글로벌 AI)",
        url: "https://b-globalai.live",
        category: "business",
        status: "active",
        desc: "글로벌 무역 언어 장벽 해소를 위한 0.1초 음성 실시간 번역, 인코텀즈 위험 분석 및 AI 회의록 자동 생성 B2B 무역 플랫폼입니다.",
        tags: ["Voice API", "B2B Translation", "Trade AI", "NLP"],
        dateAdded: "2026-07-16T08:10:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$10k",
        niche: "SaaS",
        logoIcon: "💙",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "care-vision-ai",
        name: "CareVision AI (케어비전 AI)",
        url: "https://carevisionai.co.kr",
        category: "ai",
        status: "active",
        desc: "시니어를 위한 스마트 케어 솔루션. 실시간 카메라 화면을 분석하여 낙상 감지, 환자 상태 모니터링 및 Firebase 실시간 연동 모니터링을 제공합니다.",
        tags: ["MediaPipe Pose", "Firebase", "Computer Vision", "Smart Care"],
        dateAdded: "2026-07-16T08:10:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "1,500만원",
        niche: "Elderly Care AI",
        logoIcon: "👵",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "repurpose-ai",
        name: "Connect AI LAB (커넥트 AI 랩)",
        url: "https://repurposeai.live",
        category: "ai",
        status: "active",
        desc: "신경 과학과 인공지능의 경계에서 탄생한 Connect AI LAB 플랫폼. 인지 부하, 생리적 반응 패턴 등을 분석하여 적응형 신경 인터페이스 서비스를 구축합니다.",
        tags: ["Neural AI", "Cognitive AI", "Brain Interface", "R&D"],
        dateAdded: "2026-07-16T08:10:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$160k",
        niche: "No-Code AI",
        logoIcon: "🕵️",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "creator-guard",
        name: "CreatorGuard (크리에이터 가드)",
        url: "https://creatorguard.cloud",
        category: "business",
        status: "active",
        desc: "유튜브 크리에이터 및 콘텐츠 창작자들을 위해 저작권 보호, 표절 감지, 자동 DMCA 요청 및 채널 중단에 대비한 수익 보호 장치를 제공하는 서비스입니다.",
        tags: ["React", "Vite", "Copyright AI", "DMCA Auto", "YouTube API"],
        dateAdded: "2026-07-16T08:11:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$70k",
        niche: "Artificial Intelligence",
        logoIcon: "🛡️",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "car-tuning-ai",
        name: "CarTuning AI (카튜닝 AI)",
        url: "https://cartuningai.shop",
        category: "ai",
        status: "active",
        desc: "차량 사진 한 장만으로 외관 휠, 스포일러, 데칼, 도색 등을 10초 만에 가상 시뮬레이션해 주는 이미지 생성 기반 자동차 가상 튜닝 시뮬레이터입니다.",
        tags: ["Next.js", "Gemini Flash 2.0", "TailwindCSS", "Image Gen", "Vercel"],
        dateAdded: "2026-07-16T08:11:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$40k",
        niche: "Content Creation",
        logoIcon: "🏎️",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "nabula-arc",
        name: "Nabula Arc (네뷸라 아크)",
        url: "https://nabulaarc.xyz",
        category: "game",
        status: "active",
        desc: "Gemini 2.0 Flash AI 연동 및 실시간 목소리/음성 제어가 결합된 레트로 감성의 고성능 HTML5 Canvas 우주 비행기 슈팅 게임입니다.",
        tags: ["HTML5 Canvas", "Gemini 2.0 Flash", "Web Speech API", "Voice Control"],
        dateAdded: "2026-07-16T08:11:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$119k",
        niche: "Artificial Intelligence",
        logoIcon: "🚀",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "pharmgenix-xyz",
        name: "PharmGenix (팜제닉스)",
        url: "https://pharmgenix.xyz",
        category: "ai",
        status: "active",
        desc: "AI 기반 차세대 바이오 제약 R&D 솔루션. 유전자 시퀀싱 데이터와 단백질 구조 모형을 딥러닝으로 학습하여 신약 후보 물질의 유효성과 독성을 정밀 예측하는 차세대 헬스케어 플랫폼입니다.",
        tags: ["Bio AI", "Healthcare", "Deep Learning", "Drug Discovery", "SaaS"],
        dateAdded: "2026-08-18T10:20:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$35k",
        niche: "Bio AI & Healthcare",
        logoIcon: "🧬",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        domainExpires: "2027-06-30",
        sslExpires: "2027-06-30",
        gaId: "G-PHARMGENIX"
    },
    {
        id: "voxiai-xyz",
        name: "VoxiAI (복시 AI)",
        url: "https://voxiai.xyz",
        category: "ai",
        status: "active",
        desc: "초감정 초저지연 다국어 AI 음성 생성 솔루션. 감정 표현이 풍부한 자연스러운 음성 합성(TTS) 및 성우 목소리 클로닝 기능을 제공하여 미디어 콘텐츠 제작을 혁신합니다.",
        tags: ["AI Voice", "TTS", "Audio Synthesizer", "Voice Cloning", "Vocal AI"],
        dateAdded: "2026-08-18T10:20:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$25k",
        niche: "AI Voice & Audio Synthesizer",
        logoIcon: "🎙️",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        domainExpires: "2027-07-15",
        sslExpires: "2027-07-15",
        gaId: "G-VOXIAIXYZ"
    },
    {
        id: "voiscely-xyz",
        name: "Voiscely (보이스셀리)",
        url: "https://voiscely.xyz",
        category: "utility",
        status: "active",
        desc: "24/7 지능형 실시간 음성 에이전트 및 고객 상담 자동화 플랫폼. 양방향 음성 대화 엔진을 통해 고객 응대, 예약 관리, 해피콜 및 outbound 영업 통화를 인공지능이 자동 처리합니다.",
        tags: ["AI Voice Call", "Conversational AI", "Speech Recognition", "Callbot", "Customer Agent"],
        dateAdded: "2026-08-18T10:20:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$28k",
        niche: "AI Conversational Agent",
        logoIcon: "📞",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        domainExpires: "2027-08-01",
        sslExpires: "2027-08-01",
        gaId: "G-VOISCELYX"
    },
    {
        id: "callock-ai-kr",
        name: "Callock AI (콜락 AI)",
        url: "https://callock.ai.kr",
        category: "business",
        status: "active",
        desc: "실시간 보이스피싱 및 딥페이크 음성 사기 방지 보안 플랫폼. 통화 음성 신호의 고주파 스펙트럼과 변조 패턴을 실시간 분석하여 보이스피싱과 스팸 전화 위험을 차단합니다.",
        tags: ["Security AI", "Call Protection", "Voice Anti-Phishing", "Spam Filter", "Deepfake Detect"],
        dateAdded: "2026-08-18T10:20:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "2,500만원",
        niche: "AI Call Security & Anti-Phishing",
        logoIcon: "🔒",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        domainExpires: "2027-05-20",
        sslExpires: "2027-05-20",
        gaId: "G-CALLOCKAI"
    },
    {
        id: "aegissecai-xyz",
        name: "AegisSec AI (이지스섹 AI)",
        url: "https://aegissecai.xyz",
        category: "business",
        status: "active",
        desc: "AI 웹사이트 비침해(Passive) 보안 진단 및 원클릭 패치 솔루션. 서버 부하 없이 실시간 SSL, 보안 헤더, 쿠키, DNS 취약점을 진단하고 Nginx/Apache 맞춤 원클릭 조치 코드 및 보안 진단서 리포트를 제공합니다.",
        tags: ["Security AI", "Passive Scan", "SSL & Header Audit", "Auto Patch", "Web Security"],
        dateAdded: "2026-08-24T12:45:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "$35k",
        niche: "AI Web Security & Auto Patch",
        logoIcon: "🛡️",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        domainExpires: "2027-08-24",
        sslExpires: "2027-08-24",
        gaId: "G-AEGISSECAI"
    },
    {
        id: "ending-lock",
        name: "Ending-Lock (엔딩락)",
        url: "https://www.endinglock.life",
        category: "business",
        status: "active",
        desc: "존엄한 생애 마무리와 소중한 가족을 위한 한국형 웰다잉 & 디지털 엔딩노트 플랫폼. 사전연명의료의향서, 장례 의향, 사후 메시지 보관(타임캡슐), 유산 상속 및 법률 공증 매칭 솔루션을 제공합니다.",
        tags: ["Well-Dying", "Ending Note", "React", "Toss Payments", "PortOne", "Digital Legacy"],
        dateAdded: "2026-08-28T19:11:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        askingPrice: "3,500만원",
        niche: "Digital Well-Dying & Legacy",
        logoIcon: "🕊️",
        founderName: CREATOR_NAME,
        momGrowth: 0,
        domainExpires: "2027-08-28",
        sslExpires: "2027-08-28",
        gaId: "G-ENDINGLOCK"
    },
    {
        id: "stayguide",
        name: "StayGuide (스테이가이드)",
        url: "https://stayguide-amber.vercel.app",
        category: "business",
        status: "active",
        desc: "외국인 민박·에어비앤비 호스트를 위한 4개국어(한국어·English·日本語·中文) 모바일 게스트 가이드북 생성기. 숙소 정보를 3분 입력하면 게스트용 공유 링크와 객실에 붙이는 A4 QR 포스터를 만들어 줍니다. 서버·DB 없이 가이드가 링크 안에 압축되어 담기고, Pro 요금제는 결제 연동 준비 중입니다.",
        tags: ["Guest Guide", "Vite", "React", "TypeScript", "QR Poster", "4-Language"],
        dateAdded: "2026-12-10T05:00:00Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "Guesthouse Guest Guide & QR Poster",
        logoIcon: "🧭",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    // --- 저장소만 있고 배포 도메인이 확인되지 않은 프로젝트 (상태: 개발 중) ---
    // 상태를 "운영 중"으로 올리지 않습니다. 도메인이 생기면 URL과 상태만 바꿔 주세요.
    {
        id: "dev-tubeinsight",
        name: "TubeInsight",
        url: "https://github.com/leegoheun9-bit/TubeInsight",
        category: "business",
        status: "dev",
        statusNote: "개발 중(저장소만)",
        desc: "TubeInsight 프로젝트 저장소(Python). 배포 도메인은 아직 확인되지 않아 저장소 링크로만 등록했습니다.",
        tags: ["GitHub", "저장소만", "개발 중"],
        dateAdded: "2026-09-02T09:29:36Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "저장소만 (Live URL 미확인)",
        logoIcon: "🐙",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "dev-lumiere-ai-fitting",
        name: "Lumiere AI Fitting",
        url: "https://github.com/leegoheun9-bit/lumiere-ai-fitting",
        category: "ai",
        status: "dev",
        statusNote: "개발 중(저장소만)",
        desc: "MediaPipe를 이용한 웹 가상 피팅(얼굴·손·귀걸이·렌즈·가방·전신) 프로젝트 저장소. 배포 도메인은 아직 확인되지 않았습니다.",
        tags: ["GitHub", "MediaPipe", "저장소만", "개발 중"],
        dateAdded: "2026-05-18T15:31:16Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "저장소만 (Live URL 미확인)",
        logoIcon: "👗",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "dev-fanhub",
        name: "FanHub",
        url: "https://github.com/leegoheun9-bit/my-antigravity-k_fanhub",
        category: "business",
        status: "dev",
        statusNote: "개발 중(저장소만)",
        desc: "FanHub 프로젝트 저장소(Python). 배포 도메인은 아직 확인되지 않아 저장소 링크로만 등록했습니다.",
        tags: ["GitHub", "저장소만", "개발 중"],
        dateAdded: "2026-04-11T05:41:04Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "저장소만 (Live URL 미확인)",
        logoIcon: "🐙",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "dev-real-estate",
        name: "Real Estate (부동산 관리)",
        url: "https://github.com/leegoheun9-bit/real-estate",
        category: "business",
        status: "dev",
        statusNote: "개발 중(저장소만)",
        desc: "임대인이 관리하기 편하게 만든 부동산 관리 앱 프로젝트 저장소. 배포 도메인은 아직 확인되지 않았습니다.",
        tags: ["GitHub", "부동산", "저장소만", "개발 중"],
        dateAdded: "2026-05-22T07:27:33Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "저장소만 (Live URL 미확인)",
        logoIcon: "🏢",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "dev-brick-drop",
        name: "Brick Drop",
        url: "https://github.com/leegoheun9-bit/brick-drop",
        category: "game",
        status: "dev",
        statusNote: "개발 중(저장소만)",
        desc: "레트로 테트리스 스타일 게임 프로젝트 저장소. 배포 도메인은 아직 확인되지 않았습니다.",
        tags: ["GitHub", "Game", "저장소만", "개발 중"],
        dateAdded: "2026-02-13T07:58:42Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "저장소만 (Live URL 미확인)",
        logoIcon: "🧱",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "dev-global-space-plane-game",
        name: "Global Space Plane Game",
        url: "https://github.com/leegoheun9-bit/global-space-plane-game",
        category: "game",
        status: "dev",
        statusNote: "개발 중(저장소만)",
        desc: "HTML로 만든 우주 비행기 게임 프로젝트 저장소. 배포 도메인은 아직 확인되지 않았습니다.",
        tags: ["GitHub", "Game", "저장소만", "개발 중"],
        dateAdded: "2026-08-16T13:33:17Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "저장소만 (Live URL 미확인)",
        logoIcon: "🚀",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "dev-runvoice-note",
        name: "RunVoice Note",
        url: "https://github.com/leegoheun9-bit/RunVoice-Note-",
        category: "utility",
        status: "dev",
        statusNote: "개발 중(저장소만)",
        desc: "RunVoice Note 프로젝트 저장소(JavaScript). 배포 도메인은 아직 확인되지 않아 저장소 링크로만 등록했습니다.",
        tags: ["GitHub", "저장소만", "개발 중"],
        dateAdded: "2026-08-14T05:28:57Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "저장소만 (Live URL 미확인)",
        logoIcon: "🎙️",
        founderName: CREATOR_NAME,
        momGrowth: 0
    },
    {
        id: "dev-yourcarricature",
        name: "Your Carricature",
        url: "https://github.com/leegoheun9-bit/yourcarricature",
        category: "ai",
        status: "dev",
        statusNote: "개발 중(저장소만)",
        desc: "사진을 재미있는 캐리커처로 바꾸는 프로젝트 저장소. 배포 도메인은 아직 확인되지 않았습니다.",
        tags: ["GitHub", "Caricature", "저장소만", "개발 중"],
        dateAdded: "2026-02-22T00:41:54Z",
        monthlyRevenue: 0,
        monthlyVisitors: 0,
        niche: "저장소만 (Live URL 미확인)",
        logoIcon: "🎨",
        founderName: CREATOR_NAME,
        momGrowth: 0
    }
];

// Pre-seeded ideas
const DEFAULT_IDEAS = [
    {
        id: "idea-1",
        name: "인물 사진 기반 3D 웹 아바타 메이커",
        desc: "사용자 셀카 1장을 입력받아 즉시 three-vrm 규격의 3D 아바타로 렌더링하고, 모션 캡쳐를 연동하는 차세대 서비스"
    },
    {
        id: "idea-2",
        name: "PDF 기반 AI 논문 요약 및 변역 리뷰어",
        desc: "수십 장의 복잡한 해외 논문이나 IT 보고서 PDF를 업로드하면 실시간 3줄 핵심 요약 및 한글 리포트를 이메일로 자동 전송"
    }
];

// App State
let sites = [];
let ideas = [];
let currentCategory = "all";
let currentTag = "";
let currentSearch = "";
let currentSort = "name";
let editingSiteId = null;
// 관제 배너에서 "응답 없는 사이트만 보기"가 켜졌는지 (카테고리 탭을 누르면 해제)
let monitorDownOnly = false;

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    loadTheme();
    loadSites();
    loadIdeas();
    loadNotifications();
    renderStats();
    renderFilters();
    renderSites();
    renderIdeas();
    setupEventListeners();
    loadMonitorData();
});

// URL 중복 판단용 비교 값 (프로토콜·www·끝슬래시·대소문자 차이 무시)
function normalizeUrl(url) {
    return String(url || "")
        .trim()
        .toLowerCase()
        .replace(/^https?:\/\//, "")
        .replace(/^www\./, "")
        .replace(/\/+$/, "");
}

// Load from LocalStorage or default
function loadSites() {
    const saved = localStorage.getItem("allre_sites");
    if (saved) {
        try {
            sites = JSON.parse(saved);
            if (!Array.isArray(sites)) throw new Error("allre_sites 형식이 올바르지 않습니다.");

            let needsSave = false;
            const dataVersion = Number(localStorage.getItem("allre_data_version") || 1);

            // 1) 기본 목록 중 저장된 목록에 없는 것만 추가합니다.
            //    id가 없어도 같은 URL이 이미 있으면 건너뜀 (URL 기준 중복 방지).
            DEFAULT_SITES.forEach(defaultSite => {
                const existsById = sites.some(s => s.id === defaultSite.id);
                const existsByUrl = sites.some(s => normalizeUrl(s.url) === normalizeUrl(defaultSite.url));
                if (!existsById && !existsByUrl) {
                    sites.push({ ...defaultSite, tags: [...(defaultSite.tags || [])] });
                    needsSave = true;
                }
            });

            // 2) 1회성 데이터 정리(v2): 예전에 저장된 데모용 타인 이름과 가짜 수익·방문자·성장률을
            // 실제 상태(창업자=본인 브랜드, 미집계 지표=0)로 교체합니다.
            if (dataVersion < 2) {
                const seedIds = DEFAULT_SITES.map(d => d.id);
                sites.forEach(site => {
                    if (!seedIds.includes(site.id)) return;
                    site.founderName = CREATOR_NAME;
                    site.monthlyRevenue = 0;
                    site.momGrowth = 0;
                    if (!site.isGaRealData) site.monthlyVisitors = 0;
                });
                needsSave = true;
            }

            // 3) 빠진 필드만 보완합니다. 사용자가 고쳐 저장한 값은 건드리지 않습니다.
            sites.forEach(site => {
                const defaultMatch = DEFAULT_SITES.find(d => d.id === site.id);
                if (!site.name && defaultMatch) { site.name = defaultMatch.name; needsSave = true; }
                if (!site.desc && defaultMatch) { site.desc = defaultMatch.desc; needsSave = true; }
                if ((!Array.isArray(site.tags) || site.tags.length === 0) && defaultMatch && defaultMatch.tags) {
                    site.tags = [...defaultMatch.tags];
                    needsSave = true;
                }
                if (!site.logoIcon && defaultMatch && defaultMatch.logoIcon) {
                    site.logoIcon = defaultMatch.logoIcon;
                    needsSave = true;
                }
                // 예전에 Property ID가 Measurement ID 칸에 잘못 들어간 값만 교정합니다.
                if (site.id === "mirai-studio" && site.gaId === "529963349") {
                    site.gaId = "G-NPZW5DX2NJ";
                    needsSave = true;
                }
                if (site.monthlyRevenue === undefined) { site.monthlyRevenue = 0; needsSave = true; }
                if (site.monthlyVisitors === undefined) { site.monthlyVisitors = 0; needsSave = true; }
                if (site.momGrowth === undefined) { site.momGrowth = 0; needsSave = true; }
                if (defaultMatch && defaultMatch.featured && !site.featured) {
                    site.featured = true;
                    needsSave = true;
                }
            });

            if (dataVersion < 3) {
                localStorage.setItem("allre_data_version", "3");
            }

            // 4) v4: 확정 목록의 카테고리와 맞춥니다. 이름·설명·메모 등 사용자가 고친 값은 건드리지 않습니다.
            if (dataVersion < 4) {
                sites.forEach(site => {
                    const defaultMatch = DEFAULT_SITES.find(d => d.id === site.id);
                    if (defaultMatch && defaultMatch.category && site.category !== defaultMatch.category) {
                        site.category = defaultMatch.category;
                        needsSave = true;
                    }
                });
                localStorage.setItem("allre_data_version", "4");
            }
            if (needsSave) {
                saveSites();
            }
        } catch (e) {
            console.error("Failed to parse saved sites, loading defaults.", e);
            sites = DEFAULT_SITES.map(s => ({ ...s, tags: [...(s.tags || [])] }));
            saveSites();
        }
    } else {
        sites = DEFAULT_SITES.map(s => ({ ...s, tags: [...(s.tags || [])] }));
        localStorage.setItem("allre_data_version", "4");
        saveSites();
    }
}

function saveSites() {
    localStorage.setItem("allre_sites", JSON.stringify(sites));
}

// Sandbox Ideas Functions
function loadIdeas() {
    const saved = localStorage.getItem("allre_ideas");
    if (saved) {
        try {
            ideas = JSON.parse(saved);
        } catch (e) {
            console.error("Failed to parse saved ideas, loading defaults.", e);
            ideas = [...DEFAULT_IDEAS];
        }
    } else {
        ideas = [...DEFAULT_IDEAS];
        saveIdeas();
    }
}

function saveIdeas() {
    localStorage.setItem("allre_ideas", JSON.stringify(ideas));
}

function renderIdeas() {
    const list = document.getElementById("sandbox-list");
    list.innerHTML = "";

    if (ideas.length === 0) {
        list.innerHTML = `
            <div style="text-align: center; padding: 2rem 1rem; color: var(--text-secondary);">
                <div style="font-size: 2rem; margin-bottom: 0.5rem;">💡</div>
                <div style="font-size: 0.9rem; font-weight: 600;">아이디어 보드가 비어있습니다</div>
                <div style="font-size: 0.75rem; margin-top: 0.25rem;">새로운 번뜩이는 기획을 추가해 보세요!</div>
            </div>
        `;
        return;
    }

    ideas.forEach(idea => {
        const card = document.createElement("div");
        card.className = "idea-card";
        card.innerHTML = `
            <h3 class="idea-title">${escapeHtml(idea.name)}</h3>
            <p class="idea-desc">${escapeHtml(idea.desc)}</p>
            <div class="idea-actions">
                <button class="btn-delete-idea" onclick="deleteIdea('${idea.id}')">🗑️ 삭제</button>
                <button class="btn-convert-idea" onclick="convertToProject('${idea.id}')">🚀 프로젝트 변환</button>
            </div>
        `;
        list.appendChild(card);
    });
}

function addIdea(name, desc) {
    const newIdea = {
        id: "idea-" + Date.now(),
        name,
        desc
    };
    ideas.unshift(newIdea);
    saveIdeas();
    renderIdeas();
}

function deleteIdea(id) {
    ideas = ideas.filter(idea => idea.id !== id);
    saveIdeas();
    renderIdeas();
}

function convertToProject(id) {
    const idea = ideas.find(i => i.id === id);
    if (!idea) return;

    // Fill the web site registration form with the idea details
    openAddModal();
    document.getElementById("site-name").value = idea.name;
    document.getElementById("site-desc").value = idea.desc;

    // Remove from sandbox drawer
    deleteIdea(id);

    // Close sandbox drawer
    toggleSandbox(false);
}

function toggleSandbox(show) {
    const drawer = document.getElementById("sandbox-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    if (show) {
        renderIdeas();
        drawer.classList.add("active");
        backdrop.classList.add("active");
    } else {
        drawer.classList.remove("active");
        backdrop.classList.remove("active");
    }
}

// Bind Global Window Functions for Inline Event Handlers
window.toggleSandbox = toggleSandbox;
window.deleteIdea = deleteIdea;
window.convertToProject = convertToProject;
window.toggleTheme = toggleTheme;

// Render Header/Challenge Board stats
function renderStats() {
    const totalCount = sites.length;
    const goalPercent = Math.min((totalCount / 100) * 100, 100);

    document.getElementById("progress-bar").style.width = `${goalPercent}%`;
    document.getElementById("total-count-val").textContent = totalCount;

    // Sum revenue and visitors
    const totalRevenue = sites.reduce((sum, s) => sum + Number(s.monthlyRevenue || 0), 0);
    const totalVisitors = sites.reduce((sum, s) => sum + Number(s.monthlyVisitors || 0), 0);

    document.getElementById("stat-total-revenue").textContent = totalRevenue.toLocaleString() + "원";
    document.getElementById("stat-total-visitors").textContent = totalVisitors.toLocaleString() + "명";

    // Count stats by categories & status
    const activeCount = sites.filter(s => s.status === "active").length;
    const devCount = sites.filter(s => s.status === "dev").length;
    const aiCount = sites.filter(s => s.category === "ai").length;
    const gameCount = sites.filter(s => s.category === "game").length;
    const bizCount = sites.filter(s => s.category === "business").length;

    document.getElementById("stat-active").textContent = activeCount;
    document.getElementById("stat-dev").textContent = devCount;
    document.getElementById("stat-ai").textContent = aiCount;
    document.getElementById("stat-game").textContent = gameCount;
    document.getElementById("stat-biz").textContent = bizCount;
}

// Render dynamic tag filters based on all registered sites
function renderFilters() {
    const allTags = new Set();
    sites.forEach(site => {
        if (site.tags && Array.isArray(site.tags)) {
            site.tags.forEach(tag => allTags.add(tag.trim()));
        }
    });

    const tagFiltersContainer = document.getElementById("tag-filters");
    tagFiltersContainer.innerHTML = `<span class="tag-filter-title">태그 필터:</span>`;

    // All tag badge
    const allBadge = document.createElement("span");
    allBadge.className = `tag-badge-filter ${!currentTag ? 'active' : ''}`;
    allBadge.textContent = "전체";
    allBadge.onclick = () => filterByTag("");
    tagFiltersContainer.appendChild(allBadge);

    // Dynamic tag badges
    Array.from(allTags).sort().forEach(tag => {
        const badge = document.createElement("span");
        badge.className = `tag-badge-filter ${currentTag === tag ? 'active' : ''}`;
        badge.textContent = tag;
        badge.onclick = () => filterByTag(tag);
        tagFiltersContainer.appendChild(badge);
    });
}

// Filter Actions
function filterByCategory(category, element) {
    currentCategory = category;
    monitorDownOnly = false;

    // Manage active tab state
    document.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
    element.classList.add("active");

    renderSites();
}

function filterByTag(tag) {
    currentTag = tag;
    renderFilters();
    renderSites();
}

function searchSites(query) {
    currentSearch = query.toLowerCase();
    renderSites();
}

function sortSites(criterion) {
    currentSort = criterion;
    renderSites();
}

// Render Web Card List
function renderSites() {
    // Render Highlight Sections (Recently Listed & Best Deals)
    renderHighlights();

    // Render Leaderboard
    renderLeaderboard();

    const grid = document.getElementById("cards-grid");
    grid.innerHTML = "";

    // 1. Filter
    let filtered = sites.filter(site => {
        const matchesCategory = currentCategory === "all" || site.category === currentCategory;
        const matchesTag = !currentTag || (site.tags && site.tags.some(t => t.trim() === currentTag));
        const matchesSearch = !currentSearch ||
            site.name.toLowerCase().includes(currentSearch) ||
            site.desc.toLowerCase().includes(currentSearch) ||
            (site.tags && site.tags.some(t => t.toLowerCase().includes(currentSearch)));
        const matchesMonitor = !monitorDownOnly || isMonitoredDown(site.url);

        return matchesCategory && matchesTag && matchesSearch && matchesMonitor;
    });

    // 2. Sort — 고정(featured) 사이트를 먼저 두고, 그 안에서 선택한 기준으로 정렬합니다.
    //    고정된 사이트끼리는 기본 목록에 정한 순서(K-Portrait → 낙원하우스 → AIO Score)를 따릅니다.
    const featuredRank = (site) => {
        const idx = DEFAULT_SITES.findIndex(d => d.id === site.id);
        return idx === -1 ? 999 : idx;
    };
    filtered.sort((a, b) => {
        const featuredA = a.featured ? 1 : 0;
        const featuredB = b.featured ? 1 : 0;
        if (featuredA !== featuredB) return featuredB - featuredA;
        if (featuredA === 1) {
            const rankDiff = featuredRank(a) - featuredRank(b);
            if (rankDiff !== 0) return rankDiff;
        }
        if (currentSort === "name") {
            return a.name.localeCompare(b.name);
        } else if (currentSort === "dateNew") {
            return new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0);
        } else if (currentSort === "dateOld") {
            return new Date(a.dateAdded || 0) - new Date(b.dateAdded || 0);
        } else if (currentSort === "status") {
            return a.status.localeCompare(b.status);
        }
        return 0;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <div class="empty-state-title">검색된 웹사이트가 없습니다</div>
                <div class="empty-state-desc">새로운 웹사이트를 등록하거나 필터링을 변경해 보세요.</div>
            </div>
        `;
        return;
    }

    filtered.forEach(site => {
        const card = document.createElement("div");
        card.innerHTML = createPremiumCardHtml(site);
        grid.appendChild(card.firstElementChild);
    });
}

// Render the 2 showcase sections (Recently Listed, Best Deals)
function renderHighlights() {
    const recentlyGrid = document.getElementById("recently-listed-grid");
    const bestGrid = document.getElementById("best-deals-grid");
    
    if (!recentlyGrid || !bestGrid) return;
    
    recentlyGrid.innerHTML = "";
    bestGrid.innerHTML = "";

    // 1. Recently Listed: Sort by dateAdded descending, take top 4
    const recently = [...sites]
        .sort((a, b) => new Date(b.dateAdded || 0) - new Date(a.dateAdded || 0))
        .slice(0, 4);

    recently.forEach(site => {
        const card = document.createElement("div");
        card.innerHTML = createPremiumCardHtml(site);
        recentlyGrid.appendChild(card.firstElementChild);
    });

    // 2. Best Deals: Sort by multiple (lowest positive first), take top 4
    const bestDeals = [...sites]
        .map(site => {
            const price = parsePriceValue(site.askingPrice);
            const revenue = site.monthlyRevenue || 0;
            let adjustedRevenue = revenue;
            const priceIsUsd = site.askingPrice && site.askingPrice.trim().startsWith('$');
            const revenueIsKrw = revenue > 20000;
            if (priceIsUsd && revenueIsKrw) adjustedRevenue = revenue / 1300;
            else if (!priceIsUsd && !revenueIsKrw && revenue > 0) adjustedRevenue = revenue * 1300;

            const multiple = (price > 0 && adjustedRevenue > 0) ? price / (adjustedRevenue * 12) : Infinity;
            return { site, multiple, revenue: adjustedRevenue };
        })
        .filter(item => item.site.askingPrice && item.multiple !== Infinity)
        .sort((a, b) => a.multiple - b.multiple);

    let selectedDeals = bestDeals.map(d => d.site);
    
    // Fill up to 4 if we don't have enough deals
    if (selectedDeals.length < 4) {
        const extraSites = sites
            .filter(s => !selectedDeals.find(d => d.id === s.id))
            .sort((a, b) => (b.monthlyRevenue || 0) - (a.monthlyRevenue || 0));
        
        selectedDeals = [...selectedDeals, ...extraSites].slice(0, 4);
    } else {
        selectedDeals = selectedDeals.slice(0, 4);
    }

    selectedDeals.forEach(site => {
        const card = document.createElement("div");
        card.innerHTML = createPremiumCardHtml(site);
        bestGrid.appendChild(card.firstElementChild);
    });
}

// Generate premium card layout HTML
function createPremiumCardHtml(site) {
    const multipleText = calculateMultiple(site.monthlyRevenue, site.askingPrice);
    const avatarHtml = getAvatarHtml(site.name, site.logoIcon);
    const nicheText = site.niche || getCategoryLabel(site.category);
    const priceText = formatPrice(site.askingPrice);
    const revenueText = formatRevenue(site.monthlyRevenue);
    
    // Check if askingPrice is specified to show For Sale badge
    const hasSaleBadge = site.askingPrice ? `<span class="premium-sale-badge">For Sale</span>` : "";
    const featuredBadge = site.featured ? `<span class="premium-featured-badge${site.askingPrice ? ' below-sale' : ''}" title="주요 사이트로 상단 고정됨">📌 고정</span>` : "";
    // 저장소만 있는 프로젝트처럼 상태를 사실대로 보여 줘야 하는 경우의 배지
    const statusBadge = site.statusNote ? `<span class="premium-status-badge">${escapeHtml(site.statusNote)}</span>` : "";

    return `
        <div class="premium-card">
            <div class="premium-card-click-area" onclick="window.open('${site.url}', '_blank')"></div>
            ${featuredBadge}
            ${hasSaleBadge}
            <div class="premium-card-header">
                ${avatarHtml}
                <div class="premium-title-group">
                    <h3 class="premium-title" title="${escapeHtml(site.name)}">${escapeHtml(site.name)}</h3>
                    <span class="premium-niche">${escapeHtml(nicheText)}</span>
                    ${statusBadge}
                </div>
            </div>
            ${monitorBadgesHtml(site)}
            <div class="premium-stats-row">
                <div class="premium-stat-col">
                    <span class="stat-label">Revenue</span>
                    <span class="stat-value">${revenueText}</span>
                </div>
                <div class="premium-stat-col">
                    <span class="stat-label">Price</span>
                    <span class="stat-value">${priceText}</span>
                </div>
                <div class="premium-stat-col">
                    <span class="stat-label">Multiple</span>
                    <span class="stat-value">${multipleText}</span>
                </div>
            </div>
            <button class="premium-card-edit-btn" onclick="openEditModal('${site.id}')" title="편집">
                ✏️
            </button>
        </div>
    `;
}

// Render Leaderboard ordered by sort selection
function renderLeaderboard() {
    const tbody = document.getElementById("leaderboard-body");
    if (!tbody) return;
    tbody.innerHTML = "";

    const sortSelect = document.getElementById("leaderboard-sort-select");
    const sortBy = sortSelect ? sortSelect.value : "revenue";

    // Clone and sort sites
    const rankedSites = [...sites];
    rankedSites.sort((a, b) => {
        if (sortBy === "revenue") {
            // Standardize USD vs KRW values for sorting
            const revA = parsePriceValue(a.askingPrice) > 0 && a.askingPrice.trim().startsWith('$') ? a.monthlyRevenue * 1300 : a.monthlyRevenue;
            const revB = parsePriceValue(b.askingPrice) > 0 && b.askingPrice.trim().startsWith('$') ? b.monthlyRevenue * 1300 : b.monthlyRevenue;
            return (revB || 0) - (revA || 0);
        } else if (sortBy === "visitors") {
            return (b.monthlyVisitors || 0) - (a.monthlyVisitors || 0);
        } else if (sortBy === "growth") {
            return (b.momGrowth || 0) - (a.momGrowth || 0);
        }
        return 0;
    });

    rankedSites.forEach((site, index) => {
        const row = document.createElement("tr");
        
        // Rank Badge / Icon
        let rankHtml = "";
        if (index === 0) rankHtml = `<span class="rank-badge">🥇</span>`;
        else if (index === 1) rankHtml = `<span class="rank-badge">🥈</span>`;
        else if (index === 2) rankHtml = `<span class="rank-badge">🥉</span>`;
        else rankHtml = `<span class="rank-number">${index + 1}</span>`;

        // Startup column info
        const avatarHtml = getAvatarHtml(site.name, site.logoIcon);
        
        // Founder display
        let founderHtml = "-";
        if (site.founderName) {
            const firstLetter = site.founderName.trim().charAt(0);
            founderHtml = `
                <div class="leaderboard-founder">
                    <div class="leaderboard-founder-avatar">${escapeHtml(firstLetter)}</div>
                    <span class="leaderboard-founder-name">${escapeHtml(site.founderName)}</span>
                </div>
            `;
        }

        // MoM Growth display
        let growthHtml = "-";
        let growthClass = "growth-neutral";
        if (site.momGrowth > 0) {
            growthHtml = `↑ ${site.momGrowth}%`;
            growthClass = "growth-up";
        } else if (site.momGrowth < 0) {
            growthHtml = `↓ ${Math.abs(site.momGrowth)}%`;
            growthClass = "growth-down";
        }

        row.innerHTML = `
            <td style="text-align: center; font-weight: 700;">${rankHtml}</td>
            <td>
                <div class="leaderboard-startup" style="cursor: pointer;" onclick="window.open('${site.url}', '_blank')">
                    ${avatarHtml}
                    <div class="leaderboard-startup-info">
                        <span class="leaderboard-startup-name">${escapeHtml(site.name)}</span>
                        <span class="leaderboard-startup-desc">${escapeHtml(site.desc)}</span>
                    </div>
                </div>
            </td>
            <td>${founderHtml}</td>
            <td style="text-align: right; font-weight: 700;">${formatRevenue(site.monthlyRevenue)}</td>
            <td style="text-align: right;" class="${growthClass}">${growthHtml}</td>
        `;
        tbody.appendChild(row);
    });
}

// Bind to window for inline HTML dropdown visibility
window.renderLeaderboard = renderLeaderboard;


// Parsing prices like "$10k" or "5000만원" into numeric values
function parsePriceValue(priceStr) {
    if (!priceStr) return 0;
    const clean = priceStr.toLowerCase().replace(/,/g, '').trim();
    if (clean.includes('$')) {
        let num = parseFloat(clean.replace('$', ''));
        if (clean.includes('k')) num *= 1000;
        if (clean.includes('m')) num *= 1000000;
        return num;
    }
    if (clean.includes('만원')) {
        return parseFloat(clean) * 10000;
    }
    if (clean.includes('억원') || clean.includes('억')) {
        return parseFloat(clean) * 100000000;
    }
    return parseFloat(clean) || 0;
}

// Calculate Multiple: Asking Price / (Monthly Revenue * 12)
function calculateMultiple(revenue, priceStr) {
    if (!priceStr || !revenue) return "-";
    const price = parsePriceValue(priceStr);
    if (price <= 0 || revenue <= 0) return "-";
    
    let adjustedRevenue = revenue;
    
    const priceIsUsd = priceStr.trim().startsWith('$');
    const revenueIsKrw = revenue > 20000;
    
    if (priceIsUsd && revenueIsKrw) {
        adjustedRevenue = revenue / 1300;
    } else if (!priceIsUsd && !revenueIsKrw) {
        adjustedRevenue = revenue * 1300;
    }
    
    const annualRevenue = adjustedRevenue * 12;
    const mult = price / annualRevenue;
    return mult.toFixed(1) + "x";
}

// Render dynamic logo icon or letter avatar
function getAvatarHtml(name, logoIcon) {
    if (logoIcon) {
        if (logoIcon.startsWith('http://') || logoIcon.startsWith('https://') || logoIcon.startsWith('./') || logoIcon.startsWith('/') || logoIcon.includes('.')) {
            return `<img src="${escapeHtml(logoIcon)}" class="premium-avatar" alt="${escapeHtml(name)}">`;
        }
        return `<div class="premium-avatar">${escapeHtml(logoIcon)}</div>`;
    }
    const firstChar = name ? name.trim().charAt(0) : '?';
    const colors = [
        'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        'linear-gradient(135deg, #10b981 0%, #047857 100%)',
        'linear-gradient(135deg, #8b5cf6 0%, #5b21b6 100%)',
        'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
        'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
        'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
    ];
    const index = firstChar.charCodeAt(0) % colors.length;
    const bg = colors[index];
    return `<div class="premium-avatar avatar-text" style="background: ${bg}">${escapeHtml(firstChar)}</div>`;
}

// Pretty price formatting
function formatPrice(priceStr) {
    return priceStr || "-";
}

// Pretty revenue formatting
function formatRevenue(revenue) {
    // 수익이 아직 집계되지 않은 경우 0원이 아니라 미집계(-)로 표시합니다.
    if (!revenue) return "-";
    if (revenue < 20000) {
        return "$" + (revenue >= 1000 ? (revenue / 1000).toFixed(1) + "k" : revenue);
    }
    return (revenue >= 10000 ? Math.round(revenue / 10000) + "만원" : Number(revenue).toLocaleString() + "원");
}

// Toggle light/dark themes
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("allre_theme", newTheme);
}

function loadTheme() {
    const savedTheme = localStorage.getItem("allre_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
}

// Helpers
function getCategoryLabel(cat) {
    switch (cat) {
        case "ai": return "AI / 3D";
        case "game": return "게임 (Game)";
        case "business": return "비즈니스 (Biz)";
        case "utility": return "유틸리티 (Utility)";
        default: return "기타 (Etc)";
    }
}

function escapeHtml(unsafe) {
    return String(unsafe === undefined || unsafe === null ? "" : unsafe)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Helper for D-Day calculation
function calculateDDay(targetDateStr) {
    if (!targetDateStr) return null;
    const target = new Date(targetDateStr);
    if (isNaN(target.getTime())) return null;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);

    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: `만료됨 (D+${Math.abs(diffDays)})`, days: diffDays };
    if (diffDays === 0) return { text: "D-Day (오늘 만료)", days: 0 };
    return { text: `D-${diffDays}`, days: diffDays };
}

// Modal Form Operations
function openAddModal() {
    editingSiteId = null;
    document.getElementById("modal-title").textContent = "새 웹사이트 등록";
    document.getElementById("btn-delete-site").style.display = "none";
    document.getElementById("site-form").reset();
    
    // Clear new fields
    document.getElementById("site-logo-icon").value = "";
    document.getElementById("site-niche").value = "";
    document.getElementById("site-asking-price").value = "";
    document.getElementById("site-founder").value = "";
    document.getElementById("site-growth").value = "";
    
    document.getElementById("site-modal").classList.add("active");
}

window.openAddModal = openAddModal;
window.openEditModal = openEditModal;

function openEditModal(id) {
    const site = sites.find(s => s.id === id);
    if (!site) return;

    editingSiteId = id;
    document.getElementById("modal-title").textContent = "웹사이트 편집";
    document.getElementById("btn-delete-site").style.display = "block";

    document.getElementById("site-name").value = site.name;
    document.getElementById("site-url").value = site.url;
    document.getElementById("site-category").value = site.category;
    document.getElementById("site-status").value = site.status;
    document.getElementById("site-revenue").value = site.monthlyRevenue || 0;
    document.getElementById("site-visitors").value = site.monthlyVisitors || 0;
    document.getElementById("site-domain-exp").value = site.domainExpDate || "";
    document.getElementById("site-ssl-exp").value = site.sslExpDate || "";
    document.getElementById("site-ga-id").value = site.gaId || "";
    document.getElementById("site-desc").value = site.desc;
    document.getElementById("site-tags").value = (site.tags || []).join(", ");
    
    // Populate new fields
    document.getElementById("site-logo-icon").value = site.logoIcon || "";
    document.getElementById("site-niche").value = site.niche || "";
    document.getElementById("site-asking-price").value = site.askingPrice || "";
    document.getElementById("site-founder").value = site.founderName || "";
    document.getElementById("site-growth").value = site.momGrowth !== undefined ? site.momGrowth : "";

    document.getElementById("site-modal").classList.add("active");
}

function closeModal() {
    document.getElementById("site-modal").classList.remove("active");
}

// Toast Notification helper
function showToast(message, type = "success") {
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    const icon = type === "success" ? "✅" : "⚠️";
    toast.innerHTML = `<span style="font-size: 1.1rem;">${icon}</span> <span>${escapeHtml(message)}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

function saveForm(event) {
    event.preventDefault();

    const name = document.getElementById("site-name").value;
    const url = document.getElementById("site-url").value;
    const category = document.getElementById("site-category").value;
    const status = document.getElementById("site-status").value;
    const monthlyRevenue = Number(document.getElementById("site-revenue").value) || 0;
    const monthlyVisitors = Number(document.getElementById("site-visitors").value) || 0;
    const domainExpDate = document.getElementById("site-domain-exp").value || null;
    const sslExpDate = document.getElementById("site-ssl-exp").value || null;
    const gaId = document.getElementById("site-ga-id").value.trim() || null;
    const desc = document.getElementById("site-desc").value;
    const tagsString = document.getElementById("site-tags").value;
    
    // New fields
    const logoIcon = document.getElementById("site-logo-icon").value.trim() || null;
    const niche = document.getElementById("site-niche").value.trim() || null;
    const askingPrice = document.getElementById("site-asking-price").value.trim() || null;
    const founderName = document.getElementById("site-founder").value.trim() || null;
    const momGrowth = document.getElementById("site-growth").value !== "" ? Number(document.getElementById("site-growth").value) : 0;

    const tags = tagsString ? tagsString.split(",").map(t => t.trim()).filter(t => t.length > 0) : [];
    const isEdit = !!editingSiteId;

    if (editingSiteId) {
        // Edit Mode
        const index = sites.findIndex(s => s.id === editingSiteId);
        if (index !== -1) {
            sites[index] = {
                ...sites[index],
                name,
                url,
                category,
                status,
                monthlyRevenue,
                monthlyVisitors,
                domainExpDate,
                sslExpDate,
                gaId,
                desc,
                tags,
                logoIcon,
                niche,
                askingPrice,
                founderName,
                momGrowth
            };
        }
    } else {
        // Add Mode - Add to start of array so it appears at top
        const newId = "site-" + Date.now();
        const newSite = {
            id: newId,
            name,
            url,
            category,
            status,
            monthlyRevenue,
            monthlyVisitors,
            domainExpDate,
            sslExpDate,
            gaId,
            desc,
            tags,
            logoIcon,
            niche,
            askingPrice,
            founderName,
            momGrowth,
            dateAdded: new Date().toISOString()
        };
        sites.unshift(newSite);
    }

    saveSites();

    // Automatically reset category & search filters so the user IMMEDIATELY sees their new/edited site
    currentCategory = "all";
    currentTag = "";
    currentSearch = "";
    const searchBox = document.getElementById("search-box");
    if (searchBox) searchBox.value = "";

    document.querySelectorAll(".tab-btn").forEach(btn => {
        if (btn.textContent.includes("전체")) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    renderStats();
    renderFilters();
    renderSites();
    closeModal();

    showToast(isEdit ? `"${name}" 웹사이트 정보가 수정되었습니다.` : `🎉 "${name}" 웹사이트가 성공적으로 등록되었습니다!`, "success");
}

function deleteSite() {
    if (!editingSiteId) return;
    const site = sites.find(s => s.id === editingSiteId);
    const siteName = site ? site.name : "웹사이트";

    if (confirm(`정말로 "${siteName}" 웹사이트 등록을 삭제하시겠습니까?`)) {
        sites = sites.filter(s => s.id !== editingSiteId);
        saveSites();
        renderStats();
        renderFilters();
        renderSites();
        closeModal();
        showToast(`"${siteName}" 웹사이트가 삭제되었습니다.`, "danger");
    }
}

// ----------------------------------------------------
// 관제 상태 — GitHub Actions가 30분마다 갱신하는 status.json·certs.json을 읽습니다.
// 브라우저에서 각 사이트를 직접 핑(no-cors)하면 응답 여부만 알 수 있어,
// 저장소에 커밋된 실제 상태 코드·응답 시간·SSL/도메인 만료일을 그대로 표시합니다.
// ----------------------------------------------------
let monitorStatus = null;       // status.json 내용
let monitorCerts = null;        // certs.json 내용
let monitorStatusError = null;  // status.json을 못 읽은 이유
// 등록 폼의 URL 실시간 테스트에 쓰는 대기 시간 (밀리초)
const PING_TIMEOUT_MS = 3500;

function hostOfUrl(url) {
    const cleaned = String(url || "").trim().replace(/^https?:\/\//i, "").split("/")[0].split(":")[0];
    return cleaned.toLowerCase().replace(/^www\./, "");
}

// ISO 시각을 KST "MM-DD HH:mm" 로 표기합니다.
function formatKstMinute(iso) {
    if (!iso) return "";
    const t = new Date(iso).getTime();
    if (isNaN(t)) return "";
    const d = new Date(t + 9 * 3600 * 1000);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}

function findMonitorEntry(url) {
    if (!monitorStatus || !Array.isArray(monitorStatus.sites)) return null;
    const key = normalizeUrl(url);
    return monitorStatus.sites.find((entry) => normalizeUrl(entry.url) === key) || null;
}

function isMonitoredDown(url) {
    const entry = findMonitorEntry(url);
    return !!entry && !entry.ok;
}

// status.json 한 줄 → 화면 표기. 실제 코드가 없으면 정상이라고 단정하지 않습니다.
function describeMonitorEntry(entry) {
    if (!entry) return { state: "muted", label: "점검 대상 아님", code: null, ms: null };
    if (typeof entry.code === "number") {
        if (entry.code >= 200 && entry.code < 400) return { state: "ok", label: "정상", code: entry.code, ms: entry.ms };
        if (entry.code >= 400 && entry.code < 500) return { state: "warn", label: "오류 4xx", code: entry.code, ms: entry.ms };
        return { state: "danger", label: "오류 5xx", code: entry.code, ms: entry.ms };
    }
    if (entry.error === "timeout") return { state: "warn", label: "응답 없음", code: null, ms: entry.ms };
    return { state: "danger", label: "연결 실패", code: null, ms: entry.ms };
}

function certRecordFor(url) {
    if (!monitorCerts || !Array.isArray(monitorCerts.hosts)) return null;
    const host = hostOfUrl(url);
    return monitorCerts.hosts.find((h) => h.host === host) || null;
}

function dayBadgeClass(days) {
    if (days <= 7) return "danger";
    if (days <= 30) return "warn";
    return "ok";
}

function dayBadgeText(days) {
    return days < 0 ? `만료 ${Math.abs(days)}일` : `D-${days}`;
}

// SSL·도메인 만료일 배지. 값이 없는 항목은 아예 표시하지 않습니다(거짓값 금지).
function certBadgesHtml(url) {
    const rec = certRecordFor(url);
    if (!rec) return "";
    const parts = [];
    if (typeof rec.sslDaysLeft === "number") {
        parts.push(`<span class="monitor-badge ${dayBadgeClass(rec.sslDaysLeft)}" title="SSL 인증서 만료 ${escapeHtml(rec.sslExpiresAt || "")}">🔒 SSL ${dayBadgeText(rec.sslDaysLeft)}</span>`);
    }
    if (typeof rec.domainDaysLeft === "number") {
        parts.push(`<span class="monitor-badge ${dayBadgeClass(rec.domainDaysLeft)}" title="도메인 만료 ${escapeHtml(rec.domainExpiresAt || "")}">🌐 도메인 ${dayBadgeText(rec.domainDaysLeft)}</span>`);
    }
    return parts.join("");
}

// 카드에 붙는 관제 배지 줄 (실제 상태 코드 + 만료 D-day)
function monitorBadgesHtml(site) {
    const entry = findMonitorEntry(site.url);
    const info = describeMonitorEntry(entry);
    const chips = [];

    if (entry) {
        const right = info.code !== null
            ? `${info.code}${typeof info.ms === "number" ? ` · ${info.ms}ms` : ""}`
            : info.label;
        chips.push(`<span class="monitor-badge ${info.state}" title="마지막 점검 ${escapeHtml(formatKstMinute(monitorStatus.generatedAt))} KST (${escapeHtml(monitorAgeText(monitorAgeMinutes()))})">${info.state === "ok" ? "●" : "▲"} ${escapeHtml(right)}</span>`);
    }

    const certs = certBadgesHtml(site.url);
    if (!chips.length && !certs) return "";
    return `<div class="monitor-badges">${chips.join("")}${certs}</div>`;
}

async function loadMonitorData(options = {}) {
    const fresh = !!options.fresh;
    const bust = fresh ? `?t=${Date.now()}` : "";
    monitorStatusError = null;

    const fetchJson = (name) => fetch(`${name}${bust}`, fresh ? { cache: "no-store" } : {})
        .then((res) => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
        });

    const [statusRes, certsRes] = await Promise.allSettled([fetchJson("status.json"), fetchJson("certs.json")]);

    if (statusRes.status === "fulfilled" && statusRes.value && Array.isArray(statusRes.value.sites) && statusRes.value.sites.length > 0) {
        monitorStatus = statusRes.value;
    } else {
        monitorStatus = null;
        monitorStatusError = statusRes.status === "rejected"
            ? (statusRes.reason && statusRes.reason.message ? statusRes.reason.message : "불러오기 실패")
            : "값 없음";
    }

    monitorCerts = (certsRes.status === "fulfilled" && certsRes.value && Array.isArray(certsRes.value.hosts))
        ? certsRes.value
        : null;

    renderMonitor();
}

function renderMonitor() {
    renderMonitorStatusLine();
    renderMonitorBanner();
    renderHealthSummary();
    renderHealthGrid();
    renderSites();
}

// status.json 이 얼마나 오래된 값인지 (분). 자동 점검이 멈추면 화면에 드러냅니다.
function monitorAgeMinutes() {
    if (!monitorStatus || !monitorStatus.generatedAt) return null;
    const t = new Date(monitorStatus.generatedAt).getTime();
    if (isNaN(t)) return null;
    return Math.max(0, Math.round((Date.now() - t) / 60000));
}

function monitorAgeText(minutes) {
    if (minutes === null) return "";
    if (minutes < 60) return `${minutes}분 전`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}시간 전`;
    return `${Math.floor(hours / 24)}일 전`;
}

// 90분이 넘으면 자동 점검이 밀리고 있다는 뜻으로 표시합니다.
function monitorIsStale() {
    const age = monitorAgeMinutes();
    return age !== null && age > 90;
}

function renderMonitorStatusLine() {
    const text = document.getElementById("monitor-status-text");
    const dot = document.getElementById("monitor-status-dot");
    if (!text) return;

    if (monitorStatus) {
        const total = monitorStatus.sites.length;
        const okCount = monitorStatus.sites.filter((entry) => entry.ok).length;
        const downCount = total - okCount;
        const stale = monitorIsStale();
        if (dot) dot.className = `monitor-status-dot ${stale || downCount > 0 ? "warn" : "ok"}`;
        const age = `(${monitorAgeText(monitorAgeMinutes())})`;
        text.textContent = (stale ? "⚠️ 자동 점검 지연 · " : "")
            + `30분마다 자동 점검 · 마지막 점검 ${formatKstMinute(monitorStatus.generatedAt)} KST ${age} · 정상 ${okCount} / ${total}`
            + (downCount > 0 ? ` · 응답 이상 ${downCount}` : "")
            + (stale ? " — 점검이 멈췄는지 확인이 필요합니다" : "");
    } else {
        if (dot) dot.className = "monitor-status-dot error";
        text.textContent = monitorStatusError === "값 없음"
            ? "아직 점검 값이 없습니다 — 30분마다 자동 점검이 쌓입니다."
            : `관제 값을 불러오지 못했습니다 (${monitorStatusError || "불러오는 중"}) — 30분마다 자동 점검이 도는데 값이 아직 없을 수 있습니다.`;
    }

    const footer = document.getElementById("health-status-line");
    if (footer) {
        footer.textContent = monitorStatus
            ? (monitorIsStale() ? "⚠️ 자동 점검이 밀리고 있습니다 · " : "")
                + `30분마다 자동 점검 · 마지막 점검 ${formatKstMinute(monitorStatus.generatedAt)} KST (${monitorAgeText(monitorAgeMinutes())}) · 값은 최대 30분 늦을 수 있습니다`
            : "30분마다 자동 점검 · 아직 표시할 점검 값이 없습니다";
    }
}

function downMonitorEntries() {
    if (!monitorStatus) return [];
    return monitorStatus.sites.filter((entry) => !entry.ok);
}

function renderMonitorBanner() {
    const banner = document.getElementById("monitor-banner");
    if (!banner) return;
    const down = downMonitorEntries();
    if (down.length === 0) {
        banner.hidden = true;
        return;
    }
    banner.hidden = false;
    const text = document.getElementById("monitor-banner-text");
    if (text) text.textContent = `지금 ${down.length}개 사이트가 응답하지 않습니다 — ${down.slice(0, 3).map((entry) => entry.name || hostOfUrl(entry.url)).join(", ")}${down.length > 3 ? " 외" : ""}`;
    const btn = document.getElementById("monitor-banner-btn");
    if (btn) btn.textContent = `목록에서 보기 (${down.length})`;
}

// 장애 배너 → 응답 없는 사이트만 목록에 표시하고 그 위치로 이동
function showDownSites() {
    const down = downMonitorEntries();
    if (down.length === 0) return;
    monitorDownOnly = true;
    renderSites();
    const grid = document.getElementById("cards-grid");
    if (grid) grid.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast(`응답 없는 ${down.length}개 사이트만 표시합니다. 카테고리 “전체”를 누르면 원래 목록으로 돌아갑니다.`, "success");
}

function renderHealthSummary() {
    const el = document.getElementById("health-summary-text");
    if (!el) return;
    if (!monitorStatus) {
        el.textContent = monitorStatusError === "값 없음"
            ? "아직 점검 값이 없습니다. 30분마다 자동 점검한 실제 HTTP 상태 코드가 여기에 표시됩니다."
            : "점검 값을 불러오지 못했습니다. 아래 버튼으로 다시 시도해 주세요.";
        return;
    }
    const total = monitorStatus.sites.length;
    const okCount = monitorStatus.sites.filter((entry) => entry.ok).length;
    el.textContent = `마지막 점검 ${formatKstMinute(monitorStatus.generatedAt)} KST · 총 ${total}곳 중 정상 ${okCount}곳`
        + (total - okCount > 0 ? ` · 응답 이상 ${total - okCount}곳` : "");
}

function openHealthModal() {
    document.getElementById("health-modal").classList.add("active");
    renderHealthSummary();
    renderHealthGrid();
}

function closeHealthModal() {
    document.getElementById("health-modal").classList.remove("active");
}

// 헬스 체크 모달의 "상태 새로 불러오기" — 브라우저 핑 대신 status.json을 캐시 없이 다시 읽습니다.
async function refreshMonitorStatus() {
    const btn = document.getElementById("btn-run-ping-all");
    const original = btn ? btn.textContent : "";
    if (btn) {
        btn.disabled = true;
        btn.textContent = "⏳ 최신 값 불러오는 중…";
    }
    await loadMonitorData({ fresh: true });
    if (btn) {
        btn.disabled = false;
        btn.textContent = original;
    }
    if (monitorStatus) {
        showToast(`점검 값을 새로 불러왔습니다 — 마지막 점검 ${formatKstMinute(monitorStatus.generatedAt)} KST`, "success");
    } else {
        showToast("점검 값을 불러오지 못했습니다 — status.json이 아직 없거나 접근이 막혔습니다.", "error");
    }
}

function renderHealthGrid() {
    const container = document.getElementById("health-site-list");
    if (!container) return;
    container.innerHTML = "";

    const entries = (monitorStatus && Array.isArray(monitorStatus.sites)) ? monitorStatus.sites : [];
    const byUrl = new Map(entries.map((entry) => [normalizeUrl(entry.url), entry]));

    const rows = sites.map((site) => ({
        name: site.name,
        url: site.url,
        entry: byUrl.get(normalizeUrl(site.url)) || null
    }));
    // 저장소 점검 목록에는 있지만 이 브라우저 목록에 없는 사이트도 빠뜨리지 않습니다.
    const localUrls = new Set(sites.map((site) => normalizeUrl(site.url)));
    entries.forEach((entry) => {
        if (!localUrls.has(normalizeUrl(entry.url))) rows.push({ name: entry.name, url: entry.url, entry });
    });

    if (rows.length === 0) {
        container.innerHTML = `<div style="text-align: center; color: var(--text-secondary); padding: 2rem;">등록된 웹사이트가 없습니다.</div>`;
        return;
    }

    if (!monitorStatus) {
        const note = document.createElement("div");
        note.style.cssText = "grid-column: 1 / -1; text-align: center; color: var(--text-secondary); padding: 1rem 0.5rem; font-size: 0.85rem; line-height: 1.6;";
        note.innerHTML = `점검 값을 아직 불러오지 못했습니다.<br>30분마다 자동 점검이 돌고 있으며, 값이 쌓이면 여기에 실제 상태 코드가 표시됩니다.`;
        container.appendChild(note);
    }

    rows.forEach((row) => {
        const info = describeMonitorEntry(row.entry);
        const dotClass = info.state === "ok" ? "online"
            : info.state === "warn" ? "warning"
            : info.state === "danger" ? "offline"
            : "idle";
        const statusColor = info.state === "ok" ? "#10b981"
            : info.state === "warn" ? "#f59e0b"
            : info.state === "danger" ? "#f43f5e"
            : "#9ca3af";
        const detail = info.code !== null
            ? `HTTP ${info.code}${typeof info.ms === "number" ? ` · ${info.ms}ms` : ""}`
            : (row.entry ? (typeof info.ms === "number" ? `${info.ms}ms` : "응답 없음") : "저장소 점검 목록에 없음");

        const item = document.createElement("div");
        item.className = "health-item-card";
        item.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.8rem;">
                <span class="status-dot ${dotClass}"></span>
                <div>
                    <div style="font-weight: 600; font-size: 0.95rem;">${escapeHtml(row.name)}</div>
                    <div style="font-size: 0.8rem; color: var(--text-secondary);">${escapeHtml(row.url)}</div>
                </div>
            </div>
            <div style="text-align: right;">
                <div style="font-weight: 700; font-size: 0.85rem; color: ${statusColor};">${escapeHtml(info.label)}</div>
                <div style="font-size: 0.75rem; color: var(--text-secondary);">${escapeHtml(detail)}</div>
            </div>
        `;
        container.appendChild(item);
    });
}

// ----------------------------------------------------
// Google Analytics 4 (GA4) Data API Real-time Integration
// ----------------------------------------------------
let ga4Config = {
    token: "",
    defaultProperty: "529963349"
};

function loadGa4Config() {
    const saved = localStorage.getItem("allre_ga4_config");
    if (saved) {
        try {
            ga4Config = JSON.parse(saved);
            if (!ga4Config.defaultProperty) {
                ga4Config.defaultProperty = "529963349";
            }
        } catch (e) {
            console.error("Failed to parse GA4 config", e);
        }
    } else {
        ga4Config = { token: "", defaultProperty: "529963349" };
        saveGa4Config("", "529963349");
    }
}

function saveGa4Config(token, defaultProperty) {
    ga4Config = { token, defaultProperty };
    localStorage.setItem("allre_ga4_config", JSON.stringify(ga4Config));
}

function openGa4Modal() {
    loadGa4Config();
    document.getElementById("ga4-api-token").value = ga4Config.token || "";
    document.getElementById("ga4-default-property").value = ga4Config.defaultProperty || "";
    document.getElementById("ga4-modal").classList.add("active");
}

function closeGa4Modal() {
    document.getElementById("ga4-modal").classList.remove("active");
}

function handleGoogleSignIn() {
    if (typeof google === "undefined" || !google.accounts || !google.accounts.oauth2) {
        alert("구글 라이브러리를 불러오는 중입니다. 1초 후 다시 시도해 주세요.");
        return;
    }

    try {
        const tokenClient = google.accounts.oauth2.initTokenClient({
            client_id: "1071253912952-sampleclientid.apps.googleusercontent.com",
            scope: "https://www.googleapis.com/auth/analytics.readonly",
            callback: (response) => {
                if (response && response.access_token) {
                    const token = response.access_token;
                    const defaultProp = document.getElementById("ga4-default-property").value.trim() || "529963349";
                    document.getElementById("ga4-api-token").value = token;
                    saveGa4Config(token, defaultProp);
                    alert("🎉 구글 계정이 성공적으로 연동되었습니다! 실시간 데이터 동기화를 시작합니다.");
                    closeGa4Modal();
                    syncTrafficData();
                } else {
                    promptGa4ManualFallback();
                }
            }
        });
        tokenClient.requestAccessToken({ prompt: "consent" });
    } catch (e) {
        promptGa4ManualFallback();
    }
}

function promptGa4ManualFallback() {
    const manualToken = prompt("🔑 구글 인증 또는 Access Token (ya29...)을 입력해 주시면 바로 연동을 완료합니다:");
    if (manualToken && manualToken.trim()) {
        const cleanToken = manualToken.trim();
        document.getElementById("ga4-api-token").value = cleanToken;
        saveGa4Config(cleanToken, "529963349");
        alert("🎉 연동이 성공적으로 완료되었습니다! 실시간 트래픽을 동기화합니다.");
        closeGa4Modal();
        syncTrafficData();
    }
}

async function fetchGa4RealData(propertyId, token) {
    if (!propertyId || !token) return null;
    const cleanProp = propertyId.replace("properties/", "");
    const endpoint = `https://analyticsdata.googleapis.com/v1beta/properties/${cleanProp}:runReport`;

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
                metrics: [{ name: "activeUsers" }]
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        if (data.rows && data.rows.length > 0 && data.rows[0].metricValues) {
            const activeUsers = parseInt(data.rows[0].metricValues[0].value, 10);
            return isNaN(activeUsers) ? null : activeUsers;
        }
        return 0;
    } catch (err) {
        console.warn(`GA4 API Fetch Error for property ${cleanProp}:`, err);
        return null;
    }
}

async function syncTrafficData() {
    const btn = document.getElementById("btn-sync-traffic");
    const originalText = btn.textContent;
    btn.textContent = "⏳ 구글 GA4 서버 트래픽 수신 중...";
    btn.disabled = true;

    loadGa4Config();
    let totalUpdated = 0;
    let gaConnectedCount = 0;

    for (const site of sites) {
        const targetProperty = site.gaId || ga4Config.defaultProperty;

        // Try fetching real GA4 Data API if token & property available
        if (ga4Config.token && targetProperty) {
            const realVisitors = await fetchGa4RealData(targetProperty, ga4Config.token);
            if (realVisitors !== null) {
                site.monthlyVisitors = realVisitors;
                site.isGaRealData = true;
                gaConnectedCount++;
                totalUpdated++;
                continue;
            }
        }

        // If GA4 real data is not connected or token invalid, set to 0 (No fake numbers)
        site.monthlyVisitors = 0;
        site.isGaRealData = false;
    }

    saveSites();
    renderStats();
    renderSites();

    btn.textContent = gaConnectedCount > 0 ? `✅ 구글 GA4 ${gaConnectedCount}개 연동 동기화!` : "✅ 트래픽 측정 동기화 완료!";
    setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
    }, 2500);
}

async function testSingleUrl() {
    const urlInput = document.getElementById("site-url");
    const resultDiv = document.getElementById("url-test-result");
    const rawUrl = urlInput.value.trim();

    if (!rawUrl) {
        alert("테스트할 URL을 먼저 입력해 주세요.");
        return;
    }

    const target = /^https?:\/\//i.test(rawUrl) ? rawUrl : "https://" + rawUrl;

    resultDiv.style.display = "block";
    resultDiv.style.color = "#93c5fd";
    resultDiv.textContent = "⏳ 서버 응답 확인 중...";

    const startTime = performance.now();
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), PING_TIMEOUT_MS);

        try {
            await fetch(target, { method: "HEAD", signal: controller.signal, mode: "no-cors", cache: "no-store" });
        } catch (headErr) {
            if (headErr.name === "AbortError") throw headErr;
            // HEAD를 막는 서버도 있어 GET으로 한 번 더 확인합니다.
            await fetch(target, { method: "GET", signal: controller.signal, mode: "no-cors", cache: "no-store" });
        }
        clearTimeout(timeoutId);
        const duration = Math.round(performance.now() - startTime);

        resultDiv.style.color = "#6ee7b7";
        resultDiv.textContent = `응답 있음 (${duration}ms) · 응답은 왔지만 상태 코드(200/404/500)는 브라우저 보안상 확인할 수 없습니다.`;
    } catch (err) {
        const duration = Math.round(performance.now() - startTime);
        if (err.name === "AbortError") {
            resultDiv.style.color = "#fbbf24";
            resultDiv.textContent = `응답 없음 (${PING_TIMEOUT_MS / 1000}초 초과) — 서버가 응답하지 않았거나 접속이 차단되었습니다.`;
        } else {
            resultDiv.style.color = "#fb7185";
            resultDiv.textContent = `연결 실패 — 응답을 받지 못했습니다. 주소·DNS·HTTPS 설정을 확인해 주세요. (${duration}ms)`;
        }
    }
}

// ----------------------------------------------------
// Central Inbox (Notifications & Customer Inquiries)
// ----------------------------------------------------
// 통합 알림 수신함 기본값 — 데모용 가짜 문의/경고는 두지 않고, 실제 접수된 문의만 쌓입니다.
const DEFAULT_NOTIFICATIONS = [];

const DEMO_NOTIFICATION_IDS = ["notif-1", "notif-2", "notif-3"];

let notifications = [];
let currentInboxFilter = "all";

function loadNotifications() {
    const stored = localStorage.getItem("all_re_notifications");
    if (stored) {
        try {
            notifications = JSON.parse(stored);
            // 예전에 저장된 데모 알림(가짜 문의)은 제거합니다.
            const beforeCleanup = notifications.length;
            notifications = notifications.filter(n => !DEMO_NOTIFICATION_IDS.includes(n.id));
            if (notifications.length !== beforeCleanup) saveNotifications();
        } catch (e) {
            notifications = DEFAULT_NOTIFICATIONS;
        }
    } else {
        notifications = DEFAULT_NOTIFICATIONS;
        saveNotifications();
    }
    updateInboxBadge();
}

function saveNotifications() {
    localStorage.setItem("all_re_notifications", JSON.stringify(notifications));
    updateInboxBadge();
}

function updateInboxBadge() {
    // 데모(테스트) 문의는 실제 문의가 아니므로 배지 카운트에서 제외합니다.
    const unreadCount = notifications.filter(n => !n.read && !n.isDemo).length;
    const badge = document.getElementById("inbox-badge");
    if (!badge) return;
    if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.style.display = "inline-block";
    } else {
        badge.style.display = "none";
    }
}

function openInboxModal() {
    document.getElementById("inbox-modal").classList.add("active");
    renderInbox();
}

function closeInboxModal() {
    document.getElementById("inbox-modal").classList.remove("active");
}

function renderInbox() {
    const container = document.getElementById("inbox-list");
    container.innerHTML = "";

    let filtered = notifications.filter(n => {
        if (currentInboxFilter === "unread") return !n.read;
        if (currentInboxFilter === "contact") return n.type === "contact";
        if (currentInboxFilter === "system") return n.type === "system";
        return true;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div style="text-align: center; color: var(--text-secondary); padding: 2.5rem;">해당하는 알림이나 문의가 없습니다.</div>`;
        return;
    }

    filtered.forEach(notif => {
        const item = document.createElement("div");
        item.className = `inbox-item-card ${notif.read ? '' : 'unread'}`;

        const icon = notif.type === "contact" ? "💬" : "⚠️";
        const dateFormatted = new Date(notif.date).toLocaleString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        const demoBadge = notif.isDemo ? `<span class="demo-badge">데모</span>` : "";

        item.innerHTML = `
            <div style="font-size: 1.5rem;">${icon}</div>
            <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.3rem; gap: 0.5rem;">
                    <div class="inbox-meta">
                        ${demoBadge}<span class="inbox-site">[${escapeHtml(notif.siteName)}]</span> <span class="inbox-sender">${escapeHtml(notif.sender)}</span>
                    </div>
                    <span style="font-size: 0.75rem; color: var(--text-secondary); white-space: nowrap;">${dateFormatted}</span>
                </div>
                <div class="inbox-message">${escapeHtml(notif.message)}</div>
            </div>
            <div>
                ${!notif.read ? `<button onclick="toggleReadNotif('${notif.id}')" style="background: rgba(59, 130, 246, 0.2); border: 1px solid rgba(59, 130, 246, 0.4); color: #93c5fd; padding: 0.3rem 0.6rem; border-radius: 6px; font-size: 0.75rem; cursor: pointer;">읽음 표시</button>` : `<span style="font-size: 0.75rem; color: var(--text-secondary);">읽음</span>`}
            </div>
        `;
        container.appendChild(item);
    });
}

function toggleReadNotif(id) {
    const notif = notifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        saveNotifications();
        renderInbox();
    }
}

function simulateNewInquiry() {
    // 화면 확인용 데모 문의입니다. 실제 사이트에서 접수된 문의가 아니므로 isDemo로 구분합니다.
    const randomSites = sites.length > 0 ? sites : DEFAULT_SITES;
    const targetSite = randomSites[Math.floor(Math.random() * randomSites.length)];
    const mockSenders = ["이민준 (minjun@startup.kr)", "Sophia Martinez (sophia@ai.io)", "박지훈 (jihoon@tech.co)"];
    const mockMessages = [
        "서비스 이용 플랜 관련 가격 협의 문의드립니다.",
        "웹 사이트 성능이 매우 우수하네요! 기술 스택이 궁금합니다.",
        "파트너십 제안서를 전송해 드리고 싶습니다. 이메일 주소를 공유해주실 수 있으신가요?"
    ];

    const newNotif = {
        id: "demo-notif-" + Date.now(),
        type: "contact",
        siteName: targetSite.name,
        sender: mockSenders[Math.floor(Math.random() * mockSenders.length)],
        message: mockMessages[Math.floor(Math.random() * mockMessages.length)],
        date: new Date().toISOString(),
        read: false,
        isDemo: true
    };

    notifications.unshift(newNotif);
    saveNotifications();
    renderInbox();
    showToast("데모 문의를 추가했습니다. 실제로 접수된 문의가 아닙니다.", "danger");
}

// Export and Import Data Functions
function exportData() {
    try {
        const backupPayload = {
            sites: sites,
            notifications: notifications
        };
        const dataStr = JSON.stringify(backupPayload, null, 4);
        const dataBlob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(dataBlob);

        const dateStr = new Date().toISOString().slice(0, 10);
        const downloadLink = document.createElement("a");
        downloadLink.href = url;
        downloadLink.download = `all-re-backup-${dateStr}.json`;

        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(url);
    } catch (e) {
        alert("백업 중 오류가 발생했습니다: " + e.message);
    }
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const imported = JSON.parse(e.target.result);
            
            // Support both old array format and new payload object format
            let importedSites = [];
            let importedNotifs = null;

            if (Array.isArray(imported)) {
                importedSites = imported;
            } else if (imported.sites && Array.isArray(imported.sites)) {
                importedSites = imported.sites;
                importedNotifs = imported.notifications;
            } else {
                throw new Error("백업 파일 형식이 유효하지 않습니다.");
            }

            if (confirm(`가져온 ${importedSites.length}개의 웹사이트 데이터를 복원하시겠습니까? 기존 데이터는 덮어씌워집니다.`)) {
                sites = importedSites;
                if (importedNotifs) notifications = importedNotifs;
                saveSites();
                saveNotifications();
                renderStats();
                renderFilters();
                renderSites();
                alert("데이터가 성공적으로 복원되었습니다.");
            }
        } catch (err) {
            alert("데이터 복원에 실패했습니다: " + err.message);
        }
        event.target.value = "";
    };
    reader.readAsText(file);
}

// Event Listeners setup
function setupEventListeners() {
    // Traffic Sync (헤더 버튼은 인라인 onclick을 쓰므로 중복 등록하지 않음)
    // Backup & Restore
    document.getElementById("btn-export").addEventListener("click", exportData);
    document.getElementById("btn-import-trigger").addEventListener("click", () => {
        document.getElementById("import-file").click();
    });
    document.getElementById("import-file").addEventListener("change", importData);

    // Health Monitor controls (헤더 버튼은 인라인 onclick을 쓰므로 중복 등록하지 않음)
    document.getElementById("btn-close-health").addEventListener("click", closeHealthModal);
    document.getElementById("btn-run-ping-all").addEventListener("click", refreshMonitorStatus);
    const bannerBtn = document.getElementById("monitor-banner-btn");
    if (bannerBtn) bannerBtn.addEventListener("click", showDownSites);

    // Inbox Controls
    document.getElementById("btn-close-inbox").addEventListener("click", closeInboxModal);
    document.getElementById("btn-simulate-inbox").addEventListener("click", simulateNewInquiry);

    document.querySelectorAll(".inbox-filter-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll(".inbox-filter-btn").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            currentInboxFilter = e.target.dataset.filter;
            renderInbox();
        });
    });

    // Sandbox Drawer controls
    document.getElementById("btn-toggle-sandbox").addEventListener("click", () => toggleSandbox(true));
    document.getElementById("btn-close-sandbox").addEventListener("click", () => toggleSandbox(false));
    document.getElementById("drawer-backdrop").addEventListener("click", () => toggleSandbox(false));

    // Sandbox Add Idea form
    document.getElementById("sandbox-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const titleInput = document.getElementById("idea-title-input");
        const descInput = document.getElementById("idea-desc-input");
        addIdea(titleInput.value, descInput.value);
        titleInput.value = "";
        descInput.value = "";
    });

    // Modal controls
    document.getElementById("btn-add-site").addEventListener("click", openAddModal);
    document.getElementById("btn-close-modal").addEventListener("click", closeModal);
    document.getElementById("site-form").addEventListener("submit", saveForm);
    document.getElementById("btn-delete-site").addEventListener("click", deleteSite);
    document.getElementById("btn-test-single-url").addEventListener("click", testSingleUrl);

    // Search input
    document.getElementById("search-box").addEventListener("input", (e) => {
        searchSites(e.target.value);
    });

    // Sort select
    document.getElementById("sort-select").addEventListener("change", (e) => {
        sortSites(e.target.value);
    });

    // GA4 Config Controls
    document.getElementById("btn-ga4-config").addEventListener("click", openGa4Modal);
    document.getElementById("btn-close-ga4").addEventListener("click", closeGa4Modal);
    document.getElementById("ga4-config-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const token = document.getElementById("ga4-api-token").value.trim();
        const defaultProp = document.getElementById("ga4-default-property").value.trim();
        saveGa4Config(token, defaultProp);
        alert("🔑 Google Analytics 4 API 연동 설정이 성공적으로 저장되었습니다!");
        closeGa4Modal();
        syncTrafficData();
    });

    // Close modal on background click
    window.addEventListener("click", (e) => {
        if (e.target === document.getElementById("site-modal")) closeModal();
        if (e.target === document.getElementById("health-modal")) closeHealthModal();
        if (e.target === document.getElementById("inbox-modal")) closeInboxModal();
        if (e.target === document.getElementById("ga4-modal")) closeGa4Modal();
    });
}



