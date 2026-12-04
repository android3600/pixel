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

// Location hints. Whole hints are looked up first, then sentence by sentence; "-" marks a sentence to drop.
const sentences = table.sentences || {};
const sets = {
  "America's Next Top Hooker": "아메리카 넥스트 톱 후커", "Backyard Wrestling": "백야드 레슬링", "Delights": "딜라이츠",
  "Ed Comics Universe": "에드 코믹스 유니버스", "Jack of Hearts": "잭 오브 하츠", "Liberty City Penetrators": "리버티 시티 페너트레이터스",
  "Liberty City Swingers": "리버티 시티 스윙어스", "Liberty City Wrath": "리버티 시티 래스", "Los Santos Corkers": "로스 산토스 코커스",
  "Los Santos Panic": "로스 산토스 패닉", "Los Santos Pounders": "로스 산토스 파운더스", "Nine1Nine": "나인원나인",
  "The Legends of Ratface": "랫페이스의 전설", "Legends of Ratface": "랫페이스의 전설", "Vice City Club De Fútbol": "바이스 시티 클럽 데 푸트볼",
  "Vice City Flamingos": "바이스 시티 플라밍고", "Vice City Manatees": "바이스 시티 매너티스", "Vice City Narcos": "바이스 시티 나르코스",
  "Narcos": "나르코스", "Standard": "스탠더드"
};
const cardTerms = [...Object.entries(sets), ...Object.entries(cards).filter(([en]) => !en.includes(":") && en.length > 3)]
  .sort((left, right) => right[0].length - left[0].length);
const cardText = (text) => {
  let value = text;
  const done = [];
  for (const [en, kr] of cardTerms) {
    if (!value.includes(en)) continue;
    value = value.split(en).join(`\u0000${done.length}\u0000`);
    done.push(kr);
  }
  return value.replace(/\u0000(\d+)\u0000/g, (_, index) => done[Number(index)]).replace(/: /g, " ");
};
const abbreviation = /(?:\b(?:Dr|St|Mr|Mrs|Jr|vs|No|Blvd|Ave|approx|Mt|Rd|Ft|ft|etc|E\.g|e\.g|i\.e)|\b[A-Z])\.$/;
const splitSentences = (text) => {
  const out = [];
  for (const part of text.split(/(?<=[.!?])\s+(?=[A-Z0-9$"'“(¡])/)) {
    if (out.length && abbreviation.test(out[out.length - 1])) out[out.length - 1] += ` ${part}`;
    else out.push(part);
  }
  return out;
};
const found = { cash: "현금을", money: "돈을", drugs: "마약을", jewelry: "보석을" };
const sentence = (text) => {
  if (sentences[text]) return sentences[text];
  if (text === "Random contents (a card, cash, jewelry...).") return "내용물은 무작위입니다(카드, 현금, 보석 등).";
  let match = text.match(/^(?:A member|Members) found the (.+?) cards? (?:\((.+?)\) )?here\.$/) || text.match(/^A member found the (.+?) card()\.$/);
  if (match) return `여기서 ${cardText(match[1].replace(/ card$/, ""))} 카드${match[2] ? `(${cardText(match[2])})` : ""}를 찾았다는 제보가 있습니다.`;
  match = text.match(/^A member found (cash|money|drugs|jewelry|\$[\d,]+)(?: in it| in cash)?\.$/);
  if (match) return `${found[match[1]] || `현금 ${match[1]}를`} 찾았다는 제보가 있습니다.`;
  match = text.match(/^Challenge: Land the jump (going over (\d+)mph|on Interstate (\d+)|with a distance over (\d+)ft)\.$/);
  if (match) {
    if (match[2]) return `도전: 시속 ${match[2]}마일 이상으로 점프해 착지하세요.`;
    if (match[3]) return `도전: ${match[3]}번 주간고속도로 위에 착지하세요.`;
    return `도전: ${match[4]}피트 이상 거리로 점프해 착지하세요.`;
  }
  return text;
};
const description = (text) => descriptions[text]
  || splitSentences(text).map(sentence).filter((value) => value !== "-").join(" ");

module.exports = { markerName, cardName, wordName, animalName, phrase, list, placeText, description };
