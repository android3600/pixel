// 몬스터헌터 와일즈 대형 몬스터 원본(data/sources)을 dist/mhwilds-collectibles.js로 변환합니다.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const monsters = JSON.parse(fs.readFileSync(path.join(root, "data/sources/mhwilds-large-monsters.json"), "utf8"));
const updates = { base: "기본 게임", tu1: "타이틀 업데이트 1", tu2: "타이틀 업데이트 2", tu3: "타이틀 업데이트 3", tu4: "타이틀 업데이트 4" };
const apex = { "rey-dau": "황뢰룡", "uth-duna": "파의룡", "nu-udra": "염옥소", "jin-dahaad": "동봉룡" };
const categories = [
  { id: "mhwilds-large-monsters", gameId: "monster-hunter-wilds", name: "대형 몬스터", description: "금단의 땅에서 토벌·포획하는 대형 몬스터를 기록합니다. 무료 타이틀 업데이트 1~4 추가 몬스터를 포함합니다.", art: "assets/sprites/mhwilds-monster-rey-dau-256.png", theme: "mhwilds" }
];
const items = monsters.map(([slug, name, english, kind, update, habitats, rarity, description]) => ({
  id: `mhwilds-monster-${slug}`, gameId: "monster-hunter-wilds", categoryId: "mhwilds-large-monsters", subcategory: kind,
  name, englishName: english, description,
  acquisition: {
    location: habitats.join(" · "),
    mission: update === "base" ? (kind === "수호룡" ? "메인 스토리 · 용도의 폐허" : "메인 스토리 · 자유 탐색") : `${updates[update]} 임무`,
    guide: `${apex[slug] ? `${habitats[0]}의 생태계 정점(${apex[slug]})입니다. ` : ""}토벌하거나 포획하면 사냥 기록에 등록됩니다.`
  },
  keywords: [english, kind, updates[update], ...habitats, ...(apex[slug] ? [apex[slug], "생태계의 정점"] : [])],
  rarity, art: `assets/sprites/mhwilds-monster-${slug}-64.png`, artGridSize: 64
}));
const out = `// 몬스터헌터 와일즈 수집 기록. scripts/build-mhwilds.cjs로 생성합니다. 출처는 MHWILDS-SOURCES.md를 참고하세요.
(() => {
  const data = window.PIXELDEX_DATA;
  data.games.push({ id: "monster-hunter-wilds", name: "몬스터 헌터 와일즈", englishName: "Monster Hunter Wilds", status: "playing", cover: "assets/monster-hunter-wilds-pixel-cover.png", coverIsPixelArt: true, theme: "mhwilds" });
  data.categories.push(...${JSON.stringify(categories)});
  data.items.push(...${JSON.stringify(items, null, 0).replace(/\},\{"id"/g, '},\n{"id"')});
})();
`;
fs.writeFileSync(path.join(root, "dist/mhwilds-collectibles.js"), out);
console.log(`${items.length} items`);
