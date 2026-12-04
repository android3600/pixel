// 몬스터헌터 와일즈 원본(data/sources/mhwilds-*.json)을 dist/mhwilds-collectibles.js로 변환합니다.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, "data/sources", name), "utf8"));
const updates = { base: "기본 게임", tu1: "타이틀 업데이트 1", tu2: "타이틀 업데이트 2", tu3: "타이틀 업데이트 3", tu4: "타이틀 업데이트 4" };
const apex = { "rey-dau": "황뢰룡", "uth-duna": "파의룡", "nu-udra": "염옥소", "jin-dahaad": "동봉룡" };
const sprite = (id) => `assets/sprites/${id}-64.png`;
const anywhere = "금단의 땅 각지";
const game = "monster-hunter-wilds";
const categories = [
  { id: "mhwilds-large-monsters", gameId: game, name: "대형 몬스터", description: "금단의 땅에서 토벌·포획하는 대형 몬스터를 기록합니다. 무료 타이틀 업데이트 1~4 추가 몬스터를 포함합니다.", art: "assets/sprites/mhwilds-monster-rey-dau-256.png", theme: "mhwilds" },
  { id: "mhwilds-small-monsters", gameId: game, name: "소형 몬스터", description: "필드 곳곳에서 마주치는 소형 몬스터를 기록합니다.", art: "assets/sprites/mhwilds-small-talioth-256.png", theme: "mhwilds" },
  { id: "mhwilds-endemic-life", gameId: game, name: "환경생물", description: "포획 그물로 잡아 기록하는 금단의 땅의 작은 생물입니다. 한국어 명칭이 확인된 일반 환경생물을 먼저 실었습니다.", art: "assets/sprites/mhwilds-endemic-hymstrigian-256.png", theme: "mhwilds" }
];
const large = read("mhwilds-large-monsters.json").map(([slug, name, english, kind, update, habitats, rarity, description]) => ({
  id: `mhwilds-monster-${slug}`, gameId: game, categoryId: "mhwilds-large-monsters", subcategory: kind,
  name, englishName: english, description,
  acquisition: {
    location: habitats.join(" · "),
    mission: update === "base" ? (kind === "수호룡" ? "메인 스토리 · 용도의 폐허" : "메인 스토리 · 자유 탐색") : `${updates[update]} 임무`,
    guide: `${apex[slug] ? `${habitats[0]}의 생태계 정점(${apex[slug]})입니다. ` : ""}토벌하거나 포획하면 사냥 기록에 등록됩니다.`
  },
  keywords: [english, kind, updates[update], ...habitats, ...(apex[slug] ? [apex[slug], "생태계의 정점"] : [])],
  rarity, art: sprite(`mhwilds-monster-${slug}`), artGridSize: 64
}));
const small = read("mhwilds-small-monsters.json").map(([slug, name, english, kind, habitats, description]) => ({
  id: `mhwilds-small-${slug}`, gameId: game, categoryId: "mhwilds-small-monsters", subcategory: kind,
  name, englishName: english, description,
  acquisition: { location: habitats.length ? habitats.join(" · ") : anywhere, mission: "자유 탐색", guide: "필드에서 마주쳐 쓰러뜨리면 기록됩니다." },
  keywords: [english, kind, "소형 몬스터", ...habitats], rarity: "common", art: sprite(`mhwilds-small-${slug}`), artGridSize: 64
}));
const endemic = read("mhwilds-endemic-life.json").map(([slug, name, english, habitats, rare, description]) => ({
  id: `mhwilds-endemic-${slug}`, gameId: game, categoryId: "mhwilds-endemic-life", subcategory: rare ? "희귀 환경생물" : "환경생물",
  name, englishName: english, description,
  acquisition: { location: habitats.join(" · "), mission: "자유 탐색", guide: rare ? "무리 속에 드물게 섞여 나타납니다. 포획 그물로 잡아 기록합니다." : "포획 그물로 잡아 기록합니다." },
  keywords: [english, "환경생물", ...(rare ? ["희귀", "레어 개체"] : []), ...habitats], rarity: rare ? "rare" : "common", art: sprite(`mhwilds-endemic-${slug}`), artGridSize: 64
}));
const items = [...large, ...small, ...endemic];
const out = `// 몬스터헌터 와일즈 수집 기록. scripts/build-mhwilds.cjs로 생성합니다. 출처는 MHWILDS-SOURCES.md를 참고하세요.
(() => {
  const data = window.PIXELDEX_DATA;
  data.games.push({ id: "${game}", name: "몬스터 헌터 와일즈", englishName: "Monster Hunter Wilds", status: "playing", cover: "assets/monster-hunter-wilds-pixel-cover.png", coverIsPixelArt: true, theme: "mhwilds" });
  data.categories.push(...${JSON.stringify(categories)});
  data.items.push(...${JSON.stringify(items).replace(/\},\{"id"/g, '},\n{"id"')});
})();
`;
fs.writeFileSync(path.join(root, "dist/mhwilds-collectibles.js"), out);
console.log(`${large.length} large, ${small.length} small, ${endemic.length} endemic`);
