const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const unwrap = (file) => {
  let value = JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
  if (typeof value === "string") value = JSON.parse(value);
  return value;
};

const markers = unwrap("data/sources/gta6-collectibles.json");
const sourceCategories = unwrap("data/sources/gta6-category-source.json");
const progressMarkers = unwrap("data/sources/gta6-progress-markers.json");
const progressCategories = unwrap("data/sources/gta6-progress-categories.json");
const animalNames = unwrap("data/sources/gta6-animal-names.json");
const baseVehicles = unwrap("data/sources/gta6-base-vehicles-named.json");
const standardWeapons = unwrap("data/sources/gta6-standard-weapons-named.json");
const equipment = unwrap("data/sources/gta6-equipment.json");
const kentonTreasures = unwrap("data/sources/gta6-kenton-treasures.json");
const snapmaticAnimals = unwrap("data/sources/gta6-snapmatic-animals.json");
const bretTargetDecks = unwrap("data/sources/gta6-bret-target-decks.json");
const ko = require("./gta6-ko.cjs");
// Korean name first; the English original stays in englishName and keywords so it remains searchable.
const named = (english, korean) => (korean === english ? { name: english } : { name: korean, englishName: english });
const localizedNames = {
  mural: "1010 벽화",
  "ahol-street-art": "아홀 스트리트 아트",
  "book-swap": "책 교환",
  "cocaine-flamingo": "코카인 플라밍고",
  comics: "만화책",
  "hidden-package": "숨겨진 패키지",
  "luxury-watch": "명품 시계",
  magazine: "잡지·도서",
  "style-magazine": "패션 잡지",
  "message-bottle": "유리병 편지",
  meteorite: "운석",
  treasure: "보물",
  shipwreck: "난파선",
  underwater: "수중 발견물",
  playlist: "특별 플레이리스트",
  "waink-curiosity": "웨인크 기이한 장소",
  "waink-landmark": "웨인크 명소",
  "waink-sculpture": "웨인크 조형물",
  "waink-peewee": "피위 광고판",
  "waink-noflusher": "노 플러셔 태그",
  "yellow-loot-box": "노란 전리품 상자",
  "scoop-container": "스쿱 컨테이너",
  "card-americas-next-top-hooker": "아메리카 넥스트 톱 후커 카드",
  "card-backyard-wrestling": "백야드 레슬링 카드",
  "card-delights": "딜라이트 댄서 카드",
  "card-ed-comics": "에드 코믹스 유니버스 카드",
  "card-jack-of-hearts": "잭 오브 하츠 댄서 카드",
  "card-liberty-city-penetrators": "리버티 시티 페너트레이터스 카드",
  "card-liberty-city-swingers": "리버티 시티 스윙어스 카드",
  "card-liberty-city-wrath": "리버티 시티 래스 카드",
  "card-los-santos-corkers": "로스 산토스 코커스 카드",
  "card-los-santos-panic": "로스 산토스 패닉 카드",
  "card-los-santos-pounders": "로스 산토스 파운더스 카드",
  "card-nine1nine": "나인원나인 댄서 카드",
  "card-right-wing": "라이트 윙: 아메리카의 영웅 카드",
  "card-legends-of-ratface": "랫페이스의 전설 카드",
  "card-vice-city-club-de-futbol": "바이스 시티 클럽 데 푸트볼 카드",
  "card-vice-city-flamingos": "바이스 시티 플라밍고 카드",
  "card-vice-city-manatees": "바이스 시티 매너티스 카드",
  "card-vice-city-narcos": "바이스 시티 나르코스 카드"
};

const progressCategoryNames = {
  "weapon-spawn": "무기 발견 지점",
  "unique-weapon": "고유 무기 변형",
  parachuting: "낙하산 발견 지점",
  "standout-vehicle": "특별 차량 발견",
  "wyman-car": "와이먼 클래식카",
  "clothing-pickups": "의상 발견품",
  "base-jump": "베이스 점프",
  "knife-flight": "나이프 플라이트",
  "stunt-jump": "스턴트 점프",
  "under-the-bridge": "다리 밑 비행",
  meditation: "명상",
  "drone-race": "드론 타임 트라이얼",
  "shooting-range": "사격장",
  basketball: "농구 골대",
  race: "레이스",
  "race-challenge": "레이스 챌린지",
  "mini-golf": "미니 골프",
  pool: "당구",
  arcade: "아케이드 게임",
  fishing: "낚시 장소",
  hunting: "사냥 장소"
};

const progressParents = {
  weapons: "gta6-weapon-discoveries",
  vehicles: "gta6-vehicle-discoveries",
  style: "gta6-style-discoveries",
  activities: "gta6-activity-challenges"
};

const categories = [
  { id: "gta6-collectible-items", gameId: "gta-vi", name: "수집품", description: "레오니다 곳곳에서 찾는 수집 대상과 탐험 기록", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: "gta6-collectible-cards", gameId: "gta-vi", name: "수집 카드", description: "레오니다 곳곳에 흩어진 트레이딩 카드 세트", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: "gta6-weapon-discoveries", gameId: "gta-vi", name: "무기·장비 발견", description: "무기 변형과 고정 획득 지점을 기록합니다.", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: "gta6-vehicle-discoveries", gameId: "gta-vi", name: "차량 발견", description: "특별 차량과 클래식 차량 발견 지점", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: "gta6-style-discoveries", gameId: "gta-vi", name: "의상 발견", description: "지도에서 직접 발견할 수 있는 의상", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: "gta6-activity-challenges", gameId: "gta-vi", name: "활동·도전", description: "100% 달성에 포함되는 활동과 지도 도전 지점", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: "gta6-animal-discoveries", gameId: "gta-vi", name: "동물 조사", description: "레오니다 동물 도감. 관찰한 동물의 수집 상태를 기록합니다.", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: "gta6-equipment-discoveries", gameId: "gta-vi", name: "장비 기록", description: "진행 메뉴의 장비 도감 12종을 기록합니다.", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: "gta6-completion-goals", gameId: "gta-vi", name: "100% 달성 조건", description: "메인 스토리 이후 진행도 메뉴에서 확인하는 35개 완료 목표", art: "assets/sprites/no-image-256.png", theme: "gta" }
];

const categoryBySourceId = new Map();
for (const source of sourceCategories) {
  const parentId = source.group === "collectible-cards" ? "gta6-collectible-cards" : "gta6-collectible-items";
  const name = localizedNames[source.id] || source.name;
  const id = `gta6-${source.id}`;
  categoryBySourceId.set(source.id, { id, name, source });
  categories.push({
    id,
    gameId: "gta-vi",
    parentId,
    name,
    description: `${name} 위치와 수집 진행을 기록합니다.`,
    art: "assets/sprites/no-image-256.png",
    theme: "gta"
  });
}

const progressCategoryBySourceId = new Map();
for (const source of progressCategories) {
  const parentId = progressParents[source.group];
  if (!parentId) continue;
  const name = progressCategoryNames[source.id] || source.name;
  const id = `gta6-progress-${source.id}`;
  progressCategoryBySourceId.set(source.id, { id, name, source });
  categories.push({
    id,
    gameId: "gta-vi",
    parentId,
    name,
    description: `${name} 위치와 진행 상황을 기록합니다.`,
    art: "assets/sprites/no-image-256.png",
    theme: "gta"
  });
}

const animalGroups = [
  ["hunting", "사냥 동물", 61],
  ["fishing", "물고기", 35],
  ["mammals", "포유류", 18],
  ["cats-dogs", "고양이·개 품종", 34],
  ["reptiles-amphibians", "파충류·양서류", 6],
  ["birds", "조류", 60],
  ["aquatic", "수생 동물", 18],
  ["other", "기타 동물 · 이름 미확인", 23]
];
const animalCategoryByGroup = new Map();
for (const [slug, name] of animalGroups) {
  const id = `gta6-animal-${slug}`;
  const category = { id, name };
  animalCategoryByGroup.set(slug, category);
  categories.push({ id, gameId: "gta-vi", parentId: "gta6-animal-discoveries", name, description: `${name}의 조사 상태를 기록합니다.`, art: "assets/sprites/no-image-256.png", theme: "gta" });
}

const vehicleGroupNames = {
  "Aircraft": "항공기",
  "Bikes": "오토바이",
  "Cars · Coupes": "쿠페",
  "Cars · Muscle Cars": "머슬카",
  "Cars · Off-Road": "오프로드 차량",
  "Cars · Pickups": "픽업트럭",
  "Cars · Sedans": "세단",
  "Cars · Sports Cars": "스포츠카",
  "Cars · Supercars": "슈퍼카",
  "Cars · SUVs": "SUV",
  "Cars · Vans": "밴",
  "Service · Emergency": "긴급 차량",
  "Service · Industrial": "산업 차량",
  "Service · Military": "군용 차량",
  "Service · Transport": "운송 차량",
  "Service · Trucks": "트럭",
  "Service · Utility": "작업 차량",
  "Watercraft": "수상 차량"
};
const vehicleCategoryByGroup = new Map();
for (const [group, name] of Object.entries(vehicleGroupNames)) {
  const id = `gta6-base-vehicle-${group.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const category = { id, name };
  vehicleCategoryByGroup.set(group, category);
  categories.push({ id, gameId: "gta-vi", parentId: "gta6-vehicle-discoveries", name, description: `${name} 기본 모델의 발견·스캔 상태를 기록합니다.`, art: "assets/sprites/no-image-256.png", theme: "gta" });
}
const vehicleUnknownCategory = { id: "gta6-base-vehicle-unconfirmed", name: "이름 미확인 차량" };
categories.push({ id: vehicleUnknownCategory.id, gameId: "gta-vi", parentId: "gta6-vehicle-discoveries", name: vehicleUnknownCategory.name, description: "기본 차량 모델 전체 수량과 이름 공개 목록의 차이를 표시합니다.", art: "assets/sprites/no-image-256.png", theme: "gta" });

const weaponGroupNames = {
  "Pistols and revolvers (13)": "권총·리볼버",
  "SMGs (8)": "기관단총",
  "Shotguns (11)": "산탄총",
  "Rifles (11)": "소총",
  "Light machine guns, sniper rifles and heavy weapons (10)": "기관총·저격총·중화기",
  "Melee weapons (9)": "근접 무기",
  "Explosives (4, three named)": "폭발물"
};
const weaponCategoryByGroup = new Map();
for (const [group, name] of Object.entries(weaponGroupNames)) {
  const id = `gta6-standard-weapon-${Object.keys(weaponGroupNames).indexOf(group) + 1}`;
  const category = { id, name };
  weaponCategoryByGroup.set(group, category);
  categories.push({ id, gameId: "gta-vi", parentId: "gta6-weapon-discoveries", name, description: `${name} 표준 무기 목록과 획득 상태를 기록합니다.`, art: "assets/sprites/no-image-256.png", theme: "gta" });
}
const standardWeaponUnknownCategory = { id: "gta6-standard-weapon-unconfirmed", name: "이름 미확인 표준 무기" };
const variantUnknownCategory = { id: "gta6-unique-weapon-unconfirmed", name: "위치·이름 미확인 고유 무기 변형" };
categories.push(
  { id: standardWeaponUnknownCategory.id, gameId: "gta-vi", parentId: "gta6-weapon-discoveries", name: standardWeaponUnknownCategory.name, description: "표준 무기 전체 수량 중 공개 목록에서 이름이 확인되지 않은 항목입니다.", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: variantUnknownCategory.id, gameId: "gta-vi", parentId: "gta6-weapon-discoveries", name: variantUnknownCategory.name, description: "고유 변형 전체 수량과 공개 지도 위치 표식의 차이를 표시합니다.", art: "assets/sprites/no-image-256.png", theme: "gta" }
);

const mapPage = "https://www.gtabase.com/gta-6/map/";
const mapItem = (marker, category, prefix, kind) => {
  if (!category) throw new Error(`Unknown GTA 6 ${kind} category: ${marker.category}`);
  const coords = `${marker.x}, ${marker.y}`;
  const sourceUrl = `${mapPage}?feature=${encodeURIComponent(marker.category)}`;
  const { name, englishName } = named(marker.name, kind === "collectible" && marker.category.startsWith("card-") ? ko.cardName(marker.name) : ko.markerName(marker.name));
  const original = englishName ? ` 원문 이름: ${englishName}` : "";
  const label = englishName ? `“${name}”(${englishName})` : `“${name}”`;
  const hint = marker.description ? ko.description(marker.description) : "";
  const guide = hint
    ? `${hint} 지도에서 ${label} 지점을 찾으세요. 공개 지도 좌표는 ${coords}입니다.`
    : `지도에서 ${label} 지점을 찾아 확인하세요. 공개 지도 좌표는 ${coords}입니다.`;
  return {
    id: `${prefix}${marker.id}`,
    gameId: "gta-vi",
    categoryId: category.id,
    subcategory: category.name,
    name,
    ...(englishName ? { englishName } : {}),
    description: `${category.name} 항목입니다.${original}`,
    acquisition: {
      location: `레오니다 · 공개 지도 좌표 ${coords}`,
      mission: "자유 탐험 · 진행 목표 찾기",
      guide: `${guide} 위치 지도: ${sourceUrl}`
    },
    keywords: [...new Set([category.name, name, marker.name, "레오니다", "GTA 6", "수집·진행"])],
    rarity: "common",
    art: "assets/sprites/no-image-256.png",
    sourceUrl
  };
};

const items = markers.map((marker) => {
  const category = categoryBySourceId.get(marker.category);
  return mapItem(marker, category, "gta6-", "collectible");
});

const supplementalItems = progressMarkers.map((marker) => {
  const category = progressCategoryBySourceId.get(marker.category);
  return mapItem(marker, category, "gta6-progress-", "progress");
});

const catalogRecord = ({ id, category, name: english, korean = english, description, location, mission, guide, keywords = [] }) => {
  const { name, englishName } = named(english, korean);
  return {
  id,
  gameId: "gta-vi",
  categoryId: category.id,
  subcategory: category.name,
  name,
  ...(englishName ? { englishName } : {}),
  description: englishName ? `${description} 원문 이름: ${englishName}` : description,
  acquisition: { location, mission, guide },
  keywords: [...new Set([category.name, name, english, "레오니다", "GTA 6", ...keywords])],
  rarity: "common",
  art: "assets/sprites/no-image-256.png"
  };
};

const animalItems = [];
const animalSourceRanges = animalGroups.slice(0, 7);
let animalOffset = 0;
for (const [slug, name, count] of animalSourceRanges) {
  const category = animalCategoryByGroup.get(slug);
  for (const animalName of animalNames.slice(animalOffset, animalOffset + count)) {
    animalItems.push(catalogRecord({
      id: `gta6-animal-${animalItems.length + 1}`,
      category,
      name: animalName,
      korean: ko.animalName(animalName),
      description: `${name} 분류의 동물 도감 항목입니다. 관찰 후 게임 내 진행도 > 동물에서 기록 여부를 확인하세요.`,
      location: "레오니다 · 해당 동물의 서식 지역",
      mission: "자유 탐험 · 동물 관찰",
      guide: "쌍안경으로 동물을 관찰해 도감에 등록하세요. 고정 위치가 아닌 서식지 내 무작위 출현 항목입니다. 자세한 분류와 서식지 참고: https://hundomaps.com/animals/"
    }));
  }
  animalOffset += count;
}
if (animalOffset !== animalNames.length) throw new Error(`Expected 232 named animal entries, got ${animalNames.length}`);
const otherAnimalCategory = animalCategoryByGroup.get("other");
for (let i = 1; i <= 23; i++) {
  animalItems.push(catalogRecord({
    id: `gta6-animal-other-unconfirmed-${String(i).padStart(2, "0")}`,
    category: otherAnimalCategory,
    name: `이름 미확인 동물 ${String(i).padStart(2, "0")}`,
    description: "게임 내 동물 도감의 기타 분류에 포함된 것으로 집계되지만, 확인 가능한 공개 목록에서 정식 명칭이 아직 공개되지 않은 항목입니다.",
    location: "서식지 미확인",
    mission: "자유 탐험 · 동물 관찰",
    guide: "명칭과 서식지가 확인되면 이 항목을 실제 이름으로 갱신합니다. 현재 총계만 추적하는 미확인 슬롯입니다. 출처: https://hundomaps.com/animals/",
    keywords: ["미확인", "기타 동물", "255종 중 미공개"]
  }));
}

const baseVehicleItems = baseVehicles.map((vehicle, index) => {
  const category = vehicleCategoryByGroup.get(vehicle.group);
  if (!category) throw new Error(`Unknown GTA 6 vehicle group: ${vehicle.group}`);
  return catalogRecord({
    id: `gta6-base-vehicle-${index + 1}`,
    category,
    name: vehicle.name,
    korean: ko.wordName(vehicle.name),
    description: `${category.name} 분류의 기본 차량 모델입니다. WAiNK로 스캔하거나 직접 운전해 진행도에 기록하세요.`,
    location: "레오니다 · 도로 및 차량 출현 지역",
    mission: "자유 탐험 · 차량 발견",
    guide: `WAiNK 앱으로 스캔하거나 한 번 운전하면 발견 목록에 등록됩니다. 차량 목록은 https://hundomaps.com/vehicles/ 를 참고하세요.`
  });
});
for (let i = 1; i <= 8; i++) {
  baseVehicleItems.push(catalogRecord({
    id: `gta6-base-vehicle-unconfirmed-${String(i).padStart(2, "0")}`,
    category: vehicleUnknownCategory,
    name: `이름 미확인 기본 차량 ${String(i).padStart(2, "0")}`,
    description: "게임 내 기본 차량 모델 총계에는 포함되지만 공개 이름 목록에서 아직 명칭이 확인되지 않은 항목입니다.",
    location: "출현 지역 미확인",
    mission: "자유 탐험 · 차량 발견",
    guide: "차량의 정식 명칭이 확인되면 이 항목을 갱신합니다. 현재 총계만 추적하는 미확인 슬롯입니다. 출처: https://hundomaps.com/vehicles/",
    keywords: ["미확인", "기본 차량", "277종 중 미공개"]
  }));
}

const standardWeaponItems = standardWeapons.map((weapon, index) => {
  const category = weaponCategoryByGroup.get(weapon.group);
  if (!category) throw new Error(`Unknown GTA 6 weapon group: ${weapon.group}`);
  return catalogRecord({
    id: `gta6-standard-weapon-${index + 1}`,
    category,
    name: weapon.name,
    korean: ko.wordName(weapon.name),
    description: `${category.name} 분류의 표준 무기입니다. 한 번 획득하면 무기 진행도에 등록됩니다.`,
    location: "무기점·적의 무기 드롭·임무 보상",
    mission: "자유 탐험 · 무기 수집",
    guide: `무기점에서 구매하거나 적이 떨어뜨린 무기를 주우면 기록됩니다. 표준 무기 목록 참고: https://fullsweepmap.com/wiki/gta6-weapon-list/`
  });
});
standardWeaponItems.push(catalogRecord({
  id: "gta6-standard-weapon-unconfirmed-01",
  category: standardWeaponUnknownCategory,
  name: "이름 미확인 표준 무기 01",
  description: "표준 무기 전체 66종 중 공개된 명칭 목록에서 아직 확인되지 않은 1개 항목입니다.",
  location: "획득 위치 미확인",
  mission: "자유 탐험 · 무기 수집",
  guide: "정식 명칭이 확인되면 이 항목을 갱신합니다. 현재 총계만 추적하는 미확인 슬롯입니다. 출처: https://fullsweepmap.com/wiki/gta6-weapon-list/",
  keywords: ["미확인", "표준 무기", "66종 중 미공개"]
}));
for (let i = 1; i <= 13; i++) {
  standardWeaponItems.push(catalogRecord({
    id: `gta6-unique-weapon-unconfirmed-${String(i).padStart(2, "0")}`,
    category: variantUnknownCategory,
    name: `이름·위치 미확인 고유 변형 ${String(i).padStart(2, "0")}`,
    description: "고유 무기 변형 총계와 공개 지도에 올라온 고유 무기 표식 수의 차이를 추적하는 미확인 슬롯입니다.",
    location: "공개 지도 위치 미확인",
    mission: "자유 탐험 · 고유 무기 발견",
    guide: "고유 변형의 명칭 또는 획득 지점이 확인되면 이 항목을 실제 기록으로 갱신합니다. 수량 차이 참고: https://www.powerpyx.com/gta-6-collectible-guide-progress-database/",
    keywords: ["미확인", "고유 무기 변형", "130종 기준"]
  }));
}

const equipmentCategory = { id: "gta6-equipment-items", name: "도구·장비" };
categories.push({ id: equipmentCategory.id, gameId: "gta-vi", parentId: "gta6-equipment-discoveries", name: equipmentCategory.name, description: "진행 메뉴의 장비 기록을 확인합니다.", art: "assets/sprites/no-image-256.png", theme: "gta" });
const equipmentItems = equipment.map((item, index) => catalogRecord({
  id: `gta6-equipment-${index + 1}`,
  category: equipmentCategory,
  name: item.name,
  korean: ko.phrase(item.name),
  description: "스토리 진행 또는 상점 구매로 등록되는 장비입니다.",
  location: ko.placeText(item.location),
  mission: item.mission,
  guide: "진행 메뉴 > 장비에서 등록 여부를 확인하세요. 출처: https://www.powerpyx.com/gta-6-all-equipment/"
}));

const kentonCategory = { id: "gta6-kenton-treasures", name: "켄턴 난파선 보물" };
const snapmaticCategory = { id: "gta6-snapmatic-animals", name: "스냅매틱 희귀 동물" };
const bretDeckCategory = { id: "gta6-bret-target-decks", name: "브렛 사냥 타깃 덱" };
categories.push(
  { id: kentonCategory.id, gameId: "gta-vi", parentId: "gta6-collectible-items", name: kentonCategory.name, description: "켄턴의 7개 잠수 지점에서 찾는 개별 보물 41개", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: snapmaticCategory.id, gameId: "gta-vi", parentId: "gta6-animal-discoveries", name: snapmaticCategory.name, description: "브렛의 단서로 추적하는 희귀 스냅매틱 동물 9마리", art: "assets/sprites/no-image-256.png", theme: "gta" },
  { id: bretDeckCategory.id, gameId: "gta-vi", parentId: "gta6-activity-challenges", name: bretDeckCategory.name, description: "100% 완료 조건에 포함되는 브렛의 사냥 임무 15개", art: "assets/sprites/no-image-256.png", theme: "gta" }
);
const kentonItems = kentonTreasures.map((item, index) => catalogRecord({
  id: `gta6-kenton-treasure-${index + 1}`,
  category: kentonCategory,
  name: item.name,
  korean: ko.phrase(item.name),
  description: `${ko.phrase(item.set)}(${item.set}) 잠수 지점에서 회수하는 켄턴 보물입니다.`,
  location: `레오니다 해저 · ${ko.phrase(item.set)}`,
  mission: "켄턴 의뢰 · Search the Dive Sites",
  guide: `잠수 장비와 금속 탐지기를 사용해 ${ko.phrase(item.set)} 현장을 탐색하세요. 세트 보물을 모두 회수해 켄턴에게 전달해야 합니다. 위치 및 보물 목록: https://www.powerpyx.com/gta-6-all-kenton-sets-locations-search-the-dive-sites/`,
  keywords: [ko.phrase(item.set), item.set, "켄턴", "난파선", "수중 보물"]
}));
const snapmaticItems = snapmaticAnimals.map((animal, index) => catalogRecord({
  id: `gta6-snapmatic-animal-${index + 1}`,
  category: snapmaticCategory,
  name: animal.name,
  korean: ko.phrase(animal.name),
  description: "브렛의 메시지 단서를 받은 뒤 나타나는 희귀 동물 사냥·사진 의뢰입니다.",
  location: `${ko.phrase(animal.county)} · ${ko.placeText(animal.clue)}`,
  mission: "브렛의 타깃 덱·희귀 동물 의뢰",
  guide: "브렛의 단서를 먼저 받은 뒤 날씨가 맑을 때 찾아가세요. 처치 후 사체 사진을 찍어 전송하거나 안내된 방식으로 브렛에게 전달합니다. 위치 참고: https://www.powerpyx.com/gta-6-all-unique-snapmatic-animal-locations-legendary-animals/",
  keywords: [ko.phrase(animal.county), animal.county, ko.placeText(animal.clue), animal.clue, "희귀 동물", "스냅매틱"]
}));
const bretDeckItems = bretTargetDecks.map((deck, index) => catalogRecord({
  id: `gta6-bret-target-deck-${index + 1}`,
  category: bretDeckCategory,
  name: deck.name,
  korean: ko.phrase(deck.name),
  description: `브렛의 사냥 타깃 덱입니다. 지정 동물: ${ko.list(deck.targets)}.`,
  location: "레오니다 · 브렛의 메시지 단서에 표시되는 사냥 지역",
  mission: "브렛 의뢰 · Veteran Hunted 이후",
  guide: `지정 동물을 안내된 무기로 사냥하고 양호 또는 최상급 상태로 브렛에게 전달하세요. 타깃 목록: https://www.powerpyx.com/gta-6-all-brets-target-decks-locations-brets-hunts/`,
  keywords: [ko.list(deck.targets), deck.targets, "브렛", "사냥", "타깃 덱"]
}));

const goals = [
  ["story", "메인 스토리 완료", "스토리 완료", "메인 스토리를 마칩니다.", "메인 스토리의 마지막 임무를 완료하세요."],
  ["optional-tasks", "선택 임무 100개", "선택 임무 100개 완료", "선택 임무 100개를 완료합니다.", "일지와 지도에 표시되는 선택 임무를 완료하세요."],
  ["gang-operations", "갱단 작전 39개", "갱단 작전 39/39", "갱단 작전 39개를 모두 완료합니다.", "지도에서 갱단 작전을 찾아 모두 완료하세요."],
  ["bank-jobs", "은행 강도 22건", "은행 강도 22/22", "은행 강도 22건을 모두 완료합니다.", "은행 강도 임무를 모두 완료하고 금고와 서랍까지 확인하세요."],
  ["payday-loans", "페이데이 대출 7건", "페이데이 대출 7/7", "페이데이 대출 임무 7건을 완료합니다.", "페이데이 대출 임무를 모두 완료하세요."],
  ["smash-n-grabs", "스매시 앤 그랩 34건", "스매시 앤 그랩 34/35", "스매시 앤 그랩 35건 중 34건을 완료합니다.", "스매시 앤 그랩을 34건 완료하세요."],
  ["stick-ups", "강도 50건", "강도 50/91", "강도 91건 중 50건을 완료합니다.", "상점과 길거리 강도를 진행해 50건을 채우세요."],
  ["fence-narcotics", "마약 장물 $100,000", "마약 장물 판매 $100,000", "마약 장물 판매 누적액 $100,000을 달성합니다.", "장물업자에게 마약류를 판매하세요."],
  ["fence-jewelry", "보석 장물 $100,000", "보석 장물 판매 $100,000", "보석 장물 판매 누적액 $100,000을 달성합니다.", "장물업자에게 보석류를 판매하세요."],
  ["fence-marked-bills", "위조 지폐 장물 $250,000", "표시 지폐 판매 $250,000", "표시 지폐 판매 누적액 $250,000을 달성합니다.", "장물업자에게 표시 지폐를 판매하세요."],
  ["vaults", "금고 8곳", "금고 8/8", "금고 8곳을 모두 털어야 합니다.", "각 금고에서 금고 안 물품까지 챙기세요."],
  ["fence-vehicles", "차량 장물 $200,000", "차량 판매 $200,000", "차량 장물 판매 누적액 $200,000을 달성합니다.", "훔친 차량을 장물업자에게 판매하세요."],
  ["kenton-sets", "켄턴 보물 세트 5개", "켄턴 보물 세트 5/7", "켄턴 보물 세트 7개 중 5개를 완료합니다.", "켄턴의 난파선 탐사 의뢰를 따라 보물 세트를 완성하세요."],
  ["card-sets", "카드 세트 15개", "수집 카드 세트 15/18", "18개 수집 카드 세트 중 15개를 완성합니다.", "각 카드 세트에서 필요한 카드를 모으세요."],
  ["waink", "웨인크 위치 100곳", "웨인크 위치 100곳 스캔", "웨인크 위치 108곳 중 100곳을 스캔합니다.", "휴대전화 WAiNK 앱으로 주변의 스캔 대상을 기록하세요."],
  ["underwater", "수중 발견물 33개", "수중 발견물 33/33", "수중 발견물 33개를 모두 찾습니다.", "켄턴의 탐사 지역을 따라 해저 난파선과 발견물을 확인하세요."],
  ["reading", "잡지·도서·만화 30개", "읽을거리 30/34", "잡지·도서·만화와 책 교환 34종 중 30종을 읽습니다.", "중복 위치의 같은 책은 한 번만 집계됩니다."],
  ["meditation", "명상 15회", "명상 15/18", "두 주인공의 명상 총 18회 중 15회를 완료합니다.", "명상 장소에서 제이슨과 루시아 각각 한 번씩 명상할 수 있습니다."],
  ["flamingos", "코카인 플라밍고 100개", "플라밍고 100/125", "125개 중 100개의 코카인 플라밍고를 파괴합니다.", "실제 수집 대상의 부리를 확인하고 100개를 파괴하세요."],
  ["playlists", "특별 플레이리스트 2개", "플레이리스트 2/2", "특별 플레이리스트 2개를 모두 해금합니다.", "관련 포스터를 찾아 두 플레이리스트를 해금하세요."],
  ["styles", "스타일 발견 70개", "스타일 70/79", "스타일 79종 중 70종을 발견합니다.", "잡지 스타일, 문신, 명품 시계가 진행도에 포함됩니다."],
  ["races", "레이스 30회 우승", "레이스 우승 30/40", "고유 레이스 40개 중 30개에서 우승합니다.", "지도에 표시되는 레이스에 참가해 30회 우승하세요."],
  ["race-challenges", "레이스 챌린지 금메달 10개", "금메달 10/13", "레이스 챌린지 13개 중 10개에서 금메달을 얻습니다.", "각 레이스 챌린지를 금메달 등급으로 완료하세요."],
  ["shooting-ranges", "사격장 금메달 42개", "사격장 금메달 42/42", "사격장 금메달 42개를 모두 획득합니다.", "각 사격장 종목의 목표 메달을 획득하세요."],
  ["video-games", "비디오 게임 4개", "비디오 게임 4/4", "비디오 게임 4종을 모두 플레이합니다.", "아케이드와 게임 장소에서 각 게임을 한 번씩 시작하세요."],
  ["pool", "당구 상대 5명", "당구 5/7", "당구 상대 7명 중 5명을 이깁니다.", "당구 상대와 경기해 5승을 기록하세요."],
  ["mini-golf", "미니 골프 코스 2개", "미니 골프 2/3", "미니 골프 코스 3곳 중 2곳을 플레이합니다.", "서로 다른 코스 두 곳에서 경기를 완료하세요."],
  ["basketball", "농구 골대 90개", "농구 90/100", "농구 골대 100개 중 90개에서 득점합니다.", "농구 골대에서 슛을 성공시키세요."],
  ["drone-trials", "드론 타임 트라이얼 42개", "드론 타임 트라이얼 42/42", "드론 타임 트라이얼 42개를 모두 완료합니다.", "각 코스의 제한 시간 내에 결승점에 도착하세요."],
  ["stunts", "스턴트 300개", "스턴트 300/397", "전체 스턴트 397개 중 300개를 완료합니다.", "점프, 다리 밑 비행, 나이프 플라이트, 베이스 점프가 합산됩니다."],
  ["challenges", "도전 과제 70개", "도전 과제 70/80", "도전 과제 80개 중 70개를 완료합니다.", "진행 메뉴의 도전 과제 목록을 확인하세요."],
  ["bret-target-decks", "브렛 타깃 덱 15개", "브렛 타깃 덱 15/15", "브렛의 사냥 타깃 덱 15개를 모두 완료합니다.", "브렛의 의뢰를 받고 지정 동물을 사냥하세요."],
  ["vehicles-scanned", "기본 차량 200종 스캔", "차량 스캔 200/277", "기본 차량 모델 277종 중 200종을 WAiNK로 스캔합니다.", "도로와 지역을 바꿔가며 새로운 기본 차량을 스캔하세요."],
  ["standard-weapons", "일반 무기 50종", "무기 발견 50/66", "표준 무기 66종 중 50종을 한 번씩 획득합니다.", "무기는 구매하거나 적이 떨어뜨린 무기를 주워도 진행됩니다."],
  ["animals-studied", "동물 100종 연구", "동물 연구 100/255", "동물 255종 중 100종을 쌍안경으로 관찰합니다.", "사냥하지 않아도 쌍안경으로 관찰하면 진행됩니다."]
];

const goalItems = goals.map(([slug, name, target, description, guide]) => ({
  id: `gta6-goal-${slug}`,
  gameId: "gta-vi",
  categoryId: "gta6-completion-goals",
  subcategory: "100% 완료 목표",
  name,
  description: `${description} 목표: ${target}.`,
  acquisition: { location: "진행 > 통계 > 100% 완료", mission: "게임 완료 체크리스트", guide },
  keywords: ["100% 완료", target, name, "진행도"],
  rarity: "common",
  art: "assets/sprites/no-image-256.png"
}));

const catalogItems = [...animalItems, ...baseVehicleItems, ...standardWeaponItems, ...equipmentItems, ...kentonItems, ...snapmaticItems, ...bretDeckItems];

// 도감 범위. 기본값 compact는 이름 미확인 슬롯을 빼고, 같은 모양이 반복되는 위치 표식을 종류별 한 칸으로 묶습니다.
// 원본 전체(4,216칸)를 다시 만들려면 GTA6_DEX_SCOPE=full 로 실행하세요. 원본 데이터는 지우지 않습니다.
const dexScope = process.env.GTA6_DEX_SCOPE || "compact";
const detailedMarkerCategory = (id) => id.startsWith("gta6-card-") || [
  "gta6-progress-standout-vehicle",
  "gta6-progress-wyman-car",
  "gta6-progress-unique-weapon",
  "gta6-progress-clothing-pickups"
].includes(id);
const spotCategories = {
  "gta6-collectible-items": { id: "gta6-collectible-spots", name: "위치 수집품", description: "지도 곳곳에 흩어진 수집품을 종류별로 한 칸씩 기록합니다." },
  "gta6-activity-challenges": { id: "gta6-activity-spots", name: "활동 장소", description: "지도에 표시되는 활동·도전 지점을 종류별로 한 칸씩 기록합니다." },
  "gta6-weapon-discoveries": { id: "gta6-pickup-spots", name: "획득 지점", description: "무기·낙하산을 주울 수 있는 지점을 종류별로 한 칸씩 기록합니다." }
};
let outCategories = categories;
let outItems = [...items, ...supplementalItems, ...catalogItems, ...goalItems];
if (dexScope !== "full") {
  const unconfirmedIds = new Set([vehicleUnknownCategory.id, standardWeaponUnknownCategory.id, variantUnknownCategory.id]);
  const isUnconfirmed = (item) => unconfirmedIds.has(item.categoryId) || /미확인/.test(item.name);
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const markerItems = [...items, ...supplementalItems];
  const grouped = new Map();
  for (const item of markerItems) {
    if (detailedMarkerCategory(item.categoryId)) continue;
    if (!grouped.has(item.categoryId)) grouped.set(item.categoryId, []);
    grouped.get(item.categoryId).push(item);
  }
  const usedSpotCategories = new Map();
  const summaryItems = [];
  for (const [categoryId, members] of grouped) {
    const category = categoryById.get(categoryId);
    const spot = spotCategories[category.parentId];
    if (!spot) throw new Error(`No summary category for ${category.parentId}`);
    usedSpotCategories.set(spot.id, { ...spot, parentId: category.parentId });
    const first = members[0];
    const target = `${category.name} ${members.length}곳`;
    summaryItems.push({
      id: `${categoryId}-all`,
      artId: first.id,
      gameId: "gta-vi",
      categoryId: spot.id,
      subcategory: spot.name,
      name: target,
      description: `레오니다 전역에 있는 ${category.name} ${members.length}곳을 한 칸으로 묶은 항목입니다.`,
      acquisition: {
        location: `레오니다 전역 · ${members.length}곳`,
        mission: "자유 탐험 · 진행 목표 찾기",
        guide: `개별 위치는 공개 지도에서 확인하세요. 위치 지도: ${first.sourceUrl}`
      },
      keywords: [...new Set([category.name, spot.name, target, "레오니다", "GTA 6", "수집·진행"])],
      rarity: "common",
      art: "assets/sprites/no-image-256.png",
      sourceUrl: first.sourceUrl
    });
  }
  outItems = [
    ...markerItems.filter((item) => detailedMarkerCategory(item.categoryId)),
    ...summaryItems,
    ...catalogItems.filter((item) => !isUnconfirmed(item)),
    ...goalItems
  ];
  const liveCategories = new Set(outItems.map((item) => item.categoryId));
  const spotList = [...usedSpotCategories.values()].map((spot) => ({ id: spot.id, gameId: "gta-vi", parentId: spot.parentId, name: spot.name, description: spot.description, art: "assets/sprites/no-image-256.png", theme: "gta" }));
  outCategories = [...categories, ...spotList].filter((category) => !category.parentId || liveCategories.has(category.id));
  outCategories = outCategories.filter((category) => category.parentId || liveCategories.has(category.id) || outCategories.some((child) => child.parentId === category.id));
}
const output = `// GTA 6 collectibles, progression markers, and 100% goals. See GTA6-COLLECTIBLES-SOURCES.md.\n(() => {\n  const data = window.PIXELDEX_DATA;\n  data.categories.push(...${JSON.stringify(outCategories)});\n  data.items.push(...${JSON.stringify(outItems)});\n})();\n`;
fs.writeFileSync(path.join(root, "dist/gta6-collectibles.js"), output, "utf8");
console.log(`Scope ${dexScope}: ${outItems.length} entries in ${outCategories.length} categories.`);
console.log(`Source: ${items.length} collectible locations, ${supplementalItems.length} progress locations, ${animalItems.length} animal entries, ${baseVehicleItems.length} base vehicles, ${standardWeaponItems.length} weapon entries, ${equipmentItems.length} equipment entries, ${kentonItems.length} Kenton treasures, ${snapmaticItems.length} Snapmatic animals, ${bretDeckItems.length} Bret target decks, and ${goalItems.length} completion goals.`);
