window.PIXELDEX_DATA = {
  games: [
    {
      id: "cyberpunk-2077",
      name: "사이버펑크 2077",
      englishName: "Cyberpunk 2077",
      status: "playing",
      cover: "assets/cyberpunk-2077-drawn-cover.png",
      coverIsPixelArt: true,
      theme: "cyber"
    },
    {
      id: "gta-vi",
      name: "GTAVI",
      englishName: "Grand Theft Auto VI",
      status: "playing",
      cover: "assets/gta-vi-pixel-cover.png",
      coverIsPixelArt: true,
      theme: "gta"
    },
    {
      id: "crimson-desert",
      name: "붉은사막",
      englishName: "Crimson Desert",
      status: "playing",
      cover: "assets/crimson-desert-pixel-cover.png",
      coverIsPixelArt: true,
      theme: "crimson"
    }
  ],
  categories: [
    { id: "cyber-firearms", gameId: "cyberpunk-2077", name: "총기", description: "나이트 시티에서 발견한 총기", art: "assets/sprites/neon-weapons.png", theme: "cyber" },
    { id: "cyber-handguns", gameId: "cyberpunk-2077", parentId: "cyber-firearms", name: "핸드건", description: "휴대용 권총과 기관권총", art: "assets/sprites/lumen-9.png", theme: "cyber" },
    { id: "cyber-smgs", gameId: "cyberpunk-2077", parentId: "cyber-firearms", name: "서브머신건", description: "파워·테크·스마트 기관단총", art: "assets/sprites/militech-saratoga-256.png", theme: "cyber" },
    { id: "cyber-rifles", gameId: "cyberpunk-2077", parentId: "cyber-firearms", name: "라이플", description: "어썰트·프리시전·스나이퍼 라이플", art: "assets/sprites/nokota-copperhead-256.png", theme: "cyber" },
    { id: "cyber-shotguns", gameId: "cyberpunk-2077", parentId: "cyber-firearms", name: "샷건", description: "일반 샷건과 더블 배럴 샷건", art: "assets/sprites/budget-arms-carnage-256.png", theme: "cyber" },
    { id: "cyber-machine-guns", gameId: "cyberpunk-2077", parentId: "cyber-firearms", name: "머신건", description: "라이트 머신 건과 헤비 머신 건", art: "assets/sprites/constitutional-defender-256.png", theme: "cyber" },
    { id: "cyber-melee", gameId: "cyberpunk-2077", name: "근접 무기", description: "나이트 시티의 근접 장비", art: "assets/sprites/crowbar-256.png", theme: "cyber" },
    { id: "cyber-tarot", gameId: "cyberpunk-2077", name: "타로 그라피티", description: "나이트 시티와 도그타운 곳곳의 타로 카드 벽화 및 관련 보상", art: "assets/sprites/cyber-tarot-major-fool-256.png", theme: "cyber" },
    { id: "cyber-clothing", gameId: "cyberpunk-2077", name: "의상 수집", description: "퀘스트·의류 상점·보상 상자에서 수집하는 특별 의상", art: "assets/sprites/cyber-iconic-clothing-johnny-samurai-jacket-256.png", theme: "cyber" },
    { id: "cyber-cyberware-style", gameId: "cyberpunk-2077", name: "사이버웨어 외형", description: "글램닥에서 수집하는 팔 사이버웨어 외형", art: "assets/sprites/cyber-glamdoc-arasaka-mantis-blades-256.png", theme: "cyber" },
    { id: "cyber-iconic-cyberware", gameId: "cyberpunk-2077", name: "아이코닉 사이버웨어", description: "고유 효과와 획득 경로를 가진 특별 사이버웨어", art: "assets/sprites/cyber-iconic-cyberware-cockatrice-256.png", theme: "cyber" },
    { id: "cyber-iconic-weapon-mods", gameId: "cyberpunk-2077", name: "아이코닉 무기 개조 부품", description: "퀘스트와 특수 제작으로 획득하는 고유 무기 개조 부품", art: "assets/sprites/cyber-iconic-mod-firecracker-256.png", theme: "cyber" },
    { id: "cyber-iconic-quickhacks", gameId: "cyberpunk-2077", name: "아이코닉 퀵핵", description: "상위 단계에서 해금되는 고유 퀵핵과 제작 사양서", art: "assets/sprites/cyber-iconic-quickhack-short-circuit-256.png", theme: "cyber" },
    { id: "cyber-vehicle-paint", gameId: "cyberpunk-2077", name: "차량 도색", description: "기간 한정 이벤트로 배포된 차량 도색", art: "assets/sprites/cyber-car-paint-short-fuse-neon-256.png", theme: "cyber" },
    { id: "cyber-apartment-memorabilia", gameId: "cyberpunk-2077", name: "아파트 기념품", description: "임무와 선택으로 얻어 V의 아파트에 전시할 수 있는 기록품", art: "assets/sprites/cyber-apartment-kerry-record-player-256.png", theme: "cyber" },
    { id: "cyber-vehicles", gameId: "cyberpunk-2077", name: "차량 수집", description: "퀘스트와 탐험, 해금으로 소유 가능한 주요 개인 차량", art: "assets/sprites/cyber-autofixer-caliburn-256.png", theme: "cyber" },
    { id: "cyber-permanent-upgrades", gameId: "cyberpunk-2077", name: "영구 강화 수집품", description: "팬텀 리버티에서 한 번씩 획득할 수 있는 능력 강화와 퍽 조각", art: "assets/sprites/cyber-perk-shard-256.png", theme: "cyber" },
    { id: "cyber-blunt", gameId: "cyberpunk-2077", parentId: "cyber-melee", name: "둔기", description: "한손 둔기, 해머류, 양손 둔기", art: "assets/sprites/electric-baton-alpha-256.png", theme: "cyber" },
    { id: "cyber-blades", gameId: "cyberpunk-2077", parentId: "cyber-melee", name: "블레이드", description: "마체테, 톱날검, 카타나와 검", art: "assets/sprites/errata-256.png", theme: "cyber" },
    { id: "cyber-throwables", gameId: "cyberpunk-2077", parentId: "cyber-melee", name: "투척 무기", description: "투척 나이프와 도끼", art: "assets/sprites/agaou-256.png", theme: "cyber" },
    { id: "crimson-equipment", gameId: "crimson-desert", name: "특수 장비", description: "파이웰 곳곳에서 발견하는 무기와 방어구", art: "assets/sprites/crimson-hernandian-crown-256.png", theme: "crimson" },
    { id: "crimson-weapons", gameId: "crimson-desert", parentId: "crimson-equipment", name: "무기", description: "탐험과 전투로 얻는 특별한 무기", art: "assets/sprites/crimson-darkbringer-256.png", theme: "crimson" },
    { id: "crimson-armor", gameId: "crimson-desert", parentId: "crimson-equipment", name: "방어구", description: "지역과 보스에게서 찾는 특수 방어구", art: "assets/sprites/crimson-knight-of-carnage-plate-helm-256.png", theme: "crimson" },
    { id: "crimson-accessories", gameId: "crimson-desert", parentId: "crimson-equipment", name: "장신구", description: "탐험과 임무에서 발견하는 반지와 귀걸이, 망토", art: "assets/sprites/crimson-accessory-ring-of-lightning-256.png", theme: "crimson" },
    { id: "crimson-mount-gear", gameId: "crimson-desert", parentId: "crimson-equipment", name: "탈것 장비", description: "전설 탈것을 장식하고 능력치를 높이는 전용 장비", art: "assets/sprites/crimson-brynndor-wolf-armor-256.png", theme: "crimson" },
    { id: "crimson-abyss", gameId: "crimson-desert", name: "봉인된 어비스 유물", description: "도전 과제를 여는 숨겨진 수집품", art: "assets/sprites/crimson-sealed-hernand-abyssal-star-256.png", theme: "crimson" },
    { id: "crimson-trials", gameId: "crimson-desert", name: "시련의 정원", description: "연속 보스전 10개 조와 보상을 기록합니다.", art: "assets/sprites/crimson-garden-trial-harbingers-of-death-256.png", theme: "crimson" },
    { id: "crimson-sea-legends", gameId: "crimson-desert", name: "바다의 전설", description: "대해에서 만나는 전설 해양 생물과 도전 기록", art: "assets/sprites/crimson-sea-legend-challenge-golden-shark-256.png", theme: "crimson" },
    { id: "crimson-management", gameId: "crimson-desert", name: "시설 경영", description: "해방한 거점의 사업 시설과 성장 기록", art: "assets/sprites/crimson-managed-facility-restaurant-256.png", theme: "crimson" },
    { id: "crimson-residences", gameId: "crimson-desert", name: "거주지", description: "파이웰 곳곳의 새 집터와 건설 기록", art: "assets/sprites/crimson-residence-mushroom-house-256.png", theme: "crimson" },
    { id: "crimson-romance", gameId: "crimson-desert", name: "인연", description: "Charting the Unknown에서 만나는 주요 인연과 관계 퀘스트", art: "assets/sprites/crimson-romance-elowen-256.png", theme: "crimson" },
    { id: "crimson-dlc-stories", gameId: "crimson-desert", name: "새로운 이야기", description: "세 주인공의 DLC 후일담 이야기 진행 기록", art: "assets/sprites/crimson-dlc-story-forged-resolve-256.png", theme: "crimson" },
    { id: "crimson-dlc-quests", gameId: "crimson-desert", name: "DLC 퀘스트", description: "Charting the Unknown 세 주인공 이야기와 그레이메인·대해 퀘스트를 기록합니다.", art: "assets/sprites/crimson-dlc-quest-kliff-mapmaker-path-256.png", theme: "crimson" },
    { id: "crimson-dlc-achievements", gameId: "crimson-desert", name: "DLC 도전과제", description: "Charting the Unknown에서 추가된 도전과제 7개를 추적합니다.", art: "assets/sprites/crimson-dlc-achievement-charter-256.png", theme: "crimson" },
    { id: "crimson-supply-contracts", gameId: "crimson-desert", name: "계약·허가증", description: "공급 계약 50종과 은행 허가증 2종을 추적합니다. 공급 계약서는 사용하면 소모됩니다.", art: "assets/sprites/crimson-supply-contract-provisions-hernand-256.png", theme: "crimson" },
    { id: "crimson-animal-sightings", gameId: "crimson-desert", name: "희귀 생물 목격 기록", description: "파이웰과 대해에서 기록하는 희귀 동물·생물 목격 지식입니다.", art: "assets/sprites/crimson-animal-sighting-white-tiger-256.png", theme: "crimson" },
    { id: "crimson-ships", gameId: "crimson-desert", name: "선박", description: "항구에서 구매하거나 파견으로 건조하는 일반 선박", art: "assets/sprites/crimson-ship-large-hernand-256.png", theme: "crimson" },
    { id: "crimson-ocean-islands", gameId: "crimson-desert", name: "대해의 섬", description: "Charting the Unknown에서 탐험하는 섬과 정박지", art: "assets/sprites/crimson-ocean-island-drangar-256.png", theme: "crimson" },
    { id: "crimson-abyss-gear", gameId: "crimson-desert", parentId: "crimson-equipment", name: "어비스 기어", description: "무기와 방어구에 장착하는 특수 전투 효과", art: "assets/sprites/crimson-storms-echo-256.png", theme: "crimson" },
    { id: "crimson-bells", gameId: "crimson-desert", name: "파이웰의 종", description: "대륙 곳곳의 종을 울려 지도를 밝히는 탐험 목표", art: "assets/sprites/crimson-bell-hernand-256.png", theme: "crimson" },
    { id: "crimson-legendary-animals", gameId: "crimson-desert", name: "전설의 동물", description: "특별한 탈것과 장식품을 남기는 전설 동물", art: "assets/sprites/crimson-animal-phoenix-256.png", theme: "crimson" },
    { id: "crimson-legendary-insects", gameId: "crimson-desert", name: "전설의 곤충", description: "희귀한 전설 곤충과 발견 위치를 기록하는 수집 항목", art: "assets/sprites/crimson-golden-rhinoceros-beetle-256.png", theme: "crimson" },
    { id: "crimson-insects", gameId: "crimson-desert", name: "곤충 도감", description: "나비와 딱정벌레를 비롯한 파이웰의 곤충을 기록하는 자연 수집 항목", art: "assets/sprites/crimson-insect-monarch-256.png", theme: "crimson" },
    { id: "crimson-aquatic-mounts", gameId: "crimson-desert", name: "해양 탈것", description: "대해에서 길들이거나 발견해 등록하는 수중 탈것", art: "assets/sprites/crimson-orca-mount-256.png", theme: "crimson" },
    { id: "crimson-aquatic-life", gameId: "crimson-desert", name: "수생 생물", description: "수중 생태계 도전에 필요한 민물·바닷물 물고기와 해양 생물 지식을 기록합니다. 전설 물고기는 전설의 동물 목록에 있습니다.", art: "assets/sprites/crimson-aquatic-sailfish-256.png", theme: "crimson" },
    { id: "crimson-legendary-ships", gameId: "crimson-desert", name: "전설 선박", description: "Charting the Unknown DLC에서 도면을 모아 건조하는 특별 선박", art: "assets/sprites/crimson-phantom-ship-256.png", theme: "crimson" },
    { id: "crimson-ship-equipment", gameId: "crimson-desert", name: "선박 장비 도면", description: "탐험으로 찾아 제작하는 선박용 특수 장비와 도면", art: "assets/sprites/crimson-giant-golden-compass-sail-256.png", theme: "crimson" },
    { id: "crimson-keepsakes", gameId: "crimson-desert", name: "기념품·기록물", description: "주요 임무와 수사 과정에서 얻는 이야기성 수집품", art: "assets/sprites/crimson-shining-shai-pendant-256.png", theme: "crimson" },
    { id: "crimson-paintings", gameId: "crimson-desert", name: "그림 수집품", description: "동물화·역사화·풍경화·초상화를 작품 등급별로 기록합니다.", art: "assets/sprites/crimson-painting-masterpiece-silence-of-dawn-256.png", theme: "crimson" },
    { id: "crimson-dyes", gameId: "crimson-desert", name: "염료 색상", description: "제작하거나 상인에게서 얻는 파이웰의 염료 색상을 추적합니다.", art: "assets/sprites/crimson-dye-red-3-256.png", theme: "crimson" },
    { id: "crimson-upgrade-materials", gameId: "crimson-desert", name: "강화 재료", description: "특수 무기와 장비의 강화에 쓰이는 희귀 재료", art: "assets/sprites/crimson-leviakan-scale-256.png", theme: "crimson" },
    { id: "crimson-gatherables", gameId: "crimson-desert", name: "채집 도감", description: "약초·버섯, 광물, 고기와 목재 등 생활 도전에 필요한 자연 자원을 기록합니다.", art: "assets/sprites/crimson-gatherable-ginseng-256.png", theme: "crimson" },
    { id: "crimson-pets", gameId: "crimson-desert", name: "반려동물", description: "길들이거나 보살펴 동료로 맞이하는 동물과 외형별 수집 기록", art: "assets/sprites/crimson-pet-loafy-orange-cat-256.png", theme: "crimson" },
    { id: "crimson-pet-equipment", gameId: "crimson-desert", parentId: "crimson-equipment", name: "반려동물 장비", description: "반려동물 의상·모자와 동료 기능을 바꾸는 인장", art: "assets/sprites/crimson-pet-gear-cat-plate-helm-256.png", theme: "crimson" },
    { id: "crimson-livestock", gameId: "crimson-desert", name: "목장 가축", description: "그레이메인 야영지 목장에서 기르고 번식시킬 수 있는 가축", art: "assets/sprites/crimson-livestock-chicken-256.png", theme: "crimson" },
    { id: "crimson-animal-products", gameId: "crimson-desert", name: "동물 생산물", description: "목장과 사냥으로 얻는 동물성 재료와 생산품", art: "assets/sprites/crimson-animal-product-egg-256.png", theme: "crimson" },
    { id: "crimson-small-tools", gameId: "crimson-desert", name: "작은 도구", description: "생활 기술과 탐험에 사용하는 수집 가능한 소형 도구", art: "assets/sprites/crimson-small-tool-fine-fishing-rod-256.png", theme: "crimson" },
    { id: "crimson-marine-algae", gameId: "crimson-desert", name: "해양 조류", description: "파이웰 해안과 바다에서 발견하는 식용 해조류", art: "assets/sprites/crimson-marine-algae-laminaria-256.png", theme: "crimson" },
    { id: "crimson-century-treasures", gameId: "crimson-desert", name: "세기의 보물", description: "수집 지식에 기록되는 희귀 장식 보물", art: "assets/sprites/crimson-century-treasure-moonlit-frost-unicorn-statue-256.png", theme: "crimson" },
    { id: "crimson-household-collectibles", gameId: "crimson-desert", name: "생활 장식 수집품", description: "집을 꾸미거나 선물로 활용하는 용기와 장식품", art: "assets/sprites/crimson-home-collectible-flower-basket-256.png", theme: "crimson" },
    { id: "crimson-installables", gameId: "crimson-desert", name: "주택 설치물", description: "집과 거점 배치 모드에서 설치할 수 있는 기능성 가구·시설", art: "assets/sprites/crimson-installable-supply-storage-256.png", theme: "crimson" },
    { id: "crimson-building-manuals", gameId: "crimson-desert", name: "건축·제작 설계도", description: "주택과 시설 건설에 필요한 건축 지식·설계도 수집 기록", art: "assets/sprites/crimson-manual-shade-on-the-sands-256.png", theme: "crimson" },
    { id: "crimson-containers", gameId: "crimson-desert", name: "용기 수집품", description: "재료와 형태별로 기록하는 파이웰의 용기·식기 수집품", art: "assets/sprites/crimson-containers-glass-container-256.png", theme: "crimson" },
    { id: "crimson-ornaments", gameId: "crimson-desert", name: "장식품 수집 지식", description: "집과 거점을 꾸미는 장식품 지식 기록", art: "assets/sprites/crimson-ornaments-starcluster-light-256.png", theme: "crimson" }
  ],
  items: [
    {
      id: "slaught-o-matic", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "버짓 암즈 슬로토매틱", description: "일회용이고 재장전할 수 없지만, 위급할 때 딱입니다.",
      acquisition: {
        location: "나이트 시티의 버짓 암즈 전용 자판기. 왓슨 리틀 차이나의 애프터라이프 인근에서도 찾을 수 있습니다.",
        mission: "자유 탐색",
        guide: "전용 자판기에서 100유로달러로 구매합니다. 구매할 때 색상이 무작위로 정해집니다."
      },
      keywords: ["일회용", "재장전 불가", "기관권총", "자판기", "나이트 시티", "Slaught-o-matic"],
      rarity: "common", art: "assets/sprites/slaught-o-matic-64.png", artGridSize: 64,
      detailArt: "assets/sprites/slaught-o-matic-detail.png", showDetailArtInList: true
    },
    {
      id: "constitutional-unity", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "컨스티튜셔널 암즈 유니티", description: "중급 무기지만, 딱히 흡잡을 데는 없습니다. 사용이 간편하고, 그립감도 편안하며, 무엇보다 안정적입니다. 너무 깊이 생각하지 마세요.",
      acquisition: {
        location: "왓슨 · 산드라 도셋 구조 현장 또는 메가빌딩 H10 무기점",
        mission: "구출",
        guide: "프롤로그 뒤 산드라 도셋을 구조하는 임무에서 V가 기본 권총으로 들고 시작합니다. 일반 유니티는 메가빌딩 H10의 윌슨에게서도 구매할 수 있습니다."
      },
      keywords: ["기본형", "중저가형", "반자동", "V의 권총", "산드라 도셋", "Unity"],
      rarity: "common", art: "assets/sprites/constitutional-unity-dot.webp", artGridSize: 64,
      detailArt: "assets/sprites/constitutional-unity-detail.png", showDetailArtInList: true
    },
    {
      id: "cheetah", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "치타", description: "작고 사납습니다. 매우 사납습니다.",
      acquisition: {
        location: "도그타운 · 다미르의 진료실",
        mission: "쉬운 길은 없다",
        guide: "팬텀 리버티에서 프레드 코치의 연락을 받고 애런을 따라가세요. 진료실에서 앤지의 제안을 거절하고 대치가 벌어지는 분기에서 앤지가 남긴 치타를 회수합니다."
      },
      keywords: ["팬텀 리버티", "도그타운", "치타 무늬", "분홍색", "프레드 코치", "앤지"],
      rarity: "mythic", art: "assets/sprites/cheetah-64.png", artGridSize: 64,
      detailArt: "assets/sprites/cheetah-detail-v2.png", showDetailArtInList: true
    },
    {
      id: "her-majesty", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "여왕 폐하", description: "알렉스의 옛 보급 무기입니다. 완벽한 균형을 갖추고 있으며 신뢰할 수 있습니다. NUSA 요원이 바라는 모든 게 담겨있죠.",
      acquisition: {
        location: "도그타운 · 모스 바 아래 알렉스의 은신처",
        mission: "정신을 차리고",
        guide: "팬텀 리버티 주 임무에서 리드를 따라 은신처에 내려가세요. 알렉스와 블랙 사파이어 침투를 준비하며 잠수복 옆 탁자 위의 무기 케이스를 열면 받습니다."
      },
      keywords: ["팬텀 리버티", "알렉스", "NUSA", "유니티", "광학 위장", "블랙 사파이어"],
      rarity: "mythic", art: "assets/sprites/her-majesty-64.png", artGridSize: 64,
      detailArt: "assets/sprites/her-majesty-detail-v3.png", showDetailArtInList: true
    },
    {
      id: "constitutional-liberty", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "컨스티튜셔널 암즈 리버티", description: "화약과 자유의 냄새.",
      acquisition: {
        location: "도심 다운타운 · 골드 비치 선착장 인근",
        mission: "NCPD 신고 활동",
        guide: "선착장 빠른 이동 지점 인근의 신고 활동에서 리버티를 얻을 수 있습니다. 무기 문서에는 레벨 54 이상에서 이곳의 보상으로 5++ 티어가 나온다고 소개됩니다."
      },
      keywords: ["유니티", "긴 총열", "요리노부", "드숀", "로그", "파드레"],
      rarity: "common", art: "assets/sprites/constitutional-liberty-64.png", artGridSize: 64,
      detailArt: "assets/sprites/constitutional-liberty-detail-v2.png", showDetailArtInList: true
    },
    {
      id: "kongou", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "콩고", description: "아라사카 요리노부가 질풍노도의 시기에 소지했던 무기입니다. 아름다운 만큼 치명적입니다.",
      acquisition: {
        location: "왓슨 아라사카 워터프런트 · 콘페키 플라자 펜트하우스",
        mission: "작업",
        guide: "요리노부의 펜트하우스를 조사할 때 침대 옆 탁자를 확인하세요. 임무가 진행되어 호텔을 떠나기 전에 콩고를 챙깁니다."
      },
      keywords: ["아라사카", "요리노부", "리버티", "콘페키 플라자", "스틸 드래곤즈", "금강석"],
      rarity: "mythic", art: "assets/sprites/kongou-64.png", artGridSize: 64,
      detailArt: "assets/sprites/kongou-detail.png", showDetailArtInList: true
    },
    {
      id: "plan-b", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "플랜 B", description: "플랜 A가 실패할 수도 있으니, 언제나 대안을 준비해 둬야 합니다.",
      acquisition: {
        location: "배드랜드 동쪽 · 도시 쓰레기 매립지",
        mission: "자유 탐색",
        guide: "2막에 들어간 뒤 매립지로 돌아가 덱스터 드숀의 소지품에서 플랜 B를 찾으세요."
      },
      keywords: ["덱스터 드숀", "리버티", "타케무라", "쓰레기장", "유로달러", "이스터에그"],
      rarity: "mythic", art: "assets/sprites/plan-b-64.png", artGridSize: 64,
      detailArt: "assets/sprites/plan-b-detail-v2.png", showDetailArtInList: true
    },
    {
      id: "pride", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "프라이드", description: "어느 면을 봐도 피스톨계의 기념비적인 작품입니다.",
      acquisition: {
        location: "아라사카 타워 · 미코시 입구",
        mission: "천국의 문을 두드리다",
        guide: "녹턴 OP55N1에서 로그의 도움을 선택해 태양 엔딩 경로로 진행하세요. 미코시로 넘어가기 전 아담 스매셔와의 대치가 끝난 장소에서 로그의 권총을 회수합니다."
      },
      keywords: ["태양 루트", "엔딩 특전", "로그 아멘디아레스", "조니", "프레쥬디스", "아라사카"],
      rarity: "mythic", art: "assets/sprites/pride-64.png", artGridSize: 64,
      detailArt: "assets/sprites/pride-detail-v2.png", showDetailArtInList: true
    },
    {
      id: "seraph", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "세라프", description: "파드레가 가장 아끼는 동반자입니다. 신의 정의를 집행하는 판사이자, 배심원이자, 사형집행인 역할까지 모두 담당하고 있습니다.\n폭발성 탄환을 발사합니다.",
      acquisition: {
        location: "V의 아파트 · 아이템 보관함",
        mission: "파드레 의뢰 완료 보상",
        guide: "헤이우드에서 파드레의 의뢰를 모두 마치세요. 파드레가 보상을 남겼다는 연락을 보내면 V의 보관함에서 세라프를 꺼냅니다."
      },
      keywords: ["파드레", "의뢰 보상", "금빛 슬라이드", "수녀 문양", "리버티"],
      rarity: "mythic", art: "assets/sprites/seraph-64.png", artGridSize: 64,
      detailArt: "assets/sprites/seraph-detail.png", showDetailArtInList: true
    },
    {
      id: "militech-lexington", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "밀리테크 M-10AF 렉싱턴", description: "나이트 시티 경찰이 선호하는 밀리테크의 소형 피스톨입니다. 다잉 나이트, 렉싱턴 X-MOD2, 룩의 기반 모델이기도 합니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 · 메가빌딩 H10 무기점",
        mission: "상점 구매",
        guide: "메가빌딩 H10의 로버트 윌슨이 취급하는 기본형 렉싱턴을 상점에서 구매할 수 있습니다."
      },
      keywords: ["밀리테크", "M-10AF", "파워", "기본형", "나이트 시티 경찰", "Lexington"],
      rarity: "common", art: "assets/sprites/militech-lexington-64.png", artGridSize: 64,
      detailArt: "assets/sprites/militech-lexington-detail.png", showDetailArtInList: true
    },
    {
      id: "dying-night", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "다잉 나이트", description: "총기상 로버트 윌슨이 V를 위해 구한 개조 렉싱턴입니다. 총구 아래의 칼날과 몸체에 긁어 새긴 이름이 특징입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 · 메가빌딩 H10 무기점",
        mission: "총구를 겨누고",
        guide: "초반에 V의 아파트를 나와 윌슨에게 말을 거세요. 윌슨의 상품 목록에서 다잉 나이트를 0유로달러에 받습니다."
      },
      keywords: ["렉싱턴", "파워", "로버트 윌슨", "총검", "초반 보상", "Dying Night"],
      rarity: "mythic", art: "assets/sprites/dying-night-64.png", artGridSize: 64,
      detailArt: "assets/sprites/dying-night-detail.png", showDetailArtInList: true
    },
    {
      id: "lexington-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "렉싱턴 X-MOD2", description: "윌슨이 주최하는 ‘백발백중!’ 대회의 우승 상품입니다. 추가 개조 슬롯이 있는 렉싱턴입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 · 메가빌딩 H10 사격장",
        mission: "백발백중!",
        guide: "윌슨의 연락을 받고 무기점 사격 대회에 참가하세요. 대회에서 1위를 하면 윌슨이 렉싱턴 X-MOD2를 줍니다."
      },
      keywords: ["렉싱턴", "X-MOD2", "파워", "로버트 윌슨", "백발백중!", "대회 보상"],
      rarity: "mythic", art: "assets/sprites/lexington-x-mod2-64.png", artGridSize: 64,
      detailArt: "assets/sprites/lexington-x-mod2-detail.png", showDetailArtInList: true
    },
    {
      id: "rook", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "룩", description: "팬텀 리버티에 등장하는 붉은 렉싱턴입니다. 슬라이더의 은닉처에서 발견할 수 있으며 조준경과 소음기가 기본 장착되어 있습니다.",
      acquisition: {
        location: "도그타운 · 헤비 하츠 인근 회전교차로 아래",
        mission: "부두교의 보물",
        guide: "팬텀 리버티에서 카셀 남매의 대화를 끝까지 들은 뒤 오로르에게서 슬라이더의 단서 파일을 확보하세요. 회전교차로 아래의 은닉함에 941229를 입력하면 룩을 찾을 수 있습니다."
      },
      keywords: ["렉싱턴", "파워", "팬텀 리버티", "도그타운", "슬라이더", "Rook"],
      rarity: "mythic", art: "assets/sprites/rook-64.png", artGridSize: 64,
      detailArt: "assets/sprites/rook-detail.png", showDetailArtInList: true
    },
    {
      id: "tsunami-nue", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "쓰나미 누에", description: "쓰나미 디펜스 시스템즈의 대표 피스톨입니다. 일본 요괴 누에에서 이름을 따왔으며, 라 칭고나 도라다와 데스 앤 택스 등의 기반 모델입니다.",
      acquisition: {
        location: "나이트 시티 · 차량 배달 보상 상자",
        mission: "무아마르의 차량 배달 임무",
        guide: "엘 카피탄의 차량 배달을 완료하고 인도 지점에 놓인 보상 상자를 확인하세요. 일반 누에는 이 임무에서 나올 수 있는 보상입니다."
      },
      keywords: ["쓰나미 디펜스 시스템즈", "파워", "기본형", "일본 요괴", "나이트 시티", "Tsunami Nue"],
      rarity: "common", art: "assets/sprites/tsunami-nue-256.png",
      detailArt: "assets/sprites/tsunami-nue-256.png", showDetailArtInList: true
    },
    {
      id: "la-chingona-dorada", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "라 칭고나 도라다", description: "재키 웰즈가 소지했던 황금빛 누에 한 쌍입니다. 엘 코요테 코호의 추모 제단에서 찾을 수 있습니다.",
      acquisition: {
        location: "헤이우드 글렌 · 엘 코요테 코호 추모 제단",
        mission: "영웅",
        guide: "1막 말에 재키를 가족에게 보내고 마마 웰즈의 추모식에 참석하세요. 시간이 지난 뒤 엘 코요테 코호 제단을 다시 방문하면 두 정을 회수할 수 있습니다."
      },
      keywords: ["누에", "파워", "재키 웰즈", "황금빛", "엘 코요테 코호", "La Chingona Dorada"],
      rarity: "mythic", art: "assets/sprites/la-chingona-dorada-256.png",
      detailArt: "assets/sprites/la-chingona-dorada-256.png", showDetailArtInList: true
    },
    {
      id: "death-and-taxes", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "데스 앤 택스", description: "‘옛 연인’ 임무에서 마에다 마이코의 사무실에 놓여 있는 신화 누에입니다.",
      acquisition: {
        location: "웨스트브룩 재팬타운 · 클라우드 마이코의 사무실",
        mission: "옛 연인",
        guide: "주디와 클라우드에 방문하는 동안 마이코의 사무실을 확인하세요. 처음에 놓쳤다면 주디의 아파트에서 작전 회의를 하는 후속 임무 중 그녀의 방에서도 찾을 수 있습니다."
      },
      keywords: ["누에", "파워", "옛 연인", "마에다 마이코", "주디", "Death and Taxes"],
      rarity: "mythic", art: "assets/sprites/death-and-taxes-256.png",
      detailArt: "assets/sprites/death-and-taxes-256.png", showDetailArtInList: true
    },
    {
      id: "riskit", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "리스크잇", description: "팬텀 리버티에 등장하는 민트색 누에입니다. 기자 브리 휘트니와 함께 밀리테크의 옛 연구소를 조사하는 의뢰에서 만날 수 있습니다.",
      acquisition: {
        location: "도그타운 지하 · 옛 밀리테크 연구 시설",
        mission: "양쪽에서 날아온 총알",
        guide: "팬텀 리버티에서 브리와 중앙 관제실에 도착하세요. 브리를 보호하는 분기라면 그녀가 근처에 둔 권총을 챙기세요. 브리가 사망하는 분기에서도 그녀가 남긴 무기를 회수할 수 있습니다."
      },
      keywords: ["누에", "파워", "팬텀 리버티", "브리 휘트니", "밀리테크 연구소", "Riskit"],
      rarity: "mythic", art: "assets/sprites/riskit-detail-v2.png",
      detailArt: "assets/sprites/riskit-detail-v2.png", showDetailArtInList: true
    },
    {
      id: "arasaka-tamayura", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "아라사카 타마유라", description: "아라사카가 2000년대 초반에 개발한 피스톨입니다. 생산이 중단된 모델이며 콘페키 플라자의 경비원들이 소지하고 있습니다.",
      acquisition: {
        location: "왓슨 · 콘페키 플라자",
        mission: "작업",
        guide: "1막에서 콘페키 플라자를 나오는 구간에 일반 타마유라를 소지한 경비원이 등장합니다. 이후에는 일부 총기상, 차량 배달 보상, 보급품 투하를 통해서도 얻을 수 있습니다."
      },
      keywords: ["아라사카", "파워", "단종", "콘페키 플라자", "나이트 시티", "Tamayura"],
      rarity: "common", art: "assets/sprites/arasaka-tamayura-256.png",
      detailArt: "assets/sprites/arasaka-tamayura-256.png", showDetailArtInList: true
    },
    {
      id: "malorian-arms-3516", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "말로리안 암즈 3516", description: "조니 실버핸드를 위해 맞춤 제작된 피스톨입니다. 조니의 회상에 등장하며 ‘조니는 어디에?’ 임무에서 다시 만납니다.",
      acquisition: {
        location: "왓슨 노스사이드 · 에부니케 호",
        mission: "조니는 어디에?",
        guide: "로그와 에부니케 호에 오른 뒤 그레이슨을 만나는 장면까지 진행하세요. 그와의 대화에서 총을 회수하는 선택지가 나옵니다."
      },
      keywords: ["말로리안 암즈", "파워", "조니 실버핸드", "예레미아 그레이슨", "조니는 어디에?", "Malorian Arms 3516"],
      rarity: "mythic", art: "assets/sprites/malorian-arms-3516-256.png",
      detailArt: "assets/sprites/malorian-arms-3516-256.png", showDetailArtInList: true
    },
    {
      id: "arasaka-kenshin", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "아라사카 JKE-X2 켄신", description: "아라사카의 테크 피스톨입니다. 타케무라 고로가 소지했던 모델이며, 켄신 계열 신화 변형의 기반입니다.",
      acquisition: {
        location: "2막 시작 구간 · 타케무라와의 추격전",
        mission: "기나긴 꿈",
        guide: "2막 초입의 추격전에서 타케무라가 V에게 켄신을 넘깁니다. 이 장면이 끝난 뒤 인벤토리를 확인하세요."
      },
      keywords: ["테크", "아라사카", "JKE-X2", "타케무라 고로", "기본형", "Kenshin"],
      rarity: "common", art: "assets/sprites/arasaka-kenshin-256.png",
      detailArt: "assets/sprites/arasaka-kenshin-256.png", showDetailArtInList: true
    },
    {
      id: "chaos", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "카오스", description: "멜스트롬 각인이 새겨진 로이스의 켄신입니다. 게임에서는 재장전할 때마다 무기의 효과가 달라집니다.",
      acquisition: {
        location: "왓슨 노스사이드 · 올 푸즈 공장",
        mission: "방문 수령",
        guide: "플랫헤드 거래 중 로이스와 대치하는 분기로 진행하세요. 로이스가 남긴 카오스를 회수할 수 있습니다."
      },
      keywords: ["테크", "켄신", "멜스트롬", "로이스 랜달", "무작위 효과", "Chaos"],
      rarity: "mythic", art: "assets/sprites/chaos-256.png",
      detailArt: "assets/sprites/chaos-256.png", showDetailArtInList: true
    },
    {
      id: "apparition", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "애퍼리션", description: "아라사카 문양이 새겨진 개조 켄신입니다. 기업 출신 V의 ‘유유상종’ 임무에서 옛 동료 프랭크 노스트라와 함께 등장합니다.",
      acquisition: {
        location: "왓슨 가부키 · 프랭크가 보낸 좌표",
        mission: "유유상종",
        guide: "기업 인생 경로에서 프랭크의 연락을 따라가 대치가 끝난 뒤 애퍼리션을 회수하세요. 팬텀 리버티가 있다면 도그타운 암시장에서도 구할 수 있습니다."
      },
      keywords: ["테크", "켄신", "아라사카", "기업 V", "유유상종", "프랭크 노스트라", "Apparition"],
      rarity: "mythic", art: "assets/sprites/apparition-256.png",
      detailArt: "assets/sprites/apparition-256.png", showDetailArtInList: true
    },
    {
      id: "ambition", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "앰비션", description: "제타테크 조준기가 달린 팬텀 리버티의 신화 켄신입니다. 미스터 핸즈의 ‘스크레이퍼의 프로토타입’ 의뢰에서 하산을 도우면 얻을 수 있습니다.",
      acquisition: {
        location: "도그타운 · 스택스에 있는 하산의 새 작업장",
        mission: "스크레이퍼의 프로토타입 → 나만의 길",
        guide: "미스터 핸즈가 프로토타입을 회수하고 하산을 살려 보내도록 선택하세요. 며칠 뒤 후속 연락이 오면 하산의 새 작업장에 찾아가 앰비션을 받습니다."
      },
      keywords: ["테크", "켄신", "팬텀 리버티", "미스터 핸즈", "하산", "제타테크", "Ambition"],
      rarity: "mythic", art: "assets/sprites/ambition-256.png",
      detailArt: "assets/sprites/ambition-256.png", showDetailArtInList: true
    },
    {
      id: "militech-omaha", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "밀리테크 M-76E 오마하", description: "밀리테크가 만든 테크 피스톨입니다. 충전 사격이 특징이며, 신화 피스톨 리지의 기본 모델입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 · 메가빌딩 H10 무기점",
        mission: "상점 구매",
        guide: "윌슨의 무기점에서 레벨 9부터 일반 오마하를 찾아볼 수 있습니다. 상품은 기본형 이름인 M-76E 오마하로 표시됩니다."
      },
      keywords: ["테크", "밀리테크", "M-76E", "충전 사격", "기본형", "Omaha"],
      rarity: "common", art: "assets/sprites/militech-omaha-256.png",
      detailArt: "assets/sprites/militech-omaha-256.png", showDetailArtInList: true
    },
    {
      id: "lizzie", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "리지", description: "분홍색 외형이 눈에 띄는 신화 오마하입니다. 리지의 바 지하에서 주디 알바레스의 작업실 근처를 살펴보면 발견할 수 있습니다.",
      acquisition: {
        location: "왓슨 가부키 · 리지의 바 지하",
        mission: "자유 탐색",
        guide: "1막을 마치고 리지의 바 지하에 내려가세요. 주디의 작업실 반대쪽, 서버가 있는 방 근처 탁자에 놓인 리지를 찾습니다."
      },
      keywords: ["테크", "오마하", "분홍색", "리지의 바", "주디 알바레스", "Lizzie"],
      rarity: "mythic", art: "assets/sprites/lizzie-256.png",
      detailArt: "assets/sprites/lizzie-256.png", showDetailArtInList: true
    },
    {
      id: "militech-ticon", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "밀리테크 타이콘", description: "크기가 작고 단순한 설계가 특징인 밀리테크 피스톨입니다. 연소와 퍼라이아의 기반 모델입니다.",
      acquisition: {
        location: "도그타운 · EBM 석유화학 경기장 무기점",
        mission: "상점 구매",
        guide: "팬텀 리버티에서 경기장 시장의 소피아에게서 일반 타이콘을 구매할 수 있습니다."
      },
      keywords: ["테크", "밀리테크", "타이콘", "기본형", "충전 사격", "Ticon"],
      rarity: "common", art: "assets/sprites/militech-ticon-256.png",
      detailArt: "assets/sprites/militech-ticon-256.png", showDetailArtInList: true
    },
    {
      id: "scorch", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "연소", description: "궨트와 연계한 보상으로 등장한 신화 타이콘입니다. 게임에서는 충전 사격과 화상 효과가 연동됩니다.",
      acquisition: {
        location: "V의 아파트 · 아이템 보관함",
        mission: "CD PROJEKT RED 내 보상",
        guide: "팬텀 리버티를 실행해 CD PROJEKT RED 계정으로 내 보상에 로그인하세요. 공식 내 보상 페이지의 계정 연동 조건을 충족하면 V의 보관함에서 연소를 받습니다."
      },
      keywords: ["테크", "타이콘", "궨트", "연동 보상", "화상 효과", "Scorch"],
      rarity: "mythic", art: "assets/sprites/scorch-256.png",
      detailArt: "assets/sprites/scorch-256.png", showDetailArtInList: true
    },
    {
      id: "pariah", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "퍼라이아", description: "솔로몬 리드가 내장 소음기를 달아 개조한 신화 타이콘입니다. 팬텀 리버티의 특정 분기에서 만날 수 있습니다.",
      acquisition: {
        location: "NCX 우주공항 · 셔틀 탑승 구역",
        mission: "죽음의 달",
        guide: "팬텀 리버티의 ‘불씨’에서 송버드의 탈출을 돕는 분기로 진행하세요. 우주공항 마지막 대치에서 송버드를 넘기지 않는 경로로 끝까지 진행하면 리드가 남긴 퍼라이아를 회수할 수 있습니다."
      },
      keywords: ["테크", "타이콘", "팬텀 리버티", "솔로몬 리드", "내장 소음기", "Pariah"],
      rarity: "mythic", art: "assets/sprites/pariah-256.png",
      detailArt: "assets/sprites/pariah-256.png", showDetailArtInList: true
    },
    {
      id: "ha-4-grit", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "HA-4 그리트", description: "도그타운의 핸슨 무기 공장에서 생산한 테크 피스톨입니다. 슬로토매틱을 토대로 개조한 모델입니다.",
      acquisition: {
        location: "도그타운 · EBM 석유화학 경기장 암시장",
        mission: "제작 사양서 구매",
        guide: "팬텀 리버티에서 암시장의 그리트 제작 사양서를 확인하세요. 제작 메뉴에서 재료와 슬로토매틱 한 정을 사용합니다. 도그타운의 스캐빈저에게서 완제품을 얻는 경로도 있습니다."
      },
      keywords: ["테크", "팬텀 리버티", "도그타운", "커트 핸슨", "슬로토매틱", "HA-4 Grit"],
      rarity: "common", art: "assets/sprites/ha-4-grit-256.png",
      detailArt: "assets/sprites/ha-4-grit-256.png", showDetailArtInList: true
    },
    {
      id: "catahoula", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "카타훌라", description: "바게스트가 사용하는 그리트의 신화 변형입니다. 프라임 게이밍 보상으로 등장했고, 게임에서는 도그타운의 보급품 투하에서도 발견할 수 있습니다.",
      acquisition: {
        location: "도그타운 · 보급품 투하 지점",
        mission: "보급품 투하",
        guide: "팬텀 리버티에서 도그타운의 보급품 투하 상자를 확인하세요. 과거 프라임 게이밍으로 배포된 카타훌라가 현재는 투하 보상에 포함됩니다."
      },
      keywords: ["테크", "그리트", "바게스트", "도그타운", "보급품", "Catahoula"],
      rarity: "mythic", art: "assets/sprites/catahoula-detail-v2.png",
      detailArt: "assets/sprites/catahoula-detail-v2.png", showDetailArtInList: true
    },
    {
      id: "kang-tao-chao", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "캉 타오 A-22B 차오", description: "캉 타오가 아라사카의 유키무라에 맞서 선보인 스마트 피스톨입니다. 나이트 시티에서는 타이거 클로가 자주 사용합니다.",
      acquisition: {
        location: "왓슨 가부키 · 무기점",
        mission: "상점 구매",
        guide: "가부키나 헤이우드 글렌의 무기점에서 일반 차오를 찾아보세요. 퍼시피카 웨스트 윈드의 총기상에서는 제작 사양서도 취급합니다."
      },
      keywords: ["스마트", "캉 타오", "A-22B", "타이거 클로", "기본형", "Chao"],
      rarity: "common", art: "assets/sprites/kang-tao-chao-256.png",
      detailArt: "assets/sprites/kang-tao-chao-256.png", showDetailArtInList: true
    },
    {
      id: "ogou", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "오고우", description: "팬텀 리버티에서 등장하는 신화 차오입니다. 도그타운 의뢰 ‘증상 치료’에서 로봇 R MK.2와 함께 등장합니다.",
      acquisition: {
        location: "도그타운 · 의뢰 현장의 부두 보이즈 거점",
        mission: "증상 치료",
        guide: "팬텀 리버티의 미스터 핸즈 의뢰를 진행하세요. 로봇 R MK.2와의 대치가 끝난 뒤 현장에서 오고우를 회수합니다."
      },
      keywords: ["스마트", "차오", "팬텀 리버티", "도그타운", "증상 치료", "로봇 R MK.2", "Ogou"],
      rarity: "mythic", art: "assets/sprites/ogou-256.png",
      detailArt: "assets/sprites/ogou-256.png", showDetailArtInList: true
    },
    {
      id: "arasaka-yukimura", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "아라사카 HJKE-11 유키무라", description: "아라사카가 2040년대에 선보인 스마트 피스톨입니다. 2077년에는 아라사카 병력이 사용하며, 스키피와 겐지로의 기반이 되었습니다.",
      acquisition: {
        location: "왓슨 가부키 시장 · 스트레이트 슈터스 무기점",
        mission: "상점 구매",
        guide: "스트레이트 슈터스 같은 무기점에서 레벨 9부터 일반 유키무라를 확인할 수 있습니다."
      },
      keywords: ["스마트", "아라사카", "HJKE-11", "기본형", "제식 장비", "Yukimura"],
      rarity: "common", art: "assets/sprites/arasaka-yukimura-detail-v2.png",
      detailArt: "assets/sprites/arasaka-yukimura-detail-v2.png", showDetailArtInList: true
    },
    {
      id: "skippy", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "스키피", description: "말을 걸고 농담도 하는 AI가 탑재된 신화 유키무라입니다. 헤이우드 비스타 델 레이의 골목에서 만날 수 있으며, 이전 주인은 레지나 존스입니다.",
      acquisition: {
        location: "헤이우드 비스타 델 레이 · 칼리지 스트리트 인근 골목",
        mission: "머신건",
        guide: "칼리지 스트리트 남쪽 골목의 보조 임무 표시를 따라가 시신 옆의 스키피를 주우세요. 레지나에게 돌려준 경우 이후 연락을 받으면 AI가 빠진 본체를 다시 받습니다."
      },
      keywords: ["스마트", "유키무라", "대화형 AI", "레지나 존스", "비스타 델 레이", "Skippy"],
      rarity: "mythic", art: "assets/sprites/skippy-256.png",
      detailArt: "assets/sprites/skippy-256.png", showDetailArtInList: true
    },
    {
      id: "genjiroh", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "겐지로", description: "아라사카 유키무라의 신화 변형입니다. 메인 임무 ‘침묵을 깨고’와 아라사카 저택에서 각각 한 정을 찾을 수 있습니다.",
      acquisition: {
        location: "웨스트브룩 · 재팬타운의 아라사카 건물과 노스 오크 저택",
        mission: "침묵을 깨고",
        guide: "첫 번째 저격수 구역을 지난 뒤 엘리베이터 21층 오른쪽 문을 비밀번호 2906으로 열어 찾을 수 있습니다. 노스 오크 아라사카 저택에서도 별도의 한 정을 찾을 수 있습니다."
      },
      keywords: ["스마트", "유키무라", "아라사카", "침묵을 깨고", "아라사카 저택", "Genjiroh"],
      rarity: "mythic", art: "assets/sprites/genjiroh-256.png",
      detailArt: "assets/sprites/genjiroh-256.png", showDetailArtInList: true
    },
    {
      id: "tsunami-kappa", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "쓰나미 카파", description: "쓰나미 디펜스 시스템즈가 만든 스마트 피스톨입니다. 일본 요괴 카파에서 이름을 따왔으며, 팬텀 리버티의 송버드가 사용합니다.",
      acquisition: {
        location: "도그타운 · EBM 석유화학 경기장 무기점 등",
        mission: "상점 구매",
        guide: "레벨 17부터 소피아 등 카파를 취급하는 총기상의 상품 목록을 확인하세요. 일반 쓰나미 카파를 구매할 수 있으며 제작 사양서를 통한 제작도 가능합니다."
      },
      keywords: ["스마트", "쓰나미 디펜스 시스템즈", "일본 요괴", "송버드", "기본형", "Kappa"],
      rarity: "common", art: "assets/sprites/tsunami-kappa-detail-v2.png",
      detailArt: "assets/sprites/tsunami-kappa-detail-v2.png", showDetailArtInList: true
    },
    {
      id: "kappa-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "카파 X-MOD2", description: "추가 개조 슬롯이 있는 신화 카파입니다. 도그타운 의뢰 ‘정글의 스파이’가 끝난 뒤 카티야의 은신처에서 찾을 수 있습니다.",
      acquisition: {
        location: "도그타운 · 카티야의 은신처",
        mission: "정글의 스파이 이후 자유 탐색",
        guide: "팬텀 리버티 의뢰를 완료한 뒤 리드와 처음 만난 곳 근처의 타로 벽화 계단을 올라가세요. 폐건물의 녹색 철판을 신체 10으로 움직여 안쪽의 카파 X-MOD2를 챙깁니다."
      },
      keywords: ["스마트", "카파", "X-MOD2", "도그타운", "정글의 스파이", "카티야"],
      rarity: "mythic", art: "assets/sprites/kappa-x-mod2-256.png",
      detailArt: "assets/sprites/kappa-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "crime-stopper", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "피스톨",
      name: "크라임 스토퍼", description: "팬텀 리버티의 신화 카파입니다. 도그타운의 ‘헤비 애비 하츠’ 의뢰 중 헤비 하츠 클럽에서 발견할 수 있습니다.",
      acquisition: {
        location: "도그타운 · 헤비 하츠 클럽 VIP 6번 부스",
        mission: "헤비 애비 하츠",
        guide: "팬텀 리버티 의뢰에서 조지나가 있는 6번 부스로 들어가세요. 방 안의 여행 가방에서 크라임 스토퍼를 꺼냅니다."
      },
      keywords: ["스마트", "카파", "팬텀 리버티", "도그타운", "헤비 애비 하츠", "헤비 하츠", "Crime Stopper"],
      rarity: "mythic", art: "assets/sprites/crime-stopper-256.png",
      detailArt: "assets/sprites/crime-stopper-256.png", showDetailArtInList: true
    },
    {
      id: "dr5-nova", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "다라 폴리테크닉 DR5 노바", description: "다라 폴리테크닉의 파워 리볼버입니다. 둠 둠과 맨시넬라의 기반 모델입니다.",
      acquisition: {
        location: "배드랜드 노마드 시작 구간 · 또는 메가빌딩 H10 무기점",
        mission: "노마드 시작 장비 · 상점 구매",
        guide: "노마드 인생 경로를 고르면 시작 장비로 노바를 확인할 수 있습니다. 다른 경로에서도 왓슨의 윌슨 등 총기상이 일반 노바를 판매합니다."
      },
      keywords: ["파워", "다라 폴리테크닉", "DR5", "기본형", "Nova"],
      rarity: "common", art: "assets/sprites/dr5-nova-256.png",
      detailArt: "assets/sprites/dr5-nova-256.png", showDetailArtInList: true
    },
    {
      id: "doom-doom", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "둠 둠", description: "멜스트롬의 덤 덤이 쓰는 신화 노바입니다. ‘두 번째 갈등’ 임무에 등장합니다.",
      acquisition: {
        location: "왓슨 노스사이드 · 토텐탄츠 클럽",
        mission: "두 번째 갈등",
        guide: "1막 ‘방문 수령’에서 덤 덤이 살아남게 하세요. 이후 토텐탄츠에서 덤 덤이 등장하는 분기로 진행하고, 그가 남긴 둠 둠을 회수합니다."
      },
      keywords: ["파워", "노바", "멜스트롬", "덤 덤", "두 번째 갈등", "Doom Doom"],
      rarity: "mythic", art: "assets/sprites/doom-doom-256.png",
      detailArt: "assets/sprites/doom-doom-256.png", showDetailArtInList: true
    },
    {
      id: "mansinella", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "맨시넬라", description: "아귈라의 리볼버를 본뜬 신화 노바입니다. 팬텀 리버티에서 V가 아귈라로 위장할 때 미스터 핸즈가 건네줍니다.",
      acquisition: {
        location: "도그타운 · 헤비 하츠 클럽의 미스터 핸즈 방",
        mission: "타운의 주인",
        guide: "팬텀 리버티 ‘불씨’ 이후 미스터 핸즈의 연락을 받으세요. 헤비 하츠에 찾아가 아귈라의 위장 장비와 함께 맨시넬라를 받습니다."
      },
      keywords: ["파워", "노바", "아귈라", "미스터 핸즈", "팬텀 리버티", "Mancinella"],
      rarity: "mythic", art: "assets/sprites/mansinella-256.png",
      detailArt: "assets/sprites/mansinella-256.png", showDetailArtInList: true
    },
    {
      id: "malorian-overture", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "말로리안 암즈 오버추어", description: "묵직한 총열과 각진 몸체를 갖춘 말로리안 암즈의 클래식 리볼버입니다. 크래시, 아크엔젤, 앰네스티 등 여러 신화 변형의 기반입니다.",
      acquisition: {
        location: "나이트 시티 · 차량 배달 보상 상자",
        mission: "무아마르의 차량 배달 임무",
        guide: "엘 카피탄에게 차량을 배달한 뒤 인도 지점의 보상 상자를 확인하세요. 일반 오버추어는 이 보상에서 나올 수 있으며 애니멀이나 발렌티노가 소지한 모델도 있습니다."
      },
      keywords: ["파워", "말로리안 암즈", "기본형", "Overture"],
      rarity: "common", art: "assets/sprites/malorian-overture-256.png",
      detailArt: "assets/sprites/malorian-overture-256.png", showDetailArtInList: true
    },
    {
      id: "crash", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "크래시", description: "NCPD 형사 리버 워드의 오버추어입니다. 밝은 손잡이와 갈색 문양이 특징입니다.",
      acquisition: {
        location: "배드랜드 동부 · 조스의 집 인근 급수탑",
        mission: "리버를 따라서",
        guide: "리버의 ‘사냥’을 마친 뒤 저녁 식사 초대를 받고 조스의 집에 가세요. 식사 후 리버와 급수탑에 올라가 대화하면 크래시를 받습니다."
      },
      keywords: ["파워", "오버추어", "리버 워드", "NCPD", "갈색 문양", "Crash"],
      rarity: "mythic", art: "assets/sprites/crash-256.png",
      detailArt: "assets/sprites/crash-256.png", showDetailArtInList: true
    },
    {
      id: "archangel", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "아크엔젤", description: "케리 유로다인의 오버추어입니다. 사무라이의 곡에서 이름을 따왔으며, 적갈색 손잡이와 은빛 각인이 눈에 띕니다.",
      acquisition: {
        location: "산토 도밍고 아로요 · 레드 더트 바",
        mission: "절정의 순간",
        guide: "‘두 번째 갈등’ 이후 낸시의 연락으로 사무라이 공연에 참여하세요. 공연이 끝난 뒤 케리와 대화하면 아크엔젤을 받습니다."
      },
      keywords: ["파워", "오버추어", "케리 유로다인", "사무라이", "은색 각인", "Archangel"],
      rarity: "mythic", art: "assets/sprites/archangel-256.png",
      detailArt: "assets/sprites/archangel-256.png", showDetailArtInList: true
    },
    {
      id: "amnesty", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "앰네스티", description: "캐시디 라이터의 오버추어입니다. 황동색 장식과 나무 손잡이가 서부 개척 시대의 리볼버를 떠올리게 합니다.",
      acquisition: {
        location: "배드랜드 · 알데칼도 캠프의 캐시디 사격장",
        mission: "함께 살아가기",
        guide: "녹턴 OP55N1에서 팬앰에게 도움을 요청하세요. 알데칼도 캠프에서 캐시디가 내는 과제에 도전해 16개 병 중 12개 이상을 맞히면 앰네스티를 받습니다."
      },
      keywords: ["파워", "오버추어", "캐시디 라이터", "알데칼도", "황동 장식", "Amnesty"],
      rarity: "mythic", art: "assets/sprites/amnesty-256.png",
      detailArt: "assets/sprites/amnesty-256.png", showDetailArtInList: true
    },
    {
      id: "ol-reliable", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "올릴라이어블", description: "팬텀 리버티에 등장하는 단테 카루소의 오버추어입니다. 앰네스티와 닮은 몸체 위에 타입 2067 조준경이 달려 있습니다.",
      acquisition: {
        location: "도그타운 지하 · 옛 밀리테크 연구 시설",
        mission: "양쪽에서 날아온 총알",
        guide: "팬텀 리버티에서 브리와 중앙 관제실을 조사하세요. 단테가 등장하는 대치에서 브리를 보호하는 분기로 진행하고 단테가 남긴 올릴라이어블을 회수합니다."
      },
      keywords: ["파워", "오버추어", "단테 카루소", "팬텀 리버티", "타입 2067", "Ol’ Reliable"],
      rarity: "mythic", art: "assets/sprites/ol-reliable-256.png",
      detailArt: "assets/sprites/ol-reliable-256.png", showDetailArtInList: true
    },
    {
      id: "rosco", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "로스코", description: "팬텀 리버티에 등장하는 다저의 오버추어입니다. 올리브색 손잡이로 같은 계열의 모델과 구분할 수 있습니다.",
      acquisition: {
        location: "퍼시피카 · 옛 NCPD 경찰서 주차장",
        mission: "다저를 기다리며",
        guide: "미스터 핸즈의 팬텀 리버티 의뢰에서 다저와 대치하는 구간까지 진행하세요. 전투가 이어지는 분기에서 다저가 남긴 로스코를 회수할 수 있습니다."
      },
      keywords: ["파워", "오버추어", "다저", "바게스트", "팬텀 리버티", "Rosco"],
      rarity: "mythic", art: "assets/sprites/rosco-256.png",
      detailArt: "assets/sprites/rosco-256.png", showDetailArtInList: true
    },
    {
      id: "techtronika-metel", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "테크트로니카 메텔", description: "팬텀 리버티에서 추가된 테크트로니카의 파워 리볼버입니다. 두툼하고 각진 몸체가 특징이며 타이간과 대머리독수리의 기반이 됩니다.",
      acquisition: {
        location: "도그타운 · EBM 석유화학 경기장 무기점",
        mission: "상점 구매",
        guide: "팬텀 리버티에서 경기장 시장의 소피아에게서 일반 메텔을 구매할 수 있습니다."
      },
      keywords: ["파워", "테크트로니카", "팬텀 리버티", "기본형", "Metel"],
      rarity: "common", art: "assets/sprites/techtronika-metel-256.png",
      detailArt: "assets/sprites/techtronika-metel-256.png", showDetailArtInList: true
    },
    {
      id: "taigan", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "타이간", description: "도그타운의 보급품 투하에서 발견할 수 있는 신화 메텔입니다. 주황색과 구릿빛이 도는 외관이 특징입니다.",
      acquisition: {
        location: "도그타운 · 보급품 투하 지점",
        mission: "보급품 투하",
        guide: "팬텀 리버티에서 도그타운 보급품 투하가 열리면 붉은 연기를 따라 투하 상자를 찾아보세요. 타이간은 이 활동에서 얻을 수 있는 신화 보상입니다."
      },
      keywords: ["파워", "메텔", "도그타운", "팬텀 리버티", "보급품 투하", "Taigan"],
      rarity: "mythic", art: "assets/sprites/taigan-256.png",
      detailArt: "assets/sprites/taigan-256.png", showDetailArtInList: true
    },
    {
      id: "bald-eagle", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "대머리독수리", description: "커트 핸슨이 소지한 신화 메텔입니다. 도그타운을 배경으로 하는 팬텀 리버티의 이야기에서 등장합니다.",
      acquisition: {
        location: "도그타운 · EBM 석유화학 경기장",
        mission: "불씨",
        guide: "팬텀 리버티에서 신경 매트릭스에 도착하면 리드가 송버드를 붙잡는 쪽으로 진행하세요. 경기장을 나오기 전 커트 핸슨과의 대치가 끝난 장소에서 대머리독수리를 회수합니다."
      },
      keywords: ["파워", "메텔", "커트 핸슨", "도그타운", "팬텀 리버티", "Bald Eagle"],
      rarity: "mythic", art: "assets/sprites/bald-eagle-256.png",
      detailArt: "assets/sprites/bald-eagle-256.png", showDetailArtInList: true
    },
    {
      id: "dr-12-quasar", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "다라 폴리테크닉 DR-12 퀘이사", description: "다라 폴리테크닉의 테크 리볼버입니다. 둥근 실린더와 각진 앞부분이 특징이며, 그리스-그리스의 기반 모델입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 · 메가빌딩 H10 무기점",
        mission: "상점 구매",
        guide: "윌슨 같은 무기상에게서 일반 퀘이사를 구매할 수 있습니다. 팬텀 리버티에서는 도그타운 경기장의 소피아도 이 모델을 취급합니다."
      },
      keywords: ["테크", "다라 폴리테크닉", "DR-12", "기본형", "Quasar"],
      rarity: "common", art: "assets/sprites/dr-12-quasar-256.png",
      detailArt: "assets/sprites/dr-12-quasar-256.png", showDetailArtInList: true
    },
    {
      id: "gris-gris", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "그리스-그리스", description: "팬텀 리버티에서 추가된 신화 퀘이사입니다. ‘저주 받은 자들’ 임무 중 부두 보이즈의 아지트에서 찾을 수 있습니다.",
      acquisition: {
        location: "도그타운 · 부두 보이즈 아지트 2층",
        mission: "증상 치료 → 저주받은 자들",
        guide: "‘증상 치료’의 부두 보이즈 거점에서 슬라이더의 은신처 열쇠를 먼저 챙기세요. ‘저주받은 자들’에서 아지트에 들어가면 2층 해골 벽화 옆 문을 그 열쇠로 열어 찾을 수 있습니다."
      },
      keywords: ["테크", "퀘이사", "부두 보이즈", "슬라이더", "저주 받은 자들", "Gris-Gris"],
      rarity: "mythic", art: "assets/sprites/gris-gris-256.png",
      detailArt: "assets/sprites/gris-gris-256.png", showDetailArtInList: true
    },
    {
      id: "techtronika-burya", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "테크트로니카 RT-46 부르야", description: "테크트로니카가 만든 각진 테크 리볼버입니다. 동무의 망치, 라이카, 코로네이션의 기반 모델입니다.",
      acquisition: {
        location: "나이트 시티 · 차량 배달 보상 상자",
        mission: "무아마르의 차량 배달 임무",
        guide: "엘 카피탄의 차량 배달을 완료하고 인도 지점의 보상 상자를 확인하세요. 일반 부르야는 이 활동에서 나올 수 있는 보상입니다."
      },
      keywords: ["테크", "테크트로니카", "RT-46", "기본형", "Burya"],
      rarity: "common", art: "assets/sprites/techtronika-burya-256.png",
      detailArt: "assets/sprites/techtronika-burya-256.png", showDetailArtInList: true
    },
    {
      id: "comrades-hammer", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "동무의 망치", description: "산토 도밍고의 조직범죄 활동에서 제작 사양서를 찾을 수 있는 신화 부르야입니다. 다리우스 마일즈와 관련이 있습니다.",
      acquisition: {
        location: "산토 도밍고 아로요 · 레드 더트 바 동쪽",
        mission: "NCPD 조직범죄 활동",
        guide: "레드 더트 바 동쪽의 조직범죄 활동에서 다리우스 마일즈가 남긴 제작 사양서를 확보하세요. 제작 메뉴에서 동무의 망치를 만듭니다."
      },
      keywords: ["테크", "부르야", "산토 도밍고", "다리우스 마일즈", "제작 사양서", "Comrade’s Hammer"],
      rarity: "mythic", art: "assets/sprites/comrades-hammer-256.png",
      detailArt: "assets/sprites/comrades-hammer-256.png", showDetailArtInList: true
    },
    {
      id: "laika", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "라이카", description: "팬텀 리버티의 신화 부르야입니다. 붉은 주황색 외장이 특징이며 도그타운의 보급품 투하에서 찾을 수 있습니다.",
      acquisition: {
        location: "도그타운 · 로스 오소스 인근 보급품 투하 지점",
        mission: "보급품 투하",
        guide: "팬텀 리버티에서 로스 오소스 인근에 떨어지는 보급품을 찾아 상자를 여세요. 해당 투하 보상에서 라이카를 회수할 수 있습니다."
      },
      keywords: ["테크", "부르야", "도그타운", "팬텀 리버티", "보급품 투하", "Laika"],
      rarity: "mythic", art: "assets/sprites/laika-256.png",
      detailArt: "assets/sprites/laika-256.png", showDetailArtInList: true
    },
    {
      id: "coronation", gameId: "cyberpunk-2077", categoryId: "cyber-handguns", subcategory: "리볼버",
      name: "코로네이션", description: "위크 킹즐리와 관련된 신화 부르야입니다. 보조 임무 ‘탄압’에서 등장하며 금빛 손잡이와 밝은 문양이 눈에 띕니다.",
      acquisition: {
        location: "나이트 시티 교도소 · 화장실",
        mission: "탄압",
        guide: "2.5 업데이트의 보조 임무에서 위크 킹즐리의 위장 장비를 찾으세요. 교도소 화장실 의자 아래 더플백에 그의 의상과 코로네이션이 들어 있습니다."
      },
      keywords: ["테크", "부르야", "위크 킹즐리", "탄압", "엣지러너 2", "Coronation"],
      rarity: "mythic", art: "assets/sprites/coronation-256.png",
      detailArt: "assets/sprites/coronation-256.png", showDetailArtInList: true
    },
    {
      id: "arasaka-shigure", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "아라사카 시구레", description: "아라사카가 21세기 초에 개발한 파워 기관단총입니다. 생산이 중단된 오래된 모델입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 H10 무기점 등",
        mission: "상점·노획",
        guide: "H10의 윌슨 무기점을 비롯한 총포상의 재고를 확인하거나 전리품으로 획득합니다."
      },
      keywords: ["파워", "기관단총", "SMG", "아라사카", "구형", "단종", "Shigure"],
      rarity: "common", art: "assets/sprites/arasaka-shigure-256.png",
      detailArt: "assets/sprites/arasaka-shigure-256.png", showDetailArtInList: true
    },
    {
      id: "militech-saratoga", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "밀리테크 M221 사라토가", description: "밀리테크가 자사 보안 부대를 위해 개발한 소형 기관단총입니다. 펜리르와 프로블럼 솔버의 기반이 됐습니다.",
      acquisition: {
        location: "산토 도밍고 아로요·란초 코로나도 무기점 / 도그타운",
        mission: "상점·노획·제작",
        guide: "나이트 시티 무기점에서 구매하거나 전리품에서 찾을 수 있습니다. 도그타운에서는 바게스트 도색형도 등장합니다."
      },
      keywords: ["파워", "기관단총", "SMG", "밀리테크", "M221", "보안 부대", "기본형", "Saratoga"],
      rarity: "common", art: "assets/sprites/militech-saratoga-256.png",
      detailArt: "assets/sprites/militech-saratoga-256.png", showDetailArtInList: true
    },
    {
      id: "fenrir", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "펜리르", description: "멜스트롬 문양이 들어간 신화 사라토가입니다. 왓슨의 ‘신성한 공간’ 임무에서 발견할 수 있습니다.",
      acquisition: {
        location: "왓슨 노스사이드 부두의 멜스트롬 구역",
        mission: "신성한 공간",
        guide: "납치된 승려가 있는 공간에서 승려 옆 탁자 위의 총을 챙깁니다."
      },
      keywords: ["파워", "기관단총", "SMG", "사라토가", "멜스트롬", "왓슨", "신성한 공간", "Fenrir"],
      rarity: "mythic", art: "assets/sprites/fenrir-256.png",
      detailArt: "assets/sprites/fenrir-256.png", showDetailArtInList: true
    },
    {
      id: "problem-solver", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "프로블럼 솔버", description: "레이스의 청록색 해골 문양을 넣은 신화 사라토가입니다. 팬앰과 함께 사울을 구출하는 임무에 등장합니다.",
      acquisition: {
        location: "배드랜드 레이스 야영지 정문",
        mission: "폭풍의 기수들",
        guide: "팬앰과 사울 구출에 나서면 야영지 정문을 지키는 경비의 전리품에서 얻을 수 있습니다."
      },
      keywords: ["파워", "기관단총", "SMG", "사라토가", "팬앰 팔머", "사울 브라이트", "레이스", "Problem Solver"],
      rarity: "mythic", art: "assets/sprites/problem-solver-256.png",
      detailArt: "assets/sprites/problem-solver-256.png", showDetailArtInList: true
    },
    {
      id: "ds1-pulsar", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "다라 폴리테크닉 DS1 펄서", description: "다라 폴리테크닉의 파워 기관단총입니다. 각진 몸체를 갖춘 모델로, 신화 무기 버즈소의 기반입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 H10의 윌슨 무기점 등",
        mission: "상점·노획·제작",
        guide: "윌슨을 비롯한 총포상에게 구매하거나 전리품에서 찾습니다. 제작 사양서를 확보하면 제작할 수도 있습니다."
      },
      keywords: ["파워", "기관단총", "SMG", "다라 폴리테크닉", "DS1", "기본형", "Pulsar"],
      rarity: "common", art: "assets/sprites/ds1-pulsar-256.png",
      detailArt: "assets/sprites/ds1-pulsar-256.png", showDetailArtInList: true
    },
    {
      id: "buzzsaw", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "버즈소", description: "다라 폴리테크닉 펄서의 신화 변형입니다. 왓슨의 조직범죄 의뢰에서 옐레나 시도로바와 관련된 제작 사양서를 얻을 수 있습니다.",
      acquisition: {
        location: "왓슨 노스사이드의 NCPD 표식",
        mission: "NCPD 조직범죄 혐의",
        guide: "조직범죄 현장에서 옐레나 시도로바의 제작 사양서를 챙긴 뒤 제작합니다."
      },
      keywords: ["파워", "기관단총", "SMG", "펄서", "왓슨", "옐레나 시도로바", "제작 사양서", "Buzzsaw"],
      rarity: "mythic", art: "assets/sprites/buzzsaw-256.png",
      detailArt: "assets/sprites/buzzsaw-256.png", showDetailArtInList: true
    },
    {
      id: "budget-arms-guillotine", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "버짓 암즈 기요틴", description: "버짓 암즈의 저가형 기관단총입니다. 단순한 몸체와 가느다란 철제 개머리판이 특징입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 H10의 윌슨 무기점 등",
        mission: "상점·노획·제작",
        guide: "윌슨 무기점 판매품이나 전리품을 확인합니다. 제작 사양서를 확보했다면 제작할 수 있습니다."
      },
      keywords: ["파워", "기관단총", "SMG", "버짓 암즈", "저가형", "기본형", "Guillotine"],
      rarity: "common", art: "assets/sprites/budget-arms-guillotine-256.png",
      detailArt: "assets/sprites/budget-arms-guillotine-256.png", showDetailArtInList: true
    },
    {
      id: "guillotine-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "기요틴 X-MOD2", description: "추가 개조가 가능한 신화 기요틴입니다. 팬텀 리버티에서 도그타운의 크레스 스트리트 일대에서 발견할 수 있습니다.",
      acquisition: {
        location: "도그타운 크레스 스트리트 남쪽 컨테이너",
        mission: "팬텀 리버티 · 자유 탐색",
        guide: "빠른 이동 지점 남쪽의 노란 지그재그 계단을 따라 차양이 있는 컨테이너를 찾습니다. 개방에는 신체 또는 테크 능력 10이 필요합니다."
      },
      keywords: ["파워", "기관단총", "SMG", "기요틴", "X-MOD2", "도그타운", "크레스 스트리트", "팬텀 리버티"],
      rarity: "mythic", art: "assets/sprites/guillotine-x-mod2-256.png",
      detailArt: "assets/sprites/guillotine-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "erebus", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "파워",
      name: "미드나이트 암즈 에레보스", description: "사이노슈어 프로젝트와 관련된 신화 기관단총입니다. 블랙월과 관련된 AI가 탑재되어 있으며 팬텀 리버티의 리드 분기에서 등장합니다.",
      acquisition: {
        location: "도그타운 사이노슈어 시설 정비실 → 왓슨 가부키 시장",
        mission: "약간의 손상 → 부식",
        guide: "리드 분기에서 정비실의 제작 사양서와 케르베로스 부품을 시설을 떠나기 전에 확보합니다. ‘부식’에서 요코에게 부품을 해독받아 제작합니다."
      },
      keywords: ["파워", "기관단총", "SMG", "미드나이트 암즈", "사이노슈어", "블랙월", "솔로몬 리드", "팬텀 리버티", "Erebus"],
      rarity: "mythic", art: "assets/sprites/erebus-256.png",
      detailArt: "assets/sprites/erebus-256.png", showDetailArtInList: true
    },
    {
      id: "arasaka-senkoh-lx", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "테크",
      name: "아라사카 센코 LX", description: "아라사카가 만든 테크 기관단총입니다. 길고 각진 몸체가 특징이며 신화 무기 라이쥬의 기본 모델입니다.",
      acquisition: {
        location: "도심 다운타운 진구지 매장",
        mission: "상점·차량 배달",
        guide: "진구지 매장의 판매품을 확인합니다. 엘 카피탄에게 차량을 배달한 보상에서도 등장할 수 있습니다."
      },
      keywords: ["테크", "기관단총", "SMG", "아라사카", "센코 LX", "기본형", "Senkoh LX"],
      rarity: "common", art: "assets/sprites/arasaka-senkoh-lx-256.png",
      detailArt: "assets/sprites/arasaka-senkoh-lx-256.png", showDetailArtInList: true
    },
    {
      id: "raiju", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "테크",
      name: "라이쥬", description: "팬텀 리버티에 등장하는 붉은색 신화 센코입니다. 크레스 스트리트 근처의 ‘범죄 활동 증가’에서 발견할 수 있습니다.",
      acquisition: {
        location: "도그타운 크레스 스트리트 인근 은신처",
        mission: "범죄 활동 증가",
        guide: "표시된 범죄 활동을 마치고 현장의 잠긴 보관실을 열어 내부 보상에서 획득합니다."
      },
      keywords: ["테크", "기관단총", "SMG", "센코 LX", "아라사카", "크레스 스트리트", "범죄 활동 증가", "팬텀 리버티", "Raiju"],
      rarity: "mythic", art: "assets/sprites/raiju-256.png",
      detailArt: "assets/sprites/raiju-256.png", showDetailArtInList: true
    },
    {
      id: "kang-tao-dian", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "스마트",
      name: "캉 타오 G-58 디안", description: "캉 타오의 스마트 기관단총입니다. 나이트 시티의 트라우마 팀이 사용하는 모델로, 잉롱의 기반이 됐습니다.",
      acquisition: {
        location: "왓슨 가부키 등의 무기점 / 헤이우드 비스타 델 레이",
        mission: "상점·노획 / NCPD 조직범죄 혐의",
        guide: "총포상 재고와 전리품을 확인합니다. 비스타 델 레이의 조직범죄 현장에서는 제작 사양서를 확보할 수 있습니다."
      },
      keywords: ["스마트", "기관단총", "SMG", "캉 타오", "G-58", "트라우마 팀", "기본형", "Dian"],
      rarity: "common", art: "assets/sprites/kang-tao-dian-256.png",
      detailArt: "assets/sprites/kang-tao-dian-256.png", showDetailArtInList: true
    },
    {
      id: "yinglong", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "스마트",
      name: "잉롱", description: "캉 타오 디안의 신화 변형입니다. 웰스프링스의 조직범죄 의뢰에 등장하는 덴젤 크라이어와 제작 사양서가 연결됩니다.",
      acquisition: {
        location: "헤이우드 웰스프링스의 NCPD 표식",
        mission: "NCPD 조직범죄 혐의",
        guide: "‘빅 브레인’ 덴젤 크라이어의 제작 사양서를 확보한 뒤 제작합니다."
      },
      keywords: ["스마트", "기관단총", "SMG", "디안", "캉 타오", "웰스프링스", "덴젤 크라이어", "제작 사양서", "Yinglong"],
      rarity: "mythic", art: "assets/sprites/yinglong-256.png",
      detailArt: "assets/sprites/yinglong-256.png", showDetailArtInList: true
    },
    {
      id: "arasaka-shingen", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "스마트",
      name: "아라사카 TKI-20 신겐", description: "아라사카의 스마트 기관단총입니다. 작고 각진 몸체를 갖추고 있으며 신겐 마크 V의 기본 모델입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 H10의 윌슨 무기점 등",
        mission: "상점·노획·제작",
        guide: "총포상의 재고 또는 전리품에서 찾습니다. 제작 사양서를 확보했다면 제작할 수 있습니다."
      },
      keywords: ["스마트", "기관단총", "SMG", "아라사카", "TKI-20", "기본형", "Shingen"],
      rarity: "common", art: "assets/sprites/arasaka-shingen-256.png",
      detailArt: "assets/sprites/arasaka-shingen-256.png", showDetailArtInList: true
    },
    {
      id: "prototype-shingen-mark-v", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "스마트",
      name: "프로토타입: 신겐 마크 V", description: "아라사카 신겐의 시제품입니다. 타케무라와 관련된 임무에서 아라사카 산업단지에 들렀을 때 발견할 수 있습니다.",
      acquisition: {
        location: "산토 도밍고 아라사카 인더스트리얼 파크 667번 컨테이너",
        mission: "야행성 동물",
        guide: "아라사카 창고 외곽의 화물 구역에서 667번 컨테이너를 찾아 내부의 총을 챙깁니다."
      },
      keywords: ["스마트", "기관단총", "SMG", "신겐", "프로토타입", "아라사카 산업단지", "타케무라 고로", "Shingen Mark V"],
      rarity: "mythic", art: "assets/sprites/prototype-shingen-mark-v-256.png",
      detailArt: "assets/sprites/prototype-shingen-mark-v-256.png", showDetailArtInList: true
    },
    {
      id: "ha-7-warden", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "스마트",
      name: "HA-7 워든", description: "도그타운의 핸슨 무기 공장에서 생산한 스마트 기관단총입니다. 산업용 공구를 닮은 외형이 특징입니다.",
      acquisition: {
        location: "도그타운 EBM 페트로켐 스타디움",
        mission: "팬텀 리버티 · 상점·노획",
        guide: "스타디움의 소피아 뒤퐁 무기점 재고를 확인합니다. 바게스트가 있는 ‘범죄 활동 증가’ 구역의 전리품에서도 찾을 수 있습니다."
      },
      keywords: ["스마트", "기관단총", "SMG", "HA-7", "도그타운", "핸슨 무기 공장", "기본형", "Warden"],
      rarity: "common", art: "assets/sprites/ha-7-warden-256.png",
      detailArt: "assets/sprites/ha-7-warden-256.png", showDetailArtInList: true
    },
    {
      id: "chesapeake", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "스마트",
      name: "체서피크", description: "붉은 외관이 특징인 바게스트의 신화 워든입니다. 프라임 게이밍 보상으로 등장했고, 도그타운 보급품 투하에서도 찾을 수 있습니다.",
      acquisition: {
        location: "도그타운 보급품 투하 지점",
        mission: "팬텀 리버티 · 보급 투하",
        guide: "기존 Prime Gaming 보상입니다. 2.1부터 도그타운의 보급 투하 상자에서 나올 수 있습니다."
      },
      keywords: ["스마트", "기관단총", "SMG", "워든", "바게스트", "도그타운", "프라임 게이밍", "보급품 투하", "Chesapeake"],
      rarity: "mythic", art: "assets/sprites/chesapeake-256.png",
      detailArt: "assets/sprites/chesapeake-256.png", showDetailArtInList: true
    },
    {
      id: "pizdets", gameId: "cyberpunk-2077", categoryId: "cyber-smgs", subcategory: "스마트",
      name: "피즈데츠", description: "소음기가 달린 신화 워든입니다. 미스터 핸즈의 의뢰 ‘정글의 스파이’에 등장하는 보리스 리바코프가 소지합니다.",
      acquisition: {
        location: "도그타운의 박물관 의뢰 현장",
        mission: "미스터 핸즈 의뢰 · 정글의 스파이",
        guide: "의뢰를 진행하며 보리스 리바코프의 전리품을 확인합니다."
      },
      keywords: ["스마트", "기관단총", "SMG", "워든", "미스터 핸즈", "정글의 스파이", "보리스 리바코프", "팬텀 리버티", "Pizdets"],
      rarity: "mythic", art: "assets/sprites/pizdets-256.png",
      detailArt: "assets/sprites/pizdets-256.png", showDetailArtInList: true
    },
    {
      id: "nokota-copperhead", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "노코타 D5 코퍼헤드", description: "나이트 시티 곳곳에서 볼 수 있는 노코타의 범용 어썰트 라이플입니다.",
      acquisition: {
        location: "배드랜드 알데칼도 무기점 등",
        mission: "상점·노획·제작",
        guide: "알데칼도 무기점을 비롯한 총포상 재고나 전리품을 확인합니다. 사양서를 갖췄다면 제작할 수 있습니다."
      },
      keywords: ["파워", "노코타", "범용", "돌격소총", "나이트 시티", "Copperhead"],
      rarity: "common", art: "assets/sprites/nokota-copperhead-256.png",
      detailArt: "assets/sprites/nokota-copperhead-256.png", showDetailArtInList: true
    },
    {
      id: "psalm-11-6", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "시편 11:6", description: "착탄 지점 주변에 화상을 입히는 신화 코퍼헤드입니다. 이름은 성경의 시편에서 따왔습니다.",
      acquisition: {
        location: "왓슨 노스사이드 NID: 부두 빠른 이동 지점 남쪽",
        mission: "NCPD 조직범죄 혐의",
        guide: "조직범죄 현장의 톰 아이어에게서 제작 사양서를 확보해 제작합니다."
      },
      keywords: ["파워", "코퍼헤드", "화상", "노스사이드", "제작사양서", "Psalm 11:6"],
      rarity: "mythic", art: "assets/sprites/psalm-11-6-256.png",
      detailArt: "assets/sprites/psalm-11-6-256.png", showDetailArtInList: true
    },
    {
      id: "militech-ajax", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "밀리테크 M251S 아약스", description: "밀리테크의 군용 어썰트 라이플입니다. 모론 라베와 핏불의 바탕이 된 모델입니다.",
      acquisition: {
        location: "산토 도밍고 아로요·란초 코로나도 무기점 / 도그타운",
        mission: "상점·노획·제작",
        guide: "총포상 재고나 전리품을 확인합니다. 도그타운에서는 보급 투하 상자에서 바게스트 도색형도 등장합니다."
      },
      keywords: ["파워", "밀리테크", "군용", "돌격소총", "M251S", "Ajax"],
      rarity: "common", art: "assets/sprites/militech-ajax-256.png",
      detailArt: "assets/sprites/militech-ajax-256.png", showDetailArtInList: true
    },
    {
      id: "moron-labe", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "모론 라베", description: "퍼시피카의 조직범죄 혐의 활동에서 제작사양서를 얻을 수 있는 신화 아약스입니다.",
      acquisition: {
        location: "퍼시피카 웨스트 윈드 아파트 남서쪽",
        mission: "NCPD 조직범죄 혐의",
        guide: "조직범죄 현장에서 안톤 콜레프의 제작 사양서를 챙긴 뒤 제작합니다."
      },
      keywords: ["파워", "아약스", "퍼시피카", "웨스트 윈드 아파트", "제작사양서", "Moron Labe"],
      rarity: "mythic", art: "assets/sprites/moron-labe-256.png",
      detailArt: "assets/sprites/moron-labe-256.png", showDetailArtInList: true
    },
    {
      id: "pit-bull", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "핏불", description: "바게스트 버전의 신화 아약스입니다. 프라임 게이밍 보상으로 처음 등장했으며 도그타운 보급품에서도 획득할 수 있습니다.",
      acquisition: {
        location: "도그타운 보급품 투하 지점",
        mission: "팬텀 리버티 · 보급 투하",
        guide: "기존 Prime Gaming 보상입니다. 2.1부터 도그타운의 보급 투하 상자에서 나올 수 있습니다."
      },
      keywords: ["파워", "아약스", "바게스트", "프라임 게이밍", "도그타운", "보급품 투하", "Pit Bull"],
      rarity: "mythic", art: "assets/sprites/pit-bull-256.png",
      detailArt: "assets/sprites/pit-bull-256.png", showDetailArtInList: true
    },
    {
      id: "arasaka-nowaki", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "아라사카 노와키", description: "마사무네 이전 세대의 아라사카 어썰트 라이플입니다. 아라사카 사병과 타이거 클로 갱단이 사용합니다.",
      acquisition: {
        location: "와카코 의뢰 현장의 욕실 / 일부 무기점",
        mission: "죽음이 우릴 갈라놓을 때까지",
        guide: "의뢰 중 목표 집의 욕실 수납함을 확인합니다. 2.0 이후에는 일부 무기점에서도 판매합니다."
      },
      keywords: ["파워", "아라사카", "타이거 클로", "3점사", "마사무네", "Nowaki"],
      rarity: "common", art: "assets/sprites/arasaka-nowaki-256.png",
      detailArt: "assets/sprites/arasaka-nowaki-256.png", showDetailArtInList: true
    },
    {
      id: "arasaka-masamune", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "아라사카 HJSH-18 마사무네", description: "노와키의 뒤를 잇는 아라사카의 주력 라이플입니다. 2050년대에 설계된 3점사 모델입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 H10의 윌슨 무기점 등",
        mission: "상점·노획·제작",
        guide: "총포상 재고나 전리품을 확인합니다. 제작 사양서를 확보했다면 제작할 수 있습니다."
      },
      keywords: ["파워", "아라사카", "타이거 클로", "3점사", "HJSH-18", "Masamune"],
      rarity: "common", art: "assets/sprites/arasaka-masamune-256.png",
      detailArt: "assets/sprites/arasaka-masamune-256.png", showDetailArtInList: true
    },
    {
      id: "prejudice", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "프레쥬디스", description: "로그 아멘디아레스가 사용하는 신화 마사무네입니다. 같은 소유자의 피스톨 프라이드와 연계 효과가 있습니다.",
      acquisition: {
        location: "왓슨 애프터라이프 장비 준비 구역",
        mission: "로그 경로 · 태양 엔딩",
        guide: "로그와 아라사카 타워로 향하기 전에 애프터라이프의 장비 보관함에서 챙긴 뒤 해당 엔딩을 완료합니다."
      },
      keywords: ["파워", "마사무네", "로그 아멘디아레스", "프라이드", "엔딩", "Prejudice"],
      rarity: "mythic", art: "assets/sprites/prejudice-256.png",
      detailArt: "assets/sprites/prejudice-256.png", showDetailArtInList: true
    },
    {
      id: "da8-umbra", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "다라 폴리테크닉 DA8 움브라", description: "다라 폴리테크닉이 만든 보급형 어썰트 라이플입니다. 같은 계열에 움브라 X-MOD2와 카르멘이 있습니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 H10의 윌슨 무기점 등",
        mission: "상점·노획·제작",
        guide: "윌슨을 비롯한 총포상의 재고와 전리품을 확인합니다. 사양서를 확보하면 제작할 수 있습니다."
      },
      keywords: ["파워", "다라 폴리테크닉", "보급형", "돌격소총", "DA8", "Umbra"],
      rarity: "common", art: "assets/sprites/da8-umbra-256.png",
      detailArt: "assets/sprites/da8-umbra-256.png", showDetailArtInList: true
    },
    {
      id: "umbra-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "움브라 X-MOD2", description: "도그타운의 테라 코그니타 주변에서 찾을 수 있는 신화 움브라입니다. 개조 부품을 장착할 수 있습니다.",
      acquisition: {
        location: "도그타운 테라 코그니타 북서쪽 보급 투하 구역",
        mission: "팬텀 리버티 · 자유 탐색",
        guide: "보급 투하 구역 입구의 철판이 열린 상태에서 안으로 들어가 안쪽 침대 위에 놓인 총을 챙깁니다."
      },
      keywords: ["파워", "움브라", "X-MOD2", "테라 코그니타", "도그타운", "개조 슬롯", "팬텀 리버티"],
      rarity: "mythic", art: "assets/sprites/umbra-x-mod2-256.png",
      detailArt: "assets/sprites/umbra-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "carmen", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "카르멘", description: "팬텀 리버티의 보조 임무 ‘전력을 다해’에서 파코를 도우면 얻을 수 있는 신화 움브라입니다.",
      acquisition: {
        location: "도그타운 블랙 사파이어 앞 바게스트 주둔지",
        mission: "전력을 다해",
        guide: "파코가 살아서 빠져나올 수 있도록 도우면 임무 보상으로 받습니다. 의뢰를 놓쳤다면 도그타운 암시장을 확인합니다."
      },
      keywords: ["파워", "움브라", "파코", "전력을 다해", "도그타운", "팬텀 리버티", "Carmen"],
      rarity: "mythic", art: "assets/sprites/carmen-256.png",
      detailArt: "assets/sprites/carmen-256.png", showDetailArtInList: true
    },
    {
      id: "tsunami-kyubi", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "쓰나미 큐비", description: "쓰나미 디펜스 시스템즈의 반자동 라이플입니다. 이름은 꼬리가 아홉 개인 구미호에서 따왔습니다.",
      acquisition: {
        location: "나이트 시티 무기점 / 도그타운 EBM 페트로켐 스타디움",
        mission: "상점·노획",
        guide: "총포상 재고를 확인하거나 전리품에서 찾습니다. 팬텀 리버티에서는 도그타운 스타디움의 무기점도 확인할 수 있습니다."
      },
      keywords: ["파워", "쓰나미", "구미호", "반자동", "돌격소총", "Kyubi"],
      rarity: "common", art: "assets/sprites/tsunami-kyubi-256.png",
      detailArt: "assets/sprites/tsunami-kyubi-256.png", showDetailArtInList: true
    },
    {
      id: "hawk", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "호크", description: "로잘린드 마이어스가 사용하던 신화 큐비입니다. 마이어스가 떠난 뒤 도그타운 은신처에서 찾을 수 있습니다.",
      acquisition: {
        location: "도그타운 크레스 스트리트의 린도 호텔 은신처 8층",
        mission: "루크레티아, 나의 반향이여",
        guide: "마이어스와 리드가 은신처를 떠난 뒤 돌아와 입구 옆 벽에 기대 놓인 총을 챙깁니다."
      },
      keywords: ["파워", "큐비", "로잘린드 마이어스", "NUSA", "도그타운 은신처", "팬텀 리버티", "Hawk"],
      rarity: "mythic", art: "assets/sprites/hawk-256.png",
      detailArt: "assets/sprites/hawk-256.png", showDetailArtInList: true
    },
    {
      id: "kyubi-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "큐비 X-MOD2", description: "도그타운 카지노 맞은편 물속에 있는 신화 큐비입니다. 개조 부품을 장착할 수 있습니다.",
      acquisition: {
        location: "도그타운 카지노 맞은편 연못",
        mission: "팬텀 리버티 · 자유 탐색",
        guide: "카지노 맞은편 연못으로 잠수해 바닥에 있는 시신 근처에서 줍습니다."
      },
      keywords: ["파워", "큐비", "X-MOD2", "도그타운", "개조 슬롯", "팬텀 리버티"],
      rarity: "mythic", art: "assets/sprites/kyubi-x-mod2-256.png",
      detailArt: "assets/sprites/kyubi-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "chinook", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "치누크", description: "바게스트 버전의 신화 큐비입니다. 프라임 게이밍 보상으로 처음 등장했으며 도그타운 보급품에서도 획득할 수 있습니다.",
      acquisition: {
        location: "도그타운 보급품 투하 지점",
        mission: "팬텀 리버티 · 보급 투하",
        guide: "기존 Prime Gaming 보상입니다. 2.1부터 도그타운의 보급 투하 상자에서 나올 수 있습니다."
      },
      keywords: ["파워", "큐비", "바게스트", "프라임 게이밍", "도그타운", "보급품 투하", "Chinook"],
      rarity: "mythic", art: "assets/sprites/chinook-256.png",
      detailArt: "assets/sprites/chinook-256.png", showDetailArtInList: true
    },
    {
      id: "nokota-sidewinder", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "노코타 D5 사이드와인더", description: "노코타가 코퍼헤드의 프레임을 바탕으로 만든 스마트 어썰트 라이플입니다.",
      acquisition: {
        location: "왓슨 가부키·웨스트브룩 재팬타운 등의 무기점",
        mission: "상점·노획·제작",
        guide: "총포상의 재고와 식스 스트리트의 전리품을 확인합니다. 사양서를 확보하면 제작할 수 있습니다."
      },
      keywords: ["스마트", "노코타", "코퍼헤드", "돌격소총", "D5", "Sidewinder"],
      rarity: "common", art: "assets/sprites/nokota-sidewinder-256.png",
      detailArt: "assets/sprites/nokota-sidewinder-256.png", showDetailArtInList: true
    },
    {
      id: "divided-we-stand", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "디바이디드 위 스탠드", description: "식스 스트리트가 여는 사격 대회 ‘열광의 도가니’에서 받을 수 있는 신화 사이드와인더입니다.",
      acquisition: {
        location: "산토 도밍고 란초 코로나도 식스 스트리트 옥상 파티",
        mission: "열광의 도가니",
        guide: "옥상 파티의 사격 대회에 참가해 지정된 권총으로 44점 이상을 기록하면 우승 보상으로 받을 수 있습니다."
      },
      keywords: ["스마트", "사이드와인더", "식스 스트리트", "열광의 도가니", "사격 대회", "Divided We Stand"],
      rarity: "mythic", art: "assets/sprites/divided-we-stand-256.png",
      detailArt: "assets/sprites/divided-we-stand-256.png", showDetailArtInList: true
    },
    {
      id: "hercules-3ax", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "어썰트 라이플",
      name: "밀리테크 헤라클레스 3AX", description: "팬텀 리버티에 등장하는 밀리테크의 신화 프로토타입입니다. 게임에서 스마트 링크 없이 유도 기능을 사용할 수 있습니다.",
      acquisition: {
        location: "도그타운 바게스트 무기 공장 사격장",
        mission: "미스터 핸즈 의뢰 · 구원으로 가는 길",
        guide: "의뢰 중 무기 공장 내부의 사격장에 들어가 진열된 총을 챙깁니다."
      },
      keywords: ["스마트", "밀리테크", "프로토타입", "스마트 링크", "팬텀 리버티", "Hercules 3AX"],
      rarity: "mythic", art: "assets/sprites/hercules-3ax-256.png",
      detailArt: "assets/sprites/hercules-3ax-256.png", showDetailArtInList: true
    },
    {
      id: "sor-22", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "프리시전 라이플",
      name: "미드나이트 암즈 SOR-22", description: "미드나이트 암즈의 반자동 프리시전 라이플입니다. 프리시전 계열에서 스코프를 장착할 수 있는 모델입니다.",
      acquisition: {
        location: "웨스트브룩 재팬타운·헤이우드 웰스프링스 등의 무기점",
        mission: "상점·노획·제작",
        guide: "총포상 재고나 전리품을 확인합니다. 제작 사양서를 확보했다면 제작할 수 있습니다."
      },
      keywords: ["파워", "미드나이트 암즈", "반자동", "스코프", "정밀 소총", "SOR-22"],
      rarity: "common", art: "assets/sprites/sor-22-256.png",
      detailArt: "assets/sprites/sor-22-256.png", showDetailArtInList: true
    },
    {
      id: "hypercritical", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "프리시전 라이플",
      name: "하이퍼크리티컬", description: "타이니 마이크가 로스토빅 코락을 개조한 신화 프리시전 라이플입니다. 의뢰 ‘콘크리트 우리 함정’에서 찾을 수 있습니다.",
      acquisition: {
        location: "왓슨 가부키 타이니 마이크의 은신처",
        mission: "의뢰 · 콘크리트 감옥 함정",
        guide: "타이니 마이크를 만나는 방의 욕실에서 세면대 옆에 놓인 총을 챙깁니다."
      },
      keywords: ["파워", "타이니 마이크", "로스토빅 코락", "콘크리트 우리 함정", "정밀 소총", "Hypercritical"],
      rarity: "mythic", art: "assets/sprites/hypercritical-256.png",
      detailArt: "assets/sprites/hypercritical-256.png", showDetailArtInList: true
    },
    {
      id: "militech-achilles", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "프리시전 라이플",
      name: "밀리테크 M-179E 아킬레스", description: "밀리테크의 충전식 프리시전 라이플입니다. 애니메이션 ‘엣지러너’에서 맥스택도 사용합니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 H10의 윌슨 무기점 등",
        mission: "상점·노획·제작",
        guide: "총포상에서 구매하거나 전리품에서 찾습니다. 제작 사양서로도 제작할 수 있습니다."
      },
      keywords: ["테크", "밀리테크", "충전", "엣지러너", "맥스택", "M-179E", "Achilles"],
      rarity: "common", art: "assets/sprites/militech-achilles-256.png",
      detailArt: "assets/sprites/militech-achilles-256.png", showDetailArtInList: true
    },
    {
      id: "widow-maker", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "프리시전 라이플",
      name: "위도우 메이커", description: "레이스 갱단의 내쉬가 소지한 신화 아킬레스입니다. 팬앰과 함께 진행하는 ‘갈림길에서’ 임무에 등장합니다.",
      acquisition: {
        location: "배드랜드 레이스 은신처",
        mission: "갈림길에서",
        guide: "팬앰이 내쉬를 찾아가자고 제안할 때 동의하고, 은신처에서 내쉬의 전리품을 챙깁니다."
      },
      keywords: ["테크", "아킬레스", "내쉬", "팬앰 팔머", "갈림길에서", "레이스", "Widow Maker"],
      rarity: "mythic", art: "assets/sprites/widow-maker-256.png",
      detailArt: "assets/sprites/widow-maker-256.png", showDetailArtInList: true
    },
    {
      id: "achilles-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "프리시전 라이플",
      name: "아킬레스 X-MOD2", description: "도그타운 헤비하츠 인근의 은신처에서 찾을 수 있는 신화 아킬레스입니다. 개조 부품을 장착할 수 있습니다.",
      acquisition: {
        location: "도그타운 헤비하츠 북서쪽 육교 건너편",
        mission: "팬텀 리버티 · 자유 탐색",
        guide: "육교를 건너 렐릭 단말 근처의 노란 공사 가림막을 찾습니다. 조니가 언급하는 낙서가 있는 은신처를 확인합니다."
      },
      keywords: ["테크", "아킬레스", "X-MOD2", "헤비하츠", "도그타운", "개조 슬롯", "팬텀 리버티"],
      rarity: "mythic", art: "assets/sprites/achilles-x-mod2-256.png",
      detailArt: "assets/sprites/achilles-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "spt32-grad", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "테크트로니카 SPT32 그라드", description: "신소련의 테크트로니카가 만든 볼트액션 스나이퍼 라이플입니다. 오버워치와 스파키의 바탕이 된 모델입니다.",
      acquisition: {
        location: "산토 도밍고 아로요·란초 코로나도 무기점 등",
        mission: "상점·노획·제작",
        guide: "무기점 재고와 전리품을 확인합니다. 제작 사양서를 확보했다면 제작할 수 있습니다."
      },
      keywords: ["파워", "테크트로니카", "신소련", "볼트액션", "SPT32", "Grad"],
      rarity: "common", art: "assets/sprites/spt32-grad-256.png",
      detailArt: "assets/sprites/spt32-grad-256.png", showDetailArtInList: true
    },
    {
      id: "overwatch", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "오버워치", description: "팬앰과 함께하는 ‘폭풍의 기수들’에서 받는 신화 그라드입니다. 소음기가 달린 스나이퍼 라이플입니다.",
      acquisition: {
        location: "배드랜드 레이스 야영지 → 잉걸스 농장",
        mission: "폭풍의 기수들",
        guide: "팬앰과 사울을 구출하고 농장으로 이동한 뒤 임무를 마치면 팬앰에게서 받습니다."
      },
      keywords: ["파워", "그라드", "팬앰 팔머", "폭풍의 기수들", "소음기", "Overwatch"],
      rarity: "mythic", art: "assets/sprites/overwatch-256.png",
      detailArt: "assets/sprites/overwatch-256.png", showDetailArtInList: true
    },
    {
      id: "o-five", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "오'파이브", description: "애로요의 권투 상대 벅이 소지한 신화 그라드입니다. 게임에서 탄환이 명중하면 폭발합니다.",
      acquisition: {
        location: "산토 도밍고 아로요의 격투장",
        mission: "아로요 격투 시합 (Beat on the Brat: Arroyo)",
        guide: "경기가 시작되기 전에 벅에게 총도 내기로 걸게 한 뒤 시합에서 승리합니다."
      },
      keywords: ["파워", "그라드", "벅", "애로요", "권투", "폭발탄", "O'Five"],
      rarity: "mythic", art: "assets/sprites/o-five-256.png",
      detailArt: "assets/sprites/o-five-256.png", showDetailArtInList: true
    },
    {
      id: "sparky", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "스파키", description: "스캐빈저가 개조한 팬텀 리버티의 신화 그라드입니다. 게임에서 헤드샷을 맞히면 주변에 전기가 퍼집니다.",
      acquisition: {
        location: "도그타운 테라 코그니타의 스캐빈저 은신처",
        mission: "범죄 활동 증가",
        guide: "범죄 활동을 마친 뒤 현장의 에스컬레이터를 따라 위층 보관실로 가서 보상을 확인합니다."
      },
      keywords: ["파워", "그라드", "스캐빈저", "전기", "헤드샷", "팬텀 리버티", "Sparky"],
      rarity: "mythic", art: "assets/sprites/sparky-256.png",
      detailArt: "assets/sprites/sparky-256.png", showDetailArtInList: true
    },
    {
      id: "borzaya", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "보르자야", description: "바게스트 버전의 신화 그라드입니다. 프라임 게이밍 보상으로 처음 등장했으며 도그타운 보급품에서도 획득할 수 있습니다.",
      acquisition: {
        location: "도그타운 보급품 투하 지점",
        mission: "루크레티아, 나의 반향이여 완료 후 보급 투하",
        guide: "해당 메인 임무 이후 도그타운에 주기적으로 떨어지는 보급품 상자에서 얻을 수 있습니다."
      },
      keywords: ["파워", "그라드", "바게스트", "프라임 게이밍", "도그타운", "보급품 투하", "Borzaya"],
      rarity: "mythic", art: "assets/sprites/borzaya-256.png",
      detailArt: "assets/sprites/borzaya-256.png", showDetailArtInList: true
    },
    {
      id: "ndi-osprey", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "노코타 NDI 오스프레이", description: "팬텀 리버티의 ‘날개가 부러진 새’에서 알렉스의 안전가옥 무기고를 찾아가면 얻을 수 있는 신화 스나이퍼 라이플입니다.",
      acquisition: {
        location: "도그타운 모스 바 지하 알렉스의 안전가옥",
        mission: "날개가 부러진 새",
        guide: "안전가옥 무기고 안에서 왼쪽 보관함을 열어 챙깁니다."
      },
      keywords: ["파워", "노코타", "알렉스", "날개가 부러진 새", "팬텀 리버티", "NDI Osprey"],
      rarity: "mythic", art: "assets/sprites/ndi-osprey-256.png",
      detailArt: "assets/sprites/ndi-osprey-256.png", showDetailArtInList: true
    },
    {
      id: "jsh-x12-nobunaga", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "아라사카 JSH-X12 노부나가", description: "타케무라가 건넨 작전 브리핑 샤드에 등장하는 아라사카 스나이퍼 라이플입니다. 게임 인벤토리에서 수집할 수 없는 설정 자료입니다.",
      acquisition: {
        location: "재팬타운 아라사카 퍼레이드 작전 자료",
        mission: "침묵을 깨고 · 설정 자료",
        guide: "타케무라가 건네는 작전 샤드에서 장비 설정을 확인할 수 있습니다. 게임에서 수집 가능한 장비로는 등장하지 않습니다."
      },
      keywords: ["파워", "아라사카", "타케무라 고로", "샤드", "설정 자료", "Nobunaga"],
      rarity: "lore", defaultCollectionState: "unavailable"
    },
    {
      id: "tsunami-nekomata", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "쓰나미 네코마타", description: "쓰나미의 충전식 테크 스나이퍼 라이플입니다. 브레이크스루와 폭스하운드의 바탕이 된 모델입니다.",
      acquisition: {
        location: "도그타운 바게스트·스캐빈저 구역 / 중앙 크레인 보급 구역",
        mission: "팬텀 리버티 · 노획·보급 투하",
        guide: "도그타운의 바게스트나 스캐빈저 저격수 전리품을 확인합니다. 중앙 크레인 주변 보급 투하 상자에서도 나올 수 있습니다."
      },
      keywords: ["테크", "쓰나미", "충전", "브레이크스루", "폭스하운드", "Nekomata"],
      rarity: "common", art: "assets/sprites/tsunami-nekomata-256.png",
      detailArt: "assets/sprites/tsunami-nekomata-256.png", showDetailArtInList: true
    },
    {
      id: "breakthrough", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "브레이크스루", description: "붉은색 스코프가 달린 신화 네코마타입니다. 란초 코로나도의 조직범죄 혐의 활동에서 제작사양서를 얻을 수 있습니다.",
      acquisition: {
        location: "산토 도밍고 란초 코로나도 남쪽",
        mission: "NCPD 조직범죄 혐의",
        guide: "표시된 조직범죄 현장에서 우두머리의 제작 사양서를 회수해 제작합니다."
      },
      keywords: ["테크", "네코마타", "란초 코로나도", "조직범죄 혐의", "제작사양서", "Breakthrough"],
      rarity: "mythic", art: "assets/sprites/breakthrough-256.png",
      detailArt: "assets/sprites/breakthrough-256.png", showDetailArtInList: true
    },
    {
      id: "foxhound", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "폭스하운드", description: "바게스트 버전의 신화 네코마타입니다. 프라임 게이밍 보상으로 처음 등장했으며 도그타운 보급품에서도 획득할 수 있습니다.",
      acquisition: {
        location: "도그타운 보급품 투하 지점",
        mission: "팬텀 리버티 · 보급 투하",
        guide: "기존 Prime Gaming 보상입니다. 2.1부터 도그타운의 보급 투하 상자에서 나올 수 있습니다."
      },
      keywords: ["테크", "네코마타", "바게스트", "프라임 게이밍", "도그타운", "보급품 투하", "Foxhound"],
      rarity: "mythic", art: "assets/sprites/foxhound-256.png",
      detailArt: "assets/sprites/foxhound-256.png", showDetailArtInList: true
    },
    {
      id: "rasetsu", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "쓰나미 라세츠", description: "팬텀 리버티에서 리드와 함께 블랙 사파이어에 잠입하는 임무 도중에 얻는 신화 테크 스나이퍼 라이플입니다.",
      acquisition: {
        location: "도그타운 블랙 사파이어의 저격 위치",
        mission: "내 이름은 알겠지",
        guide: "임무 중 리드를 지원하는 구간에서 사용하는 총으로, 해당 구간을 마치면 자동으로 획득합니다."
      },
      keywords: ["테크", "쓰나미", "솔로몬 리드", "블랙 사파이어", "나찰", "팬텀 리버티", "Rasetsu"],
      rarity: "mythic", art: "assets/sprites/rasetsu-256.png",
      detailArt: "assets/sprites/rasetsu-256.png", showDetailArtInList: true
    },
    {
      id: "tsunami-ashura", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "쓰나미 아슈라", description: "쓰나미가 개발한 스마트 스나이퍼 라이플입니다. 신화 모델 야샤의 바탕이 된 무기입니다.",
      acquisition: {
        location: "디노 의뢰 목표 방 금고 / 재팬타운 등의 무기점",
        mission: "불편한 살인자 / 일반 판매",
        guide: "디노 의뢰 중 목표 방의 금고를 확인합니다. 레벨 54 이상이면 이 금고에서 5++ 등급을 얻을 수 있으며, 일부 무기점에서도 일반형을 구할 수 있습니다."
      },
      keywords: ["스마트", "쓰나미", "스마트 링크", "야샤", "스나이퍼", "Ashura"],
      rarity: "common", art: "assets/sprites/tsunami-ashura-256.png",
      detailArt: "assets/sprites/tsunami-ashura-256.png", showDetailArtInList: true
    },
    {
      id: "yasha", gameId: "cyberpunk-2077", categoryId: "cyber-rifles", subcategory: "스나이퍼 라이플",
      name: "야샤", description: "기간 한정 Twitch 드롭으로 배포된 신화 아슈라입니다. 당시 보상을 계정에 등록한 경우에만 사용할 수 있습니다.",
      acquisition: {
        location: "기간 한정 Twitch 계정 보상",
        mission: "만료된 Twitch 드롭 캠페인",
        guide: "과거 Twitch 드롭 캠페인 보상입니다. 캠페인 기간에 보상을 획득해 계정에 등록한 경우에만 받을 수 있으며, 현재 신규 획득 경로는 확인되지 않습니다."
      },
      keywords: ["스마트", "아슈라", "트위치 드롭", "야차", "개조 슬롯", "Yasha"],
      rarity: "mythic", defaultCollectionState: "unavailable", art: "assets/sprites/yasha-256.png",
      detailArt: "assets/sprites/yasha-256.png", showDetailArtInList: true
    },
    {
      id: "budget-arms-carnage", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "버짓 암즈 카니지", description: "묵직한 몸체가 특징인 버짓 암즈의 파워 샷건입니다. 목스와 거츠의 바탕이 된 모델입니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10의 윌슨 총포상 등",
        mission: "자유 탐색 · 상점 구매",
        guide: "윌슨의 총포상에서 카니지 판매 목록을 확인합니다. 기본형은 여러 총포상에서 취급합니다."
      },
      keywords: ["파워", "버짓 암즈", "산탄총", "목스", "거츠", "Carnage"],
      rarity: "common", art: "assets/sprites/budget-arms-carnage-256.png",
      detailArt: "assets/sprites/budget-arms-carnage-256.png", showDetailArtInList: true
    },
    {
      id: "mox", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "목스", description: "주디 알바레스의 보조 임무를 진행하면 받을 수 있는 신화 카니지입니다. 밝은 도색과 목스 갱단의 문양이 특징입니다.",
      acquisition: {
        location: "왓슨 가부키에 있는 주디의 아파트 부엌",
        mission: "주디의 보조 임무 ‘깊이 빠지다’ 이후",
        guide: "주디의 보조 임무를 마치고 게임 내 시간이 지난 뒤 아파트 부엌 식탁을 확인합니다. 연애 분기에서는 선물을 두었다는 문자가 올 수 있습니다."
      },
      keywords: ["파워", "카니지", "주디 알바레스", "목스 갱단", "보조 임무", "Mox"],
      rarity: "mythic", art: "assets/sprites/mox-256.png",
      detailArt: "assets/sprites/mox-256.png", showDetailArtInList: true
    },
    {
      id: "guts", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "거츠", description: "애니메이션 ‘사이버펑크: 엣지러너’에서 레베카가 사용한 신화 카니지입니다. 기업 플라자의 공원에서 발견할 수 있습니다.",
      acquisition: {
        location: "도심 기업 광장 중앙 공원의 수풀",
        mission: "자유 탐색 · 액트 1 이후",
        guide: "액트 1을 마치고 기업 광장 중앙 공원으로 이동해 수풀에 놓인 레베카의 샷건을 줍습니다."
      },
      keywords: ["파워", "카니지", "레베카", "엣지러너", "기업 플라자", "Guts"],
      rarity: "mythic", art: "assets/sprites/guts-256.png",
      detailArt: "assets/sprites/guts-256.png", showDetailArtInList: true
    },
    {
      id: "constitutional-tactician", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "컨스티튜셔널 암즈 M2038 택티션", description: "컨스티튜셔널 암즈의 파워 샷건입니다. 헤즈맨과 블러디 마리아의 바탕이 된 모델입니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10의 윌슨 총포상 등",
        mission: "자유 탐색 · 상점 구매",
        guide: "레벨 9부터 윌슨의 판매 목록에서 기본형을 확인할 수 있습니다. 팬텀 리버티의 도그타운에는 바게스트 도색 모델도 있습니다."
      },
      keywords: ["파워", "컨스티튜셔널 암즈", "산탄총", "헤즈맨", "블러디 마리아", "Tactician"],
      rarity: "common", art: "assets/sprites/constitutional-tactician-256.png",
      detailArt: "assets/sprites/constitutional-tactician-256.png", showDetailArtInList: true
    },
    {
      id: "headsman", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "헤즈맨", description: "개머리판이 없는 신화 택티션입니다. 노스 오크의 조직범죄 혐의 활동에서 제작사양서를 얻을 수 있습니다.",
      acquisition: {
        location: "웨스트브룩 노스 오크의 임팔라 오토매틱스 공장 부지",
        mission: "NCPD 조직범죄 혐의",
        guide: "수배 현장의 워커 메카닉에게서 헤즈맨 제작사양서를 회수한 뒤 제작 메뉴에서 만듭니다."
      },
      keywords: ["파워", "택티션", "노스 오크", "조직범죄 혐의", "제작사양서", "The Headsman"],
      rarity: "mythic", art: "assets/sprites/headsman-256.png",
      detailArt: "assets/sprites/headsman-256.png", showDetailArtInList: true
    },
    {
      id: "bloody-maria", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "블러디 마리아", description: "낙서와 병뚜껑으로 장식된 신화 택티션입니다. 산토 도밍고에서 엘 카피탄의 의뢰를 모두 완료하면 받을 수 있습니다.",
      acquisition: {
        location: "산토 도밍고의 엘 카피탄 의뢰 구역 · V의 보관함",
        mission: "엘 카피탄의 모든 의뢰 · ‘달려라 캡틴’",
        guide: "산토 도밍고에서 엘 카피탄의 의뢰를 모두 마치고 보상 연락이 오면 V의 보관함을 확인합니다."
      },
      keywords: ["파워", "택티션", "엘 카피탄", "산토 도밍고", "의뢰 보상", "Bloody Maria"],
      rarity: "mythic", art: "assets/sprites/bloody-maria-256.png",
      detailArt: "assets/sprites/bloody-maria-256.png", showDetailArtInList: true
    },
    {
      id: "militech-crusher", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "밀리테크 크러셔", description: "짧고 각진 몸체가 특징인 밀리테크의 파워 샷건입니다. 바게스트의 신화 크러셔는 아메리칸 스태퍼드셔 테리어라고 불립니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10의 윌슨 총포상 등",
        mission: "자유 탐색 · 상점 구매",
        guide: "레벨 17부터 윌슨 총포상의 판매 목록에서 기본형 크러셔를 확인합니다."
      },
      keywords: ["파워", "밀리테크", "산탄총", "바게스트", "아메리칸 스태퍼드셔 테리어", "Crusher"],
      rarity: "common", art: "assets/sprites/militech-crusher-256.png",
      detailArt: "assets/sprites/militech-crusher-256.png", showDetailArtInList: true
    },
    {
      id: "american-staffordshire-terrier", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "아메리칸 스태퍼드셔 테리어", description: "바게스트가 사용하는 신화 크러셔입니다. 레드본이라는 이름으로 처음 등장했으며 도그타운 보급품에서도 찾을 수 있습니다.",
      acquisition: {
        location: "도그타운 보급품 투하 지점",
        mission: "팬텀 리버티 · 보급품 투하",
        guide: "레벨 41 이상에서 도그타운의 반복 보급품 투하 상자를 확인합니다. 레드본으로 소개됐던 과거 프라임 게이밍 보상과 같은 무기입니다."
      },
      keywords: ["파워", "크러셔", "레드본", "바게스트", "도그타운", "보급품 투하", "Amstaff"],
      rarity: "mythic", art: "assets/sprites/american-staffordshire-terrier-256.png",
      detailArt: "assets/sprites/american-staffordshire-terrier-256.png", showDetailArtInList: true
    },
    {
      id: "vst37-pozar", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "테크트로니카 VST-37 포자르", description: "팬텀 리버티에 등장하는 테크트로니카의 파워 샷건입니다. 알라바이와 포자르 X-MOD2의 바탕이 된 모델입니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10의 윌슨 총포상 등",
        mission: "자유 탐색 · 상점 구매",
        guide: "레벨 17부터 윌슨의 판매 목록에서 VST-37 포자르 기본형을 확인합니다."
      },
      keywords: ["파워", "테크트로니카", "팬텀 리버티", "알라바이", "X-MOD2", "VST-37 Pozhar"],
      rarity: "common", art: "assets/sprites/vst37-pozar-256.png",
      detailArt: "assets/sprites/vst37-pozar-256.png", showDetailArtInList: true
    },
    {
      id: "alabai", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "알라바이", description: "팬텀 리버티에 등장하는 신화 포자르입니다. 게임에서 화상을 입은 적에게 치명타 효과가 적용됩니다.",
      acquisition: {
        location: "도그타운 브레이브 아틀라스 인근 보급품 투하 지점",
        mission: "팬텀 리버티 · 보급품 투하",
        guide: "브레이브 아틀라스 인근의 지정 보급품 투하 상자를 엽니다. 놓쳤다면 스타디움의 헤럴드 로에게서 판매 여부를 확인합니다."
      },
      keywords: ["파워", "포자르", "화상", "치명타", "도그타운", "팬텀 리버티", "Alabai"],
      rarity: "mythic", art: "assets/sprites/alabai-256.png",
      detailArt: "assets/sprites/alabai-256.png", showDetailArtInList: true
    },
    {
      id: "pozar-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "포자르 X-MOD2", description: "도그타운 크레스 스트리트 주변에서 찾을 수 있는 신화 포자르입니다. 개조 부품을 장착할 수 있습니다.",
      acquisition: {
        location: "도그타운 크레스 스트리트 남쪽의 크레인 옆 폐건물",
        mission: "팬텀 리버티 · 자유 탐색",
        guide: "게임 내 새벽 1~5시 사이에 크레인을 통해 불이 켜진 층으로 이동합니다. 건물 안 ‘Where’s Johnny?’ 낙서 옆 파티 공간을 확인합니다."
      },
      keywords: ["파워", "포자르", "X-MOD2", "크레스 스트리트", "도그타운", "개조 슬롯", "Pozhar"],
      rarity: "mythic", art: "assets/sprites/pozar-x-mod2-256.png",
      detailArt: "assets/sprites/pozar-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "militech-hks-47", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "밀리테크 HKS-47", description: "왓슨의 의뢰 ‘궁지에 몰리다’에서 윌리엄 헤어 상병이 언급하는 샷건입니다. 장면에는 카니지 모델이 등장하며, HKS-47은 별도의 수집 아이템으로 존재하지 않습니다.",
      acquisition: {
        location: "왓슨 의뢰 현장 · 윌리엄 헤어와의 대화",
        mission: "‘궁지에 몰리다’",
        guide: "신체 능력치로 열리는 대화에서 HKS-47이라는 이름을 확인할 수 있습니다. 장면에는 카니지가 등장하며 HKS-47은 설정상 수집 불가입니다."
      },
      keywords: ["파워", "밀리테크", "윌리엄 헤어", "궁지에 몰리다", "카니지", "HKS-47"],
      rarity: "lore", defaultCollectionState: "unavailable"
    },
    {
      id: "kang-tao-zhuo", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "캉 타오 L-69 주오", description: "캉 타오의 스마트 샷건입니다. 게임 속 표적 추적 기능이 특징이며, 신화형 바 싱 총의 바탕이 된 모델입니다.",
      acquisition: {
        location: "도그타운 바게스트 진지 · 헤이우드 의뢰 현장",
        mission: "자유 탐색 또는 파드레의 ‘예레미야서 읽기’",
        guide: "도그타운 바게스트 진지의 전리품을 확인할 수 있습니다. 헤이우드에서는 카루보 바이레이가 나오는 파드레 의뢰에서도 얻을 수 있습니다."
      },
      keywords: ["스마트", "캉 타오", "표적 추적", "스마트 링크", "바 싱 총", "L-69 Zhuo"],
      rarity: "common", art: "assets/sprites/kang-tao-zhuo-256.png",
      detailArt: "assets/sprites/kang-tao-zhuo-256.png", showDetailArtInList: true
    },
    {
      id: "ba-xing-chong", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "일반 샷건",
      name: "바 싱 총", description: "아담 스매셔의 무기고에 제작사양서가 있는 신화 주오입니다. 에부니케에서 발견할 수 있습니다.",
      acquisition: {
        location: "왓슨 노스사이드 에부니케 선박의 아담 스매셔 무기고",
        mission: "아담 스매셔와 대면하는 엔딩 분기 이후",
        guide: "스매셔의 액세스 토큰을 챙기고 엔딩 이후 에부니케로 돌아갑니다. 선박 무기고 상자에서 바 싱 총 제작사양서를 찾아 제작합니다."
      },
      keywords: ["스마트", "주오", "아담 스매셔", "에부니케", "엔딩", "제작사양서", "Ba Xing Chong"],
      rarity: "mythic", art: "assets/sprites/ba-xing-chong-256.png",
      detailArt: "assets/sprites/ba-xing-chong-256.png", showDetailArtInList: true
    },
    {
      id: "rostovic-igla", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "더블 배럴 샷건",
      name: "로스토빅 DB-4 이글라", description: "목재 부분과 길고 가는 몸체가 특징인 로스토빅의 더블 배럴 샷건입니다. 소베린의 바탕이 된 모델입니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10의 윌슨 총포상 등",
        mission: "자유 탐색 · 상점 구매",
        guide: "윌슨 등 이글라를 취급하는 총포상의 판매 목록에서 DB-4 이글라를 구매합니다."
      },
      keywords: ["파워", "로스토빅", "쌍열 산탄총", "소베린", "DB-4", "Igla"],
      rarity: "common", art: "assets/sprites/rostovic-igla-256.png",
      detailArt: "assets/sprites/rostovic-igla-256.png", showDetailArtInList: true
    },
    {
      id: "sovereign", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "더블 배럴 샷건",
      name: "소베린", description: "목재와 장식 무늬가 돋보이는 신화 이글라입니다. 재팬타운의 조직범죄 혐의 활동에서 제작사양서를 얻을 수 있습니다.",
      acquisition: {
        location: "웨스트브룩 재팬타운의 조직범죄 혐의 현장",
        mission: "NCPD 조직범죄 혐의",
        guide: "이마이 시노부에게서 소베린 제작사양서를 회수한 뒤 제작 메뉴에서 만듭니다."
      },
      keywords: ["파워", "이글라", "재팬타운", "조직범죄 혐의", "제작사양서", "Sovereign"],
      rarity: "mythic", art: "assets/sprites/sovereign-256.png",
      detailArt: "assets/sprites/sovereign-256.png", showDetailArtInList: true
    },
    {
      id: "rostovic-testera", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "더블 배럴 샷건",
      name: "로스토빅 DB-2 테스테라", description: "두꺼운 몸체를 가진 로스토빅의 파워 더블 배럴 샷건입니다. 데저터의 바탕이 된 모델입니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10의 윌슨 총포상 등",
        mission: "자유 탐색 · 상점 구매",
        guide: "윌슨 등 테스테라를 취급하는 총포상의 판매 목록에서 DB-2 테스테라를 구매합니다."
      },
      keywords: ["파워", "로스토빅", "쌍열 산탄총", "데저터", "DB-2", "Testera"],
      rarity: "common", art: "assets/sprites/rostovic-testera-256.png",
      detailArt: "assets/sprites/rostovic-testera-256.png", showDetailArtInList: true
    },
    {
      id: "deserter", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "더블 배럴 샷건",
      name: "데저터", description: "밝은 녹색 도색이 특징인 신화 테스테라입니다. 도그타운 의뢰 ‘제이슨 포먼을 죽인 남자’에서 위치에 대한 단서를 얻을 수 있습니다.",
      acquisition: {
        location: "도그타운 테라 코그니타 인근 다리 아래 차고",
        mission: "‘제이슨 포먼을 죽인 남자’",
        guide: "의뢰를 마친 뒤 다리 아래 주차장에서 오른쪽 두 번째 차고를 찾습니다. 게임 내 키패드에 1975를 입력해 차고 안의 데저터를 챙깁니다."
      },
      keywords: ["파워", "테스테라", "리온 라인더", "제이슨 포먼을 죽인 남자", "도그타운", "Dezerter"],
      rarity: "mythic", art: "assets/sprites/deserter-256.png",
      detailArt: "assets/sprites/deserter-256.png", showDetailArtInList: true
    },
    {
      id: "rostovic-satara", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "더블 배럴 샷건",
      name: "로스토빅 DB-2 사타라", description: "로스토빅의 충전식 테크 더블 배럴 샷건입니다. 브릭이 사용하던 오더의 바탕이 된 모델입니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10의 윌슨 총포상 등",
        mission: "자유 탐색 · 상점 구매",
        guide: "레벨 9부터 윌슨의 판매 목록에서 DB-2 사타라 기본형을 확인할 수 있습니다."
      },
      keywords: ["테크", "로스토빅", "충전", "쌍열 산탄총", "오더", "DB-2 Satara"],
      rarity: "common", art: "assets/sprites/rostovic-satara-256.png",
      detailArt: "assets/sprites/rostovic-satara-256.png", showDetailArtInList: true
    },
    {
      id: "order", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "더블 배럴 샷건",
      name: "오더", description: "멜스트롬의 전 두목 브릭이 쓰던 신화 사타라입니다. 도그타운 스타디움의 암시장에서 만날 수 있습니다.",
      acquisition: {
        location: "도그타운 EBM 페트로켐 스타디움 암시장",
        mission: "팬텀 리버티 · 상점 구매",
        guide: "스타디움 암시장의 총포상 헤럴드 로에게서 오더를 구매합니다."
      },
      keywords: ["테크", "사타라", "브릭", "멜스트롬", "도그타운 암시장", "팬텀 리버티", "Order"],
      rarity: "mythic", art: "assets/sprites/order-256.png",
      detailArt: "assets/sprites/order-256.png", showDetailArtInList: true
    },
    {
      id: "rostovic-palica", gameId: "cyberpunk-2077", categoryId: "cyber-shotguns", subcategory: "더블 배럴 샷건",
      name: "로스토빅 DB-4 팔리카", description: "짧은 몸체와 높은 개머리판이 특징인 로스토빅의 스마트 더블 배럴 샷건입니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10의 윌슨 총포상 · 에부니케 선박 무기고",
        mission: "자유 탐색 · 상점 구매 또는 엔딩 이후 무기고 수색",
        guide: "레벨 9부터 윌슨에게 기본형을 구매할 수 있습니다. 스매셔의 액세스 토큰으로 여는 에부니케 무기고에는 티어 5++ 팔리카도 있습니다."
      },
      keywords: ["스마트", "로스토빅", "쌍열 산탄총", "스마트 링크", "DB-4", "Palica"],
      rarity: "common", art: "assets/sprites/rostovic-palica-256.png",
      detailArt: "assets/sprites/rostovic-palica-256.png", showDetailArtInList: true
    },
    {
      id: "constitutional-defender", gameId: "cyberpunk-2077", categoryId: "cyber-machine-guns", subcategory: "라이트 머신 건",
      name: "컨스티튜셔널 암즈 M2067 디펜더", description: "컨스티튜셔널 암즈의 파워 라이트 머신 건입니다. 몸체 옆에 달린 손잡이가 독특하며 와일드 도그의 바탕이 된 모델입니다.",
      acquisition: {
        location: "헤이우드 웰스프링스의 조직범죄 혐의 현장",
        mission: "NCPD 조직범죄 혐의",
        guide: "잉롱 제작사양서를 얻는 웰스프링스 현장에서 전리품을 확인합니다. 진구지 도색의 디펜더를 얻을 수 있습니다."
      },
      keywords: ["파워", "컨스티튜셔널 암즈", "경기관총", "와일드 도그", "M2067", "Defender"],
      rarity: "common", art: "assets/sprites/constitutional-defender-256.png",
      detailArt: "assets/sprites/constitutional-defender-256.png", showDetailArtInList: true
    },
    {
      id: "wild-dog", gameId: "cyberpunk-2077", categoryId: "cyber-machine-guns", subcategory: "라이트 머신 건",
      name: "와일드 도그", description: "팬텀 리버티에서 바게스트의 수장 커트 핸슨이 소지하는 신화 디펜더입니다.",
      acquisition: {
        location: "도그타운 스타디움의 커트 핸슨 대면 장소",
        mission: "팬텀 리버티 메인 임무 ‘불씨’",
        guide: "리드 쪽 분기에서 핸슨에게서 와일드 도그를 회수합니다. 송버드 쪽 분기에서 놓쳤다면 임무 후 도그타운 암시장을 확인합니다."
      },
      keywords: ["파워", "디펜더", "커트 핸슨", "바게스트", "도그타운", "팬텀 리버티", "Wild Dog"],
      rarity: "mythic", art: "assets/sprites/wild-dog-256.png",
      detailArt: "assets/sprites/wild-dog-256.png", showDetailArtInList: true
    },
    {
      id: "ma70-hb", gameId: "cyberpunk-2077", categoryId: "cyber-machine-guns", subcategory: "라이트 머신 건",
      name: "미드나이트 암즈 MA70 HB", description: "미드나이트 암즈가 경찰과 보안 기관에 공급하는 파워 라이트 머신 건입니다. MA70 HB X-MOD2의 바탕이 된 모델입니다.",
      acquisition: {
        location: "배드랜드 레드 피크스(Red Peaks) 총포상 · 도그타운 스타디움의 소피아 총포상 등",
        mission: "자유 탐색 · 상점 구매",
        guide: "레벨 17부터 총포상의 MA70 HB 판매 목록을 확인합니다. 도그타운에 들어갈 수 있다면 스타디움의 소피아도 취급합니다."
      },
      keywords: ["파워", "미드나이트 암즈", "경기관총", "보안 기관", "X-MOD2", "MA70 HB"],
      rarity: "common", art: "assets/sprites/ma70-hb-256.png",
      detailArt: "assets/sprites/ma70-hb-256.png", showDetailArtInList: true
    },
    {
      id: "ma70-hb-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-machine-guns", subcategory: "라이트 머신 건",
      name: "MA70 HB X-MOD2", description: "도그타운의 추락한 밀리테크 헬기에서 찾을 수 있는 신화 MA70 HB입니다. 광학 조준기가 달려 있으며 개조 부품을 장착할 수 있습니다.",
      acquisition: {
        location: "도그타운 스타디움에서 럭셔리 하이 웰니스 스파로 올라가는 도로",
        mission: "팬텀 리버티 · 자유 탐색",
        guide: "‘NO REGRETS’ 낙서가 있는 추락 헬기를 찾습니다. 신체 10으로 입구의 철판을 치운 뒤 내부를 확인합니다."
      },
      keywords: ["파워", "MA70 HB", "X-MOD2", "도그타운", "추락한 헬기", "개조 슬롯", "팬텀 리버티"],
      rarity: "mythic", art: "assets/sprites/ma70-hb-x-mod2-256.png",
      detailArt: "assets/sprites/ma70-hb-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "mk31-hmg", gameId: "cyberpunk-2077", categoryId: "cyber-machine-guns", subcategory: "헤비 머신 건",
      name: "밀리테크 MK. 31 HMG", description: "포탑과 차량에 탑재되는 밀리테크의 헤비 머신 건입니다. 게임에서 잠시 들고 사용할 수 있으며 인벤토리에 보관할 수 없습니다.",
      acquisition: {
        location: "산드라 도셋 구출 현장 등 중화기 사용 NPC 또는 경비포탑",
        mission: "산드라 도셋 구출 임무 등",
        guide: "게임 중 잠시 들어 사용할 수 있는 임시 장비입니다. 인벤토리에 보관할 수 없어 수집 불가입니다."
      },
      keywords: ["파워", "밀리테크", "중기관총", "임시 장비", "경비포탑", "Mk. 31 HMG"],
      rarity: "common", defaultCollectionState: "unavailable", art: "assets/sprites/mk31-hmg-256.png",
      detailArt: "assets/sprites/mk31-hmg-256.png", showDetailArtInList: true
    },
    {
      id: "militech-aegis-x2", gameId: "cyberpunk-2077", categoryId: "cyber-machine-guns", subcategory: "헤비 머신 건",
      name: "밀리테크 이지스 X2 (경비포탑)", description: "일부 구역의 로컬 네트워크와 스캔 화면에서 확인할 수 있는 밀리테크 경비포탑입니다. 인벤토리에 수집할 수 없는 환경 장치입니다.",
      acquisition: {
        location: "일부 시설의 거치식 경비포탑 · 해당 시설의 로컬 네트워크",
        mission: "시설 탐색 중 스캔",
        guide: "시설 컴퓨터의 로컬 네트워크나 포탑을 스캔할 때 기종을 확인합니다. 환경에 설치된 장치로 수집 불가입니다."
      },
      keywords: ["거치형", "밀리테크", "경비포탑", "환경 장치", "로컬 네트워크", "Aegis X2"],
      rarity: "common", defaultCollectionState: "unavailable", art: "assets/sprites/militech-aegis-x2-256.png",
      detailArt: "assets/sprites/militech-aegis-x2-256.png", showDetailArtInList: true
    },
    {
      id: "steel-pipe", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "강철 파이프", description: "강철 배관을 손에 쥔 채 사용하는 한손 둔기입니다. 주변에 있는 물건을 장비로 삼는 나이트 시티의 생활상이 드러납니다.",
      acquisition: {
        location: "왓슨 등 멜스트롬 활동 구역",
        mission: "별도 임무 없음",
        guide: "강철 파이프를 든 적의 전리품을 확인하세요. 멜스트롬 대원이 이 무기를 들고 나올 수 있습니다."
      },
      keywords: ["한손 둔기", "파이프", "배관", "공구", "나이트 시티", "Steel Pipe"],
      rarity: "common", art: "assets/sprites/steel-pipe-256.png",
      detailArt: "assets/sprites/steel-pipe-256.png", showDetailArtInList: true
    },
    {
      id: "crowbar", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "크로우바", description: "끝이 굽은 지렛대 형태의 한손 둔기입니다. 게임 설명에서 MIT의 이론물리학자를 언급해 ‘하프라이프’를 떠올리게 합니다.",
      acquisition: {
        location: "나이트 시티 일반 전리품",
        mission: "별도 임무 없음",
        guide: "일반 크로우바를 든 적에게서 회수합니다. 도감의 신화 크로우바는 별도의 임무 보상입니다."
      },
      keywords: ["한손 둔기", "지렛대", "공구", "하프라이프", "Crowbar"],
      rarity: "common", art: "assets/sprites/crowbar-256.png",
      detailArt: "assets/sprites/crowbar-256.png", showDetailArtInList: true
    },
    {
      id: "tire-iron", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "타이어 아이언", description: "타이어를 교체할 때 쓰는 차량 정비 공구입니다. 게임에서는 강철 파이프와 크로우바처럼 한손 둔기로 분류됩니다.",
      acquisition: {
        location: "산토 도밍고 란초 코로나도",
        mission: "자유 탐색",
        guide: "Almunecar & Jerez 빠른 이동 지점 인근에서 사이버 사이코 목격 현장 맞은편 집의 현관을 확인하세요."
      },
      keywords: ["한손 둔기", "타이어", "차량 정비", "공구", "Tire Iron"],
      rarity: "common", art: "assets/sprites/tire-iron-256.png",
      detailArt: "assets/sprites/tire-iron-256.png", showDetailArtInList: true
    },
    {
      id: "electric-baton-alpha", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "일렉트릭 배턴 알파", description: "알파 사양의 경찰용 전기 삼단봉입니다. 배턴 세 모델 중 게임 내 충전 시간이 가장 짧습니다.",
      acquisition: {
        location: "왓슨 리틀 차이나, 코치 프레드",
        mission: "상점 구매",
        guide: "메가빌딩 H10의 코치 프레드에게서 알파 모델을 구매할 수 있습니다."
      },
      keywords: ["한손 둔기", "전기 삼단봉", "경찰 장비", "알파", "충전", "Electric Baton Alpha"],
      rarity: "common", art: "assets/sprites/electric-baton-alpha-256.png",
      detailArt: "assets/sprites/electric-baton-alpha-256.png", showDetailArtInList: true
    },
    {
      id: "electric-baton-beta", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "일렉트릭 배턴 베타", description: "베타 사양의 경찰용 전기 삼단봉입니다. 게임 속 제품 설명에는 물속에서 사용하지 말라는 문구가 붙어 있습니다.",
      acquisition: {
        location: "왓슨 리틀 차이나, 코치 프레드",
        mission: "상점 구매",
        guide: "메가빌딩 H10의 코치 프레드에게서 베타 모델을 구매할 수 있습니다."
      },
      keywords: ["한손 둔기", "전기 삼단봉", "경찰 장비", "베타", "충전", "Electric Baton Beta"],
      rarity: "common", art: "assets/sprites/electric-baton-beta-256.png",
      detailArt: "assets/sprites/electric-baton-beta-256.png", showDetailArtInList: true
    },
    {
      id: "electric-baton-gamma", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "일렉트릭 배턴 감마", description: "감마 사양의 경찰용 전기 삼단봉입니다. 배턴 세 모델 중 게임 내 충전 시간이 가장 길고 감전 확률이 가장 높습니다.",
      acquisition: {
        location: "왓슨 리틀 차이나, 코치 프레드",
        mission: "상점 구매",
        guide: "메가빌딩 H10의 코치 프레드에게서 감마 모델을 구매할 수 있습니다."
      },
      keywords: ["한손 둔기", "전기 삼단봉", "경찰 장비", "감마", "감전", "Electric Baton Gamma"],
      rarity: "common", art: "assets/sprites/electric-baton-gamma-256.png",
      detailArt: "assets/sprites/electric-baton-gamma-256.png", showDetailArtInList: true
    },
    {
      id: "tinker-bell", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "팅커벨", description: "에지우드 농장에서 발견할 수 있는 신화 한손 둔기입니다. 가축용 전기충격기를 닮은 외형이 특징입니다.",
      acquisition: {
        location: "배드랜드 에지우드 농장, 피터 팬의 집",
        mission: "보조 임무 ‘사냥’",
        guide: "리버와 농장에 도착하면 집 안의 책상 아래 스위치를 눌러 비밀 보안실을 여세요. 방 안에서 팅커벨을 챙길 수 있습니다."
      },
      keywords: ["에지우드 농장", "피터 팬", "전기충격기", "리버 워드", "Tinker Bell"],
      rarity: "mythic", art: "assets/sprites/tinker-bell-256.png",
      detailArt: "assets/sprites/tinker-bell-256.png", showDetailArtInList: true
    },
    {
      id: "murphys-law", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "머피의 법칙", description: "도그타운의 바게스트 간부 알버트 머피가 사용하는 신화 일렉트릭 배턴입니다. 팬텀 리버티의 ‘불씨’에 등장합니다.",
      acquisition: {
        location: "도그타운 EBM 페트로켐 스타디움",
        mission: "팬텀 리버티 주 임무 ‘불씨’",
        guide: "연구실에서 송버드의 편을 든 뒤 스타디움 탈출 도중 알버트 머피의 전리품을 확인하세요."
      },
      keywords: ["일렉트릭 배턴", "알버트 머피", "바게스트", "불씨", "팬텀 리버티", "Murphy's Law"],
      rarity: "mythic", art: "assets/sprites/murphys-law-256.png",
      detailArt: "assets/sprites/murphys-law-256.png", showDetailArtInList: true
    },
    {
      id: "cottonmouth", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "코튼마우스", description: "리퍼닥 핑거스의 방에서 찾을 수 있는 신화 둔기입니다. 장식이 달린 지팡이의 외형이 특징입니다.",
      acquisition: {
        location: "재팬타운 지그지그 스트리트, 핑거스의 진료소",
        mission: "주 임무 ‘미지의 쾌락’",
        guide: "이블린의 행방을 묻기 위해 핑거스를 만나면 침실의 침대를 확인하세요. 임무를 끝낸 뒤에도 돌아가서 회수할 수 있습니다."
      },
      keywords: ["지팡이", "핑거스", "리퍼닥", "이블린 파커", "Cottonmouth"],
      rarity: "mythic", art: "assets/sprites/cottonmouth-256.png",
      detailArt: "assets/sprites/cottonmouth-256.png", showDetailArtInList: true
    },
    {
      id: "sir-john-phallustiff", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "존 팔루스티프 경", description: "메레디스 스타우트와 관련된 보조 임무에서 얻는 신화 둔기입니다. 나이트 시티의 성인용품을 패러디한 아이템입니다.",
      acquisition: {
        location: "왓슨 가부키, 노텔 모텔 6호실",
        mission: "보조 임무 ‘모피를 입은 비너스’",
        guide: "‘방문 수령’에서 메레디스를 만난 뒤 받은 감염된 신용 칩으로 결제하세요. 이후 메레디스의 연락에 응하고, 모텔 만남을 마친 뒤 침대 위 아이템을 챙기세요."
      },
      keywords: ["메레디스 스타우트", "밀리테크", "보조 임무", "보상", "Sir John Phallustiff"],
      rarity: "mythic", art: "assets/sprites/sir-john-phallustiff-256.png",
      detailArt: "assets/sprites/sir-john-phallustiff-256.png", showDetailArtInList: true
    },
    {
      id: "bfc-9000", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "BFC 9000", description: "란초 코로나도 댐 인근의 휴고 셀빅이 소지한 신화 둔기입니다. 존 팔루스티프 경의 외형을 바탕으로 한 색상 변형입니다.",
      acquisition: {
        location: "란초 코로나도 페트로켐 댐 남쪽 절벽",
        mission: "자유 탐색",
        guide: "댐 뷰포인트에서 남쪽 도로를 따라가다 절벽 중턱의 AV 추락지로 내려가세요. 휴고 셀빅이 무기를 꺼낸 뒤 전리품으로 회수할 수 있습니다."
      },
      keywords: ["휴고 셀빅", "란초 코로나도", "추락한 AV", "존 팔루스티프 경", "BFC 9000"],
      rarity: "mythic", art: "assets/sprites/bfc-9000-256.png",
      detailArt: "assets/sprites/bfc-9000-256.png", showDetailArtInList: true
    },
    {
      id: "iconic-crowbar", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "한손 둔기",
      name: "크로우바", description: "팬텀 리버티의 ‘약간의 손상’ 도중에 찾을 수 있는 신화 크로우바입니다. 사이노슈어 시설에 등장합니다.",
      acquisition: {
        location: "도그타운 사이노슈어 시설 진입로",
        mission: "팬텀 리버티 주 임무 ‘약간의 손상’",
        guide: "‘불씨’에서 리드의 편을 들면 이어지는 분기입니다. 추락한 맥스택 차량 아래쪽에서 신체 20이 필요한 철문을 열고 안의 상자를 확인하세요."
      },
      keywords: ["지렛대", "사이노슈어", "약간의 손상", "팬텀 리버티", "Iconic Crowbar"],
      rarity: "mythic", art: "assets/sprites/iconic-crowbar-256.png",
      detailArt: "assets/sprites/iconic-crowbar-256.png", showDetailArtInList: true
    },
    {
      id: "hammer", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "해머류",
      name: "해머", description: "묵직한 금속 헤드와 긴 손잡이를 가진 기본 해머입니다. 사스콰치의 해머와 같은 해머류로 분류됩니다.",
      acquisition: {
        location: "산토 도밍고 란초 코로나도, 애니멀 근접 무기 상인",
        mission: "상점 구매",
        guide: "란초 코로나도의 근접 무기 상인에게서 일반 해머를 구매할 수 있습니다."
      },
      keywords: ["망치", "양손 장비", "공구", "사스콰치", "Hammer"],
      rarity: "common", art: "assets/sprites/hammer-256.png",
      detailArt: "assets/sprites/hammer-256.png", showDetailArtInList: true
    },
    {
      id: "sasquatch-hammer", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "해머류",
      name: "사스콰치의 해머", description: "애니멀 갱단의 사스콰치가 사용하는 신화 해머입니다. 퍼시피카의 그랜드 임페리얼 몰에서 등장합니다.",
      acquisition: {
        location: "퍼시피카 그랜드 임페리얼 몰",
        mission: "주 임무 ‘외줄타기’",
        guide: "몰 안에서 사스콰치가 등장하는 구역의 바닥을 확인하세요. 사스콰치가 해머를 집기 전이나 대면이 끝난 뒤 회수할 수 있습니다."
      },
      keywords: ["사스콰치", "애니멀", "퍼시피카", "그랜드 임페리얼 몰", "Sasquatch's Hammer"],
      rarity: "mythic", art: "assets/sprites/sasquatch-hammer-256.png",
      detailArt: "assets/sprites/sasquatch-hammer-256.png", showDetailArtInList: true
    },
    {
      id: "caretakers-spade", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "해머류",
      name: "관리인의 삽", description: "아라사카 타워의 정원에서 찾을 수 있는 신화 둔기입니다. ‘더 위쳐 3’에 등장한 관리인의 삽을 바탕으로 했습니다.",
      acquisition: {
        location: "아라사카 타워 내부 정글 정원",
        mission: "엔딩 임무 ‘천국의 문을 두드리다’",
        guide: "로그와 함께 아라사카 타워에 들어가는 분기에서 정글 정원에 도착하면, 통과하기 전에 바위 옆에 놓인 삽을 챙기세요."
      },
      keywords: ["아라사카 타워", "정원", "태양 루트", "더 위쳐 3", "Caretaker's Spade"],
      rarity: "mythic", art: "assets/sprites/caretakers-spade-256.png",
      detailArt: "assets/sprites/caretakers-spade-256.png", showDetailArtInList: true
    },
    {
      id: "baseball-bat", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "양손 둔기",
      name: "야구 방망이", description: "나이트 시티에서 볼 수 있는 기본형 야구 방망이입니다. X-MOD2와 금도금 야구 방망이의 바탕이 된 모델입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나, 코치 프레드",
        mission: "상점 구매",
        guide: "메가빌딩 H10의 코치 프레드 재고에서 일반 야구 방망이를 확인하세요. 란초 코로나도의 애니멀 근접 무기 상인도 판매합니다."
      },
      keywords: ["방망이", "야구", "X-MOD2", "금도금 야구 방망이", "Baseball Bat"],
      rarity: "common", art: "assets/sprites/baseball-bat-256.png",
      detailArt: "assets/sprites/baseball-bat-256.png", showDetailArtInList: true
    },
    {
      id: "kanabo", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "양손 둔기",
      name: "카나보", description: "금속 돌기가 늘어선 몸통과 긴 손잡이가 특징인 양손 둔기입니다. 게임에서 야구 방망이와 같은 계열로 분류됩니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 또는 타이거 클로 활동 구역",
        mission: "상점 구매 또는 적 전리품",
        guide: "코치 프레드의 재고를 확인하세요. 카나보를 든 타이거 클로 중장갑 대원에게서도 회수할 수 있습니다."
      },
      keywords: ["곤봉", "금속 돌기", "야구 방망이", "양손 장비", "Kanabo"],
      rarity: "common", art: "assets/sprites/kanabo-256.png",
      detailArt: "assets/sprites/kanabo-256.png", showDetailArtInList: true
    },
    {
      id: "baseball-bat-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "양손 둔기",
      name: "야구 방망이 X-MOD2", description: "몸통에 금속 장식이 달린 신화 야구 방망이입니다. 도그타운에서 발견할 수 있으며 개조 부품을 장착할 수 있습니다.",
      acquisition: {
        location: "도그타운 헤비 하츠 맞은편 육교",
        mission: "팬텀 리버티 자유 탐색",
        guide: "녹색 그래피티 벽을 지나 밀리테크 렐릭 단말을 찾으세요. 단말 뒤 다리를 건넌 뒤 막다른 곳의 매트리스 뒤를 확인하면 됩니다."
      },
      keywords: ["야구 방망이", "도그타운", "개조 슬롯", "팬텀 리버티", "Baseball Bat X-MOD2"],
      rarity: "mythic", art: "assets/sprites/baseball-bat-x-mod2-256.png",
      detailArt: "assets/sprites/baseball-bat-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "gold-plated-baseball-bat", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "양손 둔기",
      name: "금도금 야구 방망이", description: "금빛 도금과 볼트 장식이 돋보이는 신화 야구 방망이입니다. 조니 실버핸드 관련 임무 도중 데니의 집 수영장에서 찾을 수 있습니다.",
      acquisition: {
        location: "웨스트브룩 노스 오크, 데니의 저택",
        mission: "보조 임무 ‘두 번째 갈등’",
        guide: "사무라이 멤버들을 모으는 중 데니와 헨리의 언쟁을 마치면, 시멘트가 채워진 수영장에서 방망이를 주우세요."
      },
      keywords: ["야구 방망이", "데니", "조니 실버핸드", "사무라이", "Gold-Plated Baseball Bat"],
      rarity: "mythic", art: "assets/sprites/gold-plated-baseball-bat-256.png",
      detailArt: "assets/sprites/gold-plated-baseball-bat-256.png", showDetailArtInList: true
    },
    {
      id: "baby-boomer", gameId: "cyberpunk-2077", categoryId: "cyber-blunt", subcategory: "양손 둔기",
      name: "베이비 부머", description: "팬텀 리버티의 도그타운에서 얻는 신화 방망이입니다. 리나 말리나의 BD 촬영 의뢰에서 보상으로 받을 수 있습니다.",
      acquisition: {
        location: "도그타운 브레인포리엄 BD 가게 카운터",
        mission: "팬텀 리버티 보조 임무 ‘멍하고 혼돈스러운’",
        guide: "리나를 섭외해 자매 또는 복제인간 이야기로 BD 촬영을 끝내세요. 가게를 나가기 전에 카운터에 놓인 방망이를 챙기면 됩니다."
      },
      keywords: ["리나 말리나", "브레인댄스", "멍하고 혼돈스러운", "도그타운", "팬텀 리버티", "Baby Boomer"],
      rarity: "mythic", art: "assets/sprites/baby-boomer-256.png",
      detailArt: "assets/sprites/baby-boomer-256.png", showDetailArtInList: true
    },
    {
      id: "machete", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "마체테류",
      name: "마체테", description: "넓은 칼날을 가진 기본형 마체테입니다. 나이트 시티에서는 갱단마다 도색이나 외형이 다른 변형도 볼 수 있습니다.",
      acquisition: {
        location: "나이트 시티 근접 무기 상점",
        mission: "상점 구매 또는 적 전리품",
        guide: "근접 무기 상인의 재고에서 마체테를 구매할 수 있습니다. 마체테를 든 적에게서도 회수할 수 있습니다."
      },
      keywords: ["넓은 칼날", "발렌티노", "멜스트롬", "나이트 시티", "Machete"],
      rarity: "common", art: "assets/sprites/machete-256.png",
      detailArt: "assets/sprites/machete-256.png", showDetailArtInList: true
    },
    {
      id: "kukri", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "마체테류",
      name: "쿠크리", description: "앞쪽으로 굽은 칼날이 특징인 근접 무기입니다. 게임 도감에서는 마체테 계열로 분류됩니다.",
      acquisition: {
        location: "웨스트브룩 재팬타운, 스펙터 쳉",
        mission: "상점 구매",
        guide: "재팬타운의 근접 무기 상인 스펙터 쳉이 판매하는 장비를 확인하세요. 재고에 따라 쿠크리가 등장합니다."
      },
      keywords: ["굽은 칼날", "마체테", "부두 보이즈", "체리 블러섬 마켓", "Kukri"],
      rarity: "common", art: "assets/sprites/kukri-256.png",
      detailArt: "assets/sprites/kukri-256.png", showDetailArtInList: true
    },
    {
      id: "razor", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "마체테류",
      name: "레이저", description: "면도칼을 닮은 칼날이 특징인 테크트로니카제 블레이드입니다. 신화 모델인 볼코다프의 바탕입니다.",
      acquisition: {
        location: "왓슨 리틀 차이나 또는 도그타운 EBM 페트로켐 스타디움",
        mission: "상점 구매",
        guide: "코치 프레드의 근접 무기 상점에서 레이저를 확인하세요. 팬텀 리버티에서는 스타디움 무기 상점에서도 구할 수 있습니다."
      },
      keywords: ["테크트로니카", "면도칼", "마체테", "볼코다프", "Razor"],
      rarity: "common", art: "assets/sprites/razor-256.png",
      detailArt: "assets/sprites/razor-256.png", showDetailArtInList: true
    },
    {
      id: "volkodav", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "마체테류",
      name: "볼코다프", description: "팬텀 리버티의 신화 레이저입니다. 미스터 핸즈의 의뢰 ‘다저를 기다리며’가 진행되는 지하 주차장에서 찾을 수 있습니다.",
      acquisition: {
        location: "다저의 구 NCPD 건물 지하 주차장",
        mission: "팬텀 리버티 의뢰 ‘다저를 기다리며’",
        guide: "미스터 핸즈의 의뢰 도중 경찰들과 건물을 빠져나가는 길에 지하 주차장의 컨테이너를 열어 볼코다프를 챙기세요."
      },
      keywords: ["테크트로니카", "레이저", "다저를 기다리며", "미스터 핸즈", "팬텀 리버티", "Volkodav"],
      rarity: "mythic", art: "assets/sprites/volkodav-256.png",
      detailArt: "assets/sprites/volkodav-256.png", showDetailArtInList: true
    },
    {
      id: "butchers-cleaver", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "투척 불가 식칼",
      name: "도살자의 클리버", description: "‘웰컴 투 퍼시피카’에서 플래시드가 사용하는 신화 중식도입니다. 게임에서는 근접 전용 블레이드로 분류됩니다.",
      acquisition: {
        location: "퍼시피카, 플래시드를 처음 만나는 정육점",
        mission: "주 임무 ‘웰컴 투 퍼시피카’",
        guide: "플래시드가 내려놓은 식칼을 정육점 작업대에서 주우세요. 놓쳤다면 팬텀 리버티의 도그타운 암시장을 확인할 수 있습니다."
      },
      keywords: ["중식도", "플래시드", "웰컴 투 퍼시피카", "부두 보이즈", "Butcher's Cleaver"],
      rarity: "mythic", art: "assets/sprites/butchers-cleaver-256.png",
      detailArt: "assets/sprites/butchers-cleaver-256.png", showDetailArtInList: true
    },
    {
      id: "cut-o-matic", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "톱날검",
      name: "컷오매틱", description: "버짓 암즈가 만든 톱날검입니다. 길게 드러난 톱날과 각진 모터 덮개가 특징입니다.",
      acquisition: {
        location: "왓슨 노스사이드, 멜스트롬 히트",
        mission: "상점 구매 또는 적 전리품",
        guide: "멜스트롬 무기 상점의 재고를 확인하세요. 컷오매틱을 든 멜스트롬 대원에게서도 얻을 수 있습니다."
      },
      keywords: ["버짓 암즈", "톱날", "체인소드", "X-MOD2", "Cut-O-Matic"],
      rarity: "common", art: "assets/sprites/cut-o-matic-256.png",
      detailArt: "assets/sprites/cut-o-matic-256.png", showDetailArtInList: true
    },
    {
      id: "cut-o-matic-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "톱날검",
      name: "컷오매틱 X-MOD2", description: "도그타운 테라 코그니타 주변에서 찾을 수 있는 신화 톱날검입니다. 개조 부품을 장착할 수 있습니다.",
      acquisition: {
        location: "도그타운 테라 코그니타 남서쪽 협곡",
        mission: "팬텀 리버티 자유 탐색",
        guide: "빠른 이동 지점 남서쪽에서 둘레에 돌출부가 있는 둥근 건물을 찾으세요. 건물 아래 협곡에 있는 시신에서 회수합니다."
      },
      keywords: ["컷오매틱", "테라 코그니타", "도그타운", "개조 슬롯", "팬텀 리버티", "Cut-O-Matic X-MOD2"],
      rarity: "mythic", art: "assets/sprites/cut-o-matic-x-mod2-256.png",
      detailArt: "assets/sprites/cut-o-matic-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "katana", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "카타나", description: "길고 굽은 칼날을 가진 기본형 카타나입니다. 나이트 시티에서는 전통적인 외형과 기계식 외형을 모두 볼 수 있습니다.",
      acquisition: {
        location: "웨스트브룩 재팬타운, 스펙터 쳉",
        mission: "상점 구매",
        guide: "재팬타운의 스펙터 쳉이 판매하는 일반 카타나를 확인하세요."
      },
      keywords: ["곡선 칼날", "기계식", "전통형", "나이트 시티", "Katana"],
      rarity: "common", art: "assets/sprites/katana-256.png",
      detailArt: "assets/sprites/katana-256.png", showDetailArtInList: true
    },
    {
      id: "black-unicorn", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "검은 유니콘", description: "검은 칼날의 룬 문자가 특징인 신화 카타나입니다. CD PROJEKT RED 계정으로 내 보상을 등록하면 받을 수 있습니다.",
      acquisition: {
        location: "V의 아파트 장비 보관함",
        mission: "공식 MY REWARDS 기본 게임 보상",
        guide: "PC의 REDlauncher 또는 게임 메뉴의 MY REWARDS에 CD PROJEKT RED 계정으로 로그인하고 플레이하세요. 이후 아파트의 장비 보관함에서 받습니다."
      },
      keywords: ["내 보상", "MY REWARDS", "룬 문자", "더 위쳐", "Black Unicorn"],
      rarity: "mythic", art: "assets/sprites/black-unicorn-256.png",
      detailArt: "assets/sprites/black-unicorn-256.png", showDetailArtInList: true
    },
    {
      id: "satori", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "사토리", description: "아라사카 사부로가 소유했던 신화 카타나입니다. 콘페키 플라자에서 진행되는 ‘작업’ 임무에 등장하며 네한과 연계 효과가 있습니다.",
      acquisition: {
        location: "콘페키 플라자 옥상, 사부로의 AV",
        mission: "주 임무 ‘작업’",
        guide: "펜트하우스 사건 이후 탈출하기 전에 위층으로 올라가 새로 열린 유리문을 지나세요. 옥상의 사부로 전용 AV 내부에서 회수할 수 있습니다."
      },
      keywords: ["아라사카 사부로", "콘페키 플라자", "네한", "작업", "Satori"],
      rarity: "mythic", art: "assets/sprites/satori-256.png",
      detailArt: "assets/sprites/satori-256.png", showDetailArtInList: true
    },
    {
      id: "cocktail-stick", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "칵테일 스틱", description: "분홍빛이 특징인 신화 카타나입니다. ‘무의식적 사랑’ 임무에서 클라우드의 분장실을 조사하면 발견할 수 있습니다.",
      acquisition: {
        location: "재팬타운 메가빌딩 H8, 클라우드 VIP 분장실",
        mission: "주 임무 ‘무의식적 사랑’",
        guide: "클라우드 VIP 층에 올라가 분장실을 찾아 안쪽에 놓인 분홍색 카타나를 회수하세요."
      },
      keywords: ["클라우드", "분장실", "무의식적 사랑", "분홍색", "Cocktail Stick"],
      rarity: "mythic", art: "assets/sprites/cocktail-stick-256.png",
      detailArt: "assets/sprites/cocktail-stick-256.png", showDetailArtInList: true
    },
    {
      id: "scalpel", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "스칼펠", description: "하늘색 손잡이와 코등이가 특징인 신화 카타나입니다. 의료인을 돕는 ‘NUMBER ONE!’ 보조 임무의 보상입니다.",
      acquisition: {
        location: "왓슨 가부키, 데니스와 만나는 배송 지점",
        mission: "보조 임무 ‘최고의 의사!’",
        guide: "애프터라이프에서 데니스의 의뢰를 받아 하루요시를 배송 지점으로 데려가세요. 임무를 마친 뒤 데니스 옆 드럼통에 기대 놓인 카타나를 주우면 됩니다."
      },
      keywords: ["NUMBER ONE!", "보조 임무", "하늘색", "산데비스탄", "Scalpel"],
      rarity: "mythic", art: "assets/sprites/scalpel-256.png",
      detailArt: "assets/sprites/scalpel-256.png", showDetailArtInList: true
    },
    {
      id: "jinchu-maru", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "진추-마루", description: "타케무라에게서 오다 산다유에게 전해진 신화 카타나입니다. 검은 칼날에는 아라사카 로고가 새겨져 있습니다.",
      acquisition: {
        location: "재팬타운, 아라사카 퍼레이드 구역",
        mission: "주 임무 ‘침묵을 깨고’",
        guide: "하나코의 경호원 오다 산다유와 대면한 뒤 오다의 전리품에서 회수하세요. 오다를 살려 주는 선택을 해도 챙길 수 있습니다."
      },
      keywords: ["오다 산다유", "타케무라 고로", "아라사카", "검은 칼날", "Jinchu-maru"],
      rarity: "mythic", art: "assets/sprites/jinchu-maru-256.png",
      detailArt: "assets/sprites/jinchu-maru-256.png", showDetailArtInList: true
    },
    {
      id: "tsumetogi", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "쓰메토기", description: "노란 손잡이가 특징인 신화 카타나입니다. 주디의 이야기에서 방문하는 클라우드 펜트하우스의 탁자에서 찾을 수 있습니다.",
      acquisition: {
        location: "클라우드 펜트하우스, 타이거 클로 회의실",
        mission: "주디 보조 임무 ‘물고기자리’",
        guide: "펜트하우스 회의실의 탁자에 놓인 검을 확인하세요. 회의 결과와 관계없이 획득 가능합니다."
      },
      keywords: ["주디 알바레스", "클라우드", "펜트하우스", "노란 손잡이", "Tsumetogi"],
      rarity: "mythic", art: "assets/sprites/tsumetogi-256.png",
      detailArt: "assets/sprites/tsumetogi-256.png", showDetailArtInList: true
    },
    {
      id: "byakko", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "뱍코", description: "코등이 없는 매끈한 외형이 특징인 신화 카타나입니다. 오카다 와카코의 의뢰를 모두 완료하면 받을 수 있습니다.",
      acquisition: {
        location: "V의 아파트 장비 보관함",
        mission: "와카코 의뢰 완료 보상 ‘전문 과부’",
        guide: "웨스트브룩에서 오카다 와카코의 픽서 의뢰 8건을 모두 완료하세요. 와카코에게서 연락이 오면 아파트 보관함에서 뱍코를 받습니다."
      },
      keywords: ["오카다 와카코", "픽서", "의뢰 보상", "시코미카타나", "Byakko"],
      rarity: "mythic", art: "assets/sprites/byakko-256.png",
      detailArt: "assets/sprites/byakko-256.png", showDetailArtInList: true
    },
    {
      id: "errata", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "카타나",
      name: "에라타", description: "붉게 빛나는 칼날이 특징인 신화 카타나입니다. ‘발열 카타나’라는 이름으로도 알려져 있으며 게임에서 화상 효과가 있습니다.",
      acquisition: {
        location: "스캐빈저 XBD 작업장 지하 화장터",
        mission: "주 임무 ‘무질서’",
        guide: "주디와 이블린을 찾는 중 버려진 발전소 지하로 들어가세요. 시신이 놓인 방의 화로 안쪽을 확인하면 에라타가 있습니다."
      },
      keywords: ["발열 카타나", "붉은 칼날", "화상", "카타나", "Errata"],
      rarity: "mythic", art: "assets/sprites/errata-256.png",
      detailArt: "assets/sprites/errata-256.png", showDetailArtInList: true
    },
    {
      id: "gwynbleidd", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "검",
      name: "그윈블리드", description: "게롤트에게서 영감을 받은 신화 검입니다. ‘더 위쳐 3’를 연동한 CD PROJEKT RED 계정으로 팬텀 리버티를 플레이하면 내 보상으로 받을 수 있습니다.",
      acquisition: {
        location: "V의 아파트 장비 보관함",
        mission: "공식 MY REWARDS 팬텀 리버티 보상",
        guide: "위쳐 3: 와일드 헌트와 연동한 CD PROJEKT RED 계정으로 팬텀 리버티에 로그인하고 플레이하세요. 아파트 장비 보관함에서 보상을 받습니다."
      },
      keywords: ["게롤트", "더 위쳐 3", "팬텀 리버티", "내 보상", "MY REWARDS", "Gwynbleidd"],
      rarity: "mythic", art: "assets/sprites/gwynbleidd-256.png",
      detailArt: "assets/sprites/gwynbleidd-256.png", showDetailArtInList: true
    },
    {
      id: "sihil", gameId: "cyberpunk-2077", categoryId: "cyber-blades", subcategory: "검",
      name: "시힐", description: "2.5 업데이트에서 추가된 위쳐 테마 신화 검입니다. 아리아드네의 메시지 이후 V의 아파트에 도착하는 선물에 들어 있습니다.",
      acquisition: {
        location: "왓슨 메가빌딩 H10, V의 기본 아파트",
        mission: "2.5 업데이트 아리아드네 문자 보상",
        guide: "아리아드네의 문자에 호의적으로 답하고 배송 안내를 기다리세요. 기본 아파트 입구 왼쪽에 도착한 상자를 열면 시힐을 받을 수 있습니다."
      },
      keywords: ["아리아드네", "V의 아파트", "더 위쳐 3", "2.5 업데이트", "Sihil"],
      rarity: "mythic", art: "assets/sprites/sihil-256.png",
      detailArt: "assets/sprites/sihil-256.png", showDetailArtInList: true
    },
    {
      id: "knife", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "나이프", description: "나이트 시티에서 볼 수 있는 기본형 투척 나이프입니다. 스팅어의 바탕이 된 모델입니다.",
      acquisition: {
        location: "나이트 시티 근접 무기 상점",
        mission: "상점 구매",
        guide: "퍼시피카 웨스트 윈드 에스테이트 등 근접 무기 상점에서 기본 나이프 재고를 확인하세요."
      },
      keywords: ["투척 나이프", "기본형", "스팅어", "나이트 시티", "Knife"],
      rarity: "common", art: "assets/sprites/knife-256.png",
      detailArt: "assets/sprites/knife-256.png", showDetailArtInList: true
    },
    {
      id: "stinger", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "스팅어", description: "미치의 ‘마지막 부탁’에서 받을 수 있는 신화 나이프입니다. 스콜피온의 이야기가 담긴 무기입니다.",
      acquisition: {
        location: "배드랜드 알데칼도 캠프",
        mission: "미치의 보조 임무 ‘마지막 부탁’",
        guide: "‘폭풍의 기수’를 마친 뒤 ‘친구의 작은 도움’을 시작하기 전에 미치를 만나 ‘마지막 부탁’을 완료하세요."
      },
      keywords: ["미치", "스콜피온", "마지막 부탁", "알데칼도", "Stinger"],
      rarity: "mythic", art: "assets/sprites/stinger-256.png",
      detailArt: "assets/sprites/stinger-256.png", showDetailArtInList: true
    },
    {
      id: "punk-knife", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "펑크 나이프", description: "독특한 손잡이와 각진 외형의 투척 나이프입니다. 헤드헌터의 바탕이 된 모델입니다.",
      acquisition: {
        location: "퍼시피카 웨스트 윈드 에스테이트",
        mission: "상점 구매",
        guide: "웨스트 윈드 에스테이트의 근접 무기 상인에게서 일반 펑크 나이프를 구매할 수 있습니다."
      },
      keywords: ["투척 나이프", "펑크", "헤드헌터", "나이트 시티", "Punk Knife"],
      rarity: "common", art: "assets/sprites/punk-knife-256.png",
      detailArt: "assets/sprites/punk-knife-256.png", showDetailArtInList: true
    },
    {
      id: "headhunter", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "헤드헌터", description: "퍼시피카 웨스트 윈드 에스테이트의 근접 무기 상인이 판매하는 신화 펑크 나이프입니다.",
      acquisition: {
        location: "퍼시피카 웨스트 윈드 에스테이트",
        mission: "상점 구매",
        guide: "웨스트 윈드 에스테이트의 근접 무기 상인에게서 신화 헤드헌터를 구매하세요."
      },
      keywords: ["펑크 나이프", "퍼시피카", "웨스트 윈드 에스테이트", "근접 무기 상인", "Headhunter"],
      rarity: "mythic", art: "assets/sprites/headhunter-256.png",
      detailArt: "assets/sprites/headhunter-256.png", showDetailArtInList: true
    },
    {
      id: "neurotoxin-knife", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "뉴로톡신 나이프", description: "게임에서 중독 효과를 지닌 투척 나이프입니다. 신화 모델 블루 팽의 바탕입니다.",
      acquisition: {
        location: "배드랜드 또는 퍼시피카 근접 무기 상점",
        mission: "상점 구매",
        guide: "잭슨 플레인스나 웨스트 윈드 에스테이트 근접 무기 상인이 판매하는 일반형 재고를 확인하세요."
      },
      keywords: ["투척 나이프", "중독", "블루 팽", "전투용 나이프", "Neurotoxin Knife"],
      rarity: "common", art: "assets/sprites/neurotoxin-knife-256.png",
      detailArt: "assets/sprites/neurotoxin-knife-256.png", showDetailArtInList: true
    },
    {
      id: "blue-fang", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "블루 팽", description: "배드랜드의 근접 무기 상인이 판매하는 신화 뉴로톡신 나이프입니다. 게임에서 기절 효과가 있습니다.",
      acquisition: {
        location: "배드랜드 잭슨 플레인스, 태양광 발전소 남쪽",
        mission: "상점 구매",
        guide: "태양광 발전소 남쪽 도로의 근접 무기 상인을 찾아 신화 블루 팽을 구매하세요."
      },
      keywords: ["뉴로톡신 나이프", "배드랜드", "근접 무기 상인", "기절", "Blue Fang"],
      rarity: "mythic", art: "assets/sprites/blue-fang-256.png",
      detailArt: "assets/sprites/blue-fang-256.png", showDetailArtInList: true
    },
    {
      id: "kaiken", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "카이켄", description: "짧은 날과 날씬한 몸체를 가진 투척 나이프입니다. 아라사카 사부로의 네한이 이 계열에 속합니다.",
      acquisition: {
        location: "웨스트브룩 재팬타운, 스펙터 쳉",
        mission: "상점 구매",
        guide: "재팬타운의 근접 무기 상인 스펙터 쳉에게서 기본 카이켄을 구매할 수 있습니다."
      },
      keywords: ["투척 나이프", "네한", "아라사카", "단도", "Kaiken"],
      rarity: "common", art: "assets/sprites/kaiken-256.png",
      detailArt: "assets/sprites/kaiken-256.png", showDetailArtInList: true
    },
    {
      id: "nehan", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "네한", description: "콘페키 플라자에서 아라사카 사부로가 소지하는 신화 카이켄입니다. 사토리와 연계 효과가 있습니다.",
      acquisition: {
        location: "콘페키 플라자 펜트하우스",
        mission: "주 임무 ‘작업’",
        guide: "펜트하우스에서 사부로가 쓰러지는 사건 이후 탈출하기 전에 사부로의 소지품을 조사하세요."
      },
      keywords: ["카이켄", "아라사카 사부로", "콘페키 플라자", "사토리", "Nehan"],
      rarity: "mythic", art: "assets/sprites/nehan-256.png",
      detailArt: "assets/sprites/nehan-256.png", showDetailArtInList: true
    },
    {
      id: "chefs-knife", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "셰프스 나이프", description: "주방용 칼을 본뜬 투척 나이프입니다. 음식 상인에게서도 찾을 수 있는 생활 도구입니다.",
      acquisition: {
        location: "나이트 시티 음식 상점",
        mission: "상점 구매",
        guide: "음식을 판매하는 상인의 재고에서 셰프스 나이프를 확인하세요. 상인별로 한 개씩 구매할 수 있습니다."
      },
      keywords: ["식칼", "주방", "음식 상인", "투척 나이프", "Chef's Knife"],
      rarity: "common", art: "assets/sprites/chefs-knife-256.png",
      detailArt: "assets/sprites/chefs-knife-256.png", showDetailArtInList: true
    },
    {
      id: "fang", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "팽", description: "팬텀 리버티에서 바게스트 수장 커트 핸슨이 사용하는 신화 투척 나이프입니다.",
      acquisition: {
        location: "도그타운 EBM 페트로켐 스타디움",
        mission: "팬텀 리버티 주 임무 ‘불씨’",
        guide: "연구실에서 송버드 대신 리드의 편을 드세요. 스타디움에서 커트 핸슨과 대면한 뒤 그의 무기를 회수할 수 있습니다."
      },
      keywords: ["커트 핸슨", "바게스트", "도그타운", "팬텀 리버티", "Fang"],
      rarity: "mythic", art: "assets/sprites/fang-256.png",
      detailArt: "assets/sprites/fang-256.png", showDetailArtInList: true
    },
    {
      id: "boar-carver", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "나이프",
      name: "Boar Carver", description: "2.5 업데이트의 위쳐 테마 투척 나이프입니다. 아리아드네가 V에게 보내는 선물에 시힐과 함께 들어 있습니다.",
      acquisition: {
        location: "왓슨 · 메가빌딩 H10 V의 아파트 현관 왼쪽 배송 상자",
        mission: "아리아드네의 브랜드 홍보 의뢰 · 업데이트 2.5",
        guide: "아리아드네의 브랜드 홍보 문자를 확인한 뒤 아파트 현관 왼쪽 상자를 여세요. 의상 3종과 무기 2종을 얻습니다. 의상 3종을 모두 착용하고 아리아드네 메시지에서 ‘사진 찍기’를 선택하면 의뢰가 완료됩니다."
      },
      keywords: ["보어 카버", "아리아드네", "더 위쳐 3", "시힐", "2.5 업데이트", "Boar Carver"],
      rarity: "common", art: "assets/sprites/boar-carver-256.png",
      detailArt: "assets/sprites/boar-carver-256.png", showDetailArtInList: true
    },
    {
      id: "claw", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "도끼",
      name: "클로", description: "갈고리를 연상시키는 날이 특징인 투척 도끼입니다. 클로 X-MOD2의 바탕이 된 모델입니다.",
      acquisition: {
        location: "퍼시피카 웨스트 윈드 에스테이트",
        mission: "상점 구매",
        guide: "근접 무기 상인에게서 일반 클로를 구매하세요."
      },
      keywords: ["투척 도끼", "갈고리", "X-MOD2", "팬텀 리버티", "Claw"],
      rarity: "common", art: "assets/sprites/claw-256.png",
      detailArt: "assets/sprites/claw-256.png", showDetailArtInList: true
    },
    {
      id: "claw-x-mod2", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "도끼",
      name: "클로 X-MOD2", description: "도그타운 헤비하츠 클럽의 피라미드 꼭대기에서 발견할 수 있는 신화 클로입니다. 개조 부품을 장착할 수 있습니다.",
      acquisition: {
        location: "도그타운 헤비 하츠 클럽 피라미드 꼭대기",
        mission: "팬텀 리버티 자유 탐색",
        guide: "클럽 동쪽 감시탑 지붕에서 피라미드의 돌출부로 건너간 뒤, 상단에서는 모서리를 따라 꼭대기에 올라가세요."
      },
      keywords: ["클로", "헤비하츠", "도그타운", "개조 슬롯", "팬텀 리버티", "Claw X-MOD2"],
      rarity: "mythic", art: "assets/sprites/claw-x-mod2-256.png",
      detailArt: "assets/sprites/claw-x-mod2-256.png", showDetailArtInList: true
    },
    {
      id: "tomahawk", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "도끼",
      name: "토마호크", description: "짧은 손잡이와 한쪽으로 뻗은 날이 특징인 투척 도끼입니다. 신화 모델 아가우의 바탕입니다.",
      acquisition: {
        location: "퍼시피카 웨스트 윈드 에스테이트",
        mission: "상점 구매",
        guide: "웨스트 윈드 에스테이트의 근접 무기 상인 재고에서 일반 토마호크를 확인하세요."
      },
      keywords: ["투척 도끼", "손도끼", "아가우", "나이트 시티", "Tomahawk"],
      rarity: "common", art: "assets/sprites/tomahawk-256.png",
      detailArt: "assets/sprites/tomahawk-256.png", showDetailArtInList: true
    },
    {
      id: "agaou", gameId: "cyberpunk-2077", categoryId: "cyber-throwables", subcategory: "도끼",
      name: "아가우", description: "도그타운의 범죄 활동 증가 구역에서 얻을 수 있는 신화 토마호크입니다. 게임 내 특수 효과로 EMP가 발생합니다.",
      acquisition: {
        location: "도그타운 럭서 하이 웰니스 스파",
        mission: "팬텀 리버티 ‘범죄 활동 증가’",
        guide: "빠른 이동 지점 바로 아래의 부두 보이즈 활동 구역에서 아요 자린의 전리품을 회수하세요."
      },
      keywords: ["토마호크", "도그타운", "범죄 활동 증가", "EMP", "팬텀 리버티", "Agaou"],
      rarity: "mythic", art: "assets/sprites/agaou-256.png",
      detailArt: "assets/sprites/agaou-256.png", showDetailArtInList: true
    },
    {
      id: "crimson-sword-of-the-lord", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "군주의 검", description: "혼스플리터를 처치해 얻는 어비스 코어가 장착된 검입니다.",
      acquisition: { location: "헤르난 지역, 혼스플리터의 출현 지점", mission: "혼스플리터 처치", guide: "보스 혼스플리터를 쓰러뜨린 뒤 전리품을 확인하세요." },
      keywords: ["검", "혼스플리터", "보스 전리품", "어비스 코어", "Sword of the Lord"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beehive-club", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "둔기",
      name: "벌집 곤봉", description: "타격할 때 벌 떼를 풀어내는 내구도 30의 특이한 곤봉입니다.",
      acquisition: { location: "헤르난 북쪽 세 성인의 폭포 주변 야생 벌집", mission: "자유 탐험", guide: "나무에 매달린 야생 벌집을 활로 부수면 낮은 확률로 얻습니다. 양봉장 벌집에서는 나오지 않습니다." },
      keywords: ["무작위 획득", "벌집", "세 성인의 폭포", "벌 떼", "Beehive Club"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shadow-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "그림자의 판금 장갑", description: "에버프로스트 동굴의 상자에서 찾을 수 있는 그림자 방어구입니다.",
      acquisition: { location: "서부 헤르난, 워스파이크 요새 서쪽 에버프로스트 동굴", mission: "자유 탐험", guide: "강을 따라 동굴 끝으로 이동합니다. 입구 안쪽의 얼음을 부수고 통로를 내려가 상자를 여세요." },
      keywords: ["그림자 방어구", "에버프로스트 동굴", "상자", "Everfrost Cave", "Plate Gloves of the Shadows"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shadow-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장화",
      name: "그림자의 판금 장화", description: "프로스트클로 동굴 폭포 뒤 상자에 숨겨진 그림자 방어구입니다.",
      acquisition: { location: "헤르난 북서부 프로스트클로 동굴", mission: "자유 탐험", guide: "에버프로스트 동굴에서 북동쪽 강을 따라가 폭포 아래로 내려갑니다. 물 뒤편으로 이동해 상자를 여세요." },
      keywords: ["그림자 방어구", "프로스트클로 동굴", "폭포", "상자", "Plate Boots of the Shadows"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shadow-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "망토",
      name: "그림자의 판금 망토", description: "호엔마크 폐허 서쪽 건물의 숨겨진 방에서 발견됩니다.",
      acquisition: { location: "호엔마크 폐허 서쪽 건물", mission: "자유 탐험", guide: "건물 지붕의 덮개를 찾아 웅크린 뒤 장풍으로 열고, 안쪽 상자를 확인하세요. 유령과 혹한 피해에 대비하세요." },
      keywords: ["그림자 방어구", "호엔마크 폐허", "숨겨진 방", "Plate Cloak of the Shadows"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shadow-helmet", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "투구",
      name: "그림자의 판금 투구", description: "벨로스를 쓰러뜨리면 얻는 그림자 방어구 세트의 투구입니다.",
      acquisition: { location: "호엔마크 폐허 중앙", mission: "벨로스 처치", guide: "호엔마크 폐허에서 보스 벨로스를 처치하고 안내에 따라 전리품을 회수하세요." },
      keywords: ["그림자 방어구", "벨로스", "호엔마크 폐허", "혹한 내성", "Plate Helmet of the Shadows"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shadow-plate", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "그림자의 판금 갑옷", description: "에버프로스트 감시탑을 점령한 뒤 획득할 수 있는 갑옷입니다.",
      acquisition: { location: "호엔마크 폐허 북쪽 에버프로스트 감시탑", mission: "거점 해방", guide: "감시탑의 적을 모두 정리하고 옆문을 찾아 등불을 켜서 잠긴 공간을 여세요." },
      keywords: ["그림자 방어구", "에버프로스트 감시탑", "거점", "Plate Armor of the Shadows"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sealed-abyss-hernand-sword", gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "검 도전",
      name: "봉인된 어비스 유물 · 검 I", description: "검 관련 도전 과제를 열고 완료 보상을 제공하는 숨겨진 유물입니다.",
      acquisition: { location: "헤르난 성 북쪽 도로변", mission: "검 도전 과제", guide: "도로 옆 바위에서 유물을 찾으세요. 근처에서 보라색 미니맵 표시나 검의 인도하는 빛을 활용하면 발견하기 쉽습니다. 획득 후 도전 과제를 완료하고 인벤토리에서 유물을 사용하세요." },
      keywords: ["봉인된 어비스 유물", "헤르난", "검 도전", "어비스 코어", "Sealed Abyss Artifact"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sealed-abyss-hernand-shield", gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "방패 도전",
      name: "봉인된 어비스 유물 · 방패 I", description: "방패 관련 도전 과제를 열어 어비스 보상을 얻는 숨겨진 유물입니다.",
      acquisition: { location: "헤르난 왕실 교역소 북쪽 두 번째 교차로", mission: "방패 도전 과제", guide: "교역소에서 북쪽으로 이동해 두 번째 교차로 주변 바위를 살펴보세요. 유물 획득 후 저널의 도전을 마치고 인벤토리에서 사용합니다." },
      keywords: ["봉인된 어비스 유물", "헤르난", "방패 도전", "어비스 코어", "Sealed Abyss Artifact"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    ...[
      ["hernand", "헤르난", "헤르난 선술집 서쪽 종탑", "종탑에 올라 종을 울리세요. 이 종을 울리면 Pororin Forest Guardians 세력 의뢰가 시작됩니다."],
      ["scholastone", "스콜라스톤", "헤르난 남서쪽 스콜라스톤 연구소 상부 안뜰 남쪽", "4장 옥타비우스의 실험 구간에 방문해 상부 안뜰 남쪽 종을 울리세요."],
      ["calphade", "칼파데", "탈윈드 마을 칼파데 교회", "칼파데 성 서쪽 탈윈드 마을의 교회 종탑에 올라 종을 울리세요."],
      ["pailune", "파일룬", "파일룬 수도 항구의 동쪽 작은 탑", "7장 메인 임무 Dawn 구간을 완료한 뒤 항구 중앙의 작은 탑에서 종을 울리세요."],
      ["demeniss", "데메니스", "데메니스 도시 종탑", "도시가 적대 상태인 동안에는 종 퀘스트 진행이 막힐 수 있습니다. 도시 진입이 안전해진 뒤 종탑을 확인하세요."],
      ["delesyia", "델레시아", "델레시아 동쪽 연구소", "대륙 동쪽 끝 델레시아 연구소의 종탑에 올라 종을 울리세요."],
      ["tommaso", "토마소", "타슈칼프 남동쪽 토마소 도시 종탑", "붉은사막 지역 북동쪽 토마소의 종탑에 올라 종을 울리세요."],
      ["varnia", "바르니아", "붉은사막 북쪽 바르니아 궁전 꼭대기 돔", "궁전의 가장 높은 돔에 올라 종을 울리세요. 적대 구역이면 스토리 진행 후 접근하세요."]
    ].map(([id, name, location, guide]) => ({
      id: `crimson-bell-${id}`, gameId: "crimson-desert", categoryId: "crimson-bells", subcategory: "지도 개방",
      name: `${name}의 종`, description: "Toll of Pywel 의뢰와 대륙 지도 개방에 필요한 탐험 수집 목표입니다.",
      acquisition: { location, mission: "세력 의뢰 ‘Toll of Pywel’", guide },
      keywords: ["숨겨진 종", "지도 개방", "Toll of Pywel", name], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["royler", "로일러", "파일룬 스노그래스 하스, 지도 글자 P 바로 아래의 작은 연못", "눈밭의 연못 주변 말 무리에서 흰 말을 길들이세요. 추위 저항 장비와 충분한 스태미나가 도움이 됩니다.", "가장 빠른 전설 말"],
      ["rokade", "로카데", "남동부 헤르난, 인사이트 첨탑 서쪽 연못", "호수 남쪽 숲의 말 무리에서 검은 말을 길들이세요.", "체력이 높은 전설 말"],
      ["camora", "카모라", "레드트리 숲, 붉은 강 서쪽 꽃밭 지하 공간", "토마소 남동쪽 레드트리 숲의 꽃밭 동굴에서 붉은 말을 찾아 길들이세요.", "전투 능력이 뛰어난 전설 말"]
    ].map(([id, name, location, guide, trait]) => ({
      id: `crimson-horse-${id}`, gameId: "crimson-desert", categoryId: "crimson-legendary-animals", subcategory: "전설 말",
      name, description: `${trait}입니다. 세 전설 말을 모두 길들이면 말 도전 과제를 진행할 수 있습니다.`,
      acquisition: { location, mission: "탐험 도전 ‘Harmonious Hooves’", guide },
      keywords: ["전설 말", "길들이기", "Harmonious Hooves", name], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["golden-tench", "황금 잉어", "헤르난 선셋 밸리 강", "강물에서 황금빛 물고기를 찾아 가까이 다가가 손으로 잡으세요."],
      ["golden-carp", "황금 붕어", "파일룬 스노그래스 하스 동쪽 연못", "연못에서 황금빛 물고기를 찾아 가까이 다가가 손으로 잡으세요."],
      ["coelacanth", "실러캔스", "델레시아, 신앙의 성소 남서쪽 연못", "물속에서 찾기 어려우면 장풍으로 높이 오른 뒤 연못을 내려다보며 위치를 확인하고 손으로 잡으세요."],
      ["golden-coelacanth", "황금 실러캔스", "붉은사막, 미스트샤드 동굴 서쪽 위 연못", "연못에서 황금빛 물고기를 찾아 가까이 다가가 손으로 잡으세요."],
      ["clockwork-fish", "태엽 물고기", "붉은사막, 크림슨 마운틴 요새 북동쪽 모래늪", "가운데 바위로 활공한 뒤 랜턴으로 ‘???’ 표시를 찾고 물고기를 잡은 후 모래늪을 빠져나오세요."]
    ].map(([id, name, location, guide]) => ({
      id: `crimson-${id}`, gameId: "crimson-desert", categoryId: "crimson-legendary-animals", subcategory: "전설 물고기",
      name, description: "전설 동물 도전 기록에 포함되는 희귀 물고기입니다.",
      acquisition: { location, mission: "탐험 도전 ‘Hazy Tales’", guide },
      keywords: ["전설 물고기", "Hazy Tales", "탐험", name], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["black-fang", "블랙 팽", "헤르난, 늑대의 숲 · 현자의 봉우리 북쪽", "하우스 셀레스트 세력 의뢰 ‘Howls from the North Gate’를 진행해 늑대 무리를 정리하고 블랙 팽을 처치하세요. 전리품인 리버의 영혼을 사용하면 전설 동물 위치가 지도에 표시됩니다.", "섀도 클로와 리버의 영혼"],
      ["silver-fang", "실버 팽", "헤르난 하울링 할로우 동굴", "블랙 팽을 먼저 처치한 뒤 동굴 일대에 나타나는 실버 팽과 무리를 처치하세요. 송곳니를 마녀에게 가져가면 탈것 인장을 만들 수 있습니다.", "실버 팽의 송곳니와 투구"],
      ["white-bear", "흰곰", "파일룬, 프로스트피어스 동굴 남쪽", "전설 흰곰을 처치해 발톱을 얻으세요. 발톱을 마녀에게 가져가면 탈것 인장을 만들 수 있습니다.", "흰곰 발톱과 투구"],
      ["white-scaled-crocodile", "흰비늘 악어", "붉은사막, 포기의 성소 북쪽 강", "강 주변 악어 무리에서 전설 개체를 찾아 처치하세요.", "창백한 포식자의 가죽 장갑"],
      ["white-bison", "흰 들소", "바이순자르 캠프 북쪽, 우르다바 대문 동쪽", "해당 지역을 돌아다니는 전설 흰 들소를 처치하세요.", "교차된 몽상가의 등불 가구"],
      ["snowwhite-deer", "백설 사슴", "파일룬, 안식의 성소 서쪽 도로", "도로 주변의 전설 사슴을 찾아 처치하세요. 뿔을 마녀에게 가져가면 탈것 인장을 만들 수 있습니다.", "백설 사슴 뿔과 백야의 왕좌 가구"],
      ["giant-white-bison", "거대 흰 들소", "파일룬 지도 P 부근, 프로스트 힐 하스와 스노그래스 하스 사이", "해당 지역의 전설 동물을 찾아 처치하세요.", "백왕의 촛대 가구"],
      ["white-elk", "흰 엘크", "파일룬, 바트놀 요새 동쪽", "요새 동쪽에서 전설 동물을 찾아 처치하세요.", "응시자 가구"],
      ["white-moose", "흰 무스", "파일룬 도시 동쪽 산악 지대, 지도 가장자리", "산악 지대에서 전설 동물을 찾아 처치하세요.", "숲의 부름 가구"],
      ["vine-deer", "덩굴 사슴", "데메니스 보우스프릿 곶 남쪽 거목 주변", "거목 주변 사슴 무리에서 뿔이 난 전설 개체를 찾아 처치하세요.", "오래된 가지 가구"],
      ["red-river-hog", "붉은 강 멧돼지", "붉은사막 지도 RED RIVER 글자 주변", "붉은 강 주변을 헤엄치거나 무리와 돌아다니는 전설 개체를 찾아 처치하세요.", "포식의 성배 가구"],
      ["white-lion", "흰 사자", "붉은사막, 바르니아 관문 북동쪽 도로변", "도로 주변에서 전설 사자를 찾아 처치하세요.", "흰 사자 목걸이"],
      ["black-lion", "검은 사자", "북부 데메니스, 크림슨 월 일대", "헤르난 세력 의뢰와 스콜라스톤 별자리 임무를 진행한 뒤 전설 사냥꾼 의뢰와 Dark Catastrophy 임무를 완료하고 사자를 처치하세요.", "검은 사자 귀걸이"],
      ["white-tiger", "흰 호랑이", "서펀트헤드 계곡 남동쪽 숲", "숲에서 전설 호랑이를 찾아 처치하세요.", "호랑이 송곳니 반지"],
      ["skevald", "스케발드, 시체의 왕", "타슈칼프 토마소 게시판에서 의뢰를 받은 뒤 붉은사막 북동부", "토마소의 현상금 게시판에서 ‘King of Corpses’ 의뢰를 확인하고 표시되는 북동쪽 사냥터로 가서 하이에나 무리를 처치하세요.", "전설 하이에나 사냥 기록"],
      ["mountain-god-boar", "산신 멧돼지", "파일룬 오데크 숲 · 실버 울프 산 북쪽", "파일룬 안장에서 ‘Lumberjack’s Witness Report’를 확인한 뒤 북부 숲의 나무를 쓰러뜨려 멧돼지를 유인하고 처치하세요.", "고급 목재와 희귀 어비스 유물"],
      ["mountain-god-boar-piglet", "산신 멧돼지 새끼", "파일룬 오데크 숲 · 산신 멧돼지 출현 지역", "산신 멧돼지가 나타나는 숲에서 함께 출현합니다. 주변을 조사하고 랜턴으로 흔적을 확인하세요.", "목재"],
      ["phoenix", "불사조", "상인의 쉼터 주변, Trader’s Expanse 남쪽", "하늘을 도는 새 무리를 찾으세요. 상인의 쉼터 어비스 넥서스 근처 기둥 위에서 1인칭 시점으로 주변을 살피면 발견하기 쉽습니다.", "불사조 전설 동물 기록"]
    ].map(([id, name, location, guide, reward]) => ({
      id: `crimson-animal-${id}`, gameId: "crimson-desert", categoryId: "crimson-legendary-animals", subcategory: "전설 동물",
      name, description: `전설 동물 탐험 목표입니다. 주요 보상은 ${reward}입니다.`,
      acquisition: { location, mission: "탐험 도전 ‘Hazy Tales’", guide },
      keywords: ["전설 동물", "Hazy Tales", "탐험 보상", name], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    })),
    {
      id: "crimson-hyacinth-macaw", gameId: "crimson-desert", categoryId: "crimson-legendary-animals", subcategory: "전설 동물 · 동반자",
      name: "히아신스 마코앵무", description: "사막 멜론을 좋아하는 푸른 전설의 새 동반자입니다.",
      acquisition: { location: "델레시아 북동쪽 자이언츠 야드 전초기지", mission: "계속되는 여정 · 신비한 동물", guide: "전초기지를 정리한 뒤 강 서쪽 바위 위에 솟대 of Bond를 놓고 사막 멜론을 7개 이상 올려두세요. 새가 먹어 신뢰도가 100이 되면 다가가 동료로 맞이합니다." },
      keywords: ["전설 동물", "동반자", "델레시아", "사막 멜론", "Sotdae of Bond", "Hyacinth Macaw"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-iron-eagle", gameId: "crimson-desert", categoryId: "crimson-legendary-animals", subcategory: "전설 동물 · 동반자",
      name: "아이언 이글", description: "고대 기계 장치에서 깨어나는 비행 동반자입니다.",
      acquisition: { location: "델레시아 동부 호크스톤 유적", mission: "계속되는 여정 · 신비한 동물", guide: "유적 바위 첨탑의 기어 장치를 살펴보고 새벽 5시에 작동시키세요. 날아오른 새의 경로에 플래티넘 바를 둔 솟대 of Bond를 놓아 신뢰도를 쌓고 동료로 맞이합니다." },
      keywords: ["전설 동물", "기계 새", "동반자", "델레시아", "호크스톤 유적", "Iron Eagle"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    ...[
      ["hernand-operation-4", "작전 IV · 폭풍의 심판", "북부 헤르난 감시탑 서쪽 언덕"],
      ["hernand-battle-6", "전투 VI · 포화 속으로", "칼파데 전초기지 북쪽 두 번째 교차로"],
      ["hernand-bow-2", "활 II", "칼파데 전초기지 남동쪽 도로 북쪽 가장자리"],
      ["hernand-shield-6", "방패 VI", "칼파데 남문 서쪽 강 다리 직전 도로변"],
      ["hernand-twohand-3", "양손 무기 III", "헤르난 폐허 남쪽 도로변"],
      ["hernand-spear-1", "창 I", "칼파데 성문 남동쪽 교차로"],
      ["hernand-abyssal-star", "변화와 도전 I · 하늘을 가르는 어비스의 별", "골드리프 교역소 교차로"],
      ["hernand-sword-4", "검 IV", "킬든 작업장 북서쪽 도로변"],
      ["hernand-hunting-feather", "사냥 I · 대지의 깃털", "카린 채석장 휴게소 북서쪽 도로"],
      ["hernand-operation-disruption", "작전 VII · 교란", "루트홀드 서쪽 강가의 작은 사당"],
      ["hernand-training-rainbow", "훈련 IV · 하늘의 무지개", "워스파이크 요새에서 절벽으로 올라가는 짧은 길 끝"],
      ["demeniss-sword-5", "검 V", "레벤틴 수도원 남쪽 교차로"],
      ["demeniss-spear-4", "창 IV", "플레임 나이트 성 서쪽 교차로"],
      ["demeniss-special-gale-shield", "특수 장비 VII · 질풍 방패", "데메니스 병영 북서쪽 교차로"],
      ["demeniss-operation-gunshot", "작전 VIII · 총성", "스코치록 성 북쪽 도로변의 작은 목조 사당"],
      ["pailune-twohand-6", "양손 무기 VI", "토르박 야영지 남서쪽 교차로"],
      ["pailune-special-bismuth-spear", "특수 장비 V · 비스무트 창", "스빈홀트 목장 서쪽 작은 목조 사당"],
      ["delesyia-special-marni-helm", "특수 장비 VIII · 마르니 레이저 투구", "헌신의 성소 북쪽 교차로"],
      ["delesyia-hunting-showdown", "사냥 II · 야생의 결전", "마르니 전초기지 남쪽 도로변"],
      ["delesyia-training-tornado", "훈련 VII · 강철의 회오리", "듀헤이븐 벌목 캠프 북쪽 교차로"],
      ["delesyia-battle-spark", "전투 V · 한 번의 불꽃, 일곱 번의 일격", "처터링 숲 아이언크롤러 정거장 남동쪽 교차로"]
    ].map(([id, name, location]) => ({
      id: `crimson-sealed-${id}`, gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "봉인된 어비스 유물",
      name: `봉인된 어비스 유물 · ${name}`, description: "연계된 전투·생활·숙련 도전 과제를 열어 어비스 보상으로 이어지는 숨겨진 유물입니다.",
      acquisition: { location, mission: "연계 도전 과제", guide: "도로 교차로나 주변 사당 바위를 살펴보세요. 가까이 가면 미니맵에 보라색 표시가 나타나며, 검의 인도하는 빛이나 랜턴으로 찾을 수 있습니다. 유물을 얻은 뒤 도전 과제를 완료하고 인벤토리에서 사용하세요." },
      keywords: ["봉인된 어비스 유물", "도전 과제", "어비스 코어", "탐험", name], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["hernand-two-handed-1", "양손 무기 I", "드레이크스폴 감시탑 바로 서쪽 도로변"],
      ["hernand-spear-5", "창 V", "브레이든펀 농장 바로 서쪽 교차로"],
      ["hernand-training-3", "훈련 III", "블룸우드 목장 서쪽 교차로"],
      ["hernand-battle-10", "전투 X · 용기만으로", "참회의 성소 남쪽, 윌로 강 인근 교차로"],
      ["hernand-bow-1", "활 I", "글렌브라이트 농장 서쪽 교차로"],
      ["hernand-rapier-shield-1", "레이피어와 방패 I", "메슐리 덫 장인 남쪽 도로변"],
      ["hernand-two-handed-4", "양손 무기 IV", "퍼윈 요새 남동쪽 도로변"],
      ["hernand-battle-7", "전투 VII · 필사적인 구출", "리드필드 묘지 남서쪽 도로변"],
      ["demeniss-horse-1", "말 I", "스톤웰 농장 남서쪽 네 갈래 교차로"],
      ["demeniss-life-crystals", "생활 II · 혈맥 속 수정", "번핸드 채석장 북쪽 도로변"],
      ["demeniss-bow-5", "활 V", "베이겐 남동쪽 작은 목조 사당"],
      ["demeniss-two-handed-2", "양손 무기 II", "골든 갤럽 경마장 남서쪽 교차로"],
      ["demeniss-training-6", "훈련 VI · 수호자의 격돌", "헤이루프 농장 바로 북쪽 교차로"],
      ["demeniss-life-underwater", "생활 VI · 수중 생태계", "클록워크 첨탑 북쪽, 데메니스 보초 야영지 서쪽 교차로"],
      ["demeniss-hunting-small-predator", "사냥 VI · 작은 포식자", "서던 코트 북동쪽 교차로"],
      ["demeniss-cannon-2", "대포 II", "실버문 교역소 북서쪽 도로변"],
      ["demeniss-sword-6", "검 VI", "지정 사원 남쪽 길"],
      ["pailune-operation-3", "작전 III · 그림자의 끝", "리버 브리즈 하스 북서쪽 도로변"],
      ["pailune-battle-8", "전투 VIII · 잠든 자에게 내리는 심판", "캠프 비욘룬드 동쪽 교차로"],
      ["pailune-life-animal-meat", "생활 III · 동물 고기", "지도 ANCIENT RIFT 글자 바로 서쪽 도로변"],
      ["pailune-bow-6", "활 VI", "리지패스 초소 북동쪽 도로변"],
      ["pailune-special-vessel", "특수 장비 X · 어둠의 강림 그릇", "토템펠트 바로 북쪽 도로변"],
      ["pailune-life-herbs", "생활 I · 약초와 독초 사이", "스칼코브 북쪽 도로변"],
      ["pailune-training-storm", "훈련 X · 짐승의 폭풍", "오덱 홍수문 북쪽 작은 목조 사당"],
      ["delesyia-duo-match", "변화와 도전 VIII · 4인 듀오 대전", "지도 DELESYIA의 D 바로 아래 도로변"],
      ["delesyia-horse-9", "말 IX", "스틸스파이크 무기고 서쪽 교차로"],
      ["delesyia-operation-10", "작전 X · 국경 너머의 만가", "팀버턴 남서쪽 다리 서쪽 도로변"],
      ["delesyia-life-pets", "생활 IX · 반려동물", "델레시아 남문 바로 동쪽 도로변"],
      ["delesyia-training-butterfly", "훈련 VIII · 나비처럼, 폭풍처럼", "코스트 윈드밀 감시탑 동쪽 도로"],
      ["delesyia-special-lightning-armor", "특수 장비 VI · 번개 판금 갑옷", "마르니 연구소 관문 남쪽 도로변"],
      ["delesyia-battle-flash", "전투 II · 섬광", "숭배의 성소 동쪽 교차로"],
      ["delesyia-operation-waves", "작전 I · 번개의 파도", "진격의 관문 남쪽 교차로"],
      ["desert-trade-crown", "거래 IV · 황금 왕관 계약", "크림슨 월 사당 북동쪽 교차로"],
      ["desert-gun-2", "총기 II", "포기의 성소 남서쪽 교차로"],
      ["desert-special-lightning-spear", "특수 장비 IV · 번개 창", "아르코사 북쪽 목조 사당"],
      ["desert-horse-10", "말 X", "타임워른 폐허 철도 정거장 남쪽 도로변"],
      ["desert-gun-1", "총기 I", "레프트 아이 감시탑 북서쪽 교차로"],
      ["desert-special-knuckledrill", "특수 장비 III · 너클드릴", "이스바투 요새 북서쪽 교차로"],
      ["desert-life-timber", "생활 V · 목재 획득", "인내의 우물 남동쪽 도로변"],
      ["desert-bow-4", "활 IV", "성찰의 우물 서쪽 도로변"],
      ["desert-cannon-5", "대포 V", "토마소 서쪽 가장자리 도로 북쪽"],
      ["desert-battle-sinking-fort", "전투 IV · 가라앉는 요새", "토마소 바로 북쪽 도로변"],
      ["desert-training-current", "훈련 IX · 물살을 가르며", "우르다바 대문 바로 북쪽 도로변"],
      ["desert-special-propeller-spear", "특수 무기 II · 프로펠러 창", "오아시스 하스 북서쪽 도로"],
      ["desert-special-flamespitter", "특수 장비 I · 화염 분사기", "바르니아 소금길 야영지 남쪽 교차로"],
      ["desert-operation-meteor", "작전 IX · 어둠 속 유성 질주", "바르니아 관문 북쪽, 도로 위 바위 아래"],
      ["desert-battle-slam-master", "전투 I · 슬램의 달인", "바르니아 교역소 바로 서쪽 교차로"]
    ].map(([id, name, location]) => ({
      id: `crimson-sealed-more-${id}`, gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "봉인된 어비스 유물",
      name: `봉인된 어비스 유물 · ${name}`, description: "연계 도전 과제를 열어 완료 보상으로 이어지는 숨겨진 유물입니다.",
      acquisition: { location, mission: "연계 도전 과제", guide: "주변 도로변이나 교차로의 바위와 작은 사당을 살펴보세요. 가까이 가면 미니맵에 보라색 표시가 나타나며 검의 인도하는 빛이나 랜턴으로 찾을 수 있습니다. 유물의 도전 과제를 완료하고 인벤토리에서 사용하세요." },
      keywords: ["봉인된 어비스 유물", "도전 과제", "어비스 코어", "탐험", name], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["hernand-operation-6", "작전 VI · 어둠의 손길", "빌콤 전초기지 북동쪽 도로 북쪽 가장자리"],
      ["hernand-spear-3", "창 III", "훅 래피즈 하스 서쪽 교차로"],
      ["hernand-shield-4", "방패 IV", "엠버네스트 비컨 동쪽 교차로"],
      ["hernand-spear-2", "창 II", "그레이메인 나스 강 사당"],
      ["hernand-sword-3", "검 III", "골드리프 교역소 인근 도로 교차로"],
      ["hernand-duo-trickery", "변화와 도전 IX · 듀오의 속임수 간파", "와일드 레이더 야영지 북서쪽 교차로"],
      ["hernand-above-law-1", "법 위에 · 침묵의 깃발 창의 밤", "할시우스 약제상 동쪽 교차로"],
      ["hernand-training-wind", "훈련 V · 바람 위의 균형", "유니콘 절벽 지도 글자 서쪽 도로변"],
      ["hernand-training-grip", "훈련 I · 가슴 앞의 강철 악력", "포로린 북동쪽 도로 동쪽"],
      ["hernand-horse-7", "말 VII", "아이언우드 지도 글자 서쪽 세 번째 교차로"],
      ["hernand-gun-5", "총기 V", "폐허가 된 예배당 북서쪽 교차로"],
      ["hernand-sword-2", "검 II", "인사이트 첨탑 남쪽 작은 목조 사당"],
      ["hernand-above-law-trespassing", "법 위에 VIII · 무단 침입", "벨루아 서쪽 작은 목조 사당"],
      ["hernand-changes-banner-pike", "변화와 도전 III · 잿빛 깃발 창", "포니엘 목장 북서쪽 교차로"],
      ["demeniss-hunting-rock", "사냥 V · 바위보다 단단한 의지", "번핸드 채석장 서쪽 도로변"],
      ["demeniss-gun-4", "총기 IV", "타리브 남쪽 숲길 도로변"],
      ["demeniss-horse-5", "말 V", "스프링데일 농장 밭 서쪽 교차로"],
      ["demeniss-horse-6", "말 VI", "서부 데메니스 교회 동쪽 교차로"],
      ["demeniss-rapier-shield-2", "레이피어와 방패 II", "골든 플레인 지도 A 글자 바로 남쪽 교차로"],
      ["demeniss-duo-streak", "변화와 도전 VII · 듀오 연승", "클록워크 첨탑 동쪽 도로변"],
      ["demeniss-shield-5", "방패 V", "데메니스 지도 D 글자 바로 남쪽 도로"],
      ["demeniss-trade-accessory", "거래 III · 수상한 장신구 상점", "데메니스 성 바로 남쪽 교차로"],
      ["demeniss-horse-2", "말 II", "성 할시우스 치료원 북동쪽 교차로"],
      ["demeniss-horse-3", "말 III", "아이언우드 농장 동쪽 교차로"],
      ["demeniss-hunting-pine", "사냥 IX · 소나무 빗자루", "손브라이어 경비 초소 바로 남쪽 도로변"],
      ["demeniss-above-law-pilgrim", "법 위에 IX · 불씨를 훔친 어두운 순례자", "손브라이어 요새 남쪽 입구 바깥 선반"],
      ["demeniss-greymane-return", "변화와 도전 IV · 그레이메인의 귀환", "손브라이어 요새 동쪽 절벽"],
      ["demeniss-training-clouds", "훈련 II · 구름 위를 걷다", "블러드스틸 남문"],
      ["pailune-twohand-5", "양손 무기 V", "스코그혼 남쪽으로 이어지는 길"],
      ["pailune-horse-8", "말 VIII", "리지헌터 무두질장 내부 도로", "적을 먼저 정리해야 유물을 획득할 수 있습니다."],
      ["pailune-hunting-mystical", "사냥 IV · 신비한 생태계", "파일룬 홍수문 서쪽 작은 목조 사당"],
      ["pailune-trade-traveler", "거래 I · 오크통을 든 여행자", "파일룬 마을 중앙 도로 교차점"],
      ["pailune-life-grassland", "생활 IV · 초원의 작은 시민들", "비스트 헌터 야영지 북쪽 작은 목조 사당"],
      ["pailune-life-cave", "생활 XII · 동굴 탐험 기록", "위스퍼리프 요새 북동쪽 도로"],
      ["delesyia-rapier-shield-4", "레이피어와 방패 IV", "윈드리지 요새 북서쪽 도로"],
      ["delesyia-cannon-1", "대포 I", "레드폭스 교역소 서쪽 도로변"],
      ["delesyia-hunting-wild", "사냥 II · 야생의 결투", "마르니 전초기지 남쪽 도로변"],
      ["delesyia-changes-voyage", "변화와 도전 V · 돛 없는 항해", "처터링 숲 아이언크롤러 정거장 북쪽 도로"],
      ["delesyia-life-meadows", "생활 XI · 초원의 풍요", "실버브룩 폐허 남쪽 도로 서쪽"],
      ["delesyia-cannon-3", "대포 III", "스위트블룸 농장 남동쪽 교차로"],
      ["delesyia-changes-greymane", "변화와 도전 VI · 그레이메인의 맹세", "팅커턴 남쪽, 델레시아 지도 S 글자 북쪽"],
      ["delesyia-operation-seeds", "작전 V · 불화의 씨앗", "델레시아 남문 북쪽 교차로"],
      ["delesyia-changes-informed", "변화와 도전 II · 정보에 밝은 그레이메인", "윈드로즈 농장 남동쪽 교차로"],
      ["delesyia-trade-magnate", "거래 V · 황금 사막의 거상", "서부 전초기지 동쪽, 마르니 강철 무기고 서쪽 도로"],
      ["delesyia-life-patience", "생활 X · 인내의 결실", "코스트 윈드밀 감시탑 남쪽 교차로"],
      ["delesyia-battle-windmill", "전투 IX · 거대한 풍차", "항공 연구 기지 서쪽 교차로"],
      ["desert-hunting-moon-sword", "사냥 VIII · 달을 삼키는 검의 노래", "포기의 성소 서쪽 도로변"],
      ["desert-hunting-animals-die", "사냥 XI · 동물이 죽을 때", "더스크웨이 야영지 아이언크롤러 정거장 남동쪽"],
      ["desert-law-hand", "법 위에 V · 스치는 손", "크림슨 마운틴 요새 서쪽 도로변"],
      ["desert-hunting-apex", "사냥 VII · 먹이사슬의 정점", "계몽 수도원 바로 동쪽 도로변"],
      ["desert-battle-seven-strikes", "전투 III · 연속 일곱 번의 공격", "솔트로드 야영지 서쪽 교차로"],
      ["desert-hunting-end-myth", "사냥 X · 신화의 끝", "솔트로드 하스 북동쪽 도로"],
      ["desert-law-hands-eyes", "법 위에 VII · 손이 눈보다 빠르다", "사막 폐허 바로 남쪽"],
      ["desert-operation-banner-pike", "작전 II · 숨겨진 깃발 창", "바르니아 관문 남서쪽 도로"],
      ["desert-trade-rainbow", "거래 II · 무지개 본점", "바르니아의 알라바스터 다리 남쪽 도로변"],
      ["demeniss-special-shotgun-shield", "특수 장비 IX · 산탄 방패", "아이언배럴 무기고 북동쪽 작은 사당"]
    ].map(([id, name, location, extraGuide = ""]) => ({
      id: `crimson-sealed-final-${id}`, gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "봉인된 어비스 유물",
      name: `봉인된 어비스 유물 · ${name}`, description: "연계 도전 과제를 열어 완료 보상으로 이어지는 숨겨진 유물입니다.",
      acquisition: { location, mission: "연계 도전 과제", guide: `도로변이나 교차로의 바위, 작은 사당을 살펴보세요. 근처에 가면 미니맵에 보라색 표시가 나타납니다. 검의 인도하는 빛이나 랜턴으로 찾은 뒤 연계 도전을 완료하고 인벤토리에서 유물을 사용하세요. ${extraGuide}` },
      keywords: ["봉인된 어비스 유물", "도전 과제", "어비스 코어", "탐험", name], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["hernand-law-worth-weight", "법 위에 VI · 무게만큼의 가치", "칼파데 농가 서쪽 들판 가장자리 도로"],
      ["hernand-law-vanished-wagon", "법 위에 III · 사라진 마차", "칼파데 비컨 북동쪽 도로변"],
      ["hernand-shield-3", "방패 III", "헤르난 지도 E와 R 사이, 자비의 성소 남동쪽 도로"],
      ["hernand-law-herders-lament", "법 위에 II · 목동의 비탄", "토치라이트 비컨 북서쪽 도로"],
      ["hernand-horse-4", "말 IV", "선셋 밸리 북쪽 숲 도로변"],
      ["hernand-life-equipment", "생활 VIII · 장비", "선셋 밸리 북쪽 숲 가장자리 도로"],
      ["demeniss-rapier-shield-5", "레이피어와 방패 V", "클록워크 첨탑 남서쪽 도로변"],
      ["pailune-law-back-alley", "법 위에 IV · 뒷골목 청소", "캠프 비욘룬드 서쪽 도로변"],
      ["pailune-twohand-5-road", "양손 무기 V · 스코그혼", "스코그혼 남쪽 도로"],
      ["delesyia-cannon-4", "대포 IV", "윈드로즈 농장에서 남쪽으로 이어지는 길"],
    ].map(([id, name, location]) => ({
      id: `crimson-sealed-last-${id}`, gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "봉인된 어비스 유물",
      name: `봉인된 어비스 유물 · ${name}`, description: "도전 과제를 열어 어비스 보상으로 이어지는 숨겨진 유물입니다.",
      acquisition: { location, mission: "연계 도전 과제", guide: "도로변이나 교차로의 바위, 작은 사당을 살펴보세요. 가까이 가면 미니맵에 보라색 표시가 나타납니다. 검의 인도하는 빛이나 랜턴으로 찾은 뒤 도전을 완료하고 인벤토리에서 유물을 사용하세요." },
      keywords: ["봉인된 어비스 유물", "도전 과제", "어비스 코어", name], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    {
      id: "crimson-soul-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "소울 스피어", description: "적 처형 동작을 마칠 때 영혼을 찢는 구체를 발사하는 고유 창입니다.",
      acquisition: { location: "헤르난 북서쪽 아르젠트 봉우리, 안툼브라 의식장 동굴", mission: "자유 탐험", guide: "의식장 절벽 옆 동굴로 들어가 적을 피하거나 처치하고, 아래층 부서진 다리 맞은편 작은 방으로 활강하세요. 전투 중에는 획득할 수 없으니 적의 추격이 끊긴 뒤 줍습니다." },
      keywords: ["안툼브라 의식장", "아르젠트 봉우리", "처형 효과", "Soul Spear"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-darkbringer", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 대검",
      name: "다크브링어", description: "전방 베기 때 투사체를 발사하는 아토르의 구체 어비스 기어가 장착된 고유 대검입니다.",
      acquisition: { location: "파일룬 북부 화이트 웨이스트 성소, 실버 울프 산 서쪽", mission: "자유 탐험", guide: "파이브 핑거 산과 실버 울프 산 사이의 눈 덮인 북부 지역으로 이동하세요. 거대한 해골의 입에 놓인 검을 회수합니다." },
      keywords: ["파일룬", "화이트 웨이스트 성소", "거대 해골", "아토르의 구체", "Darkbringer"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-frostcursed-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "망토",
      name: "프로스트커스드 판금 망토", description: "데메니스 북부 속죄의 성소 폐허 지하 상자에서 발견하는 방어구입니다.",
      acquisition: { location: "데메니스 북부, 드레이크스폴 협곡 동쪽 속죄의 성소", mission: "자유 탐험", guide: "성소 중앙 안뜰의 무너지는 바닥과 아래로 이어지는 옆 계단을 찾으세요. 붉은 가시 뿌리를 섬광으로 태운 뒤 통로 끝의 상자를 엽니다." },
      keywords: ["프로스트커스드 세트", "속죄의 성소", "섬광", "화염 저항", "Frostcursed Plate Cloak"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-frostcursed-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "프로스트커스드 판금 갑옷", description: "빙결 저항과 이동 속도를 높여주는 프로스트커스드 세트의 흉갑입니다.",
      acquisition: { location: "데메니스 최북단 스모킹 랜즈, 데드파이어 산 북쪽 미스트샤드 동굴", mission: "자유 탐험", guide: "동굴 안쪽 폭포 앞에서 찌르기 동작으로 물을 통과한 뒤 장풍으로 바위를 부수세요. 숨겨진 방의 상자를 엽니다." },
      keywords: ["프로스트커스드 세트", "미스트샤드 동굴", "빙결 저항", "이동 속도", "Frostcursed Plate Armor"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-frostcursed-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장화",
      name: "프로스트커스드 판금 장화", description: "데메니스 데른 강 북동쪽 폭포 동굴에 숨겨진 세트 장화입니다.",
      acquisition: { location: "데메니스 데른 강 북동쪽 비극의 우물", mission: "자유 탐험", guide: "폭포 아래에 서서 찌르기 동작으로 물을 통과하세요. 안쪽 상자에서 장화를 획득합니다." },
      keywords: ["프로스트커스드 세트", "비극의 우물", "데른 강", "폭포 동굴", "Frostcursed Plate Boots"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-frostcursed-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "프로스트커스드 판금 장갑", description: "타리브 북서쪽 달의 정령 동굴에서 얻는 세트 장갑입니다.",
      acquisition: { location: "데메니스 데른 강, 타리브 북서쪽 달의 정령 동굴", mission: "자유 탐험", guide: "동굴 입구 폭포를 찌르기 동작으로 통과하고 숨겨진 길을 따라 상자를 찾으세요." },
      keywords: ["프로스트커스드 세트", "달의 정령 동굴", "타리브", "폭포", "Frostcursed Plate Gloves"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-frostcursed-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "투구",
      name: "프로스트커스드 판금 투구", description: "비틀거림 면역 효과가 있는 프로스트커스드 투구입니다.",
      acquisition: { location: "데메니스 북부 채터링 록스 폐허", mission: "자유 탐험", guide: "속죄의 성소 동쪽 폐허 중앙 연못 근처에서 덩굴로 가려진 어두운 벽을 찾으세요. 섬광으로 덩굴을 태우고 안쪽 상자를 엽니다." },
      keywords: ["프로스트커스드 세트", "채터링 록스", "비틀거림 면역", "섬광", "Frostcursed Plate Helm"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-electro-mecha-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "일렉트로-메카 창", description: "번개 속성 무기 공격이 내장된 고유 창입니다.",
      acquisition: { location: "델레시아 고르타크 영지, 스네이크테일 장벽 북서쪽 A.T.A.G. 정비소 아래", mission: "자유 탐험", guide: "정비소 구조물 아래 판자로 막힌 상자를 찾아 장애물을 부수고 열어보세요." },
      keywords: ["델레시아", "고르타크", "스네이크테일 장벽", "번개", "Electro-Mecha Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-electro-mecha-longsword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 대검",
      name: "일렉트로-메카 대검", description: "마르니의 기계 기사에게서 얻을 수 있는 번개 속성 대검입니다.",
      acquisition: { location: "델레시아 북부 마르니 전초기지", mission: "자유 탐험", guide: "마르니 전초기지의 기계 기사를 찾아 처치한 뒤 전리품을 확인하세요." },
      keywords: ["델레시아", "마르니 전초기지", "기계 기사", "번개", "Electro-Mecha Longsword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-lightning-greathammer", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "대형 망치",
      name: "번개 대형망치", description: "번개 속성 무기 공격을 지닌 대형 망치입니다.",
      acquisition: { location: "크림슨 데저트 폴리틱스 세력 퀘스트 보상", mission: "황금비늘의 난동", guide: "크림슨 데저트 폴리틱스 세력 의뢰를 진행해 ‘황금비늘의 난동’을 완료하세요." },
      keywords: ["세력 퀘스트", "황금비늘", "번개", "대형 망치", "Lightning Greathammer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-laser-cannon-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "레이저 캐논 창", description: "명중한 적을 관통하는 집중 광선을 발사하는 창입니다.",
      acquisition: { location: "마르니의 마스터리움 파견 임무", mission: "챕터 11 이후 임무 파견", guide: "챕터 11을 진행한 뒤 마르니의 마스터리움 관련 임무 파견을 확인하세요." },
      keywords: ["집중 광선", "관통 공격", "마르니의 마스터리움", "임무 파견", "Laser Cannon Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-disruptor-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "디스럽터 창", description: "기계류를 무력화하는 전자기 파동을 발사하는 창입니다.",
      acquisition: { location: "델레시아 고르타크 영지 그룬로어 전초기지", mission: "자유 탐험", guide: "전초기지 내부의 무기 거치대에서 창을 회수하세요." },
      keywords: ["전자기 파동", "기계 무력화", "고르타크", "그룬로어 전초기지", "Disruptor Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-lightning-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "번개 창", description: "번개 속성 무기 공격을 사용할 수 있는 창입니다.",
      acquisition: { location: "파일룬 북동쪽 스칼코브 인근 블랙월 도적 야영지", mission: "자유 탐험", guide: "야영지 안 무기 거치대에 전시된 창을 확인하세요." },
      keywords: ["파일룬", "스칼코브", "블랙월 도적 야영지", "번개", "Lightning Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bismuth-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "비스무트 창", description: "비스무트 속성 공격을 사용하는 창입니다.",
      acquisition: { location: "선조의 황야 계몽의 우물", mission: "자유 탐험", guide: "계몽의 우물 안 무기 거치대에서 창을 획득하세요." },
      keywords: ["선조의 황야", "계몽의 우물", "비스무트 속성", "Bismuth Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-propeller-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "프로펠러 창", description: "전방에 강한 바람을 일으켜 적을 밀쳐내는 고유 창입니다.",
      acquisition: { location: "항공 연구 기지 순간이동 장치 위 포탑", mission: "자유 탐험", guide: "항공 연구 기지로 이동해 순간이동 장치 위쪽 포탑에 올라가 무기 거치대를 확인하세요." },
      keywords: ["델레시아", "항공 연구 기지", "돌풍", "넉백", "Propeller Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-gale-shield", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "방패",
      name: "질풍 방패", description: "방패 강타 시 돌풍을 일으키는 특수 방패입니다.",
      acquisition: { location: "타슈칼프 토마소 북동쪽 붉은모래 투구굴", mission: "자유 탐험", guide: "붉은모래 투구굴 안쪽 벽감의 탁자에서 방패를 찾으세요." },
      keywords: ["타슈칼프", "붉은모래 투구굴", "방패 강타", "돌풍", "Gale Shield"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shotgun-shield", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "방패",
      name: "산탄 방패", description: "방패 강타와 함께 산탄을 발사하는 특수 방패입니다.",
      acquisition: { location: "타슈칼프 토마소 북동쪽 헬마라 작업장", mission: "자유 탐험", guide: "작업장 안쪽 후면의 탁자에서 방패를 회수하세요." },
      keywords: ["타슈칼프", "헬마라", "산탄", "방패 강타", "Shotgun Shield"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shield-of-ringing", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "방패",
      name: "울림의 방패", description: "방패 강타로 적을 멍하게 만드는 특수 방패입니다.",
      acquisition: { location: "데메니스 수도 외곽 웃는 꼭두각시 서커스", mission: "자유 탐험", guide: "서커스 천막 안쪽 탁자 위에서 방패를 찾으세요." },
      keywords: ["데메니스", "웃는 꼭두각시 서커스", "방패 강타", "기절", "Shield of Ringing"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-drake-shield", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "방패",
      name: "비룡 방패", description: "방패 강타 시 용의 불길을 내뿜는 특수 방패입니다.",
      acquisition: { location: "데메니스 서부 화염 기사단 성", mission: "트리스탄 처치 후 탐색", guide: "트리스탄을 물리친 뒤 성 안의 탁자에서 방패를 획득하세요." },
      keywords: ["데메니스", "화염 기사단 성", "용의 불길", "방패 강타", "Drake Shield"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-runewalker-shield", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "방패",
      name: "룬워커 방패", description: "방패 강타 시 레이저 파동을 발사하는 특수 방패입니다.",
      acquisition: { location: "카론소 장비 상점 앞", mission: "보르디스 처치 후 탐색", guide: "보르디스를 처치한 뒤 카론소 장비 상점 앞을 확인하세요. 별도 구매 없이 획득할 수 있습니다." },
      keywords: ["카론소", "장비 상점", "레이저 파동", "방패 강타", "Runewalker Shield"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-eastern-witch-fan", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "특수 무기",
      name: "동방 마녀의 부채", description: "사용하면 날씨를 맑게 바꾸는 폭풍 소환 효과를 지닌 부채입니다.",
      acquisition: { location: "뱀 늪 남동쪽 해안의 이름 없는 동굴", mission: "자유 탐험", guide: "해안가 동굴을 찾아 안쪽 상자를 여세요." },
      keywords: ["뱀 늪", "동굴", "날씨 변경", "폭풍 소환", "Eastern Witch's Fan"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-air-blaster", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "대포",
      name: "에어 블래스터", description: "강한 공기 폭발로 적을 밀쳐내는 대포입니다.",
      acquisition: { location: "윈드리지 요새", mission: "자유 탐험", guide: "요새의 와이번플레임 병사들을 상대하고 에어 블래스터를 든 적에게서 획득하세요." },
      keywords: ["윈드리지 요새", "와이번플레임", "공기 폭발", "넉백", "Air Blaster"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-witch-ring", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "반지",
      name: "마녀의 반지", description: "고옌에게서 얻을 수 있는 공격 속도 중심의 반지입니다.",
      acquisition: { location: "용맹의 둥지", mission: "챕터 9 · 고옌", guide: "챕터 9에서 용맹의 둥지의 고옌을 처치한 뒤 보상을 확인하세요." },
      keywords: ["장신구", "반지", "공격 속도", "용맹의 둥지", "Witch's Ring"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mark-of-darkness", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "반지",
      name: "어둠의 표식", description: "데메니스 북서쪽 윈드미어 저택의 퍼즐 보관함에서 발견하는 반지입니다.",
      acquisition: { location: "데메니스 북서쪽 윈드미어 저택", mission: "퍼즐 보관함 열기", guide: "저택 안의 퍼즐을 풀고 잠긴 보관함을 열어 반지를 획득하세요." },
      keywords: ["장신구", "반지", "데메니스", "윈드미어 저택", "Mark of Darkness"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-white-lion-necklace", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "목걸이",
      name: "백사자 목걸이", description: "파일룬 남쪽 전설의 동물 백사자에게서 얻는 목걸이입니다.",
      acquisition: { location: "바르니아 남쪽, 큰길 동쪽", mission: "전설의 동물 · 백사자", guide: "바르니아 남쪽 큰길 동쪽에서 백사자를 찾아 처치한 뒤 보상을 확인하세요." },
      keywords: ["장신구", "목걸이", "파일룬", "전설의 동물", "백사자", "White Lion Necklace"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-groves-thorn", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "한손 둔기",
      name: "숲의 가시", description: "헤르난의 의뢰를 진행하며 얻는 고유 한손 둔기입니다.",
      acquisition: { location: "헤르난 지역", mission: "챕터 5 · 불청객", guide: "챕터 5 의뢰 ‘불청객’을 완료해 보상을 받으세요." },
      keywords: ["스토리 보상", "한손 둔기", "헤르난", "불청객", "The Grove's Thorn"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tauria-curved-sword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "곡도",
      name: "타우리 곡도", description: "까마귀 추격 어비스 기어가 장착된 고유 곡도입니다.",
      acquisition: { location: "타우리의 하늘다리", mission: "챕터 5 · 둥지를 향해", guide: "챕터 5 ‘둥지를 향해’에서 하늘다리의 까마귀 소환자를 처치하고 보상을 획득하세요." },
      keywords: ["스토리 보상", "타우리", "하늘다리", "까마귀 추격", "Tauria Curved Sword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blackwing-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "검은날개 가죽 갑옷", description: "타우리의 하늘다리에서 곡도와 함께 얻는 가죽 흉갑입니다.",
      acquisition: { location: "타우리의 하늘다리", mission: "챕터 5 · 둥지를 향해", guide: "까마귀 소환자 주변의 보물 상자를 확인하세요. 타우리 곡도와 함께 갑옷을 획득할 수 있습니다." },
      keywords: ["스토리 보상", "타우리", "가죽 갑옷", "Blackwing Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blackwing-mask", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가면",
      name: "검은날개 가면", description: "타우리의 하늘다리에서 발견하는 검은날개 장비입니다.",
      acquisition: { location: "타우리의 하늘다리", mission: "챕터 5 · 둥지를 향해", guide: "까마귀 소환자 주변의 보물 상자에서 획득하세요." },
      keywords: ["스토리 보상", "타우리", "가면", "검은날개", "Blackwing Mask"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shield-of-betrayal", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "방패",
      name: "배신의 방패", description: "카시우스 모르텐과의 전투에서 얻는 방패입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 6 · 카시우스 모르텐", guide: "챕터 6에서 카시우스 모르텐을 물리친 뒤 보상을 확인하세요." },
      keywords: ["스토리 보상", "방패", "카시우스 모르텐", "Shield of Betrayal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-jackals-leather-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 투구",
      name: "자칼 가죽 투구", description: "자칼 복장 세트의 투구입니다. 변장 중에는 전투를 피해야 합니다.",
      acquisition: { location: "파일룬 은신처", mission: "챕터 7 · 자칼 복장", guide: "챕터 7 파일룬 은신처에서 자칼 복장 상자를 확인하세요. 변장은 전투를 시작하면 풀립니다." },
      keywords: ["스토리 보상", "파일룬", "자칼 세트", "변장", "Jackals' Leather Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-jackals-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "자칼 가죽 갑옷", description: "파일룬 은신처에서 얻는 자칼 변장 세트의 갑옷입니다.",
      acquisition: { location: "파일룬 은신처", mission: "챕터 7 · 자칼 복장", guide: "은신처 안의 자칼 복장 보관 장소를 살펴보세요. 전투에 돌입하면 변장 효과가 해제됩니다." },
      keywords: ["스토리 보상", "파일룬", "자칼 세트", "변장", "Jackals' Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-jackals-cloth-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 망토",
      name: "자칼 천 망토", description: "자칼 변장 세트의 망토입니다.",
      acquisition: { location: "파일룬 은신처", mission: "챕터 7 · 자칼 복장", guide: "파일룬 은신처의 자칼 복장 보관 장소에서 획득하세요. 변장 상태에서 싸우면 정체가 드러납니다." },
      keywords: ["스토리 보상", "파일룬", "자칼 세트", "변장", "Jackals' Cloth Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hungering-fang-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 망토",
      name: "굶주린 송곳니 가죽 망토", description: "챕터 7의 루드비히에게서 얻는 망토입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 7 · 루드비히", guide: "루드비히와의 전투를 마친 뒤 보상을 확인하세요." },
      keywords: ["스토리 보상", "루드비히", "번개 저항", "Hungering Fang Leather Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hungering-fang-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장화",
      name: "굶주린 송곳니 가죽 장화", description: "루드비히 전투에서 망토와 함께 얻는 가죽 장화입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 7 · 루드비히", guide: "루드비히를 처치한 뒤 전리품과 보상 상자를 확인하세요." },
      keywords: ["스토리 보상", "루드비히", "가죽 장화", "Hungering Fang Leather Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-melted-ambition", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "녹아내린 야망", description: "땅을 부수는 고유 어비스 기어를 추출할 수 있는 검입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 7 · 묘르딘", guide: "챕터 7에서 묘르딘을 물리치고 보상을 획득하세요. 검에 장착된 Groundsurge 기어를 추출할 수 있습니다." },
      keywords: ["스토리 보상", "묘르딘", "Groundsurge", "어비스 기어", "Melted Ambition"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-solas-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "솔라스 판금 갑옷", description: "외팔 루드비히를 쓰러뜨리고 얻는 판금 방어구입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 7 · 외팔 루드비히", guide: "외팔 루드비히 전투를 완료한 뒤 보상 상자를 확인하세요." },
      keywords: ["스토리 보상", "외팔 루드비히", "솔라스 세트", "판금 갑옷", "Solas Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-solas-plate-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장화",
      name: "솔라스 판금 장화", description: "솔라스 판금 세트의 장화입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 7 · 외팔 루드비히", guide: "외팔 루드비히 전투를 완료한 뒤 갑옷과 함께 보상 목록을 확인하세요." },
      keywords: ["스토리 보상", "외팔 루드비히", "솔라스 세트", "판금 장화", "Solas Plate Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-golden-vanguard", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 창",
      name: "황금 선봉대", description: "챕터 8의 잿빛 계단 임무에서 얻는 양손 창입니다.",
      acquisition: { location: "잿빛 계단", mission: "챕터 8 · 잿빛 계단", guide: "챕터 8의 잿빛 계단 임무를 진행해 보상으로 획득하세요." },
      keywords: ["스토리 보상", "챕터 8", "양손 창", "Ashen Steps", "Golden Vanguard"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shackle-of-might", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "힘의 족쇄", description: "챕터 8의 포르탱과의 전투에서 얻는 검입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 8 · 포르탱", guide: "포르탱을 처치한 뒤 보상으로 검을 획득하세요." },
      keywords: ["스토리 보상", "포르탱", "검", "Shackle of Might"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-official-knight-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "정식 기사단 판금 갑옷", description: "뤼시앙 바스티에를 처치하고 얻는 기사단 판금 갑옷입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 8 · 뤼시앙 바스티에", guide: "뤼시앙 바스티에 전투를 완료하고 보상 상자를 확인하세요." },
      keywords: ["스토리 보상", "뤼시앙 바스티에", "기사단", "판금 갑옷", "Official Knight's Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-official-knight-leather-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장화",
      name: "정식 기사단 가죽 장화", description: "뤼시앙 바스티에 전투 보상으로 얻는 기사단 장화입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 8 · 뤼시앙 바스티에", guide: "전투 완료 후 보상에서 가죽 장화를 확인하세요." },
      keywords: ["스토리 보상", "뤼시앙 바스티에", "기사단", "가죽 장화", "Official Knight's Leather Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-official-knight-leather-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장갑",
      name: "정식 기사단 가죽 장갑", description: "뤼시앙 바스티에 전투 보상으로 얻는 기사단 장갑입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 8 · 뤼시앙 바스티에", guide: "전투 완료 후 보상에서 가죽 장갑을 확인하세요." },
      keywords: ["스토리 보상", "뤼시앙 바스티에", "기사단", "가죽 장갑", "Official Knight's Leather Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-eclipsed-solas-plate-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "이클립스드 솔라스 판금 장갑", description: "바스티에 전투 후 얻는 솔라스 판금 장갑입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 8 · 바스티에", guide: "바스티에 전투가 끝난 뒤 주변 보상 상자를 확인하세요." },
      keywords: ["스토리 보상", "바스티에", "솔라스 세트", "판금 장갑", "Eclipsed Solas Plate Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mace-of-ambition", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "한손 둔기",
      name: "야망의 철퇴", description: "화염 속성 무기 공격을 사용할 수 있는 한손 철퇴입니다.",
      acquisition: { location: "태엽 첨탑 정상 부근", mission: "챕터 8 · 바스티에 이후 자유 탐험", guide: "바스티에를 물리친 뒤 태엽 첨탑 위쪽으로 올라가 무기 거치대를 살펴보세요." },
      keywords: ["한손 둔기", "화염 공격", "태엽 첨탑", "챕터 8", "Mace of Ambition"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fated-shadow", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "운명의 그림자", description: "고옌의 환영이 회전 베기를 따라 하는 고유 어비스 기어를 지닌 검입니다.",
      acquisition: { location: "용맹의 둥지", mission: "챕터 9 · 고옌", guide: "챕터 9에서 고옌을 쓰러뜨리고 검을 보상으로 획득하세요. 장착된 Greysoul Howling 기어는 추출할 수 있습니다." },
      keywords: ["스토리 보상", "고옌", "용맹의 둥지", "Greysoul Howling", "Fated Shadow"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-crow-whisperer", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 무기",
      name: "까마귀 속삭임", description: "헥세 마리를 처치하고 얻는 고유 양손 무기입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 9 · 헥세 마리", guide: "챕터 9에서 헥세 마리를 처치한 뒤 보상과 전리품을 확인하세요." },
      keywords: ["스토리 보상", "헥세 마리", "양손 무기", "Crow Whisperer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-stardust-necklace", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "목걸이",
      name: "별가루 목걸이", description: "검은별을 정화하며 획득하는 목걸이입니다.",
      acquisition: { location: "검은별 정화 장소", mission: "챕터 9 · 검은별 정화", guide: "챕터 9에서 검은별 정화 절차를 마친 뒤 보상을 확인하세요." },
      keywords: ["스토리 보상", "목걸이", "검은별", "챕터 9", "Stardust Necklace"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-twisted-verdict", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 대검",
      name: "뒤틀린 심판", description: "챕터 12의 칼리번 전투에서 얻는 양손 대검입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 12 · 칼리번", guide: "칼리번을 물리친 뒤 전투 보상으로 획득하세요." },
      keywords: ["스토리 보상", "칼리번", "양손 대검", "챕터 12", "Twisted Verdict"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kings-dagger", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "단검",
      name: "왕의 단검", description: "토템펠트의 묘비 아래 상자에 숨겨진 고유 단검입니다.",
      acquisition: { location: "파일룬 도시 북쪽 토템펠트", mission: "자유 탐험", guide: "토템펠트의 묘비 주변을 살펴보고 묘비 아래 숨겨진 상자를 여세요." },
      keywords: ["파일룬", "토템펠트", "묘비", "숨겨진 상자", "King's Dagger"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-dark-ringleader-cloth-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 투구",
      name: "어둠의 주모자 천 투구", description: "이동 속도 효과가 붙은 숨겨진 천 투구입니다.",
      acquisition: { location: "헤르난 서부 위칭우드 북쪽 섀도하트 동굴", mission: "자유 탐험", guide: "폭포 동굴 섀도하트 동굴 안쪽을 탐색해 상자를 여세요." },
      keywords: ["헤르난", "섀도하트 동굴", "폭포 동굴", "이동 속도", "Dark Ringleader's Cloth Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kuku-flame-resistant-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "쿠쿠 갑옷",
      name: "쿠쿠 화염 저항 갑옷", description: "화염 저항과 치명타 효과를 높이는 제작 갑옷입니다.",
      acquisition: { location: "헤르난 킬든덴 작업장", mission: "제작 · 구원의 성소 설계도", guide: "구원의 성소에서 설계도를 찾은 뒤 킬든덴 작업장에서 제작하세요." },
      keywords: ["쿠쿠 장비", "화염 저항", "치명타", "구원의 성소", "Kuku Flame-Resistant Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tariv-cloth-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 장갑",
      name: "타리브 천 장갑", description: "공격력과 공격 속도 효과가 있는 타리브 제작 장갑입니다.",
      acquisition: { location: "데메니스 북서쪽 타리브 재단사 상점", mission: "상점 신뢰도 100 달성", guide: "재단사와의 신뢰도를 100까지 올린 뒤 상점 상품을 확인하세요." },
      keywords: ["타리브", "재단사", "신뢰도", "공격 속도", "Tariv Cloth Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tariv-cloth-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 장화",
      name: "타리브 천 장화", description: "공격력과 이동 속도를 높이는 타리브 제작 장화입니다.",
      acquisition: { location: "데메니스 북서쪽 타리브 재단사 상점", mission: "상점 신뢰도 100 달성", guide: "재단사와의 신뢰도를 100까지 올린 뒤 상점 상품을 확인하세요." },
      keywords: ["타리브", "재단사", "신뢰도", "이동 속도", "Tariv Cloth Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-rabbit-cloth-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 장화",
      name: "토끼 천 장화", description: "높은 이동 속도 효과를 지닌 데메니스 야생동물 공원 재단사의 장화입니다.",
      acquisition: { location: "데메니스 수도 남쪽 야생동물 공원 재단사 상점", mission: "상점 구매", guide: "야생동물 공원의 재단사 상점에서 판매 여부를 확인하세요." },
      keywords: ["데메니스", "야생동물 공원", "재단사", "이동 속도", "Rabbit Cloth Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-counterweight-leather-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장갑",
      name: "카운터웨이트 가죽 장갑", description: "공격력 효과가 붙은 숨겨진 가죽 장갑입니다.",
      acquisition: { location: "절제의 성소", mission: "자유 탐험", guide: "성소 안쪽 창살 뒤에 있는 상자를 찾아 장갑을 획득하세요." },
      keywords: ["절제의 성소", "창살", "숨겨진 상자", "공격력", "Counterweight Leather Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-oak-barrel-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "오크통 가죽 갑옷", description: "생활 도전 과제를 통해 얻을 수 있는 가죽 갑옷입니다.",
      acquisition: { location: "생활 도전 과제 보상", mission: "오크통을 든 여행자", guide: "‘오크통을 든 여행자’ 생활 도전 과제를 완료하세요." },
      keywords: ["생활 도전", "오크통", "가죽 갑옷", "Oak Barrel Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-red-riders-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "레드 라이더 판금 갑옷", description: "타슈칼프 새벽의 미로를 풀어 얻는 판금 갑옷입니다.",
      acquisition: { location: "타슈칼프 새벽의 미로", mission: "미로 퍼즐 해결", guide: "새벽의 미로를 끝까지 풀고 보상 상자를 여세요." },
      keywords: ["타슈칼프", "새벽의 미로", "판금 갑옷", "퍼즐", "Red Rider's Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-red-riders-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "레드 라이더 판금 투구", description: "데메니스 의뢰를 통해 얻는 레드 라이더 투구입니다.",
      acquisition: { location: "데메니스 저택 인근", mission: "데메니스 의뢰 · 저택 밖의 말", guide: "‘저택 밖의 말’ 의뢰를 완료해 보상으로 받으세요." },
      keywords: ["데메니스", "세력 의뢰", "레드 라이더", "판금 투구", "Red Rider's Plate Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-lonely-bomb-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "외로운 폭탄 가죽 갑옷", description: "무주지의 군주들 세력 의뢰 보상으로 얻는 가죽 갑옷입니다.",
      acquisition: { location: "세력 의뢰 보상", mission: "무주지의 군주들 · 얼굴 없는 자", guide: "‘얼굴 없는 자’ 의뢰를 완료해 갑옷을 획득하세요." },
      keywords: ["세력 의뢰", "무주지의 군주들", "얼굴 없는 자", "가죽 갑옷", "Lonely Bomb Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-martial-artists-cloth-garb", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 의복",
      name: "무술가 천 의복", description: "훈련 도전 과제를 완료해 얻는 천 의복입니다.",
      acquisition: { location: "훈련 도전 과제 보상", mission: "가슴을 향한 강철 악력", guide: "‘가슴을 향한 강철 악력’ 훈련 도전 과제를 완료하세요." },
      keywords: ["훈련 도전", "무술가", "천 의복", "Steel Grip Against the Chest", "Martial Artist's Cloth Garb"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-duskmoon-cloth-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 갑옷",
      name: "더스크문 천 갑옷", description: "데미안 전용으로 추가된 천 갑옷입니다.",
      acquisition: { location: "스모킹 랜즈 사막의 입 미로", mission: "미로 퍼즐 해결", guide: "사막의 입 미로를 풀고 안쪽 보상 상자에서 획득하세요." },
      keywords: ["데미안", "스모킹 랜즈", "사막의 입", "미로", "Duskmoon Cloth Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-frenoa-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "프레노아 판금 갑옷", description: "데미안의 사격 도전 과제 보상인 판금 갑옷입니다.",
      acquisition: { location: "사격 도전 과제 보상", mission: "번개가 치는 순간 V", guide: "‘번개가 치는 순간 V’ 사격 도전 과제를 완료하세요." },
      keywords: ["데미안", "사격 도전", "번개가 치는 순간", "판금 갑옷", "Frenoa Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-rivenheim-cloth-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 갑옷",
      name: "리벤하임 천 갑옷", description: "데미안이 착용할 수 있는 퍼즐 보상 천 갑옷입니다.",
      acquisition: { location: "고대 균열 미로", mission: "미로 퍼즐 해결", guide: "고대 균열 미로를 해결하고 보상 상자를 여세요." },
      keywords: ["데미안", "고대 균열", "미로", "천 갑옷", "Rivenheim Cloth Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kuku-laser-cannon-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "쿠쿠 레이저 캐논 창", description: "관통 광선을 발사하는 레이저 캐논 창의 쿠쿠 개조형입니다.",
      acquisition: { location: "헤르난 서부 킬든덴 작업장", mission: "제작", guide: "킬든덴 작업장에서 쿠쿠형 레이저 캐논 창을 제작하세요." },
      keywords: ["쿠쿠 무기", "집중 광선", "관통", "킬든덴 작업장", "Kuku Laser Cannon Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kuku-disruptor-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "쿠쿠 디스럽터 창", description: "기계를 파괴하는 전자기 파동을 발사하는 쿠쿠형 창입니다.",
      acquisition: { location: "마렉의 설계도 보상 및 킬든덴 작업장", mission: "아이언플레임 오크 세력 의뢰 · 솥과 무기", guide: "‘솥과 무기’ 의뢰를 마쳐 마렉에게 설계도를 받은 뒤 작업장에서 제작하세요." },
      keywords: ["쿠쿠 무기", "기계 파괴", "전자기 파동", "마렉", "Kuku Disruptor Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kuku-flame-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "쿠쿠 화염 창", description: "화염 속성 공격을 사용하는 쿠쿠 개조형 창입니다.",
      acquisition: { location: "헤르난 서부 킬든덴 작업장", mission: "제작", guide: "쿠쿠 무기 제작 시설인 킬든덴 작업장에서 화염 창을 제작하세요." },
      keywords: ["쿠쿠 무기", "화염 공격", "킬든덴 작업장", "창", "Kuku Flame Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kuku-lightning-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "쿠쿠 번개 창", description: "번개 속성 공격을 사용하는 쿠쿠 개조형 창입니다.",
      acquisition: { location: "헤르난 서부 킬든덴 작업장", mission: "제작", guide: "킬든덴 작업장에서 쿠쿠형 번개 창을 제작하세요." },
      keywords: ["쿠쿠 무기", "번개 공격", "킬든덴 작업장", "창", "Kuku Lightning Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kuku-bismuth-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "쿠쿠 비스무트 창", description: "비스무트 속성 공격을 사용하는 쿠쿠 개조형 창입니다.",
      acquisition: { location: "헤르난 서부 킬든덴 작업장", mission: "제작", guide: "킬든덴 작업장에서 쿠쿠형 비스무트 창을 제작하세요." },
      keywords: ["쿠쿠 무기", "비스무트 속성", "킬든덴 작업장", "창", "Kuku Bismuth Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kuku-propeller-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "쿠쿠 프로펠러 창", description: "전방에 돌풍을 일으켜 적을 밀쳐내는 쿠쿠 개조형 창입니다.",
      acquisition: { location: "헤르난 서부 킬든덴 작업장", mission: "제작", guide: "킬든덴 작업장에서 쿠쿠형 프로펠러 창을 제작하세요." },
      keywords: ["쿠쿠 무기", "돌풍", "넉백", "킬든덴 작업장", "Kuku Propeller Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-greymanes-earring", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "귀걸이",
      name: "그레이메인 귀걸이", description: "고옌 전투를 마친 뒤 보상으로 얻는 귀걸이입니다.",
      acquisition: { location: "용맹의 둥지", mission: "챕터 9 · 고옌", guide: "고옌을 물리친 뒤 전투 보상 목록을 확인하세요." },
      keywords: ["장신구", "귀걸이", "그레이메인", "고옌", "Greymane's Earring"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-earring-of-dark-magic", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "귀걸이",
      name: "암흑 마법의 귀걸이", description: "헥세 마리를 쓰러뜨리고 얻는 귀걸이입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 9 · 헥세 마리", guide: "헥세 마리 전투를 완료한 뒤 보상과 전리품을 확인하세요." },
      keywords: ["장신구", "귀걸이", "헥세 마리", "챕터 9", "Earring of Dark Magic"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aeserion-mace", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "한손 둔기",
      name: "에이세리온 철퇴", description: "전용 설계도로 제작하는 에이세리온 무기입니다.",
      acquisition: { location: "델레시아 남서쪽 바다의 뱀 신전 아래 폐화벽 인근 상자", mission: "설계도 획득 및 제작", guide: "뱀 신전 아래 폐화벽 부근의 상자에서 에이세리온 장비 설계도를 얻은 뒤 해당 무기를 제작하세요." },
      keywords: ["에이세리온", "설계도", "제작 무기", "델레시아", "Aeserion Mace"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aeserion-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "에이세리온 창", description: "전용 설계도로 제작하는 에이세리온 창입니다.",
      acquisition: { location: "델레시아 남서쪽 바다의 뱀 신전 아래 폐화벽 인근 상자", mission: "설계도 획득 및 제작", guide: "뱀 신전 아래 폐화벽 부근 상자에서 설계도를 얻어 에이세리온 창을 제작하세요." },
      keywords: ["에이세리온", "설계도", "제작 창", "델레시아", "Aeserion Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-balgran-shield", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "방패",
      name: "발그란 방패", description: "디럭스 에디션에 포함된 특전 방패입니다.",
      acquisition: { location: "디럭스 에디션 특전", mission: "에디션 보상 수령", guide: "디럭스 에디션 보상으로 제공되는 장비를 인벤토리에서 확인하세요." },
      keywords: ["방패", "에디션 특전", "공격 속도", "이동 속도", "Balgran Shield"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bow-of-the-fleeting", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "활",
      name: "덧없는 자의 활", description: "도면을 배워 제작하는 고유 활입니다.",
      acquisition: { location: "무이쿤 뒷골목 상점", mission: "활 제작 도면 구매 및 제작", guide: "무이쿤 뒷골목 상점에서 ‘세계의 원거리 무기 · 활 IV’ 도면을 구입해 배운 뒤 활을 제작하세요." },
      keywords: ["활", "제작 도면", "무이쿤", "뒷골목 상점", "Bow of the Fleeting"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blacksmith-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "대장장이 가죽 갑옷", description: "그레이메인 캠프 병참장교가 취급하는 가죽 갑옷입니다.",
      acquisition: { location: "그레이메인 캠프 병참장교", mission: "상점 구매", guide: "그레이메인 캠프를 방문해 병참장교의 장비 목록을 확인하세요." },
      keywords: ["그레이메인 캠프", "병참장교", "가죽 갑옷", "Blacksmith's Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-devan-cloth-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 갑옷",
      name: "데반 천 갑옷", description: "그레이메인 공헌 사무소에서 공헌도로 교환하는 갑옷입니다.",
      acquisition: { location: "그레이메인 공헌 사무소", mission: "공헌도 교환", guide: "공헌 사무소의 보상 목록에서 데반 천 갑옷을 확인하세요." },
      keywords: ["그레이메인", "공헌도", "천 갑옷", "Devan's Cloth Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-grave-robber-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "무덤 도굴꾼 가죽 갑옷", description: "파일룬 도시 뒷골목 상점에서 찾을 수 있는 가죽 갑옷입니다.",
      acquisition: { location: "파일룬 도시 뒷골목 상점", mission: "상점 구매", guide: "파일룬 도시의 뒷골목 상점에서 판매 목록을 확인하세요." },
      keywords: ["파일룬", "뒷골목 상점", "가죽 갑옷", "Grave Robber's Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boren-leather-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 투구",
      name: "보렌 가죽 투구", description: "파일룬 도시 뒷골목 상점에서 판매하는 가죽 투구입니다.",
      acquisition: { location: "파일룬 도시 뒷골목 상점", mission: "상점 구매", guide: "파일룬 도시의 뒷골목 상점에서 장비 목록을 확인하세요." },
      keywords: ["파일룬", "뒷골목 상점", "가죽 투구", "Boren Leather Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-greymane-light-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "경갑",
      name: "그레이메인 경갑", description: "그레이메인 공헌 사무소의 보상 장비입니다.",
      acquisition: { location: "그레이메인 공헌 사무소", mission: "공헌도 교환", guide: "공헌 사무소에서 경갑 보상을 찾아 교환하세요." },
      keywords: ["그레이메인", "공헌도", "경갑", "Greymane Light Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-huskall-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "허스칼 가죽 갑옷", description: "칼파데 지역 장비 상점에서 구입할 수 있는 가죽 갑옷입니다.",
      acquisition: { location: "칼파데 탈윈드 장비 상점", mission: "상점 구매", guide: "탈윈드 장비 상점에서 허스칼 가죽 갑옷을 확인하세요." },
      keywords: ["칼파데", "탈윈드", "장비 상점", "가죽 갑옷", "Huskall Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mardain-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "마르데인 가죽 갑옷", description: "그레이메인 공헌 사무소에서 교환하는 가죽 갑옷입니다.",
      acquisition: { location: "그레이메인 공헌 사무소", mission: "공헌도 교환", guide: "공헌 사무소 보상 목록에서 마르데인 가죽 갑옷을 찾아 교환하세요." },
      keywords: ["그레이메인", "공헌도", "가죽 갑옷", "Mardain Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bobfett-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "밥펫 판금 투구", description: "데메니스 동부 스트롱헬름 대장간 투구 상점에서 판매합니다.",
      acquisition: { location: "데메니스 동부 스트롱헬름 대장간", mission: "상점 구매", guide: "스트롱헬름 대장간의 투구 상점에서 상품을 확인하세요." },
      keywords: ["데메니스", "스트롱헬름 대장간", "판금 투구", "Bobfett Plate Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-stein-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "스타인 가죽 갑옷", description: "헤르난 의뢰를 완료해 얻는 가죽 갑옷입니다.",
      acquisition: { location: "헤르난 의뢰 보상", mission: "강을 건너는 길", guide: "헤르난 의뢰 ‘강을 건너는 길’을 완료하세요." },
      keywords: ["헤르난", "세력 의뢰", "가죽 갑옷", "강을 건너는 길", "Stein Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-valnos-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "발노스 가죽 갑옷", description: "그레이메인 공헌 사무소의 교환 장비입니다.",
      acquisition: { location: "그레이메인 공헌 사무소", mission: "공헌도 교환", guide: "공헌 사무소 보상 목록에서 발노스 가죽 갑옷을 찾아 교환하세요." },
      keywords: ["그레이메인", "공헌도", "가죽 갑옷", "Valnos Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-vildyne-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "빌다인 가죽 갑옷", description: "검 도전 과제의 네 번째 단계 보상입니다.",
      acquisition: { location: "검 도전 과제 보상", mission: "검의 시련 IV", guide: "검 도전 과제를 진행해 ‘검의 시련 IV’를 완료하세요." },
      keywords: ["검 도전", "검의 시련", "도전 과제 IV", "가죽 갑옷", "Vildyne Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blinding-arrows-light-leather-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "경량 가죽 갑옷",
      name: "눈부신 화살 경량 가죽 갑옷", description: "데미안이 착용할 수 있는 경량 가죽 갑옷입니다.",
      acquisition: { location: "블러드스틸 야영지 장비 상점", mission: "상점 구매", guide: "블러드스틸 야영지 장비 상점에서 상품을 확인하세요." },
      keywords: ["데미안", "블러드스틸 야영지", "경량 가죽 갑옷", "Blinding Arrows Light Leather Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-rovenia-cloth-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 갑옷",
      name: "로베니아 천 갑옷", description: "데미안이 착용할 수 있는 천 갑옷입니다.",
      acquisition: { location: "토마소 재단사 상점 또는 세력 의뢰 보상", mission: "크림슨 데저트 의뢰 · 크림슨 산으로 가는 길", guide: "의뢰를 완료하거나 토마소 재단사 상점에서 판매 여부를 확인하세요." },
      keywords: ["데미안", "토마소", "세력 의뢰", "천 갑옷", "Rovenia Cloth Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sermena-cloth-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 갑옷",
      name: "세르메나 천 갑옷", description: "데메니스 의뢰를 완료해 얻는 천 갑옷입니다.",
      acquisition: { location: "데메니스 의뢰 보상", mission: "폐허 속 영광", guide: "데메니스 의뢰 ‘폐허 속 영광’을 완료하세요." },
      keywords: ["데메니스", "세력 의뢰", "천 갑옷", "폐허 속 영광", "Sermena Cloth Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-unyielding-hero-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "불굴의 영웅 판금 갑옷", description: "카시우스 모르텐에게서 얻는 불굴의 영웅 세트 흉갑입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 6 · 배신자", guide: "‘배신자’ 임무의 보스 카시우스 모르텐을 물리치세요." },
      keywords: ["불굴의 영웅 세트", "카시우스 모르텐", "챕터 6", "배신자", "Unyielding Hero Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-unyielding-hero-plate-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장화",
      name: "불굴의 영웅 판금 장화", description: "마차 세 대를 장물아비에게 판매하는 도전 과제 보상입니다.",
      acquisition: { location: "토스칼프 아래 순환 도로", mission: "봉인된 어비스 도전 · 마차 세 대 판매", guide: "도로변 유물로 도전을 연 뒤 마차 세 대를 장물아비에게 팔고, 도전 메뉴에서 보상을 직접 수령하세요." },
      keywords: ["불굴의 영웅 세트", "봉인된 어비스 유물", "마차", "장물아비", "Unyielding Hero Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-unyielding-hero-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "망토",
      name: "불굴의 영웅 망토", description: "20m 이상 이동하지 않고 하이에나 세 마리를 처치하는 도전 보상입니다.",
      acquisition: { location: "토스칼프 위쪽 교차로", mission: "봉인된 어비스 도전 · 하이에나 사냥", guide: "해당 위치의 유물로 도전을 시작하고 이동 거리를 20m 이내로 유지하며 하이에나 세 마리를 처치하세요. 도전 메뉴에서 보상을 수령합니다." },
      keywords: ["불굴의 영웅 세트", "봉인된 어비스 유물", "하이에나", "이동 제한", "Unyielding Hero Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-unyielding-hero-plate-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "불굴의 영웅 판금 장갑", description: "대포 한 발로 적 다섯 명을 동시에 처치하는 도전 보상입니다.",
      acquisition: { location: "던 헤이븐 남쪽 윈드리지 요새 상업 통로", mission: "봉인된 어비스 도전 · 대포 다중 처치", guide: "유물로 도전을 연 뒤 적 다섯 명을 한 번의 대포 공격으로 처치하고, 도전 메뉴에서 장갑을 수령하세요." },
      keywords: ["불굴의 영웅 세트", "봉인된 어비스 유물", "대포", "다중 처치", "Unyielding Hero Plate Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-unyielding-hero-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "불굴의 영웅 판금 투구", description: "마을의 뒷골목 상점에서 구매하는 불굴의 영웅 투구입니다.",
      acquisition: { location: "비밀 뒷골목 상점", mission: "상점 구매", guide: "뒷골목 상점 재고를 확인하세요. 진행 상황에 따라 투구가 나중에 입고될 수 있습니다." },
      keywords: ["불굴의 영웅 세트", "판금 투구", "뒷골목 상점", "Unyielding Hero Plate Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tarandus-ashen-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "잿빛 타란두스 판금 갑옷", description: "오데크 부족 의뢰에서 타란두스를 처치해 얻는 흉갑입니다.",
      acquisition: { location: "파일룬 북서부 오데크", mission: "오데크 부족 · 정의의 집행자 · 잿빛 전사", guide: "오데크 부족 의뢰를 진행해 ‘잿빛 전사’ 목표에서 타란두스를 처치하세요." },
      keywords: ["잿빛 타란두스 세트", "오데크 부족", "정의의 집행자", "타란두스", "The Ashen's Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tarandus-ashen-plate-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "잿빛 타란두스 판금 장갑", description: "곰 등에 10초 동안 올라타는 어비스 도전 보상입니다.",
      acquisition: { location: "파일룬 북서부 오데크 수문 유물, 헤르난 남쪽 보란 마을", mission: "봉인된 어비스 도전 · 야수의 폭풍", guide: "오데크 수문 근처 유물로 도전을 연 뒤 보란 마을의 곰 등에 올라타 장풍으로 균형을 잡으며 10초를 버티세요. 도전 메뉴에서 보상을 수령합니다." },
      keywords: ["잿빛 타란두스 세트", "봉인된 어비스 유물", "곰 타기", "야수의 폭풍", "The Ashen's Plate Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tarandus-ashen-leather-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 망토",
      name: "잿빛 타란두스 가죽 망토", description: "곤충 지식 항목 76개를 모으는 탐험 도전 보상입니다.",
      acquisition: { location: "초원 지역 곳곳의 곤충 및 봉인된 어비스 유물", mission: "봉인된 어비스 도전 · 초원의 작은 시민들", guide: "유물로 도전을 연 뒤 곤충 지식 항목을 76개 모으고 도전 메뉴에서 보상을 직접 받으세요." },
      keywords: ["잿빛 타란두스 세트", "봉인된 어비스 유물", "곤충 지식", "초원의 작은 시민들", "The Ashen's Leather Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tarandus-ashen-leather-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장화",
      name: "잿빛 타란두스 가죽 장화", description: "동굴 100곳을 발견하는 탐험 도전 보상입니다.",
      acquisition: { location: "파이웰 전역의 동굴 및 봉인된 어비스 유물", mission: "봉인된 어비스 도전 · 동굴 탐험 기록", guide: "유물로 도전을 연 뒤 동굴 100곳을 발견하고 도전 메뉴에서 장화를 수령하세요." },
      keywords: ["잿빛 타란두스 세트", "봉인된 어비스 유물", "동굴 탐험", "동굴 100곳", "The Ashen's Leather Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tarandus-ashen-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "잿빛 타란두스 판금 투구", description: "오데크 인근 크레이그의 뒷골목 상점에서 판매하는 투구입니다.",
      acquisition: { location: "파일룬 북서부 오데크 인근 크레이그의 뒷골목 상점", mission: "상점 구매", guide: "크레이그의 상점에서 재고를 확인하세요. 정확한 입고 조건은 확인되지 않았으므로 오데크 부족 의뢰를 진행한 뒤 다시 확인해보세요." },
      keywords: ["잿빛 타란두스 세트", "오데크", "크레이그", "뒷골목 상점", "The Ashen's Plate Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-knight-of-carnage-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "학살의 기사 판금 투구", description: "그레고르를 물리친 뒤 데메니스 뒷골목 상점에서 구입할 수 있는 투구입니다.",
      acquisition: { location: "데메니스 동쪽 성벽 밖 브렉의 뒷골목 상점", mission: "챕터 8 · 피의 대관식", guide: "그레고르를 처치한 뒤 브렉의 상점을 방문해 투구를 구매하세요." },
      keywords: ["학살의 기사 세트", "그레고르", "데메니스", "브렉", "Knight of Carnage Plate Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-knight-of-carnage-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "학살의 기사 판금 갑옷", description: "그레고르 전투 후 해금되는 학살의 기사 흉갑입니다.",
      acquisition: { location: "데메니스 동쪽 성벽 밖 브렉의 뒷골목 상점", mission: "챕터 8 · 피의 대관식", guide: "그레고르를 처치한 뒤 브렉의 상점 재고에서 갑옷을 구매하세요." },
      keywords: ["학살의 기사 세트", "그레고르", "챕터 8", "브렉", "Knight of Carnage Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-knight-of-carnage-plate-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 망토",
      name: "학살의 기사 판금 망토", description: "말 숙련 도전 과제로 해금하는 세트 망토입니다.",
      acquisition: { location: "말 숙련 도전 과제 보상", mission: "조화로운 발굽 III", guide: "말 숙련 도전 ‘조화로운 발굽 III’을 완료하세요. 상점에서도 구매할 수 있습니다." },
      keywords: ["학살의 기사 세트", "말 숙련", "조화로운 발굽 III", "판금 망토", "Knight of Carnage Plate Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-knight-of-carnage-plate-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "학살의 기사 판금 장갑", description: "검 숙련 도전 과제로 해금되는 판금 장갑입니다.",
      acquisition: { location: "검 숙련 도전 과제 보상", mission: "검의 시련 VI", guide: "검 숙련 도전 ‘검의 시련 VI’을 완료하세요. 이후 브렉의 상점에서도 구매할 수 있습니다." },
      keywords: ["학살의 기사 세트", "검 숙련", "검의 시련 VI", "판금 장갑", "Knight of Carnage Plate Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-knight-of-carnage-plate-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장화",
      name: "학살의 기사 판금 장화", description: "레이피어와 방패 숙련 도전 과제로 해금되는 판금 장화입니다.",
      acquisition: { location: "레이피어와 방패 숙련 도전 과제 보상", mission: "춤추는 칼날, 빛나는 방패 III", guide: "‘춤추는 칼날, 빛나는 방패 III’ 도전을 완료해 보상을 받으세요." },
      keywords: ["학살의 기사 세트", "레이피어와 방패", "춤추는 칼날", "판금 장화", "Knight of Carnage Plate Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-martial-monk-cloth-robe", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 의복",
      name: "무술 수도승 천 의복", description: "트루칸을 만나는 메인 퀘스트에서 얻는 수도승 복장입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 9 · 여섯 조각상과 야수 · 진정한 힘", guide: "‘여섯 조각상과 야수’ 임무 중 ‘진정한 힘’ 목표를 진행해 보상을 획득하세요." },
      keywords: ["무술 수도승 세트", "트루칸", "챕터 9", "진정한 힘", "Martial Monk's Cloth Robe"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-martial-monk-cloth-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 장갑",
      name: "무술 수도승 천 장갑", description: "트루칸을 만나는 메인 퀘스트에서 얻는 수도승 장갑입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 9 · 여섯 조각상과 야수 · 제자의 길", guide: "‘제자의 길’ 목표를 진행해 장갑 보상을 확인하세요." },
      keywords: ["무술 수도승 세트", "트루칸", "챕터 9", "제자의 길", "Martial Monk's Cloth Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-martial-monk-cloth-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 장화",
      name: "무술 수도승 천 장화", description: "메인 퀘스트 ‘제자의 길’에서 얻는 수도승 장화입니다.",
      acquisition: { location: "스토리 임무 전장", mission: "챕터 9 · 여섯 조각상과 야수 · 제자의 길", guide: "‘제자의 길’ 임무를 완료하며 보상 목록을 확인하세요." },
      keywords: ["무술 수도승 세트", "트루칸", "챕터 9", "제자의 길", "Martial Monk's Cloth Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demenissian-grand-general-plate-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 망토",
      name: "데메니스 대장군 판금 망토", description: "하우스 엘모어 의뢰 보상으로 얻는 판금 망토입니다.",
      acquisition: { location: "데메니스 장비 상점 또는 의뢰 보상", mission: "하우스 엘모어 · 달의 심판 · 백작의 보상", guide: "하우스 엘모어 의뢰 ‘달의 심판’에서 ‘백작의 보상’을 완료하세요. 데메니스 장비 상점에서도 구매할 수 있습니다." },
      keywords: ["데메니스 대장군 세트", "하우스 엘모어", "달의 심판", "백작의 보상", "Demenissian Grand General Plate Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demenissian-grand-general-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "데메니스 대장군 판금 갑옷", description: "데메니스 장비 상점에서 구입할 수 있는 루시앙 바스티에의 판금 갑옷입니다.",
      acquisition: { location: "데메니스 도시 장비 상점", mission: "상점 구매", guide: "데메니스 장비 상점에서 대장군 판금 갑옷을 확인하세요. 루시앙 바스티에의 장비와 같은 외형의 갑옷입니다." },
      keywords: ["데메니스 대장군 세트", "루시앙 바스티에", "데메니스", "판금 갑옷", "Demenissian Grand General Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hernandian-crown", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "왕관",
      name: "헤르난 왕관", description: "명성의 증표로 인정받아 발테온 판금 장비 상점 판매를 여는 왕관입니다.",
      acquisition: { location: "헤르난 성 공헌 상점", mission: "공헌도 70으로 교환", guide: "공헌 상점에서 공헌도 70을 사용해 왕관을 구입하세요. 착용하지 않아도 소지품에 있으면 라이트의 장비 상점에서 발테온 장비를 살 수 있습니다." },
      keywords: ["헤르난", "공헌 상점", "공헌도 70", "발테온 세트", "Hernandian Crown"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-baltheon-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "발테온 판금 투구", description: "헤르난 왕관을 소지하면 레트의 상점에서 구매할 수 있는 투구입니다.",
      acquisition: { location: "헤르난 도시 레트의 장비 상점", mission: "헤르난 왕관 소지", guide: "헤르난 성 공헌 상점에서 왕관을 구입해 소지품에 둔 상태로 레트에게 말을 걸어 구매하세요." },
      keywords: ["발테온 세트", "헤르난", "라이트", "왕관", "Baltheon Plate Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-baltheon-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "발테온 판금 갑옷", description: "명성을 증명하는 헤르난 왕관을 소지해야 구매할 수 있는 갑옷입니다.",
      acquisition: { location: "헤르난 도시 레트의 장비 상점", mission: "헤르난 왕관 소지", guide: "왕관을 소지한 뒤 레트의 장비 상점에서 갑옷을 구매하세요." },
      keywords: ["발테온 세트", "헤르난", "라이트", "왕관", "Baltheon Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-baltheon-plate-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "발테온 판금 장갑", description: "발테온 판금 세트의 장갑입니다.",
      acquisition: { location: "헤르난 도시 레트의 장비 상점", mission: "헤르난 왕관 소지", guide: "헤르난 왕관을 소지한 상태로 레트의 상점에서 장갑을 구매하세요." },
      keywords: ["발테온 세트", "헤르난", "라이트", "왕관", "Baltheon Plate Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beekeeping-suit", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "작업복",
      name: "양봉 작업복", description: "벌떼 공격 면역 효과를 지닌 양봉 세트의 몸통 장비입니다.",
      acquisition: { location: "헤르난 스콜라스톤 연구소 및 대장간", mission: "심연 환경 연구 프로젝트", guide: "챕터 4 ‘지식의 대가’를 완료하고 연구소 프로젝트를 마쳐 설계도를 얻은 뒤 대장간에서 제작하세요." },
      keywords: ["양봉 세트", "벌떼 면역", "스콜라스톤 연구소", "설계도", "Beekeeping Suit"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beekeeping-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "망토",
      name: "양봉 망토", description: "벌떼 면역과 빙결 저항을 제공하는 양봉 장비입니다.",
      acquisition: { location: "헤르난 스콜라스톤 연구소 및 대장간", mission: "심연 환경 연구 프로젝트", guide: "연구소에서 양봉 설계도를 얻고 대장간에서 제작하세요. 망토는 강화할 수 없습니다." },
      keywords: ["양봉 세트", "벌떼 면역", "빙결 저항", "스콜라스톤 연구소", "Beekeeping Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beekeeping-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "장갑",
      name: "양봉 장갑", description: "벌떼 면역 계열 효과와 번개 저항이 있는 양봉 장갑입니다.",
      acquisition: { location: "헤르난 스콜라스톤 연구소 및 대장간", mission: "심연 환경 연구 프로젝트", guide: "챕터 4 이후 스콜라스톤 연구소에서 프로젝트를 마쳐 설계도를 얻고 대장간에서 제작하세요." },
      keywords: ["양봉 세트", "벌떼 면역", "번개 저항", "스콜라스톤 연구소", "Beekeeping Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beekeeping-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "장화",
      name: "양봉 장화", description: "이동 속도와 번개 저항 효과가 있는 양봉 세트 장화입니다.",
      acquisition: { location: "헤르난 스콜라스톤 연구소 및 대장간", mission: "심연 환경 연구 프로젝트", guide: "양봉 세트 설계도를 획득한 뒤 대장간에서 장화를 제작하세요." },
      keywords: ["양봉 세트", "이동 속도", "번개 저항", "스콜라스톤 연구소", "Beekeeping Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-void-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "공허 판금 갑옷", description: "트리바나 해협의 해골 기사 방에서 얻는 공허 판금 세트 흉갑입니다.",
      acquisition: { location: "트리바나 해협, 줄무늬 바위 기둥 아래 동굴", mission: "DLC · 해골 기사 처치", guide: "동굴 안 해골 기사를 처치한 뒤 같은 방의 보물 상자를 여세요. 모래폭풍 퀘스트를 끝내면 탐색이 쉬워집니다." },
      keywords: ["Charting the Unknown", "공허 세트", "트리바나 해협", "해골 기사", "Void Plate Armor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-void-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "공허 판금 투구", description: "폭풍 지역 폐허 아래 비밀 방에 숨겨진 투구입니다.",
      acquisition: { location: "모래폭풍 지역 잔존 낙원 폐허", mission: "DLC · 모래폭풍 탐험", guide: "무너진 바닥의 구멍으로 아래 던전에 내려가 레버를 당긴 뒤 나타난 상자를 여세요." },
      keywords: ["Charting the Unknown", "공허 세트", "잔존 낙원", "레버", "Void Plate Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-void-plate-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 망토",
      name: "공허 판금 망토", description: "모래폭풍 경계 절벽 안쪽 동굴 상자에서 얻는 망토입니다.",
      acquisition: { location: "모래폭풍 구역 경계, 큰길 동쪽 절벽 안쪽", mission: "DLC · 클리프 모래폭풍 이야기", guide: "클리프의 모래폭풍 이야기 진행 후 절벽 안쪽 동굴을 찾아 상자를 여세요." },
      keywords: ["Charting the Unknown", "공허 세트", "절벽 동굴", "화염 저항", "Void Plate Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-void-plate-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장화",
      name: "공허 판금 장화", description: "상인들의 벌판 서쪽 호숫가 절벽 아래 숨겨진 상자에 있습니다.",
      acquisition: { location: "상인들의 벌판 서쪽 호숫가 절벽", mission: "DLC · 자유 탐험", guide: "바위 아래 모래색으로 어색하게 보이는 벽을 통과해 숨겨진 길 끝의 상자를 여세요." },
      keywords: ["Charting the Unknown", "공허 세트", "상인들의 벌판", "숨겨진 통로", "Void Plate Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-void-plate-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "공허 판금 장갑", description: "우르다바 북쪽 말라붙은 운하의 숨은 동굴에서 발견합니다.",
      acquisition: { location: "우르다바 북쪽 무법자 협곡 옆 말라붙은 운하", mission: "DLC · 자유 탐험", guide: "협곡 동굴 안에서 주변과 어긋나 보이는 벽을 통과해 상자를 찾으세요." },
      keywords: ["Charting the Unknown", "공허 세트", "말라붙은 운하", "무법자 협곡", "Void Plate Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-void-longsword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 대검",
      name: "공허 장검", description: "해골 기사를 처치하면 얻는 공허의 고유 장검입니다.",
      acquisition: { location: "트리바나 해협 줄무늬 바위 기둥 아래 동굴", mission: "DLC · 해골 기사 처치", guide: "해골 기사를 처치하고 전리품을 확인하세요. 공허 판금 갑옷 상자도 같은 방에 있습니다." },
      keywords: ["Charting the Unknown", "공허 무기", "트리바나 해협", "해골 기사", "Longsword of the Void"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demenissian-council-robes", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "의복",
      name: "데메니스 의회 의복", description: "데미안의 ‘재의 길’ 이야기에서 받는 의회 복장입니다.",
      acquisition: { location: "데메니스 남서쪽 숨겨진 저택", mission: "DLC · 비밀 소환", guide: "데미안의 이야기 ‘재의 길’을 진행해 여덟 번째 의뢰 ‘비밀 소환’을 완료하세요." },
      keywords: ["Charting the Unknown", "데메니스 의회 세트", "데미안", "비밀 소환", "Demenissian Council Robes"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demenissian-council-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "망토",
      name: "데메니스 의회 망토", description: "데미안의 DLC 이야기 의뢰 보상으로 받는 망토입니다.",
      acquisition: { location: "데메니스 남서쪽 숨겨진 저택", mission: "DLC · 비밀 소환", guide: "‘비밀 소환’ 임무를 완료해 데메니스 의회 복장 보상을 획득하세요." },
      keywords: ["Charting the Unknown", "데메니스 의회 세트", "데미안", "비밀 소환", "Demenissian Council Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demenissian-council-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "장갑",
      name: "데메니스 의회 장갑", description: "‘비밀 소환’ 완료 보상으로 받는 의회 장갑입니다.",
      acquisition: { location: "데메니스 남서쪽 숨겨진 저택", mission: "DLC · 비밀 소환", guide: "임무 목표를 따라 편지에 적힌 장소를 방문하고 의뢰를 완료하세요." },
      keywords: ["Charting the Unknown", "데메니스 의회 세트", "데미안", "비밀 소환", "Demenissian Council Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demenissian-council-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "장화",
      name: "데메니스 의회 장화", description: "데미안의 ‘비밀 소환’ 임무에서 의복 세트와 함께 받습니다.",
      acquisition: { location: "데메니스 남서쪽 숨겨진 저택", mission: "DLC · 비밀 소환", guide: "‘비밀 소환’ 임무를 완료한 뒤 보상 목록을 확인하세요." },
      keywords: ["Charting the Unknown", "데메니스 의회 세트", "데미안", "비밀 소환", "Demenissian Council Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-charter-diving-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "잠수 헬멧",
      name: "마린 차터 잠수 헬멧", description: "클리프와 웅카가 사용할 수 있는 잠수 장비입니다.",
      acquisition: { location: "데메니스 항구 설리번의 유물 교환소", mission: "DLC · 고대 유물 교환", guide: "고대 유물 5개를 모아 설리번에게서 잠수 헬멧을 구입하세요." },
      keywords: ["Charting the Unknown", "잠수 장비", "클리프", "웅카", "Marine Charter's Diving Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-charter-diving-suit", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "잠수복",
      name: "마린 차터 잠수복", description: "클리프와 웅카용 잠수복으로 물속 탐험에 사용합니다.",
      acquisition: { location: "데메니스 항구 설리번의 유물 교환소", mission: "DLC · 고대 유물 교환", guide: "고대 유물 7개로 잠수복을 구입하세요." },
      keywords: ["Charting the Unknown", "잠수 장비", "클리프", "웅카", "Marine Charter's Diving Suit"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-charter-diving-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "잠수 장갑",
      name: "마린 차터 잠수 장갑", description: "클리프와 웅카용 잠수 장비 세트의 장갑입니다.",
      acquisition: { location: "데메니스 항구 설리번의 유물 교환소", mission: "DLC · 고대 유물 교환", guide: "고대 유물 5개를 설리번에게 교환해 장갑을 구입하세요." },
      keywords: ["Charting the Unknown", "잠수 장비", "클리프", "웅카", "Marine Charter's Diving Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-charter-diving-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "잠수 장화",
      name: "마린 차터 잠수 장화", description: "클리프와 웅카가 착용하는 잠수 장비 세트의 장화입니다.",
      acquisition: { location: "데메니스 항구 설리번의 유물 교환소", mission: "DLC · 고대 유물 교환", guide: "고대 유물 5개로 설리번에게서 장화를 구입하세요." },
      keywords: ["Charting the Unknown", "잠수 장비", "클리프", "웅카", "Marine Charter's Diving Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-light-diving-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "잠수 헬멧",
      name: "마린 차터 경량 잠수 헬멧", description: "데미안 전용 경량 잠수 세트의 헬멧입니다.",
      acquisition: { location: "데메니스 항구 설리번의 유물 교환소", mission: "DLC · 고대 유물 교환", guide: "고대 유물 5개를 지불해 데미안용 경량 잠수 헬멧을 구입하세요." },
      keywords: ["Charting the Unknown", "경량 잠수 세트", "데미안", "유물 교환", "Marine Charter's Light Diving Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-light-diving-suit", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "잠수복",
      name: "마린 차터 경량 잠수복", description: "데미안이 사용하는 경량 잠수 세트의 잠수복입니다.",
      acquisition: { location: "데메니스 항구 설리번의 유물 교환소", mission: "DLC · 고대 유물 교환", guide: "고대 유물 7개로 데미안용 경량 잠수복을 구입하세요." },
      keywords: ["Charting the Unknown", "경량 잠수 세트", "데미안", "유물 교환", "Marine Charter's Light Diving Suit"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-light-diving-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "잠수 장갑",
      name: "마린 차터 경량 잠수 장갑", description: "데미안 전용 경량 잠수 세트의 장갑입니다.",
      acquisition: { location: "데메니스 항구 설리번의 유물 교환소", mission: "DLC · 고대 유물 교환", guide: "고대 유물 5개를 교환해 경량 잠수 장갑을 구입하세요." },
      keywords: ["Charting the Unknown", "경량 잠수 세트", "데미안", "유물 교환", "Marine Charter's Light Diving Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-light-diving-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "잠수 장화",
      name: "마린 차터 경량 잠수 장화", description: "데미안용 경량 잠수 세트의 장화입니다.",
      acquisition: { location: "데메니스 항구 설리번의 유물 교환소", mission: "DLC · 고대 유물 교환", guide: "고대 유물 5개를 설리번에게 내고 경량 잠수 장화를 구입하세요." },
      keywords: ["Charting the Unknown", "경량 잠수 세트", "데미안", "유물 교환", "Marine Charter's Light Diving Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-forsaken-oath-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "포세이큰 오스 판금 투구", description: "클리프와 웅카가 착용할 수 있는 심해의 판금 투구입니다.",
      acquisition: { location: "남해 대열수공 분출공 북쪽 해저", mission: "DLC · 자유 탐험", guide: "분출공 해저의 높은 바위 기둥 주변에서 광맥에 갇힌 상자를 찾으세요. 채광 도구나 포스 팜으로 바위를 부수면 됩니다." },
      keywords: ["Charting the Unknown", "포세이큰 오스 세트", "대열수공 분출공", "해저 보물상자", "Forsaken Oath Plate Helm"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-forsaken-oath-plate-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "포세이큰 오스 판금 장갑", description: "클리프와 웅카용 심해 판금 장갑입니다.",
      acquisition: { location: "남해 대산호초 해저", mission: "DLC · 자유 탐험", guide: "대산호초 해저에서 황금빛 광맥에 갇힌 상자를 찾으세요. 근처에 석상 생물이 있으니 주의하고 광맥을 부수세요." },
      keywords: ["Charting the Unknown", "포세이큰 오스 세트", "대산호초", "해저 보물상자", "Forsaken Oath Plate Gloves"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-forsaken-oath-plate-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장화",
      name: "포세이큰 오스 판금 장화", description: "클리프와 웅카가 사용할 수 있는 심해 판금 장화입니다.",
      acquisition: { location: "라자누이섬 북쪽 해저", mission: "DLC · 자유 탐험", guide: "대산호초 북서쪽 섬에서 북서 해안으로 나가 잠수하세요. 큰 산호 지형의 서쪽 또는 남서쪽에서 광맥에 갇힌 상자를 찾아 여세요." },
      keywords: ["Charting the Unknown", "포세이큰 오스 세트", "라자누이섬", "해저 보물상자", "Forsaken Oath Plate Boots"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-forsaken-oath-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "포세이큰 오스 판금 갑옷", description: "클리프와 웅카가 착용할 수 있는 심해 판금 갑옷입니다.",
      acquisition: { location: "오큘라섬 북동쪽 해안의 난파선", mission: "DLC · 자유 탐험", guide: "오큘라 북동쪽 웨이포인트에서 바깥 바위섬 쪽으로 이동해 잠수하세요. 세 구역으로 부서진 난파선 틈 동쪽의 광맥을 부수고 상자를 여세요." },
      keywords: ["Charting the Unknown", "포세이큰 오스 세트", "오큘라섬", "난파선", "Forsaken Oath Plate Armor"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sunken-azuretide-plate-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장화",
      name: "선큰 아제르타이드 판금 장화", description: "데미안이 착용하는 해저 판금 장화입니다.",
      acquisition: { location: "남해 대산호초의 침몰선", mission: "DLC · 자유 탐험", guide: "대산호초에서 골렘이 있는 부서진 배를 찾으세요. 중앙의 선체 틈으로 내려가 광맥에 갇힌 상자를 열면 됩니다." },
      keywords: ["Charting the Unknown", "선큰 아제르타이드 세트", "데미안", "대산호초", "Sunken Azuretide Plate Boots"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sunken-azuretide-plate-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 장갑",
      name: "선큰 아제르타이드 판금 장갑", description: "데미안용 해저 판금 장갑입니다.",
      acquisition: { location: "남해 대산호초 남쪽 섬 인근 해저", mission: "DLC · 자유 탐험", guide: "해저의 높은 바위 기둥 두 개 사이, 푸른 산호 옆에서 광맥에 갇힌 상자를 찾아 바위를 부수세요." },
      keywords: ["Charting the Unknown", "선큰 아제르타이드 세트", "데미안", "대산호초", "Sunken Azuretide Plate Gloves"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sunken-azuretide-plate-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 투구",
      name: "선큰 아제르타이드 판금 투구", description: "데미안이 착용하는 해저 판금 투구입니다.",
      acquisition: { location: "남해 대열수공 분출공", mission: "DLC · 자유 탐험", guide: "분출공 해저에서 왕관 모양으로 솟은 바위 기둥 중앙을 살피세요. 서쪽의 난파선을 기준으로 동쪽으로 이동해 광맥을 제거하면 됩니다." },
      keywords: ["Charting the Unknown", "선큰 아제르타이드 세트", "데미안", "대열수공 분출공", "Sunken Azuretide Plate Helm"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sunken-azuretide-plate-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "판금 갑옷",
      name: "선큰 아제르타이드 판금 갑옷", description: "데미안용 해저 판금 갑옷입니다.",
      acquisition: { location: "남해 북동쪽 군도 남동쪽의 해저 협곡", mission: "DLC · 자유 탐험", guide: "남해 북동쪽 웨이포인트에서 남서쪽 섬들로 이동한 뒤 작은 섬 남동쪽에서 잠수하세요. 산호 지형 사이 좁은 협곡 바닥의 광맥을 제거하고 상자를 여세요." },
      keywords: ["Charting the Unknown", "선큰 아제르타이드 세트", "데미안", "남해", "Sunken Azuretide Plate Armor"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-silverwave-longsword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 대검",
      name: "실버웨이브 장검", description: "나브라섬 해안에 묻힌 상자에서 찾을 수 있는 양손 장검입니다.",
      acquisition: { location: "나브라섬 동쪽 해안 북부", mission: "DLC · 자유 탐험", guide: "표시된 해안 지점에서 삽으로 묻힌 상자를 파내세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "나브라섬", "매장된 보물", "Silverwave Longsword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-spiral-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "나선 창", description: "오큘라섬 동쪽에 묻혀 있는 양손 창입니다.",
      acquisition: { location: "남해 오큘라섬 동쪽", mission: "DLC · 자유 탐험", guide: "지도에 표시된 지점에서 삽으로 매장된 상자를 발굴하세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "오큘라섬", "매장된 보물", "Spiral Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-guardians-horn", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "둔기",
      name: "수호자의 뿔", description: "델레시아 동쪽 클로븐 후프 섬에 묻혀 있는 한손 둔기입니다.",
      acquisition: { location: "클로븐 후프 섬 남쪽 육지", mission: "DLC · 자유 탐험", guide: "두 지형 중 남쪽 섬의 표시 지점에서 삽으로 매장된 상자를 파내세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "클로븐 후프 섬", "매장된 보물", "Guardian's Horn"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-wailing-sea-greathammer", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "대형 망치",
      name: "울부짖는 바다 대형 망치", description: "웅카 전용 양손 대형 망치입니다.",
      acquisition: { location: "델레시아 해안 인근 레드 행스섬 북서쪽", mission: "DLC · 자유 탐험", guide: "표시된 섬 지점에서 삽으로 땅속 상자를 발굴하세요. 클리프는 장착할 수 없는 웅카 전용 무기입니다." },
      keywords: ["Charting the Unknown", "DLC 무기", "웅카 전용", "레드 행스섬", "Wailing Sea Greathammer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-chain-anchor-mace", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "둔기",
      name: "사슬 닻 철퇴", description: "강력한 적에게 추가 피해를 주는 한손 철퇴입니다.",
      acquisition: { location: "대해구와 열수공 분출공 사이의 작은 섬들", mission: "DLC · 자유 탐험", guide: "얕은 바다의 상자를 덮은 바위 아래로 잠수한 뒤 포스 팜으로 바위를 부수고 상자를 여세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "한손 철퇴", "강력한 적 추가 피해", "Chain Anchor Mace"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-naval-officers-hat", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "모자",
      name: "해군 장교 모자", description: "화살 소모 확률을 낮추고 번개 저항을 제공하는 모자입니다.",
      acquisition: { location: "사모라섬의 높은 산봉우리", mission: "DLC · 자유 탐험", guide: "섬의 높은 봉우리 정상까지 올라가 바닥에 놓인 모자를 직접 획득하세요. 상자 안에 들어 있지 않습니다." },
      keywords: ["Charting the Unknown", "해군 장교 의상", "사모라섬", "번개 저항", "Naval Officer's Hat"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-deepwater-carapace-helm", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "투구",
      name: "심해 갑각 투구", description: "수영 속도와 잠수 가능 시간을 높여주는 해저 탐험용 투구입니다.",
      acquisition: { location: "대해구의 스카 동굴", mission: "DLC · 자유 탐험", guide: "해구 지도 표식 E 부근에서 해파리를 따라 해저로 내려가세요. 바닥에 도착하면 남쪽으로 이동해 스카 동굴에 들어가 상자를 여세요." },
      keywords: ["Charting the Unknown", "해저 장비", "대해구", "스카 동굴", "Deepwater Carapace Helm"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sea-reaver-hat", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "모자",
      name: "씨 리버 모자", description: "웅카가 착용할 수 있는 해적 모자입니다.",
      acquisition: { location: "산호해 카르카노섬 북서쪽 해저 동굴", mission: "DLC · 자유 탐험", guide: "카르카노섬 북서쪽, 델레시아 남쪽 바다에서 해저 동굴을 찾으세요. 바위 동쪽 입구의 수중 통로를 지나 물 밖으로 나올 수 있는 지점의 상자를 여세요." },
      keywords: ["Charting the Unknown", "씨 리버 세트", "웅카", "산호해", "Sea Reaver's Hat"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sea-reaver-combat-suit", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "전투복",
      name: "씨 리버 전투복", description: "웅카 전용 해적 전투복입니다.",
      acquisition: { location: "산호해 카르카노섬 북서쪽 해저 동굴", mission: "DLC · 자유 탐험", guide: "해저 동굴 동쪽 입구에서 수중 통로를 따라가 물 위로 나오는 공간을 찾으세요. 내부 상자에서 모자와 함께 획득합니다." },
      keywords: ["Charting the Unknown", "씨 리버 세트", "웅카", "해저 동굴", "Sea Reaver's Combat Suit"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-stormlord-combat-suit", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "전투복",
      name: "스톰로드 전투복", description: "데미안이 착용하는 해적 전투복입니다.",
      acquisition: { location: "카르카노섬 동쪽 끝 남쪽의 해저 동굴", mission: "DLC · 자유 탐험", guide: "로키 리프 지역의 동쪽 끝 섬 남쪽에서 잠수하세요. 동상처럼 생긴 바위 앞의 동굴에 들어가 왼쪽 상자를 열면 모자와 함께 얻습니다." },
      keywords: ["Charting the Unknown", "스톰로드 세트", "데미안", "로키 리프", "Stormlord Combat Suit"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-stormlord-hat", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "모자",
      name: "스톰로드 모자", description: "데미안용 해적 복장에 어울리는 모자입니다.",
      acquisition: { location: "카르카노섬 동쪽 끝 남쪽의 해저 동굴", mission: "DLC · 자유 탐험", guide: "동상 모양 바위 앞에 있는 해저 동굴에 진입한 뒤 왼쪽의 상자를 열어 전투복과 함께 획득하세요." },
      keywords: ["Charting the Unknown", "스톰로드 세트", "데미안", "해저 동굴", "Stormlord Hat"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-seahorse-staff", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "특수 무기",
      name: "해마 지팡이", description: "남해의 수중 유적에서 발견되는 고유 지팡이입니다.",
      acquisition: { location: "일리야섬 앞바다의 얕은 산호초 아래", mission: "DLC · 자유 탐험", guide: "일리야섬에서 바다 북동쪽으로 이동해 잠수한 뒤, 푸른색과 붉은색 가시 지대를 지나 서쪽의 유적을 찾아 상자를 여세요. 산소가 부족하지 않도록 잠수 장비를 준비하세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "일리야섬", "수중 유적", "Seahorse Staff"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-cooks-cloth-hat", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 모자",
      name: "요리사 천 모자", description: "클리프와 웅카가 착용하는 요리사 복장입니다.",
      acquisition: { location: "벨루아 레스토랑 또는 사모라섬 유물 교환소", mission: "DLC · 시설 운영 또는 유물 교환", guide: "벨루아 레스토랑 인기를 3레벨까지 올리거나, 사모라 유적의 카르타인에게 고대 유물 12개로 구입하세요." },
      keywords: ["Charting the Unknown", "요리사 세트", "벨루아 레스토랑", "인기 레벨 3", "Cook's Cloth Hat"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-cooks-cloth-uniform", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 의복",
      name: "요리사 천 제복", description: "요리사 세트를 구성하는 클리프·웅카용 천 제복입니다.",
      acquisition: { location: "델레시아 염색공방 재봉점 또는 사모라섬 유물 교환소", mission: "DLC · 시설 운영 또는 유물 교환", guide: "델레시아 염색공방 재봉점 인기를 3레벨까지 올리거나, 사모라 유적의 카르타인에게서 고대 유물로 구입하세요." },
      keywords: ["Charting the Unknown", "요리사 세트", "델레시아", "재봉점", "Cook's Cloth Uniform"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-cooks-leather-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장갑",
      name: "요리사 가죽 장갑", description: "요리사 세트의 가죽 장갑입니다. 세 부위를 모두 강화해 착용하면 요리 보너스가 활성화됩니다.",
      acquisition: { location: "칼파데 농장 레스토랑 또는 사모라섬 유물 교환소", mission: "DLC · 시설 운영 또는 유물 교환", guide: "칼파데 농장 레스토랑 인기를 3레벨까지 올리거나, 사모라 유적의 카르타인에게서 고대 유물 9개로 구입하세요." },
      keywords: ["Charting the Unknown", "요리사 세트", "칼파데 농장", "마스터의 품격", "Cook's Leather Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fishermans-cloth-attire", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 의복",
      name: "어부 천 의복", description: "클리프와 웅카가 착용할 수 있는 어부 복장입니다.",
      acquisition: { location: "사모라섬 사모라 유적 유물 교환소", mission: "DLC · 유물 교환", guide: "댄싱 캣피시 거점을 정리한 뒤 사모라 유적의 카르타인을 찾아 고대 유물로 구입하세요." },
      keywords: ["Charting the Unknown", "어부 세트", "사모라섬", "카르타인", "Fisherman's Cloth Attire"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fishermans-cloth-hat", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 모자",
      name: "어부 천 모자", description: "어부 복장을 구성하는 천 모자입니다.",
      acquisition: { location: "사모라섬 사모라 유적 유물 교환소", mission: "DLC · 유물 교환", guide: "댄싱 캣피시 거점을 해방하고 사모라 유적의 카르타인에게 고대 유물을 교환하세요." },
      keywords: ["Charting the Unknown", "어부 세트", "사모라섬", "유물 교환", "Fisherman's Cloth Hat"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fishermans-cloth-cloak", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 망토",
      name: "어부 천 망토", description: "이동 속도와 냉기 저항을 제공하는 어부 망토입니다.",
      acquisition: { location: "사모라섬 사모라 유적 유물 교환소", mission: "DLC · 유물 교환", guide: "사모라섬의 해적 거점을 정리하고 유적의 유물 교환 상인 카르타인에게서 구입하세요." },
      keywords: ["Charting the Unknown", "어부 세트", "사모라섬", "냉기 저항", "Fisherman's Cloth Cloak"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fishermans-leather-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장화",
      name: "어부 가죽 장화", description: "어부 세트의 가죽 장화입니다.",
      acquisition: { location: "사모라섬 사모라 유적 유물 교환소", mission: "DLC · 유물 교환", guide: "댄싱 캣피시 거점을 해방한 뒤 유적의 카르타인에게 고대 유물을 지불하고 구입하세요." },
      keywords: ["Charting the Unknown", "어부 세트", "사모라섬", "유물 교환", "Fisherman's Leather Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-architects-cloth-hat", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 모자",
      name: "건축가 천 모자", description: "클리프와 웅카가 착용하는 건축가 세트의 모자입니다.",
      acquisition: { location: "칼파데 제재소 또는 사모라섬 유물 교환소", mission: "DLC · 시설 운영 또는 유물 교환", guide: "칼파데 제재소 인기를 3레벨까지 올리거나 사모라 유적의 카르타인에게서 고대 유물로 구입하세요." },
      keywords: ["Charting the Unknown", "건축가 세트", "칼파데 제재소", "인기 레벨 3", "Architect's Cloth Hat"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-architects-cloth-workwear", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "천 작업복",
      name: "건축가 천 작업복", description: "건축가 세트의 클리프·웅카용 작업복입니다.",
      acquisition: { location: "데메니스 재봉점 또는 사모라섬 유물 교환소", mission: "DLC · 시설 운영 또는 유물 교환", guide: "데메니스 재봉점 인기를 3레벨까지 올리거나, 사모라 유적의 카르타인에게 고대 유물을 교환하세요." },
      keywords: ["Charting the Unknown", "건축가 세트", "데메니스 재봉점", "인기 레벨 3", "Architect's Cloth Workwear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-architects-leather-gloves", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장갑",
      name: "건축가 가죽 장갑", description: "건축가 의상 세트의 가죽 장갑입니다.",
      acquisition: { location: "헤르난 팀버햄 제재소 또는 사모라섬 유물 교환소", mission: "DLC · 시설 운영 또는 유물 교환", guide: "팀버햄 제재소 인기를 3레벨까지 올리거나 카르타인에게서 고대 유물 9개로 구입하세요. 시설 보상은 ‘톱이 다시 돈다’ 진행 중에도 획득할 수 있습니다." },
      keywords: ["Charting the Unknown", "건축가 세트", "팀버햄 제재소", "톱이 다시 돈다", "Architect's Leather Gloves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-architects-leather-boots", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 장화",
      name: "건축가 가죽 장화", description: "이동 속도와 번개 저항 효과가 있는 건축가 세트 장화입니다.",
      acquisition: { location: "히든 그로브 목장 제재소 또는 사모라섬 유물 교환소", mission: "DLC · 시설 운영 또는 유물 교환", guide: "히든 그로브 목장 제재소 인기를 3레벨까지 올리거나 사모라 유적의 카르타인에게서 고대 유물로 구입하세요." },
      keywords: ["Charting the Unknown", "건축가 세트", "히든 그로브 목장", "인기 레벨 3", "Architect's Leather Boots"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-lumen-sword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "루멘 검", description: "분홍빛으로 빛나는 한손 검입니다. 대해의 수중 유적에 숨겨져 있습니다.",
      acquisition: { location: "남해 카르카노섬 남쪽의 수중 유적", mission: "DLC · 자유 탐험", guide: "남해 표식 북동쪽 섬에서 북북서쪽 바다로 나가 잠수하세요. 해저 협곡 남쪽 벽의 작은 동굴 입구로 들어가 유적 상층의 상자를 여세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "수중 유적", "광검", "Lumen Sword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-lumen-longsword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 대검",
      name: "루멘 장검", description: "모든 시련을 통과한 자에게 주어지는 빛나는 양손 검입니다.",
      acquisition: { location: "어비스의 시련의 정원", mission: "DLC · 시련의 정원", guide: "메인 스토리를 완료하고 어비스의 아크시옴 기록보관소에서 시련의 정원 10개 그룹을 모두 클리어하세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "시련의 정원", "전설 무기", "Lumen Longsword"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-harpoon-gun", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "작살총",
      name: "작살총", description: "바다 생물 사냥과 수중 전투에 사용할 수 있는 원거리 무기입니다.",
      acquisition: { location: "벨루아 항구", mission: "DLC · 바람이 부는 곳", guide: "‘더 넓은 세계’ 항해 퀘스트를 진행하고 벨루아 항구의 ‘바람이 부는 곳’을 완료하세요. 이후 작살총을 보유하면 해안 낚시터 상인에게서도 구입할 수 있습니다." },
      keywords: ["Charting the Unknown", "DLC 무기", "항해", "수중 전투", "Harpoon Gun"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-abyss-ascended-incarnate", gameId: "crimson-desert", categoryId: "crimson-abyss-gear", subcategory: "신발 장착 기어",
      name: "승천한 화신", description: "장착한 신발에서 트루칸의 환영이 나타나 강력한 일격을 가하는 어비스 기어입니다.",
      acquisition: { location: "지정 사원", mission: "DLC · 빛을 향한 가르침", guide: "지정 사원에서 트루칸을 처치하면 보상으로 획득합니다." },
      keywords: ["Charting the Unknown", "어비스 기어", "트루칸", "신발", "Ascended Incarnate"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-abyss-guardians-gaze", gameId: "crimson-desert", categoryId: "crimson-abyss-gear", subcategory: "장갑 장착 기어",
      name: "수호자의 시선", description: "장갑에 장착하면 수호자의 광선을 발사하는 어비스 기어입니다.",
      acquisition: { location: "미스트바운드 해역", mission: "DLC · 고대의 재앙", guide: "‘고대의 재앙’ 임무에서 레비아칸을 처치하세요." },
      keywords: ["Charting the Unknown", "어비스 기어", "레비아칸", "장갑", "Guardian's Gaze"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-abyss-revelations-end", gameId: "crimson-desert", categoryId: "crimson-abyss-gear", subcategory: "장갑 장착 기어",
      name: "계시의 종말", description: "거대한 망치를 소환해 내리치는 장갑 장착 어비스 기어입니다.",
      acquisition: { location: "모래폭풍 장벽 너머", mission: "DLC · 어둠의 장막", guide: "‘어둠의 장막’ 임무의 보스 카르젝을 처치해 획득하세요." },
      keywords: ["Charting the Unknown", "어비스 기어", "카르젝", "장갑", "Revelation's End"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-abyss-trial-by-fire", gameId: "crimson-desert", categoryId: "crimson-abyss-gear", subcategory: "장갑 장착 기어",
      name: "불의 시련", description: "장갑에서 적을 추적하는 투사체를 발사하는 어비스 기어입니다.",
      acquisition: { location: "사모라섬", mission: "DLC · 바다의 마을", guide: "‘바다의 마을’ 임무에서 사이 캣피시를 처치하면 보상으로 획득합니다." },
      keywords: ["Charting the Unknown", "어비스 기어", "사이 캣피시", "장갑", "Trial by Fire"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fang-of-the-depths", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "심연의 송곳니", description: "사에온섬에 묻힌 상자에서 찾는 치명타 특화 창입니다.",
      acquisition: { location: "사에온섬", mission: "DLC · 자유 탐험", guide: "삽을 준비해 사에온섬의 매장된 보물 지점을 파내고 상자를 여세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "사에온섬", "매장된 보물", "Fang of the Depths"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blackwave-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "블랙웨이브 창", description: "공격 속도와 지구력 효율에 강점이 있는 해저 무기입니다.",
      acquisition: { location: "데드 코럴해 남쪽·그레이 포레스트 동쪽 철도 유적", mission: "DLC · 자유 탐험", guide: "약 119m까지 잠수해 오래된 철길을 따라 다리의 커다란 푸른 꽃을 찾으세요. 다리 건너편 쉼터 발판의 상자를 여세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "데드 코럴해", "철도 유적", "Blackwave Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-satyros-spear", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "창",
      name: "사티로스 창", description: "남서부 섬마을을 해방하면 얻는 고유 창입니다.",
      acquisition: { location: "대해 남서쪽 폭포 마을", mission: "DLC · 마을 해방", guide: "남서쪽 두 섬 중 남쪽의 폭포 마을에서 보스 사티로스를 처치해 마을을 해방하세요. 보상으로 창과 유물 5개를 얻습니다." },
      keywords: ["Charting the Unknown", "DLC 무기", "사티로스", "폭포 마을", "Satyros Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-depthbinder-rapier", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "레이피어",
      name: "뎁스바인더 레이피어", description: "데미안 전용 레이피어로, 공격 적중 시 체력을 흡수합니다.",
      acquisition: { location: "산호해 카르카노섬 북서쪽 수중 동굴", mission: "DLC · 자유 탐험", guide: "약 15m 잠수해 남쪽 절벽의 빛나는 식물 옆 동굴에 들어가세요. 왼쪽 길을 따라 무너진 구조물에서 오른쪽으로 꺾고, 움푹한 곳을 올라 높은 발판의 상자를 여세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "데미안 전용", "산호해", "Depthbinder Rapier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-chieftains-mace", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "둔기",
      name: "족장의 철퇴", description: "인간형 적에게 추가 피해를 주는 한손 철퇴입니다.",
      acquisition: { location: "사티로스섬 해양 유적 상류의 사원 폐허", mission: "DLC · 자유 탐험", guide: "사티로스섬 해양 유적에서 물길을 따라 상류의 사원 폐허까지 이동한 뒤 묻힌 상자를 삽으로 발굴하세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "사티로스섬", "매장된 보물", "Chieftain's Mace"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-feral-claw", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 대검",
      name: "야성의 발톱", description: "높은 치명타 능력을 지닌 양손 검입니다.",
      acquisition: { location: "라자누이섬 북쪽 해안", mission: "DLC · 자유 탐험", guide: "라자누이섬 북쪽 해안의 매장된 보물 지점에서 삽으로 상자를 파내세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "라자누이섬", "매장된 보물", "Feral Claw"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-swordbreaker", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "소드브레이커", description: "니라칸섬 산 정상의 땅속 상자에 숨겨진 검입니다.",
      acquisition: { location: "니라칸섬 산 정상", mission: "DLC · 자유 탐험", guide: "니라칸섬의 산 정상까지 올라가 매장된 상자를 삽으로 발굴하세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "니라칸섬", "매장된 보물", "Swordbreaker"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tempest-warhammer", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "대형 망치",
      name: "템페스트 워해머", description: "웅카가 사용할 수 있는 폭풍의 양손 망치입니다.",
      acquisition: { location: "베르겔섬 어비스 넥서스 남동쪽 고원", mission: "DLC · 자유 탐험", guide: "베르겔섬의 어비스 넥서스에서 남동쪽 작은 고원으로 이동해 매장된 상자를 삽으로 파내세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "웅카", "베르겔섬", "Tempest Warhammer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-veyrfin-sword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "베이르핀 검", description: "산호해 해저 협곡의 바위 아래 묻힌 보물 상자에서 발견되는 한손 검입니다.",
      acquisition: { location: "카르카노섬 북쪽 정박지 앞 해저 협곡", mission: "DLC · 자유 탐험", guide: "정박지에서 북쪽으로 이동해 약 66m 깊이의 협곡을 찾으세요. 상자를 덮은 바위는 드릴, 곡괭이 또는 포스 팜으로 부수고 상자를 여세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "한손 검", "카르카노섬", "해저 보물", "Veyrfin Sword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-black-fang-sword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "블랙 팽 검", description: "해저를 걷는 거대 기계의 머리에 꽂혀 있는 한손 검입니다.",
      acquisition: { location: "그레이트 로키 리프 남쪽 바다", mission: "DLC · 자유 탐험", guide: "그레이트 로키 리프 남쪽 해저에서 천천히 이동하는 거대 기계를 찾아 머리 위의 검을 집으세요. 적대하지 않으므로 처치할 필요는 없습니다." },
      keywords: ["Charting the Unknown", "DLC 무기", "한손 검", "그레이트 로키 리프", "거대 기계", "Black Fang Sword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-priests-ceremonial-sword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "사제의 의식용 검", description: "데메니스 남쪽 폐허에 숨겨진 보물 상자에서 얻는 의식용 검입니다.",
      acquisition: { location: "데메니스 남쪽 폐허", mission: "DLC · 자유 탐험", guide: "폐허 안에서 바위로 덮인 상자를 찾으세요. 포스 팜으로 바위를 부순 뒤 상자를 열면 획득할 수 있습니다." },
      keywords: ["Charting the Unknown", "DLC 무기", "의식용 검", "데메니스", "숨겨진 상자", "Priest's Ceremonial Sword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-silverbreaker-mace", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "둔기",
      name: "실버브레이커 철퇴", description: "연속 공격으로 피해가 증가하며 공격 속도도 빠른 한손 철퇴입니다.",
      acquisition: { location: "아우로누이섬", mission: "DLC · 자유 탐험", guide: "아우로누이섬의 보물 지점을 찾아 묻힌 상자를 발굴하세요. 철퇴는 연속 공격 피해 증가와 공격 속도 Lv.3 효과를 지닙니다." },
      keywords: ["Charting the Unknown", "DLC 무기", "한손 둔기", "아우로누이섬", "연속 공격", "Silverbreaker Mace"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-gatekeepers-longsword", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "양손 대검",
      name: "문지기의 대검", description: "지혜의 사원을 지키던 이들에게 맡겨졌던 화려한 대검입니다.",
      acquisition: { location: "진홍산맥 동쪽 해안의 아토르 비밀 해저 동굴", mission: "DLC · 자유 탐험", guide: "산호초 북동쪽, 해안에서 동쪽으로 떨어진 아토르 비밀 해저 동굴을 탐색해 보물 상자를 여세요." },
      keywords: ["Charting the Unknown", "DLC 무기", "지혜의 사원", "진홍산맥", "해저 동굴", "Gatekeeper's Longsword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-enhanced-fatum-blaster", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "대포",
      name: "강화 파툼 블래스터", description: "마르니의 설계를 바탕으로 강화한 웅카 전용 원거리 무기입니다.",
      acquisition: { location: "마르니의 지하 작업장", mission: "DLC · 결의의 단련 — 흩어진 조각들", guide: "웅카의 ‘결의의 단련’ 퀘스트라인을 진행하세요. 마르니의 지하 작업장에서 강화 재료를 모아 블래스터를 제작하면 임무 보상으로 획득합니다." },
      keywords: ["Charting the Unknown", "DLC 무기", "웅카 전용", "결의의 단련", "흩어진 조각들", "Enhanced Fatum Blaster"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blue-gem-ring", gameId: "crimson-desert", categoryId: "crimson-accessories", subcategory: "반지",
      name: "푸른 보석 반지", description: "아우로누이섬 동쪽 난파선 주변 해저에서 발견되는 반지입니다.",
      acquisition: { location: "아우로누이섬 동쪽 난파선 동쪽 해저", mission: "DLC · 자유 탐험", guide: "아우로누이섬 동쪽 해안의 난파선을 찾고, 난파선 동쪽 바닷속을 수색해 반지를 획득하세요." },
      keywords: ["Charting the Unknown", "DLC 장신구", "아우로누이섬", "해저 탐험", "Blue Gem Ring"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-elegant-black-amber-earring", gameId: "crimson-desert", categoryId: "crimson-accessories", subcategory: "귀걸이",
      name: "우아한 흑호박 귀걸이", description: "검은 호박 장식으로 만든 귀걸이로 치명타 능력을 높여줍니다.",
      acquisition: { location: "사모라섬 폭포 뒤 동굴", mission: "DLC · 자유 탐험", guide: "사모라섬 폭포 뒤의 동굴 입구로 이동해 찌르기 공격으로 폭포를 통과하세요. 안쪽의 보물 상자에서 획득합니다." },
      keywords: ["Charting the Unknown", "DLC 장신구", "귀걸이", "사모라섬", "치명타", "Elegant Black Amber Earring"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-plate-cloak-of-void", gameId: "crimson-desert", categoryId: "crimson-accessories", subcategory: "망토",
      name: "공허 판금 망토", description: "이동 속도와 화염 저항을 높여주는 공허의 판금 망토입니다.",
      acquisition: { location: "북부 붉은 사막 모래폭풍 경계의 절벽 동굴", mission: "DLC · 자유 탐험", guide: "주요 도로 동쪽의 절벽을 따라 동굴 입구를 찾으세요. 내부 통로 끝의 보물 상자를 열면 획득할 수 있습니다." },
      keywords: ["Charting the Unknown", "DLC 장신구", "망토", "붉은 사막", "화염 저항", "Plate Cloak of Void"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-golden-jewel-beetle", gameId: "crimson-desert", categoryId: "crimson-legendary-insects", subcategory: "전설 딱정벌레",
      name: "황금 보석풍뎅이", description: "밤에 금빛으로 빛나는 전설 곤충입니다.",
      acquisition: { location: "델레시아 열대우림과 붉은 사막 경계의 바위 언덕", mission: "계속되는 여정 · 신비한 동물", guide: "어두운 시간대에 작은 바위 언덕을 살펴보세요. 금빛으로 빛나는 풍뎅이를 포획하면 됩니다. 목격 보고서를 사면 지도에 위치를 표시할 수 있지만 필수는 아닙니다." },
      keywords: ["전설 곤충", "신비한 동물", "델레시아", "야간 포획", "Golden Jewel Beetle"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-golden-rhinoceros-beetle", gameId: "crimson-desert", categoryId: "crimson-legendary-insects", subcategory: "전설 딱정벌레",
      name: "황금 장수풍뎅이", description: "북부 파이룬의 고대 유적에서 발견되는 전설 곤충입니다.",
      acquisition: { location: "파이룬 북부 스타르 유적", mission: "계속되는 여정 · 신비한 동물", guide: "오덱 마을 남쪽에 있는 스타르 유적을 찾아 황금 장수풍뎅이를 포획하세요. 목격 보고서는 오덱 뒷골목 상점에서 선택적으로 구입할 수 있습니다." },
      keywords: ["전설 곤충", "신비한 동물", "파이룬", "스타르 유적", "Golden Rhinoceros Beetle"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-golden-butterfly", gameId: "crimson-desert", categoryId: "crimson-legendary-insects", subcategory: "전설 나비",
      name: "황금 나비", description: "지정 사원 앞 연못 주변을 맴도는 전설 나비입니다.",
      acquisition: { location: "데메니스 남동쪽 지정 사원 앞뜰", mission: "계속되는 여정 · 신비한 동물", guide: "지정 사원의 돌계단과 나무 아치가 있는 안뜰 끝, 작은 연못 주변을 살펴 포획하세요. 목격 보고서를 구입하면 지도에 위치를 표시할 수 있습니다." },
      keywords: ["전설 곤충", "신비한 동물", "데메니스", "지정 사원", "Golden Butterfly"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-golden-shark-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "전설 상어",
      name: "황금 상어", description: "해초 숲 근처에 드물게 나타나는 전설 수중 탈것입니다.",
      acquisition: { location: "바다뱀 해초 숲 동쪽 바다", mission: "DLC · 해양 생물 길들이기", guide: "해초 숲 동쪽에서 황금 상어를 찾아 포스 팜으로 기절시킨 뒤 등에 올라타 길들이기 동작을 완료하세요." },
      keywords: ["Charting the Unknown", "전설 탈것", "해양 탈것", "황금 상어", "Golden Shark"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pink-manta-ray-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "전설 가오리",
      name: "분홍 쥐가오리", description: "죽은 산호해에서 발견되는 전설 가오리 탈것입니다.",
      acquisition: { location: "죽은 산호해, 마린 연구소 난파선 서쪽", mission: "DLC · 해양 생물 길들이기", guide: "난파선 서쪽 바다에서 분홍 쥐가오리를 찾아 황금 산호나 새우, 물고기를 먹여 신뢰도를 100까지 올린 뒤 탈것으로 등록하세요." },
      keywords: ["Charting the Unknown", "전설 탈것", "죽은 산호해", "황금 산호", "Pink Manta Ray"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pink-dolphin-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "전설 돌고래",
      name: "분홍 돌고래", description: "대산호초 주변에서 만날 수 있는 전설 돌고래입니다.",
      acquisition: { location: "대산호초 주변 바다", mission: "DLC · 해양 생물 길들이기", guide: "대산호초 주변에서 분홍 돌고래에게 거대 불가사리를 먹여 신뢰도를 쌓으세요. 신뢰도가 100이 되면 탈것으로 등록할 수 있습니다." },
      keywords: ["Charting the Unknown", "전설 탈것", "대산호초", "거대 불가사리", "Pink Dolphin"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ocean-drifter-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "기계 탈것",
      name: "오션 드리프터", description: "고대 문명이 만든 수중 기계 탈것입니다.",
      acquisition: { location: "프라그마섬 인근 또는 라자누이섬 부근 잊힌 해양 유적", mission: "DLC · 자유 탐험", guide: "프라그마섬과 잊힌 해양 유적 사이의 고대 상자를 찾아 열면 획득할 수 있습니다." },
      keywords: ["Charting the Unknown", "수중 탈것", "고대 기계", "프라그마섬", "Ocean Drifter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-orca-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "고래 탈것",
      name: "범고래", description: "중앙 해역에서 길들일 수 있는 대형 포식성 수중 탈것입니다.",
      acquisition: { location: "남해 중앙 해역", mission: "DLC · 해양 생물 길들이기", guide: "중앙 해역에서 범고래를 찾아 포스 팜으로 기절시킨 다음 올라타 길들이기 동작을 완료하세요." },
      keywords: ["Charting the Unknown", "해양 탈것", "중앙 해역", "포스 팜", "Orca"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-manta-ray-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "가오리 탈것",
      name: "쥐가오리", description: "죽은 산호해와 대산호초에 서식하는 온순한 수중 탈것입니다.",
      acquisition: { location: "죽은 산호해 또는 대산호초", mission: "DLC · 해양 생물 길들이기", guide: "황금 산호, 새우, 작은 물고기 등을 먹여 신뢰도를 올리세요. 신뢰도가 100에 도달하면 탈것으로 등록합니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "죽은 산호해", "대산호초", "Manta Ray"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-electric-ray-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "가오리 탈것",
      name: "전기 가오리", description: "대해구와 해구 주변에서 발견되는 수중 탈것입니다.",
      acquisition: { location: "대해구 및 해구", mission: "DLC · 해양 생물 길들이기", guide: "황금 산호나 새우, 작은 물고기를 먹여 신뢰도를 쌓으세요. 신뢰도가 100이 되면 탈것으로 등록할 수 있습니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "대해구", "신뢰도", "Electric Ray"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sunfish-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "물고기 탈것",
      name: "개복치", description: "잠수 중 산소를 보충할 수 있는 수중 탈것입니다.",
      acquisition: { location: "프라그마섬 인근 고요한 뱀 사당 동굴", mission: "DLC · 해양 생물 길들이기", guide: "사당 동굴 주변에서 개복치를 찾으세요. 해파리 종이나 오징어, 새우를 먹여 신뢰도를 높이고 탈것으로 등록하세요." },
      keywords: ["Charting the Unknown", "해양 탈것", "산소 회복", "프라그마섬", "Sunfish"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shark-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "상어 탈것",
      name: "상어", description: "프라그마 군도와 대산호초 주변에서 길들일 수 있는 포식성 수중 탈것입니다.",
      acquisition: { location: "남해 중앙 해역, 프라그마 군도 주변", mission: "DLC · 해양 생물 길들이기", guide: "상어를 포스 팜으로 기절시킨 뒤 등에 올라타 길들이기 동작을 완료하세요. 대산호초와 그레이트 로키 리프에서도 출현합니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "프라그마 군도", "포스 팜", "Shark"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hammerhead-shark-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "상어 탈것",
      name: "귀상어", description: "남해 중앙 해역과 대산호초에 나타나는 수중 탈것입니다.",
      acquisition: { location: "남해 중앙 해역 또는 대산호초", mission: "DLC · 해양 생물 길들이기", guide: "귀상어를 찾아 포스 팜으로 기절시킨 뒤 올라타 길들이기 동작을 성공시키세요." },
      keywords: ["Charting the Unknown", "해양 탈것", "대산호초", "포스 팜", "Hammerhead Shark"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-dolphin-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "돌고래 탈것",
      name: "돌고래", description: "해저 보물을 탐지하는 능력을 가진 수중 동반 탈것입니다.",
      acquisition: { location: "대산호초 주변 바다", mission: "DLC · 해양 생물 길들이기", guide: "대산호초 주변에서 돌고래에게 거대 불가사리, 고등어 또는 연어를 먹여 신뢰도를 올리세요. 신뢰도 100에서 탈것으로 등록할 수 있습니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "대산호초", "해저 탐지", "Dolphin"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-green-sea-turtle-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "바다거북 탈것",
      name: "푸른바다거북", description: "보우스프릿 곶 근처 난파선 해안에서 발견되는 바다거북입니다.",
      acquisition: { location: "보우스프릿 곶 인근 난파선 해안", mission: "DLC · 해양 생물 길들이기", guide: "난파선 해안에서 찾아 황금 사과 또는 붉은 해초를 먹여 신뢰도를 높이세요. 일부 안내 자료는 거북의 길들이기 조건을 미확정으로 분류하므로, 상호작용이 나타나지 않으면 다른 수중 생물로 확인하세요." },
      keywords: ["Charting the Unknown", "해양 탈것", "바다거북", "보우스프릿 곶", "Green Sea Turtle"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hawksbill-sea-turtle-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "바다거북 탈것",
      name: "매부리바다거북", description: "보우스프릿 곶 인근 해안에서 목격되는 바다거북입니다.",
      acquisition: { location: "보우스프릿 곶 인근 난파선 해안", mission: "DLC · 해양 생물 길들이기", guide: "난파선 해안에서 찾아 황금 사과 또는 붉은 해초를 먹여 신뢰도를 높이세요. 길들이기 반응은 버전이나 개체에 따라 확인이 더 필요할 수 있습니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "바다거북", "보우스프릿 곶", "Hawksbill Sea Turtle"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-loggerhead-sea-turtle-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "바다거북 탈것",
      name: "붉은바다거북", description: "보우스프릿 곶 근처 난파선 해안에서 발견됩니다.",
      acquisition: { location: "보우스프릿 곶 인근 난파선 해안", mission: "DLC · 해양 생물 길들이기", guide: "난파선 해안에서 찾아 황금 사과 또는 붉은 해초를 먹여 신뢰도를 높이세요. 길들이기 방식에 관한 자료가 일치하지 않아 게임 내 상호작용 확인이 필요합니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "바다거북", "보우스프릿 곶", "Loggerhead Sea Turtle"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-olive-ridley-sea-turtle-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "바다거북 탈것",
      name: "올리브각시바다거북", description: "드랑가르섬 근처 대열수공에서 발견되는 바다거북입니다.",
      acquisition: { location: "드랑가르섬 인근 대열수공", mission: "DLC · 해양 생물 길들이기", guide: "대열수공 주변 해저를 살펴보세요. 자료에 따라 황금 사과 또는 붉은 해초를 먹이는 방법이 안내되지만, 길들이기 조건은 추가 확인이 필요합니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "바다거북", "대열수공", "Olive Ridley Sea Turtle"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hydrothermal-turtle-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "바다거북 탈것",
      name: "열수거북", description: "드랑가르섬 인근 대열수공에 서식하는 특수 바다거북입니다.",
      acquisition: { location: "드랑가르섬 인근 대열수공", mission: "DLC · 해양 생물 길들이기", guide: "대열수공 주변의 열수거북을 찾아보세요. 황금 사과 또는 붉은 해초를 먹이는 방법이 소개되어 있으나, 수중 탈것 가이드에는 길들이기 해제가 미확정으로 표시되어 있습니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "바다거북", "대열수공", "Hydrothermal Turtle"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-eagle-ray-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "가오리 탈것",
      name: "독수리가오리", description: "대산호초에서 길들일 수 있으며 충격파 능력을 가진 수중 탈것입니다.",
      acquisition: { location: "남해 대산호초", mission: "DLC · 해양 생물 길들이기", guide: "독수리가오리를 포스 팜으로 잠시 기절시키고 올라타세요. 황금 산호, 새우 또는 물고기 살점을 먹여 신뢰도를 100까지 올리면 특수 탈것으로 등록됩니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "대산호초", "충격파", "Eagle Ray"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-spotted-seal-mount", gameId: "crimson-desert", categoryId: "crimson-aquatic-mounts", subcategory: "물개 탈것",
      name: "점박이물범", description: "일리야섬 해안에서 만날 수 있는 보물 탐지형 수중 탈것입니다.",
      acquisition: { location: "일리야섬 남서쪽 해안 바위", mission: "DLC · 해양 생물 길들이기 · 패치 2.04.08 이후", guide: "물범을 물속으로 유도한 뒤 올라타고, 탑승 상태에서 생선 살점을 먹여 신뢰도를 100까지 올리세요. 이후 특수 탈것으로 등록할 수 있으며 수중 탐지 능력도 사용할 수 있습니다." },
      keywords: ["Charting the Unknown", "해양 탈것", "일리야섬", "수중 탐지", "패치 2.04.08", "Spotted Seal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pororin-petal-deer-saddle", gameId: "crimson-desert", categoryId: "crimson-mount-gear", subcategory: "전설 말 안장",
      name: "포로린 꽃잎 사슴 안장", description: "백설 사슴 전용 장비입니다. 탈것 체력 600, 공격력 23, 방어력 120을 제공합니다.",
      acquisition: { location: "강철산맥 남쪽 바다의 작은 섬 앞 해저 동굴", mission: "DLC · 자유 탐험", guide: "강철산맥 지도 N 남쪽의 작은 섬에서 약 500m 떨어진 남해로 이동해 92m 깊이까지 잠수하세요. 희미한 푸른빛이 나는 작은 동굴로 들어가 안쪽 수면 위의 공간에서 상자를 여세요." },
      keywords: ["Charting the Unknown", "탈것 장비", "백설 사슴", "남해", "수중 동굴", "Pororin Petal Deer Saddle"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beldrak-warthog-armor", gameId: "crimson-desert", categoryId: "crimson-mount-gear", subcategory: "전설 멧돼지 갑옷",
      name: "벨드락 멧돼지 갑옷", description: "바위엄니 멧돼지 전용 장비입니다. 탈것 체력 600, 공격력 23, 방어력 120을 제공합니다.",
      acquisition: { location: "남해 벨크로스 해초 숲 남동쪽 난파선", mission: "DLC · 자유 탐험", guide: "벨크로스 해초 숲 표식의 남동쪽 바다에서 작은 섬들을 기준으로 약 410m 이동해 잠수하세요. 약 162m 깊이, 난파선 잔해 사이의 상자를 찾으세요. 돌고래의 반향 탐지 능력이 도움이 됩니다." },
      keywords: ["Charting the Unknown", "탈것 장비", "바위엄니 멧돼지", "난파선", "벨크로스 해초 숲", "Beldrak Warthog Armor"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ibex-shadowleaf-armor", gameId: "crimson-desert", categoryId: "crimson-mount-gear", subcategory: "전설 산양 갑옷",
      name: "아이벡스 섀도리프 갑옷", description: "빙설의 가장자리 알파인 아이벡스 전용 장비입니다. 탈것 체력 600, 공격력 23, 방어력 120을 제공합니다.",
      acquisition: { location: "라자누이섬 서쪽 해저 유적", mission: "DLC · 자유 탐험", guide: "남해 남동쪽 라자누이섬 서쪽 해안에서 약 500m 바깥으로 나가 164m 깊이까지 잠수하세요. 고대 수중 유적 내부로 들어가 천장 틈을 통해 다음 방으로 이동한 뒤, 반짝이는 광석 왼쪽 상자를 여세요." },
      keywords: ["Charting the Unknown", "탈것 장비", "빙설의 가장자리 알파인 아이벡스", "라자누이섬", "수중 유적", "Ibex Shadowleaf Armor"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-brynndor-wolf-armor", gameId: "crimson-desert", categoryId: "crimson-mount-gear", subcategory: "전설 늑대 갑옷",
      name: "브린도르 늑대 갑옷", description: "실버 팽 전용 늑대 갑옷입니다. 탈것 체력 600, 공격력 23, 방어력 120을 제공합니다.",
      acquisition: { location: "일리야섬 폭포 뒤 동굴", mission: "DLC · 자유 탐험", guide: "일리야섬의 폭포로 이동해 찌르기 공격으로 물줄기를 통과하세요. 비밀 동굴 안쪽의 보물 상자를 열면 획득합니다." },
      keywords: ["Charting the Unknown", "탈것 장비", "실버 팽", "일리야섬", "폭포 동굴", "Brynndor Wolf Armor"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bear-dverkhan-armor", gameId: "crimson-desert", categoryId: "crimson-mount-gear", subcategory: "전설 곰 갑옷",
      name: "베어 드베르칸 갑옷", description: "흰곰 전용 갑옷입니다. 탈것 체력 600, 공격력 23, 방어력 120을 제공합니다.",
      acquisition: { location: "사모라섬, 대해구 표식 동쪽 폭포 동굴", mission: "DLC · 자유 탐험", guide: "동해 사모라섬에서 지도상의 대해구 표식 바로 오른쪽을 살펴 폭포를 찾으세요. 폭포 뒤 동굴로 들어가 보물 상자를 여세요." },
      keywords: ["Charting the Unknown", "탈것 장비", "흰곰", "사모라섬", "폭포 동굴", "Bear Dverkhan Armor"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-phantom-ship", gameId: "crimson-desert", categoryId: "crimson-legendary-ships", subcategory: "유령선",
      name: "팬텀 쉽", description: "적을 자동으로 추적하는 탄환을 발사하는 전설 선박입니다.",
      acquisition: { location: "일리야섬 인근 묘지 섬의 매장 보물 상자", mission: "DLC · Charting the Unknown · A Wider World", guide: "하울링 언덕 그레이메인 캠프 확장 후 바다 퀘스트를 진행하세요. 일리야섬 인근 섬에서 두 무덤 옆 땅속 보물 상자를 찾아 도면을 얻고, 소지품에서 도면을 사용한 뒤 항구의 선박 건조를 이용합니다." },
      keywords: ["Charting the Unknown", "전설 선박", "도면", "일리야섬", "유도 탄환", "Phantom Ship"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-assault-ship-east", gameId: "crimson-desert", categoryId: "crimson-legendary-ships", subcategory: "동방의 강습선",
      name: "동방의 강습선", description: "동방 양식의 강습선으로, 네 조각의 신비한 선박 도면을 복원해 건조합니다.",
      acquisition: { location: "침묵의 바다와 대산호초 사이 소용돌이 난파선, 브라브고르크 조선소, 에스트라섬", mission: "DLC · Charting the Unknown · Constructing the Mysterious Ship", guide: "소용돌이 주변 수중 난파선에서 두 조각, 브라브고르크 조선소의 좌초한 배에서 한 조각, 에스트라섬 천막에서 마지막 조각을 찾으세요. 네 조각을 소지품에서 복원한 후 항구에서 건조합니다." },
      keywords: ["Charting the Unknown", "전설 선박", "도면 조각", "침묵의 바다", "대산호초", "에스트라섬", "Assault Ship of the East"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-flagship-east", gameId: "crimson-desert", categoryId: "crimson-legendary-ships", subcategory: "동방의 기함",
      name: "동방의 기함", description: "동방의 전설적인 대형 선박입니다. 두 장의 도면을 모아 건조합니다.",
      acquisition: { location: "델레시아 북쪽 피셔 헤이븐, 타슈칼프 헬마라", mission: "DLC · Charting the Unknown", guide: "피셔 헤이븐과 타슈칼프의 헬마라에서 각각 선박 도면을 찾아 두 장을 모으세요. 도면을 복원해 해금한 뒤 항구에서 선박을 건조합니다." },
      keywords: ["Charting the Unknown", "전설 선박", "도면", "피셔 헤이븐", "헬마라", "동방", "Flagship of the East"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-drunken-catfish-ship", gameId: "crimson-desert", categoryId: "crimson-legendary-ships", subcategory: "해적선",
      name: "드렁큰 캣피시", description: "사모라섬 앞바다를 항해하는 해적선의 도면으로 건조하는 전설 선박입니다.",
      acquisition: { location: "사모라섬 앞바다", mission: "DLC · Charting the Unknown · 해적선 격파", guide: "사모라섬 주변에서 해적선 드렁큰 캣피시를 찾아 아군 선박으로 격침하면 도면을 획득할 수 있습니다. 보상 획득 조건이 가이드마다 달라, 배에 직접 승선해 격파하는 방법을 우선 확인하세요." },
      keywords: ["Charting the Unknown", "전설 선박", "도면", "사모라섬", "해적선", "Drunken Catfish"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ship-teleport-device", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선박 이동 장치",
      name: "선박 순간이동 장치", description: "바다에 있는 내 선박으로 순간이동할 수 있게 해주는 선박 장비입니다.",
      acquisition: { location: "아우로누이섬 서쪽 동굴의 잊힌 보물 지도와 매장 상자", mission: "DLC · Charting the Unknown · A Wider World", guide: "아우로누이섬 퀘스트 경로의 동굴에서 잊힌 보물 지도를 얻고, 표시된 곳을 삽으로 파 상자를 여세요. 도면을 사용한 뒤 그레이메인 캠프 작업대의 선박 장비 항목에서 빛나는 광석 15개, 아주라이트 5개, 철광석 10개로 제작해 선박 관리자에게 설치합니다." },
      keywords: ["Charting the Unknown", "선박 장비", "도면", "아우로누이섬", "순간이동", "Ship Teleportation Device"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-admirals-bow-cannon", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선수포",
      name: "제독의 선수포", description: "폭발성 화약탄을 발사하는 선박용 고급 선수포입니다.",
      acquisition: { location: "델레시아 남쪽 바다의 침몰 유적, 무너진 구조물 아래 상자", mission: "DLC · Charting the Unknown · 자유 탐험", guide: "델레시아 남쪽 바다의 침몰 유적으로 잠수해 무너진 구조물 아래 숨겨진 상자에서 도면을 얻으세요. 작업대에서 열수 광물 5개, 고급 목재 50개, 철광석 35개, 화약 20개로 제작한 뒤 일반 선박에 장착합니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선수포", "도면", "침몰 유적", "델레시아", "Admiral's Bow Cannon"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-steam-clockwork-stern", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선미 장치",
      name: "증기·시계태엽 선미 장치", description: "증기와 태엽 동력으로 선박을 밀어주는 추진 장치입니다.",
      acquisition: { location: "일리야섬 서쪽 약 400m, 잊힌 해양 유적의 수중 보물 상자", mission: "DLC · Charting the Unknown · 잊힌 해양 유적 탐험", guide: "일리야섬 서쪽 바다의 잊힌 해양 유적으로 잠수하세요. 포탑 경비를 피해 유적 안으로 들어가 천장 구멍 위쪽 방의 상자를 열면 증기·시계태엽 선미 및 선수상 도면을 함께 얻습니다. 작업대에서 중형은 자연 진주 1개, 용연향 2개, 어비스 셀 3개, 열수 광물 5개, 무결한 목재 65개로 제작하고, 대형은 자연 진주 1개, 용연향 3개, 어비스 셀 5개, 열수 광물 6개, 무결한 목재 105개를 사용합니다. 중형·대형 선박에 장착할 수 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선미 장치", "도면", "잊힌 해양 유적", "추진", "Steam and Clockwork Stern"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-steam-clockwork-figurehead", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선수상",
      name: "증기·시계태엽 선수상", description: "정교한 기계 장치로 만든 선박 선수 장식으로, 배의 체력을 크게 높여줍니다.",
      acquisition: { location: "일리야섬 서쪽 약 400m, 잊힌 해양 유적의 수중 보물 상자", mission: "DLC · Charting the Unknown · 잊힌 해양 유적 탐험", guide: "일리야섬 서쪽 바다의 잊힌 해양 유적으로 잠수하세요. 포탑 경비를 피해 유적 안으로 들어가 천장 구멍 위쪽 방의 상자를 열면 증기·시계태엽 선수상 및 선미 도면을 함께 얻습니다. 작업대에서 중형은 자연 진주 1개, 금빛 산호 3개, 바다부채 산호 4개, 무결한 목재 125개로 제작하고, 대형은 금빛 산호 4개, 바다부채 산호 5개, 무결한 목재 150개를 사용합니다. 중형·대형 선박에 장착할 수 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선수상", "도면", "잊힌 해양 유적", "Steam and Clockwork Figurehead"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-chain-breaking-wolf-figurehead", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선수상",
      name: "사슬 끊는 늑대 선수상", description: "평화를 지킨 수호자를 기리는 늑대 형상의 선수상으로, 선박 체력을 크게 높여줍니다.",
      acquisition: { location: "사모라섬 남쪽 폭포 뒤 동굴의 보물 상자", mission: "DLC · Charting the Unknown · 자유 탐험", guide: "사모라섬 남쪽의 작은 물길 끝에서 폭포를 찾아 찌르기 공격으로 통과한 뒤 동굴 안 보물 상자에서 도면을 얻으세요. 도면을 읽고 작업대에서 제작합니다. 중형은 자연 진주 1개, 금빛 산호 3개, 망간 12개, 무결한 목재 125개가 필요하며, 대형은 자연 진주 1개, 금빛 산호 4개, 망간 15개, 무결한 목재 150개가 필요합니다. 선수상은 중형·대형 선박용이 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선수상", "도면", "사모라섬", "폭포 동굴", "Chain-Breaking Wolf Figurehead"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-skyborne-beast-figurehead", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선수상",
      name: "하늘을 나는 야수 선수상", description: "날개 달린 야수 형상의 대형 선박 전용 선수상입니다.",
      acquisition: { location: "델레시아 남쪽, 대산호초 인근 잊힌 해양 유적", mission: "DLC · Charting the Unknown · 수중 탐험", guide: "델레시아 남쪽 바다에서 대산호초 인근 잊힌 해양 유적을 찾아 잠수하고, 내부 보물 상자에서 도면을 얻으세요. 같은 상자에서 하늘을 나는 야수 선미 장치 도면도 발견됩니다. 작업대에서 제작한 뒤 대형 선박에 장착합니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선수상", "대형 선박", "도면", "잊힌 해양 유적", "Skyborne Beast Figurehead"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-skyborne-beast-stern", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선미 장치",
      name: "하늘을 나는 야수 선미 장치", description: "돌진 능력을 해금하는 대형 선박 전용 선미 장치입니다.",
      acquisition: { location: "델레시아 남쪽, 대산호초 인근 잊힌 해양 유적", mission: "DLC · Charting the Unknown · 수중 탐험", guide: "델레시아 남쪽 바다의 잊힌 해양 유적에 잠수해 보물 상자를 열면 도면을 얻습니다. 하늘을 나는 야수 선수상 도면도 함께 들어 있습니다. 작업대에서 제작하며, 대형 선박이나 팬텀 쉽에 장착할 수 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선미 장치", "대형 선박", "돌진", "도면", "Skyborne Beast Stern"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-long-horned-fish-stern", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선미 장치",
      name: "긴뿔물고기 선미 장치", description: "잔잔한 바다에서 노를 저어 역풍을 거슬러 이동하고 낚시 속도를 높이는 선미 장치입니다.",
      acquisition: { location: "델레시아 항구의 라피", mission: "DLC · 선박 장비 교환", guide: "델레시아 항구 인근의 라피에게 신뢰도를 100까지 올린 뒤 유물 50개로 도면을 교환하세요. 큰 선박용 선미 장치는 작업대에서 제작합니다. 강한 바람을 뚫는 장치가 아니라 잔잔한 바다에서 역풍 이동을 돕습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선미 장치", "유물 교환", "라피", "낚시", "Long-Horned Fish Stern"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-naval-officers-armor", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "가죽 갑옷",
      name: "해군 장교 갑옷", description: "화살을 소모하지 않을 확률이 붙은 해군 장교의 가죽 갑옷입니다.",
      acquisition: { location: "버걸섬 슬픔의 동굴", mission: "DLC · 버려진 섬의 수호자 · 바다의 복수령", guide: "A Wider World와 Mistbound Sea 퀘스트를 진행해 슬픔의 동굴을 여세요. 동굴 안에서 유령 장교 로한 쿠퍼를 쓰러뜨리면 갑옷을 획득합니다. 동굴 조우가 열리지 않으면 사티로스섬 해방과 북쪽 섬의 레기스 처치 임무도 확인하세요." },
      keywords: ["Charting the Unknown", "해군 장교 세트", "버걸섬", "슬픔의 동굴", "로한 쿠퍼", "화살 절약", "Naval Officer's Armor"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-abyss-unfurled-feathers", gameId: "crimson-desert", categoryId: "crimson-abyss-gear", subcategory: "활 장착 기어",
      name: "펼쳐진 깃털", description: "활을 충전해 쏠 때 적을 추적하는 깃털 투사체 세 발을 추가하는 어비스 기어입니다.",
      acquisition: { location: "사티로스섬 북쪽 섬의 얕은 물가", mission: "DLC · 버려진 섬의 포식자", guide: "사티로스섬 북쪽 섬의 어비스 넥서스를 활성화한 뒤 얕은 물가에서 섬 수호자 레기스를 찾아 처치하세요. 임무 보상으로 획득합니다." },
      keywords: ["Charting the Unknown", "어비스 기어", "활", "추적 투사체", "레기스", "버려진 섬의 포식자", "Unfurled Feathers"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-abyss-mirage-cascade", gameId: "crimson-desert", categoryId: "crimson-abyss-gear", subcategory: "갑옷 장착 기어",
      name: "신기루 폭포", description: "찌르기 공격 후 충전 공격을 이어 적을 연속 타격하는 어비스 기어입니다.",
      acquisition: { location: "버걸섬 슬픔의 동굴", mission: "DLC · 버려진 섬의 수호자 · 바다의 복수령", guide: "슬픔의 동굴에서 유령 장교 로한 쿠퍼를 쓰러뜨리세요. 해군 장교 갑옷과 함께 보상으로 획득합니다." },
      keywords: ["Charting the Unknown", "어비스 기어", "찌르기", "충전 공격", "버걸섬", "로한 쿠퍼", "Mirage Cascade"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-dragon-head-prow-cannon", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선수포",
      name: "용머리 선수포", description: "용의 머리를 본뜬 동방의 강습선 전용 선수포입니다.",
      acquisition: { location: "파일룬 반슈타인 호수 바닥의 상자", mission: "DLC · Charting the Unknown · 자유 탐험", guide: "파일룬의 반슈타인 호수로 잠수해 호수 바닥의 상자에서 도면을 얻으세요. 작업대에서 자연 진주 1개, 바다부채 산호 5개, 무결한 목재 65개, 철광석 65개, 화약 50개로 제작합니다. 동방의 강습선에만 장착할 수 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선수포", "파일룬", "반슈타인 호수", "동방의 강습선", "Dragon Head Prow Cannon"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bluewake-sail", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "돛",
      name: "블루웨이크 돛", description: "푸른 파도 무늬를 그린 돛으로 이동 속도와 선박 체력을 높여줍니다.",
      acquisition: { location: "대산호초 최심부, 빛나는 광석 동굴의 보물 상자", mission: "DLC · Charting the Unknown · 심해 탐험", guide: "대산호초 가장 깊은 바다, 약 300m 아래의 거대한 버섯 모양 식물 밑에서 동굴 입구를 찾으세요. 빛나는 광석이 있는 동굴 안 상자에서 도면을 얻습니다. 동방의 강습선과 동방의 기함에 장착할 수 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "돛", "대산호초", "심해", "동방의 강습선", "동방의 기함", "Bluewake Sail"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-long-horned-fish-figurehead", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선수상",
      name: "긴뿔물고기 선수상", description: "배 앞을 밝히는 조명이 달린 긴뿔물고기 모양 선수상입니다.",
      acquisition: { location: "델레시아 항구 인근 유물 교환상 라피", mission: "DLC · 선박 장비 교환", guide: "라피와 신뢰도 100을 달성한 뒤 고대 유물 50개로 도면을 교환하세요. 도면을 읽으면 중형·대형 긴뿔물고기 선수상 제작법을 익히며, 작업대에서 재료를 모아 제작할 수 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선수상", "유물 교환", "라피", "조명", "Long-Horned Fish Figurehead"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sea-kings-naval-cannon", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "측면포",
      name: "해왕의 함포", description: "응축된 광선을 발사하는 선박용 측면포입니다.",
      acquisition: { location: "사모라섬 동쪽 작은 호수 근처 난파선 안의 보물 상자", mission: "DLC · Charting the Unknown · 자유 탐험", guide: "사모라섬 동쪽의 작은 호수 주변을 살펴 난파선을 찾고, 선체 내부의 보물 상자에서 도면을 획득하세요. 작업대에서 망간 8개, 바다부채 산호 3개, 고급 목재 45개, 철광석 50개, 화약 15개로 제작합니다. 동방의 강습선과 동방의 기함에는 장착할 수 없습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "측면포", "도면", "사모라섬", "난파선", "레이저", "Sea King's Naval Cannon"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-turtle-head-prow-cannon", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "선수포",
      name: "거북머리 선수포", description: "동방의 강습선 앞부분에 장착하는 거북머리 모양 대포입니다.",
      acquisition: { location: "동방의 강습선 도면 복원으로 제작법 해금", mission: "DLC · Charting the Unknown · 동방의 강습선 건조", guide: "동방의 강습선 신비한 도면 조각 네 장을 모아 소지품에서 복원한 뒤 완성 도면을 읽으세요. 선수포 제작법이 해금됩니다. 목공 작업대에서 자연 진주 1개, 바다부채 산호 3개, 무결한 목재 50개, 철광석 50개, 화약 30개로 제작합니다." },
      keywords: ["Charting the Unknown", "선박 장비", "선수포", "동방의 강습선", "신비한 도면", "거북선", "Turtle Head Prow Cannon"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-four-taegeuk-sail", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "돛",
      name: "사괘 돛", description: "네 가지 색의 태극 문양을 수놓은 동방 선박용 돛입니다.",
      acquisition: { location: "대해의 보물 상자 · 정확한 섬 위치는 공개 자료에서 확인되지 않음", mission: "DLC · Charting the Unknown · 자유 탐험", guide: "대해 보물 상자에서 도면을 찾아 읽으세요. 확인 가능한 데이터에는 보물 상자 표식만 기록되어 있고 섬 이름은 나오지 않습니다. 목공 작업대에서 자연 진주 1개, 바다부채 산호 8개, 공작석 10개, 무결한 목재 120개, 천 조각 200개로 제작합니다. 동방의 강습선과 동방의 기함에 장착할 수 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "돛", "도면", "동방의 강습선", "동방의 기함", "Four Taegeuk Sail"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-giant-golden-compass-sail", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "거대 돛",
      name: "거대 황금 나침반 돛", description: "남색과 흰색 천에 금빛 덩굴과 나침반 문양을 장식한 거대 선박용 돛입니다.",
      acquisition: { location: "오큘라섬 내륙 호수 폭포 뒤 동굴의 보물 상자", mission: "DLC · Charting the Unknown · 드렁큰 캣피시 건조 준비", guide: "오큘라섬 내륙 호수의 폭포 앞에서 찌르기 공격으로 폭포를 통과해 동굴 안쪽 보물 상자에서 도면을 얻으세요. 도면을 읽으면 제작법이 해금됩니다. 목공 작업대에서 자연 진주 1개, 빛나는 광석 30개, 거대 열수 도롱뇽 가죽 6개, 무결한 목재 200개, 양털 90개로 제작합니다. 드렁큰 캣피시에만 장착할 수 있습니다." },
      keywords: ["Charting the Unknown", "선박 장비", "거대 돛", "드렁큰 캣피시", "오큘라섬", "폭포 동굴", "Giant Golden Compass Sail"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-large-red-checkered-sail", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "대형 돛",
      name: "대형 붉은 체크무늬 돛", description: "붉은색과 흰색 천을 바둑판처럼 이어 만든 대형 선박용 돛입니다.",
      acquisition: { location: "사모라섬 중앙 호수 가장자리 폭포 뒤 동굴의 보물 상자", mission: "DLC · Charting the Unknown · 자유 탐험", guide: "동해 대해구 인근 사모라섬 중앙 호수의 낮은 가장자리에서 돌무더기를 찾아 폭포 뒤로 찌르기 공격을 하세요. 숨은 동굴 끝의 상자에서 붉은 체크무늬 돛 도면을 획득합니다. 목공 작업대에서 자연 진주 1개, 공작석 30개, 망간 7개, 무결한 목재 100개, 양털 30개로 대형 돛을 제작할 수 있습니다. 대형 선박과 팬텀 쉽에 장착됩니다." },
      keywords: ["Charting the Unknown", "선박 장비", "대형 돛", "사모라섬", "폭포 동굴", "팬텀 쉽", "Large Red Checkered Sail"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-large-delesyian-sail", gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory: "대형 돛",
      name: "대형 델레시아 돛", description: "금색과 초록색 천에 델레시아 문장을 수놓은 대형 선박용 돛입니다.",
      acquisition: { location: "델레시아 항구 선박 장비 상인", mission: "DLC · Charting the Unknown · 대형 선박 장비 구매", guide: "대형 선박을 보유한 뒤 델레시아 항구의 선박 장비 상인에게서 은화 275에 구매할 수 있습니다. 대형 일반 선박이나 팬텀 쉽에 장착합니다. 이동 속도 +2, 선박 체력 100을 제공합니다." },
      keywords: ["Charting the Unknown", "선박 장비", "대형 돛", "델레시아 항구", "선박 장비 상인", "팬텀 쉽", "Large Delesyian Sail"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-enhanced-propulsion-breathing-device", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "수중 탐험 장비",
      name: "강화 추진식 호흡 장치", description: "수중 호흡 시간을 늘리고 날개형 추진기로 수영 속도를 높여주는 탐험 장비입니다. 최대 호흡량을 900 늘려줍니다.",
      acquisition: { location: "남해 수중 피라미드 내부의 도면", mission: "DLC · Charting the Unknown · 남해 수중 탐험", guide: "남해의 수중 피라미드에서 강화 추진식 호흡 장치 도면을 찾아 읽으세요. 목공 작업대에서 기본 추진식 호흡 장치 1개, 빛나는 광석 50개, 공작석 30개, 망간 20개, 열수 광물 10개로 제작합니다. 기본 장치는 델레시아 고고학자 설리번에게서 도면을 고대 유물 30개로 교환해 먼저 제작해야 합니다." },
      keywords: ["Charting the Unknown", "특수 장비", "수중 탐험", "호흡량", "추진", "남해", "수중 피라미드", "Enhanced Propulsion Breathing Device"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-dewhaven-shotgun", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "샷건",
      name: "듀헤이븐 샷건", description: "듀헤이븐 기술자들이 실용성에 중점을 두고 제작한 고급 산탄총입니다. 높은 치명타 확률이 특징입니다.",
      acquisition: { location: "듀헤이븐 영지 러스트필드 고철장, 대포 제작자 포렉스", mission: "자유 탐험 · 업데이트 2.06.00 이후 구매 가능", guide: "듀헤이븐 영지의 러스트필드 고철장으로 가서 대포 제작자 포렉스에게 구매하세요. 업데이트 2.06.00에서 판매가 추가되었습니다." },
      keywords: ["듀헤이븐", "샷건", "산탄총", "치명타", "러스트필드 고철장", "포렉스", "Dewhaven Shotgun"], rarity: "uncommon", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pirate-king-hat", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "모자",
      name: "해적왕 모자", description: "보물 상자가 가까이 있으면 깃털이 빛나는 탐험용 모자입니다.",
      acquisition: { location: "벨루아 남쪽 바다, 해적선 ‘노래하는 메기’", mission: "자유 탐험", guide: "배의 해적과 부선장을 처치한 뒤 아래 갑판 동쪽 끝 방의 보물 상자를 여세요. 모자의 깃털은 주변에 보물 상자가 있을 때 빛납니다." },
      keywords: ["해적왕", "모자", "노래하는 메기", "보물 탐지", "벨루아", "Pirate King Hat"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-leviakan-scale", gameId: "crimson-desert", categoryId: "crimson-upgrade-materials", subcategory: "무기 강화 재료",
      name: "레비아칸의 비늘", description: "고대 생명체 레비아칸에게서 얻는 희귀 재료입니다. 루멘 검의 최종 강화에 사용됩니다.",
      acquisition: { location: "베르겔섬", mission: "DLC · Charting the Unknown · 고대의 재앙", guide: "레비아칸을 처치한 뒤 베르겔섬으로 가세요. 섬 남쪽의 남쪽을 향한 돌기둥 밑에서 비늘을 줍습니다. 패치 2.05.00 이후에는 기존 처치 보상을 받지 못한 경우에도 이 위치에서 획득할 수 있습니다." },
      keywords: ["레비아칸", "비늘", "강화 재료", "루멘 검", "베르겔섬", "Charting the Unknown", "Leviakan's Scale"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-skyway-rocket-pack", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "배낭",
      name: "스카이웨이 로켓 팩", description: "쇼라스톤 기술로 추진력을 강화한 웅카 전용 로켓 팩입니다.",
      acquisition: { location: "쇼라스톤 연구소", mission: "DLC · 결의의 단련 — 흔들리는 손, 강철의 의지", guide: "웅카로 ‘결의의 단련’ 퀘스트라인을 진행하세요. ‘흔들리는 손, 강철의 의지’를 완료하면 보상으로 받습니다." },
      keywords: ["웅카", "로켓 팩", "배낭", "쇼라스톤", "결의의 단련", "Skyway Rocket Pack"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-storms-echo", gameId: "crimson-desert", categoryId: "crimson-abyss-gear", subcategory: "어비스 기어",
      name: "폭풍의 메아리", description: "장비에 장착하면 꿰뚫는 돌풍을 불러 적을 날려 보내는 어비스 기어입니다.",
      acquisition: { location: "파이룬", mission: "DLC · 결의의 단련 — 뒤틀린 운명", guide: "웅카의 ‘결의의 단련’ 퀘스트라인에서 ‘뒤틀린 운명’을 완료하면 보상으로 획득합니다." },
      keywords: ["어비스 기어", "돌풍", "넉백", "웅카", "결의의 단련", "Storm's Echo"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-expert-cook-kitchen-knife", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "조리 도구",
      name: "전문 요리사의 주방 칼", description: "전투에도 사용할 수 있는 요리용 단검입니다.",
      acquisition: { location: "듀헤이븐 벌목 캠프 식당", mission: "DLC · 시설 운영 보상", guide: "듀헤이븐 벌목 캠프 식당을 임대해 인기도 3레벨을 달성하면 보상으로 획득합니다. 업데이트 2.06.00부터 보상으로 얻은 조리 도구를 다음 단계로 강화할 수 있습니다." },
      keywords: ["전문 요리사", "주방 칼", "단검", "시설 운영", "식당", "Expert Cook's Kitchen Knife"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-expert-cook-frying-pan", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "조리 도구",
      name: "전문 요리사의 프라이팬", description: "요리 효과를 높여주는 전투용 프라이팬입니다.",
      acquisition: { location: "골든 갤럽 경마장 식당", mission: "DLC · 시설 운영 보상", guide: "골든 갤럽 경마장 식당을 임대해 인기도 3레벨을 달성하면 보상으로 획득합니다. 업데이트 2.06.00부터 보상으로 얻은 조리 도구를 다음 단계로 강화할 수 있습니다." },
      keywords: ["전문 요리사", "프라이팬", "둔기", "요리 효과", "시설 운영", "Expert Cook's Frying Pan"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-expert-cook-frying-pan-lid", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "조리 도구 방패",
      name: "전문 요리사의 프라이팬 뚜껑", description: "요리 효과를 높여주는 방패 겸 조리 도구입니다.",
      acquisition: { location: "타슈칼프 식당", mission: "DLC · 시설 운영 보상", guide: "타슈칼프 식당을 임대해 인기도 3레벨을 달성하면 보상으로 획득합니다. 업데이트 2.06.00부터 보상으로 얻은 조리 도구를 다음 단계로 강화할 수 있습니다." },
      keywords: ["전문 요리사", "프라이팬 뚜껑", "방패", "요리 효과", "시설 운영", "Expert Cook's Frying Pan Lid"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-expert-cook-jar-lid", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "조리 도구 방패",
      name: "전문 요리사의 단지 뚜껑", description: "요리 효과를 높여주는 방패 겸 조리 도구입니다.",
      acquisition: { location: "파이룬 식당", mission: "DLC · 시설 운영 보상", guide: "파이룬 식당을 임대해 인기도 3레벨을 달성하면 보상으로 획득합니다. 업데이트 2.06.00부터 보상으로 얻은 조리 도구를 다음 단계로 강화할 수 있습니다." },
      keywords: ["전문 요리사", "단지 뚜껑", "방패", "요리 효과", "시설 운영", "Expert Cook's Jar Lid"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-expert-cook-ladle", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "조리 도구",
      name: "전문 요리사의 국자", description: "요리 효과를 높여주는 전투용 국자입니다.",
      acquisition: { location: "팅커턴 식당", mission: "DLC · 시설 운영 보상", guide: "팅커턴 식당을 임대해 인기도 3레벨을 달성하면 보상으로 획득합니다. 업데이트 2.06.00부터 보상으로 얻은 조리 도구를 다음 단계로 강화할 수 있습니다." },
      keywords: ["전문 요리사", "국자", "둔기", "요리 효과", "시설 운영", "Expert Cook's Ladle"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-olvalds-logging-axe", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "벌목 도구",
      name: "올발드의 벌목 도끼", description: "벌목 품질이 향상되어 더 많고 좋은 목재를 얻을 수 있는 강화 도구입니다.",
      acquisition: { location: "베이겐 제재소", mission: "DLC · 시설 운영 보상", guide: "베이겐 제재소를 임대해 인기도 3레벨을 달성하면 획득합니다. 롱브랜치 은신처에서 설계도를 찾는 방법도 있습니다." },
      keywords: ["올발드", "벌목 도끼", "강화 도구", "목재", "시설 운영", "Olvald's Logging Axe"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demenissian-chainsaw", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "벌목 도구",
      name: "데메니시안 전기톱", description: "벌목 효율을 높여 더 많고 좋은 목재를 얻을 수 있는 강화 도구입니다.",
      acquisition: { location: "엘모어 영지 제재소", mission: "DLC · 시설 운영 보상", guide: "엘모어 영지 제재소를 임대해 인기도 3레벨을 달성하면 획득합니다. 전기 관련 연구를 마친 뒤 무기고 파견 임무에서도 얻을 수 있습니다." },
      keywords: ["데메니시안", "전기톱", "강화 도구", "목재", "시설 운영", "Demenissian Chainsaw"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bernors-pickaxe", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "채광 도구",
      name: "베르노르의 곡괭이", description: "일반 곡괭이보다 광석과 광물을 더 많이 얻을 수 있는 강화 도구입니다.",
      acquisition: { location: "웰 오브 앵귀시 대장간", mission: "DLC · 시설 운영 보상", guide: "웰 오브 앵귀시 대장간을 임대해 인기도 3레벨을 달성하면 획득합니다. 타슈칼프 포트 마누브 광물 상점에서 설계도를 구매할 수도 있습니다." },
      keywords: ["베르노르", "곡괭이", "강화 도구", "광석", "시설 운영", "Bernor's Pickaxe"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-miners-lantern-hat", gameId: "crimson-desert", categoryId: "crimson-armor", subcategory: "투구",
      name: "광부의 랜턴 모자", description: "주변의 광석을 찾는 데 도움을 주는 랜턴이 달린 투구입니다.",
      acquisition: { location: "칼파데 농장 대장간", mission: "가문 의뢰 · 가족 문제", guide: "헤르난드 남부 채석장을 되찾은 뒤 칼파데 농장 대장간을 임대해 인기도 3레벨을 달성하면 획득합니다. 펠릭스 백작의 ‘가족 문제’ 의뢰 보상으로도 얻을 수 있습니다." },
      keywords: ["광부", "랜턴 모자", "투구", "광석 탐지", "시설 운영", "Miner's Lantern Hat"], rarity: "epic", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-woodworking-artisans-seal", gameId: "crimson-desert", categoryId: "crimson-upgrade-materials", subcategory: "생활 제작 강화 재료",
      name: "목공 장인의 인장", description: "사용하면 작업대 제작에 필요한 재료가 영구적으로 5% 감소합니다.",
      acquisition: { location: "5개 제재소", mission: "DLC · 시설 운영 보상", guide: "임대한 제재소 중 한 곳의 인기도를 5레벨까지 올리면 획득합니다. 팀버햄·칼파데·베이겐·엘모어 영지·히든 그로브 목장 제재소에서 각각 받을 수 있습니다." },
      keywords: ["목공", "장인의 인장", "작업대", "제작 재료 감소", "시설 운영", "Woodworking Artisan's Seal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-golden-scissors-medal", gameId: "crimson-desert", categoryId: "crimson-upgrade-materials", subcategory: "생활 제작 강화 재료",
      name: "황금 가위 메달", description: "사용하면 베틀 제작에 필요한 재료가 영구적으로 5% 감소합니다.",
      acquisition: { location: "3개 재봉점", mission: "DLC · 시설 운영 보상", guide: "임대한 재봉점 중 한 곳의 인기도를 5레벨까지 올리면 획득합니다. 칼레도라·델레시아 염색공방·마셜 재봉점에서 각각 받을 수 있습니다." },
      keywords: ["황금 가위", "메달", "베틀", "제작 재료 감소", "시설 운영", "Golden Scissors Medal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-precision-forging-handbook", gameId: "crimson-desert", categoryId: "crimson-upgrade-materials", subcategory: "생활 제작 강화 재료",
      name: "정밀 단조 안내서", description: "사용하면 대장간 제작에 필요한 재료가 영구적으로 5% 감소합니다.",
      acquisition: { location: "3개 대장간", mission: "DLC · 시설 운영 보상", guide: "임대한 대장간 중 한 곳의 인기도를 5레벨까지 올리면 획득합니다. 부르훔·칼파데 농장·자르간 탱크웍스 대장간에서 각각 받을 수 있습니다." },
      keywords: ["정밀 단조", "안내서", "대장간", "제작 재료 감소", "시설 운영", "Precision Forging Handbook"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mining-knuckledrill", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "채광 도구",
      name: "채광 너클드릴", description: "암석을 빠르게 뚫고 채광한 광석을 자동으로 수집하는 강화 도구입니다.",
      acquisition: { location: "자르간 탱크웍스 대장간 또는 카린 채석장", mission: "DLC · 시설 보상 / 도난당한 채석장", guide: "자르간 탱크웍스 대장간 인기도 3레벨 보상으로 받거나 카린 채석장의 발굴기 엑스카베이트론을 처치해 획득할 수 있습니다. 전기 도구 설계 연구 후 임무 파견으로 제작하는 방법도 있습니다." },
      keywords: ["채광", "너클드릴", "곡괭이", "광석 자동 수집", "엑스카베이트론", "Mining Knuckledrill"], rarity: "uncommon", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tricolor-fabric-book", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "삼색 천", description: "빨강·노랑·파랑 염료통 제작법을 알려주는 재봉점 보상 책입니다.",
      acquisition: { location: "3개 재봉점", mission: "DLC · 시설 운영 보상", guide: "칼레도라·델레시아 염색공방·마셜 재봉점 중 한 곳의 인기도를 2레벨까지 올리면 획득합니다. 책을 읽으면 염료통 설계가 해금됩니다." },
      keywords: ["삼색 천", "염료통", "설계 도서", "재봉점", "시설 운영", "Tricolor Fabric"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tireless-forge-secret", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "끊임없는 대장간의 비밀", description: "개량형 제련로 설계를 해금하는 대장간 보상 책입니다.",
      acquisition: { location: "3개 대장간", mission: "DLC · 시설 운영 보상", guide: "부르훔·칼파데 농장·자르간 탱크웍스 대장간 중 한 곳의 인기도를 4레벨까지 올리면 획득합니다. 책을 읽으면 개량형 제련로를 제작할 수 있습니다." },
      keywords: ["대장간", "제련로", "설계 도서", "시설 운영", "인기도 4레벨", "The Tireless Forge's Secret"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-for-chef-by-fire", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "불가 옆 요리사를 위한 책", description: "어두운 목재 조리대를 만드는 법을 해금하는 요리사 책입니다.",
      acquisition: { location: "7개 레스토랑", mission: "DLC · 시설 운영 보상", guide: "임대한 레스토랑 중 한 곳의 인기도를 2레벨까지 올리면 획득합니다. 책을 읽으면 어두운 목재 조리대 설계가 해금됩니다." },
      keywords: ["요리사", "조리대", "어두운 목재", "설계 도서", "시설 운영", "For the Chef by the Fire"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-popular-restaurants-secret", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "인기 레스토랑의 비밀", description: "밝은 목재 조리대, 천을 씌운 4인용 식탁, 천을 씌운 서빙대를 만드는 법을 해금합니다.",
      acquisition: { location: "7개 레스토랑", mission: "DLC · 시설 운영 보상", guide: "임대한 레스토랑 중 한 곳의 인기도를 4레벨까지 올리면 획득합니다. 책을 읽으면 세 가지 시설 설계가 해금됩니다." },
      keywords: ["레스토랑", "밝은 목재 조리대", "4인용 식탁", "서빙대", "시설 운영", "Popular Restaurants' Secret"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-masters-secret-managing-ingredients", gameId: "crimson-desert", categoryId: "crimson-upgrade-materials", subcategory: "생활 제작 강화 재료",
      name: "재료 관리의 대가 비법", description: "사용하면 요리에 필요한 재료가 영구적으로 5% 감소합니다.",
      acquisition: { location: "7개 레스토랑", mission: "DLC · 시설 운영 보상", guide: "임대한 레스토랑 중 한 곳의 인기도를 5레벨까지 올리면 획득합니다. 7개 레스토랑에서 각각 받을 수 있으며 효과가 중첩됩니다." },
      keywords: ["재료 관리", "요리 재료 감소", "영구 효과", "레스토랑", "시설 운영", "Master's Secret to Managing Ingredients"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-building-with-planks", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "널빤지로 짓기", description: "거친 널빤지 보관함과 널빤지 작업대를 만드는 법을 해금하는 제재소 보상 책입니다.",
      acquisition: { location: "5개 제재소", mission: "DLC · 시설 운영 보상", guide: "임대한 제재소 중 한 곳의 인기도를 2레벨까지 올리면 획득합니다. 팀버햄·칼파데·베이겐·엘모어 영지·히든 그로브 목장 제재소에서 받을 수 있습니다." },
      keywords: ["널빤지", "작업대", "보관함", "설계 도서", "제재소", "Building with Planks"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-carpenters-guide-sawmill-expansion", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "제재소 확장을 위한 목수 안내서", description: "정밀 널빤지 작업대와 튼튼한 상자·작업대·목재 선반 등 설비 5종의 제작법을 해금합니다.",
      acquisition: { location: "5개 제재소", mission: "DLC · 시설 운영 보상", guide: "임대한 제재소 중 한 곳의 인기도를 4레벨까지 올리면 획득합니다. 팀버햄·칼파데·베이겐·엘모어 영지·히든 그로브 목장 제재소에서 받을 수 있습니다." },
      keywords: ["목수", "제재소", "확장", "작업대", "설계 도서", "A Carpenter's Guide to Sawmill Expansion"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beighens-wood-and-walls", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "베이겐의 목재와 벽", description: "붉은 원목 마감재 제작법을 해금하는 건축 도서입니다.",
      acquisition: { location: "베이겐 가구상 에릭", mission: "자유 건축 설계도", guide: "에릭의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 25은화입니다." },
      keywords: ["붉은 원목 마감재", "벽 마감", "가구상", "베이겐", "Beighen's Wood and Walls"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-dizzying-gap-between-planks", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "널빤지 사이의 아찔한 간격", description: "거친 목재 바닥 마감재 제작법을 해금합니다.",
      acquisition: { location: "히든 그로브 목장 가구 제작자 콜린", mission: "자유 건축 설계도", guide: "콜린의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 25은화입니다." },
      keywords: ["거친 목재 바닥", "바닥 마감", "가구 제작자", "히든 그로브 목장", "Dizzying Gap Between the Planks"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-moonlit-silver-blossoms", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "달빛 은빛 꽃", description: "은빛 꽃무늬 벽지를 해금하는 레스토랑 보상 책입니다.",
      acquisition: { location: "파일룬 레스토랑", mission: "DLC · 시설 운영 보상", guide: "파일룬 레스토랑의 인기도를 3레벨까지 올리면 획득합니다." },
      keywords: ["은빛 꽃무늬 벽지", "벽지", "레스토랑", "인기도 3레벨", "Moonlit Silver Blossoms"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-why-craftsmen-seek-timberham", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "장인들이 팀버햄을 찾는 이유", description: "고목 마감재 제작법을 해금하는 목재 설계 도서입니다.",
      acquisition: { location: "팀버햄 제재소 상인", mission: "자유 건축 설계도", guide: "상인의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 20은화입니다. 제재소 임대 중에는 상인이 자리를 비울 수 있습니다." },
      keywords: ["고목 마감재", "목재 마감", "팀버햄", "제재소", "Why Craftsmen Seek Timberham"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hundred-patterns-for-walls", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "벽을 위한 백 가지 무늬", description: "초록 꽃잎 무늬 벽지를 해금합니다.",
      acquisition: { location: "그레이메인 야영지 염색공 올리버", mission: "자유 건축 설계도", guide: "올리버의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 45은화입니다." },
      keywords: ["초록 꽃잎 무늬 벽지", "벽지", "염색공", "그레이메인 야영지", "A Hundred Patterns for Walls"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-child-sleeping-beneath-clouds", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "구름 아래 잠든 아이", description: "노란 구름무늬 벽지를 해금하는 레스토랑 보상 책입니다.",
      acquisition: { location: "듀헤이븐 벌목 캠프 레스토랑", mission: "DLC · 시설 운영 보상", guide: "듀헤이븐 벌목 캠프 레스토랑의 인기도를 3레벨까지 올리면 획득합니다." },
      keywords: ["노란 구름무늬 벽지", "벽지", "레스토랑", "인기도 3레벨", "Child Sleeping Beneath the Clouds"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fifth-furniture-stacking-competition", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "제5회 가구 쌓기 대회", description: "쪽모이 목재 마감재 제작법을 해금합니다.",
      acquisition: { location: "팀버턴 가구상 에드먼", mission: "자유 건축 설계도", guide: "에드먼의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 20은화입니다." },
      keywords: ["쪽모이 목재 마감재", "바닥 마감", "팀버턴", "가구상", "The Fifth Furniture-Stacking Competition"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-building-with-hernand-stones", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "헤르난드 석재로 짓기", description: "마름모 무늬 석재 마감재를 해금하는 건축 도서입니다.",
      acquisition: { location: "남쪽 채석장 장식석 상인 비렐", mission: "자유 건축 설계도", guide: "비렐의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 30은화입니다." },
      keywords: ["마름모 무늬 석재 마감", "석재", "남쪽 채석장", "장식석", "Building with Hernand Stones"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-art-of-plastering", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "미장 기술", description: "거친 석분 회벽 마감재 제작법을 해금합니다.",
      acquisition: { location: "솔트로드 교역소 가구점", mission: "자유 건축 설계도 · 의뢰 조건", guide: "의뢰 '모래 위의 진실'을 완료해 가구 상인을 등장시킨 뒤, 신뢰도를 최대로 올리고 45은화에 책을 구매합니다." },
      keywords: ["거친 석분 회벽", "회벽 마감", "솔트로드 교역소", "모래 위의 진실", "The Art of Plastering"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hundred-year-wall", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "백 년의 벽", description: "돌 정원 울타리 제작법을 해금하는 대장간 보상 책입니다.",
      acquisition: { location: "칼파데 농장 대장간", mission: "DLC · 시설 운영 보상", guide: "칼파데 농장 대장간의 인기도를 3레벨까지 올리면 획득합니다." },
      keywords: ["돌 정원 울타리", "울타리", "대장간", "인기도 3레벨", "The Hundred-Year Wall"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-one-axe-for-fence", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "울타리 하나를 위한 도끼 하나", description: "소박한 목재 울타리 제작법을 해금하는 목공소 보상 책입니다.",
      acquisition: { location: "히든 그로브 목장 목공소", mission: "DLC · 시설 운영 보상", guide: "히든 그로브 목장 목공소의 인기도를 3레벨까지 올리면 획득합니다." },
      keywords: ["소박한 목재 울타리", "울타리", "목공소", "인기도 3레벨", "One Axe for a Fence"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-art-of-curves", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "곡선의 미학", description: "아치형 짙은 목재 창문 제작법을 해금합니다.",
      acquisition: { location: "팀버햄 제재소 상인", mission: "자유 건축 설계도", guide: "상인의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 16은화입니다. 제재소 임대가 끝난 뒤 상인을 찾을 수 있습니다." },
      keywords: ["아치형 창문", "짙은 목재", "팀버햄", "제재소", "The Art of Curves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-good-windows-better-homes", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "좋은 창문, 더 좋은 집", description: "철제 장원 창문 제작법을 해금합니다.",
      acquisition: { location: "팀버햄 제재소 상인", mission: "자유 건축 설계도", guide: "상인의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 24은화입니다. 제재소 임대가 끝난 뒤 상인을 찾을 수 있습니다." },
      keywords: ["철제 장원 창문", "창문", "팀버햄", "제재소", "Good Windows, Better Homes"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-grand-door-grand-house", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "위대한 집에는 위대한 문", description: "대형 궁전 정문 제작법을 해금합니다.",
      acquisition: { location: "팀버턴 가구상 에드먼", mission: "자유 건축 설계도", guide: "에드먼의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 12은화입니다." },
      keywords: ["대형 궁전 정문", "정문", "팀버턴", "가구상", "A Grand Door for a Grand House"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-long-lasting-wooden-doors", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "오래가는 나무문", description: "밝은 통나무 옆문 제작법을 해금하는 책입니다.",
      acquisition: { location: "데멘니스 브룩필드 시장 동쪽 주택 책장", mission: "자유 건축 설계도", guide: "하우스 엘모어 대시장 게시판 동쪽 주택의 책장에서 획득합니다. 별도 신뢰도나 의뢰 조건은 없습니다." },
      keywords: ["밝은 통나무 옆문", "옆문", "브룩필드 시장", "책장", "Long-Lasting Wooden Doors"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-locked-iron-gate", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "잠긴 철문", description: "철제 옆문 제작법을 해금합니다.",
      acquisition: { location: "히든 그로브 목장 바이런 저택 위층 책장", mission: "자유 건축 설계도", guide: "바이런 저택의 파란 벽지 방 위층 책장에서 획득합니다. 별도 신뢰도나 의뢰 조건은 없습니다." },
      keywords: ["철제 옆문", "문", "바이런 저택", "히든 그로브 목장", "The Locked Iron Gate"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-welcoming-front-door", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "환영하는 현관문", description: "교회식 목재 현관문 제작법을 해금합니다.",
      acquisition: { location: "팀버턴 가구상 에드먼", mission: "자유 건축 설계도", guide: "에드먼의 신뢰도를 최대로 올린 뒤 책을 구매해 읽습니다. 가격은 12은화입니다." },
      keywords: ["교회식 목재 현관문", "현관문", "팀버턴", "가구상", "A Welcoming Front Door"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pillars-of-pywel", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "파이웰의 기둥들", description: "조각된 원형 목재 기둥을 포함한 기둥 설계 5종을 해금합니다.",
      acquisition: { location: "아마리스 북쪽 스콜라스톤 연구소 책장", mission: "자유 건축 설계도", guide: "스콜라스톤 연구소 내부 책장에서 획득합니다. 아마리스의 의뢰를 완료할 필요는 없습니다." },
      keywords: ["조각 기둥", "목재 기둥", "건축", "스콜라스톤 연구소", "Pillars of Pywel"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fixing-creaky-stairs", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "시설 설계 도서",
      name: "삐걱대는 계단 고치기", description: "붉은 목재 계단 제작법을 해금합니다.",
      acquisition: { location: "솔트로드 교역소 가구점", mission: "자유 건축 설계도 · 의뢰 조건", guide: "의뢰 '모래 위의 진실'을 완료해 가구 상인을 등장시킨 뒤, 신뢰도를 최대로 올리고 10은화에 책을 구매합니다." },
      keywords: ["붉은 목재 계단", "계단", "솔트로드 교역소", "모래 위의 진실", "Fixing Creaky Stairs"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-wooden-streetlight", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "목재 가로등 설계도", description: "목재 가로등을 작업대에서 제작할 수 있게 해주는 설계도입니다.",
      acquisition: { location: "헤르난드의 알덴 또는 벨루아의 베르토", mission: "야외 장식 제작 도면", guide: "둘 중 한 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["가로등", "조명", "작업대", "신뢰도 100", "Wooden Streetlight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-red-wooden-streetlight", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "붉은 목재 가로등 설계도", description: "붉은 목재 가로등 제작법을 해금합니다.",
      acquisition: { location: "파일룬 시의 로나드", mission: "야외 장식 제작 도면", guide: "로나드의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["가로등", "붉은 목재", "조명", "파일룬", "Red Wooden Streetlight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-bright-wooden-streetlight", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "밝은 목재 가로등 설계도", description: "밝은 목재 가로등 제작법을 해금합니다.",
      acquisition: { location: "데메니스의 키키 또는 바르니아의 하디자", mission: "야외 장식 제작 도면", guide: "둘 중 한 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["가로등", "밝은 목재", "조명", "신뢰도 100", "Bright Wooden Streetlight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-cold-streetlight", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "차가운 빛 가로등 설계도", description: "차가운 빛을 내는 가로등 제작법을 해금합니다.",
      acquisition: { location: "칼파데의 페레그린 또는 팀버턴 식료품 상인", mission: "야외 장식 제작 도면", guide: "둘 중 한 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["가로등", "차가운 빛", "조명", "신뢰도 100", "Cold Streetlight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-warm-streetlight", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "따뜻한 빛 가로등 설계도", description: "따뜻한 빛을 내는 가로등 제작법을 해금합니다.",
      acquisition: { location: "베이겐 식료품 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["가로등", "따뜻한 빛", "조명", "베이겐", "Warm Streetlight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-soft-streetlight", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "은은한 빛 가로등 설계도", description: "은은한 빛을 내는 가로등 제작법을 해금합니다.",
      acquisition: { location: "델레시아 시의 마이돈", mission: "야외 장식 제작 도면", guide: "마이돈의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["가로등", "은은한 빛", "조명", "델레시아", "Soft Streetlight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-tripod-brazier", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "삼각 화로 설계도", description: "삼각 받침 화로를 제작할 수 있게 해주는 설계도입니다.",
      acquisition: { location: "데메니스의 키키 또는 스코그혼 식료품 상인", mission: "야외 장식 제작 도면", guide: "둘 중 한 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["화로", "삼각 받침", "야외 장식", "신뢰도 100", "Tripod Brazier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-tall-quad-base-brazier", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "높은 사각 받침 화로 설계도", description: "높은 사각 받침 화로 제작법을 해금합니다.",
      acquisition: { location: "칼파데의 페레그린", mission: "야외 장식 제작 도면", guide: "페레그린의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["화로", "사각 받침", "조명", "칼파데", "Tall Quad-Base Brazier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-short-quad-base-brazier", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "낮은 사각 받침 화로 설계도", description: "낮은 사각 받침 화로 제작법을 해금합니다.",
      acquisition: { location: "벨루아의 베르토 또는 세니아 식료품 상인", mission: "야외 장식 제작 도면", guide: "둘 중 한 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["화로", "사각 받침", "조명", "신뢰도 100", "Short Quad-Base Brazier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-wind-guarded-brazier", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "바람막이 사각 화로 설계도", description: "바람막이가 달린 사각 받침 화로 제작법을 해금합니다.",
      acquisition: { location: "오덱 식료품 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["화로", "바람막이", "오덱", "조명", "Wind-Guarded Quad-Base Brazier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-hexagonal-brazier", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "육각 화로 설계도", description: "육각형 화로 제작법을 해금합니다.",
      acquisition: { location: "델레시아의 마이돈 또는 파일룬의 르로이", mission: "야외 장식 제작 도면", guide: "둘 중 한 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["육각 화로", "화로", "조명", "신뢰도 100", "Hexagonal Brazier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-crown-of-thorns-brazier", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "가시 왕관 사각 화로 설계도", description: "가시 왕관 장식이 있는 사각 받침 화로 제작법을 해금합니다.",
      acquisition: { location: "헤르난드의 알덴 또는 팀버턴 식료품 상인", mission: "야외 장식 제작 도면", guide: "둘 중 한 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["화로", "가시 왕관", "조명", "신뢰도 100", "Quad-Base Crown of Thorns Brazier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-tripod-guard-torch", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "삼각 경비 횃불 설계도", description: "삼각 받침 경비 횃불 제작법을 해금합니다.",
      acquisition: { location: "카론소 식료품 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["횃불", "삼각 받침", "경비", "카론소", "Tripod Guard Torch"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-tripod-guide-torch", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "삼각 안내 횃불 설계도", description: "삼각 받침 안내 횃불 제작법을 해금합니다.",
      acquisition: { location: "바르니아의 하디자", mission: "야외 장식 제작 도면", guide: "하디자의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["횃불", "삼각 받침", "안내 조명", "바르니아", "Tripod Guide Torch"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-grindstone", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "숫돌 설계도", description: "야외에 설치할 수 있는 숫돌 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지의 윈스턴 또는 헤르난드의 레트", mission: "야외 장식 제작 도면", guide: "둘 중 한 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["숫돌", "야외 시설", "그레이메인 야영지", "신뢰도 100", "Grindstone"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-anvil", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "모루 설계도", description: "야외에 설치할 수 있는 모루 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지의 윈스턴", mission: "야외 장식 제작 도면", guide: "윈스턴의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["모루", "야외 시설", "그레이메인 야영지", "신뢰도 100", "Anvil"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-field-pot", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "야외 솥 설계도", description: "야외에 설치할 수 있는 솥 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지의 윈스턴, 세니아 또는 스코그혼 식료품 상인", mission: "야외 장식 제작 도면", guide: "세 상인 중 한 명의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솥", "야외 조리", "야외 시설", "신뢰도 100", "Field Pot"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-bonfire", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "모닥불 설계도", description: "야외 모닥불 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지의 윈스턴", mission: "야외 장식 제작 도면", guide: "윈스턴의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["모닥불", "야외 조명", "그레이메인 야영지", "신뢰도 100", "Bonfire"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-wooden-roof-well", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "목재 지붕 우물 설계도", description: "목재 지붕을 얹은 우물 제작법을 해금합니다.",
      acquisition: { location: "브룩필드 시장 도매 식료품점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["우물", "목재 지붕", "브룩필드 시장", "신뢰도 100", "Wooden Roof Well"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-red-wooden-roof-well", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "붉은 목재 지붕 우물 설계도", description: "붉은 목재 지붕 우물 제작법을 해금합니다.",
      acquisition: { location: "칼파데 농가의 해버슨", mission: "야외 장식 제작 도면", guide: "해버슨의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["우물", "붉은 목재", "칼파데 농가", "신뢰도 100", "Red Wooden Roof Well"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-brick-roof-well", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "벽돌 지붕 우물 설계도", description: "벽돌 지붕 우물 제작법을 해금합니다.",
      acquisition: { location: "팅커턴의 메리건", mission: "야외 장식 제작 도면", guide: "메리건의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["우물", "벽돌 지붕", "팅커턴", "신뢰도 100", "Brick Roof Well"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-thatched-roof-well", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "초가지붕 우물 설계도", description: "초가지붕 우물 제작법을 해금합니다.",
      acquisition: { location: "칼파데 농가의 해버슨", mission: "야외 장식 제작 도면", guide: "해버슨의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["우물", "초가지붕", "칼파데 농가", "신뢰도 100", "Thatched Roof Well"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-well", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "우물 설계도", description: "기본형 우물 제작법을 해금합니다.",
      acquisition: { location: "브룩필드 시장 도매 식료품점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["우물", "야외 시설", "브룩필드 시장", "신뢰도 100", "Well"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-redsand-well", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "붉은 모래 우물 설계도", description: "붉은 모래 양식 우물 제작법을 해금합니다.",
      acquisition: { location: "토마소의 붉은모래 농장주", mission: "야외 장식 제작 도면", guide: "농장주의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["우물", "붉은 모래", "토마소", "신뢰도 100", "Redsand Well"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-brookfield-fountain", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "브룩필드 분수 설계도", description: "브룩필드 양식 분수 제작법을 해금합니다.",
      acquisition: { location: "삼현자 폭포 장식석 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["분수", "브룩필드", "장식석 상점", "신뢰도 100", "Brookfield Fountain"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-lion-head-fountain", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "사자 머리 분수 설계도", description: "사자 머리 조각을 장식한 분수 제작법을 해금합니다.",
      acquisition: { location: "묘비 공방 조각상 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["분수", "사자 머리", "묘비 공방", "신뢰도 100", "Lion Head Fountain"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-leaf-fountain", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "잎 장식 분수 설계도", description: "잎 모양 장식 분수 제작법을 해금합니다.",
      acquisition: { location: "묘비 공방 조각상 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["분수", "잎 장식", "묘비 공방", "신뢰도 100", "Leaf Fountain"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-stone-pagoda-fountain", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "석탑 분수 설계도", description: "석탑 모양 분수 제작법을 해금합니다.",
      acquisition: { location: "남쪽 채석장의 비렐", mission: "야외 장식 제작 도면", guide: "비렐의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["분수", "석탑", "남쪽 채석장", "신뢰도 100", "Stone Pagoda Fountain"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-redsand-stone-pagoda-fountain", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "붉은 모래 석탑 분수 설계도", description: "붉은 모래 양식 석탑 분수 제작법을 해금합니다.",
      acquisition: { location: "삼현자 폭포 장식석 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["분수", "석탑", "붉은 모래", "삼현자 폭포", "Redsand Stone Pagoda Fountain"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-silent-gazer-fountain", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "침묵의 응시자 분수 설계도", description: "침묵의 응시자 조각을 본뜬 분수 제작법을 해금합니다.",
      acquisition: { location: "남쪽 채석장의 비렐", mission: "야외 장식 제작 도면", guide: "비렐의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["분수", "조각상", "남쪽 채석장", "신뢰도 100", "Silent Gazer Fountain"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-sculpted-fish-fountain", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "물고기 조각 분수 설계도", description: "물고기 조각으로 장식된 분수 제작법을 해금합니다.",
      acquisition: { location: "묘비 공방 조각상 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["분수", "물고기 조각", "묘비 공방", "신뢰도 100", "Sculpted Fish Fountain"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-rope-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "밧줄 솟대 설계도", description: "밧줄 장식 솟대 제작법을 해금합니다.",
      acquisition: { location: "데메니스의 레미", mission: "야외 장식 제작 도면", guide: "레미의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "밧줄", "데메니스", "신뢰도 100", "Rope Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-pheasant-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "꿩 솟대 설계도", description: "꿩 모양 장식 솟대 제작법을 해금합니다.",
      acquisition: { location: "베이겐 식료품 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "꿩", "베이겐", "신뢰도 100", "Pheasant Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-four-way-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "사방 솟대 설계도", description: "네 방향으로 뻗은 솟대 제작법을 해금합니다.",
      acquisition: { location: "파일룬 시의 로나드", mission: "야외 장식 제작 도면", guide: "로나드의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "사방", "파일룬", "신뢰도 100", "Four-Way Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-duck-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "오리 솟대 설계도", description: "오리 모양 장식 솟대 제작법을 해금합니다.",
      acquisition: { location: "포로린의 밀루", mission: "야외 장식 제작 도면", guide: "밀루의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "오리", "포로린", "신뢰도 100", "Duck Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-crow-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "까마귀 솟대 설계도", description: "까마귀 모양 장식 솟대 제작법을 해금합니다.",
      acquisition: { location: "포로린의 밀루", mission: "야외 장식 제작 도면", guide: "밀루의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "까마귀", "포로린", "신뢰도 100", "Crow Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-stone-duck-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "돌오리 솟대 설계도", description: "돌로 만든 오리 솟대 제작법을 해금합니다.",
      acquisition: { location: "데메니스의 레미", mission: "야외 장식 제작 도면", guide: "레미의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "돌오리", "데메니스", "신뢰도 100", "Stone Duck Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-red-crowned-crane-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "붉은관두루미 솟대 설계도", description: "붉은관두루미 모양 솟대 제작법을 해금합니다.",
      acquisition: { location: "카론소 식료품 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "붉은관두루미", "카론소", "신뢰도 100", "Red-Crowned Crane Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-stone-nest-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "돌 둥지 솟대 설계도", description: "돌 둥지를 얹은 솟대 제작법을 해금합니다.",
      acquisition: { location: "데메니스의 레미", mission: "야외 장식 제작 도면", guide: "레미의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "돌 둥지", "데메니스", "신뢰도 100", "Stone Nest Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-sotdae", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "솟대 설계도", description: "기본형 솟대 제작법을 해금합니다.",
      acquisition: { location: "오덱 식료품 상점", mission: "야외 장식 제작 도면", guide: "상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "야외 장식", "오덱", "신뢰도 100", "Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-twin-branched-sotdae", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "두 갈래 솟대 설계도", description: "두 갈래로 뻗은 솟대 제작법을 해금합니다.",
      acquisition: { location: "파일룬 거리 상점의 르로이", mission: "야외 장식 제작 도면", guide: "르로이의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["솟대", "두 갈래", "파일룬", "신뢰도 100", "Twin-Branched Sotdae"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-pororin-cat-wheel", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "반려동물 가구 설계도",
      name: "포로린 고양이 바퀴 설계도", description: "반려묘용 포로린 고양이 바퀴 제작법을 해금합니다.",
      acquisition: { location: "포로린의 밀루", mission: "반려동물 가구 제작 도면", guide: "밀루의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["반려동물 가구", "고양이 바퀴", "포로린", "신뢰도 100", "Pororin Cat Wheel"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-marni-cat-wheel", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "반려동물 가구 설계도",
      name: "마르니 고양이 바퀴 설계도", description: "마르니 양식 고양이 바퀴 제작법을 해금합니다.",
      acquisition: { location: "델레시아 재스퍼의 마르니 토큰 교환소", mission: "반려동물 가구 제작 도면", guide: "재스퍼에게 마르니 토큰을 지불해 도면을 교환하거나 운명의 상자에서 획득해 읽으세요." },
      keywords: ["반려동물 가구", "고양이 바퀴", "마르니 토큰", "운명의 상자", "Marni Cat Wheel"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-clanging-little-knight", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "달그락 작은 기사 설계도", description: "태엽 장식품 '작은 기사' 제작법을 해금합니다.",
      acquisition: { location: "델레시아 재스퍼의 마르니 토큰 교환소", mission: "야외 장식 제작 도면", guide: "마르니 토큰으로 교환하거나 운명의 상자에서 획득해 설계도를 읽으세요." },
      keywords: ["태엽 장식", "작은 기사", "마르니 토큰", "운명의 상자", "Clanging Little Knight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-clanging-red-jester", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "달그락 붉은 광대 설계도", description: "붉은 광대 장식품 제작법을 해금합니다.",
      acquisition: { location: "데메니스의 집게 인형뽑기", mission: "야외 장식 제작 도면", guide: "인형뽑기 보상으로 무작위 획득하거나 운명의 상자에서 설계도를 얻어 읽으세요." },
      keywords: ["붉은 광대", "인형뽑기", "무작위 보상", "운명의 상자", "Clanging Red Jester"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-vz-o-and-z-one", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "VZ-O와 Z-One 설계도", description: "VZ-O와 Z-One 장식품 제작법을 해금합니다.",
      acquisition: { location: "델레시아 재스퍼의 마르니 토큰 교환소", mission: "야외 장식 제작 도면", guide: "마르니 토큰으로 교환하거나 운명의 상자에서 획득해 설계도를 읽으세요." },
      keywords: ["VZ-O", "Z-One", "장식품", "마르니 토큰", "VZ-O and Z-One"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-clanging-king", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "달그락 왕 설계도", description: "왕 모양 태엽 장식품 제작법을 해금합니다.",
      acquisition: { location: "오브 롤 보상", mission: "야외 장식 제작 도면", guide: "오브 롤 50레벨 보상으로 획득하거나 운명의 상자에서 설계도를 얻어 읽으세요." },
      keywords: ["왕 장식품", "오브 롤", "50레벨", "운명의 상자", "Clanging King"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-fausts-music-box", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "파우스트의 오르골 설계도", description: "파우스트의 오르골 제작법을 해금합니다.",
      acquisition: { location: "운명의 상자", mission: "야외 장식 제작 도면", guide: "운명의 상자를 열어 무작위로 설계도를 획득한 뒤 읽으세요." },
      keywords: ["오르골", "운명의 상자", "무작위 보상", "야외 장식", "Faust's Music Box"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-wooden-gerbera-planter", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "목재 거베라 행잉 플랜터 설계도", description: "거베라를 담은 목재 걸이 화분 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 파견 보상", mission: "꽃바구니 제작 의뢰", guide: "꽃바구니 제작 의뢰를 진행해 캠프 파견 보상으로 설계도를 얻으세요." },
      keywords: ["행잉 플랜터", "거베라", "캠프 파견", "꽃바구니", "Wooden Gerbera Hanging Planter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-wooden-violet-planter", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "목재 제비꽃 행잉 플랜터 설계도", description: "제비꽃을 담은 목재 걸이 화분 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 파견 보상", mission: "꽃바구니 제작 의뢰", guide: "꽃바구니 제작 의뢰를 진행해 캠프 파견 보상으로 설계도를 얻으세요." },
      keywords: ["행잉 플랜터", "제비꽃", "캠프 파견", "꽃바구니", "Wooden Violet Hanging Planter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-wooden-purple-gerbera-planter", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "목재 보라 거베라 행잉 플랜터 설계도", description: "보라색 거베라를 담은 목재 걸이 화분 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 파견 보상", mission: "꽃바구니 제작 의뢰", guide: "꽃바구니 제작 의뢰를 진행해 캠프 파견 보상으로 설계도를 얻으세요." },
      keywords: ["행잉 플랜터", "보라 거베라", "캠프 파견", "꽃바구니", "Wooden Purple Gerbera Hanging Planter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-redtree-violet-planter", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "붉은나무 제비꽃 행잉 플랜터 설계도", description: "붉은나무 장식의 제비꽃 걸이 화분 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 파견 보상", mission: "꽃바구니 제작 의뢰", guide: "꽃바구니 제작 의뢰를 진행해 캠프 파견 보상으로 설계도를 얻으세요." },
      keywords: ["행잉 플랜터", "제비꽃", "붉은나무", "캠프 파견", "Redtree Violet Hanging Planter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-wooden-pororin-planter", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "목재 포로린 행잉 플랜터 설계도", description: "포로린 양식의 목재 걸이 화분 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 파견 보상", mission: "꽃바구니 제작 의뢰", guide: "꽃바구니 제작 의뢰를 진행해 캠프 파견 보상으로 설계도를 얻으세요." },
      keywords: ["행잉 플랜터", "포로린", "캠프 파견", "꽃바구니", "Wooden Pororin Hanging Planter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-wooden-florindale-planter", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "목재 플로린데일 행잉 플랜터 설계도", description: "플로린데일 양식의 목재 걸이 화분 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 파견 보상", mission: "꽃바구니 제작 의뢰", guide: "꽃바구니 제작 의뢰를 진행해 캠프 파견 보상으로 설계도를 얻으세요." },
      keywords: ["행잉 플랜터", "플로린데일", "캠프 파견", "꽃바구니", "Wooden Florindale Hanging Planter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-round-twilight-floral-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "원형 황혼 꽃무늬 카펫 설계도", description: "황혼 꽃무늬 원형 카펫 제작법을 해금합니다.",
      acquisition: { location: "포로린의 데빈", mission: "야외 장식 제작 도면", guide: "데빈의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["카펫", "황혼 꽃무늬", "포로린", "신뢰도 100", "Round Twilight Floral Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-large-twilight-floral-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "대형 황혼 꽃무늬 카펫 설계도", description: "대형 황혼 꽃무늬 카펫 제작법을 해금합니다.",
      acquisition: { location: "포로린의 데빈", mission: "야외 장식 제작 도면", guide: "오브 롤 진행 조건을 달성하고 데빈의 신뢰도를 100까지 올린 뒤 구매해 읽으세요." },
      keywords: ["카펫", "황혼 꽃무늬", "대형", "오브 롤", "Large Twilight Floral Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-rhombic-vermillion-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "마름모 주홍 카펫 설계도", description: "마름모 무늬 주홍색 카펫 제작법을 해금합니다.",
      acquisition: { location: "헤르난드의 엘릭", mission: "야외 장식 제작 도면", guide: "엘릭의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["카펫", "주홍색", "마름모 무늬", "헤르난드", "Rhombic Vermillion Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-moonlit-garden-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "달빛 정원 카펫 설계도", description: "달빛 정원 무늬 카펫 제작법을 해금합니다.",
      acquisition: { location: "러스트리프 농장 염색공방", mission: "야외 장식 제작 도면", guide: "염색공방 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["카펫", "달빛 정원", "러스트리프 농장", "염색공방", "Moonlit Garden Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-large-rosy-dragonscale-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "대형 장밋빛 용비늘 카펫 설계도", description: "장밋빛 용비늘 무늬 대형 카펫 제작법을 해금합니다.",
      acquisition: { location: "웨스턴 코트 염색공방", mission: "야외 장식 제작 도면", guide: "염색공방 상인의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["카펫", "용비늘 무늬", "대형", "웨스턴 코트", "Large Rosy Dragonscale Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-sunset-plaid-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "석양 체크무늬 카펫 설계도", description: "석양색 체크무늬 카펫 제작법을 해금합니다.",
      acquisition: { location: "칼레도라 염색공방의 코맥", mission: "야외 장식 제작 도면", guide: "코맥의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["카펫", "체크무늬", "석양색", "칼레도라", "Sunset Plaid Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-mist-woven-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "안개 직조 카펫 설계도", description: "안개 무늬 직조 카펫 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 염색공 올리버", mission: "야외 장식 제작 도면 · 꽃바구니 보상", guide: "올리버의 신뢰도를 100까지 올려 구매하거나 꽃바구니 제작 의뢰의 캠프 파견 보상으로 획득하세요." },
      keywords: ["카펫", "안개 무늬", "올리버", "꽃바구니", "Mist-Woven Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-frost-woven-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "서리 직조 카펫 설계도", description: "서리 무늬 직조 카펫 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 염색공 올리버", mission: "야외 장식 제작 도면 · 꽃바구니 보상", guide: "올리버의 신뢰도를 100까지 올려 구매하거나 꽃바구니 제작 의뢰의 캠프 파견 보상으로 획득하세요." },
      keywords: ["카펫", "서리 무늬", "올리버", "꽃바구니", "Frost-Woven Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-double-mist-woven-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "겹안개 직조 카펫 설계도", description: "겹안개 무늬 직조 카펫 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 염색공 올리버", mission: "야외 장식 제작 도면 · 꽃바구니 보상", guide: "올리버의 신뢰도를 100까지 올려 구매하거나 꽃바구니 제작 의뢰의 캠프 파견 보상으로 획득하세요." },
      keywords: ["카펫", "겹안개 무늬", "올리버", "꽃바구니", "Double Mist-Woven Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-large-moonlit-garden-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "대형 달빛 정원 카펫 설계도", description: "대형 달빛 정원 무늬 카펫 제작법을 해금합니다.",
      acquisition: { location: "델레시아 염색공방의 카스티엘", mission: "야외 장식 제작 도면", guide: "오브 롤 40레벨을 달성하고 카스티엘의 신뢰도를 100까지 올린 뒤 설계도를 구매해 읽으세요." },
      keywords: ["카펫", "달빛 정원", "대형", "오브 롤 40레벨", "Large Moonlit Garden Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-blueprint-large-stone-knotted-carpet", gameId: "crimson-desert", categoryId: "crimson-equipment", subcategory: "야외 장식 설계도",
      name: "대형 돌매듭 카펫 설계도", description: "돌매듭 무늬 대형 카펫 제작법을 해금합니다.",
      acquisition: { location: "그레이메인 야영지 염색공 올리버", mission: "야외 장식 제작 도면", guide: "오브 롤 50레벨과 올리버 신뢰도 100을 달성한 뒤 설계도를 구매해 읽으세요." },
      keywords: ["카펫", "돌매듭 무늬", "대형", "오브 롤 50레벨", "Large Stone Knotted Carpet"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shining-shai-pendant", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "빛나는 샤이 펜던트", description: "샤이의 빛과 자유로운 발걸음이 느껴지는 에너지가 깃든 펜던트입니다.",
      acquisition: { location: "메인 퀘스트 진행 중", mission: "흰 옷의 여인", guide: "메인 퀘스트 '흰 옷의 여인' 진행 중 획득합니다. 데이터베이스에는 해당 임무의 보상으로 등록되어 있습니다." },
      keywords: ["샤이", "펜던트", "기념품", "메인 퀘스트", "Shining Shai Pendant"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-shais-pendant", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "샤이의 펜던트", description: "고양이 주인인 샤이와 관련된 기호가 새겨진 펜던트입니다.",
      acquisition: { location: "헤르난드 여관 서쪽 마을 안뜰", mission: "경계를 넘어선 마음", guide: "루루피의 고양이 지지를 지붕에서 구해 돌려준 뒤, 장면이 끝난 자리에 떨어진 펜던트를 줍습니다." },
      keywords: ["샤이", "루루피", "지지", "고양이", "Heart Beyond Borders", "Shai's Pendant"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-greymanes-token", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "그레이메인의 토큰", description: "그레이메인 문양의 토큰으로, 한쪽에는 '로이'라는 이름이 작게 새겨져 있습니다.",
      acquisition: { location: "메인 퀘스트 보상", mission: "울려 퍼지는 승리", guide: "메인 퀘스트 '울려 퍼지는 승리'의 보상으로 획득합니다." },
      keywords: ["그레이메인", "로이", "토큰", "기념품", "Resounding Victory", "Greymane's Token"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mystical-pine-mushroom", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "신비한 소나무 버섯", description: "척박한 곳에서 자라 일반 소나무 버섯보다 솔향이 더욱 강한 버섯입니다.",
      acquisition: { location: "포로린 숲 북동쪽 포린 동굴", mission: "어린 수도승의 부탁", guide: "석탄골 작업장에서 어린 샤이와 대화해 의뢰를 시작하세요. 포로린 숲 접근 권한을 얻은 뒤 동굴 깊은 곳의 버섯을 채집합니다. 동굴의 수면 포자 버섯은 활로 제거하면 안전합니다." },
      keywords: ["포로린", "포린 동굴", "어린 수도승의 부탁", "버섯", "기념품", "Mystical Pine Mushroom"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-poison-soaked-oakwood-mushroom", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "독에 절은 참나무 버섯", description: "주변의 독버섯에 변이된 참나무 버섯으로, 먹기 위험해 보이는 기묘한 외형을 지녔습니다.",
      acquisition: { location: "포로린 숲 북동쪽 포린 동굴", mission: "어린 수도승의 부탁 주변 탐험", guide: "포린 동굴 안에서 신비한 소나무 버섯을 찾는 구역을 살펴보세요. 독버섯 근처에서 발견되는 별도 기념품입니다." },
      keywords: ["포로린", "포린 동굴", "독버섯", "참나무 버섯", "기념품", "Poison-Soaked Oakwood Mushroom"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mask-devil-reed-field-keepsake", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "갈대밭의 악마 가면", description: "갈대밭의 악마를 자처한 그레이스 백작의 아들이 남긴 가면입니다.",
      acquisition: { location: "선셋 밸리의 한 주택", mission: "자유 탐험", guide: "선셋 밸리의 주택 안에서 가면을 찾으세요. 장비용 투구가 아닌 기념품이며, 소지하면 얼어붙은 영혼의 산과 북쪽 들판에 허수아비 적이 나타납니다." },
      keywords: ["갈대밭의 악마", "그레이스 백작", "선셋 밸리", "허수아비", "기념품", "Mask of the Devil of the Reed Field"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-piece-oakenshield-manor", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "도둑의 흔적",
      name: "오크실드 저택의 조각", description: "세르키스 가문의 인장을 훔친 도둑이 남긴 단서 조각입니다.",
      acquisition: { location: "오크실드 저택의 편지가 놓인 탁자", mission: "잃어버린 인장의 비밀 · 사라진 가문의 인장", guide: "마르키스 세르키스에게 의뢰를 받은 뒤 편지 옆 탁자에서 조각을 줍고, 소지품에서 뒷면까지 조사합니다." },
      keywords: ["세르키스", "오크실드 저택", "도둑", "수사", "조각", "Piece from Oakenshield Manor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-piece-lioncrest-watchtower", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "도둑의 흔적",
      name: "라이언크레스트 감시탑의 조각", description: "세르키스 인장 사건의 도둑이 감시탑에 남긴 조각입니다.",
      acquisition: { location: "라이언크레스트 감시탑 꼭대기", mission: "잃어버린 인장의 비밀 · 침입자의 흔적", guide: "감시탑 꼭대기의 나무 상자 위에서 편지와 함께 획득합니다. 퀘스트 기억을 조사하면 위치 단서를 확인할 수 있습니다." },
      keywords: ["세르키스", "라이언크레스트 감시탑", "침입자의 흔적", "도둑", "Piece from Lioncrest Watchtower"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-piece-duskwood", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "도둑의 흔적",
      name: "더스크우드의 조각", description: "세르키스 인장 사건의 도둑이 남긴 조각으로, 뒷면에도 메시지가 있습니다.",
      acquisition: { location: "더스크우드 물가 유적", mission: "잃어버린 인장의 비밀 · 그림자의 흔적", guide: "검은색·흰색 돌판에서 퀘스트 표식이 가리키는 흰 돌을 들어 아래의 조각을 획득하세요. 소지품에서 읽고 뒷면까지 돌려 조사해야 합니다." },
      keywords: ["세르키스", "더스크우드", "물가 유적", "흰 돌", "Piece from Duskwood"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-piece-st-halssius", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "도둑의 흔적",
      name: "성 할시우스의 조각", description: "세르키스 인장 사건의 마지막 추적 과정에서 발견되는 단서 조각입니다.",
      acquisition: { location: "할시우스 합류점 고대 유적", mission: "잃어버린 인장의 비밀 · 모든 것이 모이는 곳", guide: "윌리엠과 합류한 뒤 열쇠 세 개를 든 석상 아래쪽에서 편지와 함께 조각을 찾으세요." },
      keywords: ["세르키스", "성 할시우스", "할시우스 합류점", "윌리엠", "Piece from St. Halssius"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sharp-dagger-keepsake", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "날카로운 단검", description: "살인 사건에 사용된 것으로 보이는 날카로운 단검입니다.",
      acquisition: { location: "헤르난드 외곽 조사 현장", mission: "붉은 잉크", guide: "의뢰 '붉은 잉크'의 수사 현장에서 장작더미와 도끼가 있는 구석을 살펴 획득합니다." },
      keywords: ["붉은 잉크", "수사", "살인 사건", "단검", "Sharp Dagger"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-devil-reed-field-doll", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "갈대밭의 악마 인형", description: "갈대밭의 악마를 본뜬 인형입니다.",
      acquisition: { location: "갈대밭의 제단", mission: "가면 뒤의 얼굴", guide: "메인 퀘스트 '가면 뒤의 얼굴'을 진행하면서 갈대밭 제단 위의 인형을 줍습니다." },
      keywords: ["갈대밭의 악마", "인형", "제단", "가면 뒤의 얼굴", "Devil of the Reed Field's Doll"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-house-serkis-seal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "세르키스 가문의 인장", description: "세르키스 가문 소속을 증명하는 인장입니다.",
      acquisition: { location: "앤빌 언덕 요새의 철문 뒤 보물 상자", mission: "잃어버린 인장의 비밀 · 앤빌 언덕의 심장", guide: "세르키스 퀘스트 마지막 단계에서 앤빌 언덕 요새를 해방하고, 내부 철문 뒤 방의 상자를 열어 인장을 회수한 다음 오크실드 저택으로 돌아갑니다." },
      keywords: ["세르키스", "가문의 인장", "앤빌 언덕", "보물 상자", "Heart of Anvil Hill", "The Seal of House Serkis"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-merchant-delivery-seal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "상인 배달 인장", description: "골드리프 상인 길드 거래에 사용하는 인장입니다.",
      acquisition: { location: "석탄골 작업장 · 그림즐의 집", mission: "꺼져가는 불꽃", guide: "그림즐의 집 안 원형 탁자 위에서 인장을 조사해 획득합니다. 길드 수사 의뢰의 증거로 사용됩니다." },
      keywords: ["골드리프 상인 길드", "석탄골 작업장", "그림즐", "수사 증거", "Merchant Delivery Seal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-feed-purchase-receipt", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "사료 구매 영수증", description: "건초 사료 다섯 자루의 구매 내역이 적힌 영수증입니다.",
      acquisition: { location: "블룸우드 목장 · 블리크의 집 입구 옆 상자", mission: "꺼져가는 불꽃", guide: "블리크의 집 입구 옆 상자 위에서 영수증을 찾아 조사합니다." },
      keywords: ["블룸우드 목장", "블리크", "건초 사료", "영수증", "Feed Purchase Receipt"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-horse-hire-ledger", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "말 대여 장부", description: "블리크의 집 입구 쪽 탁자에 놓인 말 대여 장부입니다.",
      acquisition: { location: "블룸우드 목장 · 블리크의 집 입구 옆 탁자", mission: "꺼져가는 불꽃", guide: "집 입구에 놓인 탁자에서 장부를 조사해 증거로 확보합니다." },
      keywords: ["블룸우드 목장", "블리크", "말 대여", "장부", "Horse Hire Ledger"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-guard-letter-goldleaf", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "경비병의 편지", description: "가족을 그리워하는 경비병의 사연이 적힌 편지입니다.",
      acquisition: { location: "골드리프 길드회관 바깥 · 캐선의 야영지", mission: "꺼져가는 불꽃", guide: "모루 옆 보급품 자루 근처 상자 위에서 편지를 찾아 조사합니다." },
      keywords: ["골드리프 길드회관", "캐선", "경비병", "수사 증거", "Guard's Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-guard-report-goldleaf", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "경비 보고서", description: "골드리프 상인 길드의 배신자를 가리는 데 쓰이는 경비 보고서입니다.",
      acquisition: { location: "골드리프 길드회관 바깥 · 캐선의 야영지", mission: "꺼져가는 불꽃", guide: "고블린들이 다투는 야영지의 상자와 통이 모인 곳에서 보고서를 찾아 조사합니다." },
      keywords: ["골드리프 길드회관", "캐선", "고블린 야영지", "수사 증거", "Guard's Report"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-proof-of-stay", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "체류 증명서", description: "그림즐이 보관 중인 장부의 행방을 밝히는 데 쓰이는 문서입니다.",
      acquisition: { location: "석탄골 작업장 · 그림즐의 집 옆 벌목 작업장", mission: "꺼져가는 불꽃", guide: "벌목 작업장 안에서 문서를 찾아 읽습니다." },
      keywords: ["석탄골 작업장", "그림즐", "벌목 작업장", "수사 증거", "Proof of Stay"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tavern-ledger", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "선술집 장부", description: "그림즐과의 술자리에서 거래 경로가 공유되었음을 보여주는 장부입니다.",
      acquisition: { location: "골드리프 길드회관 · 노글의 가게", mission: "꺼져가는 불꽃", guide: "노글이 확인 중인 가게의 통 더미 옆에서 장부를 찾아 조사합니다." },
      keywords: ["골드리프 길드회관", "노글", "그림즐", "거래 경로", "Tavern Ledger"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-trade-schedule-log", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "거래 일정 기록", description: "골드리프 상인 길드 수사에 필요한 거래 일정 기록입니다.",
      acquisition: { location: "골드리프 교역소 · 직물점 뒤쪽 상자", mission: "꺼져가는 불꽃", guide: "스크라브와 대화했던 직물점 뒤쪽 상자 위에서 기록을 찾아 읽습니다." },
      keywords: ["골드리프 교역소", "직물점", "스크라브", "수사 증거", "Trade Schedule Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-empty-ledger", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 증거",
      name: "빈 장부", description: "골드리프 상인 길드의 수사 과정에서 검토하는 빈 장부입니다.",
      acquisition: { location: "석탄골 작업장 · 그림즐의 집 서재", mission: "꺼져가는 불꽃", guide: "서재 책상 위에서 빈 장부를 조사해 획득합니다." },
      keywords: ["골드리프 상인 길드", "석탄골 작업장", "그림즐의 집", "서재", "Empty Ledger"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-investigative-log-extinguish-flames", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 기록",
      name: "조사 기록: 불꽃을 끄다", description: "조사 대상인 길드 구성원의 이름이 적힌 기록입니다.",
      acquisition: { location: "골드리프 길드회관 · 샤카투에게서 획득", mission: "꺼져가는 불꽃", guide: "의뢰의 첫 번째 목표를 완료한 뒤 샤카투가 건네는 조사 기록을 읽어 용의자 목록을 확인합니다." },
      keywords: ["골드리프 상인 길드", "샤카투", "조사 기록", "꺼져가는 불꽃", "Investigative Log: Extinguish the Flames"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pororin-relic", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "포로린 유물", description: "포로린 마을의 우두머리가 소중히 여기는 모자 모양의 유물입니다.",
      acquisition: { location: "떨리는 협곡 주변을 걷는 거대한 나무 정령의 머리", mission: "도달할 수 없는 마을", guide: "포로린 숲에 세 번 접근해 잠든 뒤 아르킨의 의뢰를 받으세요. 거대한 나무 정령 오핀의 머리 위에서 유물을 회수해 아르킨에게 돌려줍니다." },
      keywords: ["포로린", "아르킨", "오핀", "도달할 수 없는 마을", "Relic of Pororin"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fruit-of-life", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "생명의 열매", description: "타리브 수호목의 자매 나무에서 자란 생명력이 넘치는 열매입니다.",
      acquisition: { location: "어비스의 악의 통로 도전 구역", mission: "타리브의 빛", guide: "어비스 도전 '악의 통로'를 진행하며 나무에 열린 열매를 획득합니다. 타리브 마법사 세력 퀘스트 '타리브의 빛'에서 사용합니다." },
      keywords: ["타리브", "수호목", "악의 통로", "어비스", "타리브의 빛", "Fruit of Life"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-plague-remedy", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "퀘스트 물품",
      name: "역병 치료제", description: "빈민가를 휩쓰는 역병을 치료하기 위한 약입니다.",
      acquisition: { location: "헤르난드 성 연회장 옆 약제실 지하", mission: "거지 연합의 우두머리", guide: "거지 연합 의뢰에서 공범을 추적하세요. 약제실 지하에서 셀리나와 대화해 치료제를 받은 뒤 스크랩폴드의 거지 연합 우두머리에게 전달합니다." },
      keywords: ["역병", "치료제", "거지 연합", "셀리나", "스크랩폴드", "Plague Remedy"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-golden-stars-power-core", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "퀘스트 물품",
      name: "골든 스타의 동력 핵", description: "비행 요새 오르비안을 무력화하는 데 쓰이는 골든 스타의 동력 핵입니다.",
      acquisition: { location: "델레시아 · 골든 스타 전투 현장", mission: "불길한 그림자", guide: "메인 스토리 11장 '진실과 현실'의 골든 스타를 쓰러뜨린 뒤 핵을 회수합니다. 이어 오르비안 내부로 진입해 요새의 중심부에 동력 핵을 사용합니다." },
      keywords: ["골든 스타", "동력 핵", "오르비안", "비행 요새", "불길한 그림자", "Golden Star's Power Core"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mysterious-elixir", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "퀘스트 물품",
      name: "수수께끼의 영약", description: "염소 뿔과 정체를 알 수 없는 재료로 만든 혼합물입니다. 어떤 효과가 있는지는 알려지지 않았습니다.",
      acquisition: { location: "헤르난드 동쪽 강가의 도적 야영지", mission: "늪에 갇힌 남자", guide: "야영지에서 기억의 흔적을 확인한 다음, 빼앗긴 물건 더미 옆 바위에 놓인 영약을 줍습니다. 이를 이바노에게 가져다줍니다." },
      keywords: ["이바노", "도적 야영지", "빼앗긴 물건", "염소 뿔", "늪에 갇힌 남자", "Mysterious Elixir"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-nahab-pendant", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "나하브 펜던트", description: "나하브 주민의 소중한 물건으로 보이는 펜던트입니다. 무면자들이 훔쳐 요새의 전리품 상자에 넣어 두었습니다.",
      acquisition: { location: "마눕 요새의 전리품 상자", mission: "자유 탐험", guide: "마눕 요새 안에서 무면자들이 모아 둔 전리품 상자를 찾아 펜던트를 획득합니다." },
      keywords: ["마눕 요새", "무면자", "나하브", "펜던트", "전리품 상자", "Nahab Pendant"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-nobles-hat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "배달 의뢰 물품",
      name: "귀족의 모자", description: "섬세한 장식과 고급 원단으로 귀족의 취향에 맞춰 제작한 모자입니다.",
      acquisition: { location: "헤르난드 재봉사 티나의 가게", mission: "티나의 부탁", guide: "헤르난드 재봉사 티나에게 모자를 받은 뒤 오크실드 저택 안뜰의 귀족에게 전달합니다." },
      keywords: ["티나", "헤르난드", "오크실드 저택", "배달 의뢰", "귀족", "Noble's Hat"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-maegu-talisman", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의식 도구",
      name: "부적", description: "동쪽 대륙에서 온 마녀 매구와 우사가 잃어버린, 악귀를 막아준다고 전해지는 부적입니다.",
      acquisition: { location: "난파선 해안 북동쪽 잔해", mission: "의식 준비", guide: "난파선 해안을 수색하고 기억의 흔적을 확인한 뒤, 부서진 돛 근처 잔해에서 매구의 부적을 찾습니다. 세 의식 도구를 모두 모아 제단으로 돌아갑니다." },
      keywords: ["매구", "우사", "난파선 해안", "의식 도구", "의식 준비", "Talisman"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-maegu-censer", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의식 도구",
      name: "향로", description: "동쪽 대륙의 의식에서 향을 피우는 데 쓰는 작은 화로입니다. 매구와 우사가 잃어버렸습니다.",
      acquisition: { location: "난파선 해안의 난파선 아래", mission: "의식 준비", guide: "난파선 선체 남쪽 부분을 자연의 손아귀로 들어 올려 고정한 뒤, 선체 아래에서 향로를 회수합니다." },
      keywords: ["매구", "우사", "난파선", "자연의 손아귀", "의식 준비", "Censer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-maegu-bells", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의식 도구",
      name: "방울", description: "동쪽 대륙의 오행 균형을 되찾고 주문을 강화한다고 전해지는 방울입니다.",
      acquisition: { location: "난파선 해안 · 난파선 뒤편 모래밭", mission: "의식 준비", guide: "난파선 주변을 살피고 선체 뒤편 모래밭에서 매구가 잃어버린 방울을 찾습니다. 부적과 향로를 함께 모아 제단으로 돌아갑니다." },
      keywords: ["매구", "우사", "난파선 해안", "오행", "의식 준비", "Bells"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-old-wooden-doll", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "낡은 나무 인형", description: "토마소에서 만들어진 것으로 보이는, 오랫동안 소중히 간직해 온 흔적이 남은 나무 인형입니다.",
      acquisition: { location: "토마소 남동쪽 하이에나 소굴", mission: "잃어버린 나무 인형", guide: "토마소 동쪽의 자히드에게 딸의 인형을 찾아달라는 부탁을 받습니다. 하이에나 소굴 안쪽에서 인형을 찾아 돌려줍니다." },
      keywords: ["토마소", "자히드", "하이에나 소굴", "잃어버린 나무 인형", "딸의 인형", "Old Wooden Doll"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-oongka-abacus", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "소지품",
      name: "주판", description: "그레이메인이 모은 전리품을 교역소에서 팔 때 웅카가 사용하던 주판입니다. 거래마다 이익을 남겼다고 합니다.",
      acquisition: { location: "웅카의 소지품", mission: "웅카 합류", guide: "메인 스토리를 진행해 웅카가 동료로 합류하면 웅카의 소지품으로 확인할 수 있습니다." },
      keywords: ["웅카", "그레이메인", "교역소", "전리품 거래", "소지품", "Abacus"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-damiane-ponytail-ticket", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "외형 변경권",
      name: "다미안의 포니테일 티켓", description: "다미안의 머리 모양을 포니테일로 변경하는 티켓입니다.",
      acquisition: { location: "메인 스토리 보상", mission: "한순간의 꿈 (A Fleeting Dream)", guide: "메인 퀘스트 'A Fleeting Dream'을 진행하면 보상으로 획득합니다." },
      keywords: ["다미안", "포니테일", "헤어스타일", "외형 변경", "A Fleeting Dream", "Damiane's Ponytail Ticket"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-scales-of-fairness-justice", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문장",
      name: "공정과 정의의 저울", description: "공정과 정의를 위해 싸운 기사에게 수여되는 명예의 상징입니다. 소지한 사람은 상인들의 신뢰를 얻어 유리한 거래를 할 수 있습니다.",
      acquisition: { location: "그레이메인 캠프", mission: "재건의 첫걸음", guide: "메인 퀘스트 '재건의 첫걸음 (First Step to Rebuilding)'에서 미들러 원수에게 감사를 표하는 단계의 보상으로 획득합니다." },
      keywords: ["그레이메인 캠프", "미들러 원수", "재건의 첫걸음", "상인 신뢰", "거래 이익", "Scales of Fairness and Justice"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-investigative-log-shadows-village", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 기록",
      name: "조사 기록: 마을의 그림자", description: "마을에서 벌어진 도난 사건의 범인을 추적하기 위해 작성된 조사 기록입니다.",
      acquisition: { location: "델레시아 · 듀헤이븐 마을", mission: "마을에 드리운 어둠 · 사라진 물건", guide: "마을 촌장에게 사건을 알리고 대화하면 조사 기록을 받습니다. 이어 주민들에게서 단서를 모읍니다." },
      keywords: ["델레시아", "듀헤이븐", "마을 촌장", "도난 사건", "마을에 드리운 어둠", "Investigative Log: Shadows in the Village"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-investigative-log-weight-knowledge", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 기록",
      name: "조사 기록: 지식의 무게", description: "스콜라스톤 연구소에서 사라진 금서와 관련자들의 진술을 정리한 조사 기록입니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 연구소 도서관", mission: "지식의 무게 · 사라진 금서", guide: "도서관에서 연구소 관리인과 대화해 금서 도난 조사를 시작하면 기록을 받습니다. 기록을 읽고 용의자들의 진술을 확인합니다." },
      keywords: ["스콜라스톤 연구소", "금서", "연구소 관리인", "용의자", "지식의 무게", "Investigative Log: The Weight of Knowledge"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-investigative-log-ambition-ruins", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 기록",
      name: "조사 기록: 폐허 속 야망", description: "칼파데 성 복구 자재의 도난 사건과 관련자들의 정보가 적힌 기록입니다.",
      acquisition: { location: "칼파데 성 북쪽 도로 검문소", mission: "폐허 속 야망 · 도난당한 보급품", guide: "칼파데 성 북쪽 검문소의 칼파데 수비병에게 말을 걸어 의뢰를 받으면 기록을 얻습니다. 마을 관계자들을 조사해 자재 도둑을 밝혀냅니다." },
      keywords: ["칼파데 성", "복구 자재", "칼파데 수비병", "도난 사건", "폐허 속 야망", "Investigative Log: Ambition in the Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-investigative-log-harvest-greed", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 기록",
      name: "조사 기록: 탐욕의 수확", description: "타슈칼프의 수박 도난 사건을 조사하기 위한 기록입니다.",
      acquisition: { location: "타슈칼프 · 레드샌드 농장", mission: "탐욕의 수확 · 사라진 사막의 멜론", guide: "레드샌드 농장의 토마소 경비대장에게 말을 걸어 멜론 도난 사건을 조사하면 기록을 받습니다. 농장 관계자들의 진술을 모아 범인을 찾습니다." },
      keywords: ["타슈칼프", "레드샌드 농장", "토마소 경비대장", "수박 도난", "사라진 사막의 멜론", "Investigative Log: Harvest of Greed"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-investigative-log-broken-silence", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 기록",
      name: "조사 기록: 깨진 침묵", description: "레드폭스 교역소의 도자기 도난 사건을 해결하기 위한 조사 기록입니다.",
      acquisition: { location: "델레시아 북동부 · 레드폭스 교역소", mission: "깨진 침묵 · 조용한 파문", guide: "교역소 관리인 바스칼과 대화해 도난 사건 조사를 시작하면 기록을 받습니다. 관련자들의 진술을 모아 범인을 밝혀냅니다." },
      keywords: ["델레시아", "레드폭스 교역소", "바스칼", "도자기 도난", "조용한 파문", "Investigative Log: Broken Silence"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-investigative-log-truth-sands", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 기록",
      name: "조사 기록: 모래 위의 진실", description: "상인 길드의 귀중한 계약서와 금화 상자 실종 사건을 조사하기 위한 기록입니다.",
      acquisition: { location: "우르다바 · 솔트로드 교역소", mission: "모래 위의 진실 · 사라진 계약서와 금화 상자", guide: "솔트로드 교역소에서 라심과 대화해 사라진 계약서와 금화 상자 사건을 맡으면 기록을 받습니다. 관련자들을 조사해 사건의 진상을 밝힙니다." },
      keywords: ["우르다바", "솔트로드 교역소", "라심", "계약서", "금화 상자", "Investigative Log: Truth on the Sands"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-investigative-report-azerian", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 문서",
      name: "조사 보고서", description: "데메니스의 바스티에 대장군, 바이런 백작, 마셜 백작부인의 활동을 조사해 정리한 보고서입니다. 의뢰를 맡긴 사람은 밝혀지지 않았습니다.",
      acquisition: { location: "데메니스 · 아제리안 저택 2층 비밀 서재", mission: "타오르는 불길", guide: "저택 뒤편의 열린 2층 창문으로 들어가 복도 그림 뒤의 회전 벽을 열고, 비밀 서재 침대 옆 탁자에서 보고서를 획득합니다. 의뢰 중에는 보고서를 읽어야 다음 목표가 진행됩니다." },
      keywords: ["데메니스", "아제리안 저택", "바스티에", "바이런", "마셜", "비밀 서재", "타오르는 불길", "Investigative Report"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-black-lion-observation-log", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "관찰 일지",
      name: "검은 사자 관찰 일지", description: "검은 사자를 만난 사냥꾼의 공포와 조우 경험을 생생히 기록한 일지입니다.",
      acquisition: { location: "헤르난드 북부 · 횃불빛 오두막", mission: "전설의 동물 소문", guide: "전설의 사냥꾼 바르케에게 와인 두 병을 선물해 신뢰를 얻으면 검은 사자에 관한 이야기를 듣고 일지를 받습니다." },
      keywords: ["검은 사자", "전설의 사냥꾼", "바르케", "횃불빛 오두막", "전설의 동물", "Black Lion Observation Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-constellation-research-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 일지",
      name: "별자리 연구 일지", description: "별자리와 천체 관측에 관한 연구 기록입니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 연구소 대도서관", mission: "별자리 연구", guide: "스콜라스톤 연구소 대도서관 중앙 탁자에서 연구 일지를 찾아 읽습니다. 별자리 관련 의뢰를 진행할 때 참고할 수 있습니다." },
      keywords: ["스콜라스톤 연구소", "대도서관", "별자리", "천체 관측", "연구 일지", "Constellation Research Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-count-grace-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "그레이스 백작의 일지", description: "그레이스 백작이 남긴 개인 일지입니다.",
      acquisition: { location: "헤르난드 · 글렌브라이트 저택 2층", mission: "비인간", guide: "메인 퀘스트 '비인간 (Nonhuman)' 중 저택 2층의 책상 뒤편 수납장에서 일지를 훔쳐 획득합니다." },
      keywords: ["그레이스 백작", "글렌브라이트 저택", "2층", "비인간", "저택 탐색", "Count Grace's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ursulas-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "우르술라의 일지", description: "위험한 작물을 재배하던 무법자 우르술라가 남긴 일지입니다. 숨겨진 보물의 단서를 담고 있습니다.",
      acquisition: { location: "데메니스 · 슬로프시드 농장 인근", mission: "데메니스 무법자 소탕 · 현상 수배: 우르술라", guide: "우르술라의 현상 수배 의뢰를 완료하고 그녀를 경비대에 인계하면 일지를 보상으로 받습니다. 일지를 읽으면 매장된 보물 의뢰가 이어집니다." },
      keywords: ["우르술라", "데메니스", "슬로프시드 농장", "현상 수배", "매장된 보물", "Ursula's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-jians-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "지안의 일지", description: "생전에 지안이 겪은 사건과 생각을 기록한 일지입니다. 파이룬의 후계 후보에 관한 단서를 제공합니다.",
      acquisition: { location: "파이룬 · 파이룬 시내", mission: "파이룬 치유", guide: "메인 퀘스트 '파이룬 치유 (Healing Pailune)'에서 토르스테인과 함께 파이룬 시내를 둘러본 뒤 지안의 일지를 받습니다. 일지를 읽으면 후계 후보 조사 의뢰가 시작됩니다." },
      keywords: ["지안", "파이룬", "토르스테인", "후계 후보", "파이룬 치유", "Jian's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-gorgerock-watchmans-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "파수꾼 일지",
      name: "고거록 감시탑 파수꾼의 일지", description: "고거록 감시탑 파수꾼이 사막의 위협과 주변에서 목격한 흔적을 기록했습니다.",
      acquisition: { location: "고거록 감시탑", mission: "자유 탐험", guide: "헤르난 동쪽 사막의 고거록 감시탑을 찾아 안쪽에서 파수꾼의 일지를 확인합니다." },
      keywords: ["고거록 감시탑", "파수꾼", "사막", "보르디그", "탐험 기록", "Gorgerock Watchman's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pailunese-guards-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "경비병 일지",
      name: "파이룬 경비병의 일지", description: "파이룬 경비병이 눈 덮인 산 위의 노포 초소에서 목격한 정체불명의 비행체를 적은 기록입니다.",
      acquisition: { location: "파이룬 산악 폐허의 노포 초소", mission: "자유 탐험", guide: "파이룬 산악 지대의 무너진 건물과 노포가 있는 초소를 찾아 경비병의 일지를 회수합니다." },
      keywords: ["파이룬", "노포", "산악 초소", "눈보라", "정체불명의 비행체", "Pailunese Guard's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-quarry-managers-log", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "작업 기록",
      name: "유황 채석장 관리자의 기록", description: "유황 채석장 관리자가 현장의 작업과 사건을 남긴 기록입니다.",
      acquisition: { location: "유황 채석장", mission: "자유 탐험", guide: "유황 채석장의 관리 시설을 살펴보고 관리자의 작업 기록을 찾습니다." },
      keywords: ["유황 채석장", "채석장 관리자", "작업 기록", "광산", "Quarry Manager's Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-skull-collectors-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수집가 일지",
      name: "해골 수집가의 일지", description: "해골을 모으던 누군가가 남긴 수상한 일지입니다.",
      acquisition: { location: "해골 수집가의 마차", mission: "자유 탐험", guide: "지도에 표시되는 해골 수집가의 마차를 찾아 내부에 남겨진 일지를 획득합니다." },
      keywords: ["해골 수집가", "마차", "일지", "탐험 기록", "Skull Collector's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tales-of-sunset-valley", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "선셋 밸리의 이야기", description: "갈대 사이에서 속삭이는 악령과 허수아비에 얽힌 소름 끼치는 이야기를 모은 책입니다.",
      acquisition: { location: "헤르난드 남쪽 끝 · 선셋 밸리 북쪽 집", mission: "자유 탐험", guide: "선셋 밸리에서 가장 북쪽에 있는 집으로 들어가 바닥의 책을 찾습니다. 갈대밭의 악마 가면 근처에 놓여 있습니다." },
      keywords: ["선셋 밸리", "갈대밭의 악마", "허수아비", "악령", "그레이스 가문", "Tales of Sunset Valley"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-voyages-of-sir-catfish", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "항해 기록",
      name: "캣피시 경의 항해기", description: "바다의 공포라 불린 캣피시 경의 항해 기록으로, 헤르난드 근해의 난파선 좌표가 담겨 있습니다.",
      acquisition: { location: "헤르난드 남부 · 벨루아", mission: "안개 속의 그림자", guide: "벨루아에서 대니싱 캣피시 해적단을 물리치고 선장 고양이 경을 쓰러뜨리면 보상으로 획득합니다." },
      keywords: ["벨루아", "캣피시 경", "해적", "난파선", "안개 속의 그림자", "Voyages of Sir Catfish"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-a-travelers-log", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "여행 기록",
      name: "여행자의 일지", description: "네 명의 샤이가 있는 장소를 찾아가는 단서를 담은 여행 기록입니다.",
      acquisition: { location: "헤르난드 · 포로린 마을", mission: "제한 구역", guide: "신비한 모임 의뢰를 마친 뒤 포로린 촌장 폴란에게서 일지를 받습니다. 모든 페이지를 조사하면 네 샤이를 찾는 의뢰가 이어집니다." },
      keywords: ["포로린 마을", "폴란", "샤이", "여행 기록", "신비한 모임", "A Traveler's Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ursulas-treasure-map", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보물 지도",
      name: "우르술라의 보물 지도", description: "우르술라가 보물의 위치를 암호처럼 표시해 둔 지도입니다. 세 곳의 흔적을 따라가면 숨겨진 장소를 찾을 수 있습니다.",
      acquisition: { location: "데메니스 · 선델 농장 농가", mission: "매장된 보물", guide: "우르술라 현상 수배 의뢰를 완료해 우르술라의 일지를 얻고 읽은 뒤, 선델 농장의 농가 안 오래된 책상에서 지도를 조사합니다." },
      keywords: ["우르술라", "선델 농장", "데메니스", "매장된 보물", "보물 지도", "Ursula's Treasure Map"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-leaping-kuku-bird-research-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 일지",
      name: "도약 쿠쿠새 연구 일지", description: "브래디 구가 도약 쿠쿠새의 생태와 알을 부화시키는 방법을 기록한 연구 일지입니다.",
      acquisition: { location: "데메니스 남부 · 블러드스틸 야영지 요새 탑", mission: "쿠쿠새 알 부화", guide: "블러드스틸 야영지 요새 탑 안 비밀 공간에서 쿠쿠새 알 옆 탁자에 놓인 일지를 획득합니다. 회전하는 벽을 열어 안으로 들어가야 합니다." },
      keywords: ["도약 쿠쿠새", "브래디 구", "블러드스틸 야영지", "쿠쿠새 알", "부화", "Leaping Kuku Bird Research Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-octavius-research-log", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 일지",
      name: "옥타비우스의 연구 일지", description: "심연의 문을 열기 위해 위험한 에너지 실험을 거듭한 학자 옥타비우스의 기록입니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 연구소 도서관", mission: "자유 탐험", guide: "스콜라스톤 연구소 본관의 아래층 도서관으로 내려가 중앙 홀에서 이어지는 탁자를 살펴봅니다. 옥타비우스의 연구 일지를 회수합니다." },
      keywords: ["옥타비우스", "스콜라스톤 연구소", "심연", "에너지 실험", "연구 일지", "Octavius's Research Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-vordis-research-log", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 일지",
      name: "보르디스의 연구 일지", description: "파이웰 곳곳에서 발견된 워커와 유적 봉쇄에 관한 연구 기록입니다.",
      acquisition: { location: "헤르난드 · 카론소 호수 인근", mission: "자유 탐험", guide: "카론소 호수 주변 길가의 구조물을 조사해 보르디스의 연구 일지를 찾습니다." },
      keywords: ["보르디스", "카론소 호수", "워커", "유적", "연구 일지", "Vordis Research Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-letter-to-younger-brother", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "동생에게 보내는 편지", description: "눈보라 속에서 숨진 병사가 동생에게 남긴 마지막 편지입니다.",
      acquisition: { location: "헤르난드 북부 · 왕의 안식처 동굴", mission: "자유 탐험", guide: "왕의 안식처 동굴 안쪽에서 해골 옆 바닥에 놓인 편지를 회수합니다." },
      keywords: ["왕의 안식처 동굴", "병사", "동생", "눈보라", "유품", "Letter to Younger Brother"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-letter-from-scholastone-institute", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "스콜라스톤 연구소의 편지", description: "스콜라스톤 연구소에서 보낸 편지로, 연구소의 학술 기록과 연구 활동에 관한 내용을 담고 있습니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 연구소 도서관", mission: "자유 탐험", guide: "스콜라스톤 연구소 도서관 입구로 들어가 왼편 첫 번째 탁자를 살펴봅니다." },
      keywords: ["스콜라스톤 연구소", "도서관", "학술 기록", "연구 편지", "헤르난드", "Letter from Scholastone Institute"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-propellant-research-records", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 기록",
      name: "추진제 연구 기록", description: "스콜라스톤 연구소에서 진행한 추진제 연구를 기록한 문서입니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 연구소 본관 2층", mission: "자유 탐험", guide: "스콜라스톤 연구소 본관 2층의 학술 기록·기술 연구 구역을 살펴보고 추진제 연구 기록을 찾습니다. 야외 기록 보관소가 아니라 본관 내부에 있습니다." },
      keywords: ["스콜라스톤 연구소", "본관 2층", "추진제", "기술 연구", "학술 기록", "Propellant Research Records"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-report-on-beighen", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보고서",
      name: "베이헨 보고서", description: "파이룬의 정보원이 전한 베이헨 정세와 배신의 단서를 담은 보고서입니다.",
      acquisition: { location: "헤르난드 남부 · 불탄 사당", mission: "배신의 잿더미", guide: "7장 '배신의 잿더미'에서 불탄 사당의 습격자들을 물리친 뒤, 사당 앞 용 머리 우편함에서 편지를 꺼내 읽습니다." },
      keywords: ["베이헨", "불탄 사당", "배신의 잿더미", "파이룬", "정보원", "Report on Beighen"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-map-left-at-torchlight-beacon", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "단서 지도",
      name: "횃불빛 봉화대에 남겨진 지도", description: "세르키스 가문의 인장을 훔친 도둑이 남긴 첫 번째 단서입니다.",
      acquisition: { location: "헤르난드 · 횃불빛 봉화대 꼭대기", mission: "도둑의 흔적", guide: "봉화대 꼭대기까지 올라가 횃불 옆 바닥의 작은 상자를 열어 지도를 획득합니다. 지도를 읽으면 다음 흔적의 위치가 드러납니다." },
      keywords: ["횃불빛 봉화대", "세르키스 가문", "가문의 인장", "도둑의 흔적", "지도", "A Map Left at the Torchlight Beacon"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-left-arm-of-betrayal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "배신의 왼팔", description: "베이헨의 배신과 외팔 사내의 이야기를 전하는 설화집입니다.",
      acquisition: { location: "파이룬 · 베이헨 남쪽 목조 다리", mission: "자유 탐험", guide: "베이헨 남쪽 목조 다리에서 남쪽 길가에 놓인 탁자를 살펴보고 책을 획득합니다." },
      keywords: ["베이헨", "파이룬", "외팔 사내", "배신", "설화집", "The Left Arm of Betrayal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-orphaned-crow", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "고아 까마귀의 이야기", description: "검은 마녀의 아들이 되기를 바랐던 아이의 비극을 기록한 설화집입니다.",
      acquisition: { location: "데메니스 서부 · 고아원 돌담 밖의 집", mission: "자유 탐험", guide: "서부 데메니스 교회 북쪽의 고아원을 찾아 돌담 바로 바깥에 있는 집 안에서 책을 찾습니다." },
      keywords: ["고아원", "검은 마녀", "데메니스", "까마귀", "설화집", "Tale of the Orphaned Crow"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-the-forbidden-gateway", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "금단의 관문", description: "스콜라스톤의 금단의 지식과 심연에 얽힌 이야기를 담은 설화집입니다.",
      acquisition: { location: "헤르난드 · 카론소 장비 상점", mission: "자유 탐험", guide: "카론소 마을의 장비 상점 안을 살펴보고 책을 획득합니다." },
      keywords: ["카론소", "장비 상점", "스콜라스톤", "심연", "설화집", "The Forbidden Gateway"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tarnished-shield-of-silver", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "은빛 방패의 퇴색한 이야기", description: "칼파데 숲 야영지에서 발견할 수 있는 은빛 방패에 관한 설화집입니다.",
      acquisition: { location: "헤르난드 · 칼파데 숲 야영지", mission: "자유 탐험", guide: "칼파데 숲 야영지를 수색해 책을 찾습니다. 해당 설화집의 지도 기록은 야영지로 표시됩니다." },
      keywords: ["칼파데 숲", "야영지", "은빛 방패", "설화집", "수집 기록", "The Tarnished Shield of Silver"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-defeated-ancients", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "패배한 고대의 이야기", description: "베이헨에서 전해지는 고대의 패배와 그 흔적에 관한 설화집입니다.",
      acquisition: { location: "파이룬 · 베이헨 마을", mission: "자유 탐험", guide: "베이헨 마을 안쪽의 집으로 들어가 트리스탄이 있는 위층 방의 탁자에서 책을 찾습니다." },
      keywords: ["베이헨", "파이룬", "고대", "트리스탄", "설화집", "Tale of the Defeated Ancients"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-legendary-wolf-storybook", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "전설의 늑대 이야기책", description: "전설의 늑대와 어린아이에 얽힌 이야기를 담은 책입니다.",
      acquisition: { location: "헤르난드 북쪽 · 그림자 속삭임 동굴", mission: "은둔 마녀", guide: "실비아가 머무는 동굴 안쪽을 살펴봅니다. 실비아 뒤편의 책장에서 이야기책을 획득합니다." },
      keywords: ["그림자 속삭임 동굴", "실비아", "전설의 늑대", "은둔 마녀", "이야기책", "Legendary Wolf Storybook"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-wish-eater", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "소원 포식자의 이야기", description: "사람들의 소원과 욕망을 흡수하며 자라난 그림자에 관한 설화입니다.",
      acquisition: { location: "파이룬 · 파이룬 마을", mission: "자유 탐험", guide: "마을 선술집 서쪽에 있는 집을 찾아 내부의 책을 확인합니다." },
      keywords: ["파이룬 마을", "소원", "욕망", "그림자", "설화집", "Tale of the Wish-Eater"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-gilded-hoarder", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "황금 수집가의 이야기", description: "황금과 재물을 좇는 인물의 이야기를 담은 설화집입니다.",
      acquisition: { location: "크림슨 데저트 · 나하브 마을", mission: "자유 탐험", guide: "나하브 마을의 집 안을 살펴보고 책을 획득합니다." },
      keywords: ["나하브", "타슈칼프", "황금", "수집가", "설화집", "Tale of the Gilded Hoarder"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-emperor-of-sand-and-stone", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "모래와 돌의 황제", description: "크림슨 데저트의 황제와 사막의 전설을 다룬 이야기책입니다.",
      acquisition: { location: "크림슨 데저트 · 타슈칼프 종탑 인근", mission: "자유 탐험", guide: "타슈칼프의 종탑 주변을 살펴보고 종탑 옆 작은 건물 안에서 책을 찾습니다." },
      keywords: ["타슈칼프", "종탑", "크림슨 데저트", "황제", "설화집", "The Emperor of Sand and Stone"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-carrion-king", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "썩은 고기 왕의 이야기", description: "카리온 킹 스케발드의 전설을 담은 이야기책입니다.",
      acquisition: { location: "크림슨 데저트 · 하이에나 소굴 남동쪽 외곽", mission: "자유 탐험", guide: "하이에나 소굴 남동쪽 들판 가장자리의 집을 찾아 내부에서 책을 획득합니다." },
      keywords: ["스케발드", "카리온 킹", "하이에나 소굴", "남동쪽 들판", "설화집", "Tale of the Carrion King"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-calf-that-cleaved-horns", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "뿔을 쪼갠 송아지", description: "빛나는 물체를 얻은 헤르난드의 아이가 바람으로 황소의 뿔을 가르며 혼스플리터라 불리게 된 이야기입니다.",
      acquisition: { location: "헤르난드 · 블룸우드 목장", mission: "자유 탐험", guide: "블룸우드 목장을 둘러보며 책을 찾습니다. 목장 내 수집 기록 위치에 놓여 있습니다." },
      keywords: ["블룸우드 목장", "헤르난드", "혼스플리터", "황소의 뿔", "빛나는 물체", "The Calf That Cleaved Horns"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tales-of-the-renegade-bear", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "변절한 곰의 이야기", description: "파이룬에 전해지는 곰과 그에 얽힌 이야기를 담은 설화집입니다.",
      acquisition: { location: "파이룬 · 스빈홀트 목장", mission: "자유 탐험", guide: "스빈홀트 목장의 주택과 주변을 조사해 책을 찾습니다." },
      keywords: ["스빈홀트 목장", "파이룬", "곰", "설화집", "수집 기록", "Tales of the Renegade Bear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-the-dukes-bloodhound", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "공작의 사냥개", description: "권력을 좇던 한 남자가 감찰 조직을 공작의 사냥개로 바꾸고 정적들을 탄압한 이야기를 기록한 책입니다.",
      acquisition: { location: "데메니스 · 브룩필드 시장", mission: "자유 탐험", guide: "브룩필드 시장의 건물과 책장을 살펴보고 설화집을 획득합니다." },
      keywords: ["브룩필드 시장", "공작", "감찰 조직", "정적", "설화집", "The Duke's Bloodhound"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-pyromancer", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "화염술사의 이야기", description: "상단과 마을을 불태우던 화염술사가 현자에게 봉인된 이야기를 담은 책입니다.",
      acquisition: { location: "크림슨 데저트 · 칼레도라 마을", mission: "자유 탐험", guide: "칼레도라의 염색 공방이 있는 마을을 살펴보고 설화집을 찾습니다." },
      keywords: ["칼레도라", "염색 공방", "화염술사", "봉인", "설화집", "Tale of the Pyromancer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fort-askelund-slavers-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "아스켈룬드 요새 노예상의 일지", description: "아스켈룬드 요새에서 발견되는 노예상의 기록입니다.",
      acquisition: { location: "파이룬 · 아스켈룬드 요새", mission: "자유 탐험", guide: "아스켈룬드 요새를 수색해 노예상의 일지를 회수합니다. 요새 내 문서 수집품으로 등록됩니다." },
      keywords: ["아스켈룬드 요새", "파이룬", "노예상", "일지", "문서", "Fort Askelund Slaver's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fort-askelund-tribal-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "아스켈룬드 부족 일지", description: "아스켈룬드 요새와 관련된 부족의 기록입니다.",
      acquisition: { location: "파이룬 · 아스켈룬드 요새", mission: "자유 탐험", guide: "요새 안을 살펴보고 부족 일지를 찾습니다. 아스켈룬드 요새에서 수집할 수 있는 기록입니다." },
      keywords: ["아스켈룬드 요새", "파이룬", "부족", "요새 기록", "일지", "Fort Askelund Tribal Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-humans-held-captive-wolf-trackers", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기록 문서",
      name: "늑대 추적자에게 붙잡힌 사람들", description: "늑대 추적자들에게 붙잡힌 사람이 희생 의식과 광신도들의 행태를 기록한 문서입니다.",
      acquisition: { location: "헤르난드 · 엘더트리", mission: "얼어붙은 엘더트리", guide: "엘더트리 밑동의 제단 주변을 살펴보고 늑대 추적자에게 붙잡힌 사람들의 기록을 찾습니다." },
      keywords: ["엘더트리", "늑대 추적자", "기아스", "그웬", "희생 의식", "Humans Held Captive by the Wolf Trackers"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pailune-travelog", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "여행 기록",
      name: "파이룬 여행기", description: "파이룬 지역을 오간 여행자의 기록입니다.",
      acquisition: { location: "파이룬 · 파이룬 시내", mission: "자유 탐험", guide: "파이룬 선술집 동쪽에 있는 집 안을 살펴보고 여행기를 찾습니다." },
      keywords: ["파이룬 시내", "선술집", "여행 기록", "파이룬", "탐험", "Pailune Travelog"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fort-askelund-written-judgment", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "재판 기록",
      name: "아스켈룬드 요새의 판결문", description: "동족을 노예로 팔아넘긴 피고인에게 부족 재판이 사형을 선고한 기록입니다.",
      acquisition: { location: "파이룬 · 아스켈룬드 요새", mission: "자유 탐험", guide: "아스켈룬드 요새 안에서 재판 문서를 찾아 회수합니다." },
      keywords: ["아스켈룬드 요새", "파이룬 재판", "반역", "인신매매", "사형 선고", "Fort Askelund Written Judgment"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-geomancer", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "지맥술사의 이야기", description: "파이룬의 지맥술사에 관한 이야기를 담은 설화집입니다.",
      acquisition: { location: "파이룬 · 비요른룬드 야영지", mission: "검은 곰의 발톱", guide: "비요른룬드 야영지를 찾아 야영지 안의 책을 확인합니다. 해당 지역에서 설화집을 획득할 수 있습니다." },
      keywords: ["비요른룬드 야영지", "파이룬", "지맥술사", "설화집", "검은 곰의 발톱", "Tale of the Geomancer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-sightless-apothecary", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "눈먼 약제사의 이야기", description: "고문으로 시력과 선량함을 잃은 약제사가 증오에 사로잡혀 만물을 지배할 영약을 연구하게 된 이야기입니다.",
      acquisition: { location: "파이룬 · 오덱 마을", mission: "자유 탐험", guide: "오덱 빠른 이동 지점에서 다리를 건너 물레방아를 지나 갈림길에서 좌회전합니다. 길 오른쪽 집 안에서 책을 찾습니다." },
      keywords: ["오덱", "약제사", "영약", "고문", "파이룬 설화", "Tale of the Sightless Apothecary"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-a-masters-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "사제의 일지",
      name: "사제의 일지", description: "교회 지하에 노예들을 숨겨 도운 사제가 남긴 기록입니다.",
      acquisition: { location: "헤르난드 · 폐허가 된 예배당", mission: "피투성이 성소", guide: "폐허가 된 예배당에서 시즐렉을 처치하고 성소를 정리하는 의뢰를 완료하면 지식 기록으로 획득합니다." },
      keywords: ["폐허가 된 예배당", "피투성이 성소", "사제", "노예 은신처", "시즐렉", "A Master's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beighen-diary", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "베이겐에서 발견한 일지", description: "파이룬에서 도망친 주민들이 붙잡혀 끌려간 사건과 마을의 상황을 기록한 일지입니다.",
      acquisition: { location: "파이룬 · 베이겐", mission: "자유 탐험", guide: "베이겐 마을의 집 안을 살펴보고 일지를 찾습니다." },
      keywords: ["베이겐", "파이룬", "푸른 송곳니", "도주민", "마을 기록", "Journal found in Beighen"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sebastians-journal-jackal-of-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "세바스찬의 일지",
      name: "세바스찬의 일지 — 파이룬의 자칼", description: "지도 제작자 세바스찬이 파이룬의 자칼에 관해 기록한 이야기입니다.",
      acquisition: { location: "파이룬 · 베이겐", mission: "자유 탐험", guide: "베이겐의 노점상 옆에 있는 집에 들어가 책장에 놓인 세바스찬의 일지를 찾습니다." },
      keywords: ["베이겐", "파이룬의 자칼", "세바스찬", "지도 제작자", "설화", "Sebastian's Journal – Jackal of Pailune"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-secret-book-of-unknown-source", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비밀 서적",
      name: "출처를 알 수 없는 비밀 서적", description: "출처가 밝혀지지 않은 여러 페이지의 비밀 서적입니다.",
      acquisition: { location: "헤르난드 · 잉크스워스 제본소", mission: "자유 탐험", guide: "제본소 노점상 오른쪽, 벽 쪽 책 더미에 놓인 책을 집습니다. 특별한 능력이나 아이템은 필요하지 않습니다." },
      keywords: ["잉크스워스 제본소", "헤르난드", "노점상", "책 더미", "비밀 서적", "Secret Book of Unknown Source"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-legendary-ship-hunt", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "항해 기록",
      name: "전설의 배 사냥", description: "동방의 전설적인 함선과 흩어진 설계도 조각의 행방을 기록한 책입니다.",
      acquisition: { location: "사모라 섬 · 정상의 석조 사원", mission: "전설의 배 사냥", guide: "사모라 섬 정상 부근의 작은 석조 사원에서 책을 읽습니다. 이후 동방의 배 설계도 조각을 찾는 단서가 열립니다." },
      keywords: ["사모라 섬", "전설의 배", "설계도 조각", "동방의 배", "항해", "Legendary Ship Hunt"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-the-ship-of-the-east", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "동방의 배", description: "유령선 무리와 맞서 싸운 동방의 거대한 군함에 관한 바다의 전설입니다.",
      acquisition: { location: "사모라 섬 · 정상의 석조 사원", mission: "전설의 배 사냥", guide: "사모라 섬 정상의 석조 사원 안에서 전설의 배 사냥 기록과 함께 책을 찾습니다." },
      keywords: ["사모라 섬", "유령선", "동방의 군함", "바다의 전설", "전설의 배 사냥", "The Ship of the East"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-great-serpent", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "거대한 뱀의 이야기", description: "바다의 고대 신전과 거대한 뱀에 얽힌 이야기를 담은 책입니다.",
      acquisition: { location: "파그마 제도 · 수중 신전", mission: "고대 신전", guide: "파그마 제도 남서쪽 바닷속 신전으로 들어가 유물을 회수한 뒤, 유물 뒤편 바닥에서 책을 찾습니다." },
      keywords: ["파그마 제도", "수중 신전", "고대 뱀", "유물", "Charting the Unknown", "Tale of the Great Serpent"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-witchs-runt", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "마녀의 버림받은 아이 이야기", description: "검은 마녀에게 버림받은 사냥꾼이 늑대 추적자의 우두머리로 성장한 이야기입니다.",
      acquisition: { location: "헤르난드 · 로우홀드", mission: "자유 탐험", guide: "엘더트리 주변의 요새 로우홀드를 수색해 설화집을 찾습니다. 해당 지역의 수집품으로 등록되어 있습니다." },
      keywords: ["로우홀드", "검은 마녀", "늑대 추적자", "사냥꾼", "엘더트리", "Tale of the Witch's Runt"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-insatiable-hound", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "탐욕스러운 사냥개의 이야기", description: "목동에게 학대받던 들개가 빛나는 돌조각을 삼킨 뒤 사람의 모습을 흉내 내며 북쪽 요새를 장악한 이야기입니다.",
      acquisition: { location: "데메니스 · 세니아", mission: "자유 탐험", guide: "세니아 지역의 책 수집 위치를 찾아 설화집을 획득합니다. 지도 데이터에서 세니아 내 발견 지점이 확인됩니다." },
      keywords: ["세니아", "목장", "북쪽 요새", "들개", "빛나는 돌조각", "Tale of the Insatiable Hound"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tale-of-the-restless-master", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "안식하지 못하는 스승의 이야기", description: "노예를 해방하고 굶주린 이들을 도운 수도자가 제자의 배신으로 누명을 쓰고 죽임당한 이야기입니다.",
      acquisition: { location: "헤르난드 · 폐허가 된 예배당", mission: "자유 탐험", guide: "폐허가 된 예배당 안을 조사해 책을 찾습니다. 이 설화는 그곳에 살았던 수도자와 제자의 사건을 다룹니다." },
      keywords: ["폐허가 된 예배당", "수도자", "노예 해방", "제자의 배신", "시즐렉", "Tale of the Restless Master"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-eternal-reign-of-winter", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "겨울의 영원한 통치", description: "나라를 버리고 달아나다 아르젠트 봉우리에서 얼어 죽은 왕이 망령이 되어 지나가는 여행자들을 신하로 삼는 이야기입니다.",
      acquisition: { location: "헤르난드 · 아르젠트 봉우리 경비 초소", mission: "자유 탐험", guide: "아르젠트 봉우리의 경비 초소 또는 전초기지를 살펴보고 설화집을 찾습니다." },
      keywords: ["아르젠트 봉우리", "경비 초소", "망령 왕", "겨울", "설화집", "The Eternal Reign of Winter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-a-sailors-voyage-log", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "항해 일지",
      name: "선원의 항해 일지", description: "안개 속에서 나타난 해적들에게 습격당한 선박의 선원이 남긴 기록입니다.",
      acquisition: { location: "벨루아", mission: "자유 탐험", guide: "벨루아 마을을 살펴보고 선원의 항해 일지를 찾습니다. 해당 지역의 수집품으로 등록되어 있습니다." },
      keywords: ["벨루아", "항해 일지", "안개", "해적", "물고기 머리 장비", "A Sailor's Voyage Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-trove-of-wisdom-scholastone", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "지혜의 서적",
      name: "스콜라스톤 지혜의 보고", description: "스콜라스톤의 지식과 학문을 담은 책입니다.",
      acquisition: { location: "헤르난드 · 헤르난드 성", mission: "자유 탐험", guide: "헤르난드 성 내부를 조사해 책을 찾습니다. 성 내 수집품으로 등록되어 있습니다." },
      keywords: ["헤르난드 성", "스콜라스톤", "지혜", "학문", "책 수집", "Trove of Wisdom, Scholastone"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-journal-on-treating-lunatics", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "치료 기록",
      name: "광인 치료 일지", description: "성 할시우스 치유원에서 광인을 치료한 기록과 관련된 메모를 담은 일지입니다.",
      acquisition: { location: "헤르난드 · 성 할시우스 치유원", mission: "자유 탐험", guide: "치유원 내부를 조사해 일지를 찾습니다. 출입이 제한된 구역이므로 변장이나 방문증 등 잠입 수단이 필요할 수 있습니다." },
      keywords: ["성 할시우스 치유원", "헤르난드", "치료 기록", "광인", "잠입", "Journal on Treating Lunatics"], rarity: "common", art: "assets/sprites/no-image-256.png"
    }
  ,
    {
      id: "crimson-teachings-jijeong-upright-mind", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비문",
      name: "지제정의 가르침: 올바른 마음", description: "지제정 사원의 가르침을 새긴 묘비 비문입니다. 올바른 마음가짐을 주제로 합니다.",
      acquisition: { location: "데메니스 · 지제정 사원 외부 묘비", mission: "기록 수집", guide: "사원 바깥 묘비를 살펴보고 비문을 확인합니다." },
      keywords: ["지제정 사원", "묘비", "비문", "올바른 마음", "Teachings of Jijeong Temple"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-teachings-jijeong-master-breathing", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비문",
      name: "지제정의 가르침: 호흡의 수련", description: "지제정 사원의 가르침을 새긴 묘비 비문입니다. 호흡을 익히는 수련을 다룹니다.",
      acquisition: { location: "데메니스 · 지제정 사원 외부 묘비", mission: "기록 수집", guide: "사원 바깥 묘비를 살펴보고 비문을 확인합니다." },
      keywords: ["지제정 사원", "묘비", "비문", "호흡", "Teachings of Jijeong Temple"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-teachings-jijeong-flexibility", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비문",
      name: "지제정의 가르침: 유연성의 힘", description: "지제정 사원의 가르침을 새긴 묘비 비문입니다. 유연성의 힘을 주제로 합니다.",
      acquisition: { location: "데메니스 · 지제정 사원 외부 묘비", mission: "기록 수집", guide: "사원 바깥 묘비를 살펴보고 비문을 확인합니다." },
      keywords: ["지제정 사원", "묘비", "비문", "유연성", "Teachings of Jijeong Temple"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-teachings-jijeong-inner-peace", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비문",
      name: "지제정의 가르침: 내면의 평화", description: "지제정 사원의 가르침을 새긴 묘비 비문입니다. 내면의 평화를 주제로 합니다.",
      acquisition: { location: "데메니스 · 지제정 사원 외부 묘비", mission: "기록 수집", guide: "사원 바깥 묘비를 살펴보고 비문을 확인합니다." },
      keywords: ["지제정 사원", "묘비", "비문", "내면의 평화", "Teachings of Jijeong Temple"], rarity: "common", art: "assets/sprites/no-image-256.png"
    }
,
    {
      id: "crimson-ritual-to-awaken-the-eldertree", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비문",
      name: "엘더트리 각성 의식", description: "제단에 피를 바쳐 엘더트리를 깨우고 고대의 힘을 얻는 의식을 기록한 비문입니다.",
      acquisition: { location: "헤르난드 · 엘더트리 연구 기지 묘비", mission: "기록 수집", guide: "엘더트리 연구 기지의 묘비를 조사해 비문 기록을 확인합니다." },
      keywords: ["엘더트리", "연구 기지", "묘비", "각성 의식", "Ritual to Awaken the Eldertree"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-writing-of-resentment", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비문",
      name: "원한의 기록", description: "데메니스 서부 교회 묘비에 새겨진 원한에 관한 비문입니다.",
      acquisition: { location: "데메니스 · 서부 교회 묘비", mission: "기록 수집", guide: "서부 교회 구석의 벽돌로 둘러싸인 묘비를 조사합니다." },
      keywords: ["데메니스", "서부 교회", "묘비", "비문", "Writing of Resentment"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-scholastone-celestial-telescope", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "스콜라스톤 천체 망원경", description: "스콜라스톤의 천체 망원경에 얽힌 과거의 장면을 보여주는 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 아카이브 테라스", mission: "기억 조각 수집", guide: "테라스의 큰 망원경 옆, 계단 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["스콜라스톤", "천체 망원경", "테라스", "랜턴", "기억 조각", "Scholastone Celestial Telescope"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-eldertree-research-camp-memory", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "엘더트리 연구 캠프", description: "엘더트리 연구 캠프에서 조사관들이 탐사를 준비하던 순간을 담은 기억 조각입니다.",
      acquisition: { location: "데메니스 · 엘더트리 연구 캠프", mission: "기억 조각 수집", guide: "캠프 안의 상자와 책 더미 근처를 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "엘더트리", "연구 캠프", "조사관", "랜턴", "Eldertree Research Camp"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-archive-entry-100", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 100", description: "아카이브 기록의 기억을 담은 기억 조각입니다.",
      acquisition: { location: "데메니스 · 지제정 사원", mission: "기억 조각 수집", guide: "지제정 사원 주변에서 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["지제정 사원", "아카이브", "기록 100", "기억 조각", "Archive Entry #100"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-archive-entry-7", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 7", description: "아카이브 기록의 기억을 담은 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 윈클리프 지도 제작소", mission: "기억 조각 수집", guide: "지도 제작소 안을 조사하고 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["윈클리프 지도 제작소", "헤르난드", "아카이브", "기록 7", "기억 조각", "Archive Entry #7"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-archive-entry-62", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 62", description: "아카이브 기록의 기억을 담은 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 호엔마크 유적", mission: "기억 조각 수집", guide: "벨로스의 전리품으로 이어지는 계단 가까이에서, 얼음 위에 서지 말고 랜턴으로 흔적을 찾습니다." },
      keywords: ["호엔마크 유적", "벨로스", "계단", "아카이브", "기억 조각", "Archive Entry #62"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-archive-entry-46", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 46", description: "아카이브 기록의 기억을 담은 기억 조각입니다.",
      acquisition: { location: "파이룬 · 동쪽 성문", mission: "기억 조각 수집", guide: "동쪽 성문 근처 불타는 수레 주변을 랜턴으로 비춰 흔적을 찾습니다." },
      keywords: ["파이룬 동쪽 성문", "불타는 수레", "아카이브", "기억 조각", "Archive Entry #46"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-archive-entry-53", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 53", description: "프라이스 왕자의 데메니스 탈환 계획이 실패했음을 기록한 기억 조각입니다.",
      acquisition: { location: "데메니스 · 데메니스 성 왕좌실", mission: "기억 조각 수집", guide: "성 안의 왕좌실에서 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["데메니스 성", "왕좌실", "프라이스 왕자", "아카이브 기록", "Archive Entry #53"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-archive-entry-61", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 61", description: "아카이브 기록의 기억을 담은 기억 조각입니다.",
      acquisition: { location: "파이룬 · 스빈홀트 목장", mission: "기억 조각 수집", guide: "스빈홀트 목장 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["파이룬", "스빈홀트 목장", "아카이브", "기록 61", "기억 조각", "Archive Entry #61"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-warning-for-merchant-guild", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "상인 조합 경고문", description: "상인 조합을 향한 경고 내용을 담은 문서입니다.",
      acquisition: { location: "크림슨 데저트 · 하울샌즈 야영지 남서쪽 부서진 수레", mission: "파벌 의뢰 기록", guide: "야영지 바깥 남서쪽의 작은 부서진 수레 주변을 조사해 문서를 찾습니다." },
      keywords: ["하울샌즈 야영지", "부서진 수레", "상인 조합", "경고문", "Warning for the Merchant Guild"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hyena-den-reclamation-report", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의뢰 보고서",
      name: "하이에나 소굴 탈환 보고서", description: "하이에나 소굴 탈환과 관련된 보고서입니다.",
      acquisition: { location: "크림슨 데저트 · 하울샌즈 야영지 동굴", mission: "크림슨 데저트 파벌 의뢰", guide: "하울샌즈 야영지의 동굴을 살펴보고 보고서를 찾습니다." },
      keywords: ["하울샌즈 야영지", "동굴", "하이에나 소굴", "탈환 보고서", "Hyena Den Reclamation Report"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-seizure-notice-silvermoon", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "압류 통지서", description: "데메니스 국세청이 압류 재산에 붙인 통지서입니다.",
      acquisition: { location: "데메니스 항구 · 실버문 교역소 인근 도로", mission: "자유 탐험", guide: "교역소 옆 도로의 부서진 수레 주변을 살펴 문서를 찾습니다." },
      keywords: ["실버문 교역소", "데메니스 국세청", "압류", "부서진 수레", "Seizure Notice"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-notice-of-arrears-silvermoon", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "체납 통지서", description: "세금과 부담금을 내지 못한 이들에게 체납액과 압류 대상 재산을 알리는 통지서입니다.",
      acquisition: { location: "데메니스 항구 · 실버문 교역소 인근 도로", mission: "자유 탐험", guide: "교역소 옆 도로의 부서진 수레 주변을 살펴 문서를 찾습니다." },
      keywords: ["실버문 교역소", "체납 세금", "압류", "부서진 수레", "Notice of Arrears"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tax-collection-ledger-silvermoon", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "장부",
      name: "세금 징수 장부", description: "세금 납부 여부와 징수 대상 재산을 기록한 장부입니다. 상당한 재산이 있는데도 징수 대상에서 제외된 이들이 기록되어 있습니다.",
      acquisition: { location: "데메니스 항구 · 실버문 교역소 인근 도로", mission: "자유 탐험", guide: "교역소 옆 도로의 부서진 수레 주변을 살펴 장부를 찾습니다." },
      keywords: ["실버문 교역소", "세금", "징수", "부서진 수레", "Tax Collection Ledger"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-discharge-order-velua", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "퇴역 명령서", description: "해군의 퇴역 명령을 기록한 문서입니다.",
      acquisition: { location: "베루아 만 · 정박한 선박의 보물 상자", mission: "자유 탐험", guide: "베루아 만에 정박한 배 안의 상자를 열어 문서를 찾습니다." },
      keywords: ["베루아 만", "선박", "상자", "해군", "퇴역", "Discharge Order"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-internal-naval-investigation-records", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "조사 기록",
      name: "해군 내부 조사 기록", description: "전직 해군 장교 크로그의 혐의와 재조사 결과를 기록한 내부 조사 종결 보고서입니다.",
      acquisition: { location: "베루아 만 · 정박한 선박의 보물 상자", mission: "자유 탐험", guide: "베루아 만에 정박한 배 안의 상자를 열어 조사 기록을 찾습니다." },
      keywords: ["베루아 만", "선박", "크로그", "해군 본부", "조사 보고서", "Internal Naval Investigation Records"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-research-log-living-subjects", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 기록",
      name: "생체 실험 연구 일지", description: "생체 실험 대상과 관련된 연구 내용을 기록한 문서입니다.",
      acquisition: { location: "데메니스 · 서부 궁정(마셜 저택)", mission: "자유 탐험", guide: "서부 궁정의 마셜 저택 내부를 조사해 문서를 찾습니다. 다른 기록물도 함께 놓여 있습니다." },
      keywords: ["서부 궁정", "마셜 저택", "연구 일지", "생체 실험", "Research Log on Living Subjects"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-orphanage-registry-western-court", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "등록부",
      name: "고아원 등록부", description: "고아원과 관련된 등록 기록을 담은 문서입니다.",
      acquisition: { location: "데메니스 · 서부 궁정(마셜 저택)", mission: "자유 탐험", guide: "서부 궁정의 마셜 저택 내부를 조사해 등록부를 찾습니다. 다른 기록물도 함께 놓여 있습니다." },
      keywords: ["서부 궁정", "마셜 저택", "고아원", "등록부", "Orphanage Registry"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-orc-technician-list", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기술자 명단",
      name: "오크 기술자 명단", description: "오크 기술자들과 관련된 명단 문서입니다.",
      acquisition: { location: "데메니스 · 포트 머스켓 지상층 측면 사무실", mission: "메인 퀘스트", guide: "요새 지상층의 측면 사무실을 조사해 문서를 찾습니다." },
      keywords: ["포트 머스켓", "지상층", "측면 사무실", "오크 기술자", "Orc Technician List"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ultimate-weapon-exterior-blueprint", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설계도",
      name: "궁극 병기 외부 설계도", description: "궁극 병기의 외부 구조를 그린 설계도입니다.",
      acquisition: { location: "데메니스 · 포트 머스켓 2층", mission: "메인 퀘스트", guide: "요새 2층의 문서가 모여 있는 방을 조사합니다." },
      keywords: ["포트 머스켓", "2층", "궁극 병기", "외부 설계도", "Ultimate Weapon Exterior Blueprint"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-righteous-inquisitors-letter-fort-musket", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "서신",
      name: "정의로운 심문관의 편지", description: "정의로운 심문관이 남긴 편지입니다.",
      acquisition: { location: "데메니스 · 포트 머스켓 2층", mission: "메인 퀘스트", guide: "요새 2층의 문서가 모여 있는 방을 조사합니다." },
      keywords: ["포트 머스켓", "2층", "심문관", "편지", "Righteous Inquisitor's Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ultimate-weapon-interior-blueprint", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설계도",
      name: "궁극 병기 내부 설계도", description: "궁극 병기의 내부 구조를 그린 설계도입니다.",
      acquisition: { location: "데메니스 · 포트 머스켓 2층", mission: "메인 퀘스트", guide: "요새 2층의 문서가 모여 있는 방을 조사합니다." },
      keywords: ["포트 머스켓", "2층", "궁극 병기", "내부 설계도", "Ultimate Weapon Interior Blueprint"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },    {
      id: "crimson-archive-entry-3", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 3", description: "데메니스 머스켓 인근에서 감지한 움브라의 힘을 막을 존재를 찾기 위해 파이룬을 주목하자는 기록을 담은 기억 조각입니다.",
      acquisition: { location: "파이룬 · 도시 은행 맞은편 아비스 넥서스", mission: "기억 조각 수집", guide: "파이룬 도시 은행 맞은편의 빠른 이동 지점 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["파이룬", "은행", "아비스 넥서스", "움브라", "기억 조각", "Archive Entry #3"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marni-skills-from-marshell", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기술 매뉴얼",
      name: "마셜이 전한 마르니의 기술", description: "마르니의 기계식 관람차와 회전목마의 설치 절차와 작동 원리를 기록한 기술 매뉴얼입니다.",
      acquisition: { location: "데메니스 · 서커스단 빨강·하양 천막", mission: "자유 탐험", guide: "서커스 구역의 빨강과 하양이 섞인 천막 안을 조사해 문서를 찾습니다." },
      keywords: ["마르니", "마셜", "서커스", "관람차", "회전목마", "Marni's Skills from Marshell"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-research-report", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 기록",
      name: "연구 보고서", description: "요새 건설에 필요한 운송 장치와 반물질 저장, 압축 공기 발사 기술을 정리한 스콜라스톤의 연구 자료입니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 도서관 2층", mission: "자유 탐험", guide: "도서관 위층으로 올라가 오른쪽 첫 번째 책장을 조사합니다." },
      keywords: ["스콜라스톤", "도서관", "요새 건설", "반물질", "발사 기술", "Research Report"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sebastian-journal-wildlife-park", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "세바스찬의 일지 - 데메니스 야생동물 공원의 관리인", description: "데메니스 야생동물 공원에서 죄인을 사냥하는 처형자와 귀족들의 잔혹한 구경거리를 기록한 세바스찬의 일지입니다.",
      acquisition: { location: "데메니스 · 야생동물 공원 동쪽 오솔길 끝", mission: "자유 탐험", guide: "동쪽 오솔길 끝의 목조 건물 안을 살펴 일지를 찾습니다." },
      keywords: ["데메니스", "야생동물 공원", "세바스찬", "관리인", "처형자", "Sebastian's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-letter-tributes-gregor", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "그레고르에게 바치는 공물에 관한 편지", description: "그레고르에게 바치는 공물과 관련된 데메니스의 기록 문서입니다.",
      acquisition: { location: "데메니스 · 포트 아이언클래드", mission: "자유 탐험", guide: "포트 아이언클래드의 문서와 기록물을 살펴 편지를 찾습니다." },
      keywords: ["데메니스", "포트 아이언클래드", "그레고르", "공물", "편지", "Letter Regarding Tributes to Gregor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-records-tributes-gregor", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기록 문서",
      name: "그레고르 공물 기록", description: "그레고르에게 전달된 공물 내역을 기록한 데메니스 문서입니다.",
      acquisition: { location: "데메니스 · 포트 아이언클래드", mission: "자유 탐험", guide: "포트 아이언클래드에서 '그레고르에게 바치는 공물에 관한 편지'와 함께 기록물을 조사합니다." },
      keywords: ["데메니스", "포트 아이언클래드", "그레고르", "공물", "장부", "Records of Tributes to Gregor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sawed-off-horns", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "잘려나간 뿔", description: "데메니스 성에서 발견할 수 있는 뿔 장식 수집품입니다.",
      acquisition: { location: "데메니스 · 데메니스 성", mission: "자유 탐험", guide: "왕좌의 방 뒤편으로 이어지는 난간 층 중 두 번째 구역의 방을 조사합니다." },
      keywords: ["데메니스 성", "왕좌의 방", "뿔", "수집품", "Sawed-Off Horns"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-directive-of-the-order", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의뢰 기록",
      name: "교단의 지령", description: "아줌브라 교단이 내린 지령으로, 얼어붙은 영혼의 무덤에서 교단원을 통해 확인할 수 있습니다.",
      acquisition: { location: "파이룬 · 얼어붙은 영혼의 무덤", mission: "자유 탐험", guide: "무덤 안의 아줌브라 교단원을 처치하고 소지품을 확인합니다." },
      keywords: ["파이룬", "얼어붙은 영혼의 무덤", "아줌브라 교단", "교단원", "지령", "Directive of the Order"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-crosshatched-bell", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의뢰 기록",
      name: "십자무늬 종", description: "데메니스 재판소 안뜰에서 확인할 수 있는 의뢰 관련 기록입니다.",
      acquisition: { location: "데메니스 · 데메니스 재판소 안뜰", mission: "자유 탐험", guide: "재판소 안뜰을 조사해 종과 관련된 기록을 확인합니다." },
      keywords: ["데메니스", "재판소", "안뜰", "종", "의뢰 기록", "Crosshatched Bell"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-white-horn-blueprint", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설계도",
      name: "화이트 혼 설계도", description: "델레시아의 베누스 산 관문 진척 의뢰와 연결된 설계도입니다.",
      acquisition: { location: "델레시아 · 베누스 산 진척의 관문", mission: "진척의 관문", guide: "베누스 산의 진척의 관문 의뢰를 진행하며 설계도를 확인합니다." },
      keywords: ["델레시아", "베누스 산", "진척의 관문", "화이트 혼", "설계도", "White Horn Blueprint"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-heretical-warning-flyer", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "경고 전단",
      name: "이단 경고 전단", description: "이단과 금지된 지식에 관해 경고하는 교회 게시 문서입니다.",
      acquisition: { location: "헤르난드 · 헤르난드 교회", mission: "자유 탐험", guide: "교회 내부 설교단 앞 책상을 살펴 전단을 확인합니다." },
      keywords: ["헤르난드", "교회", "설교단", "이단", "경고 전단", "Beware of Heresy"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-latest-visione-advertisement", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "광고 포스터",
      name: "최신 비지오네 광고", description: "일상을 편리하게 만들어 줄 최신 비지오네를 소개하는 광고 포스터입니다.",
      acquisition: { location: "델레시아 · 델레시아 연구소", mission: "자유 탐험", guide: "연구소 건물 출입문 옆 외벽에 붙은 포스터를 조사합니다." },
      keywords: ["델레시아", "연구소", "비지오네", "광고", "포스터", "Latest Visione Advertisement"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marni-bio-capsule-design", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설계 문서",
      name: "마르니의 생체 캡슐 설계도", description: "마르니가 고안한 생체 캡슐의 설계를 담은 기술 문서입니다.",
      acquisition: { location: "델레시아 · 마르니의 집", mission: "자유 탐험", guide: "비지오네로 과거의 집에 진입한 뒤 2층 침실 책상 위를 조사합니다." },
      keywords: ["마르니", "생체 캡슐", "설계도", "과거의 집", "델레시아", "Marni's Bio-Capsule Design"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-notes-mechanicus-development", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 기록",
      name: "메카니쿠스 개발에 관한 기록", description: "마르니의 기계 장치 메카니쿠스 개발 과정을 적은 연구 기록입니다.",
      acquisition: { location: "델레시아 · 마르니의 집", mission: "자유 탐험", guide: "비지오네로 과거의 집에 진입한 뒤 2층 침실 책상 주변을 살펴봅니다." },
      keywords: ["마르니", "메카니쿠스", "개발 기록", "과거의 집", "델레시아", "Notes on Mechanicus's Development"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-walters-research-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 일지",
      name: "월터의 연구 일지", description: "워커를 본뜬 무기의 제작 과정과 납치된 학자·고블린, 인질에게서 얻은 동력원에 관한 기록입니다.",
      acquisition: { location: "헤르난드 · 포트 퍼윈", mission: "자유 탐험", guide: "포트 퍼윈을 수색해 연구 일지를 찾습니다." },
      keywords: ["헤르난드", "포트 퍼윈", "월터", "워커", "무기 제작", "Walter's Research Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-merricks-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "메릭의 일지", description: "메릭이 남긴 기록이 담긴 일지입니다.",
      acquisition: { location: "크림슨 데저트 · 타슈칼프", mission: "자유 탐험", guide: "주점과 은행 남쪽의 2층 건물에 들어가 책장을 살펴봅니다." },
      keywords: ["타슈칼프", "메릭", "2층 건물", "일지", "수집 기록", "Merrick's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-desert-travelog", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "여행 기록",
      name: "크림슨 데저트 여행기", description: "크림슨 데저트에 자리 잡은 집단과 그 기원, 거대한 병기 제작에 관한 현장 기록입니다.",
      acquisition: { location: "크림슨 데저트 · 타슈칼프", mission: "자유 탐험", guide: "메릭의 일지가 있는 건물 1층 책장을 조사합니다." },
      keywords: ["크림슨 데저트", "타슈칼프", "여행기", "고대 전쟁", "병기 제작", "Crimson Desert Travelog"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-flying-fortress-of-death", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "죽음의 비행 요새", description: "죽음의 비행 요새에 관한 이야기를 담은 책입니다.",
      acquisition: { location: "크림슨 데저트 · 팀버턴", mission: "자유 탐험", guide: "팀버턴의 주택 안을 살펴 책을 찾습니다." },
      keywords: ["팀버턴", "비행 요새", "설화집", "크림슨 데저트", "The Flying Fortress of Death"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-urdavah-mount-research-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "생태 연구 일지",
      name: "우르다바 탈것 연구 일지", description: "사막에서 길들일 수 있는 생물의 서식지와 습성, 먹이, 길들이는 방법을 정리한 연구서입니다.",
      acquisition: { location: "크림슨 데저트 · 우르다바 연구 주거지", mission: "자유 탐험", guide: "부엌에서 돌계단을 올라 침실 안 오른쪽 책장을 살펴봅니다." },
      keywords: ["우르다바", "탈것", "생태 연구", "길들이기", "연구 주거지", "Urdavah Mount Research Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-wings-of-virtue", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설화집",
      name: "미덕의 날개", description: "우르다바 사람들이 숭배하는 검은 용과, 용에게 선택받아 하늘을 함께 날 수 있는 자격에 관한 기록입니다.",
      acquisition: { location: "크림슨 데저트 · 우르다바", mission: "자유 탐험", guide: "주방·저장 공간에서 나무 계단을 올라 침실 책장을 조사합니다." },
      keywords: ["우르다바", "검은 용", "진실", "배려", "설화집", "Wings of Virtue"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-dusty-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "먼지 쌓인 일지", description: "월터 랜포드의 양자 입적 이후 가족 안에서 벌어진 변화와 그가 점점 폭력적으로 변해 간 과정을 기록한 일지입니다.",
      acquisition: { location: "헤르난드 · 워스파이크 요새", mission: "자유 탐험", guide: "요새 안을 수색해 먼지 쌓인 일지를 찾습니다." },
      keywords: ["헤르난드", "워스파이크 요새", "월터 랜포드", "가문", "일지", "Dusty Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-classified-investigation-records", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 기록",
      name: "기밀 조사 기록", description: "기밀 조사 내용을 담은 문서입니다.",
      acquisition: { location: "헤르난드 · 워스파이크 요새", mission: "자유 탐험", guide: "요새 안의 문서와 기록물을 살펴 기밀 조사 기록을 찾습니다." },
      keywords: ["헤르난드", "워스파이크 요새", "기밀", "조사", "기록 문서", "Classified Investigation Records"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sebastian-iron-gatekeeper-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "세바스찬의 일지",
      name: "세바스찬의 일지 - 마르니 연구소의 철문지기", description: "지도 제작자 세바스찬이 마르니 연구소의 철문지기에 관해 기록한 일지입니다.",
      acquisition: { location: "델레시아 · 팀버턴", mission: "자유 탐험", guide: "팀버턴의 마을 주택 안을 살펴 일지를 찾습니다." },
      keywords: ["델레시아", "팀버턴", "세바스찬", "마르니 연구소", "철문지기", "Sebastian's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tristans-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "트리스탄의 일지", description: "용의 저주를 피해 떠돌던 트리스탄이 안툼브라 교단의 힘을 받아들이기까지의 두려움과 결심을 기록한 일지입니다.",
      acquisition: { location: "데메니스 · 화염기사 성", mission: "자유 탐험", guide: "화염기사 성을 수색해 트리스탄의 일지를 찾습니다." },
      keywords: ["데메니스", "화염기사 성", "트리스탄", "용의 저주", "안툼브라 교단", "Tristan's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-family-crest-surcoat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의복 기념품",
      name: "가문 문장이 수놓인 서코트", description: "가문의 문장을 수놓은 겉옷 형태의 기념품입니다.",
      acquisition: { location: "데메니스 · 화염기사 성", mission: "자유 탐험", guide: "화염기사 성을 조사해 가문 문장이 수놓인 서코트를 찾습니다." },
      keywords: ["데메니스", "화염기사 성", "가문 문장", "서코트", "기념품", "A Surcoat Embroidered with a Family Crest"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marni-airship-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 일지",
      name: "마르니 비행선 일지", description: "마르니가 개발한 비행선과 비행 기술에 관한 연구 기록입니다.",
      acquisition: { location: "델레시아 · 항공 연구 기지", mission: "자유 탐험", guide: "항공 연구 기지를 수색해 비행선 관련 일지를 찾습니다." },
      keywords: ["델레시아", "항공 연구 기지", "마르니", "비행선", "연구 일지", "Marni Airship Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-renx-flight-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비행 기록",
      name: "REN-X 비행 일지", description: "REN-X의 비행과 운항에 관한 기록입니다.",
      acquisition: { location: "델레시아 · 항공 연구 기지", mission: "자유 탐험", guide: "항공 연구 기지 안에서 비행 기록을 찾습니다." },
      keywords: ["델레시아", "항공 연구 기지", "REN-X", "비행", "운항 기록", "REN-X Flight Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mechanics-grumblings-note", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "메모",
      name: "기계공의 불평 메모", description: "항공 연구 기지의 기계공이 남긴 불평과 작업 관련 메모입니다.",
      acquisition: { location: "델레시아 · 항공 연구 기지", mission: "자유 탐험", guide: "기지 내부 작업 공간을 살펴 메모를 찾습니다." },
      keywords: ["델레시아", "항공 연구 기지", "기계공", "작업 메모", "불평", "Note of a Mechanic's Grumblings"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-storm-crusher-blueprint", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설계도",
      name: "스톰 크러셔 설계도", description: "항공 연구 기지와 관련된 스톰 크러셔의 설계도입니다.",
      acquisition: { location: "델레시아 · 항공 연구 기지", mission: "자유 탐험", guide: "항공 연구 기지 안에서 설계도를 찾아 조사합니다." },
      keywords: ["델레시아", "항공 연구 기지", "스톰 크러셔", "기계 병기", "설계도", "Storm Crusher Blueprint"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hall-bio-capsule-design", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설계도",
      name: "H.A.L.L. 생체 캡슐 설계도", description: "H.A.L.L. 생체 캡슐의 설계를 담은 문서입니다.",
      acquisition: { location: "델레시아 · 마르니 연구소", mission: "자유 탐험", guide: "마르니 연구소를 수색해 설계도를 찾습니다." },
      keywords: ["델레시아", "마르니 연구소", "H.A.L.L.", "생체 캡슐", "설계도", "H.A.L.L. Bio-Capsule Design"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-thunder-crusher-blueprint", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설계도",
      name: "썬더 크러셔 설계도", description: "발베가드 주둔지의 전투 병기 썬더 크러셔와 관련된 설계도입니다.",
      acquisition: { location: "델레시아 · 발베가드 주둔지", mission: "자유 탐험", guide: "주둔지 입구를 지나 바로 보이는 책상 위를 조사합니다." },
      keywords: ["델레시아", "발베가드 주둔지", "썬더 크러셔", "기계 병기", "설계도", "Thunder Crusher Blueprint"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pailune-alliance-declaration", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "선언문",
      name: "파이룬 동맹 선언문", description: "파이룬과 관련된 동맹 선언을 기록한 문서입니다.",
      acquisition: { location: "데메니스 · 데메니스 성 상층", mission: "자유 탐험", guide: "과거 기억이 있는 상층의 방에서 보고서와 함께 놓인 탁자를 살펴봅니다." },
      keywords: ["데메니스 성", "파이룬", "동맹", "선언문", "기록 문서", "Pailune Alliance Declaration"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-gorthak-reconnaissance-report", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "정찰 보고서",
      name: "고르타크 정찰 보고서", description: "고르타크 일대의 정세를 살핀 정찰 보고서입니다.",
      acquisition: { location: "데메니스 · 데메니스 성 상층", mission: "자유 탐험", guide: "과거 기억이 있는 상층의 방에서 파이룬 동맹 선언문과 함께 놓인 탁자를 조사합니다." },
      keywords: ["데메니스 성", "고르타크", "정찰", "보고서", "파이룬", "Gorthak Reconnaissance Report"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-myurdins-letter-vatnholl", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "서신",
      name: "마이우르딘의 편지", description: "파이룬 정복과 아버지의 죽음, 귀족을 믿지 말라는 경고를 담은 마이우르딘의 서신입니다.",
      acquisition: { location: "파이룬 · 바트른홀 요새", mission: "자유 탐험", guide: "요새 안 책상 위에 놓인 편지를 조사합니다." },
      keywords: ["파이룬", "바트른홀 요새", "마이우르딘", "편지", "아버지", "Myurdin's Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sebastian-journal-ascended-jijeong", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "세바스찬의 일지",
      name: "세바스찬의 일지: 제종 사원의 승천자", description: "제종 사원의 승천자에 관한 내용을 담은 세바스찬의 일지입니다.",
      acquisition: { location: "파이룬 · 밀수꾼 부두", mission: "자유 탐험", guide: "밀수꾼 부두를 수색해 세바스찬의 일지를 찾습니다." },
      keywords: ["파이룬", "밀수꾼 부두", "세바스찬", "제종 사원", "승천자", "Sebastian's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-faded-deer-antler-crown", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "머리 장비",
      name: "빛바랜 사슴뿔 왕관", description: "정당한 왕의 귀환을 기다리는, 진품으로 전해지는 사슴뿔 왕관입니다.",
      acquisition: { location: "데메니스 · 빙무성 유적", mission: "하우스 세르키스 세력 임무", guide: "수사슴 군주와의 전투 장소에서 왕좌 뒤쪽을 살펴봅니다. 이미 보스를 처치했다면 유적 안쪽 벽의 벤치 주변을 확인합니다." },
      keywords: ["데메니스", "빙무성 유적", "수사슴 군주", "왕관", "머리 장비", "Faded Deer Antler"], rarity: "rare", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sebastian-journal-lightning-god-windsong", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "세바스찬의 일지",
      name: "세바스찬의 일지 — 윈드송 봉우리의 번개 신", description: "윈드송 봉우리를 지키는 번개의 신과, 도전자들에 의해 신의 분노가 깨어난 일을 기록한 세바스찬의 일지입니다.",
      acquisition: { location: "파이룬 · 스칼코브", mission: "자유 탐험", guide: "스칼코브 마을을 수색해 세바스찬의 일지를 찾습니다." },
      keywords: ["파이룬", "스칼코브", "윈드송 봉우리", "번개 신", "세바스찬", "Sebastian's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sebastian-journal-staglord-icemoor", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "세바스찬의 일지",
      name: "세바스찬의 일지 — 빙무성 유적의 수사슴 군주", description: "빙무성 유적을 자신의 왕국이라 부르며 백성의 귀환을 기다리는 수사슴 군주에 관한 이야기입니다.",
      acquisition: { location: "헤르난드 · 빙무성 유적", mission: "자유 탐험 · 하우스 세르키스 임무 지역", guide: "빙무성 유적을 탐색해 세바스찬의 일지를 찾습니다. 유적과 수사슴 군주에 관한 기록입니다." },
      keywords: ["헤르난드", "빙무성 유적", "수사슴 군주", "세바스찬", "왕국", "Sebastian's Journal – The Staglord of Icemoor Castle Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sebastian-journal-knight-of-fortune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "세바스찬의 일지",
      name: "세바스찬의 일지 — 붉은사막의 행운의 기사", description: "붉은사막에서 통행료와 귀중품을 빼앗는 황금 기사의 이야기를 담았습니다. 모든 것을 잃은 거물이 가족을 되찾기 위해 재물을 모은다는 기록입니다.",
      acquisition: { location: "붉은사막 · 아르코사", mission: "자유 탐험", guide: "아르코사 마을을 수색해 세바스찬의 일지를 찾습니다." },
      keywords: ["붉은사막", "아르코사", "황금 기사", "세바스찬", "가족", "Sebastian's Journal - The Crimson Desert's Knight of Fortune"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-chief-priest-journal-arcosa", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "일지",
      name: "대사제의 일지", description: "아르코사에서 발견되는 대사제의 기록입니다.",
      acquisition: { location: "붉은사막 · 아르코사", mission: "자유 탐험", guide: "아르코사 마을 안을 살펴 일지를 찾습니다." },
      keywords: ["붉은사막", "아르코사", "대사제", "일지", "Chief Priest's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-accessories-of-the-world-volume-1", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "제작 교본",
      name: "세계의 장신구 제1권", description: "장신구 제작을 전문으로 하는 대장장이가 제작법을 기록한 첫 번째 책입니다.",
      acquisition: { location: "붉은사막 · 아르코사", mission: "자유 탐험", guide: "아르코사에서 책을 찾아 읽습니다. 장신구 제작법을 배울 수 있는 교본입니다." },
      keywords: ["붉은사막", "아르코사", "장신구", "제작 교본", "대장장이", "Accessories of the World, Vol. I"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-priscus-arena-gravestone-inscription", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "묘비 비문",
      name: "진실의 울림 첨탑 묘비문", description: "프리스쿠스의 투기장 뒤쪽 돌판에 새겨진 이름과 경계에 관한 문구입니다.",
      acquisition: { location: "파이룬 서부 · 진실의 울림 첨탑 지하", mission: "첨탑 탐험 · 프리스쿠스 전투 지역", guide: "첨탑 아래 전투가 벌어지는 장소 뒤편 중앙의 묘비 또는 석판을 조사합니다." },
      keywords: ["파이룬", "진실의 울림 첨탑", "프리스쿠스", "묘비", "비문", "Do not cross the stones"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-myurdins-ring-ashclaw-keep", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "마이우르딘의 반지", description: "파이룬 북부의 검은 곰 요새에서 발견되는 마이우르딘의 반지입니다.",
      acquisition: { location: "파이룬 북부 · 애쉬클로 요새", mission: "메인 임무 · 귀향", guide: "애쉬클로 요새를 수색해 반지를 찾습니다. 해당 요새는 마이우르딘의 거점입니다." },
      keywords: ["파이룬", "애쉬클로 요새", "마이우르딘", "반지", "검은 곰", "Myurdin's Ring"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-one-handed-weapons-world-volume-2", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "제작 교본",
      name: "세계의 한손 무기 제2권", description: "한손 무기의 제작법을 담은 두 번째 교본입니다.",
      acquisition: { location: "파이룬 북부 · 애쉬클로 요새", mission: "자유 탐험", guide: "요새 지하 동굴 입구에 이르기 전 1층을 살펴 교본을 찾습니다." },
      keywords: ["파이룬", "애쉬클로 요새", "한손 무기", "제작 교본", "동굴 입구", "One-Handed Weapons of the World, Vol. II"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sebastian-journal-duke-claimed-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "세바스찬의 일지",
      name: "세바스찬의 일지 — 데메니스를 차지한 공작", description: "데메니스를 차지한 공작에 관한 이야기를 기록한 세바스찬의 일지입니다.",
      acquisition: { location: "데메니스 · 데메니스 시티", mission: "자유 탐험", guide: "도시의 주택 2층을 살펴 세바스찬의 일지를 찾습니다." },
      keywords: ["데메니스", "데메니스 시티", "공작", "세바스찬", "일지", "Sebastian's Journal – The Duke Who Claimed Demeniss"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-consent-to-adoption-demeniss-orphanage", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "입양 동의서", description: "데메니스 고아원에서 발견되는 입양 관련 문서입니다.",
      acquisition: { location: "데메니스 · 데메니스 고아원", mission: "자유 탐험 · 고아원 관련 임무", guide: "고아원 안을 조사해 입양 동의서를 찾습니다." },
      keywords: ["데메니스", "데메니스 고아원", "입양", "동의서", "문서", "Consent to Adoption"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-damaged-consent-to-adoption-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "훼손된 입양 동의서", description: "데메니스 고아원에서 발견되는 훼손된 입양 관련 문서입니다.",
      acquisition: { location: "데메니스 · 데메니스 고아원", mission: "자유 탐험 · 고아원 관련 임무", guide: "고아원 안을 조사해 훼손된 동의서를 찾습니다." },
      keywords: ["데메니스", "데메니스 고아원", "입양", "훼손된 문서", "동의서", "Damaged Consent to Adoption"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-master-dus-beliefs-jijeong", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "사상 기록",
      name: "두 사부의 신념", description: "지제정 사원에서 발견되는 두 사부의 신념을 담은 기록입니다.",
      acquisition: { location: "데메니스 · 지제정 사원 본당", mission: "메인 임무 · 데메니스", guide: "사원 본당 안을 살펴 기록을 찾습니다." },
      keywords: ["데메니스", "지제정 사원", "두 사부", "신념", "사상 기록", "Master Du's Beliefs"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-duel-log-jijeong-temple", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수련 기록",
      name: "결투 기록", description: "지제정 사원에 찾아와 결투를 청한 동방의 여인과 사원의 수련을 기록한 일지입니다.",
      acquisition: { location: "데메니스 · 지제정 사원", mission: "세력 임무 · 데메니스", guide: "사원 안을 수색해 결투 기록을 찾습니다." },
      keywords: ["데메니스", "지제정 사원", "동방의 여인", "결투", "수련", "Duel Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-brother-wolf-mural-greed", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "늑대 형제 벽화",
      name: "늑대 형제 벽화 — 탐욕의 늑대", description: "먹이를 탐한 검은 늑대와 은빛 늑대 형제의 이야기를 그린 벽화입니다.",
      acquisition: { location: "헤르난드 · 그림자 속삭임 동굴", mission: "기록 수집", guide: "동굴 벽을 살펴 늑대 형제 벽화를 조사합니다." },
      keywords: ["헤르난드", "그림자 속삭임 동굴", "늑대 형제", "탐욕", "벽화", "Brother Wolf Mural - Wolf of Greed"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-brother-wolf-mural-swallowed-stone", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "늑대 형제 벽화",
      name: "늑대 형제 벽화 — 돌을 삼킨 늑대", description: "빛나는 돌을 삼키고 다른 늑대보다 몇 배나 큰 거대한 늑대로 변한 검은 늑대의 이야기입니다.",
      acquisition: { location: "헤르난드 · 그림자 속삭임 동굴", mission: "기록 수집", guide: "동굴 벽을 살펴 늑대 형제 벽화를 조사합니다." },
      keywords: ["헤르난드", "그림자 속삭임 동굴", "빛나는 돌", "거대한 늑대", "벽화", "The Wolf That Swallowed the Stone"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-brother-wolf-mural-devours-forest", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "늑대 형제 벽화",
      name: "늑대 형제 벽화 — 숲을 집어삼키는 늑대", description: "몸집이 더욱 커진 검은 늑대가 숲에 들어온 모든 이들을 사냥했다는 이야기입니다.",
      acquisition: { location: "헤르난드 · 그림자 속삭임 동굴", mission: "기록 수집", guide: "동굴 벽을 살펴 늑대 형제 벽화를 조사합니다." },
      keywords: ["헤르난드", "그림자 속삭임 동굴", "검은 늑대", "숲", "벽화", "The Wolf That Devours the Forest"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-brother-wolf-mural-death", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "늑대 형제 벽화",
      name: "늑대 형제 벽화 — 죽음의 늑대", description: "늑대 형제의 마지막 이야기를 담은 벽화입니다.",
      acquisition: { location: "헤르난드 · 그림자 속삭임 동굴", mission: "기록 수집", guide: "동굴 벽을 살펴 늑대 형제 벽화를 조사합니다." },
      keywords: ["헤르난드", "그림자 속삭임 동굴", "늑대 형제", "죽음", "벽화", "Brother Wolf Mural - Wolf of Death"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-walker-painting-lake-kharonso", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "벽화 기록",
      name: "워커 그림", description: "고대 기록에서 옮겨 그린 그림으로, 카론소 호수 밑바닥에 잠든 존재를 언급합니다.",
      acquisition: { location: "헤르난드 · 카론소 호수 인근", mission: "기록 수집", guide: "호수 아래쪽 도로 오른편의 구조물에서 벽화를 조사합니다. 보르디스의 연구 일지가 있는 곳과 같은 구조물입니다." },
      keywords: ["헤르난드", "카론소 호수", "워커", "고대 기록", "벽화", "Walker Painting"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-record-of-axiom-and-balance-witch-house", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "신앙 기록",
      name: "공리와 균형의 기록", description: "마녀의 집에 놓인 오래된 일지로, 먼 옛날 마녀들이 성소를 처음 세운 과정을 기록한 문서입니다.",
      acquisition: { location: "파이룬 · 마녀의 집", mission: "기록 수집", guide: "파이룬의 마녀가 사는 나무 위 집 안에서 오래된 일지를 찾습니다." },
      keywords: ["파이룬", "마녀의 집", "성소", "마녀", "신앙 기록", "Record of Axiom and Balance"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-jians-letter-pailune-town", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "지안의 편지", description: "파이룬의 오랜 혼란과 지안의 뜻을 담은 편지입니다.",
      acquisition: { location: "파이룬 · 파이룬 시가지 사원", mission: "메인 임무 · 파이룬 치유", guide: "파이룬 시가지의 사원과 공헌 사무소 주변을 살펴 지안의 편지를 찾습니다." },
      keywords: ["파이룬", "파이룬 시가지", "사원", "지안", "편지", "Jian's Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bounty-notice-masked-liberator", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "현상 수배문",
      name: "현상 수배문 — 가면을 쓴 해방자", description: "가면을 쓴 해방자를 대상으로 한 현상 수배문입니다.",
      acquisition: { location: "붉은사막 · 마누브 요새", mission: "세력 임무 · 가면의 주인", guide: "마누브 요새에서 가면을 쓴 해방자 관련 임무를 진행하며 수배문을 확인합니다." },
      keywords: ["붉은사막", "마누브 요새", "가면을 쓴 해방자", "현상 수배", "세력 임무", "Bounty Notice - The Masked Liberator"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-missing-child-poster-whisperleaf-1", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "포스터",
      name: "실종 아동 포스터 (1)", description: "갈색 짧은 머리와 짙은 눈썹, 낡은 챙모자를 쓴 아들을 찾아 달라는 호소가 적혀 있습니다. 앤서니에게 연락해 달라는 문구가 있습니다.",
      acquisition: { location: "파이룬 · 위스퍼리프 요새", mission: "자유 탐험", guide: "요새 내부에 걸린 실종 아동 포스터를 조사합니다." },
      keywords: ["파이룬", "위스퍼리프 요새", "실종 아동", "앤서니", "포스터"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-missing-child-poster-whisperleaf-2", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "포스터",
      name: "실종 아동 포스터 (2)", description: "실종된 아이의 신원과 가족의 연락 요청을 담은 게시물입니다.",
      acquisition: { location: "파이룬 · 위스퍼리프 요새", mission: "자유 탐험", guide: "요새 내부 게시판과 벽면을 살펴 다른 실종 아동 포스터를 찾습니다." },
      keywords: ["파이룬", "위스퍼리프 요새", "실종 아동", "포스터"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-missing-child-poster-whisperleaf-3", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "포스터",
      name: "실종 아동 포스터 (3)", description: "실종된 아이를 찾기 위해 요새에 게시된 수색 요청입니다.",
      acquisition: { location: "파이룬 · 위스퍼리프 요새", mission: "자유 탐험", guide: "요새 안팎의 게시 지점을 확인해 포스터를 조사합니다." },
      keywords: ["파이룬", "위스퍼리프 요새", "실종 아동", "수색", "포스터"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-missing-child-poster-whisperleaf-4", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "포스터",
      name: "실종 아동 포스터 (4)", description: "가족이 실종 아동의 행방을 찾기 위해 남긴 마지막 포스터입니다.",
      acquisition: { location: "파이룬 · 위스퍼리프 요새", mission: "자유 탐험", guide: "요새의 나머지 게시물도 살펴 실종 아동 포스터를 모두 기록합니다." },
      keywords: ["파이룬", "위스퍼리프 요새", "실종 아동", "가족", "포스터"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-silvermoon-letter-sailfish-trade", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "서신",
      name: "대무역상에게 보내는 서신 — 돛새치 거래 감사", description: "긴급히 요청한 돛새치 100마리를 신속히 전달해 준 실버문 무역회사에 감사를 표하는 편지입니다.",
      acquisition: { location: "데메니스 · 실버문 무역회사 사무탑", mission: "자유 탐험", guide: "실버문 무역회사 사무탑 내부에서 서신을 조사합니다." },
      keywords: ["실버문 무역회사", "대무역상", "돛새치", "감사 편지", "서신"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-silvermoon-letter-delayed-payment", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "서신",
      name: "대무역상에게 보내는 서신 — 지불 지연 사과", description: "화재로 혼란스러웠던 상황을 설명하고, 늦어진 대금과 이자를 보내며 양해에 감사를 전하는 편지입니다.",
      acquisition: { location: "데메니스 · 실버문 무역회사 사무탑", mission: "자유 탐험", guide: "사무탑에서 대무역상에게 보내는 서신을 찾아 조사합니다." },
      keywords: ["실버문 무역회사", "대무역상", "대금 지불", "사과", "서신"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-poster-missing-cows-springtide", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의뢰 포스터",
      name: "잃어버린 소 포스터", description: "브레머가 사라진 소들을 찾아줄 사람을 모집하는 포스터입니다.",
      acquisition: { location: "헤르난드 · 스프링타이드 제분소", mission: "어디에 불행이 모이는가 · 시련 속의 시련", guide: "그림자 강변의 그림자 완료 후 제분소 게시판 왼쪽 위 포스터를 떼어 조사합니다." },
      keywords: ["헤르난드", "스프링타이드 제분소", "브레머", "잃어버린 소", "Trial After Trial"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-poster-horn-thief-springtide", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의뢰 포스터",
      name: "뿔 도둑 포스터", description: "염소의 뿔을 잘라 간 도둑을 찾아 처벌해 달라는 이바노의 의뢰입니다.",
      acquisition: { location: "헤르난드 · 스프링타이드 제분소", mission: "어디에 불행이 모이는가 · 늪에 갇힌 남자", guide: "제분소 게시판 가운데 위쪽의 뿔 도둑 포스터를 떼어 조사합니다." },
      keywords: ["헤르난드", "스프링타이드 제분소", "이바노", "염소 뿔", "뿔 도둑"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-poster-missing-wooly-springtide", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의뢰 포스터",
      name: "울리 실종 포스터", description: "델린의 아들이 아끼는 양 울리가 사라져, 목장으로 데려와 달라고 부탁하는 포스터입니다.",
      acquisition: { location: "헤르난드 · 스프링타이드 제분소", mission: "어디에 불행이 모이는가 · 실종된 동반자", guide: "제분소 게시판 오른쪽 위 포스터를 떼어 조사합니다. 의뢰인은 블룸우드 목장의 델린입니다." },
      keywords: ["헤르난드", "스프링타이드 제분소", "블룸우드 목장", "델린", "울리"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-poster-strange-cave-noises-springtide", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의뢰 포스터",
      name: "동굴의 이상한 소리 포스터", description: "동굴에서 들려오는 수상한 소리를 알리며 확인을 요청하는 포스터입니다.",
      acquisition: { location: "헤르난드 · 스프링타이드 제분소", mission: "어디에 불행이 모이는가 · 어둠 속에 숨겨진 비밀", guide: "제분소 게시판 왼쪽 아래 포스터를 떼어 조사합니다. 이후 블룸우드 목장에서 그레이메인에 관한 정보를 확인합니다." },
      keywords: ["헤르난드", "스프링타이드 제분소", "동굴", "이상한 소리", "어둠 속에 숨겨진 비밀"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-lumberjacks-witness-report-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "목격 보고서",
      name: "벌목꾼 목격 보고서", description: "벌목 중인 인부를 습격하는 거대한 멧돼지 형상의 존재를 경고하는 보고서입니다. 나무와 잎으로 뒤덮였고, 벌목으로 숨을 곳이 줄면 나타난다고 전합니다.",
      acquisition: { location: "파이룬 도시", mission: "자유 탐험 · 산신 멧돼지 추적", guide: "파이룬 시내 곳곳의 게시물 생성 지점을 확인합니다. 읽지 않은 경우 게시물이 다시 나타나도록 개선된 버전 기준이며, 보라색 수배 표식도 살펴봅니다." },
      keywords: ["파이룬", "벌목꾼", "산신 멧돼지", "목격 보고서", "벌목"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-circus-invitation-reventine", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "초대장",
      name: "서커스 초대장", description: "데메니스의 유명 서커스단이 여러 공연과 볼거리를 홍보하는 초대장입니다.",
      acquisition: { location: "헤르난드 북동부 · 레벤틴 수도원", mission: "자유 탐험", guide: "수도원 인근 공고 게시판에서 서커스 초대장을 읽습니다. 확인하면 데메니스의 서커스 위치를 지도에서 찾을 수 있습니다." },
      keywords: ["헤르난드", "레벤틴 수도원", "데메니스 서커스", "초대장", "공연"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demeniss-circus-invitation-1", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "서커스 포스터",
      name: "데메니스 서커스 초대장 (1)", description: "데메니스 서커스단의 공연과 각종 볼거리를 안내하는 홍보 포스터입니다.",
      acquisition: { location: "헤르난드 북동부 · 레벤틴 수도원 인근", mission: "자유 탐험", guide: "수도원 주변 게시판에서 서커스단 홍보 포스터를 조사합니다." },
      keywords: ["데메니스", "서커스", "초대장", "포스터"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demeniss-circus-invitation-2", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "서커스 포스터",
      name: "데메니스 서커스 초대장 (2)", description: "유명 서커스단의 다양한 공연 정보를 담은 두 번째 홍보 포스터 변형입니다.",
      acquisition: { location: "헤르난드 북동부 · 레벤틴 수도원 인근", mission: "자유 탐험", guide: "같은 게시판과 주변 게시 지점을 다시 확인해 다른 서커스 포스터 변형을 찾습니다." },
      keywords: ["데메니스", "서커스", "공연 안내", "포스터 변형"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-demeniss-circus-invitation-3", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "서커스 포스터",
      name: "데메니스 서커스 초대장 (3)", description: "데메니스 서커스단의 볼거리를 홍보하는 세 번째 포스터 변형입니다.",
      acquisition: { location: "헤르난드 북동부 · 레벤틴 수도원 인근", mission: "자유 탐험", guide: "수도원 주변 게시판을 살펴 마지막 서커스 포스터 변형을 확인합니다." },
      keywords: ["데메니스", "서커스", "공연 안내", "포스터 변형"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-recruiting-arm-wrestlers-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "모집 포스터",
      name: "팔씨름 선수 모집 포스터", description: "헤르난드 주점에서 열릴 팔씨름 경기에 참가할 선수를 모집하는 포스터입니다.",
      acquisition: { location: "헤르난드 마을 게시판", mission: "자유 탐험", guide: "마을 게시판의 주점 팔씨름 선수 모집 포스터를 조사합니다." },
      keywords: ["헤르난드", "주점", "팔씨름", "선수 모집", "포스터"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-news-bonepit-muskan-defeat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "승전 공고",
      name: "뼈구덩이의 소식", description: "뼈구덩이의 전 챔피언 무스칸이 패배했음을 알리고, 새 도전자를 초대하는 경기장 관리인들의 공고입니다.",
      acquisition: { location: "타슈칼프 · 뼈구덩이 경기장", mission: "황제의 경기장 · 황제와의 결투", guide: "무스칸을 쓰러뜨린 뒤 타슈칼프와 경기장 일대의 게시판에서 공고를 찾아 읽습니다." },
      keywords: ["타슈칼프", "뼈구덩이", "무스칸", "승전 공고", "투기장"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-news-beloth-defeat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "승전 공고",
      name: "어둠에 맹세한 자 벨로스의 패배 소식", description: "칼파데의 눈 덮인 산을 공포에 빠뜨린 망령 벨로스가 완전히 쓰러졌음을 알리는 하우스 랜퍼드의 공고입니다.",
      acquisition: { location: "헤르난드 · 칼파데 지역", mission: "하얀 눈보라 · 저주받은 산", guide: "호엔마크 폐허에서 벨로스를 처치한 후 칼파데 지역의 공고 게시물을 조사합니다." },
      keywords: ["칼파데", "벨로스", "호엔마크 폐허", "하우스 랜퍼드", "승전 공고"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-news-white-horn-defeat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "승전 공고",
      name: "화이트 혼 격퇴 소식", description: "아르겐트 봉우리의 산령으로 숭배되던 화이트 혼이 쓰러져 아이들을 제물로 바치던 어두운 관습이 끝났음을 알리는 공고입니다.",
      acquisition: { location: "파이룬 · 스코그혼 부족 거점", mission: "영혼의 목자 · 화이트 혼 처치 후속", guide: "화이트 혼을 처치한 뒤 스코그혼 부족 거점과 인근 게시판에서 격퇴 소식을 확인합니다." },
      keywords: ["파이룬", "스코그혼", "아르겐트 봉우리", "화이트 혼", "승전 공고"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-news-skull-knight-defeat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "승전 공고",
      name: "해골 기사의 패배 소식", description: "서리 첨탑을 뒤덮던 냉기가 걷히고 서리 감시자 해골 기사가 영원히 봉인되었다는 베이헨 부족의 공고입니다.",
      acquisition: { location: "파이룬 · 베이헨 마을", mission: "서리 감시자 처치 후", guide: "서리 첨탑의 해골 기사를 처치한 뒤 베이헨 마을의 게시판에서 공고를 조사합니다." },
      keywords: ["파이룬", "베이헨", "서리 첨탑", "해골 기사", "서리 감시자"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-news-sandfang-marauders-defeat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "승전 공고",
      name: "모래송곳니 약탈단 격퇴 소식", description: "지도자 그리스틀과 늑대를 탄 모래송곳니 약탈단이 소탕되어 상인들의 교역로가 안전해졌다는 레드윈드 상인 길드의 공고입니다.",
      acquisition: { location: "크림슨 데저트 · 레드윈드 상인 길드 교역로", mission: "그리스틀과 모래송곳니 약탈단 처치 후", guide: "약탈단을 처치한 뒤 레드윈드 상인 길드의 교역 거점에 있는 게시물을 확인합니다." },
      keywords: ["크림슨 데저트", "레드윈드 상인 길드", "그리스틀", "모래송곳니 약탈단", "교역로"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-news-skevald-defeat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "승전 공고",
      name: "시체왕 스케발드 격퇴 소식", description: "마을과 시장을 위협하던 시체왕 스케발드가 쓰러져 주민들이 다시 안심하고 생활할 수 있다는 타슈칼프의 공고입니다.",
      acquisition: { location: "타슈칼프", mission: "주권 없는 땅의 지배자들 · 토벌의 보상", guide: "스케발드를 처치하고 모르카스에게 보고한 뒤 타슈칼프의 게시판을 확인합니다." },
      keywords: ["타슈칼프", "스케발드", "시체왕", "하이에나", "토벌 공고"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-news-black-fang-defeat", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "승전 공고",
      name: "검은 송곳니 격퇴 소식", description: "검은 송곳니가 더는 주민을 위협하지 못하게 되었다는 격퇴 소식 공고입니다.",
      acquisition: { location: "검은 송곳니 관련 지역의 마을 게시판", mission: "검은 송곳니 처치 후", guide: "검은 송곳니를 처치한 뒤 관련 지역에서 새로 게시되는 공고를 찾아 읽습니다." },
      keywords: ["검은 송곳니", "격퇴 소식", "승전 공고", "수집 문서"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-tax-notice-price-of-coin", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "세금 문서",
      name: "세금 고지서", description: "세금 징수관이 발행한 고지서입니다. 기한 내에 납부하지 않으면 엄중한 법적 처벌을 받게 된다고 안내합니다.",
      acquisition: { location: "헤르난드 · 세금 징수관", mission: "동전의 대가", guide: "세금 징수관을 만나 고지서를 받은 뒤 내용을 확인합니다. 의뢰를 완료하려면 고지서의 안내에 따라 특별 세금을 납부해야 합니다." },
      keywords: ["헤르난드", "세금 징수관", "세금", "고지서", "동전의 대가"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-golden-sword-vault-of-vengeance", gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory: "검",
      name: "황금 검", description: "복수의 금고 심연 도전에서 황금 보관고를 열면 중앙 받침대에서 얻을 수 있는 독특한 한손 검입니다.",
      acquisition: { location: "심연 · 복수의 금고", mission: "심연 도전 · 복수의 금고 복구", guide: "심연 넥서스를 활성화하고 황금 금고의 장치를 풀어 레이저 구역 중앙 받침대에서 검을 획득합니다." },
      keywords: ["심연", "복수의 금고", "황금 보관고", "한손 검", "Golden Sword"], rarity: "rare", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-kuku-bird-egg-kingshield", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "알",
      name: "쿠쿠새 알", description: "숲의 둥지에서 발견되는 쿠쿠새 알입니다. 부화시키면 쿠쿠새 새끼를 만날 수 있습니다.",
      acquisition: { location: "파이룬 · 킹스실드 발굴지와 그레이록 채석장 인근 숲", mission: "자유 탐험 · 쿠쿠새 알 부화", guide: "발굴지 주변 나무 밑 둥지를 살펴 알을 찾습니다. 둥지에 알을 내려놓고 기다리면 부화시킬 수 있습니다." },
      keywords: ["파이룬", "킹스실드 발굴지", "그레이록 채석장", "쿠쿠새", "알 부화"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-wyvern-egg-wyverns-cradle", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "알",
      name: "와이번 알", description: "와이번 둥지에서 발견되는 알입니다. 부화시키면 새끼 와이번이 동료로 등록됩니다.",
      acquisition: { location: "델레시아 남서부 · 와이번의 요람", mission: "자유 탐험 · 새끼 와이번 길들이기", guide: "쓰리 브라더스 절벽 북쪽의 와이번의 요람으로 가서 적을 정리한 뒤, 비스무트 광맥 뒤에 숨은 알을 찾아 힘의 손바닥으로 부화시킵니다." },
      keywords: ["델레시아", "쓰리 브라더스 절벽", "와이번의 요람", "새끼 와이번", "알 부화"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-equipment-manual-arboria-castle", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "설비 설명서",
      name: "장비 설명서", description: "공장 설비의 작동 방법을 설명하는 책입니다.",
      acquisition: { location: "헤르난드 북부 · 아르보리아 성 1층 금고", mission: "엘릭서 공장 재가동", guide: "아르보리아 성 1층 구석의 강철 금고를 열어 설명서를 획득합니다. 금고의 다섯 실린더를 안내된 높이에 맞춰야 합니다." },
      keywords: ["헤르난드", "아르보리아 성", "강철 금고", "엘릭서 공장", "설비 설명서"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-old-research-journal-marni-manor", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 일지",
      name: "오래된 연구 일지", description: "마르니가 영원 회랑과 그 너머의 공간을 연구하며 남긴 기록입니다.",
      acquisition: { location: "델레시아 · 마르니 저택", mission: "영원 회랑", guide: "마르니 저택을 수색해 오래된 연구 일지를 찾고, 기록에 적힌 장소를 따라 심연의 통로를 조사합니다." },
      keywords: ["델레시아", "마르니 저택", "영원 회랑", "심연", "연구 일지"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-herbalists-log-florindale", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "생태 기록",
      name: "약초상의 일지", description: "떨리는 숲을 돌아다니는 거대한 나무 정령과 샤이들이 함께 살아가는 모습을 기록한 약초상의 관찰 일지입니다.",
      acquisition: { location: "헤르난드 · 플로린데일 남쪽 끝 주택", mission: "자유 탐험", guide: "플로린데일 남쪽 끝에 있는 집 안에서 책을 찾아 읽습니다." },
      keywords: ["헤르난드", "플로린데일", "떨리는 숲", "나무 정령", "샤이", "약초상"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-balthazars-note-windridge", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "메모",
      name: "발타자르의 메모", description: "와이번화염단의 수장 발타자르가 남긴 짧은 기록입니다.",
      acquisition: { location: "델레시아 남서부 · 바람마루 요새", mission: "자유 탐험 · 와이번화염단", guide: "요새를 수색해 발타자르가 남긴 메모를 찾습니다. 요새 안에는 관찰 일지와 숨겨진 보물도 있습니다." },
      keywords: ["델레시아", "바람마루 요새", "발타자르", "와이번화염단", "메모"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-wyvern-traits-windridge", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "생태 기록",
      name: "와이번의 특성", description: "와이번의 생태와 특징을 상세히 정리한 기록입니다.",
      acquisition: { location: "델레시아 남서부 · 바람마루 요새", mission: "자유 탐험 · 와이번화염단", guide: "바람마루 요새에서 와이번 특성에 관한 문서를 조사합니다." },
      keywords: ["델레시아", "바람마루 요새", "와이번", "생태", "특성"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-reventine-monastery-exclusive-document", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비밀 문서",
      name: "레벤틴 수도원 비밀 문서", description: "레벤틴 수도원에 숨겨진 고가의 문서입니다. 의뢰의 핵심 증거로도 사용됩니다.",
      acquisition: { location: "데메니스 서부 · 레벤틴 수도원 비밀방", mission: "탐욕이 부른 소문", guide: "수도원 안 남동쪽 책장을 열어 비밀방에 들어간 뒤, 슬라이딩 퍼즐이 있는 금고를 열어 문서를 획득합니다. 의뢰를 진행 중이라면 문서를 먼저 팔지 않도록 주의합니다." },
      keywords: ["데메니스", "레벤틴 수도원", "비밀방", "금고 퍼즐", "탐욕이 부른 소문"], rarity: "rare", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-about-shais-pororin", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "민족 기록",
      name: "샤이에 관하여", description: "샤이의 생활과 공동체에 관해 기록한 책입니다.",
      acquisition: { location: "헤르난드 · 포로린 마을", mission: "자유 탐험", guide: "마을 안의 주택을 둘러보며 책을 조사합니다. 포로린의 학술·기술 기록 지식으로 등록됩니다." },
      keywords: ["헤르난드", "포로린", "샤이", "민족 기록", "About Shais"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-goldleaf-guild-pledge-thornbriar", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "계약 문서",
      name: "골드리프 상인 길드 서약서", description: "골드리프 상인 길드와 계약 상인 사이의 수수료, 계약 종료 조건, 전시 무기와 탄약의 우선 거래 조항을 담은 서약서입니다.",
      acquisition: { location: "헤르난드 · 가시덤불 산맥", mission: "자유 탐험", guide: "산맥 지역을 탐색해 길드 계약 문서를 찾습니다." },
      keywords: ["헤르난드", "가시덤불 산맥", "골드리프 상인 길드", "계약", "수수료"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-travelers-log-pororin", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "여행 일지",
      name: "여행자의 일지", description: "실종된 샤이들의 행방을 추적하는 데 단서가 되는 여행 기록입니다.",
      acquisition: { location: "헤르난드 · 포로린 마을 촌장 폴란", mission: "숲의 아이들 · 제한", guide: "촌장 폴란의 샤이 실종 관련 의뢰를 진행하고, 의뢰 완료 후 건네받는 일지를 확인합니다." },
      keywords: ["헤르난드", "포로린", "폴란", "샤이 실종", "숲의 아이들"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-solumena-doctrine-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "교단 문서",
      name: "솔루메나 교리서", description: "빛의 신 솔루멘을 유일한 진리로 섬기는 솔루메나 신앙의 가르침과 세계의 질서, 신도들이 지켜야 할 율법, 종말과 구원에 관한 예언을 담은 교리 문서입니다.",
      acquisition: { location: "파이룬 · 파이룬 시가지", mission: "자유 탐험 · 지식 수집", guide: "파이룬 시가지에서 발견되는 문서입니다. 참고 자료에는 정확한 건물 내부 위치까지 특정되어 있지 않아 시가지의 서가와 문서 상호작용 지점을 살펴보세요." },
      keywords: ["파이룬", "솔루메나", "솔루멘", "교리", "종말 예언", "구원"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-solumena-inspection-report-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "교단 문서",
      name: "솔루메나 내부 조사 보고서", description: "솔루멘 교회의 교리 변질과 선교 활동을 조사한 기밀 보고서입니다. 면죄부 판매와 기계 사용, 북부에서 확인된 새로운 포교 방식을 기록합니다.",
      acquisition: { location: "파이룬 · 파이룬 시가지", mission: "자유 탐험 · 지식 수집", guide: "파이룬 시가지에서 발견되는 기밀 문서입니다. 공개 자료는 시가지까지 위치를 특정하며, 정확한 건물·서가 위치는 확인되지 않았습니다." },
      keywords: ["파이룬", "솔루메나", "내부 조사", "기밀 보고서", "면죄부", "포교"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-solumena-heresy-inspection-report-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "금서",
      name: "솔루메나 이단 조사 보고서", description: "교회가 이단자 안텀브라의 기원과 행적을 기록한 금서입니다. 어둠의 세례와 인신공양, 교회의 전승 속에 보존된 세 인물에 관한 내용이 담겨 있습니다.",
      acquisition: { location: "데메니스 교회 · 헌금함 옆 책장", mission: "자유 탐험 · 지식 수집", guide: "데메니스 교회 안에서 헌금함 주변의 책장을 조사해 금서를 찾습니다." },
      keywords: ["데메니스", "솔루메나", "안텀브라", "이단", "어둠의 세례", "인신공양"], rarity: "rare", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-sizleks-plan-ruined-chapel", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "계획서",
      name: "시즐렉의 계획", description: "주인을 노예상으로 몰아 주민들이 그를 제거하게 만든 뒤, 사람들을 진짜 노예상에게 넘기려는 시즐렉의 음모를 적은 문서입니다.",
      acquisition: { location: "헤르난드 남동부 · 폐허가 된 예배당", mission: "피투성이 성소", guide: "폐허가 된 예배당에서 시즐렉을 처치하는 교단 의뢰를 진행하면 보상 지식으로 획득합니다." },
      keywords: ["헤르난드", "폐허가 된 예배당", "시즐렉", "노예상", "음모", "계획서"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-future-leaders-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "역사 기록",
      name: "파이룬의 미래를 이끌 이들", description: "지안이 후계자로 생각했던 인물들을 찾아 파이룬의 미래를 만들어갈 이들을 확인하는 기록입니다.",
      acquisition: { location: "파이룬 · 지안의 기록", mission: "미래를 만드는 사람들", guide: "파이룬 이야기 진행 중 '미래를 만드는 사람들' 의뢰에서 지안의 기록을 확인하면 지식으로 등록됩니다." },
      keywords: ["파이룬", "지안", "후계자", "미래 지도자", "미래를 만드는 사람들"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-longleaf-forest-patrol-report", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "순찰 일지",
      name: "롱리프 숲 순찰 보고서", description: "실종 아동의 단서를 찾던 순찰병이 물가의 이상한 진흙, 짙은 안개 속 땅의 진동, 비가 오지 않아도 길 전체가 늪처럼 변하는 현상을 기록한 보고서입니다.",
      acquisition: { location: "파이룬 · 롱리프 숲 수색 구역", mission: "실종 아동 관련 수색", guide: "실종 아동의 흔적이 발견된 물가와 롱리프 숲 순찰 경로를 조사합니다. 공개 자료에는 문서의 정확한 상호작용 지점이 특정되어 있지 않습니다." },
      keywords: ["파이룬", "롱리프 숲", "실종 아동", "순찰 보고서", "안개", "늪"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bounty-bloodied-monster-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "현상수배 전단",
      name: "피투성이 괴물 현상수배서", description: "파이룬으로 향하는 여행자를 공격하는 피투성이 괴물을 대상으로 한 현상수배 전단입니다.",
      acquisition: { location: "파이룬 시가지", mission: "붉은 사냥 · 선택 목표", guide: "파이룬 시가지에서 전단을 확인합니다. 의뢰 진행 중 전단을 읽으면 피투성이 괴물 토벌 목표와 연결됩니다." },
      keywords: ["파이룬", "현상수배", "피투성이 괴물", "크루시스", "붉은 사냥"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bounty-mud-monster-ridgehunter", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "현상수배 전단",
      name: "진흙 괴물 현상수배서", description: "진흙 괴물에 대한 현상수배 내용을 담은 전단입니다.",
      acquisition: { location: "파이룬 · 리지헌터 무두장이", mission: "현상수배 · 진흙 괴물 토벌", guide: "리지헌터 무두장이에 붙은 현상수배 전단을 확인합니다. 읽으면 진흙 괴물 관련 토벌 의뢰와 연결됩니다." },
      keywords: ["파이룬", "리지헌터 무두장이", "현상수배", "진흙 괴물", "토벌 의뢰"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-woodland-spirits-treasure", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "탐험 기록",
      name: "숲의 정령의 보물", description: "롱리프 숲에 숨겨진 보물에 관한 소문입니다. 보물이 실제로 있다면 고대 숲의 두꺼운 가지 위, 정령의 머리 위에 있을 것이라는 이야기를 전합니다.",
      acquisition: { location: "파이룬 북서부 · 롱리프 부족 마을", mission: "머리 위에 집을 얹은 숲의 정령", guide: "선행 의뢰를 마친 뒤 숲의 정령 테트를 추적해 머리 위 집 안의 보물을 찾는 부족 의뢰를 완료합니다." },
      keywords: ["파이룬", "롱리프 숲", "롱리프 부족", "테트", "숲의 정령", "보물"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-beighen-poster-crussis", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "포스터",
      name: "베이겐 포스터", description: "파이룬의 괴물 토벌과 관련해 기록되는 베이겐 포스터입니다. 수집 이미지에서는 색이 바래고 글자가 보이지 않는 포스터로 확인됩니다.",
      acquisition: { location: "파이룬 · 베이겐 및 피투성이 괴물 토벌 관련 지역", mission: "붉은 사냥 · 크루시스 처치", guide: "크루시스를 처치하는 토벌 의뢰 진행 중 지식 보상으로 등록됩니다. 공개 자료에서 포스터의 정확한 물리적 부착 위치는 확인되지 않았습니다." },
      keywords: ["파이룬", "베이겐", "포스터", "크루시스", "피투성이 괴물", "붉은 사냥"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-childs-boots-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "아이의 신발", description: "매년 눈 덮인 산에 제물로 바쳐진 아이의 작은 신발 한 짝이 남겨집니다. 신발 안에는 부모가 마지막 작별 인사로 넣은 말라 부서진 야생화가 들어 있습니다.",
      acquisition: { location: "파이룬 · 화이트 혼 설화 관련 지역", mission: "영혼의 목자 관련 수집 기록", guide: "파이룬의 화이트 혼과 제물 전승에 연결된 기념품입니다. 확인 가능한 자료에는 정확한 획득 지점이 공개되어 있지 않습니다." },
      keywords: ["파이룬", "화이트 혼", "아이", "제물", "야생화", "기념품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hexe-pendant-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "장신구",
      name: "헥세 펜던트", description: "크라버의 상징이 새겨진 펜던트입니다. 불길한 기운이 느껴지며, 누군가 조심스럽게 보관해 둔 듯합니다.",
      acquisition: { location: "파이룬", mission: "자유 탐험 · 수집품 발견", guide: "파이룬 지역 수집품으로 기록됩니다. 공개 자료에는 정확한 획득 지점이 표시되어 있지 않아 장소를 확인할 수 없습니다." },
      keywords: ["파이룬", "헥세", "크라버", "상징", "펜던트", "기념품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-warning-longleaf-forest-entry", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "경고문",
      name: "롱리프 숲 출입 경고문", description: "롱리프 숲에 들어가지 말 것을 알리는 공식 경고문입니다.",
      acquisition: { location: "파이룬 · 롱리프 숲 진입로 인근", mission: "어둠에 잠긴 롱리프 숲 · 선택 목표", guide: "롱리프 숲 관련 의뢰에서 숲에 붙은 경고문을 확인하면 선택 목표로 기록됩니다. 데이터베이스는 정확한 게시 위치를 공개하지 않습니다." },
      keywords: ["파이룬", "롱리프 숲", "출입 금지", "경고문", "롱리프 부족"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-azerian-journal-manor", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "가문 기록",
      name: "아제리안의 일지", description: "데메니스 아제리안 가문 저택에서 발견되는 가문의 기록입니다.",
      acquisition: { location: "데메니스 · 아제리안 저택", mission: "자유 탐험 · 가문 저택 조사", guide: "아제리안 저택 내부를 조사해 일지를 찾습니다. 저택의 수집품 목록에 1권이 기록되어 있습니다." },
      keywords: ["데메니스", "아제리안 저택", "아제리안 가문", "일지", "Azerian's Journal"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bastier-journal-azerian-manor", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "조사 일지",
      name: "바스티에 조사 일지", description: "루시안 바스티에의 이례적인 승진과 경쟁자들의 의문스러운 죽음을 조사하고, 시기별 승진 심사 결과를 정리한 일지입니다.",
      acquisition: { location: "데메니스 · 아제리안 저택", mission: "자유 탐험 · 가문 저택 조사", guide: "아제리안 저택을 수색해 바스티에 조사 일지를 찾습니다. 저택의 수집품 목록에 1권이 기록되어 있습니다." },
      keywords: ["데메니스", "아제리안 저택", "루시안 바스티에", "승진 심사", "의문스러운 죽음", "조사 일지"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bastier-sealed-secret-letter", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비밀 편지",
      name: "바스티에의 봉인된 비밀 편지", description: "포트 아이언클래드 배치 명령서 사이에 숨겨진 비밀 편지입니다. 웰스 공작을 견제하라는 표지 지시와 마구·우사를 붙잡으라는 마지막 지시, 그레고르의 것으로 보이는 문구가 적혀 있습니다.",
      acquisition: { location: "데메니스 · 포트 아이언클래드", mission: "스토리 진행 · 배치 명령서 조사", guide: "포트 아이언클래드 배치 명령서를 조사해 페이지 사이에 숨겨진 편지를 확인합니다." },
      keywords: ["데메니스", "포트 아이언클래드", "배치 명령서", "웰스 공작", "마구", "우사", "그레고르"], rarity: "rare", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-general-bastier-wrongdoings", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "조사 기록",
      name: "바스티에 대장군의 악행", description: "칼리번 공작의 옛 집무실에서 바스티에 대장군과 관련된 사실을 밝혀내는 조사 기록입니다.",
      acquisition: { location: "데메니스 · 칼리번 공작의 옛 집무실", mission: "피의 대관식", guide: "옛 집무실을 조사하면 이야기 진행 보상 지식으로 등록됩니다." },
      keywords: ["데메니스", "칼리번", "옛 집무실", "바스티에", "조사 기록", "피의 대관식"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-pact-of-antumbra-thornbriar", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "맹약 문서",
      name: "안텀브라의 맹약", description: "니하일이 움브라에게 이름과 영혼을 바치고 절대자의 힘을 얻어 복수와 죽음을 행하겠다고 맹세한 문서입니다.",
      acquisition: { location: "데메니스 · 가시덤불 요새 탑 하층", mission: "메인 스토리 · 문서 수집", guide: "가시덤불 요새 탑의 아래층을 탐색해 문서를 찾습니다. 위치 정보는 플레이어 수집 기록을 바탕으로 하며, 공개 데이터베이스에는 세부 좌표가 표시되지 않습니다." },
      keywords: ["데메니스", "가시덤불 요새", "니하일", "움브라", "맹약", "복수"], rarity: "rare", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-baby-cradle-hexe-sanctuary", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "아기 요람", description: "헥세 성소에 남겨진 아기 요람입니다.",
      acquisition: { location: "데메니스 · 헥세 성소", mission: "자유 탐험 · 성소 수색", guide: "헥세 성소를 탐색해 요람을 찾습니다. 성소의 수집품 목록에 1개가 기록되어 있습니다." },
      keywords: ["데메니스", "헥세 성소", "타리브", "요람", "기념품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-silvermoon-letter-razor-clam", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "무역 서신",
      name: "실버문 대부호에게 보내는 편지 — 맛조개 거래 감사", description: "맛조개 거래에 도움을 준 실버문 교역단에 감사를 전하는 무역 서신입니다.",
      acquisition: { location: "데메니스 남동부 · 실버문 교역소 사무탑", mission: "자유 탐험 · 무역 기록 수집", guide: "실버문 교역소 사무탑 안의 문서들을 조사합니다. 해당 장소에서 대부호에게 보내는 편지 3종을 찾을 수 있습니다." },
      keywords: ["데메니스", "실버문 교역소", "실버문 교역단", "맛조개", "무역 서신", "감사 편지"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-excavation-manager-note-kingshield", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "작업 기록",
      name: "발굴 현장 관리자의 쪽지", description: "데메니스 아셰골드 염색 공방 발굴 현장 관리자가 남긴 쪽지입니다.",
      acquisition: { location: "데메니스 · 아셰골드 염색 공방 발굴 현장", mission: "발굴 현장의 소식", guide: "반역자 의뢰를 완료한 뒤 발굴 현장 관리자를 만나 상황을 확인하고, 관리자의 쪽지를 받아 내용을 조사합니다." },
      keywords: ["데메니스", "아셰골드 염색 공방", "킹스실드 발굴지", "현장 관리자", "발굴", "쪽지"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-merrick-seizure-list", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "메릭의 압류 목록", description: "메릭과 관련된 압류 대상과 재산 내역을 기록한 문서입니다.",
      acquisition: { location: "크림슨 데저트 · 타슈칼프 바티하르", mission: "파벌 의뢰 기록", guide: "타슈칼프 바티하르 구역의 건물과 책상을 살펴 메릭의 압류 목록을 찾습니다." },
      keywords: ["타슈칼프", "바티하르", "메릭", "압류", "재산 목록", "Merrick Seizure List"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-notice-of-bankruptcy", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "파산 통지서", description: "파산 사실과 채무 상황을 알리는 통지서입니다.",
      acquisition: { location: "크림슨 데저트 · 타슈칼프", mission: "파벌 의뢰 기록", guide: "타슈칼프를 둘러보며 문서가 놓인 건물 내부를 조사합니다." },
      keywords: ["타슈칼프", "파산", "채무", "통지서", "Notice of Bankruptcy"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-merricks-letter", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "메릭의 편지", description: "메릭이 남긴 편지로, 토마소의 여러 문서와 함께 발견됩니다.",
      acquisition: { location: "크림슨 데저트 · 토마소", mission: "자유 탐험", guide: "토마소의 주택들을 살펴 메릭의 편지를 찾습니다." },
      keywords: ["토마소", "메릭", "편지", "크림슨 데저트", "Merrick's Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-noble-house-assets-list", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서",
      name: "귀족 가문의 자산 목록", description: "귀족 가문의 재산을 정리한 목록입니다.",
      acquisition: { location: "크림슨 데저트 · 토마소", mission: "자유 탐험", guide: "토마소의 주택 내부를 조사해 귀족 가문의 자산 목록을 찾습니다." },
      keywords: ["토마소", "귀족 가문", "자산 목록", "재산", "Noble House's Assets List"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-warning-written-in-blood", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "경고문",
      name: "피로 쓴 경고문", description: "몰락한 바이런 가문의 저택 안에서 피로 휘갈겨 쓴 경고문입니다.",
      acquisition: { location: "데메니스 · 바이런 가문의 윈드미어 저택", mission: "그림자 속의 폐허", guide: "바이런 가문의 저택 내부를 살펴 피로 쓰인 편지를 읽습니다. 의뢰 목표로 표시됩니다." },
      keywords: ["데메니스", "윈드미어 저택", "바이런 가문", "피로 쓴 경고", "Warning Written in Blood"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-traitor-hit-list-beighen", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "명단",
      name: "반역자 처형 명단", description: "파이룬을 배신한 인물들을 처형 대상으로 기록한 명단입니다.",
      acquisition: { location: "파이룬 · 베이한 지하실", mission: "자유 탐험", guide: "베이한의 지하실로 내려가 벽에 붙은 명단을 조사합니다." },
      keywords: ["파이룬", "베이한", "지하실", "반역자", "처형 명단", "Traitor Hit List"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-alliance-progress-report-windmere", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "진행 보고서",
      name: "동맹 구축 진행 보고서", description: "세력 간 동맹 구축 상황을 기록한 보고서입니다.",
      acquisition: { location: "데메니스 · 윈드미어 저택", mission: "그림자 속의 폐허", guide: "윈드미어 저택 안의 책상과 문서를 조사해 진행 보고서를 찾습니다." },
      keywords: ["데메니스", "윈드미어 저택", "동맹", "진행 보고서", "Progress Report on Alliance Building"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-letter-from-abroad-windmere", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "외부에서 온 편지", description: "윈드미어 저택에서 발견되는 외부 발신 편지입니다.",
      acquisition: { location: "데메니스 · 윈드미어 저택", mission: "자유 탐험", guide: "윈드미어 저택 내부의 문서와 책상을 살펴 편지를 찾습니다." },
      keywords: ["데메니스", "윈드미어 저택", "편지", "바이런 가문", "바이런과 마이우르딘의 비밀 협약", "Letter from Abroad", "The Secret Pact of Byron and Myurdin"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-anonymous-letter-sungrove", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "익명의 편지", description: "숭그로브 저택에서 발견되는 발신인을 알 수 없는 편지입니다.",
      acquisition: { location: "데메니스 · 숭그로브 저택", mission: "속삭이는 그림자", guide: "저택 관련 기억 장면을 다시 살펴보며 위층과 복도 벤치의 문서를 확인합니다. 편지는 아래층 복도 벤치에 있습니다." },
      keywords: ["데메니스", "숭그로브 저택", "속삭이는 그림자", "복도 벤치", "익명 편지", "Anonymous Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-assembly-sabotage-plan", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "작전 문서",
      name: "집회 방해 계획서", description: "데메니스 집회를 방해하려는 음모와 참석자 이동 계획을 담은 문서입니다.",
      acquisition: { location: "데메니스 · 아제리안 저택", mission: "재의 흔적 · 계략", guide: "‘계략’ 의뢰를 진행하고 지시서에 적힌 장소를 확인한 뒤, 클리프와 대화해 계획서를 획득합니다." },
      keywords: ["데메니스", "아제리안 저택", "재의 흔적", "집회", "방해 계획", "Assembly Sabotage Plan"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marshell-letter-sungrove", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "마셜의 편지", description: "숭그로브 저택에서 발견되는 마셜 백작부인의 편지입니다.",
      acquisition: { location: "데메니스 · 숭그로브 저택", mission: "속삭이는 그림자", guide: "저택 기억 장면을 다시 살펴보며 비지오네를 착용한 상태로 진입합니다. 뒤쪽 위층 창문으로 들어간 방의 책상을 조사합니다." },
      keywords: ["데메니스", "숭그로브 저택", "마셜", "비지오네 기억", "편지", "Marshell's Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-b-secret-letter-sungrove", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비밀 편지",
      name: "B의 비밀 편지", description: "숭그로브 저택의 방에서 마셜의 편지 옆에 놓인 비밀 편지입니다.",
      acquisition: { location: "데메니스 · 숭그로브 저택", mission: "속삭이는 그림자", guide: "저택 기억 장면을 다시 살펴 비지오네를 착용한 상태로 진입합니다. 뒤쪽 위층 창문으로 들어간 방에서 마셜의 편지 옆을 조사합니다." },
      keywords: ["데메니스", "숭그로브 저택", "B", "마셜", "비지오네 기억", "B's Secret Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-letter-of-gratitude-calphade", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "감사 편지",
      name: "칼파데의 감사 편지", description: "칼파데 해방에 힘을 보탠 이들에게 스테판 랜퍼드가 전하는 감사의 편지입니다.",
      acquisition: { location: "헤르난드 · 칼파데 인근", mission: "전장의 구원자", guide: "칼파데 해방 후 칼파데에서 병사를 만나 감사 편지를 받고, 헤르난드의 경비병에게 전달합니다." },
      keywords: ["헤르난드", "칼파데", "스테판 랜퍼드", "전장의 구원자", "감사 편지", "Letter of Gratitude from Calphade"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-hunters-letter-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "사냥꾼의 편지", description: "검은 사자를 추적하던 사냥꾼이 남긴 편지입니다.",
      acquisition: { location: "헤르난드 · 전설 사냥꾼의 오두막", mission: "어두운 재앙", guide: "전설 사냥꾼의 오두막을 방문하는 의뢰를 진행해 사냥꾼의 편지를 챙깁니다." },
      keywords: ["헤르난드", "전설 사냥꾼", "오두막", "검은 사자", "어두운 재앙", "A Hunter's Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-harris-letter-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "해리스의 편지", description: "해리스가 메이든에게 보낸 편지입니다.",
      acquisition: { location: "델레시아 · 보급품 상점 2층", mission: "친구의 조언", guide: "델레시아 보급품 상점 2층으로 올라가 편지를 읽습니다." },
      keywords: ["델레시아", "보급품 상점", "2층", "해리스", "메이든", "Harris's Letter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-secret-pact-byron-bastier-sungrove", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "비밀 협약",
      name: "바이런과 바스티에의 비밀 협약", description: "B가 바이런 백작에게 파벌을 포섭하고 세력을 확장하라고 지시한 비밀 문서입니다.",
      acquisition: { location: "데메니스 · 숭그로브 저택 현관", mission: "바스티에의 공모자들", guide: "숭그로브 저택 지하층의 기억 조각을 비지오네로 재생합니다. 기억 속에서 마셜과 바이런이 서 있는 현관 벤치 주변을 조사합니다." },
      keywords: ["데메니스", "숭그로브 저택", "현관 벤치", "바스티에의 공모자들", "비지오네 기억", "The Secret Pact of Byron and Bastier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-wildlife-park-ticket-flyer", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "입장권·전단",
      name: "야생동물 공원 입장권과 전단", description: "데메니스 야생동물 공원의 일일 입장 안내와 공연 정보를 담은 전단입니다.",
      acquisition: { location: "데메니스 · 야생동물 공원 동쪽 오솔길 끝 목조 건물", mission: "자유 탐험", guide: "공원 동쪽 오솔길을 따라 끝까지 이동해 목조 건물 안의 문서를 조사합니다." },
      keywords: ["데메니스", "야생동물 공원", "입장권", "전단", "동쪽 오솔길", "Wildlife Park Ticket", "Wildlife Park Flyer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-engineers-research-log-fulharvest", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "연구 일지",
      name: "기술자의 연구 일지", description: "기계 말의 작동 원리를 파악한 기술자가 더 강한 동력원을 찾아 공룡 화석의 관절 구조를 연구하려고 적은 기록입니다.",
      acquisition: { location: "델레시아 · 풀하비스트 인근 작업장", mission: "자유 탐험", guide: "풀하비스트 근처의 작업장을 살펴 탁자 위에 놓인 연구 일지를 조사합니다." },
      keywords: ["델레시아", "풀하비스트", "작업장", "기계 말", "공룡 화석", "Engineer's Research Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-dark-red-goblet", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품",
      name: "짙은 붉은 잔", description: "크림슨 워든이 지키는 잔으로, 사용하면 최대 기력이 영구적으로 증가합니다.",
      acquisition: { location: "데메니스 · 야생동물 공원", mission: "오염된 그레이메인", guide: "하우스 토렐 의뢰를 따라 크림슨 워든을 처치하고 보상으로 획득합니다. 잔을 사용하면 최대 기력이 증가합니다." },
      keywords: ["데메니스", "야생동물 공원", "크림슨 워든", "오염된 그레이메인", "최대 기력", "Dark Red Goblet"], rarity: "rare", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-fire-scorched-mirror-manub", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "유물",
      name: "불에 그을린 거울", description: "민웨브 요새에서 발견되는 불에 그을린 거울입니다.",
      acquisition: { location: "붉은사막 · 민웨브 요새", mission: "가면을 쓴 해방자", guide: "가면을 쓴 해방자와 싸우는 요새 안쪽 어두운 방을 살펴 조각상 주변의 거울을 줍습니다." },
      keywords: ["붉은사막", "민웨브 요새", "가면을 쓴 해방자", "거울", "불에 그을림", "Fire-Scorched Mirror"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mask-of-liberation-manub", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "가면",
      name: "해방의 가면", description: "가면을 쓴 해방자와 관련된 가면으로, 민웨브 요새에서 발견됩니다.",
      acquisition: { location: "붉은사막 · 민웨브 요새", mission: "가면을 쓴 해방자", guide: "가면을 쓴 해방자 보스가 있는 요새 안쪽 어두운 방의 조각상 주변을 조사합니다." },
      keywords: ["붉은사막", "민웨브 요새", "가면을 쓴 해방자", "조각상", "가면", "Mask of Liberation"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-note-at-mans-house-redrock", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "쪽지",
      name: "한 남자의 집에서 발견한 쪽지", description: "레드록 농장의 피해 남자가 알려준 집에서 발견되는 쪽지입니다.",
      acquisition: { location: "붉은사막 · 레드록 농장 인근의 피해 남자가 알려주는 집", mission: "피해 남자의 사연", guide: "레드록 농장에서 피해 남자와 대화해 집의 위치를 알아낸 뒤, 그 집 안에서 쪽지를 조사합니다." },
      keywords: ["붉은사막", "레드록 농장", "피해 남자", "집", "쪽지", "Note at a Man's House"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-wronged-mans-note-muiquun", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "의뢰 문서",
      name: "억울한 남자의 쪽지", description: "무이쿤에서 억울한 누명을 주장하는 남자가 가족에게 안부를 전해 달라며 건네는 쪽지입니다.",
      acquisition: { location: "붉은사막 · 무이쿤", mission: "피고인의 발자취", guide: "무이쿤에서 누명을 썼다고 주장하는 남자와 대화해 쪽지를 받은 뒤, 레드록 농장을 찾아 가족에게 그의 생존 소식을 전합니다." },
      keywords: ["무이쿤", "레드록 농장", "가족", "누명", "피고인의 발자취", "Wronged Man's Note"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-letter-from-mother-apothecary", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "편지",
      name: "어머니의 편지", description: "후회가 담긴 어머니가 아들에게 보낸 편지입니다.",
      acquisition: { location: "파이웰 · 약제사 동쪽 오두막", mission: "자유 탐험", guide: "약제사 동쪽의 오두막 안 바닥을 살펴 편지를 줍습니다." },
      keywords: ["파이웰", "약제사", "오두막", "어머니", "아들", "Letter from Mother"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-clue-from-oakenshield-manor", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 단서",
      name: "오크실드 저택의 단서", description: "세르키스 가문의 인장을 훔친 범인이 남긴 수수께끼의 편지입니다.",
      acquisition: { location: "헤르난드 · 오크실드 저택 탁자", mission: "잃어버린 인장의 비밀 · 사라진 가문의 인장", guide: "마르키스 세르키스를 만나 의뢰를 받은 뒤 저택 탁자에 놓인 편지를 읽습니다. 옆의 조각도 뒤집어 조사해 두 흔적을 모두 확인합니다." },
      keywords: ["헤르난드", "오크실드 저택", "세르키스", "가문의 인장", "수수께끼", "Clue from Oakenshield Manor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-clue-from-lioncrest-watchtower", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 단서",
      name: "라이언크레스트 감시탑의 단서", description: "세르키스 인장 도둑이 감시탑에 남긴 첫 번째 수사 흔적입니다.",
      acquisition: { location: "헤르난드 서쪽 · 라이언크레스트 감시탑 지붕 북쪽", mission: "잃어버린 인장의 비밀 · 침입자의 흔적", guide: "덩굴로 막힌 입구를 태우고 탑 안으로 들어가 지붕까지 올라갑니다. 북쪽 모서리 상자 위의 편지를 읽고, 상자를 부숴 옆에 놓인 조각의 뒷면도 조사합니다." },
      keywords: ["헤르난드", "라이언크레스트 감시탑", "지붕", "세르키스", "침입자의 흔적", "Clue from Lioncrest Watchtower"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-thiefs-first-note-torchlight", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "도둑의 흔적",
      name: "도둑의 첫 번째 쪽지", description: "세르키스 가문의 인장을 훔친 도둑이 남긴 첫 번째 쪽지입니다.",
      acquisition: { location: "헤르난드 · 횃불빛 봉화대 아래 야영지", mission: "잃어버린 인장의 비밀 · 침입자의 흔적", guide: "봉화대 꼭대기에서 지도를 얻어 읽은 뒤, 안내된 아래쪽 야영지의 텐트 앞 흙더미를 삽으로 파냅니다." },
      keywords: ["헤르난드", "횃불빛 봉화대", "세르키스", "인장 도둑", "침입자의 흔적", "The Thief's First Note"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-thiefs-second-note-everfrost", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "도둑의 흔적",
      name: "도둑의 두 번째 쪽지", description: "세르키스 인장 사건의 도둑이 에버프로스트에 남긴 두 번째 쪽지입니다.",
      acquisition: { location: "에버프로스트 · 산중 야영지", mission: "잃어버린 인장의 비밀 · 침입자의 흔적", guide: "첫 쪽지를 읽고 표시되는 에버프로스트의 산중 위치로 이동해 텐트 아래 상자를 엽니다." },
      keywords: ["에버프로스트", "산중 야영지", "세르키스", "인장 도둑", "상자", "The Thief's Second Note"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-thiefs-third-note-three-saints", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "도둑의 흔적",
      name: "도둑의 세 번째 쪽지", description: "세 성인의 폭포 인근에 숨겨진 도둑의 세 번째 쪽지입니다.",
      acquisition: { location: "헤르난드 · 세 성인의 폭포 아래 호수의 작은 섬", mission: "잃어버린 인장의 비밀 · 그림자의 흔적", guide: "세 성인의 폭포 아래 호수의 작은 섬으로 가서 덤불 옆 흙더미를 삽으로 파냅니다." },
      keywords: ["세 성인의 폭포", "호수", "작은 섬", "세르키스", "그림자의 흔적", "The Thief's Third Note"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-clue-from-duskwood", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 단서",
      name: "더스크우드의 단서", description: "세르키스 인장 도둑이 더스크우드에 남긴 수사 단서입니다.",
      acquisition: { location: "헤르난드 · 더스크우드 물가 유적", mission: "잃어버린 인장의 비밀 · 그림자의 흔적", guide: "퀘스트 표식을 따라 물가 유적의 흑백 돌판으로 가 랜턴으로 단서를 찾습니다. 흰 돌을 들어 올려 아래의 문서를 조사합니다." },
      keywords: ["더스크우드", "물가 유적", "흰 돌", "세르키스", "그림자의 흔적", "Clue from Duskwood"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-clue-from-st-halssius", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 단서",
      name: "성 할시우스의 단서", description: "세르키스 가문의 인장 행방을 추적하는 편지 단서입니다.",
      acquisition: { location: "헤르난드 · 할시우스 합류점 고대 유적", mission: "잃어버린 인장의 비밀 · 모든 것이 모이는 곳", guide: "윌리엠과 합류한 뒤 열쇠 세 개를 든 석상 아래에서 편지를 찾아 읽습니다. 함께 놓인 조각도 뒷면까지 확인합니다." },
      keywords: ["성 할시우스", "할시우스 합류점", "고대 유적", "윌리엠", "세르키스", "Clue from St. Halssius"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-clue-from-fort-anvil", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "수사 단서",
      name: "앤빌 요새의 단서", description: "앤빌 요새에서 세르키스 가문의 인장과 함께 발견되는 도둑의 단서입니다.",
      acquisition: { location: "헤르난드 · 앤빌 언덕의 앤빌 요새", mission: "잃어버린 인장의 비밀 · 앤빌 언덕의 심장", guide: "요새를 해방한 뒤 뒤편 성벽의 목조 발판과 경사로 주변을 살펴 상자를 엽니다. 인장과 단서를 회수해 세르키스에게 돌아갑니다." },
      keywords: ["앤빌 요새", "앤빌 언덕", "세르키스", "가문의 인장", "도둑", "Clue from Fort Anvil"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-dead-hunters-log-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "사냥 기록",
      name: "죽은 사냥꾼의 기록", description: "깊은 숲에서 거대한 검은 짐승에게 쫓긴 사냥꾼의 기록입니다.",
      acquisition: { location: "파이룬 · 숲속의 사냥꾼 기록 지점", mission: "지식 · 세력 의뢰", guide: "파이룬 지역 지식의 세력 의뢰 항목에서 기록 지점을 확인해 조사합니다. 현재 확인 가능한 자료에는 세부 지명이 공개되어 있지 않습니다." },
      keywords: ["파이룬", "검은 짐승", "사냥꾼", "숲", "세력 의뢰", "Dead Hunter's Log"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-lightning-struck-tree-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "벼락 맞은 나무의 기억", description: "벼락을 맞아 밑동만 남은 나무 주변에 보존된 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 불탄 나무 밑동과 폐허가 된 집 근처", mission: "자연재해 기억 조각 수집", guide: "불탄 나무 밑동 주변에서 랜턴을 들어 푸른 기억의 흔적을 찾고 비지오네로 조사합니다." },
      keywords: ["헤르난드", "벼락 맞은 나무", "불탄 나무", "랜턴", "자연재해", "Lightning-Struck Tree"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-blocked-supply-route-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "막힌 보급로의 기억", description: "헤르난드성의 보급로 봉쇄와 관련된 과거의 장면을 담은 기억 조각입니다.",
      acquisition: { location: "헤르난드성 3층 · 영주 회의실 책장 앞 탁자", mission: "기억 조각 수집", guide: "일반 열쇠로 영주 회의실에 들어가 책장 앞 탁자를 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["헤르난드성", "3층", "영주 회의실", "보급로", "랜턴", "Blocked Supply Route"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-goblin-fort-hellwood-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "헬우드 고블린 요새의 기억", description: "헤르난드성 안의 잠긴 방에서 찾아내는 헬우드 요새의 기억 조각입니다.",
      acquisition: { location: "헤르난드성 꼭대기층 · 잠긴 방의 구석 탁자 앞", mission: "기억 조각 수집", guide: "일반 열쇠로 꼭대기층의 잠긴 방을 열고 구석의 탁자 앞을 랜턴으로 조사합니다." },
      keywords: ["헤르난드성", "꼭대기층", "잠긴 방", "헬우드", "고블린 요새", "Goblin Fort of Hellwood"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-mother-and-son-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "어머니와 아들의 기억", description: "성 할시우스 치유원에 아들을 보낸 일을 후회하는 어머니의 기억입니다.",
      acquisition: { location: "헤르난드 · 할시우스 약제사 옆 버려진 건물", mission: "로스의 부탁", guide: "할시우스 약제사에서 사건을 조사할 때 옆의 버려진 건물에서 어머니의 편지를 읽고, 편지 주변을 랜턴으로 비춰 기억을 조사합니다." },
      keywords: ["헤르난드", "할시우스 약제사", "버려진 건물", "어머니의 편지", "로스의 부탁", "Mother and Son"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-stone-lantern-keepers-patrol-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "석등지기의 순찰 기억", description: "윌리엠이 수사슴 군주를 사냥하기로 결심한 순간을 담은 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 사냥꾼의 오두막에서 고대 유적 묘지로 이어지는 돌길", mission: "기억 조각 수집", guide: "사냥꾼의 오두막과 묘지 사이의 돌길을 따라가며 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["헤르난드", "사냥꾼의 오두막", "고대 유적", "묘지", "윌리엠", "Stone Lantern Keeper's Patrol"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-treetop-wagon-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "나무 위 수레의 기억", description: "커다란 나뭇가지에 수레가 걸린 장면을 담은 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 수레가 걸린 큰 나무 아래", mission: "기억 조각 수집", guide: "큰 나무와 가지에 걸린 수레를 찾아 나무 앞에서 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "큰 나무", "나뭇가지", "수레", "랜턴", "Treetop Wagon"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-abandoned-bell-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "버려진 종의 기억", description: "숲속 폐허에 쓰러져 있는 커다란 금속 종 주변의 기억 조각입니다.",
      acquisition: { location: "헤르난드 숲 · 무너진 건물 옆", mission: "기억 조각 수집", guide: "길에서 벗어나 폐허가 된 건물과 옆으로 쓰러진 큰 종을 찾고, 종 가까이에서 랜턴으로 흔적을 조사합니다." },
      keywords: ["헤르난드", "숲", "폐허", "금속 종", "랜턴", "Abandoned Bell"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-someone-under-bridge-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "다리 밑에 사는 사람의 기억", description: "댐 아래 물이 빠진 강바닥의 거처에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 댐 아래 물이 빠진 강바닥", mission: "기억 조각 수집", guide: "절벽 아래 강바닥으로 내려가 거지의 은신처를 찾고, 은신처 주변에서 랜턴으로 기억을 조사합니다." },
      keywords: ["헤르난드", "댐", "강바닥", "다리 밑", "은신처", "Someone Living Under a Bridge"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-castle-ruins-encampment-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "성터 야영지의 기억", description: "절벽 끝 작은 야영지에 남겨진 과거의 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 산길 절벽 끝의 야영지", mission: "기억 조각 수집", guide: "산길을 따라 절벽 가장자리의 작은 야영지를 찾습니다. 검은 연기가 피어오르는 야영지 주변을 랜턴으로 비춰 흔적을 조사합니다." },
      keywords: ["헤르난드", "성터", "야영지", "절벽", "검은 연기", "Castle Ruins Encampment"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-abandoned-mine-village-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "버려진 광산 마을의 기억", description: "헤르난드 남서쪽 폐허가 된 광산 마을의 기억 조각입니다.",
      acquisition: { location: "헤르난드 남서부 · 버려진 광산 마을", mission: "기억 조각 수집", guide: "남서쪽 지역의 검은 연기가 보이는 부서진 집을 찾아 집 앞을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "남서부", "광산 마을", "폐허", "검은 연기", "Abandoned Mine Village"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-abandoned-house-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "버려진 집의 기억", description: "언덕 위 버려진 집 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 언덕 위의 버려진 집", mission: "기억 조각 수집", guide: "언덕 위 버려진 집과 인근의 연기를 찾습니다. 집 옆의 흔적을 랜턴으로 비춰 기억을 조사합니다." },
      keywords: ["헤르난드", "언덕", "버려진 집", "연기", "랜턴", "Abandoned House"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-abandoned-anchor-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "버려진 닻의 기억", description: "절벽 가장자리에 놓인 버려진 닻에 얽힌 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 절벽 가장자리의 버려진 닻", mission: "기억 조각 수집", guide: "절벽 끝의 닻을 찾아 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "절벽", "닻", "해안", "랜턴", "Abandoned Anchor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-vellua-hill-archery-range-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "벨루아 언덕 궁술장의 기억", description: "벨루아 언덕 고원의 궁술장에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 벨루아 언덕 궁술장 고원 끝", mission: "기억 조각 수집", guide: "고원 가장자리의 수풀을 찾아 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "벨루아 언덕", "궁술장", "고원", "랜턴", "Vellua Hill Archery Range"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-empty-coffin-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "빈 관의 기억", description: "헤르난드의 관들이 놓인 장소에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 관이 놓인 묘지", mission: "기억 조각 수집", guide: "관들 주변에서 검은 연기가 피어오르는 지점을 찾아 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "관", "묘지", "검은 연기", "랜턴", "Empty Coffin"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-wide-roots-hideout-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "넓은 뿌리 은신처의 기억", description: "거대한 나무 뿌리 안쪽 은신처에 보존된 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 넓은 뿌리 은신처 내부", mission: "기억 조각 수집", guide: "나무에 난 문으로 은신처 안에 들어가 랜턴으로 내부의 기억 흔적을 찾습니다." },
      keywords: ["헤르난드", "넓은 뿌리", "나무", "은신처", "랜턴", "Wide Roots Hideout"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hernand-gallows", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "헤르난드 교수대의 기억", description: "헤르난드 마을 교수대에 얽힌 과거의 장면을 담은 기억 조각입니다.",
      acquisition: { location: "헤르난드 마을 · 교수대", mission: "기억 조각 수집", guide: "나무 기둥으로 된 교수대 가까이에서 랜턴으로 기억 흔적을 조사합니다." },
      keywords: ["헤르난드 마을", "교수대", "나무 기둥", "처형", "랜턴", "Hernand Gallows"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hernand-banquet-hall", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "헤르난드 연회장의 기억", description: "헤르난드 연회장 안쪽에 남겨진 과거의 장면을 담은 기억 조각입니다.",
      acquisition: { location: "헤르난드 마을 · 연회장 안쪽", mission: "기억 조각 수집", guide: "연회장 뒤편으로 들어가 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드 마을", "연회장", "실내", "랜턴", "과거", "Hernand Banquet Hall"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-rockshard-valley-ruins", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "바위조각 계곡 유적의 기억", description: "바위조각 계곡 유적의 두 계단 사이에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 바위조각 계곡 유적", mission: "기억 조각 수집", guide: "유적의 모닥불에서 쌍둥이 계단 사이의 폐허로 이동해 랜턴으로 흔적을 조사합니다." },
      keywords: ["크림슨 사막", "바위조각 계곡", "유적", "쌍둥이 계단", "모닥불", "Rockshard Valley Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-abandoned-house-water-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "물 위 버려진 집의 기억", description: "데메니스 호수 위 목조 건물에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 호수 위 목조 건물", mission: "기억 조각 수집", guide: "호수 안의 목조 건물로 들어가 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "호수", "목조 건물", "버려진 집", "랜턴", "Abandoned House on the Water"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-branch-of-birds-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "새들의 나뭇가지 기억", description: "파이룬 습지의 시든 나무 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 습지의 시든 나무", mission: "기억 조각 수집", guide: "습지의 탁 트인 곳에서 시든 나무를 찾고 나무 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["파이룬", "습지", "시든 나무", "새", "랜턴", "Branch of Birds"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-shipwreck-oak-barrel-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "난파선의 참나무 통 기억", description: "파이룬 강가의 난파선 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 강가의 난파선", mission: "기억 조각 수집", guide: "강가의 부서진 배들 곁에서 참나무 통 주변을 랜턴으로 비춰 기억 흔적을 조사합니다." },
      keywords: ["파이룬", "강", "난파선", "참나무 통", "랜턴", "Shipwreck Oak Barrel"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-snowy-plains-hearth-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "설원의 화톳불 기억", description: "파이룬 설원 야영지의 천막 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 설원 화톳불 야영지", mission: "기억 조각 수집", guide: "화톳불 곁 천막 앞에 서서 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["파이룬", "설원", "화톳불", "천막", "야영지", "Snowy Plains Hearth"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-vatnholl-camp-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "바트놀 야영지의 기억", description: "바트놀 요새 북동쪽 작은 야영지에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 바트놀 요새 북동쪽 야영지", mission: "기억 조각 수집", guide: "요새 북동쪽의 작은 야영지에서 모닥불과 천막 주변을 랜턴으로 비춰 기억을 조사합니다." },
      keywords: ["파이룬", "바트놀 요새", "북동쪽", "야영지", "천막", "Vat'nholl Camp"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-future-of-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "데메니스의 미래 기억", description: "데메니스 성 1층의 작은 방에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 성 1층 작은 방", mission: "기억 조각 수집", guide: "성 1층 작은 방에서 붉은 깃발 사이를 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["데메니스", "성", "1층", "붉은 깃발", "랜턴", "Future of Demeniss"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-stories-of-the-maids-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "하녀들의 이야기 기억", description: "데메니스 성 1층 계단 아래에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 성 · 1층 계단 아래", mission: "기억 조각 수집", guide: "계단 아래 수납장 앞을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["데메니스 성", "1층", "계단", "수납장", "하녀", "Stories of the Maids"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hayroof-farm-fireflies-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "헤이루프 농장의 반딧불 기억", description: "헤이루프 농장 바깥의 쓰러진 나무 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 헤이루프 농장 야외", mission: "기억 조각 수집", guide: "농장 주변의 쓰러진 나무를 찾아 나무 곁을 랜턴으로 비춰 조사합니다." },
      keywords: ["데메니스", "헤이루프 농장", "쓰러진 나무", "반딧불", "야외", "Hayroof Farm Fireflies"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-blood-coronation-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "피의 대관식 기억", description: "데메니스 성 2층 집무실에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 성 · 2층 집무실", mission: "기억 조각 수집", guide: "집무실 책상들 사이를 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스 성", "2층", "집무실", "대관식", "랜턴", "The Blood Coronation"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-old-battlefield-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "옛 전장의 기억", description: "파이룬의 작은 묘지에 남겨진 전장의 기억 조각입니다.",
      acquisition: { location: "파이룬 · 작은 묘지", mission: "기억 조각 수집", guide: "작은 묘지 안에서 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["파이룬", "옛 전장", "묘지", "무덤", "랜턴", "Old Battlefield"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-old-tree-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "오래된 나무의 기억", description: "파이룬 강가의 시든 나무 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 강가의 시든 나무", mission: "기억 조각 수집", guide: "강가의 시든 나무를 찾아 나무 바로 옆을 랜턴으로 비춰 조사합니다." },
      keywords: ["파이룬", "강", "시든 나무", "오래된 나무", "랜턴", "Old Tree"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hat-shaped-boulder", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "모자 모양 바위의 기억", description: "모자처럼 생긴 바위 꼭대기에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 모자 모양 바위 꼭대기", mission: "기억 조각 수집", guide: "바위 꼭대기 가장자리의 상자 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["크림슨 사막", "바위", "상자", "절벽", "랜턴", "Hat Shaped Boulder"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-savage-fangs-monument", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "야만의 송곳니 기념비 기억", description: "섬 북쪽 끝의 야만의 송곳니 기념비에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 야만의 송곳니 기념비 섬 북단", mission: "기억 조각 수집", guide: "섬의 가장 북쪽 가장자리에서 작은 상자 더미 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["크림슨 사막", "야만의 송곳니", "기념비", "섬", "상자", "Savage Fangs Monument"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-painted-cavern-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "채색 동굴의 기억", description: "데메니스 안개장막 숲의 채색 동굴 안에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 안개장막 숲 채색 동굴", mission: "기억 조각 수집", guide: "동굴 안쪽 물가 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "안개장막 숲", "채색 동굴", "물가", "랜턴", "Painted Cavern"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hunters-of-odeck-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "오덱 사냥꾼의 기억", description: "파이룬 피트폴 야영지의 천막 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 피트폴 야영지", mission: "기억 조각 수집", guide: "야영지 천막 가까이에서 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["파이룬", "오덱", "피트폴 야영지", "사냥꾼", "천막", "Hunters of Odeck"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-signs-of-misfortune-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "불운의 징조 기억", description: "파이룬의 잠긴 큰 나무 은신처 안에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 롱리프 셰이드 은신처 내부", mission: "기억 조각 수집", guide: "큰 나무 안의 잠긴 은신처에 들어가 내부를 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["파이룬", "롱리프 셰이드", "큰 나무", "잠긴 은신처", "랜턴", "Signs of Misfortune"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-five-finger-mountain-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "다섯 손가락 산의 기억", description: "파이룬 다섯 손가락 산의 아비스 화톳불 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 다섯 손가락 산 아비스 화톳불", mission: "기억 조각 수집", guide: "아비스 화톳불 바로 옆을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["파이룬", "다섯 손가락 산", "아비스 화톳불", "산", "랜턴", "Five-Finger Mountain"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-cabin-waterfall-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "폭포 옆 오두막의 기억", description: "델레시아의 폭포 옆 오두막에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 폭포 옆 오두막", mission: "기억 조각 수집", guide: "오두막 옆에 피어오르는 연기를 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["델레시아", "폭포", "오두막", "연기", "랜턴", "Cabin by the Waterfall"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-dolmen-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "고인돌의 기억", description: "델레시아의 거대한 돌무덤 남동쪽에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 거대한 고인돌 남동쪽", mission: "기억 조각 수집", guide: "큰 돌들이 모인 고인돌의 남동쪽 면을 랜턴으로 비춰 조사합니다." },
      keywords: ["델레시아", "고인돌", "거대한 돌", "남동쪽", "랜턴", "Dolmen"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-wildlife-park-passageway-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "야생공원 샛길의 기억", description: "데메니스 야생공원 외벽의 비밀 통로 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 야생공원 외벽 비밀 통로", mission: "기억 조각 수집", guide: "야생공원 바깥에서 벽의 작은 통로 입구를 찾아 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["데메니스", "야생공원", "외벽", "비밀 통로", "랜턴", "Wildlife Park Passageway"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-clifftop-coffin-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "절벽 위 관의 기억", description: "델레시아 절벽 꼭대기의 바위 위에 놓인 관과 관련된 기억 조각입니다.",
      acquisition: { location: "델레시아 · 절벽 꼭대기 바위", mission: "기억 조각 수집", guide: "절벽 꼭대기의 바위 위에 올라 랜턴으로 주변의 기억 흔적을 찾습니다." },
      keywords: ["델레시아", "절벽", "관", "바위", "랜턴", "Clifftop Coffin"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-unidentifiable-corpse-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "정체불명 시신의 기억", description: "데메니스의 파괴된 야영지에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 파괴된 야영지", mission: "기억 조각 수집", guide: "야영지 모닥불 곁을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["데메니스", "야영지", "시신", "모닥불", "랜턴", "Unidentifiable Corpse"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-skull-and-sword-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "해골과 검의 기억", description: "데메니스의 시든 나무와 해골 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 시든 나무 곁의 해골", mission: "기억 조각 수집", guide: "시든 나무 가까이 놓인 해골을 찾아 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["데메니스", "시든 나무", "해골", "검", "랜턴", "Skull and Sword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-reventine-winery-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "레벤틴 와이너리의 기억", description: "데메니스 레벤틴 와이너리 건물 옆 탁자에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 레벤틴 와이너리", mission: "기억 조각 수집", guide: "와이너리 건물 옆 탁자 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "레벤틴", "와이너리", "탁자", "랜턴", "Reventine Winery"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-restricted-area-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "출입 제한 구역의 기억", description: "데메니스 난파선과 야영지 모닥불 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 난파선 옆 야영지", mission: "기억 조각 수집", guide: "난파선 옆 모닥불 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["데메니스", "출입 제한", "난파선", "야영지", "모닥불", "Restricted Area"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-volstein-ruins-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "볼슈타인 유적의 기억", description: "파이룬 볼슈타인 유적의 바위 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 볼슈타인 유적", mission: "기억 조각 수집", guide: "유적 안의 바위 주변을 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["파이룬", "볼슈타인", "유적", "바위", "랜턴", "Volstein Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-verheim-ruins-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "베르하임 유적의 기억", description: "파이룬 베르하임 유적 꼭대기 항아리 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 베르하임 유적 꼭대기", mission: "기억 조각 수집", guide: "유적 꼭대기에 놓인 항아리 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["파이룬", "베르하임", "유적", "항아리", "꼭대기", "Verheim Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-myardin-ludvig-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "뮈르딘과 루트비히의 기억", description: "파이룬 애시클로 요새 아래 용암 동굴에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 실버울프 산 용암 동굴 계단 위", mission: "기억 조각 수집", guide: "애시클로 요새 아래 용암 동굴로 들어가 계단 위쪽을 랜턴으로 비춰 기억을 조사합니다." },
      keywords: ["파이룬", "뮈르딘", "루트비히", "애시클로 요새", "실버울프 산", "Myurdin and Ludvig"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-axe-studded-tree-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "도끼 박힌 나무의 기억", description: "파이룬 도시 북쪽의 쓰러진 나무에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 도시 북쪽 · 쓰러진 나무", mission: "기억 조각 수집", guide: "도시 북쪽의 쓰러진 나무를 찾아 나무 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["파이룬", "도시 북쪽", "쓰러진 나무", "도끼", "랜턴", "Axe-Studded Tree"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-antumbras-ritual-site-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "안툼브라 의식터의 기억", description: "파이룬 물가의 기도 장소에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 물가의 안툼브라 의식터", mission: "기억 조각 수집", guide: "기도 장소의 바위 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["파이룬", "안툼브라", "의식터", "기도 장소", "물가", "Antumbra's Ritual Site"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-freesword-dwelling-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "자유검객 거처의 기억", description: "델레시아 자유검객 거처의 모닥불 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 자유검객 거처", mission: "기억 조각 수집", guide: "거처 안의 모닥불 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["델레시아", "자유검객", "거처", "모닥불", "랜턴", "Freesword Dwelling"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-wooden-pavilion-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "목조 정자의 기억", description: "델레시아 성 남서쪽 쉼터에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 성 남서쪽 · 목조 쉼터", mission: "기억 조각 수집", guide: "델레시아 성 남서쪽의 지붕 있는 쉼터 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["델레시아", "성 남서쪽", "목조 정자", "쉼터", "랜턴", "Wooden Pavilion"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-rocking-boulder-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "흔들바위의 기억", description: "델레시아 기어멜트 과자점 남서쪽의 큰 바위에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 기어멜트 과자점 남서쪽 큰 바위", mission: "기억 조각 수집", guide: "큰 바위 바로 앞에 서서 랜턴으로 주변의 기억 흔적을 조사합니다." },
      keywords: ["델레시아", "기어멜트 과자점", "남서쪽", "큰 바위", "랜턴", "Rocking Boulder"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-ridgehunter-tannery-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "능선 사냥꾼 무두장이의 기억", description: "파이룬 언덕 위 작은 집의 바깥 탁자에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 언덕 위 무두장이의 집", mission: "기억 조각 수집", guide: "작은 언덕 위 집 바깥의 탁자 주변을 랜턴으로 비춰 흔적을 찾습니다." },
      keywords: ["파이룬", "능선 사냥꾼", "무두장이", "언덕", "탁자", "Ridgehunter Tannery"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-azerian-manor-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아제리안 저택의 기억", description: "데메니스 아제리안 저택 1층의 그림과 식탁 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 아제리안 저택 1층", mission: "기억 조각 수집", guide: "여인의 그림과 식탁이 있는 곳 앞을 랜턴으로 비춰 기억 흔적을 조사합니다." },
      keywords: ["데메니스", "아제리안 저택", "1층", "그림", "식탁", "Azerian Manor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-fireside-story-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "벽난로 이야기 기억", description: "아제리안 저택 위층 침실의 벽난로에 얽힌 기억 조각입니다.",
      acquisition: { location: "데메니스 · 아제리안 저택 위층 침실", mission: "기억 조각 수집", guide: "침실 안 벽난로 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "아제리안 저택", "침실", "벽난로", "랜턴", "Fireside Story"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bountiful-harvest-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "풍성한 수확의 기억", description: "아제리안 저택 1층 부엌에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 아제리안 저택 1층 부엌", mission: "기억 조각 수집", guide: "부엌 안을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["데메니스", "아제리안 저택", "부엌", "수확", "랜턴", "Bountiful Harvest"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-lady-azerian-whereabouts-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아제리안 부인의 행방 기억", description: "선그로브 저택 2층 서재에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 선그로브 저택 2층 서재", mission: "기억 조각 수집", guide: "서재 책상 옆면을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "선그로브 저택", "2층", "서재", "책상", "Lady Azerian's Whereabouts"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-byron-manor-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "바이런 저택의 기억", description: "윈드미어 저택 서재의 긴 탁자 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 윈드미어 저택 서재", mission: "기억 조각 수집", guide: "서재 안 긴 탁자 주변을 랜턴으로 비춰 흔적을 조사합니다." },
      keywords: ["데메니스", "윈드미어 저택", "바이런 저택", "서재", "긴 탁자", "Memory of Byron Manor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bloody-farmhouse-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "피로 물든 농가의 기억", description: "데메니스의 연기가 피어오르는 농가 옆 들판에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 연기 나는 농가 옆 들판", mission: "기억 조각 수집", guide: "앞쪽에 연기가 보이는 집을 찾은 뒤 집 옆 들판을 랜턴으로 비춰 조사합니다." },
      keywords: ["데메니스", "농가", "연기", "들판", "랜턴", "Bloody Farmhouse"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bastiers-co-conspirators-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "바스티에의 공모자들 기억", description: "선그로브 저택 1층 복도에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 선그로브 저택 1층 복도", mission: "기억 조각 수집", guide: "저택에 들어가 1층 복도를 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "선그로브 저택", "1층", "복도", "바스티에", "Bastier's Co-conspirators"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-st-halssius-house-healing-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "성 할시우스 치유원의 기억", description: "데메니스 성 할시우스 치유원 동쪽 우물 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 성 할시우스 치유원 동쪽", mission: "기억 조각 수집", guide: "치유원 동쪽의 우물 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "성 할시우스", "치유원", "동쪽", "우물", "St. Halssius's House of Healing"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-patient-and-crows-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "환자와 까마귀의 기억", description: "할시우스 목장 동쪽 제단에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 할시우스 목장 동쪽 제단", mission: "기억 조각 수집", guide: "제단 앞쪽을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["데메니스", "할시우스 목장", "동쪽", "제단", "까마귀", "The Patient and the Crows"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-abandoned-ranch-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "버려진 목장의 기억", description: "할시우스 목장 모닥불 옆에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 할시우스 목장", mission: "기억 조각 수집", guide: "목장 안 모닥불 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "할시우스 목장", "버려진 목장", "모닥불", "랜턴", "Abandoned Ranch"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-cliff-edge-altar-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "절벽 끝 제단의 기억", description: "데메니스 산 정상 제단에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 산 정상 제단", mission: "기억 조각 수집", guide: "산 위 제단 앞을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["데메니스", "산 정상", "절벽", "제단", "랜턴", "Cliff Edge Altar"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-stranded-merchant-vessel-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "좌초한 상선의 기억", description: "데메니스 난파선 옆에 좌초한 상선의 기억 조각입니다.",
      acquisition: { location: "데메니스 · 좌초한 상선", mission: "기억 조각 수집", guide: "난파선 측면의 통 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "좌초", "상선", "난파선", "통", "Stranded Merchant Vessel"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hollow-tree-recollection-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "속 빈 나무의 기억", description: "데메니스의 속 빈 나무줄기 안에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 속 빈 나무줄기", mission: "기억 조각 수집", guide: "속이 빈 나무줄기 안으로 들어가 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["데메니스", "속 빈 나무", "나무줄기", "숲", "랜턴", "Hollow Tree Recollection"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-wings-of-steel-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "강철의 날개의 기억", description: "델레시아 연구소 안뜰 분수 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 연구소 안뜰", mission: "기억 조각 수집", guide: "연구소 안뜰의 분수 앞을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["델레시아", "연구소", "안뜰", "분수", "랜턴", "Wings of Steel"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-mushroom-rock", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "버섯 바위의 기억", description: "깔때기처럼 생긴 바위 아래에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 버섯 바위 아래", mission: "기억 조각 수집", guide: "버섯처럼 생긴 큰 바위의 밑동을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["크림슨 사막", "버섯 바위", "깔때기 바위", "밑동", "랜턴", "Mushroom Rock"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-skull-collectors-wagon-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "해골 수집가의 수레 기억", description: "델레시아 길가의 부서진 수레 옆에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 길가의 부서진 수레", mission: "기억 조각 수집", guide: "도로 옆에 망가진 수레를 찾아 수레 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["델레시아", "해골 수집가", "수레", "부서진 수레", "길가", "The Skull Collector's Wagon"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-mysterious-cave-entrance-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "수수께끼 동굴 입구의 기억", description: "데메니스 진실의 문 유적 건너편 산의 무너진 물가 통로에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 진실의 문 유적 건너편 산기슭", mission: "기억 조각 수집", guide: "물가의 무너진 통로와 계단을 찾아 계단 위쪽을 랜턴으로 비춰 흔적을 조사합니다." },
      keywords: ["데메니스", "진실의 문 유적", "동굴 입구", "무너진 통로", "물가", "Mysterious Cave Entrance"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-giants-boot-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "거인의 장화 바위 기억", description: "데메니스에 거대한 장화처럼 보이는 바위에 얽힌 기억 조각입니다.",
      acquisition: { location: "데메니스 · 거인의 장화 바위", mission: "기억 조각 수집", guide: "장화 모양의 거대한 바위를 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["데메니스", "거인", "장화", "바위", "랜턴", "Giant's Boot"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-smugglers-dock-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "밀수업자 부두의 기억", description: "데메니스 밀수업자 부두 건물 뒤편 계단에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 밀수업자 부두", mission: "기억 조각 수집", guide: "건물 뒤편 모닥불 옆에 서서 계단 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["데메니스", "밀수업자", "부두", "모닥불", "계단", "Smugglers' Dock"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-dyer-on-the-water-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "물레방앗간 염색공의 기억", description: "데메니스 물레방아 건물 입구에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 물레방아 건물", mission: "기억 조각 수집", guide: "물레방아가 있는 건물의 입구 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["데메니스", "물레방아", "염색공", "건물", "입구", "Dyer on the Water"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-desert-shipwreck", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "사막 난파선의 기억", description: "크림슨 사막의 난파선 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 난파선", mission: "기억 조각 수집", guide: "사막의 난파선을 찾아 선체 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["크림슨 사막", "사막", "난파선", "선체", "랜턴", "Desert Shipwreck"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-sacred-chalice", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "성배의 기억", description: "크림슨 사막 구덩이 가장자리에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 구덩이 가장자리", mission: "기억 조각 수집", guide: "구덩이 가장자리에서 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["크림슨 사막", "성배", "구덩이", "가장자리", "랜턴", "Sacred Chalice"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-square-rock", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "네모난 바위의 기억", description: "크림슨 사막 물가의 네모난 바위 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 물가의 네모난 바위", mission: "기억 조각 수집", guide: "해안가 네모난 바위 옆에서 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["크림슨 사막", "해안", "물가", "네모난 바위", "랜턴", "Square Rock"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-mental-reconditioning-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "정신 재교육의 기억", description: "델레시아 성 1층 고문실에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 성 1층 · 고문실", mission: "기억 조각 수집", guide: "고문실 안을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["델레시아", "성", "1층", "고문실", "기억", "Mental Reconditioning"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-remote-ruins", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "외딴 유적의 기억", description: "섬 유적 중앙의 덩굴 뒤에 숨겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 섬의 외딴 유적", mission: "기억 조각 수집", guide: "유적 중앙을 덮은 덩굴을 불태운 뒤 드러난 곳을 랜턴으로 비춰 조사합니다." },
      keywords: ["크림슨 사막", "섬", "유적", "덩굴", "불태우기", "Remote Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-old-quarry", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "옛 채석장의 기억", description: "크림슨 사막 도로 옆 부서진 수레에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 사막 · 옛 채석장 인근 도로", mission: "기억 조각 수집", guide: "도로에서 가장 가까운 부서진 수레를 찾아 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["크림슨 사막", "옛 채석장", "도로", "부서진 수레", "랜턴", "Old Quarry"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-empty-grave-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "빈 무덤의 기억", description: "델레시아 원형 연못 중앙의 무덤에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 원형 연못 중앙", mission: "기억 조각 수집", guide: "연못 중앙의 바위 무덤 주변을 랜턴으로 비춰 기억 흔적을 조사합니다." },
      keywords: ["델레시아", "원형 연못", "무덤", "바위", "랜턴", "Empty Grave"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-broken-raft-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "부서진 뗏목의 기억", description: "데메니스의 작은 바위섬에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 작은 바위섬", mission: "기억 조각 수집", guide: "작은 바위섬의 아비스 화톳불 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["데메니스", "바위섬", "부서진 뗏목", "아비스 화톳불", "랜턴", "Broken Raft"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-remains-of-giants-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "거인들의 유해 기억", description: "파이룬 백색 황무지 성소의 거대한 해골 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 백색 황무지 성소", mission: "기억 조각 수집", guide: "성소의 거대한 해골 앞에서 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["파이룬", "백색 황무지 성소", "거인", "해골", "랜턴", "Remains of the Giants"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hernand-office", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "헤르난드성 집무실의 기억", description: "헤르난드성 2층 연회실에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드성 2층 · 복도 끝 연회실", mission: "소식 · 메인 퀘스트", guide: "메인 퀘스트 '소식' 진행 중 복도 끝 문으로 연회실에 들어가 탁자 주변을 랜턴으로 비춥니다." },
      keywords: ["헤르난드성", "2층", "연회실", "소식", "메인 퀘스트", "Hernand Office"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bandits-victims-bones-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "산적 희생자들의 뼈 기억", description: "델레시아 유적 끝자락에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 유적 끝의 오솔길", mission: "기억 조각 수집", guide: "유적에서 길 끝까지 이동해 주변을 랜턴으로 비춰 기억 흔적을 조사합니다." },
      keywords: ["델레시아", "유적", "산적", "희생자", "뼈", "Bones of the Bandits' Victims"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-shipyard-wood-knot-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "브라브고르크 조선소 나무 매듭의 기억", description: "델레시아 브라브고르크 조선소 아래 죽은 나무 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 브라브고르크 조선소 아래", mission: "기억 조각 수집", guide: "조선소 아래쪽 죽은 나무 주변을 랜턴으로 비춰 흔적을 찾습니다." },
      keywords: ["델레시아", "브라브고르크 조선소", "죽은 나무", "나무 매듭", "랜턴", "Shipyard Wood Knot"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-sky-galleon-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "하늘 범선의 기억", description: "델레시아에서 건조 중인 범선의 선미 꼭대기에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 건조 중인 하늘 범선", mission: "기억 조각 수집", guide: "배의 가장 높은 선미 부분으로 올라가 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["델레시아", "하늘 범선", "선박 건조", "선미", "랜턴", "Sky Galleon"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-marnis-manor-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "마르니 저택의 기억", description: "델레시아 박물관의 그림 뒤 장치에서 여는 기억 조각입니다.",
      acquisition: { location: "델레시아 · 박물관", mission: "11장 진행", guide: "11장에서 박물관에 도착한 뒤 그림 뒤 장치에 비지오네 헬멧을 연결해 기억을 확인합니다." },
      keywords: ["델레시아", "박물관", "11장", "비지오네", "장치", "Marni's Manor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-experiment-to-reach-marni-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "마르니에게 닿기 위한 실험 기억", description: "델레시아의 우리와 케이블 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 우리와 케이블이 있는 구역", mission: "기억 조각 수집", guide: "우리와 케이블 앞에 서서 랜턴으로 기억 흔적을 조사합니다." },
      keywords: ["델레시아", "마르니", "실험", "우리", "케이블", "An Experiment to Reach Marni"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-marnis-secret-laboratory-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "마르니 비밀 연구소의 기억", description: "마르니 은신처 안 원형 문과 케이블 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 마르니 은신처 내부", mission: "기억 조각 수집", guide: "케이블이 연결된 원형 문 바로 앞에서 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["델레시아", "마르니 은신처", "비밀 연구소", "원형 문", "케이블", "Marni's Secret Laboratory"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-sinkhole-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "싱크홀의 기억", description: "델레시아 구덩이 위쪽 가장자리에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 싱크홀 위쪽 가장자리", mission: "기억 조각 수집", guide: "구덩이 위층 가장자리를 따라 랜턴으로 기억 흔적을 조사합니다." },
      keywords: ["델레시아", "싱크홀", "구덩이", "위층", "가장자리", "Sinkhole"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-statue-goddess-justice-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "정의의 여신상 기억", description: "헤르난드 정의의 여신상 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 정의의 여신상 앞", mission: "기억 조각 수집", guide: "계단을 바라본 상태에서 왼쪽 지면을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["헤르난드", "정의의 여신상", "계단", "왼쪽", "랜턴", "Statue of the Goddess of Justice"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-serkiss-study-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "세르키스의 서재 기억", description: "헤르난드 세르키스의 위층 집무실에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 세르키스 저택 위층 집무실", mission: "기억 조각 수집", guide: "원탁 근처 지도가 놓인 곳 앞을 랜턴으로 비춰 조사합니다." },
      keywords: ["헤르난드", "세르키스", "저택", "위층", "지도", "Serkis's Study"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-lioncrest-manor-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "라이언크레스트 저택의 기억", description: "헤르난드 라이언크레스트 저택 위층 서재에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 라이언크레스트 저택 위층", mission: "기억 조각 수집", guide: "위층 책상 앞에서 랜턴으로 기억의 흔적을 찾습니다." },
      keywords: ["헤르난드", "라이언크레스트 저택", "위층", "책상", "랜턴", "Lioncrest Manor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-communal-ritual-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "공동 의식의 기억", description: "파이룬 호수 중앙 섬의 제단에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 호수 중앙 섬 제단", mission: "기억 조각 수집", guide: "계단을 올라 섬의 제단에 도착한 뒤 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["파이룬", "호수", "섬", "제단", "의식", "Communal Ritual"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-dante-and-the-bleed-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "단테와 출혈의 기억", description: "헤르난드의 집 안에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 집 내부", mission: "기억 조각 수집", guide: "집 안 한가운데에서 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "집", "단테", "출혈", "실내", "Dante and the Bleed"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-halssius-apothecary-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "할시우스 약제사의 기억", description: "헤르난드 연금술 오두막의 조제대 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 할시우스 약제사 연금술 오두막", mission: "기억 조각 수집", guide: "연금술 조제대 앞을 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["헤르난드", "할시우스 약제사", "연금술", "오두막", "조제대", "Halssius Apothecary"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-swords-grave-and-throne-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "검의 무덤과 왕좌 기억", description: "파이룬 위스퍼리프 유적 계단 아래에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 위스퍼리프 유적 계단", mission: "기억 조각 수집", guide: "연기 흔적이 보이는 계단 아래쪽을 랜턴으로 비춰 조사합니다." },
      keywords: ["파이룬", "위스퍼리프 유적", "계단", "검의 무덤", "왕좌", "The Sword's Grave and Throne"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-burial-mound-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "고분의 기억", description: "파이룬 발그린드 무덤 입구에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 발그린드 무덤 입구", mission: "기억 조각 수집", guide: "무덤 입구 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["파이룬", "발그린드 무덤", "고분", "입구", "랜턴", "Burial Mound"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-news-of-war-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "전쟁 소식의 기억", description: "헤르난드 오두막 현관 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 오두막 앞", mission: "기억 조각 수집", guide: "오두막 문 앞을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "오두막", "현관", "전쟁", "랜턴", "News of War"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-suspicious-sculptor-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "수상한 조각가의 기억", description: "헤르난드의 작은 성 모형 근처에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 작은 성 모형 근처", mission: "기억 조각 수집", guide: "미니어처 성 모형과 나무 경사로를 찾아 경사로 앞을 랜턴으로 비춰 조사합니다." },
      keywords: ["헤르난드", "조각가", "미니어처 성", "나무 경사로", "랜턴", "A Suspicious Sculptor"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-birch-forest-grave-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "자작나무 숲 무덤의 기억", description: "사냥꾼의 오두막 남동쪽 묘지 언덕에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 사냥꾼의 오두막 남동쪽 묘지", mission: "기억 조각 수집", guide: "언덕 위 영묘로 이어지는 계단을 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["헤르난드", "자작나무 숲", "사냥꾼의 오두막", "묘지", "영묘", "Birch Forest Grave"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-riverward-outpost-dispatch-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "리버워드 전초기지 파견 기록 기억", description: "헤르난드 리버워드 전초기지의 잠긴 작은 건물에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 리버워드 전초기지", mission: "기억 조각 수집", guide: "일반 열쇠로 작은 건물 문을 열고 실내를 랜턴으로 비춰 조사합니다." },
      keywords: ["헤르난드", "리버워드", "전초기지", "일반 열쇠", "파견 기록", "Riverward Outpost Dispatch"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-mysterious-giant-tower-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "수수께끼 거대 탑의 기억", description: "헤르난드 절벽의 야영지에서 멀리 보이는 거대한 탑에 얽힌 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 절벽 끝 작은 야영지", mission: "기억 조각 수집", guide: "절벽 가장자리에서 먼 탑을 바라보며 랜턴의 푸른 반응을 따라 기억 흔적을 조사합니다." },
      keywords: ["헤르난드", "거대 탑", "절벽", "야영지", "랜턴", "Mysterious Giant Tower"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-glenbright-manor-storage-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "글렌브라이트 저택 창고의 기억", description: "헤르난드 글렌브라이트 저택의 작은 창고에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 글렌브라이트 저택 창고", mission: "기억 조각 수집", guide: "창고 안 벽난로와 조각상 앞을 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["헤르난드", "글렌브라이트 저택", "창고", "벽난로", "조각상", "Glenbright Manor Storage"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-ominous-prophecy-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "불길한 예언의 기억", description: "헤르난드 언덕 꼭대기 오두막에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 언덕 꼭대기 오두막", mission: "기억 조각 수집", guide: "오두막 안 침대 앞을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "언덕", "오두막", "침대", "예언", "Ominous Prophecy"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-dire-situation-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "위급한 상황의 기억", description: "헤르난드 씨 헤이즈 난파 잔해 해적 야영지에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 씨 헤이즈 난파 잔해 야영지", mission: "기억 조각 수집", guide: "상자와 보물 사이, 모닥불 주변을 랜턴으로 비춰 기억 흔적을 조사합니다." },
      keywords: ["헤르난드", "씨 헤이즈", "난파 잔해", "해적 야영지", "모닥불", "Dire Situation"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-alchemists-chamber-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "연금술사의 방 기억", description: "헤르난드성 연금술사의 방 아비스 게이트 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드성 · 연금술사의 방", mission: "신비한 열쇠 퀘스트", guide: "신비한 열쇠 퀘스트에서 방문하는 아비스 게이트 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["헤르난드성", "연금술사의 방", "아비스 게이트", "신비한 열쇠", "랜턴", "The Alchemist's Chamber"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-unknown-cave-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "이름 없는 동굴의 기억", description: "헤르난드 동굴 입구 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 동굴 입구", mission: "기억 조각 수집", guide: "동굴 입구 앞에서 랜턴으로 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "동굴", "입구", "탐험", "랜턴", "Unknown Cave"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-report-on-roothold-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "루트홀드 보고서의 기억", description: "헤르난드성 1층 왼쪽 잠긴 방 안에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드성 1층 · 왼쪽 잠긴 방", mission: "기억 조각 수집", guide: "일반 열쇠로 문을 열고 방 안쪽을 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["헤르난드성", "1층", "잠긴 방", "일반 열쇠", "루트홀드", "Report on Roothold"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-sword-of-the-cursed-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "저주받은 검의 기억", description: "헤르난드 용석실 입구에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 용석실 입구", mission: "기억 조각 수집", guide: "용석실 문 앞을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "용석실", "문", "저주받은 검", "랜턴", "Sword of the Cursed"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-pot-artisans-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "도공들의 기억", description: "헤르난드 큰 가마 근처 도로에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 큰 가마와 인근 도로", mission: "기억 조각 수집", guide: "대형 가마 주변 도로를 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["헤르난드", "도공", "가마", "도로", "도자기", "Pot Artisans"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-right-hand-boulder-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "오른손 바위의 기억", description: "헤르난드 산 정상 검은 연기 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 산 정상", mission: "기억 조각 수집", guide: "정상에서 검은 연기를 찾고 북서쪽 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["헤르난드", "산 정상", "검은 연기", "북서쪽", "바위", "Right Hand Boulder"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-guardian-deity-altar-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "수호신 제단의 기억", description: "헤르난드 그린필드 고원 정착지의 돌 제단 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 그린필드 고원 작은 정착지", mission: "기억 조각 수집", guide: "정착지 안 돌 제단 앞을 랜턴으로 비춰 기억 흔적을 찾습니다." },
      keywords: ["헤르난드", "그린필드 고원", "정착지", "돌 제단", "수호신", "Guardian Deity Altar"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bountys-net-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "현상금의 그물 기억", description: "헤르난드 바운티스 넷 부두의 통 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 바운티스 넷 부두", mission: "기억 조각 수집", guide: "부두 위 통 앞을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "바운티스 넷", "부두", "통", "랜턴", "Bounty's Net"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bluemont-manor-alley-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "블루몬트 저택 골목의 기억", description: "헤르난드 블루몬트 저택 옆 골목의 상자 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 블루몬트 저택 옆 골목", mission: "기억 조각 수집", guide: "저택 옆 골목의 상자 앞을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["헤르난드", "블루몬트 저택", "골목", "상자", "랜턴", "Bluemont Manor Alley"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-strange-skull-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "기이한 해골의 기억", description: "페르윈 요새 남쪽 나무 오두막 안에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 페르윈 요새 남쪽 오두막", mission: "기억 조각 수집", guide: "오두막 안 해골 근처를 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "페르윈 요새", "남쪽", "오두막", "해골", "A Strange Skull"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-demeniss-orphanage", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "데메니스 고아원의 기억", description: "데메니스 고아원의 잠긴 건물 안 침대 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 고아원 잠긴 건물", mission: "기억 조각 수집", guide: "건물 앞 수레 두 대를 기준으로 잠긴 건물을 찾아 침대 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["데메니스", "고아원", "잠긴 건물", "수레", "침대", "Demeniss Orphanage"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-crows-ambush-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "까마귀의 습격 기억", description: "데메니스 고아원 큰 건물의 부엌 조리대 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 고아원 큰 건물", mission: "기억 조각 수집", guide: "큰 건물 안 부엌 조리대 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["데메니스", "고아원", "큰 건물", "부엌", "조리대", "Crow's Ambush"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-oakenshield-reception-room-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "오켄실드 저택 응접실의 기억", description: "헤르난드 오켄실드 저택 1층 응접실 조각상 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 오켄실드 저택 1층 응접실", mission: "기억 조각 수집", guide: "응접실 조각상 앞 탁자 모서리 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["헤르난드", "오켄실드 저택", "응접실", "1층", "조각상", "Oakenshield Manor Reception Room"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-ruins-excavation-crimson-desert", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "유적 발굴 현장의 기억", description: "크림슨 데저트 발굴 구덩이 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 유적 발굴지", mission: "기억 조각 수집", guide: "발굴 구덩이 가까이에서 랜턴을 들어 주변의 기억 흔적을 조사합니다." },
      keywords: ["크림슨 데저트", "유적 발굴", "구덩이", "발굴 현장", "랜턴", "Ruins Excavation"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-blood-soaked-gravestone-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "피로 물든 묘비의 기억", description: "델레시아의 까마귀가 맴도는 선돌 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 피로 물든 묘비", mission: "기억 조각 수집", guide: "까마귀가 도는 선돌을 찾아 돌 주변을 랜턴으로 비춰 기억을 스캔합니다." },
      keywords: ["델레시아", "피로 물든 묘비", "선돌", "까마귀", "기억 조각", "Blood-Soaked Gravestone"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-creaky-fishing-dock-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "삐걱이는 낚시 부두의 기억", description: "데메니스 물가의 집과 부두 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 삐걱이는 낚시 부두", mission: "기억 조각 수집", guide: "부두 위 집 근처의 연기 나는 지점을 랜턴으로 비춰 조사합니다." },
      keywords: ["데메니스", "낚시 부두", "물가", "집", "연기", "Creaky Fishing Dock"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-withered-path-crimson-desert", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "시든 길의 기억", description: "부르훔으로 이어지는 길의 시든 나무 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 부르훔으로 향하는 길", mission: "기억 조각 수집", guide: "길가의 시든 나무 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["크림슨 데저트", "부르훔", "시든 나무", "길", "기억 조각", "Withered Path"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-painters-regret-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "화가의 후회의 기억", description: "델레시아 남쪽에 남겨진 화가의 기억 조각입니다.",
      acquisition: { location: "델레시아 남부", mission: "기억 조각 수집", guide: "델레시아 남쪽 일대를 살피며 랜턴의 반응이 강한 곳을 비춰 기억을 스캔합니다." },
      keywords: ["델레시아", "남부", "화가", "후회", "기억 조각", "A Painter's Regret"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-kidnapped-witch-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "납치된 마녀의 기억", description: "데메니스 해안의 난파선 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "데메니스 · 해안 난파선", mission: "기억 조각 수집", guide: "해변 난파선 주변을 랜턴으로 비춰 기억 흔적을 스캔합니다." },
      keywords: ["데메니스", "납치된 마녀", "해안", "난파선", "기억 조각", "Memory of the Kidnapped Witch"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-warriors-axes-grave-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "전사의 도끼 무덤 기억", description: "파이룬 묘지에 잠든 전사들의 기억 조각입니다.",
      acquisition: { location: "파이룬 · 전사의 도끼 무덤", mission: "기억 조각 수집", guide: "묘지 안을 살피며 무덤 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["파이룬", "전사", "도끼", "무덤", "묘지", "Grave of Warrior's Axes"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-runaway-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "도주자의 기억", description: "파이룬의 구덩이와 부서진 수레 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 연기 나는 구덩이", mission: "기억 조각 수집", guide: "연기와 부서진 수레가 있는 구덩이를 찾고 서쪽 가장자리를 랜턴으로 비춥니다." },
      keywords: ["파이룬", "도주자", "구덩이", "부서진 수레", "연기", "Runaway"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-giant-ballista-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "거대 발리스타의 기억", description: "파이룬 산 정상의 거대한 발리스타 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 산 정상 거대 발리스타", mission: "기억 조각 수집", guide: "연기가 보이는 산 정상으로 올라가 발리스타 주변을 랜턴으로 스캔합니다." },
      keywords: ["파이룬", "거대 발리스타", "산 정상", "연기", "기억 조각", "Giant Ballista"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-timeworn-graves-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "오래된 무덤의 기억", description: "헤르난드 북쪽, 심연의 화톳불 인근 무덤에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 북부 · 딥포그 분지 영구동토 유적 인근 무덤", mission: "기억 조각 수집", guide: "심연의 화톳불 북쪽 무덤을 찾아 바로 옆을 랜턴으로 비춰 조사합니다." },
      keywords: ["헤르난드", "딥포그 분지", "영구동토 유적", "무덤", "심연의 화톳불", "Timeworn Graves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-unidentified-corpse-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "신원 미상의 시신 기억", description: "헤르난드 폐가 안쪽 방에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 폐가", mission: "기억 조각 수집", guide: "폐가 안으로 들어가 뒤쪽 방을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["헤르난드", "신원 미상", "시신", "폐가", "안쪽 방", "Unidentified Corpse"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-missing-cow-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "사라진 소의 기억", description: "모닥불 옆 거대한 황소 곁에 남겨진 의뢰 중 한정 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 앤빌 강변 산적 야영지", mission: "시련에 시련을 더하다", guide: "‘시련에 시련을 더하다’ 의뢰 진행 중, 모닥불 옆 큰 황소 주변을 랜턴으로 스캔합니다." },
      keywords: ["헤르난드", "사라진 소", "앤빌 강변", "산적 야영지", "시련에 시련을 더하다", "The Missing Cow"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hornless-goat-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "뿔 없는 염소의 기억", description: "진창에 갇힌 남자 의뢰 중에 찾을 수 있는 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 산적 주둔지", mission: "진창에 갇힌 남자", guide: "의뢰 진행 중 상자 더미가 있는 산적 주둔지에서 적들이 모인 곳을 랜턴으로 비춥니다." },
      keywords: ["헤르난드", "뿔 없는 염소", "산적", "상자 더미", "진창에 갇힌 남자", "Hornless Goat"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-visione-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "비지오네의 기억", description: "기억 조각 의뢰 진행 중 자동으로 해금되는 기억입니다.",
      acquisition: { location: "헤르난드 · 기억 조각 의뢰 진행 중", mission: "기억 조각", guide: "해당 의뢰를 진행하면 자동으로 해금되므로 별도의 장소에서 스캔할 필요가 없습니다." },
      keywords: ["헤르난드", "비지오네", "기억 조각 의뢰", "자동 해금", "Visione"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-suspicious-religion-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "수상한 종교의 기억", description: "헤르난드 폐허가 된 집 제단 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 폐허가 된 집", mission: "기억 조각 수집", guide: "폐허가 된 집 안 제단 주변을 랜턴으로 비춰 기억의 흔적을 조사합니다." },
      keywords: ["헤르난드", "수상한 종교", "폐가", "제단", "기억 조각", "Suspicious Religion"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-pororin-cave-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "포로린 동굴의 기억", description: "퀘스트 두 개를 완료한 뒤 스캔할 수 있는 동굴 입구의 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 포린 동굴 입구", mission: "도달할 수 없는 마을, 허가된 접근 완료 후", guide: "‘도달할 수 없는 마을’과 ‘허가된 접근’을 모두 완료하고 동굴 입구 앞을 랜턴으로 스캔합니다." },
      keywords: ["헤르난드", "포로린 동굴", "포린 동굴", "도달할 수 없는 마을", "허가된 접근", "Pororin Cave"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-lair-animal-thieves-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "동물 도둑의 소굴 기억", description: "어둠 속에 숨겨진 비밀 의뢰 중 감옥 앞에서 찾는 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 스펙터의 은신처", mission: "어둠 속에 숨겨진 비밀", guide: "‘어둠 속에 숨겨진 비밀’ 의뢰 진행 중 은신처 안 감옥 앞을 랜턴으로 비춥니다." },
      keywords: ["헤르난드", "동물 도둑", "스펙터의 은신처", "감옥", "어둠 속에 숨겨진 비밀", "Lair of Animal Thieves"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-drakesfall-dungeon-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "드레이크스폴 지하 감옥 기억", description: "벨라노르 등대 아래 비밀 공간의 감방 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 드레이크스폴 지하 감옥 비밀 공간", mission: "기억 조각 수집", guide: "벨라노르 등대 아래 비밀 공간으로 내려가 감방 앞을 랜턴으로 스캔합니다." },
      keywords: ["헤르난드", "드레이크스폴", "벨라노르 등대", "지하 감옥", "감방", "Dungeon"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-coast-windmill-shipwreck-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "해안 풍차 난파선의 기억", description: "델레시아 해변의 난파선 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 해안 난파선", mission: "기억 조각 수집", guide: "해변의 난파선 옆을 랜턴으로 비춰 기억 흔적을 스캔합니다." },
      keywords: ["델레시아", "해안", "풍차", "난파선", "기억 조각", "Coast Windmill Shipwreck"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-hernand-encampment", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "헤르난드 야영지의 기억", description: "헤르난드 흰 천막과 검은 연기 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 산길 야영지", mission: "기억 조각 수집", guide: "흰 천막을 찾은 뒤 야영지의 검은 연기 주변을 랜턴으로 스캔합니다." },
      keywords: ["헤르난드", "야영지", "흰 천막", "검은 연기", "기억 조각", "Hernanad Encampment"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-crashed-cloudcart-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "추락한 구름수레의 기억", description: "헤르난드 언덕 중턱의 부서진 수레 바퀴 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 언덕 중턱 공터", mission: "기억 조각 수집", guide: "언덕을 오르다 공터의 부서진 수레 바퀴를 찾아 주변을 랜턴으로 비춥니다." },
      keywords: ["헤르난드", "추락한 구름수레", "언덕", "공터", "부서진 바퀴", "Crashed Cloudcart"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-ivynook-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아이비눅 탑의 기억", description: "아이비눅의 작은 탑 계단 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 아이비눅 작은 탑", mission: "기억 조각 수집", guide: "작은 탑 바깥으로 가서 계단 주변을 랜턴으로 비춰 조사합니다." },
      keywords: ["헤르난드", "아이비눅", "작은 탑", "계단", "기억 조각", "Ivynook"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bell-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "델레시아의 종 기억", description: "델레시아 종이 놓인 작은 공간에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 종", mission: "기억 조각 수집", guide: "델레시아의 종이 있는 곳으로 가서 종 주변의 작은 공간을 랜턴으로 스캔합니다." },
      keywords: ["델레시아", "종", "종탑", "기억 조각", "Bell of Delesyia"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-upper-nas-river-dam-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "나스 강 상류 댐의 기억", description: "헤르난드 나스 강 상류의 폭포와 불 피운 자리 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 나스 강 상류 댐", mission: "기억 조각 수집", guide: "폭포 근처의 댐을 찾아 연기가 나는 모닥불 주변을 랜턴으로 비춥니다." },
      keywords: ["헤르난드", "나스 강", "상류", "댐", "폭포", "Upper Nas River Dam"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-heros-tomb-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "영웅의 무덤 기억", description: "헤르난드 공터의 무덤에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 영웅의 무덤 공터", mission: "기억 조각 수집", guide: "공터의 무덤 주변을 랜턴으로 비춰 기억의 흔적을 스캔합니다." },
      keywords: ["헤르난드", "영웅의 무덤", "공터", "묘지", "기억 조각", "Hero's Tomb Memory"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-horseshoe-lake-burrow-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "말굽 호수 굴의 기억", description: "델레시아 말굽 호수 섬 한가운데에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 말굽 호수 섬", mission: "기억 조각 수집", guide: "호수 가운데 섬으로 이동해 섬 안쪽을 랜턴으로 비춰 기억을 스캔합니다." },
      keywords: ["델레시아", "말굽 호수", "섬", "굴", "기억 조각", "Horseshoe Lake Burrow"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-flowerbush-safety-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "안전의 꽃덤불 기억", description: "헤르난드 절벽 위 꽃밭의 풀 없는 작은 흙터에 남겨진 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 절벽 위 꽃밭", mission: "기억 조각 수집", guide: "꽃밭 가운데 풀 없는 작은 흙터를 찾아 랜턴으로 스캔합니다." },
      keywords: ["헤르난드", "안전의 꽃덤불", "절벽", "꽃밭", "기억 조각", "Flowerbush of Safety"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-cassius-morten", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "카시우스 모르텐의 기억", description: "카시우스 모르텐과의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 카시우스 모르텐 최초 전투 장소", mission: "카시우스 모르텐 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽으면 재전투를 시작할 수 있습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "카시우스 모르텐", "Cassius Morten"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-giath", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "기아스의 기억", description: "기아스와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 기아스 최초 전투 장소", mission: "기아스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "기아스", "Giath"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-gwen-kraber", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "그웬 크레이버의 기억", description: "그웬 크레이버와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 그웬 크레이버 최초 전투 장소", mission: "그웬 크레이버 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽으면 다시 도전할 수 있습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "그웬 크레이버", "Gwen Kraber"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-hemon-beindel", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "헤몬 바인델의 기억", description: "헤몬 바인델과의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 헤몬 바인델 최초 전투 장소", mission: "헤몬 바인델 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "헤몬 바인델", "Hemon Beindel"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-kailok-hornsplitter", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "뿔가르개 카일록의 기억", description: "뿔가르개 카일록과의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 뿔가르개 카일록 최초 전투 장소", mission: "뿔가르개 카일록 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "뿔가르개", "Kailok the Hornsplitter"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-kearush-slayer", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "학살자 케어루시의 기억", description: "학살자 케어루시와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 학살자 케어루시 최초 전투 장소", mission: "학살자 케어루시 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "학살자", "Kearush the Slayer"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-lithus-cubewalker", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "큐브워커 리투스의 기억", description: "큐브워커 리투스와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 큐브워커 리투스 최초 전투 장소", mission: "큐브워커 리투스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "큐브워커", "Lithus the Cubewalker"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-marnis-excavatron", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "마르니의 굴착기의 기억", description: "마르니의 굴착기와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 마르니의 굴착기 최초 전투 장소", mission: "마르니의 굴착기 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "마르니", "Marni's Excavatron"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-matthias", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "마티아스의 기억", description: "마티아스와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 마티아스 최초 전투 장소", mission: "마티아스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "마티아스", "Matthias"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-queen-spider", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "여왕 거미의 기억", description: "여왕 거미와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 여왕 거미 최초 전투 장소", mission: "여왕 거미 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "여왕 거미", "Queen Spider"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-reed-devil", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "갈대 악마의 기억", description: "갈대 악마와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 갈대 악마 최초 전투 장소", mission: "갈대 악마 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "갈대 악마", "Reed Devil"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-saigord-staglord", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "수사슴 군주 사이고드의 기억", description: "수사슴 군주 사이고드와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 수사슴 군주 사이고드 최초 전투 장소", mission: "사이고드 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "수사슴 군주", "Saigord the Staglord"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-sir-catfish", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "캣피시 경의 기억", description: "캣피시 경과의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 캣피시 경 최초 전투 장소", mission: "캣피시 경 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "캣피시 경", "Sir Catfish"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-sizlek-insatiable", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "탐욕스러운 시즐렉의 기억", description: "탐욕스러운 시즐렉과의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 탐욕스러운 시즐렉 최초 전투 장소", mission: "시즐렉 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "탐욕스러운", "Sizlek the Insatiable"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-crimson-nightmare", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "크림슨 나이트메어의 기억", description: "크림슨 나이트메어와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 크림슨 나이트메어 최초 전투 장소", mission: "크림슨 나이트메어 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "악몽", "The Crimson Nightmare"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-vordis-runewalker", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "룬워커 보르디스의 기억", description: "룬워커 보르디스와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 룬워커 보르디스 최초 전투 장소", mission: "보르디스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "룬워커", "Vordis the Runewalker"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-walter-lanford", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "월터 랜포드의 기억", description: "월터 랜포드와의 첫 전투 기억입니다.",
      acquisition: { location: "헤르난드 · 월터 랜포드 최초 전투 장소", mission: "월터 랜포드 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["헤르난드", "보스", "재전투", "기억 조각", "월터 랜포드", "Walter Lanford"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-crussis-bloodwalker", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "혈보행자 크루시스의 기억", description: "혈보행자 크루시스와의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 크루시스 최초 전투 장소", mission: "크루시스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽으면 재전투할 수 있습니다." },
      keywords: ["파이룬", "보스", "재전투", "혈보행자", "기억 조각", "Crussis the Bloodwalker"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-karanda", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "카란다의 기억", description: "카란다와의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 카란다 최초 전투 장소", mission: "카란다 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "기억 조각", "카란다", "Karanda"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-ludvig", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "루트비히의 기억", description: "루트비히와의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 루트비히 최초 전투 장소", mission: "루트비히 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "기억 조각", "루트비히", "Ludvig"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-lutemir-mudwalker", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "진흙보행자 루테미르의 기억", description: "진흙보행자 루테미르와의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 루테미르 최초 전투 장소", mission: "루테미르 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "진흙보행자", "기억 조각", "Lutemir the Mudwalker"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-matthias-indomitable-knight", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "불굴의 기사 마티아스의 기억", description: "불굴의 기사 마티아스와의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 마티아스 최초 전투 장소", mission: "마티아스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "불굴의 기사", "마티아스", "Matthias the Indomitable Knight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-myardin", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "마이우르딘의 기억", description: "마이우르딘과의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 마이우르딘 최초 전투 장소", mission: "마이우르딘 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "기억 조각", "마이우르딘", "Myurdin"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-one-armed-ludvig", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "외팔이 루트비히의 기억", description: "외팔이 루트비히와의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 외팔이 루트비히 최초 전투 장소", mission: "외팔이 루트비히 처치 후 재전투", guide: "처치 후 첫 전투 장소로 돌아가 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "외팔이", "루트비히", "One-Armed Ludvig"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-tarandus-ashen", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "잿빛 타란두스의 기억", description: "잿빛 타란두스와의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 타란두스 최초 전투 장소", mission: "타란두스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "잿빛", "기억 조각", "Tarandus the Ashen"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-titan", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "타이탄의 기억", description: "타이탄과의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 타이탄 최초 전투 장소", mission: "타이탄 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "기억 조각", "타이탄", "Titan"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-white-bear-high-mountains", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "고산의 흰 곰 기억", description: "고산의 흰 곰과의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 고산의 흰 곰 최초 전투 장소", mission: "고산의 흰 곰 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "흰 곰", "고산", "White Bear of the High Mountains"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-white-bearclaw", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "흰곰발톱의 기억", description: "흰곰발톱과의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 흰곰발톱 최초 전투 장소", mission: "흰곰발톱 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "곰발톱", "기억 조각", "White Bearclaw"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-white-horn-shepherd-souls", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "영혼의 목자 흰 뿔 기억", description: "영혼의 목자 흰 뿔과의 첫 전투 기억입니다.",
      acquisition: { location: "파이룬 · 흰 뿔 최초 전투 장소", mission: "흰 뿔 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." },
      keywords: ["파이룬", "보스", "재전투", "영혼의 목자", "흰 뿔", "White Horn Shepherd of Souls"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-antiquum-stonewalker", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "돌걷는 자 안티쿰의 기억", description: "돌걷는 자 안티쿰과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 안티쿰 최초 전투 장소", mission: "안티쿰 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "안티쿰", "돌걷는 자", "Antiquum the Stonewalker"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-bradie-gu", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "브래디 구의 기억", description: "브래디 구와의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 브래디 구 최초 전투 장소", mission: "브래디 구 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "기억 조각", "브래디 구", "Bradie Gu"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-draven-crowcaller", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "까마귀 부르는 자 드레이븐의 기억", description: "까마귀 부르는 자 드레이븐과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 드레이븐 최초 전투 장소", mission: "드레이븐 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "드레이븐", "까마귀", "Draven the Crowcaller"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-fortain-cursed-knight", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "저주받은 기사 포테인의 기억", description: "저주받은 기사 포테인과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 포테인 최초 전투 장소", mission: "포테인 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "저주받은 기사", "기억 조각", "Fortain the Cursed Knight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-full-moon-reaper", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "보름달 사신의 기억", description: "보름달 사신과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 보름달 사신 최초 전투 장소", mission: "보름달 사신 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "보름달", "사신", "Full Moon Reaper"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-geago-flamecrazed", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "불꽃에 미친 자 게아고의 기억", description: "불꽃에 미친 자 게아고와의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 게아고 최초 전투 장소", mission: "게아고 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "게아고", "불꽃", "Geago the Flamecrazed"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-gregor-halberd-carnage", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "살육의 미늘창 그레고르의 기억", description: "살육의 미늘창 그레고르와의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 그레고르 최초 전투 장소", mission: "그레고르 처치 후 재전투", guide: "처치 후 첫 전투 장소로 돌아가 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "그레고르", "미늘창", "Gregor the Halberd of Carnage"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-half-moon-reaper", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "반달 사신의 기억", description: "반달 사신과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 반달 사신 최초 전투 장소", mission: "반달 사신 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "반달", "사신", "Half Moon Reaper"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-hexe-marie", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "헥세 마리의 기억", description: "헥세 마리와의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 헥세 마리 최초 전투 장소", mission: "헥세 마리 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "기억 조각", "헥세 마리", "Hexe Marie"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-keglord-garnier", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "케그로드 가르니에 23세의 기억", description: "케그로드 가르니에 23세와의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 가르니에 최초 전투 장소", mission: "가르니에 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "케그로드", "가르니에", "Keglord Garnier Mk. XXIII"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-lucian-bastier", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "루시안 바스티에의 기억", description: "루시안 바스티에와의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 루시안 바스티에 최초 전투 장소", mission: "루시안 바스티에 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "기억 조각", "루시안 바스티에", "Lucian Bastier"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-mazzul-dark-justiciar", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "어둠의 심판관 마줄의 기억", description: "어둠의 심판관 마줄과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 마줄 최초 전투 장소", mission: "마줄 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "마줄", "어둠의 심판관", "Mazzul the Dark Justiciar"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-new-moon-reaper", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "초승달 사신의 기억", description: "초승달 사신과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 초승달 사신 최초 전투 장소", mission: "초승달 사신 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "초승달", "사신", "New Moon Reaper"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-trukan-ascended", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "승천한 트루칸의 기억", description: "승천한 트루칸과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 트루칸 최초 전투 장소", mission: "트루칸 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "트루칸", "승천", "T'rukan the Ascended"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-crimson-warden", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "크림슨 워든의 기억", description: "크림슨 워든과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 크림슨 워든 최초 전투 장소", mission: "크림슨 워든 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "크림슨 워든", "기억 조각", "The Crimson Warden"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-raging-tempest", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "격노한 폭풍의 기억", description: "격노한 폭풍과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 격노한 폭풍 최초 전투 장소", mission: "격노한 폭풍 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "격노한 폭풍", "기억 조각", "The Raging Tempest"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-tristan-flame-knight", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "화염 기사 트리스탄의 기억", description: "화염 기사 트리스탄과의 첫 전투 기억입니다.",
      acquisition: { location: "데메니스 · 트리스탄 최초 전투 장소", mission: "트리스탄 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["데메니스", "보스", "재전투", "화염 기사", "트리스탄", "Tristan the Flame Knight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-balthazar-wyvernflame", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "와이번불꽃 발타자르의 기억", description: "와이번불꽃 발타자르와의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 발타자르 최초 전투 장소", mission: "발타자르 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "발타자르", "와이번", "Balthazar the Wyvernflame"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-clockwork-mantis", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "태엽 사마귀의 기억", description: "태엽 사마귀와의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 태엽 사마귀 최초 전투 장소", mission: "태엽 사마귀 처치 후 재전투", guide: "처치 후 첫 전투 장소로 돌아가 랜턴으로 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "태엽", "사마귀", "Clockwork Mantis"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-clockwork-white-horn", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "태엽 흰 뿔의 기억", description: "태엽 흰 뿔과의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 태엽 흰 뿔 최초 전투 장소", mission: "태엽 흰 뿔 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "태엽", "흰 뿔", "Clockwork White Horn"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-dreadnought", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "드레드노트의 기억", description: "드레드노트와의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 드레드노트 최초 전투 장소", mission: "드레드노트 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "기억 조각", "드레드노트", "Dreadnought"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-marnis-machina-knight", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "마르니의 기계 기사 기억", description: "마르니의 기계 기사와의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 마르니의 기계 기사 최초 전투 장소", mission: "마르니의 기계 기사 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "마르니", "기계 기사", "Marni's Machina Knight"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-mechanicus", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "메카니쿠스의 기억", description: "메카니쿠스와의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 메카니쿠스 최초 전투 장소", mission: "메카니쿠스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "기억 조각", "메카니쿠스", "Mechanicus"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-queen-stoneback-crab", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "여왕 돌등게의 기억", description: "여왕 돌등게와의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 여왕 돌등게 최초 전투 장소", mission: "여왕 돌등게 처치 후 재전투", guide: "처치 후 첫 전투 장소로 돌아가 랜턴으로 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "여왕", "돌등게", "Queen Stoneback Crab"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-storm-crusher", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "폭풍 분쇄자의 기억", description: "폭풍 분쇄자와의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 폭풍 분쇄자 최초 전투 장소", mission: "폭풍 분쇄자 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "폭풍", "분쇄자", "Storm Crusher"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-thunder-crusher", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "천둥 분쇄자의 기억", description: "천둥 분쇄자와의 첫 전투 기억입니다.",
      acquisition: { location: "델레시아 · 천둥 분쇄자 최초 전투 장소", mission: "천둥 분쇄자 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["델레시아", "보스", "재전투", "천둥", "분쇄자", "Thunder Crusher"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-kharzek-antumbra", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "움브라의 대공 카르젝의 기억", description: "움브라의 대공 카르젝과의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 카르젝 최초 전투 장소", mission: "카르젝 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "움브라", "카르젝", "Archon of Antumbra Kharzek"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-knight-of-void", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "공허의 기사 기억", description: "공허의 기사와의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 공허의 기사 최초 전투 장소", mission: "공허의 기사 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "공허", "기사", "Knight of Void"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-merrick-knight-fortune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "행운의 기사 메릭의 기억", description: "행운의 기사 메릭과의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 메릭 최초 전투 장소", mission: "메릭 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "메릭", "행운의 기사", "Merrick the Knight of Fortune"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-muskan", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "무스칸의 기억", description: "무스칸과의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 무스칸 최초 전투 장소", mission: "무스칸 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "기억 조각", "무스칸", "Muskan"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-ogre", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "오우거의 기억", description: "오우거와의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 오우거 최초 전투 장소", mission: "오우거 처치 후 재전투", guide: "처치 후 첫 전투 장소로 돌아가 랜턴으로 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "기억 조각", "오우거", "Ogre"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-queen-bismuth-oreback-crab", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "비스무트 광석등게 여왕의 기억", description: "비스무트 광석등게 여왕과의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 비스무트 광석등게 여왕 최초 전투 장소", mission: "여왕 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "비스무트", "광석등게", "Queen Bismuth Oreback Crab"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-samara-sandwatcher", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "모래 감시자 사마라의 기억", description: "모래 감시자 사마라와의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 사마라 최초 전투 장소", mission: "사마라 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "사마라", "모래 감시자", "Samara the Sandwatcher"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-scrap-metal-queen-stoneback-crab", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "고철 여왕 돌등게의 기억", description: "고철 여왕 돌등게와의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 고철 여왕 돌등게 최초 전투 장소", mission: "여왕 돌등게 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "고철", "여왕 돌등게", "Scrap Metal Queen Stoneback Crab"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-masked-liberator", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "가면 쓴 해방자의 기억", description: "가면 쓴 해방자와의 첫 전투 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 가면 쓴 해방자 최초 전투 장소", mission: "가면 쓴 해방자 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["크림슨 데저트", "보스", "재전투", "가면", "해방자", "The Masked Liberator"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-disconnected-truth-abyss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "단절된 진실의 기억", description: "심연에서 읽을 수 있는 단절된 진실에 관한 기억 조각입니다.",
      acquisition: { location: "심연", mission: "심연 기억 조각 발견", guide: "심연 지역에서 랜턴으로 기억 조각을 찾아 읽습니다." },
      keywords: ["심연", "단절된 진실", "기억 조각", "랜턴", "Memories of the Disconnected Truth"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-loop-of-life-abyss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "생명의 순환 기억", description: "심연에 남겨진 생명의 순환에 관한 기억 조각입니다.",
      acquisition: { location: "심연", mission: "심연 기억 조각 발견", guide: "심연 지역에서 랜턴으로 기억 조각을 찾아 읽습니다." },
      keywords: ["심연", "생명의 순환", "기억 조각", "랜턴", "Memories of the Loop of Life"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-shadows-within-ether-abyss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "에테르 속 그림자의 기억", description: "심연의 에테르 안에 드리운 그림자를 담은 기억 조각입니다.",
      acquisition: { location: "심연", mission: "심연 기억 조각 발견", guide: "심연 지역에서 랜턴으로 기억 조각을 찾아 읽습니다." },
      keywords: ["심연", "에테르", "그림자", "기억 조각", "랜턴", "Shadows Within the Ether Fragment"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-shattered-token-abyss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "부서진 표식의 기억", description: "그레이메인 표식을 바라보며 과거의 무게를 되새기는 고옌의 기억입니다.",
      acquisition: { location: "심연", mission: "기억 조각 발견", guide: "심연에서 해당 기억 조각을 찾아 랜턴으로 비춰 읽습니다." },
      keywords: ["심연", "부서진 표식", "고옌", "그레이메인", "기억 조각", "Shattered Token"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-antumbra-spear", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "움브라의 창 기억", description: "움브라의 창과의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 움브라의 창 최초 전투 장소", mission: "움브라의 창 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "움브라", "창", "Antumbra's Spear"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-antumbra-staff", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "움브라의 지팡이 기억", description: "움브라의 지팡이와의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 움브라의 지팡이 최초 전투 장소", mission: "움브라의 지팡이 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "움브라", "지팡이", "Antumbra's Staff"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-antumbra-sword", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "움브라의 검 기억", description: "움브라의 검과의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 움브라의 검 최초 전투 장소", mission: "움브라의 검 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "움브라", "검", "Antumbra's Sword"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-ator-archon-antumbra", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "움브라의 대공 아토르의 기억", description: "움브라의 대공 아토르와의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 아토르 최초 전투 장소", mission: "아토르 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "아토르", "움브라", "Ator Archon of Antumbra"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-beloth-darksworn", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "어둠에 맹세한 자 벨로스의 기억", description: "어둠에 맹세한 자 벨로스와의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 벨로스 최초 전투 장소", mission: "벨로스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "벨로스", "어둠", "Beloth the Darksworn"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-corrupted-caliburn", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "타락한 칼리번의 기억", description: "타락한 칼리번과의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 타락한 칼리번 최초 전투 장소", mission: "칼리번 처치 후 재전투", guide: "처치 후 현재 지정된 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "타락", "칼리번", "Corrupted Caliburn"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-goyen", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "고옌의 기억", description: "고옌과의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 고옌 최초 전투 장소", mission: "고옌 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "그레이메인", "고옌", "Goyen"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-master-du", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "두 사부의 기억", description: "두 사부와의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 두 사부 최초 전투 장소", mission: "두 사부 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "사부", "기억 조각", "Master Du"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-praevus-ancient", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "고대의 프라에부스 기억", description: "고대의 프라에부스와의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 프라에부스 최초 전투 장소", mission: "프라에부스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "고대", "프라에부스", "Praevus the Ancient"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-primus-ancient", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "고대의 프리무스 기억", description: "고대의 프리무스와의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 프리무스 최초 전투 장소", mission: "프리무스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "고대", "프리무스", "Primus the Ancient"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-priscus-ancient", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "고대의 프리스쿠스 기억", description: "고대의 프리스쿠스와의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 프리스쿠스 최초 전투 장소", mission: "프리스쿠스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "고대", "프리스쿠스", "Priscus the Ancient"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-forgotten-general", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "잊힌 장군의 기억", description: "잊힌 장군과의 첫 전투 기억입니다.",
      acquisition: { location: "대륙 파이웰 · 잊힌 장군 최초 전투 장소", mission: "잊힌 장군 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["파이웰", "보스", "재전투", "잊힌 장군", "기억 조각", "The Forgotten General"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-reggis-isleguard", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "섬 수호자 레기스의 기억", description: "섬 수호자 레기스와의 첫 전투 기억입니다.",
      acquisition: { location: "대양 · 레기스 최초 전투 장소", mission: "레기스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["대양", "보스", "재전투", "섬 수호자", "레기스", "Reggis the Isleguard"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-rohan-cooper", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "로한 쿠퍼의 기억", description: "로한 쿠퍼와의 첫 전투 기억입니다.",
      acquisition: { location: "대양 · 로한 쿠퍼 최초 전투 장소", mission: "로한 쿠퍼 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["대양", "보스", "재전투", "기억 조각", "로한 쿠퍼", "Rohan Cooper"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-satyros", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "사티로스의 기억", description: "사티로스와의 첫 전투 기억입니다.",
      acquisition: { location: "대양 · 사티로스 최초 전투 장소", mission: "사티로스 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴으로 기억 조각을 읽습니다." }, keywords: ["대양", "보스", "재전투", "기억 조각", "사티로스", "Satyros"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-boss-memory-dancing-catfish-crusher", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "보스 재전투 기억",
      name: "춤추는 캣피시 분쇄자의 기억", description: "춤추는 캣피시 분쇄자와의 첫 전투 기억입니다.",
      acquisition: { location: "대양 · 춤추는 캣피시 분쇄자 최초 전투 장소", mission: "분쇄자 처치 후 재전투", guide: "처치 후 첫 전투 장소에서 랜턴을 켜 기억 조각을 읽습니다." }, keywords: ["대양", "보스", "재전투", "캣피시", "분쇄자", "The Dancing Catfish Crusher"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bloodied-hills-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "피로 물든 언덕의 기억", description: "돌아오지 않는 언덕에 남은 흔적과 기억을 담고 있습니다.",
      acquisition: { location: "헤르난드 · 돌아오지 않는 피로 물든 언덕", mission: "기억 조각 수집", guide: "해당 야외 지역에서 랜턴을 켜 기억의 흔적을 찾습니다. 지도와 지식 메뉴의 기억 조각 표식을 함께 확인하세요." },
      keywords: ["헤르난드", "피로 물든 언덕", "돌아오지 않는 언덕", "기억 조각", "Bloodied Hills"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-corrupted-feral-dog-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "타락한 들개의 기억", description: "유물의 힘에 잠식되어 목동을 잔혹하게 공격한 들개의 기억입니다.",
      acquisition: { location: "헤르난드 · 야외 들판", mission: "기억 조각 수집", guide: "해당 들판의 기억 조각 표식을 찾아 랜턴으로 비춥니다. 세부 위치는 게임 내 지도 표식을 기준으로 확인하세요." },
      keywords: ["헤르난드", "타락한 들개", "유물", "목동", "기억 조각", "Corrupted Feral Dog"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-beginning-of-greed-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "탐욕의 시작 기억", description: "유물을 쫓다 사라진 로이의 기억을 담고 있습니다.",
      acquisition: { location: "헤르난드 · 야외", mission: "기억 조각 수집", guide: "헤르난드의 기억 조각 표식을 찾아 랜턴으로 비춰 읽습니다. 정확한 현장 지점은 게임 내 지도 표식을 확인하세요." },
      keywords: ["헤르난드", "탐욕의 시작", "로이", "유물", "기억 조각", "The Beginning of Greed"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-traitors-end-hernand", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "배신자의 최후 기억", description: "거미에게 산 채로 잡아먹힌 배신자의 기억입니다.",
      acquisition: { location: "헤르난드 · 야외 들판", mission: "기억 조각 수집", guide: "헤르난드의 기억 조각 표식을 찾아 랜턴으로 스캔합니다. 정확한 지점은 월드맵 표식을 기준으로 확인하세요." },
      keywords: ["헤르난드", "배신자의 최후", "거미", "기억 조각", "The Traitor's End"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-well-with-story-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "이야기가 깃든 우물의 기억", description: "악인의 명을 따르는 살인자의 기억을 담고 있습니다.",
      acquisition: { location: "데메니스 · 우물 인근", mission: "기억 조각 수집", guide: "데메니스 지역에서 해당 기억 조각 표식을 찾아 랜턴으로 비춥니다. 정확한 현장 위치는 게임 내 지도 표식을 확인하세요." },
      keywords: ["데메니스", "우물", "살인자", "기억 조각", "A Well with a Story"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-demeniss-cabin", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "데메니스 오두막의 기억", description: "가르침으로 사람들을 이끌었던 수석 수도자의 기억입니다.",
      acquisition: { location: "데메니스 · 오두막", mission: "기억 조각 수집", guide: "데메니스 지역에서 해당 기억 조각 표식을 찾아 랜턴으로 스캔합니다. 세부 위치는 지도 표식으로 확인하세요." },
      keywords: ["데메니스", "오두막", "수석 수도자", "가르침", "기억 조각", "Demeniss Cabin"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-vanished-statue-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "사라진 조각상의 기억", description: "움직이는 조각상에 관한 소문을 나누던 기억 조각입니다.",
      acquisition: { location: "델레시아 · 야외", mission: "기억 조각 수집", guide: "델레시아 야외에서 기억 조각 표식을 찾아 랜턴으로 비춥니다." }, keywords: ["델레시아", "사라진 조각상", "움직이는 조각상", "소문", "기억 조각", "Vanished Statue"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-ironcrawler-thiefs-hideout-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아이언크롤러 도둑의 은신처 기억", description: "아이언크롤러를 털 준비를 하는 도둑들의 기억입니다.",
      acquisition: { location: "델레시아 · 야외 은신처", mission: "기억 조각 수집", guide: "델레시아에서 기억 조각 표식을 찾아 랜턴으로 스캔합니다. 세부 지점은 지도 표식을 확인하세요." }, keywords: ["델레시아", "아이언크롤러", "도둑", "은신처", "기억 조각", "Ironcrawler Thief's Hideout"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-mossy-generator-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "이끼 낀 발전기의 기억", description: "이끼가 덮인 발전기에 남겨진 기억 조각입니다.",
      acquisition: { location: "델레시아 · 이끼 낀 발전기", mission: "기억 조각 수집", guide: "이끼 낀 발전기가 있는 곳에서 랜턴을 켜 기억 흔적을 비춥니다." }, keywords: ["델레시아", "이끼", "발전기", "기억 조각", "Mossy Generator"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-stonemire-ruins-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "스톤마이어 유적의 기억", description: "고대 유적을 조사하던 기억을 담고 있습니다.",
      acquisition: { location: "델레시아 · 스톤마이어 유적", mission: "기억 조각 수집", guide: "스톤마이어 유적에서 랜턴으로 기억 흔적을 찾아 스캔합니다." }, keywords: ["델레시아", "스톤마이어 유적", "고대 유적", "조사", "기억 조각", "Stonemire Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-how-to-use-visione-delesyia", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "비지오네 사용법 기억", description: "수상한 투구와 비지오네의 정체를 설명하는 기억입니다.",
      acquisition: { location: "헤르난드 · 감시탑 내부", mission: "예상치 못한 선물", guide: "‘예상치 못한 선물’ 임무에서 감시탑 안의 특이한 물건을 조사하면 진행 중 자동으로 해금됩니다." }, keywords: ["헤르난드", "감시탑", "비지오네", "예상치 못한 선물", "기억 조각", "How to Use the Visione"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-forest-memorial-stone-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "숲의 추모비 기억", description: "가족을 애도하던 기억이 담긴 숲속 추모비 조각입니다.",
      acquisition: { location: "파이룬 · 웨이워드 숲 추모비", mission: "기억 조각 수집", guide: "숲속 추모비를 찾아 비석 주변을 랜턴으로 비춰 기억을 스캔합니다." }, keywords: ["파이룬", "웨이워드 숲", "추모비", "가족", "기억 조각", "Forest Memorial Stone"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-pailune-secret-vault", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "파이룬 비밀 금고의 기억", description: "검은 곰을 피해 숨은 피난민의 기억입니다.",
      acquisition: { location: "파이룬 · 파이룬 비밀 금고 입구", mission: "기억 조각 수집", guide: "스빈홀트 목장 인근의 숲속 비밀 금고를 찾아 입구 주변을 랜턴으로 비춰 조사합니다." }, keywords: ["파이룬", "비밀 금고", "피난민", "검은 곰", "기억 조각", "Pailune Secret Vault"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-mistwood-hunters-hideout-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "안개숲 사냥꾼 은신처 기억", description: "안개숲 사냥꾼의 은신처에 관한 기억 조각입니다.",
      acquisition: { location: "파이룬 · 안개숲 사냥꾼 은신처", mission: "기억 조각 수집", guide: "은신처 안 연기가 나는 곳 주변을 랜턴으로 비춰 기억 흔적을 찾습니다." }, keywords: ["파이룬", "안개숲", "사냥꾼", "은신처", "기억 조각", "Mistwood Hunters' Hideout"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-beginning-hunt-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "사냥의 시작 기억", description: "비극적으로 생을 마감한 부부의 기억을 담고 있습니다.",
      acquisition: { location: "파이룬 · 장엽 부족 영역", mission: "기억 조각 수집", guide: "장엽 부족 주변의 기억 조각 표식을 찾아 랜턴으로 비춥니다. 정확한 지점은 게임 내 지도 표식으로 확인하세요." }, keywords: ["파이룬", "장엽 부족", "부부", "비극", "기억 조각", "Beginning of the Hunt"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-broken-watermill-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "부서진 물레방앗간의 기억", description: "무언가를 숨긴 남자의 기억을 담고 있습니다.",
      acquisition: { location: "파이룬 · 버려진 부두의 붉은 오두막", mission: "기억 조각 수집", guide: "버려진 부두의 붉은 오두막 안에서 주변을 랜턴으로 비춰 기억 흔적을 찾습니다." }, keywords: ["파이룬", "버려진 부두", "붉은 오두막", "물레방앗간", "기억 조각", "Broken Watermill"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-day-longleaf-tribe-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "장엽 부족의 날 기억", description: "장엽 부족 은신처에 남겨진 기억 조각입니다.",
      acquisition: { location: "파이룬 · 롱브랜치 셰이드 은신처", mission: "기억 조각 수집", guide: "은신처 안팎을 랜턴으로 비춰 기억 흔적을 찾아 읽습니다." }, keywords: ["파이룬", "장엽 부족", "롱브랜치 셰이드", "은신처", "기억 조각", "Day of the Longleaf Tribe"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-eerie-pit-pailune", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "으스스한 구덩이의 기억", description: "은빛 늑대 산 북쪽 동굴 입구에 남겨진 기억입니다.",
      acquisition: { location: "파이룬 · 은빛 늑대 산 북쪽 동굴 입구", mission: "기억 조각 수집", guide: "동굴 입구 앞쪽을 랜턴으로 비춰 기억 조각을 스캔합니다." }, keywords: ["파이룬", "은빛 늑대 산", "북쪽 동굴", "입구", "기억 조각", "Eerie Pit"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-barricks-hideout-crimson-desert", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "배릭의 은신처 기억", description: "크림슨 데저트 배릭의 은신처에 남겨진 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 배릭의 은신처", mission: "기억 조각 수집", guide: "계단을 올라 우리 앞쪽을 랜턴으로 비춰 기억 흔적을 스캔합니다." }, keywords: ["크림슨 데저트", "배릭", "은신처", "우리", "기억 조각", "Barrick's Hideout"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-empty-house-arcosa", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아르코사의 빈집 기억", description: "아르코사의 빈집 내부에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 아르코사의 빈집", mission: "기억 조각 수집", guide: "빈집 안으로 들어가 랜턴으로 방 안을 비춰 기억 흔적을 찾습니다." }, keywords: ["크림슨 데저트", "아르코사", "빈집", "집 내부", "기억 조각", "Empty House of Arcosa"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-helmara-scrap-graveyard", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "헬마라 고철 묘지 기억", description: "대형 수레 앞에 남겨진 헬마라 고철 묘지의 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 헬마라 고철 묘지", mission: "기억 조각 수집", guide: "묘지의 큰 수레 앞으로 가서 전면 공간을 랜턴으로 스캔합니다." }, keywords: ["크림슨 데저트", "헬마라", "고철 묘지", "수레", "기억 조각", "Helmara Scrap Graveyard"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-well-enlightenment", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "깨달음의 샘 기억", description: "깨달음의 샘 북쪽 절벽의 태양 전지판 주변에 남겨진 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 깨달음의 샘 북쪽 절벽", mission: "기억 조각 수집", guide: "북쪽 절벽의 태양 전지판 주변을 랜턴으로 비춰 기억 조각을 찾습니다." }, keywords: ["크림슨 데저트", "깨달음의 샘", "북쪽 절벽", "태양 전지판", "기억 조각", "Well of Enlightenment"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-desolate-monolith-altar", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "황량한 거석 제단의 기억", description: "시든 나무 사이 제단에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 황량한 거석 제단", mission: "기억 조각 수집", guide: "시든 나무 사이 제단으로 가서 계단 위쪽을 랜턴으로 비춰 스캔합니다." }, keywords: ["크림슨 데저트", "황량한 거석 제단", "시든 나무", "계단", "기억 조각", "Desolate Monolith Altar"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-garden-of-gods", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "신들의 정원 기억", description: "산 정상의 겹쳐진 바위 곁에 남겨진 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 산 정상", mission: "기억 조각 수집", guide: "산 정상의 다른 바위 위에 놓인 바위 옆을 랜턴으로 비춥니다." }, keywords: ["크림슨 데저트", "신들의 정원", "산 정상", "바위", "기억 조각", "Garden of the Gods"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-giant-bone-pile", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "거대한 뼈 무더기의 기억", description: "거대한 뼈와 물가 사이에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 거대한 뼈 무더기", mission: "기억 조각 수집", guide: "거대한 뼈가 있는 곳에서 뼈와 물 사이를 랜턴으로 비춰 조사합니다." }, keywords: ["크림슨 데저트", "거대한 뼈", "물가", "뼈 무더기", "기억 조각", "Giant Bone Pile"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-jungle-ruins", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "정글 유적의 기억", description: "길가의 폐허 건물 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 정글 유적", mission: "기억 조각 수집", guide: "길가 유적의 무너진 건물 앞으로 가서 랜턴으로 비춰 기억을 스캔합니다." }, keywords: ["크림슨 데저트", "정글 유적", "길가", "무너진 건물", "기억 조각", "Jungle Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-oasis-headstone", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "오아시스 묘비의 기억", description: "샌드헤이븐 하트 동쪽 야영지의 붉은 나무 옆에 남겨진 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 샌드헤이븐 하트 동쪽", mission: "기억 조각 수집", guide: "작은 야영지 동쪽의 붉은 나무 주변을 랜턴으로 비춥니다." }, keywords: ["크림슨 데저트", "오아시스", "묘비", "샌드헤이븐 하트", "붉은 나무", "Oasis Headstone"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-path-giant-bones", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "거대 뼈의 길 기억", description: "거대한 뼈와 공룡 두개골 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 거대 뼈의 길", mission: "기억 조각 수집", guide: "큰 뼈와 공룡 두개골을 찾아 주변을 랜턴으로 비춰 스캔합니다." }, keywords: ["크림슨 데저트", "거대 뼈", "공룡 두개골", "뼈의 길", "기억 조각", "Path of Giant Bones"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-rockveil-ruins", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "록베일 유적의 기억", description: "길 끝의 배수로와 작은 건물 곁에 남겨진 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 록베일 유적", mission: "기억 조각 수집", guide: "길 끝 유적의 배수로와 작은 건물 주변을 랜턴으로 비춰 조사합니다." }, keywords: ["크림슨 데저트", "록베일 유적", "배수로", "작은 건물", "기억 조각", "Rockveil Ruins"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-saltroad-camp-ruins", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "솔트로드 야영지 유적의 기억", description: "길가 계단 앞에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 솔트로드 야영지 인근 유적", mission: "기억 조각 수집", guide: "길가 유적의 계단 앞을 랜턴으로 비춰 기억 흔적을 찾습니다." }, keywords: ["크림슨 데저트", "솔트로드 야영지", "유적", "계단", "기억 조각", "Ruins by the Saltroad Camp"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-dead-tree", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "시든 나무의 기억", description: "물가에 선 시든 나무 건너편 길가에 남겨진 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 물가의 시든 나무", mission: "기억 조각 수집", guide: "물에 잠긴 시든 나무를 찾고, 맞은편 길가를 랜턴으로 비춰 스캔합니다." }, keywords: ["크림슨 데저트", "시든 나무", "물가", "길가", "기억 조각", "Dead Tree"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-desert-swamp", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "사막 늪의 기억", description: "사막 늪의 나무다리 주변에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 사막 늪", mission: "기억 조각 수집", guide: "늪을 가로지르는 나무다리 주변을 랜턴으로 비춰 조사합니다." }, keywords: ["크림슨 데저트", "사막 늪", "나무다리", "늪지", "기억 조각", "Desert Swamp"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-iguana-hatchery", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "이구아나 부화장의 기억", description: "이구아나 부화장 입구에 남겨진 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 이구아나 부화장", mission: "기억 조각 수집", guide: "부화장 입구 주변을 랜턴으로 비춰 기억의 흔적을 스캔합니다." }, keywords: ["크림슨 데저트", "이구아나", "부화장", "입구", "기억 조각", "Iguana Hatchery"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-ruler-oasis", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "오아시스의 지배자 기억", description: "거대한 포식자를 마주친 순간의 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 오아시스 일대", mission: "기억 조각 수집", guide: "오아시스 일대에서 기억 조각 표식을 확인하고 랜턴으로 비춰 스캔합니다." }, keywords: ["크림슨 데저트", "오아시스", "거대한 포식자", "악어", "기억 조각", "Ruler of the Oasis"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-turquoise-rock-pools", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "청록빛 바위 웅덩이의 기억", description: "나비가 모여드는 웅덩이 곁에 남겨진 기억 조각입니다.",
      acquisition: { location: "크림슨 데저트 · 청록빛 바위 웅덩이", mission: "기억 조각 수집", guide: "나비가 모인 웅덩이를 찾아 물가 주변을 랜턴으로 비춥니다." }, keywords: ["크림슨 데저트", "청록빛 바위 웅덩이", "나비", "물가", "기억 조각", "Turquoise Rock Pools"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-unstable-rock", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "불안정한 바위의 기억", description: "위태롭게 균형 잡힌 바위와 앞쪽 사당 주변의 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 불안정한 바위", mission: "기억 조각 수집", guide: "균형 잡힌 바위 앞쪽의 사당을 찾아 그 곁을 랜턴으로 비춰 조사합니다." }, keywords: ["크림슨 데저트", "불안정한 바위", "균형 바위", "사당", "기억 조각", "Unstable Rock"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-ashen-rift", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "잿빛 균열의 기억", description: "잿빛 균열에 나타난 불길한 존재와 어두운 의식의 기억입니다.",
      acquisition: { location: "크림슨 데저트 · 잿빛 균열", mission: "기억 조각 수집", guide: "시든 나무 사이 제단으로 가서 계단 위쪽을 랜턴으로 비춰 기억 흔적을 찾습니다." }, keywords: ["크림슨 데저트", "잿빛 균열", "어두운 의식", "제단", "기억 조각", "Ashen Rift"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-bloodstained-street", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "피로 물든 거리의 기억", description: "잔혹한 학살의 기억이 남은 거리입니다.",
      acquisition: { location: "크림슨 데저트 · 행맨스 패스로 이어지는 길", mission: "기억 조각 수집", guide: "행맨스 패스로 향하는 도로 주변을 랜턴으로 비춰 기억을 스캔합니다." }, keywords: ["크림슨 데저트", "피로 물든 거리", "행맨스 패스", "학살", "기억 조각", "Bloodstained Street"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-memory-sand-dunes", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "모래 언덕의 기억", description: "모래 언덕에서 낚시하던 사람들의 기억을 담고 있습니다.",
      acquisition: { location: "크림슨 데저트 · 가라앉는 모래 지대 북쪽", mission: "기억 조각 수집", guide: "가라앉는 모래 지대 북쪽으로 이동해 경계 바깥을 랜턴으로 비춥니다." }, keywords: ["크림슨 데저트", "모래 언덕", "낚시", "가라앉는 모래", "기억 조각", "Sand Dunes"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
      {
        id: "crimson-memory-pit-of-death", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
        name: "죽음의 구덩이", description: "사막의 금지된 땅에 있는 모래 구덩이의 기억을 담고 있습니다.",
        acquisition: { location: "크림슨 데저트 · 금지된 땅의 분화구", mission: "기억 조각 수집", guide: "분화구 중심에서 북서쪽 가장자리를 랜턴으로 비춥니다." }, keywords: ["크림슨 데저트", "금지된 땅", "분화구", "모래 구덩이", "기억 조각", "Pit of Death"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-memory-gorgerock-watchtower", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
        name: "고저록 감시탑", description: "감시탑에서 근무했던 경비병들의 기억입니다.",
        acquisition: { location: "크림슨 데저트 · 고저록 감시탑 꼭대기", mission: "기억 조각 수집", guide: "감시탑 꼭대기로 올라가 랜턴으로 기억의 흔적을 찾습니다." }, keywords: ["크림슨 데저트", "고저록", "감시탑", "경비병", "기억 조각", "Gorgerock Watchtower"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-memory-oasis-hearth", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
        name: "오아시스의 쉼터", description: "오아시스에서 이야기를 나누던 사람들의 기억을 담고 있습니다.",
        acquisition: { location: "크림슨 데저트 · 오아시스 안의 섬", mission: "기억 조각 수집", guide: "오아시스 안쪽 섬으로 이동해 랜턴으로 주변을 비춥니다." }, keywords: ["크림슨 데저트", "오아시스", "섬", "대화", "기억 조각", "Oasis Hearth"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-memory-shattered-token", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
        name: "부서진 토큰", description: "그레이메인의 토큰을 바라보며 고옌이 과거의 무게를 되새기는 기억입니다.",
        acquisition: { location: "파이웰 · 고옌 관련 이야기 진행 구간", mission: "기억 조각 수집", guide: "고옌 관련 임무를 진행하며 그레이메인의 토큰을 되돌아보는 장면의 기억을 확인합니다." }, keywords: ["파이웰", "고옌", "그레이메인", "토큰", "과거", "기억 조각", "Shattered Token"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-1", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 1", description: "아비스 아카이브의 기록을 담은 첫 번째 기억 조각입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 1층 안쪽", mission: "아카이브 기록 수집", guide: "아크시옴 아카이브 1층 안쪽에서 랜턴으로 기억의 흔적을 확인합니다." },
        keywords: ["아크시옴 아카이브", "아비스", "1층", "아카이브 기록", "Archive Entry #1"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-2", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 2", description: "움브라가 하얀 까마귀의 일부를 삼켜 버린 일을 담은 아카이브 기억입니다.",
        acquisition: { location: "아비스 · 서리물린 낙원 아비스 넥서스 북서쪽", mission: "아카이브 기록 수집", guide: "서리물린 낙원 아비스 넥서스에서 북서쪽으로 이동해 랜턴으로 흔적을 찾습니다." },
        keywords: ["아비스", "서리물린 낙원", "아비스 넥서스", "움브라", "하얀 까마귀", "Archive Entry #2"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-54", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 54", description: "고옌과 관련된 기록을 담은 아카이브 기억입니다.",
        acquisition: { location: "아비스 · 용맹의 둥지, 고옌 투기장", mission: "아카이브 기록 수집", guide: "고옌의 투기장 주변에서 랜턴으로 기억의 흔적을 확인합니다." },
        keywords: ["아비스", "용맹의 둥지", "고옌", "아카이브 기록", "Archive Entry #54"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-99", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 99", description: "고옌의 투기장과 연결된 아카이브 기억입니다.",
        acquisition: { location: "아비스 · 용맹의 둥지, 고옌 투기장", mission: "아카이브 기록 수집", guide: "고옌의 투기장 주변을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
        keywords: ["아비스", "용맹의 둥지", "고옌", "아카이브 기록", "Archive Entry #99"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-107", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 107", description: "아크시옴 아카이브 기록의 마지막 항목으로, 차원 결속의 거대한 문 앞 기억을 담고 있습니다.",
        acquisition: { location: "아비스 · 차원 결속의 거대한 문 앞", mission: "아카이브 기록 수집", guide: "거대한 문 앞의 황금색 사각형을 랜턴으로 비춰 기록을 확인합니다." },
        keywords: ["아비스", "차원 결속", "거대한 문", "황금 사각형", "아카이브 기록", "Archive Entry #107"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-4", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 4", description: "마침내 찾은 인물에게 큰 잠재력과 흔들림 없는 정신이 있으며, 그를 인도하겠다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "도서관 3층의 아카이브 기록 제1권을 집어 양쪽 페이지를 모두 확인합니다." }, keywords: ["아비스", "아크시옴 아카이브", "선택된 영웅", "아카이브 기록", "Archive Entry #4"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-5", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 5", description: "샤이족의 힘을 빌려 그들의 밝은 에너지를 그에게 전하려 했다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "도서관 3층의 아카이브 기록 제1권에서 5번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "아크시옴 아카이브", "샤이족", "에너지", "아카이브 기록", "Archive Entry #5"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-16", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 16", description: "화이트 크로우의 만류에도 그에게 포스 팜을 부여하고, 지종 대사와 두 사부의 분쟁을 끝내려는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "도서관 3층의 아카이브 기록 제1권에서 16번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "아크시옴 아카이브", "화이트 크로우", "포스 팜", "지종 대사", "아카이브 기록", "Archive Entry #16"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-17", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 17", description: "케어러시를 동료로 만들려 했으나 인간들이 그를 동물원에 가두었고, 절망한 그가 주변 사람들을 해쳤다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "도서관 3층의 아카이브 기록 제2권에서 17번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "아크시옴 아카이브", "케어러시", "동물원", "아카이브 기록", "Archive Entry #17"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-18", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 18", description: "까마귀의 조각난 존재가 헥세 마리에게 발견되고, 그녀가 그를 아들로 삼으려 한다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "도서관 3층의 아카이브 기록 제2권에서 18번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "아크시옴 아카이브", "헥세 마리", "화이트 크로우", "두 사부", "아카이브 기록", "Archive Entry #18"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-19", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 19", description: "어비스의 균형을 되찾기 위해 성소를 만든 네 마녀에게 도움을 요청했으나, 시련에 거듭 실패했다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "도서관 3층의 아카이브 기록 제2권에서 19번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "아크시옴 아카이브", "네 마녀", "성소", "어비스 시련", "아카이브 기록", "Archive Entry #19"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-25", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 25", description: "그가 아직 약하다고 판단해 동방의 마녀들을 불러 더 큰 힘을 주려는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제2권에서 25번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "동방의 마녀들", "아카이브 기록", "Archive Entry #25"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-26", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 26", description: "지안의 곁에서 안주한 클리프의 시간이 멈추고 일상이 거칠고 무심해졌다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제2권에서 26번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "클리프", "지안", "아카이브 기록", "Archive Entry #26"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-35", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 35", description: "마이루딘 곁으로 그를 보낸 것이 실수였고, 함께할수록 더 깊은 어둠에 빠졌다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제2권에서 35번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "마이루딘", "어둠", "아카이브 기록", "Archive Entry #35"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-36", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 36", description: "균형을 되찾을 의지를 잃은 그가 실패를 반복해 새로운 방법이 필요하다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제2권에서 36번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "균형", "실패", "아카이브 기록", "Archive Entry #36"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-38", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 38", description: "다미아네가 새로운 기회가 될지 또 다른 실패를 가져올지 걱정하는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제2권에서 38번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "다미아네", "아카이브 기록", "Archive Entry #38"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-39", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 39", description: "평화롭던 파이룬과 데메니스의 헤르난드 침공, 뒤늦게 파견된 지원군에 관한 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제3권에서 39번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "파이룬", "데메니스", "헤르난드", "아카이브 기록", "Archive Entry #39"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-45", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 45", description: "동료를 잃고 홀로 나아가 고옌이라는 이름을 택한 인물과 그 책임을 돌아보는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제3권에서 45번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "고옌", "동료", "아카이브 기록", "Archive Entry #45"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-47", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 47", description: "움브라에 갇힌 존재와 생사도 알 수 없는 공허를 떠도는 고옌에 관한 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제3권에서 47번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "움브라", "고옌", "공허", "아카이브 기록", "Archive Entry #47"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-48", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 48", description: "마르니가 과도한 기술을 들여와 움브라로 향하는 길을 복잡하게 만들었다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제3권에서 48번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "마르니", "움브라", "아카이브 기록", "Archive Entry #48"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-59", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 59", description: "과거 동료들의 얼굴과 운명에 맞서 싸우는 이들을 떠올리는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제3권에서 59번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "동료", "운명", "아카이브 기록", "Archive Entry #59"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-60", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 60", description: "정해 둔 길을 따르도록 자신감을 주었지만 지나친 승부욕으로 실패했다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제4권에서 60번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "승부욕", "실패", "아카이브 기록", "Archive Entry #60"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-66", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 66", description: "감정이 계획에서 벗어나자 남은 기회가 적다고 판단해 감정을 제거하기로 했다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제4권에서 66번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "감정", "움브라", "아카이브 기록", "Archive Entry #66"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-72", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 72", description: "칼리번이 얼마나 많은 것을 알고 있는지 의문을 품고, 그가 움브라의 화신처럼 보인다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제4권에서 72번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "칼리번", "움브라", "아카이브 기록", "Archive Entry #72"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-77", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 77", description: "모든 일의 배후에 움브라가 있었으며, 운명에 맞설 한 사람을 찾고 있었다는 깨달음입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제4권에서 77번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "움브라", "운명", "아카이브 기록", "Archive Entry #77"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-78", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 78", description: "마리우스를 전장에 보낸 것이 실수였으며, 나이라의 죽음이 그를 광기로 몰아넣었다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제5권에서 78번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "마리우스", "나이라", "검은곰", "아카이브 기록", "Archive Entry #78"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-82", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 82", description: "두에인이 등을 돌리고 셰인과 그레이메인의 인연이 부족을 무너뜨리는 불씨가 됐다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제5권에서 82번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "두에인", "셰인", "그레이메인", "아카이브 기록", "Archive Entry #82"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-83", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 83", description: "그레이메인들이 흩어진 뒤 고옌을 마지막 순간에 구하지 못했고, 그가 다시 공허에 남았다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제5권에서 83번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "그레이메인", "고옌", "공허", "아카이브 기록", "Archive Entry #83"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-89", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 89", description: "세계의 경계를 떠도는 용 블랙스타에게 도움을 청했으나, 용은 등에 탄 그와 함께 거칠게 날뛰었다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제5권에서 89번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "블랙스타", "용", "아카이브 기록", "Archive Entry #89"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-90", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 90", description: "도움이 필요한 여성을 돕고 마을의 작은 일을 거들기 시작한 것이 더 큰 사명으로 이어진다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제5권에서 90번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "마을", "도움", "사명", "아카이브 기록", "Archive Entry #90"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-98", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 98", description: "친절과 진심, 공감이 인연을 만든다는 사실을 뒤늦게 깨달았다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제5권에서 98번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "친절", "진심", "공감", "인연", "아카이브 기록", "Archive Entry #98"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-106", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "아카이브 기록",
        name: "아카이브 기록 106", description: "움브라의 눈이 무너질 듯할 때마다 어둠이 모든 것을 삼키며, 움브라가 기억을 먹고 더 커진다는 기록입니다.",
        acquisition: { location: "아비스 · 아크시옴 아카이브 도서관 3층", mission: "메인 스토리 및 어비스 도전 완료 후", guide: "제6권에서 106번 기록이 있는 페이지를 확인합니다." }, keywords: ["아비스", "움브라의 눈", "기억", "어둠", "아카이브 기록", "Archive Entry #106"], rarity: "common", art: "assets/sprites/no-image-256.png"
      },
      {
        id: "crimson-archive-entry-8", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 8", description: "아카이브 기록의 기억을 담은 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 나스 강 사당", mission: "기억 조각 수집", guide: "새끼 말이 나타나는 사당 앞쪽의 푸른 흔적을 랜턴으로 비춥니다." },
      keywords: ["헤르난드", "나스 강", "사당", "새끼 말", "기억 조각", "Archive Entry #8"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-archive-entry-67", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 67", description: "움브라의 힘이 커지고 아비스 게이트가 더 자주 열리는 현상을 기록한 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 도서관 뒤쪽 벽", mission: "기억 조각 수집", guide: "도서관 뒤쪽 벽을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["스콜라스톤 도서관", "아비스 게이트", "움브라", "기억 조각", "Archive Entry #67"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-archive-entry-71", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기억 조각",
      name: "아카이브 기록 71", description: "누군가 아비스 게이트를 방해하고 있다는 의심을 기록한 기억 조각입니다.",
      acquisition: { location: "헤르난드 · 스콜라스톤 아카이브 상층", mission: "기억 조각 수집", guide: "아카이브 위층을 랜턴으로 비춰 기억의 흔적을 찾습니다." },
      keywords: ["스콜라스톤 아카이브", "아비스 게이트", "기억 조각", "Archive Entry #71"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    ...[
      ["tropical-butterflies", "열대 나비", [
        ["pipevine-swallowtail", "파이프바인 호랑나비", "Pipevine Swallowtail Butterfly"], ["polydamas-swallowtail", "폴리다마스 호랑나비", "Polydamas Swallowtail Butterfly"], ["zebra-swallowtail", "얼룩말 호랑나비", "Zebra Swallowtail Butterfly"], ["diana-fritillary", "다이애나 프리틸러리", "Diana Fritillary Butterfly"], ["buckeye", "벅아이 나비", "Buckeye Butterfly"], ["tiger-mimic-queen", "호랑나비 여왕", "Tiger Mimic Queen Butterfly"], ["green-birdwing", "초록 새날개나비", "Green Birdwing Butterfly"], ["malachite", "말라카이트 나비", "Malachite Butterfly"], ["guava-skipper", "구아바 팔랑나비", "Guava Skipper Butterfly"], ["orange-barred-sulphur", "주황줄 노랑나비", "Orange-Barred Sulphur Butterfly"], ["purple-emperor", "보라 제왕나비", "Purple Emperor Butterfly"], ["southern-blue-peacock", "남부 푸른공작나비", "Southern Blue Peacock Butterfly"]
      ]],
      ["forest-butterflies", "숲 나비", [
        ["monarch", "모나크 나비", "Monarch Butterfly"], ["banded-peacock", "줄무늬 공작나비", "Banded Peacock Butterfly"], ["regal-fritillary", "레갈 프리틸러리", "Regal Fritillary Butterfly"], ["little-wood-satyr", "작은 숲 사티로스", "Little Wood Satyr Butterfly"], ["swallowtail", "호랑나비", "Swallowtail Butterfly"], ["ornythion-swallowtail", "오르니시온 호랑나비", "Ornythion Swallowtail Butterfly"], ["spicebush-swallowtail", "스파이스부시 호랑나비", "Spicebush Swallowtail Butterfly"], ["zebra-longwing", "얼룩말 긴날개나비", "Zebra Longwing Butterfly"], ["crimson-patch", "진홍무늬 나비", "Crimson Patch Butterfly"], ["blue-tailed", "푸른꼬리 나비", "Blue Tailed Butterfly"], ["theona-checkerspot", "테오나 체크스팟", "Theona Checkerspot Butterfly"], ["rusty-tipped-page", "녹슨끝 페이지나비", "Rusty Tipped Page Butterfly"], ["little-metalmark", "작은 메탈마크 나비", "Little Metalmark Butterfly"]
      ]],
      ["meadow-butterflies", "초원 나비", [
        ["meadow", "초원 나비", "Meadow Butterfly"], ["painted-lady", "페인티드 레이디", "Painted Lady Butterfly"], ["commander", "커맨더 나비", "Commander Butterfly"], ["red-spotted-purple", "붉은점 보라나비", "Red-Spotted Purple Butterfly"], ["ruddy-daggerwing", "적갈색 대거윙", "Ruddy Daggerwing Butterfly"], ["bluewing", "푸른날개 나비", "Bluewing Butterfly"], ["red-lycaenid", "붉은 라이케니드", "Red Lycaenid Butterfly"], ["white-streaked", "흰줄 나비", "White Streaked Butterfly"], ["yellow-comma", "노랑 콤마나비", "Yellow Comma Butterfly"], ["violet-hairstreak", "보라 헤어스트릭", "Violet Hairstreak Butterfly"], ["eighty-eight", "88 나비", "Eighty-eight Butterfly"], ["great-purple-hairstreak", "큰 보라 헤어스트릭", "Great Purple Hairstreak Butterfly"], ["green-sulphur", "초록 노랑나비", "Green Sulpher Butterfly"]
      ]],
      ["garden-butterflies", "정원 나비", [
        ["white", "흰나비", "White Butterfly"], ["checkered-white", "체커드 흰나비", "Checkered White Butterfly"], ["grizzled-skipper", "회색 팔랑나비", "Grizzled Skipper Butterfly"], ["blue-lycaenid", "푸른 라이케니드", "Blue Lycaenid Butterfly"], ["spotted-lycaenid", "점무늬 라이케니드", "Spotted Lycaenid Butterfly"], ["orange-oakleaf", "주황 참나무잎 나비", "Orange Oakleaf Butterfly"], ["sleepy-scarlet", "졸린 진홍나비", "Sleepy Scarlet Butterfly"], ["scarlet-leafwing", "진홍 잎날개나비", "Scarlet Leafwing Butterfly"], ["flame-bordered", "불꽃테 나비", "Flame-Bordered Butterfly"], ["nawab", "나와브 나비", "Nawab Butterfly"], ["white-peacock", "흰공작나비", "White Peacock Butterfly"]
      ]],
      ["moths", "나방", [["mountain-moth", "산나방", "Mountain Moth"], ["silkworm-moth", "누에나방", "Silkworm Moth"], ["wild-silkworm-moth", "야생 누에나방", "Wild Silkworm Moth"]]],
      ["bees-and-flies", "벌과 파리", [["fruit-fly", "초파리", "Fruit Fly"], ["medium-fly", "중간 파리", "Medium Fly"], ["hornet", "말벌", "Hornet"], ["honeybee", "꿀벌", "Honeybee"], ["bumblebee", "뒤영벌", "Bumblebee"]]],
      ["beetles", "딱정벌레", [["rhinoceros-beetle", "장수풍뎅이", "Rhinoceros Beetle"], ["stag-beetle", "사슴벌레", "Stag Beetle"], ["palmar-beetle", "팔마르 딱정벌레", "Palmar Beetle"], ["beetles", "딱정벌레", "Beetles"], ["longhorn-beetle", "하늘소", "Longhorn Beetle"], ["jewel-beetle", "보석풍뎅이", "Jewel Beetle"], ["firefly", "반딧불이", "Firefly"], ["water-strider", "소금쟁이", "Water Strider"]]],
      ["arthropods", "절지동물", [["scorpion", "전갈", "Scorpion"], ["spider", "거미", "Spider"], ["yellow-garden-spider", "노랑 정원거미", "Yellow Garden Spider"], ["golden-silk-spider", "황금비단거미", "Golden Silk Spider"], ["centipede", "지네", "Centipede"], ["house-centipede", "그리마", "House Centipede"]]],
      ["other-bugs", "기타 곤충", [["grasshopper", "메뚜기", "Grasshopper"], ["camel-cricket", "꼽등이", "Camel Cricket"], ["dragonfly", "잠자리", "Dragonfly"], ["cockroach", "바퀴벌레", "Cockroach"], ["snail", "달팽이", "Snail"]]]
    ].flatMap(([group, label, entries]) => entries.map(([slug, name, english]) => {
      const habitat = group.includes("butterflies") || group === "moths" || group === "bees-and-flies"
        ? "꽃밭과 채집 가능한 식물이 자라는 곳"
        : group === "beetles" ? "나무줄기와 팔마르 잎 군락 주변"
        : group === "arthropods" ? "야외 지면과 바위 주변"
        : "야외 풀밭과 꽃이 자라는 곳";
      const tip = group.includes("butterflies")
        ? "낮에 날씨가 맑을 때 꽃밭을 살피세요. 북부 파이룬의 꽃밭에서 여러 종류를 찾을 수 있고, 곤충 수집 배낭을 사용하면 주변 곤충을 함께 포획합니다."
        : group === "beetles" ? "나무줄기와 잎 군락을 살펴보세요. 반딧불이는 밤의 꽃밭에서, 소금쟁이는 물가에서 찾을 수 있습니다."
        : group === "bees-and-flies" ? "초파리와 중간 파리는 꽃밭에서 찾고, 말벌과 꿀벌은 벌집을 떨어뜨려 출현시킬 수 있습니다. 뒤영벌은 남부 헤르난드의 폴렌가스 양봉장 주변을 살펴보세요."
        : "곤충 수집 배낭을 사용해 주변을 탐색하세요. 종류에 따라 출현 환경이 다르며, 전갈은 붉은사막 지역에서 찾기 쉽습니다.";
      return {
        id: `crimson-insect-${slug}`, gameId: "crimson-desert", categoryId: "crimson-insects", subcategory: label,
        name, description: `곤충 지식 도전에 등록할 수 있는 ${english}입니다.`,
        acquisition: { location: habitat, mission: "도전 · 작은 초원의 시민들", guide: tip },
        keywords: [label, "곤충 도감", "작은 초원의 시민들", english], rarity: "common", art: "assets/sprites/no-image-256.png"
      };
    })),
    ...[
      ["saints-necklace", "성자의 목걸이", "Saint's Necklace", "목걸이", "영웅", "체력이 고갈될 위기에서 체력을 회복하는 효과가 있는 성물 목걸이입니다.", "헤르난드 마을 언덕 저택 2층", "자유 탐험", "저택의 퍼즐 금고를 열어 획득합니다."],
      ["tarivian-necklace", "타리비안 목걸이", "Tarivian Necklace", "목걸이", "영웅", "치명적인 피해를 받을 때 쓰러짐을 한 번 막아주는 목걸이입니다. 발동 후 재사용 대기시간이 있습니다.", "데메니스 수도 성 근처 저택의 비밀 서재", "자유 탐험", "회전 책장 뒤 퍼즐 금고를 찾아 음악 상자 퍼즐을 풉니다."],
      ["crossroads-necklace", "갈림길 목걸이", "Crossroads Necklace", "목걸이", "영웅", "사용하면 큰 회복 또는 큰 피해 중 하나가 무작위로 발생하는 목걸이입니다.", "파이룬", "파이룬 민병대 의뢰 · 피로 물든 길", "챕터 VII 귀향 이후 열리는 현상 의뢰에서 혈보행자 크루시스를 처치하고 의뢰를 완료합니다."],
      ["mark-of-darkness", "어둠의 표식", "Mark of Darkness", "반지", "영웅", "공격 속도와 스태미나 회복을 높이는 안툼브라 추종자의 반지입니다.", "데메니스 북서부 윈드미어 저택", "자유 탐험", "퍼즐 금고의 조각을 움직여 고래 그림을 완성합니다."],
      ["witchs-ring", "마녀의 반지", "Witch's Ring", "반지", "전설", "높은 공격 속도와 스태미나 회복 효과를 지닌 동방의 마력이 깃든 반지입니다.", "어비스 · 용맹의 둥지", "메인 임무 · 사막의 현자", "챕터 IX에서 고옌을 쓰러뜨리고 전리품을 확인합니다."],
      ["ring-of-lightning", "번개의 반지", "Ring of Lightning", "반지", "영웅", "사용하면 번개 에너지를 방출해 주변을 공격하는 반지입니다.", "파이룬 북서부 위스퍼리프 요새", "자유 탐험", "묘비 아래 비밀 지하실의 퍼즐 금고를 열어 획득합니다."],
      ["rainstorm-necklace", "폭우 목걸이", "Rainstorm Necklace", "목걸이", "영웅", "사용하면 날씨를 비로 바꾸는 물의 마력이 담긴 목걸이입니다.", "파이룬 웨이워드 숲의 절망의 늪", "롱리프 세력 의뢰 · 진흙에 잠긴 숲", "의뢰를 받은 뒤 진흙보행자 루테미르를 처치하고 의뢰를 완료합니다."],
      ["radiant-necklace", "찬란한 목걸이", "Radiant Necklace", "목걸이", "희귀", "사용하면 흐리거나 비 오는 날씨를 맑게 바꾸는 목걸이입니다.", "데메니스 남부 대나무 숲 서낭당", "메인 임무 · 피의 대관식", "챕터 VIII 잿빛 계단 구간 마지막에 동방의 마녀들에게서 받습니다."],
      ["flower-petal-earring", "꽃잎 귀걸이", "Flower Petal Earring", "귀걸이", "영웅", "사용하면 자연의 기운이 담긴 오르골 선율을 재생하는 귀걸이입니다.", "헤르난드 동부 머드리지 오두막 지하층", "자유 탐험", "오두막의 그림 퍼즐 금고를 열어 획득합니다."],
      ["earring-of-dark-magic", "암흑 마법의 귀걸이", "Earring of Dark Magic", "귀걸이", "전설", "헥세 마리의 마력이 깃들어 방어와 체력 회복을 돕는 귀걸이입니다.", "데메니스 북부 헥세 성소", "메인 임무 · 사막의 현자", "챕터 IX의 가려진 마녀 구간 끝에서 헥세 마리를 처치합니다."],
      ["master-dus-circlet", "두 사부의 머리 장식", "Master Du's Circlet", "머리 장비", "전설", "머리에서 빛의 탄환을 연속 발사하는 특수 기술을 사용할 수 있는 장식입니다.", "어비스", "메인 임무 · 사막의 현자", "챕터 IX 마지막에 두 사부를 쓰러뜨린 뒤 보상으로 받습니다."]
    ].map(([slug, name, english, subcategory, rarity, description, location, mission, guide]) => ({
      id: `crimson-accessory-${slug}`, gameId: "crimson-desert", categoryId: "crimson-accessories", subcategory, name, description,
      acquisition: { location, mission, guide }, keywords: [subcategory, "장신구", "수집품", english], rarity: ({ "희귀": "rare", "영웅": "epic", "전설": "legendary" })[rarity],
      art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["민물 물고기 · 소형", "파이룬 남서부 스코그혼 부두", [
        ["piranha", "피라냐", "Piranha"], ["small-brackbrow-bleak", "소형 브랙브로우 블릭", "Small Brackbrow Bleak"], ["small-minnow", "소형 미노", "Small Minnow"], ["small-spirlin", "소형 스프린", "Small Spirlin"], ["small-gudgeon", "소형 거전", "Small Gudgeon"], ["small-resbora", "소형 레스보라", "Small Resbora"], ["pond-loach", "연못 미꾸라지", "Pond Loach"], ["ricefish", "송사리", "Ricefish"], ["bass-yellow-bass", "배스·노랑배스", "Bass / Yellow Bass"], ["perch", "퍼치", "Perch"], ["tench", "텐치", "Tench"], ["leopard-perch", "레오파드 퍼치", "Leopard Perch"], ["crucian-carp", "붕어", "Crucian Carp"]
      ]],
      ["민물 물고기 · 중형", "파이룬·데메니스·델레시아의 민물 낚시터", [
        ["salmon", "연어", "Salmon"], ["sockeye-salmon", "홍연어", "Sockeye Salmon"], ["northern-pike", "북부 강꼬치고기", "Northern Pike"], ["trout", "송어", "Trout"], ["carp", "잉어", "Carp"], ["catfish", "메기", "Catfish"], ["lenok", "레녹", "Lenok"], ["burbot", "버봇", "Burbot"], ["saw-edged-perch", "톱날 퍼치", "Saw-Edged Perch"], ["freshwater-eel", "민물장어", "Freshwater Eel"]
      ]],
      ["민물 물고기 · 대형", "강과 호수의 깊은 물", [["electric-eel", "전기뱀장어", "Electric Eel"], ["giant-pond-loach", "대형 연못 미꾸라지", "Giant Pond Loach"]]],
      ["바닷물 물고기 · 소형", "남부 헤르난드 벨루아 해안", [["red-tonguesole", "붉은 혀가자미", "Red Tonguesole"], ["mackerel", "고등어", "Mackerel"], ["threeline-grunt", "세줄그런트", "Threeline Grunt"]]],
      ["바닷물 물고기 · 중형", "남부 헤르난드·델레시아 항구", [["blackhead-seabream", "검은머리 도미", "Blackhead Seabream"], ["opaleye", "오팔아이", "Opaleye"], ["barred-knifejaw", "줄무늬 돌돔", "Barred Knifejaw"], ["red-seabream", "붉은 도미", "Red Seabream"]]],
      ["바닷물 물고기 · 대형", "델레시아 연안과 남부 데메니스 해안", [["striped-marlin", "줄무늬 청새치", "Striped Marlin"], ["sturgeon", "철갑상어", "Sturgeon"], ["paddlefish", "주걱철갑상어", "Paddlefish"], ["giant-red-seabream", "대형 붉은 도미", "Giant Red Seabream"], ["sailfish", "돛새치", "Sailfish"], ["broadnose-sevengill-shark", "넓은코 일곱아가미상어", "Broadnose Sevengill Shark"], ["crimson-opaleye", "진홍 오팔아이", "Crimson Opaleye"], ["anglerfish", "아귀", "Anglerfish"]]],
      ["해양 생물", "파이웰의 강·해안·바다", [["blue-whale", "대왕고래", "Blue Whale"], ["seahorse", "해마", "Seahorse"], ["shrimp", "새우", "Shrimp"], ["wharf-roach", "갯강구", "Wharf Roach"], ["crayfish", "가재", "Crayfish"], ["freshwater-crab", "민물게", "Freshwater Crab"], ["freshwater-clam", "민물조개", "Freshwater Clam"], ["razor-clam", "맛조개", "Razor Clam"], ["blue-crab", "푸른게", "Blue Crab"], ["starfish", "불가사리", "Starfish"], ["squid", "오징어", "Squid"]]]
    ].flatMap(([subcategory, location, entries]) => entries.map(([slug, name, english]) => ({
      id: `crimson-aquatic-${slug}`, gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory, name,
      description: `수중 생태계 지식에 등록되는 생물입니다. 도감에서 ${english} 항목을 확인할 수 있습니다.`,
      acquisition: {
        location,
        mission: "도전 · 수중 생태계",
        guide: subcategory === "해양 생물"
          ? "해안과 강가를 탐색해 직접 포획하거나, 낚시 상인과 주민에게서 지식을 얻으세요. 맛조개는 해변의 모래 구멍과 델레시아 연구 시설도 확인하세요."
          : "낚시 상인을 차례로 방문하면 여러 종의 지식을 얻습니다. 상점에 없는 종은 해당 수역에서 낚거나 낚시터 주민과 대화해 지식을 얻으세요."
      },
      keywords: [subcategory, "수중 생태계", "수생 생물", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    }))),
    ...([
      ["icon-backbreaker-jacket", "Backbreaker bomber with synth-wool lining", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-blackout-jacket", "Blackout Salvage bomber with synth-wool lining", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-dust-devil-jacket", "Dust Devil bomber with synth-wool lining", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-ventilated-jacket", "Ventilated bomber with synth-wool lining", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-ash-utility-shirt", "Ash-stained utility shirt", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-micro-ribbed-shirt", "Micro-ribbed utility shirt", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-rusted-work-shirt", "Rusted-core work shirt", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-whiteout-shirt", "Whiteout utility shirt", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-backbreaker-pants", "Backbreaker sagebrush pants with ballistic kneepads", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-blackout-pants", "Blackout Salvage polyvinyl pants with kneepads", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-dust-devil-pants", "Dust Devil pants with ballistic kneepads", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-polyvinyl-field-pants", "Polyvinyl field pants with ballistic kneepads", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-backbreaker-boots", "Backbreaker utility boots", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-blackout-boots", "Blackout Salvage utility boots", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-dust-devil-boots", "Dust Devil utility boots", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["icon-dust-tracker-boots", "Dust Tracker work boots", "ICON America", "Northside 의류점 · Badlands Trailer Park · West Wind Estate"],
      ["jinguji-chrome-shrug", "Chrome-Frost synth-fur shrug", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-umber-shrug", "Glossy Umber synth-fur shrug", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-luminous-shrug", "Luminous synth-fur shrug with nanoweave lining", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-standard-shrug", "Synth-fur shrug with nanoweave lining", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-chrome-shirt", "Chrome Sky neoprene shirt", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-sunbaked-shirt", "Sunbaked Tint neoprene shirt", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-amaranthine-shirt", "Translucent Amaranthine neoprene shirt", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-standard-shirt", "Translucent neoprene shirt", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-chrome-pants", "Chrome-Frost synth-leather pants", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-umber-pants", "Glossy Umber synth-leather pants", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-luminous-pants", "Luminous synth-leather pants with gold accents", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-standard-pants", "Synth-leather pants with gold accents", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-chrome-boots", "Chrome-Frost Neoguard boots", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-umber-boots", "Glossy Umber Neoguard boots", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-luminous-boots", "Luminous Neoguard boots", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["jinguji-standard-boots", "Neoguard boots with gold flourish", "Jinguji", "Downtown Jinguji 본점 · Corpo Plaza Avante"],
      ["maxi-hydro-jacket", "Hydro Bleu synth-rubber jacket with breathe-tech", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-midnight-jacket", "Midnight Overdrive synth-rubber jacket with breathe-tech", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-solar-jacket", "Solar Flair synth-rubber jacket", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-standard-jacket", "Synth-rubber jacket with breathe-tech", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-ember-shirt", "Ember-Core nanoweave T-shirt", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-pink-shirt", "Pink Pulse nanoweave T-shirt", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-quickdry-shirt", "Quick-Dry nanoweave T-shirt", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-ultraviolet-shirt", "Ultraviolet nanoweave T-shirt", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-hydro-pants", "Hydro Bleu synth-rubber pants", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-midnight-pants", "Midnight Overdrive synth-rubber pants with breathe-tech", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-solar-pants", "Solar Flair synth-rubber pants", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-standard-pants", "Synth-rubber pants with breathe-tech", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-hydro-shoes", "Hydro Bleu steel-plated athletic shoes", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-midnight-shoes", "Midnight Overdrive athletic shoes", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-solar-shoes", "Solar Flair athletic shoes", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["maxi-standard-shoes", "Steel-plated duo-tone athletic shoes", "MaxiWear", "Arroyo The Manufactory · Little China Stylishly · Wellsprings Stylishly"],
      ["netwatch-helmet-aramid", "NetWatch ballistic helmet with visor", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["netwatch-helmet-solar", "Solar Sentinel ballistic helmet with tactical visor", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["netwatch-helmet-spectral", "Spectral Fear ballistic helmet with adaptive visor", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["netwatch-suit-aramid", "Aramid nanoweave operations suit", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["netwatch-suit-solar", "Solar Sentinel nanoweave suit", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["netwatch-suit-spectral", "Spectral Fear operations suit", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["netwatch-boots-aramid", "Quiet-Step aramid field boots", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["netwatch-boots-solar", "Solar Sentinel quiet-step field boots", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["netwatch-boots-spectral", "Spectral Fear quiet-step field boots", "NetWatch", "Kabuki 의류점 · Japantown Saeko 의류점"],
      ["king-coat", "King’s Coat", "Clampdown · King 의상", "나이트 시티 교도소 화장실 벤치 아래 더플백"],
      ["king-vest", "King’s Bulletproof Vest", "Clampdown · King 의상", "나이트 시티 교도소 화장실 벤치 아래 더플백"],
      ["king-glasses", "King’s Glasses", "Clampdown · King 의상", "나이트 시티 교도소 화장실 벤치 아래 더플백"],
      ["king-pants", "King’s Pants", "Clampdown · King 의상", "나이트 시티 교도소 화장실 벤치 아래 더플백"],
      ["king-dust-devil-boots", "ICON America Dust Devil Utility Boots", "Clampdown · King 의상", "나이트 시티 교도소 화장실 벤치 아래 더플백"],
      ["nus-headgear", "NUS Infiltrator Headgear", "NUS Infiltrator", "Kabuki 또는 Japantown 의류점"],
      ["nus-jacket", "NUS Infiltrator Jacket", "NUS Infiltrator", "Kabuki 또는 Japantown 의류점"],
      ["nus-pants", "NUS Infiltrator Pants", "NUS Infiltrator", "Kabuki 또는 Japantown 의류점"],
      ["nus-boots", "NUS Infiltrator Boots", "NUS Infiltrator", "Kabuki 또는 Japantown 의류점"],
      ["witcher-ursine-jacket", "Ursine Jacket", "Ariadne · Witcher 보상", "왓슨 리틀 차이나 · V의 아파트 배송 상자"],
      ["witcher-ursine-pants", "Ursine Pants", "Ariadne · Witcher 보상", "왓슨 리틀 차이나 · V의 아파트 배송 상자"],
      ["witcher-professor-spectacles", "The Professor’s Spectacles", "Ariadne · Witcher 보상", "왓슨 리틀 차이나 · V의 아파트 배송 상자"]
    ].map(([slug, name, setName, location]) => ({
      id: `cyber-clothing-${slug}`, gameId: "cyberpunk-2077", categoryId: "cyber-clothing", subcategory: setName,
      name, description: `${setName} 의상 수집품입니다. 외형 슬롯별 장비 아이템입니다.`,
      acquisition: { location, mission: setName === "Clampdown · King 의상" ? "Clampdown · 업데이트 2.5" : setName === "Ariadne · Witcher 보상" ? "아리아드네의 브랜드 홍보 의뢰 · 업데이트 2.5" : "의류 상점 · 업데이트 2.5", guide: setName === "Clampdown · King 의상" ? "더 히스트를 완료하고 와카코 의뢰 2건을 마친 뒤 ‘A Request from King’ 메시지를 기다리세요. 교도소 탈출 도중 화장실 벤치 아래 더플백을 열면 의상 5종과 무기 1종을 얻습니다." : setName === "Ariadne · Witcher 보상" ? "아리아드네의 브랜드 홍보 문자를 확인한 뒤 메가빌딩 H10의 V 아파트 현관 왼쪽 상자를 여세요. 의상 3종과 무기 2종을 얻고, 의상 3종을 모두 착용한 상태에서 아리아드네 메시지의 ‘사진 찍기’를 선택하면 의뢰가 완료됩니다." : `2.5 업데이트 의류점에서 ${setName} 컬렉션을 찾아 구매하세요. 각 상점 재고에서 이 의상 이름을 확인합니다.` },
      keywords: [name, setName, "Cyberpunk 2077", "의상", "패션", "2.5 업데이트"], rarity: "common", art: "assets/sprites/no-image-256.png"
    }))),
    ...[
      ["버섯", "헤르난드·데메니스의 숲과 습한 지대", [["coral-mushroom", "산호 버섯", "Coral Mushroom"], ["oakwood-mushroom", "참나무 버섯", "Oakwood Mushroom"], ["pine-mushroom", "송이버섯", "Pine Mushroom"]]],
      ["약초", "파이웰 전역의 약초 군락", [["bears-gallbladder", "곰 쓸개", "Bear's Gallbladder"], ["begonia", "베고니아", "Begonia"], ["blue-lavender", "푸른 라벤더", "Blue Lavender"], ["dendrobium-orchid", "덴드로비움 난초", "Dendrobium Orchid"], ["dunbaria", "던바리아", "Dunbaria"], ["false-starwort", "가짜 별꽃", "False Starwort"], ["ginseng", "인삼", "Ginseng"], ["lavender", "라벤더", "Lavender"], ["long-horn", "긴 뿔", "Long Horn"], ["marigold", "금잔화", "Marigold"], ["peony", "모란", "Peony"], ["pink-rosemary", "분홍 로즈마리", "Pink Rosemary"], ["rosemary", "로즈마리", "Rosemary"], ["satintail-root", "새틴테일 뿌리", "Satintail Root"], ["short-horn", "짧은 뿔", "Short Horn"], ["shrubby-sophora", "관목 회화나무", "Shrubby Sophora"], ["snapdragon", "금어초", "Snapdragon"], ["white-lavender", "흰 라벤더", "White Lavender"], ["white-rosemary", "흰 로즈마리", "White Rosemary"], ["wild-ginseng", "산삼", "Wild Ginseng"], ["yellow-lavender", "노란 라벤더", "Yellow Lavender"], ["yellow-rosemary", "노란 로즈마리", "Yellow Rosemary"]]],
      ["독초", "파이룬·헤르난드·데메니스·붉은사막의 독초 군락", [["croton", "크로톤", "Croton"], ["false-hellebore", "가짜 헬레보어", "False Hellebore"], ["lily-of-the-valley", "은방울꽃", "Lily of the Valley"], ["pansy", "팬지", "Pansy"], ["red-croton", "붉은 크로톤", "Red Croton"], ["rosebay", "로즈베이", "Rosebay"]]],
      ["광물", "파이웰의 채석장과 광맥", [["stone", "돌", "Stone"], ["fine-stone", "고급 돌", "Fine Stone"], ["flawless-stone", "완벽한 돌", "Flawless Stone"], ["iron-ore", "철광석", "Iron Ore"], ["copper-ore", "구리 광석", "Copper Ore"], ["silver-ore", "은광석", "Silver Ore"], ["gold-ore", "금광석", "Gold Ore"], ["bismuth-ore", "비스무트 광석", "Bismuth Ore"], ["scolecite-ore", "스콜레사이트 광석", "Scolecite Ore"], ["bloodstone", "블러드스톤", "Bloodstone"], ["garnet", "가넷", "Garnet"], ["azurite", "남동석", "Azurite"], ["epidote", "녹렴석", "Epidote"], ["diamond", "다이아몬드", "Diamond"], ["brimstone", "유황", "Brimstone"], ["stalactite", "종유석", "Stalactite"], ["platinum", "백금", "Platinum"], ["mercury", "수은", "Mercury"]]],
      ["고기", "사냥감과 조리 재료 상점", [["tough-meat", "질긴 고기", "Tough Meat"], ["lean-meat", "살코기", "Lean Meat"], ["fine-meat", "고급 고기", "Fine Meat"], ["tender-meat", "연한 고기", "Tender Meat"], ["marbled-meat", "마블링 고기", "Marbled Meat"], ["lean-bird-meat", "살코기 새고기", "Lean Bird Meat"], ["bird-meat", "새고기", "Bird Meat"], ["fish-fillet", "생선 살코기", "Fish Fillet"]]],
      ["목재", "도끼나 전기톱으로 나무 벌목", [["timber", "목재", "Timber"], ["fine-timber", "고급 목재", "Fine Timber"], ["flawless-timber", "완벽한 목재", "Flawless Timber"]]],
      ["희귀 채집물", "파이웰 각지의 희귀 자원 군락", [["skyroot", "하늘뿌리", "Skyroot"], ["palmar-leaf", "팔마르 잎", "Palmar Leaf"], ["golden-apple", "황금 사과", "Golden Apple"], ["rubber", "고무", "Rubber"]]]
    ].flatMap(([subcategory, location, entries]) => entries.map(([slug, name, english]) => ({
      id: `crimson-gatherable-${slug}`, gameId: "crimson-desert", categoryId: "crimson-gatherables", subcategory, name,
      description: `${english} 채집 지식을 자연 도감에 등록합니다.`,
      acquisition: {
        location,
        mission: subcategory === "광물" ? "도전 · 혈관 속의 수정" : subcategory === "목재" ? "도전 · 목재 획득" : "생활 도전 · 자연 채집",
        guide: subcategory === "고기" ? "사냥으로 얻거나 헤르난드의 정육점에서 확인하세요. 생선 살코기는 물고기를 잡아 손질합니다."
          : subcategory === "광물" ? "곡괭이로 광맥을 채굴하세요. 채석장과 지역별 광맥을 탐색하면 광물 지식을 얻을 수 있습니다."
          : subcategory === "목재" ? "벌목 도구로 나무를 베세요. 완벽한 목재는 전기톱 또는 진행 후반 상점에서 구할 수 있습니다."
          : "해당 환경에서 자원을 채집해 지식을 얻으세요. 고대의 프라에부스를 처치하면 채집 지식을 한 번에 얻는 아이템을 받을 수 있습니다."
      },
      keywords: [subcategory, "채집 도감", "생활 도전", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    }))),
    ...[
      ["곡물", "파이웰의 농경지와 식료품 상인", [
        ["amaranth", "아마란스", "Amaranth"], ["barley", "보리", "Barley"], ["beans", "콩", "Beans"], ["buckwheat", "메밀", "Buckwheat"], ["corn", "옥수수", "Corn"], ["lentils", "렌틸콩", "Lentils"], ["oats", "귀리", "Oats"], ["peas", "완두콩", "Peas"], ["wheat", "밀", "Wheat"]
      ]],
      ["채소", "파이웰의 밭과 채소 상인", [
        ["asparagus", "아스파라거스", "Asparagus"], ["beet", "비트", "Beet"], ["cabbage", "양배추", "Cabbage"], ["carrot", "당근", "Carrot"], ["chaya", "차야", "Chaya"], ["cucumber", "오이", "Cucumber"], ["enset", "엔세트", "Enset"], ["fennel", "펜넬", "Fennel"], ["flax", "아마", "Flax"], ["garlic", "마늘", "Garlic"], ["onion", "양파", "Onion"], ["parsley", "파슬리", "Parsley"], ["potato", "감자", "Potato"], ["prickly-pear", "선인장 열매", "Prickly Pear"], ["pumpkin", "호박", "Pumpkin"], ["sweet-potato", "고구마", "Sweet Potato"], ["taro", "토란", "Taro"], ["turnip", "순무", "Turnip"], ["wild-garlic", "산마늘", "Wild Garlic"]
      ]],
      ["과일", "파이웰 각지의 과수와 과일 상인", [
        ["acorn", "도토리", "Acorn"], ["apple", "사과", "Apple"], ["blackberry", "블랙베리", "Blackberry"], ["blueberry", "블루베리", "Blueberry"], ["cacao", "카카오", "Cacao"], ["coffee-cherry", "커피 체리", "Coffee Cherry"], ["desert-melon", "사막 멜론", "Desert Melon"], ["elderberry", "엘더베리", "Elderberry"], ["fig", "무화과", "Fig"], ["grape", "포도", "Grape"], ["orange", "오렌지", "Orange"], ["peach", "복숭아", "Peach"], ["pear", "배", "Pear"], ["pineapple", "파인애플", "Pineapple"], ["pomegranate", "석류", "Pomegranate"], ["raspberry", "라즈베리", "Raspberry"], ["strawberry", "딸기", "Strawberry"], ["tomato", "토마토", "Tomato"]
      ]]
    ].flatMap(([subcategory, location, entries]) => entries.map(([slug, name, english]) => ({
      id: `crimson-crop-${slug}`, gameId: "crimson-desert", categoryId: "crimson-gatherables", subcategory, name,
      description: `${english}의 채집 지식을 자연 도감에 등록합니다.`,
      acquisition: {
        location,
        mission: "도전 · 인내의 결실",
        guide: "해당 작물과 과일을 채집하거나 식료품 상인에게서 구매해 지식을 얻으세요. 작물은 농장·밭의 파견과 재배로도 마련할 수 있습니다."
      },
      keywords: [subcategory, "채집 도감", "도전 · 인내의 결실", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    }))),
    ...[
      ["dogs", "개", [["boarhound", "보어하운드", "Boarhound"], ["calphade-military-boarhound", "칼페이드 군견 보어하운드", "Calphade Military Dog Boarhound"], ["guard-boarhound", "경비견 보어하운드", "Guard Dog Boarhound"], ["brown-greyhound", "갈색 그레이하운드", "Greyhound (Brown)"], ["dark-brown-dog", "짙은 갈색 개", "Dark Brown Dog"], ["boarhound-puppy", "보어하운드 강아지", "Boarhound Puppy"], ["wolfdog", "늑대개", "Wolfdog"], ["white-dog", "흰 개", "White Dog"], ["tan-boarhound-puppy", "황갈색 보어하운드 강아지", "Boarhound Puppy (Tan)"], ["husky", "허스키", "Husky"], ["shepherd", "셰퍼드", "Shepherd"], ["brown-dog", "갈색 개", "Brown Dog"], ["brown-puppy", "갈색 강아지", "Brown Puppy"], ["spotted-dog", "얼룩무늬 개", "Spotted Dog"], ["tan-puppy", "황갈색 강아지", "Tan Puppy"], ["beagle", "비글", "Beagle"], ["jindo", "진돗개", "Jindo"], ["pointy-eared-bulldog", "뾰족귀 불도그", "Pointy-Eared Bulldog"], ["floppy-eared-bulldog", "처진귀 불도그", "Floppy-Eared Bulldog"], ["greyhound", "그레이하운드", "Greyhound"], ["patchy-puppy", "얼룩 강아지", "Patchy Puppy"], ["fox", "여우", "Fox"], ["desert-fox", "사막여우", "Desert Fox"], ["snowfield-fox", "설원여우", "Snowfield Fox"]]],
      ["cats", "고양이", [["grey-white-cat", "회색·흰색 고양이", "Cat (Grey and White)"], ["grey-shorthaired-kitten", "회색 단모 고양이", "Short-Haired Kitten (Grey)"], ["tabby-shorthaired-kitten", "회색 줄무늬 단모 고양이", "Short-Haired Kitten (Grey Tabby)"], ["black-white-longhaired-cat", "검정·흰색 장모 고양이", "Long-Haired Cat (Black and White)"], ["patchy-cat", "얼룩 고양이", "Patchy Cat"], ["grey-cat", "회색 고양이", "Grey Cat"], ["loafy-grey-white-cat", "회색·흰색 통통 고양이", "Loafy Cat (Grey and White)"], ["loafy-orange-cat", "주황 통통 고양이", "Loafy Cat (Orange)"], ["loafy-white-cat", "흰 통통 고양이", "Loafy Cat (White)"], ["loafy-black-cat", "검정 통통 고양이", "Loafy Cat (Black)"], ["loafy-black-white-cat", "검정·흰색 통통 고양이", "Loafy Cat (Black and White)"], ["loafy-calico-cat", "삼색 통통 고양이", "Loafy Cat (Calico)"], ["loafy-grey-cat", "회색 통통 고양이", "Loafy Cat (Grey)"], ["light-black-loafy-cat", "연한 검정 통통 고양이", "Loafy Cat (Light Black)"], ["white-longhaired-cat", "흰 장모 고양이", "Long-Haired Cat (White)"], ["grey-white-longhaired-cat", "회색·흰색 장모 고양이", "Long-Haired Cat (Grey and White)"], ["shorthaired-cat", "단모 고양이", "Short-Haired Cat"], ["longhaired-cat", "장모 고양이", "Long-Haired Cat"], ["desert-cat", "사막 고양이", "Desert Cat"], ["abyss-heuklang", "어비스 흑랑", "Abyss Heuklang"]]],
      ["birds", "새", [["crow", "까마귀", "Crow"], ["black-naped-oriole", "검은뒷머리꾀꼬리", "Black-Naped Oriole"], ["blue-jay", "파랑어치", "Blue Jay"], ["long-tailed-tit", "오목눈이", "Long-Tailed Tit"], ["pigeon", "비둘기", "Pigeon"], ["kentish-plover", "흰물떼새", "Kentish Plover"], ["white-winged-redstart", "흰날개딱새", "White-Winged Redstart"], ["meadow-bunting", "멧새", "Meadow Bunting"], ["sparrow", "참새", "Sparrow"], ["cuckoo", "뻐꾸기", "Cuckoo"], ["three-toed-woodpecker", "세발가락딱따구리", "Three-Toed Woodpecker"], ["sand-grouse", "사막꿩", "Sand Grouse"], ["yellow-billed-oxpecker", "노랑부리소등쪼기새", "Yellow-Billed Oxpecker"], ["collared-dove", "목걸이비둘기", "Collared Dove"], ["desert-wheatear", "사막할미새사촌", "Desert Wheatear"], ["partridge", "자고새", "Partridge"], ["wild-duck", "청둥오리", "Wild Duck"], ["goose", "거위", "Goose"], ["owl", "올빼미", "Owl"], ["hawk", "매", "Hawk"], ["eagle", "독수리", "Eagle"], ["seagull", "갈매기", "Seagull"], ["eclectus-parrot", "유황앵무", "Eclectus Parrot"], ["sun-conure", "태양앵무", "Sun Conure"], ["grey-parrot", "회색앵무", "Grey Parrot"], ["little-blue-macaw", "작은 파랑금강앵무", "Little Blue Macaw"], ["ringneck-parrot", "목도리앵무", "Ringneck Parrot"], ["citron-crested-cockatoo", "시트론볏유황앵무", "Citron-Crested Cockatoo"], ["kuku-bird-chick", "쿠쿠새 새끼", "Kuku Bird Chick"]]],
      ["small-animals", "소형 동물", [["forest-rabbit", "숲토끼", "Forest Rabbit"], ["weasel", "족제비", "Weasel"], ["raccoon", "너구리", "Raccoon"], ["hedgehog", "고슴도치", "Hedgehog"], ["chipmunk", "줄무늬다람쥐", "Chipmunk"], ["armadillo", "아르마딜로", "Armadillo"], ["beaver", "비버", "Beaver"], ["skunk", "스컹크", "Skunk"], ["badger", "오소리", "Badger"], ["desert-rabbit", "사막토끼", "Desert Rabbit"], ["snowfield-weasel", "설원족제비", "Snowfield Weasel"], ["snowfield-chipmunk", "설원줄무늬다람쥐", "Snowfield Chipmunk"], ["porcupine", "호저", "Porcupine"], ["skunky", "스컹키", "Skunky"], ["choppy", "촙피", "Choppy"], ["feathered-weasel", "깃털족제비", "Feathered Weasel"], ["red-squirrel", "붉은다람쥐", "Red Squirrel"], ["flying-squirrel", "날다람쥐", "Flying Squirrel"], ["wombat", "웜뱃", "Wombat"], ["platypus", "오리너구리", "Platypus"], ["meerkat", "미어캣", "Meerkat"], ["desert-porcupine", "사막호저", "Desert Porcupine"], ["red-panda", "레서판다", "Red Panda"], ["baby-wyvern", "아기 와이번", "Baby Wyvern"]]]
    ].flatMap(([group, label, entries]) => entries.map(([slug, name, english]) => ({
      id: `crimson-pet-${slug}`, gameId: "crimson-desert", categoryId: "crimson-pets", subcategory: label, name,
      description: `${english} 반려동물의 외형을 기록합니다. 같은 종류도 외형이 다르면 별도로 확인하세요.`,
      acquisition: {
        location: group === "birds" ? "파이웰의 숲·초원·습지·마을 주변" : group === "cats" ? "파이웰의 마을과 정착지 주변" : group === "dogs" ? "파이웰의 정착지와 지역별 서식지" : "파이웰의 숲·초원·설원·사막 서식지",
        mission: "도전 · 반려동물 수집",
        guide: group === "birds" ? "새가 머무는 장소에 새 유인용 솟대를 설치하고 먹이를 놓아 유인하세요. 외형이 다른 개체도 각각 기록합니다."
          : "야생 동물을 먹이로 길들여 신뢰도 100을 만든 뒤 동료로 맞이하세요. 고양이·개는 먹이를 주고 쓰다듬으며, 털색·무늬가 다른 개체는 별도 수집 대상일 수 있습니다."
      },
      keywords: [label, "반려동물", "수집 도전", "외형 수집", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    }))),
    ...[
      ["birds", "새", [
        ["condor", "콘도르", "Condor", "마을의 새 유인용 솟대", "질긴 새고기"], ["gyrfalcon", "흰매", "Gyrfalcon", "마을의 새 유인용 솟대", "마블링 고기"], ["steppe-eagle", "초원수리", "Steppe Eagle", "마을의 새 유인용 솟대", "살코기"], ["yellow-billed-loon", "노랑부리 아비", "Yellow-Billed Loon", "호수·강가의 새 유인용 솟대", "세줄그런트"], ["smew", "흰죽지", "Smew", "호수·강가의 새 유인용 솟대", "연못 미꾸라지"], ["common-tern", "제비갈매기", "Common Tern", "해안의 새 유인용 솟대", "붕어"], ["red-footed-falcon", "붉은발매", "Red-Footed Falcon", "초원·들판의 새 유인용 솟대", "고급 고기"], ["eastern-sparrowhawk", "참새매", "Eastern Sparrowhawk", "숲 가장자리의 새 유인용 솟대", "연한 고기"], ["desert-goose", "사막거위", "Desert Goose", "사막 오아시스의 새 유인용 솟대", "고등어"], ["parrot", "앵무새", "Parrot", "열대 지역의 새 유인용 솟대", "라즈베리"], ["coot", "물닭", "Coot", "습지의 새 유인용 솟대", "황금 사과"], ["kiwi-bird", "키위새", "Kiwi Bird", "숲의 새 유인용 솟대", "황금 사과"], ["mesite", "메사이트", "Mesite", "숲의 새 유인용 솟대", "황금 사과"], ["crake", "뜸부기", "Crake", "습지의 새 유인용 솟대", "황금 사과"], ["swamphen", "뜸부기뜸부기", "Swamphen", "습지의 새 유인용 솟대", "황금 사과"], ["kakapo", "카카포", "Kakapo", "숲의 새 유인용 솟대", "황금 사과"], ["grebe", "논병아리", "Grebe", "호수·강가의 새 유인용 솟대", "황금 사과"], ["whistling-duck", "휘파람오리", "Whistling Duck", "습지의 새 유인용 솟대", "소형 라스보라"], ["small-teal", "작은 청둥오리", "Small Teal", "습지의 새 유인용 솟대", "소형 거전"], ["ruddy-shelduck", "붉은털오리", "Ruddy Shelduck", "호수·강가의 새 유인용 솟대", "소형 스프린"], ["spot-billed-duck", "흰뺨검둥오리", "Spot-Billed Duck", "습지의 새 유인용 솟대", "소형 미노"], ["mallard", "청둥오리(소형 어종 선호형)", "Mallard", "호수·강가의 새 유인용 솟대", "소형 블랙브로우 블릭"]
      ]],
      ["dogs", "개", [
        ["saluki", "살루키", "Saluki", "파이웰의 마을과 정착지", "고급 고기"], ["dalmatian", "달마시안", "Dalmatian", "파이웰의 마을과 정착지", "마블링 고기"]
      ]],
      ["cats", "고양이", [
        ["black-cat", "검정 고양이", "Black Cat", "파이웰의 마을과 정착지", "붉은 혀가자미"], ["yellow-cat", "노랑 고양이", "Yellow Cat", "파이웰의 마을과 정착지", "송어"], ["tabby-cat", "줄무늬 고양이", "Tabby Cat", "파이웰의 마을과 정착지", "붉은 도미"], ["slim-cat-light", "밝은 털빛 날씬한 고양이", "Slim Cat (Light Coat)", "파이웰의 마을과 정착지", "연못 미꾸라지 또는 송사리"], ["slim-cat-dark", "어두운 털빛 날씬한 고양이", "Slim Cat (Dark Coat)", "파이웰의 마을과 정착지", "연못 미꾸라지 또는 송사리"], ["kitten-grey-tabby", "회색 줄무늬 새끼 고양이", "Kitten (Grey Tabby)", "파이웰의 마을과 정착지", "생선 살코기 또는 우유"], ["kitten-orange", "주황 새끼 고양이", "Kitten (Orange)", "파이웰의 마을과 정착지", "생선 살코기 또는 우유"], ["kitten-white", "흰 새끼 고양이", "Kitten (White)", "파이웰의 마을과 정착지", "생선 살코기 또는 우유"], ["kitten-black", "검정 새끼 고양이", "Kitten (Black)", "파이웰의 마을과 정착지", "생선 살코기 또는 우유"], ["kitten-black-white", "검정·흰색 새끼 고양이", "Kitten (Black and White)", "파이웰의 마을과 정착지", "생선 살코기 또는 우유"], ["kitten-calico", "삼색 새끼 고양이", "Kitten (Calico)", "파이웰의 마을과 정착지", "생선 살코기 또는 우유"], ["kitten-grey", "회색 새끼 고양이", "Kitten (Grey)", "파이웰의 마을과 정착지", "생선 살코기 또는 우유"]
      ]]
    ].flatMap(([group, label, entries]) => entries.map(([slug, name, english, location, food]) => ({
      id: `crimson-pet-${slug}`, gameId: "crimson-desert", categoryId: "crimson-pets", subcategory: label, name,
      description: `${english} 반려동물입니다. 좋아하는 먹이: ${food}.`,
      acquisition: {
        location,
        mission: "도전 · 반려동물 수집",
        guide: group === "birds"
          ? `새 유인용 솟대를 설치하고 ${food}을 먹이로 채워 멀찍이서 기다리세요. 신뢰도가 100에 도달하면 동료로 맞이할 수 있습니다.`
          : `동물에게 ${food}을 주고 쓰다듬어 신뢰도를 100까지 올린 다음 동료로 맞이하세요. 좋아하는 먹이를 하루 3회 주면 빠르게 길들일 수 있습니다.`
      },
      keywords: [label, "반려동물", "수집 도전", "선호 먹이", food, english], rarity: "common", art: "assets/sprites/no-image-256.png"
    }))),
    ...[
      ["pet-helm", "모자", [
        ["cat-plate-helm", "고양이 판금 투구", "Cat Plate Helm", "고양이용", "포로린의 밀루 반려동물 상점"], ["peddler-cat-hat", "행상 고양이 모자", "Peddler Cat Hat", "고양이용", "포로린의 밀루 반려동물 상점"], ["uniform-cat-hat", "제복 고양이 모자", "Uniform Cat Hat", "고양이용", "포로린의 밀루 반려동물 상점"], ["puppy-plate-helm", "강아지 판금 투구", "Puppy Plate Helm", "개용", "포로린의 밀루 반려동물 상점"], ["puppy-cloth-hat", "강아지 천 모자", "Puppy Cloth Hat", "개용", "포로린의 밀루 반려동물 상점"], ["small-kuku-eggshell", "쿠쿠새 알껍데기 모자", "Small Kuku Bird Eggshell", "쿠쿠새용", "반려동물 장비 상점·DLC 항목 확인"], ["small-wyvern-aviator-hat", "작은 와이번 비행사 모자", "Small Wyvern Aviator Hat", "와이번용", "반려동물 장비 상점·DLC 항목 확인"]
      ]],
      ["pet-outfit", "의상", [
        ["cat-plate-armor", "고양이 판금 갑옷", "Cat Plate Armor", "고양이용", "포로린의 밀루 반려동물 상점"], ["cat-visionette-neckerchief", "고양이 비지네트 목도리", "Cat Visionette Neckerchief", "고양이용", "반려동물 의상 상점"], ["peddler-cat-outfit", "행상 고양이 의상", "Peddler Cat Outfit", "고양이용", "포로린의 밀루 반려동물 상점"], ["uniform-cat-outfit", "제복 고양이 의상", "Uniform Cat Outfit", "고양이용", "포로린의 밀루 반려동물 상점"], ["puppy-plate-armor", "강아지 판금 갑옷", "Puppy Plate Armor", "개용", "포로린의 밀루 반려동물 상점"], ["puppy-cloth-outfit", "강아지 천 의상", "Puppy Cloth Outfit", "개용", "포로린의 밀루 반려동물 상점"], ["rescue-puppy-outfit", "구조견 의상", "Rescue Puppy Outfit", "개용", "데메니스 남서부 반려동물 재단사"], ["canine-charters-diving-suit", "캐닌 차터 다이빙복", "Canine Charter's Diving Suit", "개용 · DLC", "제작 작업대 · 아우로누이 유물 교환 상인 설계도"], ["canine-cooks-cloth-outfit", "캐닌 쿡 천 의상", "Canine Cook's Cloth Outfit", "개용 · DLC", "반려동물 장비 상점"], ["canine-fishing-outfit", "캐닌 낚시 의상", "Canine Fishing Outfit", "개용 · DLC", "반려동물 장비 상점"], ["canine-ludeon-plate-outfit", "캐닌 루데온 판금 의상", "Canine Ludeon Plate Outfit", "개용 · DLC", "반려동물 장비 상점"], ["canine-scholastone-scholar-outfit", "캐닌 스콜라스톤 명예 학자 의상", "Canine Scholastone Honorary Scholar Outfit", "개용 · DLC", "반려동물 장비 상점"], ["canine-workers-cloth-outfit", "캐닌 노동자 천 의상", "Canine Worker's Cloth Outfit", "개용 · DLC", "반려동물 장비 상점"], ["feline-charters-diving-suit", "펠라인 차터 다이빙복", "Feline Charter's Diving Suit", "고양이용 · DLC", "반려동물 장비 상점"], ["feline-cooks-cloth-outfit", "펠라인 쿡 천 의상", "Feline Cook's Cloth Outfit", "고양이용 · DLC", "반려동물 장비 상점"], ["feline-fishing-outfit", "펠라인 낚시 의상", "Feline Fishing Outfit", "고양이용 · DLC", "반려동물 장비 상점"], ["feline-ludeon-plate-outfit", "펠라인 루데온 판금 의상", "Feline Ludeon Plate Outfit", "고양이용 · DLC", "반려동물 장비 상점"], ["feline-scholastone-scholar-outfit", "펠라인 스콜라스톤 명예 학자 의상", "Feline Scholastone Honorary Scholar Outfit", "고양이용 · DLC", "반려동물 장비 상점"], ["feline-workers-cloth-outfit", "펠라인 노동자 천 의상", "Feline Worker's Cloth Outfit", "고양이용 · DLC", "반려동물 장비 상점"]
      ]],
      ["pet-accessory", "인장·길들이기 도구", [
        ["sigil-of-bonding", "유대의 인장", "Sigil of Bonding", "고양이 전용 장착품", "포로린 주변을 순회하는 비밀 상인 레이시"], ["sigil-of-valor", "용맹의 인장", "Sigil of Valor", "전투 보조 인장", "포로린 주변을 순회하는 비밀 상인 레이시"], ["hunters-sigil", "사냥꾼의 인장", "Hunter's Sigil", "새 전용 장착품", "포로린 주변을 순회하는 비밀 상인 레이시"], ["sigil-of-bond-feeder", "유대의 솟대", "Sigil of Bond", "새 길들이기 도구", "포로린 세력 임무 · 승인된 출입"]
      ]]
    ].flatMap(([slot, group, entries]) => entries.map(([slug, name, english, compatibility, location]) => ({
      id: `crimson-pet-gear-${slug}`, gameId: "crimson-desert", categoryId: "crimson-pet-equipment", subcategory: group, name,
      description: `${english} · ${compatibility}. ${slot === "pet-accessory" ? "반려동물의 기능을 바꾸거나 새를 유인하는 장비입니다." : "외형을 꾸미는 반려동물 장비입니다."}`,
      acquisition: {
        location,
        mission: slug === "sigil-of-bond-feeder" ? "세력 임무 · 승인된 출입" : "자유 탐험 · 반려동물 장비 수집",
        guide: slug === "sigil-of-bond-feeder" ? "포로린의 승인된 출입 임무를 완료해 새 유인용 솟대를 얻습니다. 분실했다면 그레이메인 야영지의 보급관에게 회수를 문의하세요."
          : slot === "pet-accessory" ? "레이시의 순회 상점 재고를 확인하세요. 유대의 인장은 고양이, 사냥꾼의 인장은 새에게 장착하며, 용맹의 인장은 사용 가능한 동료의 펫 메뉴에서 장착합니다."
          : "포로린의 밀루 상점과 데메니스 남서부 반려동물 재단사를 방문하세요. 상점 신뢰도를 올리면 재고가 늘어날 수 있습니다. DLC 의상 설계도는 유물 교환 상인도 확인하세요."
      },
      keywords: ["반려동물 장비", group, compatibility, english], rarity: "common", art: "assets/sprites/no-image-256.png"
    }))),
    ...[
      ["chicken", "닭", "Chicken", "그레이메인 야영지의 목장 관리인 벤", "목장을 건설하면 바로 구입 가능. 알과 깃털을 얻고 도축하면 새고기와 작은 뼈를 얻습니다."],
      ["duck", "오리", "Duck", "파이웰의 가축 상인 또는 NPC 농장", "가축 상인에게 구입하거나 농장에서 데려와 목장에 등록하세요. 알과 깃털을 생산하며 도축 시 새고기와 작은 뼈를 얻습니다."],
      ["pig", "돼지", "Pig", "그레이메인 야영지의 목장 관리인 벤", "벤의 신뢰도를 100까지 올리면 새끼 돼지를 구입할 수 있습니다. 사육 후 도축하면 마블링 고기와 얇은 가죽을 얻습니다."],
      ["goat", "염소", "Goat", "하울링 힐 동쪽 들판 또는 카프라 목장", "야생 염소를 포획해 목장에 등록하거나 이바노의 신뢰도를 100까지 올려 벤에게서 구입하세요. 우유를 생산하며 뿔과 고기도 얻을 수 있습니다."],
      ["cow", "소", "Cow", "머크루트 목장·블룸우드 목장·성 할라시우스 치료원 주변", "낙농 암소는 목장에 등록해 우유를 얻을 수 있습니다. 브레머의 신뢰도를 100까지 올리면 벤의 목장 상점에서 송아지를 구입할 수 있습니다."],
      ["sheep", "양", "Sheep", "블룸우드 목장 또는 그레이메인 야영지 목장", "울리 의뢰를 완료하고 윌리안의 신뢰도를 100까지 올리면 벤에게서 새끼 양을 구입할 수 있습니다. 사육하면 양털을 얻습니다."]
    ].map(([slug, name, english, location, guide]) => ({
      id: `crimson-livestock-${slug}`, gameId: "crimson-desert", categoryId: "crimson-livestock", subcategory: "목장 가축", name,
      description: `${english} · 목장에서 번식·사육하고 생산물을 얻을 수 있는 가축입니다.`,
      acquisition: { location, mission: "세력 임무 · 풍요의 들판 / 벤의 부탁", guide },
      keywords: ["목장", "가축", "사육", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["bull", "황소", "Bull (Male)", "소", "데메니스의 라벤슈타인 수도원 서쪽 들판·아이언우드 농장", "성체 암소와 함께 목장에 등록해 번식시키세요. 낙농 표시가 없는 야생 소는 등록할 수 없습니다."],
      ["dairy-cow", "낙농 암소", "Dairy Cow (Female)", "소", "헤르난드 남쪽 머크루트 목장·아이언우드 농장", "성체 황소와 함께 목장에 등록하세요. 목장으로 데려오는 동안 내리지 않도록 주의하세요."],
      ["boar", "수퇘지", "Boar (Male)", "돼지", "헤르난드 남쪽 머크루트 목장", "성체 암퇘지와 함께 등록해 번식시킵니다. 야생 돼지는 범죄 마스크가 필요할 수 있습니다."],
      ["sow", "암퇘지", "Sow (Female)", "돼지", "머크루트 목장 또는 그레이메인 야영지", "새끼 돼지가 성장할 때 암퇘지로 자랄 확률이 있습니다. 수퇘지와 함께 등록해 번식시키세요."],
      ["billy-goat", "숫염소", "Billy Goat (Male)", "염소", "헤르난드 남쪽 머크루트 목장", "암염소와 함께 목장에 등록해 번식시킵니다."],
      ["nanny-goat", "암염소", "Nanny Goat (Female)", "염소", "하울링 힐 야영지 남쪽 들판", "숫염소와 함께 목장에 등록해 번식시킵니다. 야생 개체는 포획해 데려올 수 있습니다."],
      ["ram", "숫양", "Ram (Male)", "양", "헤르난드 남쪽 블룸우드 목장", "암양과 함께 목장에 등록해 번식시킵니다."],
      ["ewe", "암양", "Ewe (Female)", "양", "데메니스 북쪽 코벨 목장", "숫양과 함께 목장에 등록해 번식시킵니다."],
      ["rooster", "수탉", "Rooster (Male)", "닭", "그레이메인 야영지 목장", "벤에게서 구입한 병아리를 키우면 수탉으로 자랄 확률이 있습니다."],
      ["hen", "암탉", "Hen (Female)", "닭", "헤르난드 남쪽 농장 또는 그레이메인 야영지", "성체 암탉을 데려오거나 병아리를 키워 얻을 수 있습니다."],
      ["drake", "수오리", "Drake (Male)", "오리", "포로린 마을·강과 물가 주변", "암오리와 함께 목장에 등록해 번식시킵니다."],
      ["tame-duck", "암오리", "Tame Duck (Female)", "오리", "포로린 마을·파이웰의 가축 상인", "수오리와 함께 목장에 등록해 번식시킵니다. 가축 상인에게 구매할 수도 있습니다."],
      ["piglet", "새끼 돼지", "Baby Pig", "돼지 새끼", "그레이메인 야영지 목장 관리인 벤", "벤의 신뢰도를 100까지 올리면 목장 상점에 새끼 돼지가 추가됩니다. 먹이를 주고 목장에 머물며 성체로 키우세요."],
      ["kid", "새끼 염소", "Baby Goat / Kid", "염소 새끼", "그레이메인 야영지 목장 관리인 벤", "이바노의 신뢰도를 100까지 올리면 구입할 수 있습니다. 먹이를 주고 목장에 머물며 성장시키세요."],
      ["calf", "송아지", "Calf", "소 새끼", "그레이메인 야영지 목장 관리인 벤", "브레머의 신뢰도를 100까지 올리면 구입할 수 있습니다. 먹이를 주고 목장에 머물며 성장시키세요."],
      ["lamb", "새끼 양", "Lamb", "양 새끼", "그레이메인 야영지 목장 관리인 벤", "울리 의뢰를 마치고 윌리안의 신뢰도를 100까지 올리면 구입할 수 있습니다. 먹이를 주고 성장시키세요."],
      ["chick", "병아리", "Chick", "닭 새끼", "그레이메인 야영지 목장 관리인 벤", "목장 상점에서 구입해 먹이를 주면 암탉 또는 수탉으로 자랍니다."]
    ].map(([slug, name, english, group, location, guide]) => ({
      id: `crimson-livestock-detail-${slug}`, gameId: "crimson-desert", categoryId: "crimson-livestock", subcategory: group, name,
      description: `${english} · 목장에 등록해 돌볼 수 있는 가축 개체입니다.`,
      acquisition: { location, mission: "생활 도전 · 목장 관리", guide },
      keywords: ["목장", "가축", group, "번식", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["milk", "우유", "Milk", "소와 염소", "그레이메인 야영지 목장", "소와 염소를 등록하고 돌보면 생산됩니다. 식료품 상점에서도 확인하세요."],
      ["egg", "달걀", "Egg", "닭과 오리", "그레이메인 야영지 목장", "닭과 오리를 목장에 등록해 기르면 알을 얻습니다."],
      ["feather", "깃털", "Feather", "새·닭·오리", "파이웰 전역의 새와 목장", "야생 조류를 사냥하거나 닭·오리를 도축해 얻습니다."],
      ["fleece", "양털", "Fleece", "목장 양·의뢰 보상·상인", "그레이메인 야영지 목장", "양을 기르거나 관련 의뢰와 상점에서 획득하세요. 의류·장비 제작과 강화에 쓰입니다."],
      ["wool", "양모", "Wool", "양·상인·적 전리품", "그레이메인 야영지와 파이웰의 상점", "목장 양을 사육하거나 상인·적 전리품에서 얻습니다."],
      ["small-bone", "작은 뼈", "Small Bone", "염소·돼지·닭·오리와 작은 야생 동물", "사냥감과 그레이메인 야영지 목장", "동물을 도축하거나 사냥한 뒤 시체에서 채집하세요."],
      ["large-bone", "큰 뼈", "Large Bone", "소·멧돼지·곰·큰 야생 동물", "대형 동물 서식지와 그레이메인 야영지", "큰 동물을 사냥해 시체에서 채집하세요. 무기와 방어구 강화에도 사용됩니다."],
      ["thin-hide", "얇은 가죽", "Thin Hide", "토끼·여우·새끼 사슴", "파이웰의 야생 동물 서식지", "해당 동물을 사냥한 뒤 시체를 채집하세요."],
      ["short-hair-hide", "짧은 털 가죽", "Short Hair Hide", "소·사슴·양·여우·무스·염소", "파이웰의 야생 동물 서식지와 목장", "해당 동물을 사냥하거나 목장 가축을 도축해 얻습니다."],
      ["long-hair-hide", "긴 털 가죽", "Long Hair Hide", "늑대·멧돼지", "파이웰의 숲과 야생 동물 서식지", "늑대나 멧돼지를 사냥한 뒤 시체를 채집하세요."],
      ["thick-hide", "두꺼운 가죽", "Thick Hide", "코뿔소·코끼리·엘크·오록스", "대형 야생 동물 서식지", "대형 동물을 사냥한 뒤 시체를 채집하세요. 무거운 방어구 제작에 쓰입니다."]
    ].map(([slug, name, english, source, location, guide]) => ({
      id: `crimson-animal-product-${slug}`, gameId: "crimson-desert", categoryId: "crimson-animal-products", subcategory: "동물성 재료", name,
      description: `${english} · 주요 공급원: ${source}.`,
      acquisition: { location, mission: "생활 도전 · 목장과 사냥", guide },
      keywords: ["동물 생산물", "재료", source, english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["taste-of-the-sea", "바다의 맛", "Taste of the Sea", "일리야섬 중앙부의 주요 도로 옆 돌무지", "바다에서 물고기 30마리 낚기", "종류와 크기는 상관없습니다. 바다에서 낚은 개체 수를 채우세요."],
      ["riding-the-wind", "바람을 타고", "Riding the Wind", "사모라섬 남서쪽 해안", "사모라섬에서 오큘라섬까지 배로 10분 안에 이동", "도전 문구와 달리 보트가 아닌 배를 타도 진행됩니다. 항로를 미리 확인하고 속도를 유지하세요."],
      ["shipless-voyage", "배 없는 항해", "A Shipless Voyage", "일리야섬 북쪽 끝", "배를 타지 않고 일리야섬에서 에스트라섬까지 10분 안에 이동", "비행 탈것을 이용하면 쉽게 이동할 수 있습니다."],
      ["dots-on-the-sea", "바다 위 점들", "Dots on the Sea", "헤르난드 남부 벨루아로 향하는 큰길", "대양의 섬 10곳 발견", "섬에 상륙하거나 가까이 접근해 발견 기록을 채우세요."],
      ["swift-and-decisive", "신속하고 단호하게", "Swift and Decisive", "사티로스섬 남쪽", "해적선 5척을 3분 안에 파괴", "벨루아 항구의 현상 게시판에서 해적선 의뢰를 받고, 함선을 강화해 여러 척을 빠르게 격침하세요."],
      ["strike-prow", "충각 공격", "Strike Prow", "니라칸섬 북서쪽 바위 해안", "1분 안에 적 3명을 감전시키기", "충격 효과가 있는 장비나 함선 무기를 준비해 적을 빠르게 공격하세요."],
      ["business-expansion", "사업 확장", "Business Expansion", "데메니스 항구의 굽은 길 초입 뒤편", "섬의 무역상에게 교역품 판매", "배의 화물칸에 실은 교역품을 섬의 무역상에게 판매하세요."],
      ["ship-collector", "선박 수집가", "Ship Collector", "델레시아 항구로 이어지는 큰길", "서로 다른 배 10척 보유", "선박 관리인에게 구매하거나 파견 임무로 건조한 배도 보유 수에 포함됩니다."]
    ].map(([slug, name, english, location, mission, guide]) => ({
      id: `crimson-voyage-challenge-${slug}`, gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "항해 도전", name: `항해 도전 · ${name}`,
      description: `${english} · Charting the Unknown DLC의 봉인된 어비스 도전입니다.`,
      acquisition: { location, mission, guide },
      keywords: ["Charting the Unknown", "항해", "봉인된 어비스 유물", english, mission], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["depths-visitors", "깊은 바다의 방문자", "The Depth's Visitors", "오로누이섬 북동쪽 물가", "연속으로 5분 이상 잠수", "강화 추진식 호흡 장치나 잠수복을 사용하세요. 장비가 없으면 기포가 올라오는 지점에서 호흡을 보충할 수 있습니다."],
      ["flawless-victory", "완벽한 승리", "Flawless Victory", "스파뇰라섬 서쪽 바위 능선", "메갈로돈에 2분 연속 매달리기", "동부 바다의 대암초, 사모라섬과 오큘라섬 사이에서 메갈로돈을 찾을 수 있습니다. 잠수 장비를 갖추고 몸통 옆에서 매달리세요."],
      ["three-different-takes", "세 가지 다른 포획", "Three Different Takes", "사에노르섬 남동쪽을 향한 해저 동굴", "작살총으로 1분 안에 서로 다른 물고기 3종 포획", "물고기가 많은 얕은 바다에서 다양한 종류를 빠르게 노려보세요."],
      ["feast-of-the-sea", "바다의 만찬", "Feast of the Sea", "자마카섬 동쪽 큰 바위 지대", "해산물 요리 10개 조리", "해산물을 모은 뒤 조리 도구에서 해산물 요리를 10회 완성하세요."],
      ["companion-of-ocean", "바다의 동료", "Companion of the Ocean", "델레시아와 동부 바다 사이 클로븐 후프 섬", "상어나 범고래 길들이기", "탈것 길들이기처럼 접근해 올라타고 버티세요. 스태미나를 넉넉히 준비하세요."],
      ["leisurely-voyage", "느긋한 항해", "A Leisurely Voyage", "델레시아 남동쪽 레드 행스 섬", "2분 안에 거북이를 타고 500m 이동", "얕은 물에서 거북이를 찾아 접근하고, 올라탄 뒤 전력 질주를 유지하세요."],
      ["showdown-in-deep", "심해의 결전", "Showdown in the Deep", "나브라섬 내륙 수역 서쪽, 난파선 옆", "작살만 사용해 상어 처치", "작살총을 강화하면 상어를 더 빠르게 처치할 수 있습니다."],
      ["footprints-water", "물 위의 발자국", "Footprints on the Water", "드랑가르섬 남서쪽 산기슭", "물 위를 1분 연속 질주", "이중 도약 2단계의 물 위 걷기 기술이 필요합니다. 스태미나 음식과 음료를 준비하세요."],
      ["edge-of-depths", "심해의 경계", "Edge of the Depths", "카르카노섬, 암초와 벨크로스 해초숲 사이", "해수면 아래 300m 도달", "남해 중앙 해역처럼 수심이 깊은 곳에서 잠수하세요."],
      ["deep-sea-veins", "심해의 광맥", "Deep-Sea Veins", "에스트라섬 북동쪽 야자수 해안", "20초 안에 수중 광석 3개 채굴", "반짝이는 광석 군락을 찾아 도구를 준비하고 연속으로 채굴하세요."]
    ].map(([slug, name, english, location, mission, guide]) => ({
      id: `crimson-swimming-challenge-${slug}`, gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "수영 도전", name: `수영 도전 · ${name}`,
      description: `${english} · Charting the Unknown DLC의 수중 도전입니다.`,
      acquisition: { location, mission, guide },
      keywords: ["Charting the Unknown", "수영", "잠수", "봉인된 어비스 유물", english, mission], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["samora", "사모라섬 바다 유적", "Ocean Ruins of Samora Island", "사모라섬 북서쪽", "자연의 덫 퍼즐에서 회전 장치 2개로 물을 빼고 가시덩굴을 태워 어비스 화로에 도달하세요."],
      ["iliya-rocky-hill", "일리야섬 바위 언덕 유적", "Rocky Hill Ocean Ruins of Iliya Island", "일리야섬 남쪽", "언덕 위 조작 장치로 회전판을 움직여 퍼즐을 완성하세요."],
      ["razanui", "라자누이섬 인근 바다 유적", "Ocean Ruins by Razanui Island", "라자누이섬 북서쪽 해저 약 340m", "중앙 받침대에서 원형 돌판을 회전시켜 폭풍 속 배 그림을 맞추세요. 잠수 장비가 유용합니다."],
      ["iliya-cliff", "일리야섬 절벽 유적", "Cliff Ocean Ruins of Iliya Island", "일리야섬 북쪽 절벽", "석판을 올바른 순서로 밟아 퍼즐을 해결하세요."],
      ["phragma", "프라그마섬 바다 유적", "Ocean Ruins of Phragma Island", "프라그마섬 서쪽 해저 동굴", "수중 동굴을 통해 유적에 들어가 레비아칸 그림이 되도록 돌 블록을 배치하세요."],
      ["bergel", "베르겔섬 바다 유적", "Ocean Ruins of Bergel Island", "베르겔섬 중앙", "기둥 높이를 조절해 레비아칸 형상을 완성하세요."],
      ["carcano", "카르카노섬 인근 바다 유적", "Ocean Ruins by Carcano Island", "카르카노섬 남쪽 해저", "석상에게 발각되지 않도록 벽 뒤에 숨으며 끝까지 이동하세요."],
      ["satyros", "사티로스섬 바다 유적", "Ocean Ruins of Satyros Island", "사티로스섬 남서쪽, 폭포 마을 서쪽", "바닥 타일 퍼즐의 규칙에 맞춰 판을 이동시키세요."],
      ["nirakan", "니라칸섬 바다 유적", "Ocean Ruins of Nirakan Island", "니라칸섬 남동쪽 해저", "빛의 경로를 연결해 왼쪽 아래 시작점에서 오른쪽 위와 오른쪽 아래 노드까지 빛을 보내세요."]
    ].map(([slug, name, english, location, guide]) => ({
      id: `crimson-ocean-ruin-${slug}`, gameId: "crimson-desert", categoryId: "crimson-abyss", subcategory: "바다 유적", name,
      description: `${english} · 바다 유적의 퍼즐 도전입니다. 완료하면 어비스 아티팩트를 획득하고 어비스 화로를 빠른 이동 지점으로 이용할 수 있습니다.`,
      acquisition: { location, mission: "Charting the Unknown · 파도의 인연 · 바다 유적", guide },
      keywords: ["Charting the Unknown", "바다 유적", "퍼즐", "어비스 화로", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["anomalous-beings", "이형의 존재들", "Anomalous Beings", "카일록 뿔분쇄자 · 시즐렉 탐욕자 · 두 사부", "회피 구르기의 영혼 소모를 줄이는 승천 회피 구르기"],
      ["battlefield-piercers", "전장을 꿰뚫는 자들", "Battlefield Piercers", "그웬 크레이버 · 하프문 리퍼 · 안툼브라의 창", "베기 준비 시간을 줄이는 승천 찌르기"],
      ["earth-shattering-beasts", "대지를 뒤흔드는 야수들", "Earth-Shattering Beasts", "케아루시 처형자 · 영혼의 백각 목자 · 오우거", "맨손 공격 적중 시 체력과 정신력을 회복하는 재생 효과"],
      ["earth-trampling-giants", "대지를 짓밟는 거인들", "Earth-Trampling Giants", "격노의 폭풍 · 브래디 구 · 어둠의 심판자 마줄", "라리아트의 정신력 소모를 줄이는 승천 라리아트"],
      ["harbingers-of-death", "죽음의 전조들", "Harbingers of Death", "리드 데빌 · 까마귀 부르는 자 · 헥세 마리", "비행 중 스태미나 소모를 줄이는 승천 비행"],
      ["marnis-relics", "마르니의 유물들", "Marni's Relics", "마르니의 태엽 사마귀 · 메카니쿠스 · 드레드노트", "원소 능력의 정신력 소모를 줄이는 승천 원소"],
      ["apparition-bearers", "환영을 짊어진 자들", "The Apparition Bearers", "기아스 · 저주받은 기사 포테인 · 안툼브라의 검", "전진 베기의 스태미나 소모를 줄이는 승천 전진 베기"],
      ["deathbringers", "죽음을 가져오는 자들", "The Deathbringers", "월터 랭포드 · 진홍의 감시자 · 모래시계의 사마라", "회피 베기를 다른 기술과 더 빠르게 연계하는 승천 회피 베기"],
      ["ironbound-warriors", "철갑 전사들", "The Ironbound Warriors", "사이곰드 수사슴 군주 · 흰발톱곰 · 카시우스 모튼", "턴닝 베기의 정신력 소모를 줄이는 승천 턴닝 베기"],
      ["soul-consumed", "영혼에 잠식된 자들", "The Soul-Consumed", "각성한 루트비히 · 각성한 루시안 바스티에 · 용암의 뮈르딘", "섬광 마무리 기술에 특정 어비스 기어 효과를 발동시키는 승천 섬광 마무리"]
    ].map(([slug, name, english, bosses, reward]) => ({
      id: `crimson-garden-trial-${slug}`, gameId: "crimson-desert", categoryId: "crimson-trials", subcategory: "보스 조별 도전", name,
      description: `${english} · 보스 3명을 연속으로 상대하는 시련의 정원 도전입니다. 보상: ${reward}.`,
      acquisition: { location: "어비스 · 섭리의 길 · 공리의 기록고 오른쪽 별관", mission: "Charting the Unknown · 시련의 정원: 새로운 시련의 문턱에서", guide: `시련의 정원 입구의 큐브에서 조를 선택하세요. 대상: ${bosses}. 음식으로 체력을 회복할 수 없으므로 세 캐릭터의 장비를 미리 준비하세요.` },
      keywords: ["Charting the Unknown", "시련의 정원", english, bosses, reward], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["golden-shark", "황금 상어", "Golden Shark", "델레시아 남쪽 바다", "전설 상어를 찾아 포스 펀치로 기절시킨 뒤 올라타 길들이세요."],
      ["pink-manta-ray", "분홍 쥐가오리", "Pink Manta Ray", "델레시아 동쪽, 수심 약 120~160m", "물고기 살점을 먹여 길들이세요. 근처 적에게 충격파를 내보냅니다."],
      ["golden-striped-marlin", "황금 줄무늬 청새치", "Golden Striped Marlin", "대해의 낚시터", "전설 청새치를 낚아 그레이메인 야영지 연못에 넣으면 도전이 완료됩니다."],
      ["pink-dolphin", "분홍 돌고래", "Pink Dolphin", "대산호초 주변, 로사누이섬 동쪽", "물고기 살점을 먹여 길들이세요. 밤에 망치상어가 지키는 지역을 살펴보세요."]
    ].map(([slug, name, english, location, guide]) => ({
      id: `crimson-sea-legend-challenge-${slug}`, gameId: "crimson-desert", categoryId: "crimson-sea-legends", subcategory: "전설 해양 생물 도전", name,
      description: `${english} · Charting the Unknown의 바다의 전설 도전 대상입니다.`,
      acquisition: { location, mission: "Charting the Unknown · 바다의 전설", guide },
      keywords: ["Charting the Unknown", "바다의 전설", "전설 해양 생물", english], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["sawmill", "제재소", "Sawmill", "목재 생산과 가구 판매", "목재 가공 설비를 설치하고 목수·제재공 직무를 각각 배치하세요. 시설별 티어 및 인기 조건을 달성해 보상을 받습니다."],
      ["tailor-shop", "재봉점", "Tailor's Shop", "의류 제작과 판매", "재봉 설비를 설치하고 시설 인터페이스에 표시되는 제작·판매 직무를 채우세요. 해당 지점의 단계별 요구와 보상을 확인하세요."],
      ["restaurant", "식당", "Restaurant", "요리 제공과 고객 응대", "조리·서비스 설비를 설치하고 요리사와 종업원을 배치한 뒤 메뉴를 준비해 영업을 시작하세요."],
      ["smithy", "대장간", "Smithy", "대장·제련 사업", "대장간과 제련 설비를 설치하고 대장장이·제련공 직무를 각각 배치하세요. 판매·고객 목표와 시설 티어 조건은 지점별로 확인하세요."]
    ].map(([slug, name, english, focus, guide]) => ({
      id: `crimson-managed-facility-${slug}`, gameId: "crimson-desert", categoryId: "crimson-management", subcategory: "사업 시설", name,
      description: `${english} · ${focus}. 해방 거점의 시설을 임대해 운영하고 단계별 경영 도전을 완료하세요.`,
      acquisition: { location: "지도 · 시설 탭에서 임대 가능한 해방 거점", mission: "Charting the Unknown · 시설 경영", guide },
      keywords: ["Charting the Unknown", "시설 경영", "Management Tycoon", english, focus], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["thriving-business", "번창하는 사업", "A Thriving Business", "시설 인기도 레벨 5 달성", "영업 중인 사업 시설의 설비와 인력을 갖추고 인기도를 5레벨까지 올리세요."],
      ["honored-guests", "귀빈 고객", "Honored Guests", "특별 고객 3명 만족시키기", "시설을 운영하며 방문하는 특별 고객의 요구를 만족시키세요. 고객 목록은 경영 도전 기록에서 확인할 수 있습니다."],
      ["many-hands-at-work", "함께 일하는 손길", "Many Hands at Work", "시설 경영 도전", "사업 시설을 운영하고 일손을 배치해 경영 기록의 목표를 완료하세요."],
      ["no-seat-left-empty", "빈자리 없이", "No Seat Left Empty", "시설 경영 도전", "사업 시설을 운영하며 경영 기록의 고객·영업 목표를 완료하세요."],
      ["place-of-laughter", "웃음이 있는 곳", "Place of Laughter", "시설 경영 도전", "사업 시설의 운영과 방문객 관련 목표를 달성하세요."],
      ["value-of-harmony", "조화의 가치", "The Value of Harmony", "시설 경영 도전", "사업 시설을 운영해 관련 경영 목표를 완료하고 보상을 받으세요."]
    ].map(([slug, name, english, objective, guide]) => ({
      id: `crimson-management-challenge-${slug}`, gameId: "crimson-desert", categoryId: "crimson-management", subcategory: "경영 도전", name,
      description: `${english} · ${objective}.`,
      acquisition: { location: "지도 · 시설 탭의 임대 사업장", mission: "Charting the Unknown · 시설 경영", guide },
      keywords: ["Charting the Unknown", "시설 경영", "관리 도전", "Management Tycoon", english, objective], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["tanners-old-house", "무두장이의 옛집", "Abandoned Tanner's Old House", "헤르난드 · 칼파데 성의 화톳불과 딥포그 분지 사이"],
      ["mushroom-house", "오래된 버섯집", "Old Mushroom House", "헤르난드 · 딥포그 분지 사당 북서쪽 길가"],
      ["travelers-old-house", "여행자의 옛집", "Abandoned Traveler's Old House", "헤르난드 · 하울링 언덕에서 강을 따라 서쪽"],
      ["cobweb-house", "오래된 거미줄집", "Old Cobweb House", "헤르난드 북문 왼쪽 길, 새들윈드 목장 너머"],
      ["guards-old-house", "경비병의 옛집", "Abandoned Guard's Old House", "헤르난드 동문 남서쪽 길"],
      ["sunstride-house", "오래된 햇살걸음 집", "Old Sunstride House", "파이룬 캠프 북쪽, 반슈타인 호수와 토템펠트 사이"],
      ["maple-house", "오래된 단풍집", "Old Maple House", "파이룬 · 베이겐 정착지 북쪽 다리 너머"],
      ["grapescent-house", "오래된 포도향 집", "Old Grapescent House", "데메니스 · 펄링턴 농장 서쪽 가장자리"],
      ["frogchant-house", "오래된 개구리노래 집", "Old Frogchant House", "데메니스 남부 궁정 남서쪽 초원길"],
      ["forest-house", "오래된 숲집", "Old Forest House", "데메니스 · 브룩필드 시장과 동부 데메니스 교회 인근 삼거리"],
      ["pink-grassweave-house", "오래된 분홍풀집", "Old Pink Grassweave House", "델레시아 · 풀하비스트 농장과 팅커턴 연구소 서쪽"],
      ["bloomscent-house", "오래된 꽃향 집", "Old Bloomscent House", "델레시아 염색공방 북동쪽 또는 델레시아 연구소 서쪽"],
      ["railsound-house", "오래된 철길소리 집", "Old Railsound House", "델레시아 · 콘필드 농가 북서쪽"],
      ["barren-land-house", "오래된 불모지 집", "Old Barren Land House", "붉은사막 지역 · 토마소 남서쪽, 레드샌드 농장 너머"],
      ["sandswept-house", "오래된 모래바람 집", "Old Sandswept House", "붉은사막 지역 · 토마소 동쪽"]
    ].map(([slug, name, english, location]) => ({
      id: `crimson-residence-${slug}`, gameId: "crimson-desert", categoryId: "crimson-residences", subcategory: "새 집터", name,
      description: `${english} · 새로 발견해 건설할 수 있는 거주지입니다.`,
      acquisition: { location, mission: "Charting the Unknown · 주거지 확장", guide: "집터를 처음 발견해 지식에 등록한 뒤, 적이 점거한 곳이라면 먼저 정리하세요. 그레이메인 캠프의 파견 담당자 로스에게 건설 파견을 보내면 집을 지을 수 있습니다." },
      keywords: ["Charting the Unknown", "주거지", "집터", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["drakesfall", "드레이크스폴 성", "Drakesfall Castle", "Journey's End 완료 후 드레이크스폴 요새 해방", "그레이메인 후일담 임무 ‘평화의 수호자’를 따라 성을 확보하고 주거지로 꾸미세요."],
      ["flame-knights", "화염기사 성", "Flame Knight's Castle", "데미안의 ‘정치가’ 완료 후 해당 요새 해방", "성채를 해방하고 관련 후속 임무를 진행하면 집 꾸미기 목록에 추가됩니다."]
    ].map(([slug, name, english, location, guide]) => ({
      id: `crimson-dlc-castle-${slug}`, gameId: "crimson-desert", categoryId: "crimson-residences", subcategory: "그레이메인 성", name,
      description: `${english} · DLC에서 해방해 꾸밀 수 있는 성입니다.`,
      acquisition: { location, mission: "Charting the Unknown · 성채 해방과 주거지 꾸미기", guide },
      keywords: ["Charting the Unknown", "성채", "주거지", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["beyond-margins", "경계 너머", "Beyond the Margins", "클리프", "메인 스토리 ‘Journey's End’를 완료한 뒤 일지에서 후일담을 시작하세요. ‘익숙한 얼굴들’에서 마티아스와 결투하면 그레이메인 견습 전투 갑옷을 얻고, 트루칸 격파·왜곡된 빛 정화·안툼브라 추적 등이 이어집니다."],
      ["from-ashes", "잿더미에서", "From the Ashes", "다미안", "메인 스토리 완료 후 데메니스에서 시작하는 후일담입니다. 데메니스의 사건을 조사하고 아제리안 백작부인의 행방을 추적해 정치적 음모를 해결하세요."],
      ["forged-resolve", "단련된 결의", "Forged Resolve", "웅카", "메인 스토리 완료 후 파이룬에서 시작하는 후일담입니다. 쇼라스톤 연구소의 장치와 마르니의 실험실을 조사하고, 마지막에 사막 기계를 추적하세요. ‘흩어진 부품’ 보상은 강화 파툼 블래스터입니다."]
    ].map(([slug, name, english, hero, guide]) => ({
      id: `crimson-dlc-story-${slug}`, gameId: "crimson-desert", categoryId: "crimson-dlc-stories", subcategory: "주인공 후일담", name,
      description: `${english} · ${hero}의 DLC 후일담 이야기입니다.`,
      acquisition: { location: "일지 · 메인 퀘스트", mission: "Charting the Unknown · 메인 스토리 완료 후", guide },
      keywords: ["Charting the Unknown", "후일담", hero, english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["elowen", "엘로웬", "Elowen", "지혜의 마녀", "헤르난드 남쪽 마녀숲", "지혜의 마녀 성소 퀘스트를 완료한 뒤 신뢰도를 올리고 관계 퀘스트를 진행하세요."],
      ["bari", "바리", "Bari", "자애의 마녀", "파이룬 크림슨 호수", "자애의 마녀 성소 퀘스트를 완료한 뒤 신뢰도를 올리고 관계 퀘스트를 진행하세요."],
      ["lyselia", "리셀리아", "Lyselia", "겸손의 마녀", "데메니스와 델레시아 사이 뱀의 늪", "겸손의 마녀 성소 퀘스트를 완료한 뒤 신뢰도를 올리고 관계 퀘스트를 진행하세요."],
      ["areciel", "아레시엘", "Areciel", "힘의 마녀", "세계의 배꼽 서쪽", "힘의 마녀 성소 퀘스트를 완료한 뒤 신뢰도를 올리고 관계 퀘스트를 진행하세요."]
    ].map(([slug, name, english, title, location, guide]) => ({
      id: `crimson-romance-${slug}`, gameId: "crimson-desert", categoryId: "crimson-romance", subcategory: "마녀 인연", name,
      description: `${title} · DLC에서 주요 관계 퀘스트와 혼인 경로가 있는 인물입니다.`,
      acquisition: { location, mission: "Charting the Unknown · 인연과 관계 퀘스트", guide },
      keywords: ["Charting the Unknown", "인연", "마녀", title, english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["humble-rowboat", "소박한 노 젓는 배", "Humble Rowboat", "그레이메인 캠프 선박 관리인", "캠프 자금 2,000으로 구매할 수 있는 기본 노 젓는 배입니다."],
      ["colored-rowboats", "모래빛·진갈색 노 젓는 배", "Sand-Colored / Dark Brown Rowboat", "실버문 무역회", "캠프 자금 10,000으로 구매할 수 있습니다."],
      ["small-greymane", "소형 그레이메인 선박", "Small Greymane Ship", "A Wider World · A Call from Beyond the Horizon", "공학 능력 동료 5명을 선박 건조 파견에 보내면 건조됩니다."],
      ["small-regional", "소형 헤르난드·데메니스·델레시아 선박", "Small Regional Ships", "벨루아·실버문 무역회·스톤워드 항구", "각 항구의 선박 관리인에게 캠프 자금 40,000으로 구매할 수 있습니다."],
      ["medium-regional", "중형 헤르난드·데메니스·델레시아 선박", "Medium Regional Ships", "주요 항구의 선박 관리인", "각 지역 선박 관리인에게 캠프 자금 1,200,000으로 구매할 수 있습니다."],
      ["medium-greymane", "중형 그레이메인 선박", "Medium Greymane Ship", "그레이메인 캠프 파견 관리", "선박 건조 파견 임무로 건조할 수 있습니다."],
      ["large-hernand", "대형 헤르난드 선박", "Large Hernand Ship", "벨루아 항구", "벨루아 선박 관리인에게 캠프 자금 6,000,000으로 구매할 수 있습니다."],
      ["large-greymane", "대형 그레이메인 선박", "Large Greymane Ship", "그레이메인 캠프 파견 관리", "대형 선박 건조 파견 임무로 건조할 수 있습니다."]
    ].map(([slug, name, english, location, guide]) => ({
      id: `crimson-ship-${slug}`, gameId: "crimson-desert", categoryId: "crimson-ships", subcategory: "일반 선박", name,
      description: `${english} · 항해와 대해 탐험에 사용하는 선박입니다.`,
      acquisition: { location, mission: "Charting the Unknown · 선박 건조와 항해", guide },
      keywords: ["Charting the Unknown", "선박", "해양 탈것", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["black-pirates-medium-sail", "Black Pirates' Medium Sail", "중형 돛", "검은 해적단 문양의 중형 돛"],
      ["black-pirates-small-sail", "Black Pirates' Small Sail", "소형 돛", "검은 해적단 문양의 소형 돛"],
      ["black-stripe-pirates-small-sail", "Black Stripe Pirates' Small Sail", "소형 돛", "검은 줄무늬 해적단 문양의 소형 돛"],
      ["cotton-sail", "Cotton Sail", "돛", "면직물로 만든 돛"],
      ["crimson-pirates-small-sail", "Crimson Pirates' Small Sail", "소형 돛", "진홍 해적단 문양의 소형 돛"],
      ["dark-crimson-pirates-medium-sail", "Dark Crimson Pirates' Medium Sail", "중형 돛", "짙은 진홍 해적단 문양의 중형 돛"],
      ["faunus-pirates-large-sail", "Faunus Pirates' Large Sail", "대형 돛", "파우누스 해적단 문양의 대형 돛"],
      ["giant-pearlescent-voyage-sail", "Giant Pearlescent Voyage Sail", "거대 돛", "진주빛 항해 문양의 거대 돛"],
      ["large-deathbound-sail", "Large Deathbound Sail", "대형 돛", "죽음의 맹세 문양의 대형 돛"],
      ["large-delesyian-naval-sail", "Large Delesyian Naval Sail", "대형 돛", "델레시아 해군식 대형 돛"],
      ["large-demenissian-sail", "Large Demenissian Sail", "대형 돛", "데메니스식 대형 돛"],
      ["large-gently-curved-sail", "Large Gently Curved Sail", "대형 돛", "완만한 곡선형 대형 돛"],
      ["large-greymane-sail", "Large Greymane Sail", "대형 돛", "그레이메인 대형 돛"],
      ["large-hernandian-sail", "Large Hernandian Sail", "대형 돛", "헤르난드식 대형 돛"],
      ["large-pearlescent-voyage-sail", "Large Pearlescent Voyage Sail", "대형 돛", "진주빛 항해 문양의 대형 돛"],
      ["large-silver-crescent-sail", "Large Silver Crescent Sail", "대형 돛", "은빛 초승달 문양의 대형 돛"],
      ["large-tideblessed-sail", "Large Tideblessed Sail", "대형 돛", "파도의 축복을 받은 대형 돛"],
      ["large-tidesworn-sail", "Large Tidesworn Sail", "대형 돛", "파도에 맹세한 대형 돛"],
      ["large-tidewish-sail", "Large Tidewish Sail", "대형 돛", "파도의 소원을 담은 대형 돛"],
      ["large-windborne-sail", "Large Windborne Sail", "대형 돛", "바람을 타는 대형 돛"],
      ["large-wraithdrift-sail", "Large Wraithdrift Sail", "대형 돛", "망령의 물결 문양 대형 돛"],
      ["medium-delesyian-sail", "Medium Delesyian Sail", "중형 돛", "델레시아식 중형 돛"],
      ["medium-demenissian-sail", "Medium Demenissian Sail", "중형 돛", "데메니스식 중형 돛"],
      ["medium-fair-wind-sail", "Medium Fair Wind Sail", "중형 돛", "순풍 문양의 중형 돛"],
      ["medium-gently-curved-sail", "Medium Gently Curved Sail", "중형 돛", "완만한 곡선형 중형 돛"],
      ["medium-greymane-sail", "Medium Greymane Sail", "중형 돛", "그레이메인 중형 돛"],
      ["medium-hernandian-sail", "Medium Hernandian Sail", "중형 돛", "헤르난드식 중형 돛"],
      ["medium-pearlescent-voyage-sail", "Medium Pearlescent Voyage Sail", "중형 돛", "진주빛 항해 문양의 중형 돛"],
      ["medium-red-checkered-sail", "Medium Red Checkered Sail", "중형 돛", "붉은 체크무늬 중형 돛"],
      ["medium-silver-crescent-sail", "Medium Silver Crescent Sail", "중형 돛", "은빛 초승달 문양의 중형 돛"],
      ["medium-tideblessed-sail", "Medium Tideblessed Sail", "중형 돛", "파도의 축복을 받은 중형 돛"],
      ["medium-tidesworn-sail", "Medium Tidesworn Sail", "중형 돛", "파도에 맹세한 중형 돛"],
      ["medium-windborne-sail", "Medium Windborne Sail", "중형 돛", "바람을 타는 중형 돛"],
      ["scorched-pirates-small-sail", "Scorched Pirates' Small Sail", "소형 돛", "그을린 해적단 문양의 소형 돛"],
      ["sir-catfish-giant-sail", "Sir Catfish Giant Sail", "거대 돛", "사이 캣피시 문양의 거대 돛"],
      ["small-delesyian-sail", "Small Delesyian Sail", "소형 돛", "델레시아식 소형 돛"],
      ["small-demenissian-sail", "Small Demenissian Sail", "소형 돛", "데메니스식 소형 돛"],
      ["small-gently-curved-sail", "Small Gently Curved Sail", "소형 돛", "완만한 곡선형 소형 돛"],
      ["small-greymane-sail", "Small Greymane Sail", "소형 돛", "그레이메인 소형 돛"],
      ["small-hernandian-sail", "Small Hernandian Sail", "소형 돛", "헤르난드식 소형 돛"],
      ["small-pearlescent-voyage-sail", "Small Pearlescent Voyage Sail", "소형 돛", "진주빛 항해 문양의 소형 돛"],
      ["small-red-checkered-sail", "Small Red Checkered Sail", "소형 돛", "붉은 체크무늬 소형 돛"],
      ["small-silver-crescent-sail", "Small Silver Crescent Sail", "소형 돛", "은빛 초승달 문양의 소형 돛"],
      ["small-tideblessed-sail", "Small Tideblessed Sail", "소형 돛", "파도의 축복을 받은 소형 돛"],
      ["small-tidesworn-sail", "Small Tidesworn Sail", "소형 돛", "파도에 맹세한 소형 돛"],
      ["small-windborne-sail", "Small Windborne Sail", "소형 돛", "바람을 타는 소형 돛"],
      ["black-bloom-pirates-large-sail", "The Black Bloom Pirates' Large Sail", "대형 돛", "검은 꽃 해적단 문양의 대형 돛"],
      ["black-curved-blade-pirates-large-sail", "The Black Curved Blade Pirates' Large Sail", "대형 돛", "검은 곡검 해적단 문양의 대형 돛"],
      ["bloodied-stake-pirates-large-sail", "The Bloodied Stake Pirates' Large Sail", "대형 돛", "핏빛 말뚝 해적단 문양의 대형 돛"],
      ["crimson-shield-pirates-large-sail", "The Crimson Shield Pirates' Large Sail", "대형 돛", "진홍 방패 해적단 문양의 대형 돛"],
      ["death-blossom-pirates-medium-sail", "The Death Blossom Pirates' Medium Sail", "중형 돛", "죽음의 꽃 해적단 문양의 중형 돛"],
      ["devils-plunder-pirates-large-sail", "The Devils' Plunder Pirates' Large Sail", "대형 돛", "악마의 약탈 해적단 문양의 대형 돛"],
      ["grim-wind-pirates-large-sail", "The Grim Wind Pirates' Large Sail", "대형 돛", "음산한 바람 해적단 문양의 대형 돛"],
      ["scarlet-widow-pirates-large-sail", "The Scarlet Widow Pirates' Large Sail", "대형 돛", "진홍 과부 해적단 문양의 대형 돛"],
      ["sea-claw-pirates-small-sail", "The Sea Claw Pirates' Small Sail", "소형 돛", "바다 발톱 해적단 문양의 소형 돛"],
      ["seas-vengeance-pirates-medium-sail", "The Sea's Vengeance Pirates' Medium Sail", "중형 돛", "바다의 복수 해적단 문양의 중형 돛"],
      ["sirens-cry-pirates-small-sail", "The Siren's Cry Pirates' Small Sail", "소형 돛", "세이렌의 울음 해적단 문양의 소형 돛"],
      ["vengeance-pirates-large-sail", "The Vengeance Pirates' Large Sail", "대형 돛", "복수 해적단 문양의 대형 돛"],
      ["gilded-naval-cannon", "Gilded Naval Cannon", "측면포", "금장 장식의 함포"],
      ["gloom-dead-naval-cannon", "Gloom Dead Naval Cannon", "측면포", "글룸 데드 해적단 함포"],
      ["iron-naval-cannon", "Iron Naval Cannon", "측면포", "철제 함포"],
      ["reinforced-steel-naval-cannon", "Reinforced Steel Naval Cannon", "측면포", "강화 강철 함포"],
      ["steel-naval-cannon", "Steel Naval Cannon", "측면포", "강철 함포"],
      ["bright-iron-prow-cannon", "Bright Iron Prow Cannon", "선수포", "빛나는 철제 선수포"],
      ["captains-bow-cannon", "Captain's Bow Cannon", "선수포", "선장의 선수포"],
      ["dark-iron-prow-cannon", "Dark Iron Prow Cannon", "선수포", "검은 철제 선수포"],
      ["gloom-dead-prow-cannon", "Gloom Dead Prow Cannon", "선수포", "글룸 데드 선수포"],
      ["large-fair-wind-figurehead", "Large Fair Wind Figurehead", "선수상", "순풍 문양의 대형 선수상"],
      ["large-gentle-wave-figurehead", "Large Gentle Wave Figurehead", "선수상", "잔잔한 파도 문양의 대형 선수상"],
      ["large-long-horned-fish-figurehead", "Large Long-Horned Fish Figurehead", "선수상", "긴뿔물고기 대형 선수상"],
      ["large-phantom-figurehead", "Large Phantom Figurehead", "선수상", "환영 문양의 대형 선수상"],
      ["large-skyborne-beast-figurehead", "Large Skyborne Beast Figurehead", "선수상", "하늘을 나는 야수 대형 선수상"],
      ["large-steam-clockwork-figurehead", "Large Steam and Clockwork Figurehead", "선수상", "증기·시계태엽 대형 선수상"],
      ["medium-fair-wind-figurehead", "Medium Fair Wind Figurehead", "선수상", "순풍 문양의 중형 선수상"],
      ["medium-gentle-wave-figurehead", "Medium Gentle Wave Figurehead", "선수상", "잔잔한 파도 문양의 중형 선수상"],
      ["medium-skyborne-beast-figurehead", "Medium Skyborne Beast Figurehead", "선수상", "하늘을 나는 야수 중형 선수상"],
      ["large-fair-wind-stern", "Large Fair Wind Stern", "선미 장치", "순풍 문양의 대형 선미 장치"],
      ["large-gentle-wave-stern", "Large Gentle Wave Stern", "선미 장치", "잔잔한 파도 문양의 대형 선미 장치"],
      ["large-phantom-stern", "Large Phantom Stern", "선미 장치", "환영 문양의 대형 선미 장치"],
      ["medium-fair-wind-stern", "Medium Fair Wind Stern", "선미 장치", "순풍 문양의 중형 선미 장치"],
      ["medium-gentle-wave-stern", "Medium Gentle Wave Stern", "선미 장치", "잔잔한 파도 문양의 중형 선미 장치"],
      ["medium-skyborne-beast-stern", "Medium Skyborne Beast Stern", "선미 장치", "하늘을 나는 야수 중형 선미 장치"],
      ["medium-steam-clockwork-stern", "Medium Steam and Clockwork Stern", "선미 장치", "증기·시계태엽 중형 선미 장치"]
    ].map(([slug, english, subcategory, description]) => ({
      id: `crimson-ship-upgrade-${slug}`, gameId: "crimson-desert", categoryId: "crimson-ship-equipment", subcategory,
      name: description,
      description: `${english} · ${description}.`,
      acquisition: { location: "벨루아·데메니스·델레시아 항구의 선박 장비 상인", mission: "Charting the Unknown · 선박 장비 수집", guide: "항구 장비 상인의 판매 목록을 확인하세요. 일부 장비는 대해 탐험, 보물 상자, 도면 발견 또는 제작으로 얻습니다. 선박 크기에 맞는 장비인지 확인한 뒤 장착하세요." },
      keywords: ["Charting the Unknown", "선박 장비", subcategory, english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["kliff-respite", "잠깐의 휴식", "A Moment's Respite", "변방 너머 · 클리프", "파이룬 주점", "파이룬의 주점으로 가서 후일담을 시작하세요."],
      ["kliff-familiar-faces", "낯익은 얼굴들", "Familiar Faces", "변방 너머 · 클리프", "파이룬", "마티아스와 결투한 뒤 앤드루에게 돌아가세요. 보상: 그레이메인 견습 전투 갑옷, 파견 동료 마티아스."],
      ["kliff-teachings-light", "길을 밝히는 가르침", "Teachings to Light the Way", "변방 너머 · 클리프", "지정 사원", "지정 사원에서 트루칸을 쓰러뜨리세요. 보상: 어비스 기어 승천한 화신."],
      ["kliff-rumors-gather", "소문이 모이는 곳", "Where Rumors Gather", "변방 너머 · 클리프", "바르니아", "바르니아에서 지도 제작자 세바스찬을 찾으세요."],
      ["kliff-witches-east", "동쪽의 마녀들", "Witches of the East", "변방 너머 · 클리프", "동쪽의 마녀들 거점", "동쪽의 마녀들을 만나고 모래폭풍 장벽을 통과하세요. 보상: 빛나는 씨앗 100개."],
      ["kliff-beyond-sandstorm", "모래폭풍 너머", "Beyond the Sandstorm", "변방 너머 · 클리프", "모래폭풍 장벽 너머", "세바스찬과 함께 장벽 너머 땅을 조사하고 지도를 기록하세요."],
      ["kliff-buried-neighbors", "묻힌 이웃들", "The Buried Neighbors", "변방 너머 · 클리프", "마딘·루쿠미야", "마딘과 루쿠미야의 주민들을 찾아 상황을 확인하세요."],
      ["kliff-lost-child", "실종된 아이", "The Lost Child", "변방 너머 · 클리프", "루쿠미야 일대", "길을 잃은 아이를 찾아 집으로 데려다주세요."],
      ["kliff-missing-calf", "사라진 송아지", "The Missing Calf", "변방 너머 · 클리프", "마딘 일대", "들소 송아지를 찾아 마을로 데려오세요."],
      ["kliff-village-darkness", "어둠에 잠긴 마을", "Village in Darkness", "변방 너머 · 클리프", "야스민 주변", "야스민 근처 마을을 위협하는 적들을 물리치세요."],
      ["kliff-distorted-light", "뒤틀린 빛", "Distorted Light", "변방 너머 · 클리프", "모래폭풍 너머", "표식석 5개를 정화하세요."],
      ["kliff-veil-darkness", "어둠의 장막", "Veil of Darkness", "변방 너머 · 클리프", "안툼브라 흔적", "안툼브라의 흔적을 따라가 카르젝을 쓰러뜨리세요. 보상: 어비스 유물 1개, 어비스 기어 계시의 종말."],
      ["kliff-mapmaker-path", "지도 제작자의 길", "Path of the Mapmaker", "변방 너머 · 클리프", "모래폭풍 너머", "세바스찬의 지도를 완성하세요."],
      ["damiane-reclaimed-remaining", "되찾은 것과 남은 것", "Reclaimed and Remaining", "잿더미에서 · 다미아네", "데메니스", "데메니스에서 발생한 세 사건을 해결하세요."],
      ["damiane-demeniss-upheaval", "혼란에 빠진 데메니스", "Demeniss in Upheaval", "잿더미에서 · 다미아네", "아제리안 저택", "아제리안 저택으로 돌아가 하인과 대화하세요."],
      ["damiane-countess", "아제리안 백작부인의 행방", "Countess Azerian's Whereabouts", "잿더미에서 · 다미아네", "데메니스", "목격자 세 명을 심문하고 기억의 흔적을 읽으세요."],
      ["damiane-judgment-fire", "불의 심판", "Judgment of Fire", "잿더미에서 · 다미아네", "중앙 보급창고", "화재가 난 중앙 보급창고에서 단서 두 개를 찾으세요."],
      ["damiane-schemes", "계략", "Schemes", "잿더미에서 · 다미아네", "마셜 저택 인근 은신처", "수상한 인물을 추적해 마셜 저택 근처 은신처를 찾으세요."],
      ["damiane-wavering-sentiment", "흔들리는 민심", "Wavering Sentiment", "잿더미에서 · 다미아네", "데메니스", "시민들의 동향을 살피고 선동자를 심문하세요."],
      ["damiane-chasing-shadow", "그림자를 쫓아서", "Chasing a Shadow", "잿더미에서 · 다미아네", "스코치록 성", "스코치록 성에서 불꽃에 미친 게아고를 쓰러뜨리고 포로들을 구출하세요."],
      ["damiane-secret-summons", "비밀스러운 부름", "Secret Summons", "잿더미에서 · 다미아네", "아제리안 저택", "아제리안 백작부인을 만나세요."],
      ["damiane-politician-path", "정치가의 길", "Path of the Politician", "잿더미에서 · 다미아네", "데메니스", "토렐 왕의 칙령을 공표하세요."],
      ["oongka-new-path", "새로운 길", "A New Path", "벼려낸 결의 · 웅카", "파이룬 작업장", "파이룬 작업장에서 장비를 조사하고 윈스턴과 대화하세요."],
      ["oongka-scholastone", "스콜라스톤으로", "To Scholastone", "벼려낸 결의 · 웅카", "스콜라스톤 연구소", "스콜라스톤 연구소로 이동하세요."],
      ["oongka-unfamiliar-workshop", "낯선 작업장", "Unfamiliar Workshop", "벼려낸 결의 · 웅카", "스콜라스톤 연구소", "학장과 바르구스를 만난 뒤 전력 조절기를 수리하세요."],
      ["oongka-faltering-hands", "떨리는 손, 굳센 의지", "Faltering Hands, Iron Will", "벼려낸 결의 · 웅카", "스콜라스톤 연구소", "공학 훈련을 계속 진행하세요."],
      ["oongka-fractured-door", "부서진 문", "Fractured Door", "벼려낸 결의 · 웅카", "스콜라스톤 연구소 지하", "15회 이동 제한 타일 퍼즐을 풀어 바르구스에게 가세요."],
      ["oongka-fateful-encounter", "운명적인 만남", "Fateful Encounter", "벼려낸 결의 · 웅카", "마르니의 지하 연구실", "마르니의 숨겨진 방과 지하 연구실을 찾으세요."],
      ["oongka-scattered-pieces", "흩어진 부품들", "The Scattered Pieces", "벼려낸 결의 · 웅카", "마르니의 연구실", "부품을 모아 귀향 장치를 작동시키세요. 보상: 강화된 파툼 블래스터."],
      ["oongka-twisted-fate", "뒤틀린 운명", "Twisted Fate", "벼려낸 결의 · 웅카", "사막", "사막에 나타난 수수께끼의 남자에게 다가가세요."],
      ["oongka-engineer-path", "공학자의 길", "Path of the Engineer", "벼려낸 결의 · 웅카", "스콜라스톤 연구소", "바르구스에게 돌아가세요."],
      ["oongka-unidentified-attack", "정체불명의 습격", "Unidentified Attack", "벼려낸 결의 · 웅카", "사막", "사막의 기계를 찾아 스크랩 메탈 여왕 돌등게를 쓰러뜨리세요."]
    ].map(([slug, name, english, arc, location, guide]) => ({
      id: `crimson-dlc-quest-${slug}`, gameId: "crimson-desert", categoryId: "crimson-dlc-quests", subcategory: arc, name,
      description: `${english} · Charting the Unknown DLC 이야기 퀘스트`,
      acquisition: { location, mission: arc, guide },
      keywords: ["Charting the Unknown", "DLC 퀘스트", arc, english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["wider-call-horizon", "저편의 지평선에서 온 부름", "A Call from Beyond the Horizon", "그레이메인 · 더 넓은 세계", "그레이메인 캠프", "그레이메인 캠프의 퀘스트 기록에서 항해 준비를 시작하세요. 완료하면 소형 그레이메인 선박을 받습니다."],
      ["wider-wind-blows", "바람이 부는 곳", "Where the Wind Blows", "그레이메인 · 더 넓은 세계", "그레이메인 캠프", "대해 항해 준비를 이어가 작살총을 확보하세요."],
      ["wider-beyond-waves", "파도 너머의 시작", "A Beginning Beyond the Waves", "그레이메인 · 더 넓은 세계", "오로누이섬", "첫 항해를 시작해 오로누이섬에 도달하세요."],
      ["wider-unfamiliar-lands", "낯선 땅의 발자취", "Footsteps in Unfamiliar Lands", "그레이메인 · 더 넓은 세계", "대해", "새로운 섬과 해역을 탐험하며 이어지는 그레이메인 퀘스트를 진행하세요."],
      ["wider-winding-island", "굽이치는 섬의 비밀", "Secret of the Winding Island", "그레이메인 · 더 넓은 세계", "대해의 섬", "그레이메인 해양 탐험 퀘스트 기록을 확인하고 섬의 단서를 조사하세요."],
      ["wider-signpost-ocean", "대해의 이정표", "Signpost of the Great Ocean", "그레이메인 · 더 넓은 세계", "대해", "그레이메인 퀘스트를 이어가며 대해의 항로 표식을 확인하세요."],
      ["shield-guardian-peace", "평화의 수호자", "Guardian of Peace", "그레이메인 · 헤르난드의 방패", "드레이크스폴 성", "드레이크스폴 성을 해방하고 방어 거점으로 복구하세요."],
      ["shield-cornerstone-peace", "평화의 초석", "Cornerstone of Peace", "그레이메인 · 헤르난드의 방패", "드레이크스폴 성", "성의 복구와 관련된 후속 그레이메인 퀘스트를 완료하세요."],
      ["vitality-stilled-saw", "멈춰 선 톱", "The Stilled Saw", "그레이메인 · 되살아나는 활력", "팀버햄 제재소", "팀버햄 제재소의 상황을 조사하고 시설 복구를 시작하세요."],
      ["vitality-saw-again", "다시 도는 톱", "The Saw Turns Again", "그레이메인 · 되살아나는 활력", "팀버햄 제재소", "제재소를 임대해 사업 시설을 운영 상태로 전환하세요."],
      ["garden-threshold", "새 시련의 문턱에서", "At the Threshold of a New Ordeal", "그레이메인 · 시련의 정원", "시련의 정원", "초대 퀘스트를 완료해 시련의 정원 도전을 여세요."],
      ["memory-flicker-dark", "어둠 속의 불씨", "A Flicker in the Dark", "그레이메인 · 잿더미 너머의 기억", "불꽃 기사단 성", "다미아네 이야기 이후 불꽃 기사단 성을 해방하고 첫 후속 임무를 확인하세요."],
      ["memory-vow-ash", "잿더미에서 세운 맹세", "Vow Raised from Ash", "그레이메인 · 잿더미 너머의 기억", "불꽃 기사단 성", "불꽃 기사단 성의 후속 퀘스트를 완료하세요."],
      ["remote-windswept-harbor", "바람에 휩쓸린 항구", "The Windswept Harbor", "대해 · 외딴 섬", "사모라섬", "사모라섬 항구의 상황을 조사하고 섬 퀘스트를 진행하세요."],
      ["remote-seaborne-village", "바다에 깃든 마을", "The Seaborne Village", "대해 · 외딴 섬", "사모라섬", "바닷가 마을의 문제를 해결하세요."],
      ["remote-seized-pirates", "해적에게 점령당한 섬", "Seized by Pirates", "대해 · 외딴 섬", "사모라섬 주변", "해적이 점거한 섬의 거점을 조사하고 적을 몰아내세요."],
      ["mistbound-stolen-relic", "도난당한 유물", "The Stolen Relic", "대해 · 안개바다", "사모라섬", "안개바다 퀘스트라인에서 도난당한 유물의 행방을 추적하세요."],
      ["mistbound-ancient-shrine", "고대 신전", "Ancient Shrine", "대해 · 안개바다", "사모라섬 주변", "고대 신전을 찾아 내부의 장치와 흔적을 조사하세요."],
      ["mistbound-catastrophe", "고대의 재앙", "Catastrophe of Ancient Times", "대해 · 안개바다", "사모라섬 주변", "고대의 재앙과 관련된 안개바다 임무를 완료하세요."],
      ["mistbound-stilled-sea", "멈춰 선 바다", "The Stilled Sea", "대해 · 안개바다", "사모라섬 주변 해역", "안개바다 퀘스트라인의 마지막 단서를 따라 해역의 문제를 해결하세요."],
      ["ocean-rich-flavors", "풍부한 맛의 비결", "The Secret to Rich Flavors", "대해 주민 이야기", "대해", "의뢰인의 요청을 따라 요리에 필요한 재료와 조리법을 확인하세요."],
      ["ocean-inspiration-ingredient", "영감의 재료", "The Ingredient of Inspiration", "대해 주민 이야기", "대해", "요청받은 재료를 구해 의뢰인에게 전달하세요."],
      ["ocean-better-tomorrow", "더 나은 내일을 위해", "For a Better Tomorrow", "대해 주민 이야기", "대해", "그레이메인 보급과 관련한 부탁을 완료하세요."],
      ["ocean-ronnie-snack", "로니의 특별한 술안주", "Ronnie's Bar Snack", "대해 주민 이야기", "대해의 주점", "로니가 부탁한 술안주 재료를 모아 전달하세요."],
      ["ocean-food-heart", "마음이 담긴 음식", "Food from the Heart", "대해 주민 이야기", "대해", "요청된 음식을 준비해 의뢰인에게 가져가세요."],
      ["ocean-heart-couldnt-leave", "떠나지 못한 마음", "The Heart That Couldn't Leave", "대해 주민 이야기", "대해", "대해 주민의 사연을 따라 관련 장소를 조사하고 의뢰를 마무리하세요."]
    ].map(([slug, name, english, arc, location, guide]) => ({
      id: `crimson-dlc-quest-${slug}`, gameId: "crimson-desert", categoryId: "crimson-dlc-quests", subcategory: arc, name,
      description: `${english} · Charting the Unknown DLC의 그레이메인·대해 퀘스트`,
      acquisition: { location, mission: arc, guide },
      keywords: ["Charting the Unknown", "DLC 퀘스트", arc, english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["charter", "개척자", "Charter", "변방 너머 이야기 퀘스트 완료", "클리프의 '변방 너머' 이야기 퀘스트라인을 완료하세요."],
      ["dawn-politician", "새벽의 정치가", "Dawn Politician", "잿더미에서 이야기 퀘스트 완료", "다미아네의 '잿더미에서' 이야기 퀘스트라인을 완료하세요."],
      ["forger-tomorrow", "내일을 벼리는 자", "Forger of Tomorrow", "벼려낸 결의 이야기 퀘스트 완료", "웅카의 '벼려낸 결의' 이야기 퀘스트라인을 완료하세요."],
      ["over-horizon", "지평선 너머", "Over the Horizon", "항해 도전 전체 완료", "대해 항해 도전 목록을 모두 완료하세요."],
      ["deep-sea-wanderer", "심해의 방랑자", "Deep-sea Wanderer", "수영 도전 전체 완료", "대해 수영 도전 목록을 모두 완료하세요."],
      ["management-tycoon", "경영의 거물", "Management Tycoon", "시설 경영 도전 전체 완료", "시설 경영 도전 목록을 모두 완료하세요."],
      ["trial-by-flower", "꽃의 시련", "Trial by Flower", "시련의 정원 도전 전체 완료", "시련의 정원 도전 목록을 모두 완료하세요."]
    ].map(([slug, name, english, mission, guide]) => ({
      id: `crimson-dlc-achievement-${slug}`, gameId: "crimson-desert", categoryId: "crimson-dlc-achievements", subcategory: "Charting the Unknown", name,
      description: `${english} · DLC 도전과제`,
      acquisition: { location: "도전과제 목록", mission, guide },
      keywords: ["Charting the Unknown", "도전과제", english, mission], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["rhett-longsword", "레트의 장검", "Rhett's Longsword", "대검", "앤빌 언덕 동굴 입구 근처 구덩이 가장자리", "앤빌 언덕 동굴 입구 근처의 구덩이를 살펴보세요. 대장간 제작으로도 얻을 수 있습니다."],
      ["volono-sword", "볼로노 검", "Volono Sword", "한손검", "모닝 글로우 봉우리 정상", "정상 부근 나무 그루터기 옆에서 획득하세요. 대장간 제작이나 장비 상인 판매 여부도 확인할 수 있습니다."],
      ["grace-rapier", "그레이스 레이피어", "Grace Rapier", "레이피어", "다미아네의 첫 어비스 유물 획득 지점", "다미아네의 초반 진행에서 첫 어비스 유물을 얻는 장소를 확인하세요. 다미아네 전용 무기입니다."],
      ["kylus-greataxe", "카일루스 대형 도끼", "Kylus Greataxe", "대형 도끼", "데메니스 · 지정 사원 탑 주변 절벽", "지정 사원 탑 절벽의 나무에 박혀 있습니다. 그레이메인 캠프의 트라난에게서 구매하거나 대장간에서 제작할 수도 있습니다."]
    ].map(([slug, name, english, subcategory, location, guide]) => ({
      id: `crimson-weapon-${slug}`, gameId: "crimson-desert", categoryId: "crimson-weapons", subcategory, name,
      description: `${english} · 파이웰에서 발견하거나 제작할 수 있는 무기입니다.`,
      acquisition: { location, mission: "탐험·제작", guide },
      keywords: [english, subcategory, "무기", "탐험", "대장간 제작"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["reins-open-sky", "하늘을 여는 고삐 장갑", "Reins of Open Sky Gloves", "장갑", "아르보리아 거미 동굴", "동굴 깊숙한 곳, 거대한 알 뒤편의 보물 상자에서 찾으세요. 등반 중 미끄러짐을 줄이는 효과가 있습니다."],
      ["ironwilled-cloak", "철의 수호자 가죽 망토", "Ironwilled Guardian's Leather Cloak", "망토", "파이룬 비밀 금고 · 스빈홀트 목장 동쪽", "은빛 늑대 산기슭의 파이룬 비밀 금고 안쪽 제단에서 획득하세요."],
      ["grace-plate-helm", "그레이스 판금 투구", "Grace Plate Helm", "투구", "헤르난 하수도", "하수도 안쪽 보물 상자를 확인하세요."],
      ["crow-cloth-blindfold", "까마귀 천 안대", "Crow Cloth Blindfold", "머리 장식", "데미노스 고아원", "고아원 안 탁자 위에서 획득하세요."]
    ].map(([slug, name, english, subcategory, location, guide]) => ({
      id: `crimson-armor-${slug}`, gameId: "crimson-desert", categoryId: "crimson-armor", subcategory, name,
      description: `${english} · 파이웰에서 발견하는 의복과 방어구입니다.`,
      acquisition: { location, mission: "자유 탐색", guide },
      keywords: [english, subcategory, "방어구", "탐험"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    {
      id: "crimson-keepsake-lavish-meal-blueprint", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "제작 도면·레시피",
      name: "호화로운 식사 레시피", description: "호화로운 식사를 만드는 조리 레시피입니다.",
      acquisition: { location: "헤르난 성 금고", mission: "자유 탐색 · 금고 보물", guide: "헤르난 성의 금고를 열고 안에 있는 레시피를 확인하세요." },
      keywords: ["Lavish Meal Blueprint", "호화로운 식사", "레시피", "요리", "헤르난 성"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    ...[
      ["shiny-ore", "빛나는 광석", "Shiny Ore", "수중 바위와 해저의 결정 광맥", "루멘 검 강화 재료입니다. 수중 암석의 결정 광맥을 찾아 포스 팜으로 채굴하세요."],
      ["natural-pearl", "천연 진주", "Natural Pearl", "대해 해저의 대왕조개", "루멘 검 강화 재료입니다. 해저의 대왕조개를 찾아 진주를 채취하세요."]
    ].map(([slug, name, english, location, guide]) => ({
      id: `crimson-material-${slug}`, gameId: "crimson-desert", categoryId: "crimson-upgrade-materials", subcategory: "루멘 검 강화 재료", name,
      description: `${english} · 루멘 검을 강화할 때 사용하는 대해 채집 재료입니다.`,
      acquisition: { location, mission: "Charting the Unknown · 수중 탐험", guide },
      keywords: ["Charting the Unknown", "강화 재료", "루멘 검", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["reedfield-scarecrow", "갈대밭의 허수아비", "SJ - Scarecrow of the Reed Field", "퀘스트 기록", "헤르난드 · 선셋 밸리의 집", "선셋 밸리의 집 안을 조사하세요. 퀘스트 진행으로 접근이 열리는 기록입니다."],
      ["heretical-religion-guidebook", "이단 종교 안내서", "Heretical Religion Guidebook", "기록물", "헤르난드 · 칼파데 교회", "교회 내부의 책과 문서를 확인하세요."],
      ["star-orbit-tracking-record", "별 궤도 추적 기록", "Star Orbit Tracking Record", "기록물", "헤르난드 · 스콜라스톤 연구소 도서관", "도서관의 책상과 서가를 살펴보세요."],
      ["projectile-research-records", "발사체 연구 기록", "Projectile Research Records", "기록물", "헤르난드 · 스콜라스톤 연구소 본관", "연구소 본관의 문서와 책상을 조사하세요."],
      ["iron-cart-valvegard", "밸브가드 주둔지의 철 수레", "SJ - Iron Cart at the Valvegard Garrison", "퀘스트 기록", "델레시아 · 듀헤이븐 성채 외곽 주택", "주택 내부에서 퀘스트 관련 기록을 찾으세요."],
      ["neutral-territory-strategy", "중립 영토 전략 보고서", "Neutral Territory Strategy Report", "기록물", "데메니스 시 · 성", "성 안의 문서와 책상을 조사하세요."],
      ["urdavah-book", "우르다바 서적", "Urdavah Book", "퀘스트 기록", "크림슨 데저트 · 우르다바 관문", "관문 주변에서 퀘스트 기록을 확인하세요."],
      ["urdavah-energy-log", "우르다바 지맥 에너지 개발 기록", "Urdavah Earthwise Energy Development Log", "기록물", "크림슨 데저트 · 우르다바 관문", "관문 주변 연구 문서와 책상을 조사하세요."],
      ["tariv-mother-child", "타리브의 아이를 잃은 어머니", "SJ - The Mother Who Lost the Child of Tariv", "퀘스트 기록", "데메니스 · 타리브 최북단 건물", "건물 안의 기록을 확인하세요. 관련 퀘스트 진행 중 접근할 수 있습니다."],
      ["tariv-fairytale", "타리브 동화", "Tariv Fairytale", "퀘스트 기록", "데메니스 · 타리브 최북단 건물", "건물 내부를 조사해 동화 기록을 등록하세요."],
      ["tariv-textbook", "타리브 교과서", "Tariv Textbook", "기록물", "데메니스 · 타리브 남쪽 탑", "탑 내부의 책을 조사하세요."],
      ["white-crow-letter", "백색 까마귀의 편지", "White Crow's Letter", "퀘스트 기록", "데메니스 · 헥세 성소 숲속 오두막", "오두막 안의 편지를 조사하세요."],
      ["wooden-soldier-figurine", "나무 병정 인형", "Wooden Soldier Figurine", "퀘스트 기록", "데메니스 · 헥세 성소", "성소 안에서 인형을 조사하세요."],
      ["hexe-marie-experiment-log", "헥세 마리의 실험 기록", "Hexe Marie's Experimental Log", "퀘스트 기록", "데메니스 · 헥세 성소 지붕 탑", "탑의 문서와 연구 기록을 확인하세요."],
      ["child-moon-doodle", "아이의 달 낙서", "Child's Moon Doodle", "퀘스트 기록", "데메니스 · 서부 법정", "서부 법정에서 퀘스트 기록을 조사하세요."],
      ["notable-crescent-moon", "명화 · 초승달", "Notable - Crescent Moon", "그림·수집품", "데메니스 · 서부 법정", "서부 법정의 그림을 조사해 도감에 기록하세요."],
      ["notable-full-moon", "명화 · 보름달", "Notable - Full Moon", "그림·수집품", "데메니스 · 서부 법정", "서부 법정의 그림을 조사해 도감에 기록하세요."],
      ["notable-three-moons", "명화 · 세 개의 달", "Notable - The Three Moons", "그림·수집품", "데메니스 · 서부 법정", "서부 법정의 그림을 조사해 도감에 기록하세요."],
      ["acclaimed-demeniss-soldiers", "명화 · 데메니스 병사들", "Acclaimed - Demeniss Soldiers", "그림·수집품", "헤르난드 · 벨루아의 노래하는 캣피시호", "배 안의 그림을 조사해 수집 기록을 등록하세요."],
      ["classified-investigation-reports", "기밀 조사 보고서", "Classified Investigation Reports", "기록물", "헤르난드 · 워스파이크 요새", "요새 안의 문서와 책상을 조사하세요."],
      ["acclaimed-stefan-lanford", "명화 · 스테판 랭퍼드", "Acclaimed - Stefan Lanford", "그림·수집품", "헤르난드 · 워스파이크 요새", "요새 안의 그림을 조사해 수집 기록을 등록하세요."],
      ["acclaimed-great-delesyia", "명화 · 위대한 델레시아", "Acclaimed - The Great Delesyia", "그림·수집품", "델레시아 · 마르니 박물관", "박물관 내부의 그림을 조사하세요."],
      ["marni-biological-capsule-schematics", "마르니 생체 캡슐 설계도", "Schematics of Marni's Biological Capsule", "기록물", "델레시아 · 마르니 박물관", "박물관 안의 설계 문서를 확인하세요."],
      ["ren-x-internal-journal", "REN-X 내부 일지", "REN-X Internal Journal", "기록물", "델레시아 · 항공 연구 기지", "연구 기지 내부의 일지를 조사하세요."],
      ["white-bear-pailune", "파이룬 설산의 백곰", "SJ - The White Bear of Pailune's Snowy Mountains", "퀘스트 기록", "파이룬 · 할버트 작살 공방", "작살 공방에서 관련 퀘스트 기록을 확인하세요."],
      ["golden-star-heart-design", "골든 스타 하트 설계도", "Golden Star Heart Design", "퀘스트 기록", "델레시아 · 마르니의 마스테리움", "마스테리움 내부의 설계도를 조사하세요."],
      ["marni-invention-log", "마르니의 발명 기록", "Marni's Invention Log", "퀘스트 기록", "델레시아 · 마르니의 마스테리움", "마스테리움 내부의 기록을 조사하세요."],
      ["wyvern-traits", "비룡의 특징", "Wyvern Traits", "퀘스트 기록", "델레시아 · 윈드리지 요새", "요새 안의 비룡 관련 문서를 확인하세요."],
      ["balthazar-note", "발타자르의 쪽지", "Balthazar's Note", "퀘스트 기록", "델레시아 · 윈드리지 요새", "요새 안의 쪽지를 조사하세요."],
      ["heretic-register", "이단자 명부", "Heretic Register", "퀘스트 기록", "데메니스 · 데메니스 대성당", "대성당 안의 명부를 조사하세요."],
      ["demenissan-grand-general-letter", "데메니스 대장군의 편지", "Demenissan Grand General's Letter", "기록물", "델레시아 · 크랄 주조소", "주조소 내부에서 편지를 찾으세요."],
      ["hidden-dagger", "숨겨진 단검", "Hidden Dagger", "퀘스트 기록", "헤르난드 · 선셋 밸리의 허수아비가 있는 동쪽 집", "훈련용 허수아비가 놓인 집 안을 조사하세요."],
      ["acclaimed-mighty-delesyia", "명화 · 강대한 델레시아", "Acclaimed - The Mighty Delesyia", "그림·수집품", "데메니스 · 성", "성 안의 그림을 조사해 수집 기록을 등록하세요."]
    ].map(([slug, name, english, subcategory, location, guide]) => ({
      id: `crimson-keepsake-2x-${slug}`, gameId: "crimson-desert", categoryId: subcategory === "그림·수집품" ? "crimson-paintings" : "crimson-keepsakes", subcategory: subcategory === "그림·수집품" ? (/Crescent Moon|Full Moon|Three Moons/.test(english) ? "풍경화" : "초상화") : subcategory, name,
      description: `${english} · 게임 내 지식/수집 기록`,
      acquisition: { location, mission: "지식·수집 기록 탐색", guide },
      keywords: [english, subcategory, location, "Crimson Desert 2.0", "기록물"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["equipment", "장비", ["Calphade", "Delesyia", "Demeniss", "Hernand", "Kharonso", "Odeck", "Pailune", "Skoghorn", "Stronghelm Forge", "Tariv", "Tommaso", "Varnia"]],
      ["food", "식량", ["Calphade", "Delesyia", "Demeniss", "Hernand", "Kharonso", "Pailune", "Tommaso", "Varnia"]],
      ["furniture", "가구", ["Beighen", "Hidden Grove", "Timberham", "Timberton"]],
      ["outfit", "의복", ["Calphade", "Delesyia", "Demeniss", "Demeniss Wildlife Park", "Hernand", "Pailune", "Tariv", "Tommaso", "Varnia"]],
      ["provisions", "보급품", ["Beighen", "Calphade", "Delesyia", "Demeniss", "Hernand", "Pailune", "Skoghorn", "Tommaso", "Varnia", "Vellua"]],
      ["seed", "씨앗", ["Calphade", "Delesyia", "Demeniss", "Hernand", "Pailune", "Tommaso", "Varnia"]]
    ].flatMap(([type, typeKo, regions]) => regions.map(region => {
      const regionKo = {
        Calphade: "칼파데", Delesyia: "델레시아", Demeniss: "데메니스", Hernand: "헤르난드", Kharonso: "카론소", Odeck: "오덱",
        Pailune: "파이룬", Skoghorn: "스코혼", "Stronghelm Forge": "스트롱헬름 대장간", Tariv: "타리브", Tommaso: "토마소",
        Varnia: "바르니아", Beighen: "베이헨", "Hidden Grove": "숨겨진 숲", Timberham: "팀버햄", Timberton: "팀버턴",
        "Demeniss Wildlife Park": "데메니스 야생동물 공원", Vellua: "벨루아"
      }[region];
      const categoryEnglish = { equipment: "Equipment", food: "Food", furniture: "Furniture", outfit: "Outfit", provisions: "Provisions", seed: "Seed" }[type];
      return {
        id: `crimson-supply-contract-${type}-${region.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
        gameId: "crimson-desert", categoryId: "crimson-supply-contracts", subcategory: `${typeKo} 계약`,
        name: `${regionKo} ${typeKo} 공급 계약`,
        description: `${categoryEnglish} Supply Contract – ${region} · 상인 상품을 그레이메인 캠프 보급 상점에 추가하는 계약서입니다.`,
        acquisition: {
          location: `${regionKo}의 해당 품목 상인`, mission: "상인 신뢰도 최대 달성",
          guide: "해당 상인과의 신뢰도를 최대까지 올린 뒤 계약서를 구매하세요. 계약서를 소지품에서 사용하면 상점 상품이 캠프 보급 목록에 추가되고 계약서는 소모됩니다."
        },
        keywords: ["공급 계약", `${typeKo} 공급`, regionKo, categoryEnglish, region, "상인 신뢰도", "그레이메인 캠프"],
        rarity: "common", art: "assets/sprites/no-image-256.png"
      };
    })),
    {
      id: "crimson-bank-permit-personal-strongbox", gameId: "crimson-desert", categoryId: "crimson-supply-contracts", subcategory: "은행 허가증",
      name: "개인 보관함 허가증", description: "Personal Strongbox Permit · 은행에 개인 보관함을 등록하고 소유할 수 있게 하는 공식 허가증입니다.",
      acquisition: { location: "헤르난드 은행", mission: "은행 서비스 이용", guide: "은행원에게서 개인 보관함 허가증을 구매하세요. 허가증을 사용하면 계좌와 보관함 서비스를 등록할 수 있습니다." },
      keywords: ["Personal Strongbox Permit", "은행", "보관함", "허가증", "수집품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-bank-permit-bond-strongbox", gameId: "crimson-desert", categoryId: "crimson-supply-contracts", subcategory: "은행 허가증",
      name: "개인 채권 보관함 허가증", description: "Personal Bond Strongbox Permit · 은행에서 채권 거래와 투자 서비스를 이용하기 위한 허가증입니다.",
      acquisition: { location: "헤르난드 은행", mission: "채권 보관함 이용", guide: "은행에서 개인 보관함 서비스를 등록한 뒤 채권 보관함 허가증을 확인하세요." },
      keywords: ["Personal Bond Strongbox Permit", "은행", "채권", "투자", "허가증"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    ...[
      ["snowwhite-deer", "눈처럼 흰 사슴", "Snowwhite Deer"],
      ["vine-deer", "덩굴 사슴", "Vine Deer"],
      ["black-lion", "검은 사자", "Black Lion"],
      ["white-lion", "흰 사자", "White Lion"],
      ["white-bison", "흰 들소", "White Bison"],
      ["white-moose", "흰 무스", "White Moose"],
      ["white-scaled-crocodile", "흰비늘 악어", "White-Scaled Crocodile"],
      ["white-elk", "흰 엘크", "White Elk"],
      ["red-river-hog", "붉은강 멧돼지", "Red River Hog"],
      ["black-fang", "검은 송곳니", "Black Fang"],
      ["silver-fang", "은빛 송곳니", "Silver Fang"],
      ["white-tiger", "백호", "White Tiger"],
      ["royler", "로일러", "Royler"],
      ["rokade", "로카데", "Rokade"],
      ["camora", "카모라", "Camora"],
      ["white-bear", "백곰", "White Bear"],
      ["giant-white-bison", "거대 백들소", "Giant White Bison"],
      ["phoenix", "불사조", "Phoenix"],
      ["skevald-carrion-king", "시크발드, 시체의 왕", "Skevald, the Carrion King"],
      ["golden-tench", "황금 텐치", "Golden Tench"],
      ["coelacanth", "실러캔스", "Coelacanth"],
      ["golden-coelacanth", "황금 실러캔스", "Golden Coelacanth"],
      ["golden-carp", "황금 잉어", "Golden Carp"],
      ["clockwork-fish", "태엽 물고기", "Clockwork Fish"],
    ].map(([slug, name, english]) => ({
      id: `crimson-animal-sighting-${slug}`, gameId: "crimson-desert", categoryId: "crimson-animal-sightings", subcategory: "목격 지식", name: `${name} 목격 기록`,
      description: `Sighting of ${english} · 희귀 생물의 출현을 기록하는 지식 수집 항목입니다.`,
      acquisition: { location: "파이웰·대해의 해당 생물 서식지", mission: "생물 지식·목격 기록 수집", guide: "해당 생물의 서식지를 탐색해 목격 지식이 등록되는지 확인하세요. 일부 항목은 생물 관찰이나 관련 의뢰 진행이 필요할 수 있습니다." },
      keywords: ["Sighting", english, "희귀 생물", "목격 기록", "지식 수집"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    })),
    {
      id: "crimson-shoreline-memories-table", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "가구·기념품",
      name: "해안의 추억 탁자", description: "프라그마섬 북쪽 해안 가까이 묻힌 장식용 탁자입니다.",
      acquisition: { location: "프라그마섬 북쪽 해안", mission: "Charting the Unknown · 대해 매장 보물", guide: "프라그마섬 북쪽 해안을 조사해 묻힌 보물 상자를 삽으로 파내세요." },
      keywords: ["Charting the Unknown", "프라그마섬", "매장 보물", "가구", "Shoreline Memories Table"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    ...[
      ["auronui", "오로누이섬", "Auronui Island", "A Wider World 첫 항해 경로에 있는 섬입니다. 선박 순간이동 장치 도면과 수중 보물을 찾아보세요."],
      ["bergel", "베르겔섬", "Bergel Island", "남해 북부의 섬입니다. 레비아칸 관련 임무와 묻힌 보물이 있습니다."],
      ["carcano", "카르카노섬", "Carcano Island", "대해 서쪽에 자리한 섬으로 바다 유적과 수중 탐험 구역이 있습니다."],
      ["cloven-hoof", "클로븐 후프 섬", "Cloven Hoof Isle", "델레시아와 동해 사이의 작은 섬입니다. 바다의 동료 수영 도전과 남쪽 절벽 보물을 확인하세요."],
      ["drangar", "드랑가르섬", "Drangar Island", "남해의 섬입니다. 해안과 산기슭을 탐색해 섬의 도전과 보물을 찾아보세요."],
      ["estra", "에스트라섬", "Estra Island", "동해의 섬으로 동방의 강습선 설계도 단서가 있습니다."],
      ["iliya", "일리야섬", "Iliya Island", "동해의 큰 섬입니다. 남서쪽 매장 도면과 얕은 암초 수중 상자를 확인하세요."],
      ["navrah", "나브라섬", "Navrah Island", "남해의 섬입니다. 중앙의 돌무지와 인근 바다 유적을 조사하세요."],
      ["nirakan", "니라칸섬", "Nirakan Island", "남해의 섬으로 바다 유적과 매장된 검, 항해 도전이 있습니다."],
      ["ocula", "오큘라섬", "Ocula Island", "내륙 호수와 폭포가 있는 섬입니다. 동쪽 끝의 매장 보물과 해적선 관련 탐험을 확인하세요."],
      ["phragma", "프라그마섬", "Phragma Island", "남해의 섬으로 잊힌 바다 유적과 매장 보물이 있습니다."],
      ["razanui", "라자누이섬", "Razanui Island", "잊힌 바다 유적과 오션 드리프터가 있는 섬입니다. 북쪽 해안에 매장 보물이 있습니다."],
      ["red-hangs", "레드 행스섬", "Red Hangs Island", "델레시아 남동쪽의 섬으로 수영 도전과 해양 탈것 탐험을 할 수 있습니다."],
      ["saeon", "사에온섬", "Saeon Island", "동해의 섬으로 수중 동굴과 해양 생물 도전 구역이 있습니다."],
      ["samora", "사모라섬", "Samora Island", "원격 제도·바다의 복수령·안개바다 퀘스트라인의 중심 섬입니다."],
      ["satyros", "사티로스섬", "Satyros Island", "폭포 마을과 바다 유적이 있는 섬입니다. 섬의 해방 및 항해 도전을 확인하세요."],
      ["spagnola", "스파뇰라섬", "Spagnola Island", "동해의 섬으로 바위 능선과 주변 해역에 수영 도전이 있습니다."],
      ["xamaca", "자마카섬", "Xamaca Island", "동해의 섬으로 바다 유적과 수중 생물 탐험 구역이 있습니다."]
    ].map(([slug, name, english, guide]) => ({
      id: `crimson-ocean-island-${slug}`, gameId: "crimson-desert", categoryId: "crimson-ocean-islands", subcategory: "대해 탐험", name,
      description: `${english} · Charting the Unknown 대해에서 발견하는 탐험 지역입니다.`,
      acquisition: { location: "파이웰 남쪽·남동쪽 대해", mission: "Charting the Unknown · 섬 발견과 탐험", guide: `섬에 접근해 탐험 지식을 등록하세요. ${guide}` },
      keywords: ["Charting the Unknown", "대해", "섬 탐험", english], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      "Rhett", "Delkin", "Tina", "Bran", "Renee", "Alfred", "Dahlia", "Annabella", "Turnali", "Alden", "Bruna", "Grania", "Nork", "Berto", "Serge", "Ugmon", "Prox", "Temir", "Peregrine", "Haverson", "Driana", "Galen", "Mathilde", "Adrina", "Mariana", "Trolmagg", "Olanelle", "Kiki", "Fiona", "Zargon", "Elise", "Flint", "Linda", "Jofroy", "Marielle", "Khron", "Grannard", "Palgar", "Eldon", "Kathor", "Anne", "Leore", "Renier", "Merrigan", "Skaldar", "Maidon", "Martina", "Donny", "Randelle", "Forrex", "Marin", "Grond", "Herbert", "Nancy", "Ronnard", "Terianne", "Gorio", "Harry", "Bargul", "Gunter", "Lola", "Richart", "Eldred", "Rocco", "Ava", "Varis", "Leonard", "Tibo", "Hadiza", "Caden", "Gwendolyn", "Brookner", "Alina", "Samir", "Zara", "Fatima", "Nora", "Esford", "Khalid", "Thomas", "Rowan", "Nix", "Bea", "Omar"
    ].map(person => ({
      id: `crimson-person-poster-${person.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "개인 포스터", name: `${person}'s Poster`,
      description: `${person}의 이름이 적힌 개인 포스터입니다. 수집함 목록에 별도 항목으로 기록됩니다.`,
      acquisition: { location: "게시 위치 확인 필요", mission: "자유 탐험 · 포스터 조사", guide: "이름이 적힌 포스터를 찾아 조사하세요. 공개 수집 목록에는 개별 위치가 기재되어 있지 않아 정확한 장소는 확인이 필요합니다." },
      keywords: [person, `${person}'s Poster`, "개인 포스터", "수집함", "기록물"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      "Request to Punish Outlaws in Muiquun", "Skevald, the Carrion King", "Mud Monster", "Bloodied Monster", "Dante", "Salvatore", "Simon de Montfort", "Jeffrey", "Warren", "Bianca", "Blix", "Ulzok", "Alessio", "Haldin", "Billy", "Ivar", "Rolf", "Torfinn", "Wolfe", "Sigrid", "Aera", "Snaggle", "Kronk", "Sienna", "Throk", "Patrick", "Jonathan", "Rinaldo", "Fabrizio", "Selene", "Bo", "Cecil", "Blair", "Grull", "Garth", "Ursula", "Helia", "Gunder", "Hanrik", "Aksel", "Giovanni", "Elara", "Zelia", "Borzak", "Sigor", "Morga", "Duran", "Talgrim", "Lilith", "Brooks", "Obyss", "Tarik", "Zahir", "Hakim", "Nabila", "Caesar", "Brogar", "Varka", "Barrick", "Sigrun", "Frank", "Broll"
    ].map(target => ({
      id: `crimson-bounty-poster-${target.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "현상수배 전단", name: `Bounty Notice - ${target}`,
      description: `${target}을 대상으로 한 현상수배 전단입니다. 수집함 기록에 별도 항목으로 등재됩니다.`,
      acquisition: { location: "게시 위치 확인 필요", mission: "자유 탐험 · 현상수배 전단 조사", guide: "전단이 게시된 장소에서 조사하거나 회수하세요. 공개 수집 목록에는 개별 위치가 기재되어 있지 않아 정확한 장소는 확인이 필요합니다." },
      keywords: [target, `Bounty Notice - ${target}`, "현상수배", "수배 전단", "수집함"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["damiane-basic-hair-ticket", "다미안의 기본 머리 티켓", "Damiane's Basic Hair Ticket"],
      ["bio-power-source-experimental-log", "바이오 동력원 실험 기록", "Bio Power Source Experimental Log"],
      ["reventine-exclusive-document", "레벤틴 수도원 전용 문서", "Reventine Monastery Exclusive Document"]
    ].map(([slug, name, english]) => ({
      id: `crimson-keepsake-${slug}`, gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품·기록물", name,
      description: `${english} · 수집함 기록 목록에서 확인되는 기록물입니다.`,
      acquisition: { location: "획득 위치 확인 필요", mission: "자유 탐험 · 수집함 기록", guide: "수집함 목록에는 등재되어 있으나 공개 자료만으로 정확한 획득 지점은 확인하지 못했습니다." },
      keywords: [english, name, "수집함", "기념품", "기록물"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["ercaids-map-piece-1", "Ercaid's Treasure Map Piece 1", "에르카이드 보물 지도 조각 1", "보물 지도 조각"],
      ["ercaids-map-piece-2", "Ercaid's Treasure Map Piece 2", "에르카이드 보물 지도 조각 2", "보물 지도 조각"],
      ["ercaids-map-piece-3", "Ercaid's Treasure Map Piece 3", "에르카이드 보물 지도 조각 3", "보물 지도 조각"],
      ["farmers-map-piece-2", "Farmer's Treasure Map Piece 2", "농부의 보물 지도 조각 2", "보물 지도 조각"],
      ["farmers-map-piece-3", "Farmer's Treasure Map Piece 3", "농부의 보물 지도 조각 3", "보물 지도 조각"],
      ["farmers-map-piece-4", "Farmer's Treasure Map Piece 4", "농부의 보물 지도 조각 4", "보물 지도 조각"],
      ...Array.from({ length: 12 }, (_, i) => [`hidden-map-piece-${i + 1}`, `Hidden Treasure Map Piece ${i + 1}`, `숨겨진 보물 지도 조각 ${i + 1}`, "보물 지도 조각"])
    ].map(([slug, english, name, subcategory]) => ({
      id: `crimson-treasure-map-${slug}`, gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory, name,
      description: `${english} · 수집함 목록에 별도 기록되는 보물 지도 조각입니다.`,
      acquisition: { location: "획득 위치 확인 필요", mission: "보물 지도 조각 수집", guide: "각 조각의 정확한 위치는 확인 가능한 자료에서 특정하지 못했습니다. 지도 조각을 얻으면 수집 상태를 표시하세요." },
      keywords: [english, name, "보물 지도", "지도 조각", "수집함"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `crimson-antumbra-temple-book-${i + 1}`, gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "제작·기록 도서",
      name: `안툼브라 지하 사원 제${i + 1}권`, description: `Antumbra Underground Temple Vol. ${i + 1} · 수집함에 기록되는 책입니다.`,
      acquisition: { location: "획득 위치 확인 필요", mission: "자유 탐험 · 책 수집", guide: "수집함 목록에서 확인된 도서입니다. 공개 자료에서 각 권의 정확한 획득 장소는 확인하지 못했습니다." },
      keywords: [`Antumbra Underground Temple Vol. ${i + 1}`, "안툼브라", "지하 사원", "책", "수집함"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["ryan", "Ryan's Poster", "라이언의 포스터"],
      ["ross", "Ross's Poster", "로스의 포스터"],
      ["nation-poster-1", "Words Alone Are Not Enough to Rule a Nation Poster 1", "말만으로 국가를 다스릴 수 없다 포스터 (1)"],
      ["nation-poster-2", "Words Alone Are Not Enough to Rule a Nation Poster 2", "말만으로 국가를 다스릴 수 없다 포스터 (2)"],
      ["nation-poster-3", "Words Alone Are Not Enough to Rule a Nation Poster 3", "말만으로 국가를 다스릴 수 없다 포스터 (3)"]
    ].map(([slug, english, name]) => ({
      id: `crimson-poster-${slug}`, gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "개인·스토리 포스터", name,
      description: `${english} · 수집함 목록 및 플레이어 보고에서 확인된 포스터입니다.`,
      acquisition: { location: slug.startsWith("nation-") ? "데메니스 시내 거리" : "게시 위치 확인 필요", mission: slug.startsWith("nation-") ? "다미안 후반부 임무" : "자유 탐험 · 포스터 조사", guide: slug.startsWith("nation-") ? "다미안과 함께 데메니스 거리를 걷는 후반부 임무 구간에서 포스터를 조사하세요." : "수집함 목록에서 확인된 포스터입니다. 공개 목록에는 정확한 획득 지점이 없어 추가 확인이 필요합니다." },
      keywords: [english, name, "포스터", "수집함", "기록물"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["study-cat-and-bird", "Study - The Cat and the Bird", "고양이와 새", "습작", "동물화"],
      ["study-blooming-rabbit", "Study - Blooming Rabbit", "꽃피는 토끼", "습작", "동물화"],
      ["study-red-bighorn-sheep", "Study - Red Bighorn Sheep", "붉은 큰뿔양", "습작", "동물화"],
      ["study-bighorn-sheep", "Study - Bighorn Sheep", "큰뿔양", "습작", "동물화"],
      ["acclaimed-bighorn-sheep", "Acclaimed - Bighorn Sheep", "큰뿔양", "명작", "동물화"],
      ["masterpiece-bighorn-sheep", "Masterpiece - Bighorn Sheep", "큰뿔양", "걸작", "동물화"],
      ["acclaimed-lamb", "Acclaimed - The Lamb", "어린 양", "명작", "동물화"],
      ["acclaimed-gatekeeper-death", "Acclaimed - Gatekeeper of Death", "죽음의 문지기", "명작", "동물화"],
      ["masterpiece-gatekeeper-death", "Masterpiece - Gatekeeper of Death", "죽음의 문지기", "걸작", "동물화"],
      ["acclaimed-dawnbreak", "Acclaimed - Dawnbreak", "새벽의 파괴자", "명작", "동물화"],
      ["masterpiece-dawnbreak", "Masterpiece - Dawnbreak", "새벽의 파괴자", "걸작", "동물화"],
      ["acclaimed-dairy-cow", "Acclaimed - A Dairy Cow", "젖소", "명작", "동물화"],
      ["masterpiece-dairy-cow", "Masterpiece - A Dairy Cow", "젖소", "걸작", "동물화"],
      ["acclaimed-mans-best-friend", "Acclaimed - Man's Best Friend", "인간의 가장 친한 친구", "명작", "동물화"],
      ["masterpiece-mans-best-friend", "Masterpiece - Man's Best Friend", "인간의 가장 친한 친구", "걸작", "동물화"],
      ["acclaimed-lions-majesty", "Acclaimed - Lion's Majesty", "사자의 위엄", "명작", "동물화"],
      ["study-sheep-with-horns", "Study - A Sheep with Horns", "뿔 달린 양", "습작", "동물화"],
      ["study-hound", "Study - The Hound", "사냥개", "습작", "동물화"],
      ["masterpiece-king-of-death", "Masterpiece - King of Death", "죽음의 왕", "걸작", "동물화"],
      ["study-my-beloved-steed", "Study - My Beloved Steed", "사랑하는 준마", "습작", "동물화"],
      ["notable-fox", "Notable - The Fox", "여우", "주목작", "동물화"],
      ["notable-snowfield-fox", "Notable - Snowfield Fox", "설원의 여우", "주목작", "동물화"],
      ["study-rats-roll", "Study - The Rat's Roll", "쥐의 구르기", "습작", "동물화"],
      ["notable-winged-fox", "Notable - Winged Fox", "날개 달린 여우", "주목작", "동물화"],
      ["acclaimed-prelude-to-war", "Acclaimed - Prelude to War", "전쟁의 서막", "명작", "역사화"],
      ["replica-prelude-to-war", "Replica - Prelude to War", "전쟁의 서막", "복제품", "역사화"],
      ["study-hiding-the-evidence", "Study - Hiding the Evidence", "증거 은닉", "습작", "역사화"],
      ["notable-execution", "Notable - Execution", "처형", "주목작", "역사화"],
      ["notable-duel-between-rivals", "Notable - Duel Between Rivals", "라이벌의 결투", "주목작", "역사화"],
      ["notable-duel-echoes", "Notable - Duel - Echoes of the Battlefield", "결투: 전장의 메아리", "주목작", "역사화"],
      ["notable-king-of-hens", "Notable - King of Hens", "닭들의 왕", "주목작", "역사화"],
      ["magnum-priest-of-bulls", "Magnum Opus - Priest of Bulls", "황소의 사제", "대표작", "역사화"],
      ["magnum-tiger-general", "Magnum Opus - The Tiger General", "호랑이 장군", "대표작", "역사화"],
      ["study-fields-of-color", "Study - Fields of Color", "색채의 들판", "습작", "풍경화"],
      ["acclaimed-fields-of-color", "Acclaimed - Fields of Color", "색채의 들판", "명작", "풍경화"],
      ["notable-fields-of-color", "Notable - Fields of Color", "색채의 들판", "주목작", "풍경화"],
      ["study-poverty-amidst-plenty", "Study - Poverty Amidst Plenty", "풍요 속의 빈곤", "습작", "풍경화"],
      ["notable-poverty-amidst-plenty", "Notable - Poverty Amidst Plenty", "풍요 속의 빈곤", "주목작", "풍경화"],
      ["masterpiece-poverty-amidst-plenty", "Masterpiece - Poverty Amidst Plenty", "풍요 속의 빈곤", "걸작", "풍경화"],
      ["acclaimed-poverty-amidst-plenty", "Acclaimed - Poverty Amidst Plenty", "풍요 속의 빈곤", "명작", "풍경화"],
      ["replica-poverty-amidst-plenty", "Replica - Poverty Amidst Plenty", "풍요 속의 빈곤", "복제품", "풍경화"],
      ["study-hernand-castle", "Study - Hernand Castle", "헤르난드성", "습작", "풍경화"],
      ["study-golden-lands", "Study - Golden Lands", "황금의 땅", "습작", "풍경화"],
      ["notable-golden-lands", "Notable - Golden Lands", "황금의 땅", "주목작", "풍경화"],
      ["acclaimed-golden-lands", "Acclaimed - Golden Lands", "황금의 땅", "명작", "풍경화"],
      ["acclaimed-silence-of-dawn", "Acclaimed - Silence of Dawn", "새벽의 침묵", "명작", "풍경화"],
      ["masterpiece-silence-of-dawn", "Masterpiece - Silence of Dawn", "새벽의 침묵", "걸작", "풍경화"],
      ["study-delesyia", "Study - Delesyia", "델레시아", "습작", "풍경화"],
      ["notable-glory-of-days-past", "Notable - Glory of Days Past", "지난날의 영광", "주목작", "풍경화"],
      ["notable-crescent-moon-copy-2", "Notable - Crescent Moon", "초승달", "주목작", "풍경화"],
      ["notable-crescent-moon-copy-3", "Notable - Crescent Moon", "초승달", "주목작", "풍경화"],
      ["acclaimed-abundance", "Acclaimed - Abundance", "풍요", "명작", "초상화"],
      ["acclaimed-idle-hands", "Acclaimed - Idle Hands", "빈둥거리는 손", "명작", "초상화"],
      ["magnum-saint-bartali", "Magnum Opus - Saint Bartali", "성자 바르탈리", "대표작", "초상화"],
      ["masterpiece-crown-prince-edward-thorel", "Masterpiece - Crown Prince Edward Thorel", "황태자 에드워드 토렐", "걸작", "초상화"],
      ["notable-marnis-portrait", "Notable - Marni's Portrait", "마르니의 초상", "주목작", "초상화"],
      ["notable-nameless", "Notable - Nameless", "이름 없는 초상", "주목작", "초상화"],
      ["notable-saint-reventine", "Notable - Saint Reventine", "성 레벤틴", "주목작", "초상화"],
      ["notable-headed-to-chapel", "Notable - Those Headed to the Chapel", "예배당으로 향하는 이들", "주목작", "초상화"],
      ["notable-harvest-festival", "Notable - Those Who Celebrate the Harvest Festival", "추수 축제를 즐기는 이들", "주목작", "초상화"],
      ["replica-idle-hands", "Replica - Idle Hands", "빈둥거리는 손", "복제품", "초상화"],
      ["study-contemplative-genius", "Study - Contemplative Genius", "사색하는 천재", "습작", "초상화"],
      ["study-dignified-genius", "Study - Dignified Genius", "위엄 있는 천재", "습작", "초상화"],
      ["study-discovering-genius", "Study - Discovering Genius", "천재의 발견", "습작", "초상화"],
      ["study-eghod-the-great", "Study - Eghod the Great", "위대한 에고드", "습작", "초상화"],
      ["study-emptiness", "Study - Emptiness", "공허", "습작", "초상화"],
      ["study-gathering-genius", "Study - Gathering Genius", "천재의 집결", "습작", "초상화"],
      ["study-marnis-room", "Study - Marni's Room", "마르니의 방", "습작", "초상화"],
      ["study-saint-grein", "Study - Saint Grein", "성 그레인", "습작", "초상화"],
      ["study-blessed-queen", "Study - The Blessed Queen", "축복받은 여왕", "습작", "초상화"]
    ].map(([slug, english, titleKo, grade, subcategory]) => ({
      id: `crimson-painting-${slug}`, gameId: "crimson-desert", categoryId: "crimson-paintings", subcategory,
      name: `명화 · ${grade} ${titleKo}`, description: `${english} · ${subcategory} 작품의 ${grade} 등급 수집 기록입니다.`,
      acquisition: { location: "개별 획득 위치 확인 필요", mission: "그림 수집", guide: "대저택·상인·파견 임무 등에서 그림을 얻을 수 있습니다. 개별 작품의 위치 정보가 확인되지 않아 정확한 장소는 추가 확인이 필요합니다." },
      keywords: [english, titleKo, grade, subcategory, "그림 수집", "Crimson Desert"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })),
    ...[
      ["red", "빨강", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["violet", "바이올렛", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["purple", "보라", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["blue", "파랑", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["sky-blue", "하늘색", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["teal", "청록", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["green", "초록", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["spring-green", "연두", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["yellow", "노랑", ["Bright", "Rich", "", "Dark", "Deep"]],
      ["orange", "주황", ["Bright", "Rich", "", "Dark", "Deep"]]
    ].flatMap(([slug, hueKo, shades]) => shades.map((shade, i) => {
      const shadeKo = ["밝은", "진한", "기본", "어두운", "깊은"][i];
      const englishHue = { red: "Red", violet: "Violet", purple: "Purple", blue: "Blue", "sky-blue": "Sky Blue", teal: "Teal", green: "Green", "spring-green": "Spring Green", yellow: "Yellow", orange: "Orange" }[slug];
      const english = `${shade ? `${shade} ` : ""}${englishHue} Dye`;
      return {
        id: `crimson-dye-${slug}-${i + 1}`, gameId: "crimson-desert", categoryId: "crimson-dyes", subcategory: `${hueKo} 계열`, name: `${shadeKo} ${hueKo} 염료`,
        description: `${english} · 장비와 복장에 색을 입히는 염료입니다.`,
        acquisition: { location: "제작 가마솥·염색공 상점", mission: "염료 제작 또는 구매", guide: "연금 가마솥에서 약초와 딱정벌레 재료로 제작하거나 염색공에게서 구입하세요. 색상별 재료 조합과 상점 재고는 다를 수 있습니다." },
        keywords: [english, `${hueKo} 염료`, shadeKo, "염색", "가마솥", "수집품"], rarity: "common", art: "assets/sprites/no-image-256.png"
      };
    })),
    ...[
      ["pure-white", "순백색"], ["bright-grey", "밝은 회색"], ["silver-grey", "은회색"], ["medium-grey", "중간 회색"], ["grey", "회색"],
      ["shadow-grey", "그림자 회색"], ["cloud-grey", "구름 회색"], ["deep-grey", "짙은 회색"], ["dark-grey", "어두운 회색"], ["black", "검정"]
    ].map(([slug, nameKo], i) => {
      const englishNames = ["Pure White Dye", "Bright Grey Dye", "Silver Grey Dye", "Medium Grey Dye", "Grey Dye", "Shadow Grey Dye", "Cloud Grey Dye", "Deep Grey Dye", "Dark Grey Dye", "Black Dye"];
      const english = englishNames[i];
      return {
        id: `crimson-dye-${slug}`, gameId: "crimson-desert", categoryId: "crimson-dyes", subcategory: "무채색 계열", name: `${nameKo} 염료`,
        description: `${english} · 장비와 복장에 색을 입히는 염료입니다.`,
        acquisition: { location: "제작 가마솥·염색공 상점", mission: "염료 제작 또는 구매", guide: "연금 가마솥에서 약초와 딱정벌레 재료로 제작하거나 염색공에게서 구입하세요. 색상별 재료 조합과 상점 재고는 다를 수 있습니다." },
        keywords: [english, `${nameKo} 염료`, "염색", "가마솥", "수집품"], rarity: "common", art: "assets/sprites/no-image-256.png"
      };
    }),
    {
      id: "crimson-small-tool-bernor-pickaxe", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "베르노르의 곡괭이", description: "Bernor’s Pickaxe · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Bernor’s Pickaxe", "베르노르의 곡괭이", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-broom", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "빗자루", description: "Broom · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Broom", "빗자루", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-field-sprayer", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "밭 분무기", description: "Field Sprayer · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Field Sprayer", "밭 분무기", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-fine-fishing-rod", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "고급 낚싯대", description: "Fine Fishing Rod · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Fine Fishing Rod", "고급 낚싯대", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-fine-logging-axe", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "고급 벌목 도끼", description: "Fine Logging Axe · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Fine Logging Axe", "고급 벌목 도끼", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-fine-pickaxe", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "고급 곡괭이", description: "Fine Pickaxe · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Fine Pickaxe", "고급 곡괭이", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-fishing-rod", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "낚싯대", description: "Fishing Rod · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Fishing Rod", "낚싯대", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-logging-axe", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "벌목 도끼", description: "Logging Axe · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Logging Axe", "벌목 도끼", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-mallet", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "망치", description: "Mallet · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Mallet", "망치", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-olvalds-logging-axe", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "올발드의 벌목 도끼", description: "Olvald’s Logging Axe · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Olvald’s Logging Axe", "올발드의 벌목 도끼", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-pickaxe", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "곡괭이", description: "Pickaxe · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Pickaxe", "곡괭이", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-pororin-fishing-rod", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "포로린 낚싯대", description: "Pororin Fishing Rod · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Pororin Fishing Rod", "포로린 낚싯대", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-shovel", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "삽", description: "Shovel · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Shovel", "삽", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-the-claw", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "갈퀴", description: "The Claw · 파이웰에서 발견할 수 있는 소형 도구 수집품입니다.",
      acquisition: { location: "필드·상자·상점 등 개별 위치 확인 필요", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["The Claw", "갈퀴", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-algae-seaweed", gameId: "crimson-desert", categoryId: "crimson-marine-algae", subcategory: "해양 조류",
      name: "해초", description: "얕은 해안의 바위와 암석 지대에서 채집할 수 있는 가는 잎과 줄기를 가진 해조류입니다.",
      acquisition: { location: "파이웰 해안 및 바닷가", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Seaweed", "해초", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-algae-red-sea-algae", gameId: "crimson-desert", categoryId: "crimson-marine-algae", subcategory: "해양 조류",
      name: "홍조류", description: "따뜻하고 얕은 자갈 바닥에서 자라는 면발 모양의 해조류입니다. 한겨울의 혹한기를 제외한 계절에 해안에서 찾을 수 있습니다.",
      acquisition: { location: "파이웰 해안 및 바닷가", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Red Sea Algae", "홍조류", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-marine-algae-laminaria", gameId: "crimson-desert", categoryId: "crimson-marine-algae", subcategory: "해양 조류",
      name: "다시마", description: "파도가 거센 깊은 해안이나 물살이 지나는 바위틈에서 채집할 수 있는 넓은 잎의 해조류입니다.",
      acquisition: { location: "파이웰 해안 및 바닷가", mission: "수집품 발견", guide: "기록된 분류의 수집품입니다. 정확한 개별 좌표는 게임 내 수집 기록과 지도에서 확인해 주세요." },
      keywords: ["Laminaria", "다시마", "수집품", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-century-treasure-chalice-of-moondrop", gameId: "crimson-desert", categoryId: "crimson-century-treasures", subcategory: "세기의 보물",
      name: "달방울 성배", description: "Chalice of Moondrop · 희귀한 장식 보물 수집품입니다.",
      acquisition: { location: "개별 획득 장소 확인 필요", mission: "세기의 보물 수집", guide: "세기의 보물로 분류된 수집 지식입니다. 정확한 획득 장소는 개별 지도 기록을 확인해 주세요." },
      keywords: ["Chalice of Moondrop", "달방울 성배", "세기의 보물", "붉은사막"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-century-treasure-dawnstill-dolphin-statue", gameId: "crimson-desert", categoryId: "crimson-century-treasures", subcategory: "세기의 보물",
      name: "새벽빛 돌고래상", description: "Dawnstill Dolphin Statue · 희귀한 장식 보물 수집품입니다.",
      acquisition: { location: "개별 획득 장소 확인 필요", mission: "세기의 보물 수집", guide: "세기의 보물로 분류된 수집 지식입니다. 정확한 획득 장소는 개별 지도 기록을 확인해 주세요." },
      keywords: ["Dawnstill Dolphin Statue", "새벽빛 돌고래상", "세기의 보물", "붉은사막"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-century-treasure-faded-past-blue-whale-statue", gameId: "crimson-desert", categoryId: "crimson-century-treasures", subcategory: "세기의 보물",
      name: "희미한 과거의 푸른 고래상", description: "Faded Past Blue Whale Statue · 희귀한 장식 보물 수집품입니다.",
      acquisition: { location: "개별 획득 장소 확인 필요", mission: "세기의 보물 수집", guide: "세기의 보물로 분류된 수집 지식입니다. 정확한 획득 장소는 개별 지도 기록을 확인해 주세요." },
      keywords: ["Faded Past Blue Whale Statue", "희미한 과거의 푸른 고래상", "세기의 보물", "붉은사막"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-century-treasure-kinetic-legendary-fisherman-of-time", gameId: "crimson-desert", categoryId: "crimson-century-treasures", subcategory: "세기의 보물",
      name: "움직이는 전설의 시간 낚시꾼", description: "Kinetic Legendary Fisherman of Time · 희귀한 장식 보물 수집품입니다.",
      acquisition: { location: "개별 획득 장소 확인 필요", mission: "세기의 보물 수집", guide: "세기의 보물로 분류된 수집 지식입니다. 정확한 획득 장소는 개별 지도 기록을 확인해 주세요." },
      keywords: ["Kinetic Legendary Fisherman of Time", "움직이는 전설의 시간 낚시꾼", "세기의 보물", "붉은사막"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-century-treasure-moonlit-frost-unicorn-statue", gameId: "crimson-desert", categoryId: "crimson-century-treasures", subcategory: "세기의 보물",
      name: "달빛 서리 유니콘상", description: "Moonlit Frost Unicorn Statue · 희귀한 장식 보물 수집품입니다.",
      acquisition: { location: "개별 획득 장소 확인 필요", mission: "세기의 보물 수집", guide: "세기의 보물로 분류된 수집 지식입니다. 정확한 획득 장소는 개별 지도 기록을 확인해 주세요." },
      keywords: ["Moonlit Frost Unicorn Statue", "달빛 서리 유니콘상", "세기의 보물", "붉은사막"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-century-treasure-noonday-radiance-dolphin-statue", gameId: "crimson-desert", categoryId: "crimson-century-treasures", subcategory: "세기의 보물",
      name: "한낮의 광휘 돌고래상", description: "Noonday Radiance Dolphin Statue · 희귀한 장식 보물 수집품입니다.",
      acquisition: { location: "개별 획득 장소 확인 필요", mission: "세기의 보물 수집", guide: "세기의 보물로 분류된 수집 지식입니다. 정확한 획득 장소는 개별 지도 기록을 확인해 주세요." },
      keywords: ["Noonday Radiance Dolphin Statue", "한낮의 광휘 돌고래상", "세기의 보물", "붉은사막"], rarity: "legendary", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-a-trophy-spear-duel", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "A Trophy - Spear Duel", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["A Trophy - Spear Duel", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-artisan-s-metal-goblet", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Artisan's Metal Goblet", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Artisan's Metal Goblet", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-blue-dragon-scale-decorative-stone", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Blue Dragon Scale Decorative Stone", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Blue Dragon Scale Decorative Stone", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-blue-glazed-container", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Blue-Glazed Container", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Blue-Glazed Container", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-bread-plate", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Bread Plate", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Bread Plate", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-brown-dress-doll", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Brown Dress Doll", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Brown Dress Doll", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-brown-two-handled-jar", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Brown Two-Handled Jar", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Brown Two-Handled Jar", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-candle", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Candle", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Candle", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-ceramic-bowl", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Ceramic Bowl", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Ceramic Bowl", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-ceramic-container", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Ceramic Container", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Ceramic Container", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-ceramic-jar", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Ceramic Jar", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Ceramic Jar", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-ceramic-water-pot", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Ceramic Water Pot", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Ceramic Water Pot", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-cylindrical-jar", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Cylindrical Jar", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Cylindrical Jar", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-damaged-bowl", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Damaged Bowl", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Damaged Bowl", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-deep-bowl", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Deep Bowl", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Deep Bowl", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-doll", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Doll", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Doll", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-doll-wearing-brown-bonnet", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Doll wearing Brown Bonnet", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Doll wearing Brown Bonnet", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-five-candle-candelabra", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Five-Candle Candelabra", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Five-Candle Candelabra", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-flower-basket", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Flower Basket", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Flower Basket", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-glazed-bowl", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Glazed Bowl", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Glazed Bowl", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-grain-bowl", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Grain Bowl", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Grain Bowl", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-grain-jar", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Grain Jar", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Grain Jar", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-icy-white-glass-lamp", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Icy White Glass Lamp", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Icy White Glass Lamp", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-icy-white-watchtower-glass-lamp", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Icy White Watchtower Glass Lamp", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Icy White Watchtower Glass Lamp", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-iron-pot", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Iron Pot", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Iron Pot", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-kinetic-art-counterweight", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Kinetic Art - Counterweight", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Kinetic Art - Counterweight", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-lamp", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Lamp", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Lamp", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-lilac-pavilion-glass-lamp", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Lilac Pavilion Glass Lamp", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Lilac Pavilion Glass Lamp", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-lilac-watchtower-glass-lamp", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Lilac Watchtower Glass Lamp", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Lilac Watchtower Glass Lamp", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-liquor-bottle", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Liquor Bottle", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Liquor Bottle", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-long-white-water-bottle", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Long White Water Bottle", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Long White Water Bottle", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-metal-bowl", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Metal Bowl", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Metal Bowl", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-metal-ware", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Metal Ware", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Metal Ware", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-ocher-jar", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Ocher Jar", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Ocher Jar", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-plain-candle", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Plain Candle", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Plain Candle", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-portable-wooden-container", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Portable Wooden Container", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Portable Wooden Container", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-pot", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Pot", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Pot", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-red-one-handled-jar", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Red One-Handled Jar", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Red One-Handled Jar", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-simple-dress-doll", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Simple Dress Doll", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Simple Dress Doll", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-stacked-glazed-bowls", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Stacked Glazed Bowls", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Stacked Glazed Bowls", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-storage-bowl", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Storage Bowl", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Storage Bowl", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-three-candle-candelabra", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Three-Candle Candelabra", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Three-Candle Candelabra", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-twilight-glass-lamp", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Twilight Glass Lamp", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Twilight Glass Lamp", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-twilight-watchtower-glass-lamp", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Twilight Watchtower Glass Lamp", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Twilight Watchtower Glass Lamp", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-twin-candles", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "장식품",
      name: "Twin Candles", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Twin Candles", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-water-pot", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Water Pot", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Water Pot", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-waterskin", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Waterskin", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Waterskin", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-weapons-box", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Weapons Box", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Weapons Box", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-white-jar-shaped-water-bottle", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "White Jar-Shaped Water Bottle", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["White Jar-Shaped Water Bottle", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-white-handled-water-bottle", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "White-Handled Water Bottle", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["White-Handled Water Bottle", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-wide-mouthed-water-bottle", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Wide-Mouthed Water Bottle", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Wide-Mouthed Water Bottle", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-wooden-beaker", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Wooden Beaker", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Wooden Beaker", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-wooden-container", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Wooden Container", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Wooden Container", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-wooden-mug", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Wooden Mug", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Wooden Mug", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-home-collectible-wooden-plate", gameId: "crimson-desert", categoryId: "crimson-household-collectibles", subcategory: "용기·식기",
      name: "Wooden Plate", description: "파이웰에서 발견할 수 있는 생활 장식 수집품입니다. 거점 장식이나 선물로 활용할 수 있습니다.",
      acquisition: { location: "마을·거점의 배치물 또는 상점", mission: "생활 장식 수집", guide: "마을과 거점에서 상호작용 가능한 물건을 살펴보거나 보급품 상점의 판매 목록을 확인하세요. 개별 위치는 확인이 더 필요합니다." },
      keywords: ["Wooden Plate", "생활 수집품", "장식", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-hoe", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "괭이", description: "괭이 · 생활 기술에 사용하는 소형 도구입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["괭이", "붉은사막", "수집품", "생활 도구"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-large-farming-scythe", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "대형 농사용 낫", description: "대형 농사용 낫 · 생활 기술에 사용하는 소형 도구입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["대형 농사용 낫", "붉은사막", "수집품", "생활 도구"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-pitchfork", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "쇠스랑", description: "쇠스랑 · 생활 기술에 사용하는 소형 도구입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["쇠스랑", "붉은사막", "수집품", "생활 도구"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-wooden-pitchfork", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "나무 쇠스랑", description: "나무 쇠스랑 · 생활 기술에 사용하는 소형 도구입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["나무 쇠스랑", "붉은사막", "수집품", "생활 도구"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-wooden-rake", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "나무 갈퀴", description: "나무 갈퀴 · 생활 기술에 사용하는 소형 도구입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["나무 갈퀴", "붉은사막", "수집품", "생활 도구"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-containers-glass-container", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Glass Container", description: "Glass Container · 재료와 용도에 따라 제작된 용기 수집품입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Glass Container", "붉은사막", "수집품", "용기·식기"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-containers-metal-water-bottle", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Metal Water Bottle", description: "Metal Water Bottle · 재료와 용도에 따라 제작된 용기 수집품입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Metal Water Bottle", "붉은사막", "수집품", "용기·식기"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-containers-stone-mortar-bowl", gameId: "crimson-desert", categoryId: "crimson-containers", subcategory: "용기·식기",
      name: "Stone Mortar Bowl", description: "Stone Mortar Bowl · 재료와 용도에 따라 제작된 용기 수집품입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Stone Mortar Bowl", "붉은사막", "수집품", "용기·식기"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-glass-art", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Glass Art", description: "Glass Art · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Glass Art", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-statue", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Statue", description: "Statue · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Statue", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-kinetic-art", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Kinetic Art", description: "Kinetic Art · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Kinetic Art", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-carpet", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Carpet", description: "Carpet · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Carpet", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-decorative-stone", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Decorative Stone", description: "Decorative Stone · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Decorative Stone", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-bismuth-ornament", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Bismuth Ornament", description: "Bismuth Ornament · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Bismuth Ornament", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-flower-pot", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Flower Pot", description: "Flower Pot · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Flower Pot", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-hanging-planter", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Hanging Planter", description: "Hanging Planter · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Hanging Planter", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-starcluster-light", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Starcluster Light", description: "Starcluster Light · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Starcluster Light", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-streetlight", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Streetlight", description: "Streetlight · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Streetlight", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-brazier", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Brazier", description: "Brazier · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Brazier", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-box", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Box", description: "Box · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Box", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-junk", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Junk", description: "Junk · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Junk", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-trophy", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Trophy", description: "Trophy · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Trophy", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-fountain", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Fountain", description: "Fountain · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Fountain", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-cat-watchtower", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Cat Watchtower", description: "Cat Watchtower · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Cat Watchtower", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-cat-wheel", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Cat Wheel", description: "Cat Wheel · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Cat Wheel", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-puppy-cushion", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Puppy Cushion", description: "Puppy Cushion · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Puppy Cushion", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-ornaments-clanging-mischievous-monkey", gameId: "crimson-desert", categoryId: "crimson-ornaments", subcategory: "장식품",
      name: "Clanging Mischievous Monkey", description: "Clanging Mischievous Monkey · 거점과 집을 꾸미는 장식품 수집 지식입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "해당 분류의 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Clanging Mischievous Monkey", "붉은사막", "수집품", "장식품"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-small-tool-rake", gameId: "crimson-desert", categoryId: "crimson-small-tools", subcategory: "생활 도구",
      name: "정원 갈퀴 (Rake)", description: "Rake · 흙을 고르고 정리하는 생활 도구입니다.",
      acquisition: { location: "파이웰 마을·거점 또는 상점", mission: "수집품 발견", guide: "작은 도구로 분류된 수집 기록입니다. 개별 획득 위치는 지도와 게임 내 기록에서 확인해 주세요." },
      keywords: ["Rake", "정원 갈퀴", "수집품", "생활 도구"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-installable-portable-wooden-toilet", gameId: "crimson-desert", categoryId: "crimson-installables", subcategory: "주택 설치물",
      name: "휴대용 나무 화장실", description: "주택 배치 모드에서 설치할 수 있는 휴대형 목재 화장실입니다.",
      acquisition: { location: "주택 배치·시설 메뉴", mission: "업데이트 2.06.00 · 주택 배치", guide: "업데이트 2.06.00에서 주택 설치물로 배치할 수 있도록 변경되었습니다. 개별 해금·구매 조건은 게임 내 설치물 도감을 확인해 주세요." },
      keywords: ["Portable Wooden Toilet", "휴대용 나무 화장실", "주택", "설치물", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-installable-supply-storage", gameId: "crimson-desert", categoryId: "crimson-installables", subcategory: "주택 설치물",
      name: "보급품 보관소", description: "주택 배치 모드에서 설치할 수 있는 보급품 보관 시설입니다.",
      acquisition: { location: "주택 배치·시설 메뉴", mission: "업데이트 2.06.00 · 주택 배치", guide: "업데이트 2.06.00에서 주택 설치물로 배치할 수 있도록 변경되었습니다. 개별 해금·구매 조건은 게임 내 설치물 도감을 확인해 주세요." },
      keywords: ["Supply Storage", "보급품 보관소", "주택", "설치물", "붉은사막"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-life-giant-abalone", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "대왕 전복", description: "깊은 바다 암초에 서식하는 대형 전복 지식입니다. (Giant Abalone)",
      acquisition: { location: "대해 해저 및 해안, 개별 좌표 확인 필요", mission: "수생 생물 지식 발견", guide: "해저를 탐색해 해당 생물을 찾으세요. 성게알은 가시 성게에 ATAG 레이저를 사용해 채취할 수 있습니다. 종별 좌표는 지도에서 추가 확인이 필요합니다." },
      keywords: ["Giant Abalone","대왕 전복","해양 생물","대해","수집 지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-life-giant-conch", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "대왕 소라", description: "깊은 바다에서 발견되는 대형 소라 지식입니다. (Giant Conch)",
      acquisition: { location: "대해 해저 및 해안, 개별 좌표 확인 필요", mission: "수생 생물 지식 발견", guide: "해저를 탐색해 해당 생물을 찾으세요. 성게알은 가시 성게에 ATAG 레이저를 사용해 채취할 수 있습니다. 종별 좌표는 지도에서 추가 확인이 필요합니다." },
      keywords: ["Giant Conch","대왕 소라","해양 생물","대해","수집 지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-life-giant-starfish", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "대왕 불가사리", description: "해저에서 발견되는 거대한 불가사리 지식입니다. (Giant Starfish)",
      acquisition: { location: "대해 해저 및 해안, 개별 좌표 확인 필요", mission: "수생 생물 지식 발견", guide: "해저를 탐색해 해당 생물을 찾으세요. 성게알은 가시 성게에 ATAG 레이저를 사용해 채취할 수 있습니다. 종별 좌표는 지도에서 추가 확인이 필요합니다." },
      keywords: ["Giant Starfish","대왕 불가사리","해양 생물","대해","수집 지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-life-giant-pen-shell", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "대왕 키조개", description: "해저에 서식하는 대형 키조개 지식입니다. (Giant Pen Shell)",
      acquisition: { location: "대해 해저 및 해안, 개별 좌표 확인 필요", mission: "수생 생물 지식 발견", guide: "해저를 탐색해 해당 생물을 찾으세요. 성게알은 가시 성게에 ATAG 레이저를 사용해 채취할 수 있습니다. 종별 좌표는 지도에서 추가 확인이 필요합니다." },
      keywords: ["Giant Pen Shell","대왕 키조개","해양 생물","대해","수집 지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-life-giant-sea-cucumber", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "대왕 해삼", description: "바다 밑바닥에서 발견되는 대형 해삼 지식입니다. (Giant Sea Cucumber)",
      acquisition: { location: "대해 해저 및 해안, 개별 좌표 확인 필요", mission: "수생 생물 지식 발견", guide: "해저를 탐색해 해당 생물을 찾으세요. 성게알은 가시 성게에 ATAG 레이저를 사용해 채취할 수 있습니다. 종별 좌표는 지도에서 추가 확인이 필요합니다." },
      keywords: ["Giant Sea Cucumber","대왕 해삼","해양 생물","대해","수집 지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-life-giant-sea-pineapple", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "대왕 멍게", description: "해저에 서식하는 대형 멍게 지식입니다. (Giant Sea Pineapple)",
      acquisition: { location: "대해 해저 및 해안, 개별 좌표 확인 필요", mission: "수생 생물 지식 발견", guide: "해저를 탐색해 해당 생물을 찾으세요. 성게알은 가시 성게에 ATAG 레이저를 사용해 채취할 수 있습니다. 종별 좌표는 지도에서 추가 확인이 필요합니다." },
      keywords: ["Giant Sea Pineapple","대왕 멍게","해양 생물","대해","수집 지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-life-giant-stalked-sea-squirt", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "대왕 자루멍게", description: "깊은 바다 바위에 붙어 자라는 대형 자루멍게 지식입니다. (Giant Stalked Sea Squirt)",
      acquisition: { location: "대해 해저 및 해안, 개별 좌표 확인 필요", mission: "수생 생물 지식 발견", guide: "해저를 탐색해 해당 생물을 찾으세요. 성게알은 가시 성게에 ATAG 레이저를 사용해 채취할 수 있습니다. 종별 좌표는 지도에서 추가 확인이 필요합니다." },
      keywords: ["Giant Stalked Sea Squirt","대왕 자루멍게","해양 생물","대해","수집 지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-life-sea-urchin-roe", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "성게알", description: "성게를 채취해 얻는 해양 생물 지식입니다. (Sea Urchin Roe)",
      acquisition: { location: "대해 해저 및 해안, 개별 좌표 확인 필요", mission: "수생 생물 지식 발견", guide: "해저를 탐색해 해당 생물을 찾으세요. 성게알은 가시 성게에 ATAG 레이저를 사용해 채취할 수 있습니다. 종별 좌표는 지도에서 추가 확인이 필요합니다." },
      keywords: ["Sea Urchin Roe","성게알","해양 생물","대해","수집 지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-animal-sighting-stoneduck", gameId: "crimson-desert", categoryId: "crimson-animal-sightings", subcategory: "위장 생물",
      name: "돌오리 (Stoneduck)", description: "오큘라섬 호수 위에 떠다니는 돌오리형 생물 지식입니다.",
      acquisition: { location: "오큘라섬 내륙 호수", mission: "위장 생물 지식 발견", guide: "호수 위에 떠 있는 오리 무리를 찾아 지식을 획득하세요. 2.06.00 이후 확인된 항목입니다." },
      keywords: ["Stoneduck","돌오리","오큘라섬","위장 생물","2.06.00"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-animal-sighting-branch-bird", gameId: "crimson-desert", categoryId: "crimson-animal-sightings", subcategory: "위장 생물",
      name: "가지새 (Branch Bird)", description: "나뭇가지처럼 보이는 새 지식입니다.",
      acquisition: { location: "오큘라섬 서쪽 내륙 호수", mission: "위장 생물 지식 발견", guide: "호수 서쪽의 나뭇가지처럼 보이는 새를 찾아 무기로 공격해 지식을 획득하세요. 2.06.00 이후 확인된 항목입니다." },
      keywords: ["Branch Bird","가지새","오큘라섬","위장 생물","2.06.00"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-manual-rusted-pillars", gameId: "crimson-desert", categoryId: "crimson-building-manuals", subcategory: "건축 설계도",
      name: "붉은 황무지의 녹슨 기둥", description: "건축 설계도 지식입니다. (Crimson Wasteland’s Rusted Pillars)",
      acquisition: { location: "헬마라 북쪽 타슈칼프 인근 감옥", mission: "건축·제작 설계도 수집", guide: "헬마라 정면에서 접근해 왼쪽 지상층 감옥 안 바닥을 확인하세요." },
      keywords: ["Crimson Wasteland’s Rusted Pillars","붉은 황무지의 녹슨 기둥","건축 설계도","주택 건설","붉은사막"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-manual-high-nesting-birds", gameId: "crimson-desert", categoryId: "crimson-building-manuals", subcategory: "건축 설계도",
      name: "높은 둥지의 새들", description: "건축·장식 관련 설계도 지식입니다. (High-nesting Birds)",
      acquisition: { location: "화염기사 성 그레이메인 가구 상점", mission: "건축·제작 설계도 수집", guide: "화염기사 성의 그레이메인 가구 상점 재고를 확인하세요." },
      keywords: ["High-nesting Birds","높은 둥지의 새들","건축 설계도","주택 건설","붉은사막"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-manual-shade-on-the-sands", gameId: "crimson-desert", categoryId: "crimson-building-manuals", subcategory: "건축 설계도",
      name: "모래 위의 그늘", description: "건축·장식 관련 설계도 지식입니다. (Shade on the Sands)",
      acquisition: { location: "드레이크폴 성 그레이메인 가구 상점", mission: "건축·제작 설계도 수집", guide: "드레이크폴 성의 그레이메인 가구 상점 재고를 확인하세요." },
      keywords: ["Shade on the Sands","모래 위의 그늘","건축 설계도","주택 건설","붉은사막"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-record-demeniss-by-demeniss", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name: "데메니스가 본 데메니스", description: "데메니스 지역의 기록물입니다. (Demeniss by Demeniss)",
      acquisition: { location: "다미안느 DLC 후반 임무 구역 · 정확한 위치 확인 필요", mission: "기록물 획득", guide: "관련 임무 구역에서 문서와 게시물을 살펴보세요. 일부 기록은 다미안느 DLC 진행 순서에 따라 놓칠 수 있다는 보고가 있습니다." },
      keywords: ["Demeniss by Demeniss","데메니스가 본 데메니스","기록물","문서","붉은사막"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-record-we-forge-tomorrow", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name: "우리는 내일을 벼린다", description: "시민의회 관련 기록물입니다. (We Forge Tomorrow)",
      acquisition: { location: "다미안느 DLC 임무 구역 · 정확한 위치 확인 필요", mission: "기록물 획득", guide: "관련 임무 구역에서 문서와 게시물을 살펴보세요. 일부 기록은 다미안느 DLC 진행 순서에 따라 놓칠 수 있다는 보고가 있습니다." },
      keywords: ["We Forge Tomorrow","우리는 내일을 벼린다","기록물","문서","붉은사막"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-record-citizens-assembly-notice", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name: "시민의회 대표 모집 공고", description: "시민의회 대표를 모집하는 공고입니다. (Notice: Representatives Wanted for the Citizens’ Assembly)",
      acquisition: { location: "다미안느 DLC 임무 구역 · 정확한 위치 확인 필요", mission: "기록물 획득", guide: "관련 임무 구역에서 문서와 게시물을 살펴보세요. 일부 기록은 다미안느 DLC 진행 순서에 따라 놓칠 수 있다는 보고가 있습니다." },
      keywords: ["Notice: Representatives Wanted for the Citizens’ Assembly","시민의회 대표 모집 공고","기록물","문서","붉은사막"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-record-manor-fire-investigation-report", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name: "저택 화재 조사 보고서", description: "저택 화재 사건의 조사 기록입니다. (Manor Fire Investigation Report)",
      acquisition: { location: "다미안느 임무 진행 후 · 개별 위치 확인 필요", mission: "기록물 획득", guide: "관련 임무 구역에서 문서와 게시물을 살펴보세요. 일부 기록은 다미안느 DLC 진행 순서에 따라 놓칠 수 있다는 보고가 있습니다." },
      keywords: ["Manor Fire Investigation Report","저택 화재 조사 보고서","기록물","문서","붉은사막"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-keepsake-childs-boots", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품·기록물",
      name: "아이의 장화", description: "설산에 바쳐진 아이의 작은 장화입니다. 안에는 부모가 마지막 작별 인사로 넣어 둔 말라 부서진 들꽃이 남아 있습니다. (Child’s Boots)",
      acquisition: { location: "설산 지역 · 정확한 획득 지점 확인 필요", mission: "자유 탐험 · 기념품 수집", guide: "게임 데이터베이스에는 아이템과 설정이 확인되지만 공개된 출처에서는 구체적인 위치를 표시하지 않습니다. 설산 주변의 상자와 조사 지점을 확인하세요." },
      keywords: ["Child’s Boots", "아이의 장화", "설산", "들꽃", "기념품", "수집함"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-keepsake-mobile-chocolate-workshop-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name: "이동식 초콜릿 공방 연구 일지", description: "기어멜트 제과 공방 팩의 연구 기록입니다. (Mobile Chocolate Workshop Research Journal)",
      acquisition: { location: "데메니스 · 기어멜트 제과 공방 작업대", mission: "초콜릿 공장 재가동", guide: "공장 재가동 임무 중 분쇄기 통로의 기계를 수리한 뒤, 작업대 위의 연구 일지를 조사해 획득하세요." },
      keywords: ["Mobile Chocolate Workshop Research Journal", "이동식 초콜릿 공방", "기어멜트 제과 공방", "초콜릿 공장 재가동", "연구 일지"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    ...[
      ["lioncrest-1", "그레이메인 현상수배 공고 · 라이언크레스트 저택 1", "라이언크레스트 저택 · 세부 위치 미확인"],
      ["lioncrest-2", "그레이메인 현상수배 공고 · 라이언크레스트 저택 2", "라이언크레스트 저택 · 세부 위치 미확인"],
      ["lioncrest-3", "그레이메인 현상수배 공고 · 라이언크레스트 저택 3", "라이언크레스트 저택 · 세부 위치 미확인"],
      ["lioncrest-4", "그레이메인 현상수배 공고 · 라이언크레스트 저택 4", "라이언크레스트 저택 · 세부 위치 미확인"],
      ["kliff", "그레이메인 현상수배 공고 · 클리프", "클리프 공고 · 획득 장소 확인 필요"],
      ["oongka", "그레이메인 현상수배 공고 · 웅카", "웅카 공고 · 획득 장소 확인 필요"]
    ].map(([slug, name, location]) => ({
      id: `crimson-keepsake-greymanes-bounty-notice-${slug}`, gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name, description: `수집함에 별도 기록되는 그레이메인 현상수배 공고입니다. (The Greymanes’ Bounty Notice · ${slug})`,
      acquisition: { location, mission: "자유 탐험 · 그레이메인 기록 수집", guide: "수집함 제보에 따르면 동일 이름의 공고가 총 6개이며 저택 공고 4개, 클리프·웅카 공고 각 1개입니다. 클리프와 웅카 공고의 정확한 획득 지점은 추가 확인이 필요합니다." },
      keywords: ["The Greymanes’ Bounty Notice", "그레이메인 현상수배 공고", "라이언크레스트 저택", "클리프", "웅카", "수집함"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    })),
    {
      id: "crimson-residence-old-house-beyond-sea-fog", gameId: "crimson-desert", categoryId: "crimson-residences", subcategory: "옛 집터",
      name: "바다 안개 너머의 옛집", description: "에스트라섬의 버려진 집터입니다. (Old House Beyond the Sea Fog)",
      acquisition: { location: "대해 · 에스트라섬", mission: "Homes of the Past · 섬 주거지 확장", guide: "섬을 탐험해 옛집터 지식을 등록하세요. 패치 2.06 이후 해당 주거지 건설 가능 여부가 수정됐으므로 게임 내 로스의 파견 목록에서 확인하세요." },
      keywords: ["Old House Beyond the Sea Fog", "에스트라섬", "옛집터", "Homes of the Past", "주거지"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-residence-seabreeze-old-house", gameId: "crimson-desert", categoryId: "crimson-residences", subcategory: "옛 집터",
      name: "바닷바람 옛집", description: "프라그마섬의 버려진 집터입니다. (Seabreeze Old House)",
      acquisition: { location: "대해 · 프라그마섬", mission: "Homes of the Past · 섬 주거지 확장", guide: "섬을 탐험해 옛집터 지식을 등록하세요. 패치 2.06 이후 해당 주거지 건설 가능 여부가 수정됐으므로 게임 내 로스의 파견 목록에서 확인하세요." },
      keywords: ["Seabreeze Old House", "프라그마섬", "옛집터", "Homes of the Past", "주거지"], rarity: "common", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-keepsake-razanui-warning-sign", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "기념품·기록물",
      name: "경고 표지판", description: "‘먹이 주는 시간에는 접근하지 마시오’라는 경고가 적힌 대해의 표지판입니다. 조사하면 지식이 등록됩니다. (Signpost)",
      acquisition: { location: "대해 · 라자누이섬 북동쪽 라자누이 뼈 둥지", mission: "자유 탐험 · 기념품 조사", guide: "라자누이 뼈 둥지의 원형 만 안쪽, 거대한 뼈가 둘러싼 둥지 중앙 부근에서 표지판을 찾아 조사하세요." },
      keywords: ["Signpost", "경고 표지판", "라자누이 뼈 둥지", "라자누이섬", "대해", "기념품", "지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-keepsake-kidnapped-engineers-journal", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name: "납치된 기술자의 일지", description: "붉은 황무지에서 납치된 기술자가 남긴 비밀 일지입니다. (Kidnapped Engineer’s Journal)",
      acquisition: { location: "붉은 황무지의 습격자 거점 · 정확한 상자 위치 확인 필요", mission: "자유 탐험 · 문서 수집", guide: "주택 건설 메뉴의 힌트는 평화로운 지역 너머 황무지의 습격자들을 정리하면 기술자가 숨긴 비밀 기록을 찾을 수 있다고 안내합니다. 특정 상자 위치와 선행 조건은 제보가 일치하지 않아 게임 내 힌트를 따라 확인하세요." },
      keywords: ["Kidnapped Engineer’s Journal", "납치된 기술자의 일지", "붉은 황무지", "습격자", "비밀 일지", "수집함"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-keepsake-sightings-on-razanui-island", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name: "라자누이섬의 목격담", description: "라자누이섬에서 괴물을 목격했다는 익명의 선장이 남긴 경고 기록입니다. (Sightings on Razanui Island)",
      acquisition: { location: "대해 · 라자누이섬 · 정확한 획득 지점 확인 필요", mission: "자유 탐험 · 문서 수집", guide: "데이터베이스에서 책 아이템은 확인되지만 정확한 획득 장소는 공개 정보에서 특정되지 않았습니다. 섬의 채광지와 주변 선박·상자 조사 지점을 확인하세요." },
      keywords: ["Sightings on Razanui Island", "라자누이섬의 목격담", "라자누이섬", "대해", "괴물 목격", "선장 경고", "기념품"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-keepsake-slave-contract-nihail", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "문서·학술 기록",
      name: "니하일의 노예 계약서", description: "양도된 니하일이 자신의 신체에 대한 권리를 잃고, 양수인이 노동력과 생사 결정권을 갖는다고 명시한 계약서입니다. (Slave Contract)",
      acquisition: { location: "정확한 획득 지점 확인 필요", mission: "자유 탐험 · 지식 수집", guide: "지식 항목은 확인됐지만 현재 공개된 자료에서 획득 위치를 특정하지 못했습니다. 동일 이름의 아이템 지도 항목이 별도로 있다는 제보가 있어 좌표 확인 후 보완할 예정입니다." },
      keywords: ["Slave Contract", "노예 계약서", "니하일", "계약", "지식", "문서"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mural-leviakan-legend-1", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "벽화·석각 기록",
      name: "레비아칸 전설 벽화 1", description: "하늘의 사자가 남긴 유산과 이를 대대로 지키겠다는 맹세를 기록한 벽화입니다. (Leviakan Legend Mural)",
      acquisition: { location: "대해 · 정확한 벽화 위치 확인 필요", mission: "자유 탐험 · 벽화 지식 수집", guide: "레비아칸 전설 벽화는 서로 다른 본문을 가진 3개 지식 항목입니다. 이 항목의 정확한 동굴 위치는 아직 확인되지 않았습니다." },
      keywords: ["Leviakan Legend Mural", "레비아칸 전설 벽화", "레비아칸", "대해", "벽화", "지식"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mural-leviakan-legend-2", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "벽화·석각 기록",
      name: "레비아칸 전설 벽화 2", description: "하늘의 명을 받은 사자가 사악한 뱀을 바다 밑에 가두고, 마을 사람들이 축제를 열었다는 전승입니다. (Leviakan Legend Mural)",
      acquisition: { location: "대해 · 라자누이섬 · 은하수 동굴", mission: "자유 탐험 · 벽화 지식 수집", guide: "라자누이섬의 은하수 동굴(Milky Way Cavern)에서 벽화를 조사하세요. 동굴 내 정확한 조사 지점은 주변 벽면을 살펴 확인합니다." },
      keywords: ["Leviakan Legend Mural", "레비아칸 전설 벽화", "레비아칸", "라자누이섬", "은하수 동굴", "Milky Way Cavern", "벽화"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-mural-leviakan-legend-3", gameId: "crimson-desert", categoryId: "crimson-keepsakes", subcategory: "벽화·석각 기록",
      name: "레비아칸 전설 벽화 3", description: "거대한 뱀이 꼬리로 번개처럼 내리쳐 하늘과 땅을 갈라놓았고, 그 상처가 바다가 되었다는 재앙의 기록입니다. (Leviakan Legend Mural)",
      acquisition: { location: "대해 · 사모라섬 · 약탈자의 은닉 동굴", mission: "자유 탐험 · 벽화 지식 수집", guide: "사모라섬의 Plunder Stash Cave(약탈자의 은닉 동굴)에서 벽화를 조사하세요. 벽화 조사에는 ATAG 레이저가 필요하다는 플레이어 제보가 있습니다." },
      keywords: ["Leviakan Legend Mural", "레비아칸 전설 벽화", "레비아칸", "사모라섬", "약탈자의 은닉 동굴", "Plunder Stash Cave", "ATAG 레이저", "벽화"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    {
      id: "crimson-aquatic-scaly-foot-snail", gameId: "crimson-desert", categoryId: "crimson-aquatic-life", subcategory: "해양 생물",
      name: "비늘발 달팽이", description: "발을 덮은 단단한 비늘로 열수 분출공의 극한 환경에 적응한 심해 생물입니다. (Scaly-Foot Snail)",
      acquisition: { location: "대해 · 열수 분출공 해역 · 지도상 단일 출현 지점", mission: "수중 생태계 · 해양 생물 지식", guide: "열수 분출공 해역에서 발견되는 해양 생물입니다. 데이터베이스 지도에는 출현 지점이 1곳으로 등록되어 있으나, 좌표 정보는 게임 내 지도에서 확인하세요." },
      keywords: ["Scaly-Foot Snail", "비늘발 달팽이", "심해", "열수 분출공", "해양 생물", "수중 생태계"], rarity: "lore", art: "assets/sprites/no-image-256.png"
    },
    ...([
      ["major-fool", "광대 (The Fool)", "왓슨 · V의 아파트 바깥 벽", "Fool on the Hill", "V의 아파트 출입문 옆 벽화를 스캔하세요."],
      ["major-magician", "마법사 (The Magician)", "왓슨 · 리지스 바 인근 고가도로 기둥", "Fool on the Hill", "리지스 바 건너편 고가도로 아래 기둥의 벽화를 스캔하세요."],
      ["major-high-priestess", "고위 여사제 (The High Priestess)", "헤이우드 · 비스타 델 레이 아파트 건물", "수색과 파괴 · Fool on the Hill", "타케무라가 하나코를 만나는 아파트 건물 위층 벽화를 확인하세요."],
      ["major-emperor", "황제 (The Emperor)", "왓슨 · 콘페키 플라자 정문", "Fool on the Hill", "콘페키 플라자 정문 바깥 도로 표지판의 벽화를 스캔하세요."],
      ["major-hierophant", "교황 (The Hierophant)", "웨스트브룩 · 재팬타운 짧은 터널", "Fool on the Hill", "쓰레기 봉투가 쌓인 짧은 터널 옆 벽화를 스캔하세요."],
      ["major-lovers", "연인 (The Lovers)", "웨스트브룩 · 노스 오크 드라이브인 극장", "불타는 사랑 · Fool on the Hill", "드라이브인 극장 안쪽 벽화를 확인하세요. 퀘스트 진행 중 문이 열리며, 잠겨 있다면 컴퓨터의 암호 단서를 확인하세요."],
      ["major-chariot", "전차 (The Chariot)", "왓슨 · 톰스 다이너 인근 시장 골목", "Fool on the Hill", "톰스 다이너 근처 시장 골목 벽화를 스캔하세요."],
      ["major-empress", "여제 (The Empress)", "왓슨 · 애프터라이프 클럽 계단", "Fool on the Hill", "애프터라이프 입구로 내려가는 계단을 돌아 클럽 바깥쪽 벽을 살펴보세요."],
      ["major-world", "세계 (The World)", "왓슨 · 미스티 에소테리카 위 옥상", "Fool on the Hill", "미스티의 가게 위 옥상으로 엘리베이터를 타고 올라가 벽화를 스캔하세요."],
      ["major-wheel", "운명의 수레바퀴 (Wheel of Fortune)", "배드랜드 · 선셋 모텔", "Fool on the Hill", "선셋 모텔의 객실 103·104호 근처, 모텔 간판 아래쪽 벽화를 스캔하세요."],
      ["major-strength", "힘 (Strength)", "산토 도밍고 · 란초 코로나도", "Fool on the Hill", "란초 코로나도 내 작은 경비 건물 외벽의 벽화를 스캔하세요."],
      ["major-hanged-man", "매달린 사람 (The Hanged Man)", "왓슨 · 북부 유전 지대 송전탑", "Fool on the Hill", "북부 유전 지대의 물탑 옆면에 그려진 벽화를 스캔하세요."],
      ["major-death", "죽음 (Death)", "헤이우드 · 엠버스 식당 외벽", "Fool on the Hill", "엠버스 건물 바깥쪽 벽화를 스캔하세요."],
      ["major-temperance", "절제 (Temperance)", "웨스트브룩 · 노스 오크 납골당", "Fool on the Hill", "노스 오크 납골당 안에서 벽화를 찾아 스캔하세요."],
      ["major-tower", "탑 (The Tower)", "시티 센터 · 코포 플라자", "Fool on the Hill", "코포 플라자의 갤러리·공사 구역에 있는 벽화를 스캔하세요."],
      ["major-justice", "정의 (Justice)", "산토 도밍고 · 아로요 발전소", "Fool on the Hill", "아로요 발전소 구역의 컨테이너 외벽 벽화를 스캔하세요. 적대 구역일 수 있습니다."],
      ["major-hermit", "은둔자 (The Hermit)", "퍼시피카 · 보두 보이즈 예배당", "Fool on the Hill", "예배당 외벽에 그려진 벽화를 스캔하세요."],
      ["major-star", "별 (The Star)", "배드랜드 · 태양광 발전소", "Fool on the Hill", "남부 사막 태양광 발전소의 대형 안테나 아래 작은 건물 벽을 살펴보세요."],
      ["major-moon", "달 (The Moon)", "웨스트브룩 · 아라사카 저택 외벽", "Fool on the Hill", "노스 오크 아라사카 저택 바깥 담장의 늑대 그림 벽화를 스캔하세요."],
      ["major-sun", "태양 (The Sun)", "왓슨 · 리틀 차이나 도로변", "Fool on the Hill", "리틀 차이나 도로변 벽에 있는 벽화를 스캔하세요."],
      ["major-judgement", "심판 (Judgement)", "아라사카 타워 · 아담 스매셔 전투 구역", "최종 임무 · 엔딩 진행", "엔딩 최종 임무에서 아담 스매셔와 싸운 구역을 스캔해 발견합니다. 자유 탐험 수집 퀘스트 20장에는 포함되지 않습니다."],
      ["major-devil", "악마 (The Devil)", "아라사카 타워 · 루빅스 큐브 장면", "악마 엔딩 경로", "하나코와 협력하는 엔딩 경로에서 루빅스 큐브 장면을 확인하세요. 선택형 엔딩 관련 타로이며 자유 탐험 수집 퀘스트에는 포함되지 않습니다."],
      ["king-cups", "컵의 왕 (King of Cups)", "도그타운 북쪽 코스트뷰 · 경기장 주차장 입구", "Tomorrow Never Knows · 팬텀 리버티", "도그타운 주 출입구의 검문 구역, 경기장 주차장 인근 벽화를 스캔하세요."],
      ["king-pentacles", "오망성의 왕 (King of Pentacles)", "도그타운 롱쇼어 스택스 · 크레스 스트리트 은신처", "Tomorrow Never Knows · 팬텀 리버티", "마이어스 은신처가 있는 크레스 스트리트 건물 위층 벽화를 확인하세요."],
      ["king-wands", "지팡이의 왕 (King of Wands)", "도그타운 럭서 하이츠 · 트랜퀼 테라스 농구장", "Tomorrow Never Knows · 팬텀 리버티", "리드와 처음 만나는 농구 코트 벽화를 스캔하세요."],
      ["king-swords", "검의 왕 (King of Swords)", "도그타운 롱쇼어 스택스 · 더 모스 뒷문", "Tomorrow Never Knows · 팬텀 리버티", "더 모스(The Moth) 북동쪽 외벽, 뒷문 옆 벽화를 스캔하세요."],
      ["minor-queen-swords", "검의 여왕 (Queen of Swords)", "왓슨 · 카부키 · 주디 아파트 건물 뒤편", "You Tell Me · 업데이트 2.5", "차터 스트리트에 있는 주디 아파트 건물 뒤편 외벽을 스캔하세요."],
      ["minor-queen-pentacles", "오망성의 여왕 (Queen of Pentacles)", "웨스트브룩 · 노스 오크 · 케리 유로다인 저택", "You Tell Me · 업데이트 2.5", "케리 유로다인 저택의 바깥 벽화를 스캔하세요."],
      ["minor-page-swords", "검의 시종 (Page of Swords)", "웨스트브룩 · 재팬타운 · 메가빌딩 H8 12층 클라우즈", "You Tell Me · 업데이트 2.5", "클라우즈 층에서 엘리베이터 반대편 구석 벽화를 스캔하세요."],
      ["minor-page-pentacles", "오망성의 시종 (Page of Pentacles)", "시티 센터 · 다운타운 고속이동 지점 북쪽", "You Tell Me · 업데이트 2.5", "고속이동 지점에서 길 건너 북쪽, 주차장과 대형 광고판 옆 건물 모퉁이를 확인하세요."],
      ["minor-page-cups", "컵의 시종 (Page of Cups)", "헤이우드 · 글렌 · 처비 버팔로 바비큐 뒤편", "You Tell Me · 업데이트 2.5", "처비 버팔로 바비큐 입구 뒤쪽 외벽을 스캔하세요."],
      ["minor-queen-cups", "컵의 여왕 (Queen of Cups)", "배드랜드 · 트레일러 파크 · 리버 워드의 집", "You Tell Me · 업데이트 2.5", "트레일러 파크에 있는 리버 워드의 집 외벽 벽화를 스캔하세요."],
      ["minor-knight-pentacles", "오망성의 기사 (Knight of Pentacles)", "배드랜드 · 트레일러 파크 남쪽 고속도로 바위", "You Tell Me · 업데이트 2.5", "선셋 모텔에 닿기 전 주요 도로 옆 바위의 벽화를 확인하세요."],
      ["minor-queen-wands", "지팡이의 여왕 (Queen of Wands)", "배드랜드 · 로키 리지 버려진 집", "You Tell Me · 업데이트 2.5", "로키 리지 버려진 집의 차고 외벽을 스캔하세요."],
      ["minor-knight-cups", "컵의 기사 (Knight of Cups)", "배드랜드 · 에지우드 농장 본채", "You Tell Me · 업데이트 2.5", "에지우드 농장 본채 외벽의 벽화를 스캔하세요."],
      ["minor-knight-wands", "지팡이의 기사 (Knight of Wands)", "배드랜드 · 열차 관제소", "You Tell Me · 업데이트 2.5", "에지우드 농장 남동쪽 철로 위 관제탑 건물로 들어가 계단 벽을 확인하세요."],
      ["minor-page-wands", "지팡이의 시종 (Page of Wands)", "배드랜드 · 노마드 캠프 통신 건물", "You Tell Me · 업데이트 2.5", "노마드 캠프 통신 건물의 외벽 벽화를 스캔하세요."],
      ["minor-knight-swords", "검의 기사 (Knight of Swords)", "배드랜드 · 레이크 농장 호숫가 집", "You Tell Me · 업데이트 2.5", "레이크 농장의 작은 호숫가 집 외벽을 확인하세요."],
      ["reward-dreamcatcher", "미스티의 드림캐처", "왓슨 · 미스티 에소테리카 및 V의 아파트", "Fool on the Hill 보상", "기본 타로 그라피티 20장을 스캔한 뒤 미스티에게 보고하세요. 드림캐처는 V의 기본 아파트 침대 위 장식으로 놓입니다."],
      ["reward-tshirt-swords", "검 문양 그래픽 티셔츠", "왓슨 · 미스티 에소테리카", "You Tell Me 보상 선택", "마이너 아르카나 12장을 모은 뒤 미스티에게 검 문양을 고르면 받습니다. 보상 선택은 4종 중 1종입니다."],
      ["reward-tshirt-wands", "지팡이 문양 그래픽 티셔츠", "왓슨 · 미스티 에소테리카", "You Tell Me 보상 선택", "마이너 아르카나 12장을 모은 뒤 지팡이 문양을 고르면 받습니다. 보상 선택은 4종 중 1종입니다."],
      ["reward-tshirt-cups", "컵 문양 그래픽 티셔츠", "왓슨 · 미스티 에소테리카", "You Tell Me 보상 선택", "마이너 아르카나 12장을 모은 뒤 미스티에게 컵 문양을 고르면 받습니다. 보상 선택은 4종 중 1종입니다."],
      ["reward-tshirt-pentacles", "오망성 문양 그래픽 티셔츠", "왓슨 · 미스티 에소테리카", "You Tell Me 보상 선택", "마이너 아르카나 12장을 모은 뒤 미스티에게 오망성 문양을 고르면 받습니다. 보상 선택은 4종 중 1종입니다."]
    ].map(([slug, name, location, mission, guide]) => ({
      id: `cyber-tarot-${slug}`, gameId: "cyberpunk-2077", categoryId: "cyber-tarot", subcategory: slug.startsWith("major-") ? "메이저 아르카나" : slug.startsWith("king-") ? "팬텀 리버티 · 왕 타로" : slug.startsWith("minor-") ? "마이너 아르카나" : "퀘스트 보상",
      name, description: slug.startsWith("reward-") ? `${name}입니다. 미스티의 타로 수집 퀘스트 보상으로 받습니다.` : `${name} 타로 그라피티 벽화입니다. 스캐너로 조사하면 수집 기록에 등록됩니다.`,
      acquisition: { location, mission, guide }, keywords: [name, "타로", "그라피티", "사이버펑크 2077", mission], rarity: "lore", art: "assets/sprites/no-image-256.png"
    }))),
    ...([
      ["arasaka", "아라사카", "왓슨 · 카부키 · 이삼 자히르 · Shadowland Customs", ["Mantis Blades", "Monowire"]], ["militech", "밀리테크", "왓슨 · 카부키 · 이삼 자히르 · Shadowland Customs", ["Gorilla Arms", "Mantis Blades", "Projectile Launch System"]], ["tsunami", "쓰나미", "왓슨 · 카부키 · 이삼 자히르 · Shadowland Customs", ["Gorilla Arms", "Mantis Blades", "Monowire"]],
      ["mox", "목스", "웨스트브룩 · 차터 힐 · 쇼 건 로즈 · Glō-Cosmetics", ["Gorilla Arms", "Mantis Blades", "Monowire"]], ["tyger-claws", "타이거 클로", "웨스트브룩 · 차터 힐 · 쇼 건 로즈 · Glō-Cosmetics", ["Gorilla Arms", "Mantis Blades"]], ["valentinos", "발렌티노", "웨스트브룩 · 차터 힐 · 쇼 건 로즈 · Glō-Cosmetics", ["Mantis Blades", "Monowire", "Projectile Launch System"]],
      ["jinguji", "진구지", "시티 센터 · 다운타운 · 세레나 자오", ["Gorilla Arms", "Mantis Blades", "Monowire"]], ["kang-tao", "캉 타오", "시티 센터 · 다운타운 · 세레나 자오", ["Gorilla Arms", "Mantis Blades", "Projectile Launch System"]], ["moore-tech", "무어 테크놀로지", "시티 센터 · 다운타운 · 세레나 자오", ["Mantis Blades", "Monowire", "Projectile Launch System"]],
      ["aldecaldos", "알데칼도", "산토 도밍고 · 랜초 코로나도 · 스파이트 본델", ["Gorilla Arms", "Mantis Blades", "Projectile Launch System"]], ["wraiths", "레이스", "산토 도밍고 · 랜초 코로나도 · 스파이트 본델", ["Gorilla Arms", "Mantis Blades", "Monowire"]], ["sixth-street", "식스 스트리트", "산토 도밍고 · 랜초 코로나도 · 스파이트 본델", ["Monowire"]],
      ["barghest", "바게스트", "퍼시피카 · 웨스트 윈드 에스테이트 · 제나 들리세", ["Gorilla Arms", "Mantis Blades", "Monowire"]], ["darra-polytechnic", "다라 폴리테크닉", "퍼시피카 · 웨스트 윈드 에스테이트 · 제나 들리세", ["Monowire", "Projectile Launch System"]], ["voodoo-boys", "부두 보이즈", "퍼시피카 · 웨스트 윈드 에스테이트 · 제나 들리세", ["Gorilla Arms", "Mantis Blades", "Projectile Launch System"]]
    ].flatMap(([slug, brand, location, implants]) => implants.map(implant => ({
      id: "cyber-glamdoc-" + slug + "-" + implant.toLowerCase().replaceAll(" ", "-"), gameId: "cyberpunk-2077", categoryId: "cyber-cyberware-style", subcategory: brand, name: brand + " · " + implant + " 외형",
      description: brand + " 테마의 " + implant + " 장식 외형입니다. 색상을 선택할 수 있으며 전투 성능은 바꾸지 않습니다.", acquisition: { location, mission: "업데이트 2.5 · 글램닥 방문", guide: "해당 팔 사이버웨어를 장착한 뒤 해당 글램닥에서 구매하세요. 색상 조합은 게임 내 색상 탭에서 선택합니다." },
      keywords: [brand, implant, "글램닥", "사이버웨어 외형", "업데이트 2.5"], rarity: "common", art: "assets/sprites/no-image-256.png"
    })))),
    ...([
      ["road-scar", "Road Scar", "도로의 상흔", "회수품 도색과 햇빛에 바랜 색조를 조합한 Quadra Turbo-R V-Tech용 TwinTone 도색."], ["dazzling-encore", "Dazzling Encore", "눈부신 앙코르", "금빛 포인트가 들어간 흰색 Quadra Turbo-R V-Tech용 TwinTone 도색."],
      ["tactical-warning", "Tactical Warning", "전술 경고", "밀리테크 분위기의 Quadra Turbo-R V-Tech용 TwinTone 도색."], ["short-fuse-neon", "Short-Fuse Neon", "도화선 네온", "캔디 컬러가 돋보이는 Quadra Turbo-R V-Tech용 TwinTone 도색."]
    ].map(([slug, englishName, name, description]) => ({
      id: "cyber-car-paint-" + slug, gameId: "cyberpunk-2077", categoryId: "cyber-vehicle-paint", subcategory: "Quadra Turbo-R V-Tech · TwinTone", name, description: description + " (" + englishName + ") 이벤트 한정 보상입니다.",
      acquisition: { location: "Twitch Drops · CD PROJEKT RED 계정 보상 보관함", mission: "2026년 10월 22일–11월 19일 Twitch Drops", guide: "Cyberpunk 2077 방송을 120분 시청해 받는 기간 한정 드롭이었습니다. 캠페인은 종료되어 현재 새로 획득할 수 없으며 재배포 여부는 확인되지 않았습니다. 이미 받은 경우 V의 아파트 보관함을 확인하세요." },
      keywords: [englishName, "Quadra Turbo-R V-Tech", "TwinTone", "Twitch Drops", "기간 한정"], rarity: "rare", art: "assets/sprites/no-image-256.png"
    }))),
    ...([
      ["lifepath-nomad-model", "배커스 패치가 붙은 터보-R V-Tech 모형", "노마드 시작 경로 · V의 아파트", "The Nomad", "노마드 프롤로그를 진행하면 아파트에 놓입니다. 생명 경로 전용 장식입니다."],
      ["lifepath-streetkid-diorama", "나이트 시티 디오라마", "스트리트 키드 시작 경로 · V의 아파트", "The Streetkid", "스트리트 키드 프롤로그를 진행하면 아파트에 놓입니다. 생명 경로 전용 장식입니다."],
      ["lifepath-corpo-clock", "아라사카 시계", "기업 시작 경로 · V의 아파트", "The Corpo-Rat", "기업 프롤로그를 진행하면 아파트에 놓입니다. 생명 경로 전용 장식입니다."],
      ["shupe-plush", "슈페 트롤 인형", "V의 아파트", "GOG 계정 연동 보상", "CD PROJEKT RED/GOG 계정을 연동해 받은 보상을 확인하세요."],
      ["nibbles-cat", "니블스", "메가빌딩 H10 · V의 아파트 바깥 복도", "고양이 먹이 주기", "아파트 밖 복도 바닥의 그릇에 고양이 사료를 놓고 기다리면 니블스가 입양됩니다."],
      ["iguana-pet", "이구아나 알과 반려 이구아나", "콘페키 플라자 · 요리노부 펜트하우스", "The Heist", "임무 중 테라리움에서 알을 가져와 아파트의 그릇에 놓으세요. 게임 내 시간이 지나면 부화합니다."],
      ["jackie-posters", "재키의 포스터", "V의 아파트", "Heroes", "재키의 장례식 임무를 진행하세요. 재키의 시신을 빅터에게 보내지 않은 경우 받을 수 있습니다."],
      ["lizzy-poster", "리지 위지 공연 포스터", "V의 아파트", "Violence", "사이드 임무 Violence를 완료하면 아파트에 전시됩니다."],
      ["peralez-poster", "제퍼슨 페랄레즈 선거 포스터", "V의 아파트", "I Fought the Law", "사이드 임무 I Fought the Law를 완료하면 아파트에 전시됩니다."],
      ["judy-diving-gear", "주디의 잠수 장비", "V의 아파트", "Pyramid Song", "주디의 사이드 임무 Pyramid Song 완료 후 받는 선물입니다."],
      ["laguna-bend-photo", "라구나 벤드 사진", "V의 아파트", "Pyramid Song · 주디 연애 경로", "주디와 연애 관계를 맺고 임무 후 문자를 통해 사진을 받겠다고 선택하세요."],
      ["river-arcade-game", "빅 트러블 인 헤이우드 AR 게임", "V의 아파트", "Following the River", "리버의 사이드 임무 Following the River를 완료하면 선물로 받습니다."],
      ["kerry-record-player", "케리의 레코드 플레이어", "V의 아파트", "Boat Drinks", "케리의 사이드 임무 Boat Drinks를 완료한 뒤 연락을 기다리세요."],
      ["scorpion-figure", "스콜피온 액션 피규어", "V의 아파트 · 창가 테이블", "I'll Fly Away", "미치의 사이드 임무 I'll Fly Away를 완료한 뒤 직접 테이블에 배치하세요."],
      ["brancesi-painting", "무제 브란체시 그림", "V의 아파트", "Space Oddity", "사이드 임무 Space Oddity를 완료하면 벽에 자동 전시됩니다."],
      ["zen-altar", "선사의 제단", "V의 아파트 · 침대 옆 선반", "Meetings Along the Edge", "선사의 연속 만남 임무를 완료하면 침대 옆에 전시됩니다."],
      ["roach-race-chest", "로치 레이스 상자", "V의 아파트", "Roach Race · 3위 이상", "아케이드 게임 Roach Race에서 3위 이상을 기록하세요. 더 높은 순위에서 추가 보상을 받을 수 있습니다."],
      ["growl-fm-vinyl", "그로울 FM 사인 바이닐", "퍼시피카 파티 · V의 아파트", "89.7 Growl FM 파티", "파티에서 가장 마음에 드는 곡에 투표하면 해당 곡의 앨범을 받습니다."],
      ["trauma-team-av", "트라우마 팀 AV 모형", "V의 아파트", "Career Opportunities · Trauma Drama 고득점", "Trauma Drama에서 고득점을 달성한 뒤 Career Opportunities 임무를 완료하세요. 모형은 직접 배치해야 합니다."],
      ["chimera-core", "키메라 코어", "도그타운 · 밀리테크 키메라 전투 구역", "Lucretia My Reflection", "키메라를 처치한 뒤 코어를 회수하세요. 제작에 사용하면 비활성화되며 한 회차에서 하나만 얻을 수 있습니다."],
      ["lizzy-bd", "리지 위지 브레인댄스", "V의 아파트", "You Know My Name · 팬텀 리버티", "메인 임무 You Know My Name 완료 후 알렉스가 주는 선물입니다."],
      ["songbird-pin", "금속 핀", "V의 아파트 · 전시 테이블", "From Her to Eternity · 팬텀 리버티", "사이드 임무 From Her to Eternity 완료 후 송버드의 선물을 받아 테이블에 놓으세요."],
      ["nusa-medal", "NUSA 메달", "V의 아파트 · 팬텀 리버티 엔딩", "Leave in Silence", "Somewhat Damaged 임무의 선택 조건을 충족한 뒤 Leave in Silence에서 받습니다."]
    ].map(([slug,name,location,mission,guide])=>({
      id:"cyber-apartment-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-apartment-memorabilia",subcategory:slug.startsWith("lifepath-")?"생명 경로 장식":slug.includes("-bd")||slug.includes("songbird")||slug.includes("nusa")||slug.includes("chimera")?"팬텀 리버티":"아파트 전시품",name,
      description:name+"입니다. 임무 보상·선택·탐험으로 얻어 V의 메가빌딩 H10 아파트에 전시하거나 상호작용할 수 있습니다.",acquisition:{location,mission,guide},keywords:[name,"아파트",mission,"기념품","사이버펑크 2077"],rarity:"lore",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["archer-hella", "Archer Hella EC-D i360", "시작 차량", "The Rescue 이후 Act 1", "V의 기본 차량으로 스토리 초반에 받습니다."],
      ["jackie-nazare", "ARCH Nazaré (Jackie's)", "Act 2 · 엘 코요테 코호", "Heroes", "재키의 장례식 임무와 스토리 진행 후 받습니다."],
      ["alvarado", "Villefort Alvarado V4F 5700 ‘Vato’", "헤이우드 · 글렌", "Beat on the Brat: The Glen", "세자르를 쓰러뜨리면 차량을 보상으로 받습니다."],
      ["caliburn-murkmobile", "Rayfield Caliburn ‘Murkmobile’", "배드랜드 · Ghost Town 터널", "Ghost Town · 스트리트 크레드 40", "Ghost Town 완료와 스트리트 크레드 40 달성 후 터널 안 차량을 확인하세요."],
      ["shion-coyote", "Mizutani Shion ‘Coyote’", "배드랜드 · 선셋 모텔", "Queen of the Highway 분기", "Panam의 계획을 Saul에게 알리는 선택 분기 보상입니다. Panam의 후속 임무와 엔딩 경로가 잠깁니다."],
      ["porsche-911", "Porsche 911 II (930) Turbo", "에부니케 화물선", "Chippin’ In", "그레이슨을 살리거나 처치해 키 카드를 얻고 컨테이너를 열면 Johnny의 차량을 받습니다."],
      ["quadra-vtech", "Quadra Turbo-R V-Tech", "헤이우드 · 글렌", "Sex on Wheels", "Life's Work 의뢰 후 며칠을 기다려 열리는 후속 임무 Sex on Wheels를 완료하세요."],
      ["quadra-javelina", "Quadra Type-66 ‘Javelina’", "AutoFixer · 엘 카피탄 차량 목록", "Street Cred 42 · 차량 구매", "AutoFixer에서 €$99,000에 구매할 수 있습니다. 차량 계약 할인과 구매 가능 여부를 게임 내 목록에서 확인하세요."],
      ["quadra-hoon", "Quadra Type-66 ‘Hoon’", "왓슨 · 노스사이드 창고", "I’m in Love With My Car", "창고 안 차량 옆 무기를 확인해 열쇠를 찾고 차량에 탑승하세요."],
      ["mackinaw-beast", "Thorton Mackinaw ‘Beast’", "배드랜드 · 레이스 결승 지점", "The Beast in Me 분기", "클레어를 도와 샘슨을 처치하는 분기 보상입니다. 샘슨의 Cthulhu와 양자택일입니다."],
      ["mackinaw-saguaro", "Thorton Mackinaw ‘Saguaro’", "배드랜드", "Every Grain of Sand", "다코타의 배드랜드 의뢰를 모두 완료하세요."],
      ["quadra-cthulhu", "Quadra Type-66 ‘Cthulhu’", "헤이우드 · 레이스 결승 지점", "The Beast in Me 분기", "클레어를 설득해 샘슨을 살리면 며칠 뒤 차량을 선물받습니다. Mackinaw Beast와 양자택일입니다."],
      ["galena-racer", "Thorton Galena ‘Racer’", "노텔 모텔 인근 숨겨진 차고", "자유 탐험", "노텔 모텔 부근의 차고를 찾아 차량을 확인하세요."],
      ["galena-rattler", "Thorton Galena ‘Rattler’", "왓슨 · 숨겨진 차고", "These Boots Are Made for Walkin’", "노마드 V의 전용 후속 임무를 완료하면 받을 수 있습니다."],
      ["colby-grand-butte", "Thorton Colby CX410 ‘Grand Butte’", "배드랜드 · 사막 영화 세트장", "자유 탐험 · Ghost Town 이후", "사막 영화 세트장 고속 이동 지점 근처에 주차된 차량에 탑승하세요."],
      ["mackinaw-demiurge", "Thorton Mackinaw ‘Demiurge’", "배드랜드 · 숨겨진 차고", "Magenta 이스터에그", "샤드, 터널, 동굴을 순서대로 조사하는 Magenta 퍼즐을 풀어 최종 차고를 여세요."],
      ["caliburn-mordred", "Rayfield Caliburn ‘Mordred’", "배드랜드 · 차량 추적 임무", "Freedon · 업데이트 2.3", "Beast in Me와 관련 임무를 진행해 Muamar의 호출을 받고 무장 차량을 추적·회수하세요."],
      ["tanishi-t400", "Makigai Tanishi T400", "도그타운 입구", "팬텀 리버티 시작", "팬텀 리버티 스토리 시작 시 Mr. Hands가 제공하는 차량입니다."],
      ["outlaw-weiler", "Herrera Outlaw ‘Weiler’", "도그타운", "Baby Let Me Take You · 차량 계약", "엘 카피탄 차량 계약을 진행해 후속 임무를 열고 완료하세요."],
      ["yaiba-seminaru", "Yaiba ARV-Q340 Semimaru", "배드랜드 · 선셋 모텔 인근", "Motorbreath · 업데이트 2.3", "The Hunt와 The Beast in Me 진행 후 River의 연락을 기다려 Motorbreath를 완료하세요."],
      ["yaiba-muramasa", "Yaiba ASM-R250 Muramasa", "시티 센터 · 코퍼레이트 플라자 선착장", "Nitro (Youth Energy) · 업데이트 2.3", "야이바 차량 1대와 AutoFixer 차량 3대 이상을 구매하고 You Play With Fire 사건을 완료하세요. 후속 임무를 해금한 뒤 €$95,000에 주문해 수령합니다."]
    ].map(([slug,name,location,mission,guide])=>({
      id:"cyber-vehicle-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-vehicles",subcategory:name.includes("ARCH")||name.includes("Yaiba")?"오토바이":name.includes("Mackinaw")||name.includes("Colby")||name.includes("Tanishi")?"트럭·밴":"자동차",name,
      description:name+" 개인 차량입니다. 수집한 차량은 호출 메뉴에서 확인할 수 있습니다.",acquisition:{location,mission,guide},keywords:[name,"차량",mission,"무료 차량","사이버펑크 2077"],rarity:"common",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["delamain-no21","델라메인 21호","헤이우드 · 델라메인 본사","Don’t Lose Your Mind","델라메인의 핵심을 초기화하거나 인격들을 풀어주는 등 임무의 결말을 선택하세요. 이후 델라메인 택시를 개인 차량으로 호출할 수 있습니다."],
      ["type66-bulitt","Quadra Type-66 ‘BULITT’","나이트 시티 · 차량 계약 보상","Gas Gas Gas · 차량 계약","엘 카피탄의 차량 회수 계약을 진행해 보상으로 받으세요."],
      ["sport-r7-charon","Quadra Sport R-7 ‘Charon’","도그타운 · 차량 보관 차고","Moving Heat · 팬텀 리버티","Firestarter 이후 애슐리의 연락을 받고 차고에 잠입하세요. 차량 데이터를 지운 뒤 차량을 운전해 나옵니다."],
      ["shion-bonewrecker","Mizutani Shion ‘Bonewrecker’","배드랜드 · 알데칼도스 캠프 인근","With a Little Help from My Friends","판암의 계획을 사울에게 알리세요. 이후 사울의 연락을 기다려 지정된 장소에서 차량을 회수합니다. 선택에 따라 판암의 후속 경로가 달라집니다."],
      ["colby-barghest","Thorton Colby BARGHEST","AutoFixer · 도그타운","차량 계약 1회 · 팬텀 리버티","차량 계약을 한 번 완료한 뒤 AutoFixer에서 €$29,000에 구매하세요. 팬텀 리버티가 필요합니다."],
      ["colby-cx410-butte","Thorton Colby CX410 Butte","배드랜드 · 자유 탐험","차량 발견","배드랜드에서 발견한 차량에 탑승해 회수하세요. 일반 CX410 Butte 모델이며 Grand Butte 변형과 별도 기록입니다."],
      ["quadra-r7-sterling","Quadra Sport R-7 ‘Sterling’","도그타운 · 차량 계약 보상","Hi Ho Silver Lining · 팬텀 리버티","엘 카피탄의 차량 계약을 모두 완료하세요. 임무 보상으로 받으며, 이후 AutoFixer에서도 구매할 수 있습니다."],
      ["quadra-r7-vigilante","Quadra Sport R-7 ‘Vigilante’","AutoFixer · 도그타운","팬텀 리버티 · 차량 구매","팬텀 리버티 소유자는 AutoFixer에서 €$86,000에 구매할 수 있습니다. 확장팩 사전 구매 보유자는 보너스로 지급된 차량도 확인하세요."],
      ["archer-quartz-specter","Archer Quartz ‘Specter’","AutoFixer · 차량 구매","차량 구매 · 스트리트 크레드 42","AutoFixer에서 €$79,000에 구매하세요. 스트리트 크레드 42가 필요합니다. 팬텀 리버티는 필요하지 않습니다."],
      ["chevillon-legatus-aquila","Chevillon Legatus 450 Aquila","AutoFixer · 차량 구매","차량 계약 진행","AutoFixer에서 €$55,000에 구매하세요. 팬텀 리버티 없이도 구매할 수 있습니다."],
      ["arch-nazare-itsumade","ARCH Nazaré ‘Itsumade’","왓슨 · 노스사이드 올푸즈 공장 옆 차고","The Highwayman","의뢰 단서를 따라가 차고를 찾으세요. 문에 0214를 입력하면 안쪽의 오토바이를 회수할 수 있습니다."],
      ["arch-nazare-kobold","ARCH Nazaré ‘Kobold’","AutoFixer · 차량 구매","차량 계약 · 스트리트 크레드 34","AutoFixer에서 €$68,000에 구매하세요. 스트리트 크레드 34가 필요합니다."],
      ["arch-nazare-racer","ARCH Nazaré ‘Racer’","AutoFixer · 차량 구매","차량 계약 · 스트리트 크레드 42","AutoFixer에서 €$74,000에 구매하세요. 스트리트 크레드 42가 필요합니다."],
      ["arch-malina-mobile","ARCH Malina-mobile","도그타운 · 브레인포리엄 앞","Dazed and Confused","촬영 중 리나에게 툴을 동생으로 설득하라고 요청하세요. 며칠 뒤 도착하는 연락을 확인하고 브레인포리엄 앞의 오토바이를 회수합니다."],
      ["jackie-tuned-arch","재키의 튜닝 ARCH","헤이우드 · 엘 코요테 코호","Heroes","재키의 장례식 임무에서 재키의 오토바이를 받으세요. 노마드 V는 튜닝 외형을 받으며 다른 경로에서는 기본 ARCH 외형을 받습니다."],
      ["brennan-apollo-650s","Brennan Apollo 650-S","AutoFixer · 차량 구매","팬텀 리버티 · 차량 구매","AutoFixer에서 €$36,000에 구매하세요. 기본 Apollo와 구분되는 도로용 모델입니다."],
      ["brennan-scorpion-apollo","스콜피온의 아폴로","배드랜드 · 노마드 캠프","Life During Wartime","메인 임무 Life During Wartime 이후 미치와 대화해 스콜피온의 오토바이를 받으세요."],
      ["yaiba-kusanagi-akashita","Yaiba Kusanagi ‘Akashita’","AutoFixer · 차량 구매","차량 계약 · 스트리트 크레드 42","AutoFixer에서 €$72,000에 구매하세요. 스트리트 크레드 42가 필요합니다."],
      ["yaiba-kusanagi-mizuchi","Yaiba Kusanagi ‘Mizuchi’","AutoFixer · 차량 구매","차량 계약 진행","AutoFixer 차량 목록에서 Mizuchi 변형을 확인하고 구매하세요."],
      ["yaiba-kusanagi-peacekeeper","Yaiba Kusanagi ‘Peacekeeper’","AutoFixer · 차량 구매","차량 계약 · 스트리트 크레드 42","AutoFixer에서 €$75,000에 구매하세요. 스트리트 크레드 42가 필요합니다."]
    ].map(([slug,name,location,mission,guide])=>({
      id:"cyber-vehicle-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-vehicles",subcategory:name.includes("ARCH")||name.includes("Yaiba")||name.includes("Brennan")||name.includes("Apollo")||name.includes("아폴로")?"오토바이":name.includes("Colby")?"트럭·밴":"자동차",name,
      description:name+" 개인 차량입니다. 수집한 차량은 호출 메뉴에서 확인할 수 있습니다.",acquisition:{location,mission,guide},keywords:[name,"차량",mission,"개인 차량","사이버펑크 2077"],rarity:"common",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["galena-g240","Thorton Galena G240",13000],["supron-fs3","Mahir Supron FS3",16000],["colby-c125","Thorton Colby C125",18000],["columbus-v340","Villefort Columbus V340-F Freight",19000],["quartz-r275","Archer Quartz EC-L R275",21000],["maimai-p126","Makigai MaiMai P126",22000],["deleon-v410","Villefort Deleon V410-S Coupe",26000],["galena-ga32t","Thorton Galena GA32t",26000],["supron-fs3t","Mahir Supron FS3-T",26000],["cortes-v5000","Villefort Cortes V5000 Valor",28000],["hozuki-mh2","Mizutani Hozuki MH2",29000],["apollo","Brennan Apollo",30000],["quartz-r660","Archer Quartz EC-T2 R660",31000],["colby-cst40","Thorton Colby CST40",33000],["mackinaw-mtl1","Thorton Mackinaw MTL1",33000],["thrax-388","Chevillon Thrax 388 Jefferson",34000],["tanishi-kuma","Makigai Tanishi ‘Kuma’",35000],["deleon-vindicator","Villefort Deleon ‘Vindicator’",36000],["hoseki","Mizutani Hozuki ‘Hoseki’",37000],["alvarado-delegate","Villefort Alvarado V4F 570 Delegate",38000],["emperor-ragnar","Chevillon Emperor 620 Ragnar",38000],["alvarado-herman","Villefort Alvarado V4FH 570 ‘Herman’",39000],["type66-640ts","Quadra Type-66 640 TS",40000],["colby-little-mule","Thorton Colby ‘Little Mule’",41000],["merrimac-warlock","Thorton Merrimac ‘Warlock’",43000],["shion-mz1","Mizutani Shion MZ1",43000],["galena-gecko","Thorton Galena ‘Gecko’",45000],["type66-680ts","Quadra Type-66 680 TS",50000],["jen-rowley","Quadra Type-66 ‘Jen Rowley’",52000],["colby-vulture","Thorton Colby ‘Vulture’",56000],["shion-mz2","Mizutani Shion MZ2",57000],["galena-locust","Thorton Galena ‘Locust’",60000],["shion-targa","Mizutani Shion Targa MZT",61000],["kusanagi-ct3x","Yaiba Kusanagi CT-3X",66000],["quartz-bandit","Archer Quartz ‘Bandit’",69000],["turbo-r-740","Quadra Turbo-R 740",69000],["nazare","ARCH Nazaré",71000],["porsche-cabriolet","Porsche 911 Turbo Cabriolet (930)",73000],["type66-avenger","Quadra Type-66 ‘Avenger’",75000],["sport-r7-chiaroscuro","Quadra Sport R-7 ‘Chiaroscuro’",81000],["shion-samum","Mizutani Shion ‘Samum’",87000],["quartz-sidewinder","Archer Quartz ‘Sidewinder’",90000],["outlaw-gts","Herrera Outlaw",92000],["supron-trailbruiser","Mahir Supron ‘Trailbruiser’",94000],["type66-wingate","Quadra Type-66 ‘Wingate’",99000],["riptide-terrier","Herrera Riptide ‘Terrier’",108000],["caliburn","Rayfield Caliburn",135000],["hellhound","Militech Hellhound",150000],["aerondight-guinevere","Rayfield Aerondight ‘Guinevere’",155000]
    ].map(([slug,name,price])=>({
      id:"cyber-autofixer-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-vehicles",subcategory:"AutoFixer 구매 차량",name,
      description:name+" 차량입니다. AutoFixer에 표시되는 가격은 €$"+price.toLocaleString("en-US")+"이며, 할인·진행 상황에 따라 실제 결제액과 해금 시점이 달라질 수 있습니다.",
      acquisition:{location:"나이트 시티·도그타운의 AutoFixer 단말기 또는 V의 컴퓨터",mission:"차량 구매 · AutoFixer",guide:"차량 목록에서 해당 모델을 구매하세요. 스트리트 크레드와 픽서 의뢰 진행으로 해금되며 일부 모델은 차량 계약을 먼저 진행해야 표시됩니다."},
      keywords:[name,"AutoFixer","차량 구매","개인 차량","사이버펑크 2077"],rarity:"common",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["ram-stadium","RAM 회복 · 경기장 음료 상인","EBM 페트로켐 경기장 · 시장 음료 상인","영구 RAM 회복률 증가"],["ram-sammy","RAM 회복 · 새미 테일러","EBM 페트로켐 경기장 · Cracked Decks 상단 통로","영구 RAM 회복률 증가"],["ram-margarita","RAM 회복 · 마가리타","더 모스 · 바","영구 RAM 회복률 증가"],["ram-odell","RAM 회복 · 오델 블랑코","헤이븐 클리닉","영구 RAM 회복률 증가 · Dogtown Saints에서 앤서니가 사망한 경우에만 상인 등장"],
      ["health-debutchery","체력 · 드버처리","EBM 페트로켐 경기장 · 새미 테일러 옆 식품점","최대 체력 영구 증가"],["health-saki","체력 · 사키 세오","EBM 페트로켐 경기장 · 메드포인트","최대 체력 영구 증가"],["health-ronald","체력 · 로널드 말론","롱쇼어 스택스 · 잡화 상인","최대 체력 영구 증가"],["health-susanna","체력 · 수잔나 맥","롱쇼어 스택스 · 계단 위 메드포인트","최대 체력 영구 증가"],["health-alamini","체력 · 알라미니 데이비스","NCX 우주공항 · 터미널 약국","최대 체력 영구 증가 · The Killing Moon 진행 중에만 방문 가능"],
      ["stamina-stadium","스태미나 · 경기장 음식 상인","EBM 페트로켐 경기장 · 차량 전시장 옆 음식점","스태미나 재생 영구 증가"],["stamina-laura","스태미나 · 로라 메이","롱쇼어 스택스 · 주황색 잡화 컨테이너","스태미나 재생 영구 증가"],["stamina-helen","스태미나 · 헬렌 완두","헤비 하츠 · 피라미드 클럽 바","스태미나 재생 영구 증가"],["stamina-jack","스태미나 · 잭","헤비 하츠 · 클럽 뒤쪽 화장실","스태미나 재생 영구 증가 · Heaviest of Hearts 임무 중에만 구매 가능"],["stamina-bill","스태미나 · 빌 미첼","헤이우드 · 코요아칸","스태미나 재생 영구 증가 · Waiting for Dodger에서 빌을 구한 뒤 후속 임무로 해금"]
    ].map(([slug,name,location,effect])=>({
      id:"cyber-permanent-food-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-permanent-upgrades",subcategory:effect.includes("RAM")?"RAM 회복":effect.includes("체력")?"최대 체력":"스태미나",name,
      description:"팬텀 리버티의 영구 강화 음식입니다. 구매 즉시 소비되며 "+effect+" 효과를 한 번 적용합니다.",acquisition:{location,mission:"팬텀 리버티 · 영구 강화 음식 구매",guide:"해당 상인을 찾아 구매하세요. 영구 강화는 획득 즉시 적용되므로 소비 아이템이 인벤토리에 남지 않습니다. 일부 상인은 특정 임무 결과나 진행 중에만 이용할 수 있습니다."},
      keywords:[name,"영구 강화","팬텀 리버티",effect],rarity:"rare",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["stadium-blue-car","Dog Eat Dog 시작 구역 퍽 조각","도그타운 · EBM 페트로켐 경기장 입구","Dog Eat Dog","임무 초반 승강기 뒤 플랫폼 구역의 파란색 빌포트 차량 트렁크를 열어 회수하세요. 스토리 진행으로 되돌아갈 수 없게 되기 전에 챙기세요."],
      ["stadium-shop","경기장 잡화점 퍽 조각","EBM 페트로켐 경기장 · 텔레비전 더미 근처 BD·잡화점","팬텀 리버티 · 경기장 상인","상인에게서 한 번 구매할 수 있습니다."],
      ["longshore-passage","버리 버거 통로 퍽 조각","롱쇼어 스택스 · 버리 버거 근처 통로","자유 탐험 · 팬텀 리버티","버리 버거 근처 작은 통로로 들어가 상자를 부수고 안쪽 전리품을 조사하세요."]
    ].map(([slug,name,location,mission,guide])=>({
      id:"cyber-perk-shard-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-permanent-upgrades",subcategory:"퍽 조각",name,description:"팬텀 리버티에서 발견할 수 있는 퍽 조각입니다. 캐릭터 성장 자원으로 기록합니다.",acquisition:{location,mission,guide},keywords:[name,"퍽 조각","팬텀 리버티","수집품"],rarity:"rare",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["axolotl","악솔로틀","전두 피질","왓슨 의뢰 보상 또는 도그타운 리퍼닥","Regina Jones의 왓슨 의뢰를 모두 완료하고 Last Call을 끝내면 V의 아파트 보관함에서 받습니다. 팬텀 리버티 소유자는 도그타운 리퍼닥 구매도 확인하세요."],
      ["cox2","COX-2 사이버소매틱 옵티마이저","전두 피질","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["ram-reallocator","RAM 재분배기","전두 피질","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["adreno-trigger","아드레노 트리거","신경계","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["deep-field","딥 필드 비주얼 인터페이스","신경계","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["revulsor","리벌서","신경계","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["electromag-recycler","일렉트로맥 리사이클러","순환계","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["isometric-stabilizer","아이소메트릭 스태빌라이저","순환계","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["chitin","키틴","외피 시스템","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["peripheral-inverse","페리페럴 인버스","외피 시스템","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["rara-avis","라라 아비스","골격","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["apogee","밀리테크 ‘아포지’ 산데비스탄","운영체제","왓슨 · 노스사이드 리퍼닥","스트리트 크레드와 레벨 조건을 진행하세요. 레벨 40 이후 리퍼닥 재고를 확인합니다."],
      ["falcon","밀리테크 ‘팔콘’ 산데비스탄","운영체제","왓슨 · 노스사이드 리퍼닥 또는 MaxTac 호송 작전","레벨 30 이후 리퍼닥에서 확인하세요. Black Steel in the Hour of Chaos에서 캐롤 에메카를 넷러너로 고르고 도와도 획득할 수 있습니다."],
      ["militech-berserk","밀리테크 버서크","운영체제","나이트 시티 리퍼닥","레벨 30 이후 리퍼닥의 아이코닉 재고를 확인하세요."],
      ["cockatrice","키로시 ‘코카트리스’ 옵틱스","안구","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["immovable-force","이모버블 포스","손","도그타운 리퍼닥·에어드롭","도그타운 리퍼닥의 아이코닉 재고 또는 에어드롭을 확인하세요."],
      ["quantum-tuner","퀀텀 튜너","전두 피질","팬텀 리버티 · 파이어스타터 분기","Songbird를 돕는 경로의 King of Wands 결말 관련 보상입니다. 분기 선택 전 저장 파일을 별도로 보관하세요."],
      ["chrome-compressor","크롬 컴프레서","운영체제 대체","도그타운 리퍼닥","팬텀 리버티 진행 후 도그타운 리퍼닥에서 구매할 수 있습니다. 운영체제 슬롯 대신 사이버웨어 용량을 늘립니다."],
      ["netwatch-netdriver","넷워치 넷드라이버 MK.1","사이버덱","왓슨 · 노스사이드 리퍼닥","레벨 40 이후 리퍼닥 재고를 확인하세요."],
      ["militech-canto","밀리테크 칸토 MK.6","사이버덱","도그타운 · 시노사이드 연구소","Reed 경로의 Somewhat Damaged에서 설계도를 확보하고 제작하세요. Erebus와 같은 핵심 부품·선택 경로가 겹치므로 분기 전에 저장하세요."],
      ["maxtac-mantis","맥스택 맨티스 블레이드","팔","팬텀 리버티 · Leave in Silence 보상 또는 다운타운 Jinguji","Reed 경로에서 Black Steel in the Hour of Chaos의 매복 좌표를 Mr. Hands에게 보내고 후속 임무를 완료하세요. 또는 Bullets에서 Melissa Rory를 처치하면 드롭될 수 있습니다."],
      ["behavioral-faceplate","행동 각인 동기화 페이스플레이트","얼굴","도그타운 · Farida 진료소","Birds with Broken Wings 중 Reed의 연락을 받고 Farida에게 시술받으세요. 스토리 진행상 필수로 장착됩니다."],
      ["leeroy-ligament","리로이 리가먼트 시스템","다리","도그타운 리퍼닥","도그타운 리퍼닥의 아이코닉 재고에서 구매하세요."],
      ["militech-canto-mk6-duplicate-check","아이코닉 사이버웨어 기록 · 칸토","사이버덱","도그타운 · 시노사이드 연구소","칸토는 위에 등록한 단일 항목으로 기록합니다."]
    ].filter(([slug])=>slug!=="militech-canto-mk6-duplicate-check").map(([slug,name,slot,location,guide])=>({
      id:"cyber-iconic-cyberware-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-iconic-cyberware",subcategory:slot,name,description:name+"은(는) 일반 사이버웨어와 구분되는 고유 장비입니다. 일부 장비는 팬텀 리버티와 특정 스토리 분기가 필요합니다.",
      acquisition:{location,mission:"아이코닉 사이버웨어 획득",guide},keywords:[name,slot,"아이코닉 사이버웨어","사이버펑크 2077"],rarity:"mythic",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["johnny-aviators","조니의 선글라스","얼굴","Little China","Chippin’ In","Rogue와 함께 조니의 과거를 추적하는 Chippin’ In 임무의 탐색 구역에서 찾으세요."],
      ["johnny-samurai-jacket","조니 사무라이 재킷 복제품","상의","Little China","Chippin’ In","Chippin’ In 임무 중 조니의 과거와 관련된 장소에서 회수하세요."],
      ["johnny-tank-top","조니의 탱크톱","상의","Japantown","Tapeworm","Tapeworm 연속 장면을 모두 진행하면 받습니다."],
      ["johnny-pants","조니의 바지","하의","The Glen","Psychofan","Psychofan 의뢰에서 호텔 방의 잠긴 여행 가방을 찾아 확인하세요."],
      ["johnny-shoes","조니의 신발","신발","Charter Hill","Family Heirloom","Family Heirloom 의뢰의 잠긴 차고와 보관함을 확인하세요."]
    ].map(([slug,name,slot,location,mission,guide])=>({
      id:"cyber-iconic-clothing-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-clothing",subcategory:"조니 실버핸드 아이코닉 의상",name,description:name+"입니다. 조니 실버핸드의 과거와 연결된 아이코닉 의상입니다.",
      acquisition:{location,mission,guide},keywords:[name,"조니 실버핸드","아이코닉 의상",mission],rarity:"mythic",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["cop","NCPD Badge","Holo-Tinted Badge Goggles","Northside","북부 지역의 NCPD 순찰차가 있는 골목에서 쓰러진 경찰관을 수색하세요."],
      ["cop","NCPD Badge","Heavy-Duty Aramid-Reinforced Badge Coat","Rancho Coronado","페트로켐 댐 아래 쓰레기 더미 부근, 사망한 경찰관의 시신을 확인하세요."],
      ["cop","NCPD Badge","Anti-Puncture Neotac Pants with Composite Lining","Little China","노스사이드 아파트 주변 골목의 경찰 사건 현장을 수색하세요."],
      ["cop","NCPD Badge","Waterproof Badge Combat Boots","Rancho Coronado","페트로켐 댐 아래 쓰레기 더미 근처 경찰관들의 시신을 확인하세요."],
      ["corporate","Corporate","Tactical Hybrid-Glass Corporate Glasses","Rancho Coronado · Biotechnica Flats","랜초 코로나도 또는 바이오테크니카 플랫의 외곽 도로에서 시신이나 보관함을 수색하세요."],
      ["corporate","Corporate","Corporate Blazer with Bulletproof Lining","Northside","노스사이드의 외곽 도로변 은신처에서 시신을 확인하세요."],
      ["corporate","Corporate","Carbonweave Silk Corporate Shirt","The Glen","다운타운과 글렌 경계의 골목에서 시신을 수색하세요."],
      ["corporate","Corporate","Breathable Reinforced Bio-Cotton Corporate Slacks","Northside","노스사이드에 있는 시신 또는 보관함을 확인하세요."],
      ["corporate","Corporate","Ergonomic Reinforced Corporate Pumps","Charter Hill","차터 힐의 주차장에 있는 보관함을 찾으세요. ‘I Fought the Law’ 완료 후 나타납니다."],
      ["fixer","Fixer","Polycarbonate Opti-Enhanced Fixer Glasses","Arroyo","아로요의 창고 건물 안쪽에서 보관함을 찾으세요."],
      ["fixer","Fixer","Trilayer Aramid-Weave Fixer Skirt with Jacket","Rancho Coronado","랜초 코로나도의 무너진 관람차 근처에 있는 시신을 수색하세요."],
      ["fixer","Fixer","Heat-Resistant Aramid-Weave Fixer Bustier","The Glen","글렌 지역의 은신처에서 시신을 확인하세요."],
      ["fixer","Fixer","Protective-Layer Fixer Skirt","Japantown","재팬타운의 외곽 통로와 골목을 수색하세요."],
      ["fixer","Fixer","Elastiweave Fixer Pumps with Reinforced Seams","Japantown","재팬타운의 보관함을 확인하세요."],
      ["media","Media","Media Baseball Cap with Reactive Layer","Southern Badlands","지역 공항의 시신을 수색하세요. 메인 임무 ‘Life During Wartime’ 완료 후 나타납니다."],
      ["media","Media","Armored Media Ocuset with Camera","Southern Badlands","남부 배드랜드의 지역 공항 주변 보관함을 확인하세요."],
      ["media","Media","Laminate-Armor Media Ballistic Vest","Japantown","재팬타운의 시신 또는 보관함에서 찾으세요."],
      ["media","Media","Heat-Resistant Nanoweave Media Shirt","Wellsprings","웰스프링스의 외곽 도로 주변을 수색하세요."],
      ["media","Media","Anti-Piercing Tactical Media Cargo Pants","Charter Hill","차터 힐의 울타리 안쪽 현장을 수색하세요. 여러 고정 위치가 있습니다."],
      ["media","Media","Lightweight Hardened-Rubber Media Steel-Toes","Charter Hill","차터 힐의 외곽 현장에서 시신을 확인하세요."],
      ["netrunner","Netrunner","Antisurge ICE-Protected Netrunner Infovisor","Southern Badlands","남부 배드랜드의 NCPD 사건 ‘Delivery From Above’를 완료하고 현장 보관함을 확인하세요."],
      ["netrunner","Netrunner","Heat-Resistant Hybridweave Netrunning Suit","Wellsprings · The Glen 경계","웰스프링스와 글렌 사이의 외곽 구역에서 시신을 수색하세요. 일정 레벨 이후 나타납니다."],
      ["netrunner","Netrunner","Dura-Membrane Netrunner Neotac Pants","Northside","노스사이드의 가스 탱크 위에 놓인 아이템을 확인하세요."],
      ["netrunner","Netrunner","Hardened Netrunner Boots with Composite Inserts","Charter Hill","차터 힐의 해치 안쪽 보관함을 여세요."],
      ["nomad","Nomad","Manganese-Laminate Nomad Gas Mask","Southern Badlands · Solar Arrays","남부 배드랜드의 태양광 배열 시설 근처를 수색하세요."],
      ["nomad","Nomad","Duolayer Microplate-Mesh Nomad Jacket","Rattlesnake Creek · Border Checkpoint","국경 검문소 인근 지하실을 확인하세요. 문을 열려면 신체 능력 판정이 필요합니다."],
      ["nomad","Nomad","Polycarbonate Nomad Shirt with Reinforced Seams","Jackson Plains","잭슨 플레인스 남쪽 구역의 시신이나 은신처를 확인하세요."],
      ["nomad","Nomad","Ultralight Tear-Resistant Nomad Pants","Biotechnica Flats · Las Palapas Motel","라스 팔라파스 모텔 근처 외곽 현장에서 보관함을 찾으세요."],
      ["nomad","Nomad","Durable Bioleather Nomad Western Boots","Rocky Ridge","로키 리지의 지하 저장실을 수색하세요."],
      ["rockerboy","Rockerboy","Scratch-Resistant Polarized Rocker Aviators","Rancho Coronado","랜초 코로나도의 고가도로 아래를 수색하세요."],
      ["rockerboy","Rockerboy","Reinforced Composite-Lined Rocker Foldtop","Kabuki","카부키의 보행자 육교 위에 있는 보관함을 확인하세요."],
      ["rockerboy","Rockerboy","Armorweave Rocker Bra","Coastview","코스트뷰의 버려진 야외 무대 주변을 수색하세요."],
      ["rockerboy","Rockerboy","Elastic Flame-Resistant Rocker Pants","Corpo Plaza","코르포 플라자의 울타리 안쪽 야적장을 확인하세요."],
      ["rockerboy","Rockerboy","Puncture-Resistant Rocker Ankle Boots","Downtown","다운타운의 잠긴 철창 안 보관함을 확인하세요."],
      ["solo","Solo","Titanium Solo Techgogs with Tactical Software","Biotechnica Flats","바이오테크니카 플랫의 외곽 현장에서 시신을 수색하세요."],
      ["solo","Solo","Heavy Shock-Absorbent Solo Jacket","The Glen","글렌 지역의 잠긴 철문 뒤 보관함을 확인하세요. 기술 능력 판정으로 문을 열 수 있습니다."],
      ["solo","Solo","Ultrathin Composite-Print Solo Shirt","Badlands East · Wind Farms","배드랜드 동쪽 풍력 발전기 구역을 수색하세요."],
      ["solo","Solo","Armor-Plated Syn-Leather Solo Pants","Wellsprings","웰스프링스 수처리장 아래 숨겨진 오두막을 확인하세요."],
      ["solo","Solo","Gold-Tipped Manganese Steel Solo Boots","Kabuki Market","카부키 시장의 보관함을 찾으세요."],
      ["techie","Techie","Cushioned Techie Baseball Cap","Rocky Ridge","로키 리지 지하실의 잠긴 문 뒤에서 찾으세요. 기술 능력 판정이 필요합니다."],
      ["techie","Techie","Laminated ICE-Protected Techie Ocuset","Rocky Ridge","로키 리지의 지뢰밭으로 둘러싸인 트레일러를 수색하세요."],
      ["techie","Techie","Polycarbonate Nanoweave Techie Harness","The Glen","글렌의 보관 차고를 확인하세요. 신체 능력 판정이 필요합니다."],
      ["techie","Techie","Thermoactive Tear-Resistant Techie Shirt","Rocky Ridge","‘Murk Man Returns Again Once More Forever’ 의뢰 중 로키 리지 갱 은신처에서 획득하세요. ‘Ghost Town’ 완료와 스트리트 크레딧이 필요합니다."],
      ["techie","Techie","Reinforced Duolayer Techie Cargo Pants","Rancho Coronado","댐 전망대 주변의 보관함을 확인하세요."],
      ["techie","Techie","Cushioned Aramid-Sole Techie Shoes","Corpo Plaza","코르포 플라자의 잠긴 철문 뒤 보관함을 확인하세요. 기술 능력 판정이 필요합니다."]
    ].map(([setId,setName,name,location,guide])=>({
      id:"cyber-clothing-role-"+setId+"-"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),
      gameId:"cyberpunk-2077",categoryId:"cyber-clothing",subcategory:setName+" 의상 세트",name,
      description:setName+" 역할 의상 세트의 개별 부위입니다. 장착 효과보다 외형 수집을 위한 고정 배치 아이템입니다.",
      acquisition:{location,mission:guide.includes("의뢰")?"Murk Man Returns Again Once More Forever":guide.includes("I Fought the Law")?"I Fought the Law 이후 탐색":"자유 탐험 · 고정 배치 의상",guide},
      keywords:[name,setName,"역할 의상 세트","고정 수집품","Cyberpunk 2077"],rarity:"legendary",art:"assets/sprites/no-image-256.png"
    }))),
    {
      id:"ozobs-nose",gameId:"cyberpunk-2077",categoryId:"cyber-throwables",subcategory:"수류탄",
      name:"오조브의 코",description:"광대 코 모양의 폭발물을 본떠 만든 아이코닉 수류탄입니다. 오조브의 코를 날려 적을 폭발에 휘말리게 합니다.",
      acquisition:{location:"왓슨 · 리틀 차이나",mission:"보조 임무 ‘광대 보내기’ 완료",guide:"오조브가 주는 보조 임무 ‘광대 보내기(Send in the Clowns)’를 완료해 제작 사양서를 받으세요. 이후 제작 메뉴에서 오조브의 코를 제작할 수 있습니다."},
      keywords:["오조브","수류탄","폭발물","광대 보내기","아이코닉 투척 무기","Ozob's Nose"],rarity:"mythic",art:"assets/sprites/no-image-256.png"
    },
    ...([
      ["wolf-school-jacket","Wolf School Jacket","의상","일반 My Rewards","계정 보상","게임 내 MY REWARDS에 CD PROJEKT RED 계정으로 로그인하세요. 보상은 V의 아파트 보관함에 도착합니다."],
      ["galaxy-t-shirt","Galaxy T-shirt","의상","일반 My Rewards","계정 보상","게임 내 MY REWARDS에 CD PROJEKT RED 계정으로 로그인하세요. 보상은 V의 아파트 보관함에 도착합니다."],
      ["wolf-school-t-shirt","Wolf School T-shirt","의상","일반 My Rewards","계정 보상","게임 내 MY REWARDS에 CD PROJEKT RED 계정으로 로그인하세요. 보상은 V의 아파트 보관함에 도착합니다."],
      ["rarog-vest","Rarog Vest","의상","Phantom Liberty My Rewards","계정 보상","Phantom Liberty를 실행해 MY REWARDS에 로그인하세요. V의 아파트 보관함에서 받을 수 있습니다."],
      ["wild-hunt-jacket","Wild Hunt Jacket","의상","Phantom Liberty My Rewards","위쳐 3 연동 보상","The Witcher 3: Wild Hunt를 연결한 CD PROJEKT RED 계정으로 Phantom Liberty MY REWARDS에 로그인하세요. 아파트 보관함에서 받습니다."],
      ["gwent-t-shirt","GWENT T-shirt","의상","Phantom Liberty My Rewards","위쳐 3 연동 보상","The Witcher 3: Wild Hunt를 연결한 CD PROJEKT RED 계정으로 Phantom Liberty MY REWARDS에 로그인하세요. 아파트 보관함에서 받습니다."],
    ].map(([slug,name,type,source,mission,guide])=>({
      id:"cyber-reward-"+slug,gameId:"cyberpunk-2077",
      categoryId:type==="무기"?(slug==="scorch"?"cyber-handguns":"cyber-blades"):type==="기념품"?"cyber-apartment-memorabilia":"cyber-clothing",
      subcategory:type==="무기"?(slug==="scorch"?"테크 피스톨":"도검"):type==="기념품"?"MY REWARDS 기념품":"계정 연동 의상",
      name,description:"CD PROJEKT RED MY REWARDS를 통해 받을 수 있는 한정 계정 보상입니다.",
      acquisition:{location:slug==="shupe-troll-plushy"?"V의 아파트 소파": "V의 아파트 보관함",mission,guide},
      keywords:[name,"MY REWARDS",source,"계정 보상","Cyberpunk 2077"],rarity:type==="무기"?"mythic":"common",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["warehouse-watson","왓슨 북부 폐창고 퍽 조각","왓슨 · 노스사이드 외곽 창고","자유 탐험","창고 뒤편에 세 개의 차고 문이 있는 건물을 찾으세요. 안쪽 구역의 시신 옆에서 퍽 조각을 회수하세요."],
      ["japantown-ncpd","재팬타운 NCPD 사건 퍽 조각","웨스트브룩 · 재팬타운 NCPD 사건 현장","NCPD 사건 신고","NCPD 사건을 정리한 뒤 현장 뒤편 차량 트렁크를 확인하세요."],
      ["badlands-roadside","배드랜드 도로변 퍽 조각","배드랜드 · 엣지우드 농장과 다코타 사이 도로","자유 탐험","도로의 광고판을 지나 드론이 보이는 지점을 찾으세요. 길가 차량 옆 시신에서 회수하세요."],
      ["badlands-organized-crime","배드랜드 조직범죄 퍽 조각","배드랜드 · 엣지우드 농장 인근","NCPD 조직범죄 신고","조직범죄 활동을 제압하고 주요 적의 전리품을 확인하세요."],
      ["memorial-park-ncart","메모리얼 파크 역 퍽 조각","도심 · 코르포 플라자 메모리얼 파크 NCART 역","NCPD 사건 신고","메모리얼 파크 역 입구 주변의 NCPD 사건 현장을 정리하고 전리품을 확인하세요."],
      ["corpo-plaza-worker","코르포 플라자 정비공 퍽 조각","도심 · 코르포 플라자 북쪽 기반 시설","자유 탐험","드롭박스 맞은편 기반 시설을 점검하는 정비공의 시신을 수색하세요."],
      ["glen-gang-activity","글렌 갱 활동 퍽 조각","헤이우드 · 글렌 고가도로 아래","NCPD 갱 활동 신고","글렌의 고가도로 아래 갱 활동 현장을 정리하고 전리품을 확인하세요."],
      ["arroyo-riverside-garage","아로요 강변 차고 퍽 조각","산토 도밍고 · 아로요 강변 차고","NCPD 사건 신고","다리 근처 차고의 NCPD 사건 현장을 정리한 뒤 안쪽을 수색하세요."],
      ["arasaka-industrial-park","아라사카 산업단지 퍽 조각","산토 도밍고 · 아라사카 산업단지 퍼레이드 차량 창고","자유 탐험 · 위험한 게임","창고 보안 구역 3층에서 지하 통로와 연결된 보안실을 찾아 퍽 조각을 회수하세요."],
      ["rancho-coronado-garage","랜초 코로나도 정비소 퍽 조각","산토 도밍고 · 페트로켐 댐 근처 차고","NCPD 신고 범죄 현장","근처 신고 범죄 현장을 먼저 완료해야 차고 문이 열립니다. 후속 현장으로 이동해 차고 안을 수색하세요."],
      ["clampdown-darius-bale","클램프다운 퍽 조각","산토 도밍고 · NC 교도소","클램프다운","임무 후반에 다리우스 베일을 쓰러뜨린 뒤 시신을 수색하세요."]
    ].map(([slug,name,location,mission,guide])=>({
      id:"cyber-perk-shard-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-permanent-upgrades",subcategory:"퍽 조각",name,
      description:"한 번 획득하면 특전 포인트 1점을 영구적으로 얻는 퍽 조각입니다.",acquisition:{location,mission,guide},
      keywords:[name,"퍽 조각","특전 포인트","사이버펑크 2077"],rarity:"rare",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["relic-story-first","렐릭 포인트 · 송버드 첫 해금","도그타운 진입 · 송버드와 첫 대화","팬텀 리버티 주 임무","렐릭 스킬 트리를 처음 해금할 때 스토리 보상으로 포인트 3점을 받습니다."],
      ["relic-story-second","렐릭 포인트 · 송버드 추가 지원","도그타운 은신처 이후","주 임무 ‘새가 부러진 날개’","은신처를 떠난 뒤 송버드와 대화하면 스토리 보상으로 포인트 3점을 추가로 받습니다."],
      ["relic-terminal-stairs","밀리테크 데이터 터미널 · 계단 아래","도그타운 · 도로변 콘크리트 구조물 아래","자유 탐험","두 계단 아래 철판으로 가려진 벽 틈에 있는 터미널을 조사하세요."],
      ["relic-terminal-kress","밀리테크 데이터 터미널 · 크레스 스트리트","도그타운 · 크레스 스트리트 밀수 터널","자유 탐험 · 조직 활동","조직 활동 구역의 터널을 지나 초록색 문 뒤에 있는 터미널을 조사하세요."],
      ["relic-terminal-spa","밀리테크 데이터 터미널 · 웰니스 스파","도그타운 · 룩소르 하이 웰니스 스파","조직 활동","스파 조직 활동 구역의 본관 2층, 강한 적이 있는 방 뒤편 콘크리트 기둥을 확인하세요."],
      ["relic-terminal-parking","밀리테크 데이터 터미널 · 폐주차장","도그타운 중앙 · 대형 지하 주차장","자유 탐험","메크가 순찰하는 지하 주차장 근처에서 불타는 쓰레기통을 찾아 주변을 수색하세요."],
      ["relic-terminal-kress-apartment","밀리테크 데이터 터미널 · 크레스 스트리트 아파트","도그타운 · 크레스 스트리트 아파트 지상층","자유 탐험","아파트 엘리베이터로 지상층에 내려와 쓰레기봉투 옆 구석을 확인하세요."],
      ["relic-terminal-stadium","밀리테크 데이터 터미널 · 경기장 시장","도그타운 · EBM 페트로켐 경기장 시장","자유 탐험","시장 상점들을 지나 막힌 문에 도착하면 오른쪽 조각상 뒤 계단을 올라가 터미널을 조사하세요."],
      ["relic-terminal-heavy-hearts","밀리테크 데이터 터미널 · 헤비 하츠 맞은편","도그타운 북부 · 헤비 하츠 클럽 맞은편 폐건물","자유 탐험","폐건물 2층 발코니에 있는 터미널을 조사하세요."],
      ["relic-terminal-terra-cognita","밀리테크 데이터 터미널 · 테라 코그니타","도그타운 남부 · 테라 코그니타 조직 활동 구역","조직 활동","조직 활동 구역 건물의 최상층을 수색하세요. 여러 방 중 한 곳에 터미널이 있습니다."],
      ["relic-terminal-capitan-caliente","밀리테크 데이터 터미널 · 카피탄 칼리엔테","도그타운 · 카피탄 칼리엔테 식당이 있는 폐건물","주 임무 ‘루크레티아, 내 거울아’ 인근 탐험","폐허가 된 녹색 호텔 외벽 비계를 올라 꼭대기 층을 수색하세요. 지뢰가 있으니 주변을 확인하세요."]
    ].map(([slug,name,location,mission,guide])=>({
      id:"cyber-relic-point-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-permanent-upgrades",subcategory:"렐릭 포인트",name,
      description:"팬텀 리버티의 렐릭 스킬 트리 포인트를 기록합니다. 스토리 보상 또는 밀리테크 데이터 터미널 조사로 획득합니다.",
      acquisition:{location,mission,guide},keywords:[name,"렐릭 포인트","밀리테크 데이터 터미널","팬텀 리버티"],rarity:"rare",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["bait","유인"],["contagion","전염"],["cripple-movement","이동 제한"],["cyberpsychosis","사이버사이코시스"],
      ["cyberware-malfunction","사이버웨어 오작동"],["detonate-grenade","수류탄 폭파"],["memory-wipe","기억 삭제"],["overheat","과열"],
      ["ping","핑"],["reboot-optics","광학 장치 재부팅"],["request-backup","지원 요청"],["short-circuit","단락"],
      ["sonic-shock","음파 충격"],["suicide","자살"],["synapse-burnout","시냅스 소진"],["system-collapse","시스템 붕괴"],["weapon-glitch","무기 오류"]
    ].map(([slug,name])=>({
      id:"cyber-iconic-quickhack-"+slug,gameId:"cyberpunk-2077",categoryId:"cyber-iconic-quickhacks",subcategory:"아이코닉 퀵핵",name,
      description:name+" 아이코닉 퀵핵입니다. 일반 버전보다 강화된 최상위 등급 변형입니다.",
      acquisition:{location:"나이트 시티·도그타운 넷러너 상점 및 액세스 포인트",mission:"아이코닉 퀵핵 구매·제작·해킹 보상",guide:"캐릭터와 사이버덱 등급이 충분히 높아진 뒤 넷러너 상점에서 아이코닉 퀵핵 또는 제작 사양서를 확인하세요. 액세스 포인트 해킹 보상으로도 사양서나 완제품이 무작위로 등장할 수 있습니다."},
      keywords:[name,"아이코닉 퀵핵","넷러너","사이버펑크 2077"],rarity:"mythic",art:"assets/sprites/no-image-256.png"
    }))),
    ...([
      ["firecracker","파이어크래커","파워 무기 개조 부품","키메라 코어 제작","탄환을 폭발성 탄환으로 바꾸는 파워 무기용 아이코닉 개조 부품입니다."],
      ["hackatomy","해커토미","스마트 무기 개조 부품","키메라 코어 제작","명중 부위에 따라 퀵핵 효과를 일으킬 확률을 부여하는 스마트 무기용 아이코닉 개조 부품입니다."],
      ["severance","세버런스","근접 무기 개조 부품","키메라 코어 제작","체력이 낮은 적의 머리나 팔다리를 공격할 때 처형 효과를 일으킬 수 있는 근접 무기용 아이코닉 개조 부품입니다."],
      ["wallpuncher","월펀처","테크 무기 개조 부품","키메라 코어 제작","충전 시간 증가 없이 최대 200%까지 충전하고 방어 관통을 높이는 테크 무기용 아이코닉 개조 부품입니다."],
      ["disjunctor","디스준터","테크 무기 개조 부품","클램프다운 후 미겔의 선물","클램프다운을 완료하고 미겔의 후속 메시지를 기다리세요. 왓슨의 기본 아파트로 도착하는 상자를 열면 받을 수 있는 테크 무기용 아이코닉 개조 부품입니다."],
      ["prison-jumpsuit","교도소 수감복","특수 의상","클램프다운","클램프다운 임무 중 수감복을 입고 탈출하면 임무 종료 후에도 소지품에 남습니다."]
    ].map(([slug,name,subcategory,mission,description])=>({
      id:slug==="prison-jumpsuit"?"cyber-clothing-prison-jumpsuit":"cyber-iconic-mod-"+slug,
      gameId:"cyberpunk-2077",categoryId:slug==="prison-jumpsuit"?"cyber-clothing":"cyber-iconic-weapon-mods",subcategory,
      name,description:description+(mission==="키메라 코어 제작"?" 키메라 코어 하나로 네 가지 도면 중 한 가지만 제작할 수 있습니다.":""),
      acquisition:{location:slug==="prison-jumpsuit"?"산토 도밍고 · NC 교도소":"팬텀 리버티 · 나이트 시티",mission,
        guide:slug==="prison-jumpsuit"?"클램프다운 임무에서 수감복을 입은 상태로 탈출하세요. 임무 완료 후 수감복이 인벤토리에 유지됩니다.":slug==="disjunctor"?"클램프다운을 마친 뒤 게임 내 시간을 보내고 미겔의 연락을 확인하세요. 왓슨의 기본 아파트 현관 앞 배송 상자를 엽니다.":"팬텀 리버티 초반 ‘거미와 파리’에서 키메라를 처치한 뒤 활성 키메라 코어를 회수하세요. 코어 하나로 네 가지 도면 중 한 가지만 제작할 수 있습니다."},
      keywords:[name,subcategory,"사이버펑크 2077",mission],rarity:slug==="prison-jumpsuit"?"rare":"mythic",art:"assets/sprites/no-image-256.png"
    }))),
  ],
  rarities: {
    common: { name: "일반" },
    uncommon: { name: "고급" },
    rare: { name: "희귀" },
    epic: { name: "영웅" },
    legendary: { name: "전설" },
    mythic: { name: "신화" },
    lore: { name: "설정 자료" }
  }

};

// Korean display names for Cyberpunk 2077 entries added from English catalog sources.
(() => {
  const names = {};
  const add = (ids, labels) => ids.forEach((id, i) => { names[id] = labels[i]; });
  add([
    "cyber-clothing-icon-backbreaker-jacket","cyber-clothing-icon-blackout-jacket","cyber-clothing-icon-dust-devil-jacket","cyber-clothing-icon-ventilated-jacket",
    "cyber-clothing-icon-ash-utility-shirt","cyber-clothing-icon-micro-ribbed-shirt","cyber-clothing-icon-rusted-work-shirt","cyber-clothing-icon-whiteout-shirt",
    "cyber-clothing-icon-backbreaker-pants","cyber-clothing-icon-blackout-pants","cyber-clothing-icon-dust-devil-pants","cyber-clothing-icon-polyvinyl-field-pants",
    "cyber-clothing-icon-backbreaker-boots","cyber-clothing-icon-blackout-boots","cyber-clothing-icon-dust-devil-boots","cyber-clothing-icon-dust-tracker-boots"
  ], [
    "백브레이커 합성 울 안감 봄버 재킷","블랙아웃 샐비지 합성 울 안감 봄버 재킷","더스트 데빌 합성 울 안감 봄버 재킷","통풍형 합성 울 안감 봄버 재킷",
    "재 묻은 작업용 셔츠","미세 골지 작업용 셔츠","녹슨 코어 작업 셔츠","화이트아웃 작업 셔츠",
    "백브레이커 세이지브러시 방탄 무릎 보호 바지","블랙아웃 샐비지 폴리비닐 무릎 보호 바지","더스트 데빌 방탄 무릎 보호 바지","폴리비닐 야전 바지",
    "백브레이커 작업화","블랙아웃 샐비지 작업화","더스트 데빌 작업화","더스트 트래커 작업화"
  ]);
  add(["cyber-clothing-jinguji-sunbaked-shirt","cyber-clothing-jinguji-amaranthine-shirt","boar-carver"],["선베이크드 틴트 네오프렌 셔츠","반투명 아마란틴 네오프렌 셔츠","보어 카버"]);
  const jinguji = {chrome:"크롬 프로스트",umber:"글로시 엄버",luminous:"루미너스",standard:"기본형"};
  const jTypes = {shrug:"합성 모피 숄",shirt:"네오프렌 셔츠",pants:"합성 가죽 바지",boots:"네오가드 부츠"};
  for (const [variant,color] of Object.entries(jinguji)) for (const [slot,type] of Object.entries(jTypes)) {
    const id=`cyber-clothing-jinguji-${variant}-${slot}`;
    names[id]=`${color} ${type}${variant==='standard'?'':' · 진구지'}`;
  }
  const maxi = {hydro:"하이드로 블루",midnight:"미드나이트 오버드라이브",solar:"솔라 플레어",standard:"기본형",ember:"엠버 코어",pink:"핑크 펄스",quickdry:"퀵드라이",ultraviolet:"울트라바이올렛"};
  const mTypes = {jacket:"통기성 합성 고무 재킷",shirt:"나노위브 티셔츠",pants:"통기성 합성 고무 바지",shoes:"강철 보강 운동화"};
  for (const [variant,color] of Object.entries(maxi)) for (const [slot,type] of Object.entries(mTypes)) {
    const id=`cyber-clothing-maxi-${variant}-${slot}`;
    if (names[id] || !documentlessHas(id)) continue;
    names[id]=`${color} ${type}`;
  }
  function documentlessHas(id){ return id.endsWith('-jacket')||id.endsWith('-shirt')||id.endsWith('-pants')||id.endsWith('-shoes'); }
  const netLabels={aramid:"아라미드",solar:"솔라 센티널",spectral:"스펙트럴 피어"};
  for (const [variant,label] of Object.entries(netLabels)) {
    names[`cyber-clothing-netwatch-helmet-${variant}`]=`${label} 전술 바이저 방탄 헬멧`;
    names[`cyber-clothing-netwatch-suit-${variant}`]=`${label} 나노위브 작전복`;
    names[`cyber-clothing-netwatch-boots-${variant}`]=`${label} 저소음 야전 부츠`;
  }
  add(["cyber-clothing-king-coat","cyber-clothing-king-vest","cyber-clothing-king-glasses","cyber-clothing-king-pants","cyber-clothing-king-dust-devil-boots",
       "cyber-clothing-nus-headgear","cyber-clothing-nus-jacket","cyber-clothing-nus-pants","cyber-clothing-nus-boots",
       "cyber-clothing-witcher-ursine-jacket","cyber-clothing-witcher-ursine-pants","cyber-clothing-witcher-professor-spectacles"],
      ["킹의 코트","킹의 방탄 조끼","킹의 안경","킹의 바지","아이콘 아메리카 더스트 데빌 전술 부츠",
       "NUS 침투요원 머리 장비","NUS 침투요원 재킷","NUS 침투요원 바지","NUS 침투요원 부츠",
       "곰 유파 재킷","곰 유파 바지","교수의 안경"]);
  add([
    "cyber-clothing-role-cop-holo-tinted-badge-goggles","cyber-clothing-role-cop-heavy-duty-aramid-reinforced-badge-coat","cyber-clothing-role-cop-anti-puncture-neotac-pants-with-composite-lining","cyber-clothing-role-cop-waterproof-badge-combat-boots",
    "cyber-clothing-role-corporate-tactical-hybrid-glass-corporate-glasses","cyber-clothing-role-corporate-corporate-blazer-with-bulletproof-lining","cyber-clothing-role-corporate-carbonweave-silk-corporate-shirt","cyber-clothing-role-corporate-breathable-reinforced-bio-cotton-corporate-slacks","cyber-clothing-role-corporate-ergonomic-reinforced-corporate-pumps",
    "cyber-clothing-role-fixer-polycarbonate-opti-enhanced-fixer-glasses","cyber-clothing-role-fixer-trilayer-aramid-weave-fixer-skirt-with-jacket","cyber-clothing-role-fixer-heat-resistant-aramid-weave-fixer-bustier","cyber-clothing-role-fixer-protective-layer-fixer-skirt","cyber-clothing-role-fixer-elastiweave-fixer-pumps-with-reinforced-seams",
    "cyber-clothing-role-media-media-baseball-cap-with-reactive-layer","cyber-clothing-role-media-armored-media-ocuset-with-camera","cyber-clothing-role-media-laminate-armor-media-ballistic-vest","cyber-clothing-role-media-heat-resistant-nanoweave-media-shirt","cyber-clothing-role-media-anti-piercing-tactical-media-cargo-pants","cyber-clothing-role-media-lightweight-hardened-rubber-media-steel-toes",
    "cyber-clothing-role-netrunner-antisurge-ice-protected-netrunner-infovisor","cyber-clothing-role-netrunner-heat-resistant-hybridweave-netrunning-suit","cyber-clothing-role-netrunner-dura-membrane-netrunner-neotac-pants","cyber-clothing-role-netrunner-hardened-netrunner-boots-with-composite-inserts",
    "cyber-clothing-role-nomad-manganese-laminate-nomad-gas-mask","cyber-clothing-role-nomad-duolayer-microplate-mesh-nomad-jacket","cyber-clothing-role-nomad-polycarbonate-nomad-shirt-with-reinforced-seams","cyber-clothing-role-nomad-ultralight-tear-resistant-nomad-pants","cyber-clothing-role-nomad-durable-bioleather-nomad-western-boots",
    "cyber-clothing-role-rockerboy-scratch-resistant-polarized-rocker-aviators","cyber-clothing-role-rockerboy-reinforced-composite-lined-rocker-foldtop","cyber-clothing-role-rockerboy-armorweave-rocker-bra","cyber-clothing-role-rockerboy-elastic-flame-resistant-rocker-pants","cyber-clothing-role-rockerboy-puncture-resistant-rocker-ankle-boots",
    "cyber-clothing-role-solo-titanium-solo-techgogs-with-tactical-software","cyber-clothing-role-solo-heavy-shock-absorbent-solo-jacket","cyber-clothing-role-solo-ultrathin-composite-print-solo-shirt","cyber-clothing-role-solo-armor-plated-syn-leather-solo-pants","cyber-clothing-role-solo-gold-tipped-manganese-steel-solo-boots",
    "cyber-clothing-role-techie-cushioned-techie-baseball-cap","cyber-clothing-role-techie-laminated-ice-protected-techie-ocuset","cyber-clothing-role-techie-polycarbonate-nanoweave-techie-harness","cyber-clothing-role-techie-thermoactive-tear-resistant-techie-shirt","cyber-clothing-role-techie-reinforced-duolayer-techie-cargo-pants","cyber-clothing-role-techie-cushioned-aramid-sole-techie-shoes"
  ], [
    "홀로그램 배지 고글","내구성 아라미드 강화 배지 코트","복합 안감 네오택 방검 바지","방수 배지 전투화",
    "전술 하이브리드 글라스 기업인 안경","방탄 안감 기업인 재킷","카본위브 실크 기업인 셔츠","통기성 바이오 코튼 기업인 바지","인체공학 보강 기업인 구두",
    "폴리카보네이트 광학 보정 픽서 안경","삼중 아라미드 픽서 스커트 재킷","내열 아라미드 픽서 뷔스티에","보호 안감 픽서 스커트","보강 솔기 엘라스티위브 픽서 구두",
    "반응층 미디어 야구 모자","카메라 장착 미디어 고글","적층 방탄 미디어 조끼","내열 나노위브 미디어 셔츠","방검 전술 미디어 카고 바지","경량 강화 고무 미디어 안전화",
    "과전류 방지 ICE 넷러너 고글","내열 하이브리드위브 넷러닝 슈트","듀라 멤브레인 넷러너 네오택 바지","복합 보강재 넷러너 부츠",
    "망가니즈 적층 노마드 방독면","이중층 마이크로플레이트 노마드 재킷","보강 솔기 폴리카보네이트 노마드 셔츠","초경량 방수 노마드 바지","내구성 바이오가죽 노마드 웨스턴 부츠",
    "긁힘 방지 편광 록커 선글라스","복합 안감 록커 폴드톱","아머위브 록커 브라","탄성 난연 록커 바지","방검 록커 앵클 부츠",
    "전술 소프트웨어 티타늄 솔로 고글","충격 흡수 솔로 재킷","초박형 복합 소재 솔로 셔츠","장갑 보강 합성가죽 솔로 바지","금장 망가니즈강 솔로 부츠",
    "쿠션 야구 모자","ICE 차폐 적층 고글","폴리카보네이트 나노위브 테키 하네스","내열 방수 나노위브 테키 셔츠","이중층 보강 테키 카고 바지","쿠션 아라미드 밑창 테키 신발"
  ]);
  add(["cyber-reward-wolf-school-jacket","cyber-reward-galaxy-t-shirt","cyber-reward-wolf-school-t-shirt","cyber-reward-rarog-vest","cyber-reward-wild-hunt-jacket","cyber-reward-gwent-t-shirt","cyber-reward-shupe-troll-plushy"],
      ["늑대 교단 재킷","갤럭시 티셔츠","늑대 교단 티셔츠","라로그 조끼","와일드 헌트 재킷","궨트 티셔츠","슈페 트롤 인형"]);
  const makers={Archer:"아처",ARCH:"아치",Delamain:"델라메인",Shion:"시온",Legatus:"레가투스",Villefort:"빌포르",Rayfield:"레이필드",Mizutani:"미즈타니",Porsche:"포르쉐",Quadra:"쿼드라",Thorton:"손튼",Makigai:"마키가이",Herrera:"에레라",Yaiba:"야이바",Mahir:"마히르",Chevillon:"셰비용",Brennan:"브레넌",Militech:"밀리테크"};
  const carWords={Hella:"헬라",Mackinaw:"마키노",Colby:"콜비",Quartz:"쿼츠","Type-66":"타입-66",Sport:"스포츠",Shion:"시온",Legatus:"레가투스",Butte:"뷰트",Nazaré:"나자레","Jackie's":"재키",Vato:"바토",Murkmobile:"먹구름",Coyote:"코요테",Turbo:"터보",Javelina:"자벨리나",Hoon:"훈",Beast:"비스트",Saguaro:"사와로",Cthulhu:"크툴루",Racer:"레이서",Rattler:"래틀러","Grand Butte":"그랜드 뷰트",Demiurge:"데미어지",Mordred:"모드레드",Tanishi:"타니시",Outlaw:"아웃로",Weiler:"바일러",Semimaru:"세미마루",Muramasa:"무라마사",Columbus:"콜럼버스",MaiMai:"마이마이",Deleon:"델레온",Cortes:"코르테스",Hozuki:"호즈키",Apollo:"아폴로",Thrax:"트랙스",Kuma:"쿠마",Vindicator:"빈디케이터",Hoseki:"호세키",Emperor:"엠퍼러",Ragnar:"라그나르",Jefferson:"제퍼슨",Valor:"발러",Freight:"화물형",Merrimac:"메리맥",Gecko:"게코",Avenger:"어벤저",Vulture:"벌처",Locust:"로커스트",Targa:"타르가",Kusanagi:"쿠사나기",Bandit:"밴딧",Sidewinder:"사이드와인더",Cabriolet:"카브리올레",Chiaroscuro:"키아로스쿠로",Charon:"카론",Sterling:"스털링",Vigilante:"비질란테",BULITT:"불릿",Aquila:"아퀼라",Specter:"스펙터",Bonewrecker:"본브레이커",BARGHEST:"바게스트",Kobold:"코볼트",Itsumade:"이츠마데",Akashita:"아카시타",Mizuchi:"미즈치",Peacekeeper:"피스키퍼","Malina-mobile":"말리나 모빌",Samum:"사뭄",Trailbruiser:"트레일브루저",Wingate:"윙게이트",Terrier:"테리어",Caliburn:"칼리번",Hellhound:"헬하운드",Aerondight:"에론다이트",Guinevere:"기네비어",Riptide:"립타이드"};
  for (const item of window.PIXELDEX_DATA.items) {
    if (names[item.id]) item.name=names[item.id];
    if (item.id === "cyber-clothing-witcher-ursine-jacket") item.keywords.push("곰 재킷", "우르신 재킷", "곰 유파");
    if (item.id === "cyber-clothing-witcher-ursine-pants") item.keywords.push("곰 바지", "우르신 바지", "곰 유파");
    if (item.gameId==='cyberpunk-2077' && item.categoryId==='cyber-tarot') item.name=item.name.replace(/\s*\([^)]*\)$/, '');
    if (item.gameId==='cyberpunk-2077' && item.categoryId==='cyber-vehicles' && /^[A-Za-z]/.test(item.name)) {
      let label=item.name;
      for (const [en,ko] of Object.entries(makers)) label=label.replace(new RegExp('^'+en+'\\b'),ko);
      for (const [en,ko] of Object.entries(carWords)) label=label.replace(new RegExp(en.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&'),'g'),ko);
      item.name=label;
    }
    if (item.gameId==='cyberpunk-2077' && item.subcategory==='Jinguji') item.subcategory='진구지';
    if (item.gameId==='cyberpunk-2077' && item.subcategory==='ICON America') item.subcategory='아이콘 아메리카';
    if (item.gameId==='cyberpunk-2077' && item.subcategory==='NetWatch') item.subcategory='넷워치';
    if (item.gameId==='cyberpunk-2077' && item.subcategory) item.subcategory=item.subcategory.replace('Auto픽서','오토픽서').replace('Clampdown','클램프다운').replace('King 의상','킹 의상').replace('Ariadne','아리아드네').replace('Quadra','쿼드라').replace('Turbo-R','터보-R').replace('V-Tech','V-테크').replace('TwinTone','트윈톤').replace('MaxiWear','맥시웨어').replace('NUS Infiltrator','NUS 침투요원').replace('Witcher','위쳐').replace('MY REWARDS','내 보상').replace('NCPD Badge','NCPD 배지').replace('Corporate','기업인').replace('Fixer','픽서').replace('Media','미디어').replace('Netrunner','넷러너').replace('Nomad','노마드').replace('Rockerboy','록커보이').replace('Solo','솔로').replace('Techie','테키').replace('Auto픽서','오토픽서').replace('RAM 회복','RAM 회복');
  }
})();

// 코드로 직접 찍은 64×64 도트 아이콘 (이미지 없던 아이템 보충)
(() => {
  const drawnArt = [
    "ozobs-nose",
    "cyber-iconic-mod-firecracker", "cyber-iconic-mod-hackatomy", "cyber-iconic-mod-severance",
    "cyber-iconic-mod-wallpuncher", "cyber-iconic-mod-disjunctor",
    "cyber-car-paint-road-scar", "cyber-car-paint-dazzling-encore",
    "cyber-car-paint-tactical-warning", "cyber-car-paint-short-fuse-neon"
  ];
  // 타로 그라피티, 사이버웨어 외형, 영구 업그레이드, 아이코닉 사이버웨어, 아파트 기념품, 아이코닉 퀵핵, 차량, 의상은 id 접두사로 한꺼번에 연결합니다.
  const drawnPrefixes = ["cyber-tarot-", "cyber-glamdoc-", "cyber-permanent-food-", "cyber-perk-shard-", "cyber-relic-point-", "cyber-iconic-cyberware-", "cyber-apartment-", "cyber-iconic-quickhack-", "cyber-vehicle-", "cyber-autofixer-", "cyber-clothing-", "cyber-iconic-clothing-", "cyber-reward-"];
  // 붉은사막은 id 접두사가 카테고리와 겹치지 않아 카테고리 단위로 연결합니다.
  const drawnCategories = new Set(["crimson-weapons", "crimson-armor", "crimson-accessories", "crimson-equipment", "crimson-abyss-gear", "crimson-abyss", "crimson-pets", "crimson-pet-equipment", "crimson-gatherables", "crimson-ship-equipment", "crimson-insects", "crimson-legendary-insects", "crimson-paintings", "crimson-aquatic-life", "crimson-marine-algae", "crimson-dyes", "crimson-dlc-stories", "crimson-dlc-quests", "crimson-dlc-achievements", "crimson-supply-contracts", "crimson-household-collectibles", "crimson-ornaments", "crimson-small-tools", "crimson-containers", "crimson-installables", "crimson-building-manuals", "crimson-century-treasures", "crimson-upgrade-materials", "crimson-bells", "crimson-mount-gear", "crimson-legendary-animals", "crimson-animal-sightings", "crimson-aquatic-mounts", "crimson-legendary-ships", "crimson-ships", "crimson-livestock", "crimson-animal-products", "crimson-trials", "crimson-sea-legends", "crimson-management", "crimson-residences", "crimson-romance", "crimson-ocean-islands", "crimson-keepsakes"]);
  const ids = new Set(drawnArt);
  for (const item of window.PIXELDEX_DATA.items) {
    if (!ids.has(item.id) && !drawnPrefixes.some((prefix) => item.id.startsWith(prefix)) && !drawnCategories.has(item.categoryId)) continue;
    item.art = "assets/sprites/" + item.id + "-64.png";
    item.artGridSize = 64;
  }
})();
