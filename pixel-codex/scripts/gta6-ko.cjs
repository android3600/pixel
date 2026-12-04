// Korean names for GTA 6 entries. Translation tables live in data/sources/gta6-ko.json.
// Anything without a table entry keeps its English text, so new source rows never break the build.
const fs = require("node:fs");
const path = require("node:path");

const table = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../data/sources/gta6-ko.json"), "utf8"));
const { heads, hints, animals, tokens, phrases, cards } = table;
const descriptions = table.descriptions || {};

const colours = {
  Standard: "스탠더드", Gold: "골드", Silver: "실버", Bronze: "브론즈", Yellow: "노랑", Blue: "파랑", Pink: "분홍",
  Purple: "보라", Orange: "주황", "Bright Orange": "밝은 주황", Green: "초록", "Light Blue": "하늘색", Maroon: "적갈색",
  Red: "빨강", White: "흰색", "Navy Blue": "남색", "Dusty Pink": "더스티 핑크", Teal: "청록", "Deep Red": "진한 빨강"
};

const series = [
  [/^Hoop (\d+)$/, "농구 골대 $1"],
  [/^Message in a Bottle (\d+)$/, "유리병 편지 $1"],
  [/^No Flusher Tag (\d+)$/, "노 플러셔 태그 $1"]
];

const lookup = (text, ...maps) => {
  for (const map of maps) if (map[text]) return map[text];
  for (const [pattern, replacement] of series) if (pattern.test(text)) return text.replace(pattern, replacement);
  return text;
};

// "Head (hint)", "Head: hint", "Head - hint", each optionally ending in " #N".
const markerName = (name) => {
  let rest = name;
  let suffix = "";
  const numbered = rest.match(/^(.*) (#\d+)$/);
  if (numbered) { rest = numbered[1]; suffix = ` ${numbered[2]}`; }
  const paren = rest.match(/^(.*?)\s*\((.*)\)$/);
  if (paren) return `${lookup(paren[1], heads, hints)} (${lookup(paren[2], hints, heads)})${suffix}`;
  const split = rest.match(/^(.*?)(:| -) (.*)$/);
  if (split) return `${lookup(split[1], heads, hints)}${split[2]} ${lookup(split[3], hints, heads)}${suffix}`;
  return `${lookup(rest, heads, hints)}${suffix}`;
};

// "<Set> card: <Subject> (<Colour>)" — the set name comes from the category, so only the subject is shown.
const cardName = (name) => {
  const match = name.match(/^(.*?): (.*?)(?: \(([^()]*)\))?$/);
  if (!match) return lookup(name, cards);
  const subject = lookup(match[2], cards);
  return match[3] ? `${subject} (${colours[match[3]] || match[3]})` : subject;
};

// Vehicles and weapons: maker and model words are transliterated one by one; codes such as "FR36" stay as they are.
const wordName = (name) => phrases[name] || name.split(" ").map((word) => tokens[word] || word).join(" ");

const animalName = (name) => animals[name] || phrases[name] || name;
const phrase = (text) => phrases[text] || animals[text] || text;
const list = (text, separator = " · ") => text.split(separator).map(phrase).join(separator);

const places = [
  ["Belpoint Island", "벨포인트 섬"], ["Wetman Bay", "웨트먼 베이"], ["Cottonmouth Lake", "코튼마우스 호수"],
  ["Leaf Links", "리프 링크스"], ["Emerald Springs", "에메랄드 스프링스"], ["Howe Dairy", "하우 낙농장"],
  ["Wild Hog Point", "와일드 호그 포인트"], ["Buckskin Swamp", "벅스킨 늪"], ["Belville", "벨빌"], ["Hamlet", "햄릿"],
  ["Grayson", "그레이슨"], ["Brian", "브라이언"], ["Kenton", "켄턴"], ["Moses", "모지스"], ["Randy", "랜디"],
  ["Raul", "라울"], ["Zorrusso", "조루소"]
];
const placeText = (text) => places.reduce((value, [en, ko]) => value.split(en).join(ko), text);

const description = (text) => descriptions[text] || text;

module.exports = { markerName, cardName, wordName, animalName, phrase, list, placeText, description };
