# 몬스터 헌터 와일즈 수집 데이터 출처

2026년 12월 4일 기준으로 대형 몬스터 34종, 소형 몬스터 19종, 환경생물 30종을 기록합니다.

## 대형 몬스터 34종

기본 게임 29종과 무료 타이틀 업데이트 추가 5종(1: 타마미츠네, 2: 라기아크루스·셀레기오스, 3: 오메가 플라네테스, 4: 고그마지오스)입니다.

- 목록·분류·서식지: [MH Wilds Build 몬스터 목록](https://www.mhwildsbuild.com/monsters) (Ver. 1.043 기준), [Fextralife Large Monsters](https://monsterhunterwilds.wiki.fextralife.com/Large_Monsters)
- 한국어 명칭: 게임 데이터 기반 [Kiranico 한국어 몬스터 목록](https://mhwilds.kiranico.com/ko/data/monsters), [인벤 와일즈 DB](https://mhf.inven.co.kr/db/mhwilds/monster/)
- 지역명과 생태계 정점 이명: 나무위키 `몬스터 헌터 와일즈/지형`
- 확장팩 신규 몬스터는 한국어 명칭과 출시 정보를 확인하지 못해 넣지 않았습니다.

## 소형 몬스터 19종

- 한국어 명칭: [Kiranico 한국어 몬스터 목록](https://mhwilds.kiranico.com/ko/data/monsters)의 소형 몬스터 전체(가축종 달루토돈과 케라토노스 암수는 한 항목으로 합침, 아이루 훈련용 통은 제외)
- 분류는 [Monster Hunter Wiki](https://monsterhunterwiki.org/wiki/MHWilds/Monsters)를 따랐습니다. 브브라치카(Bulaqchi)와 네마라치카(Comaqchi)의 영어명 대응은 이름 음역으로 추정했습니다.
- 서식지가 출처에 명시되지 않은 종은 `금단의 땅 각지`로 표시합니다.

## 환경생물 30종

- 한국어 명칭·영어명·서식지·희귀 여부: 나무위키 `환경생물/와일즈`의 일반 환경생물 항목
- 같은 문서의 낚시(대형 어종)와 확장팩 환경생물, 영어 자료에만 있는 게·도마뱀·해파리 등 약 40종은 한국어 명칭을 확인하지 못해 아직 넣지 않았습니다.

## 이미지와 설명

- 설명문은 공개 정보를 바탕으로 직접 쓴 짧은 요약입니다.
- 모든 아이콘은 원본 이미지를 볼 수 없어 이름·분류·알려진 특징으로 해석한 64×64 도트(`scripts/pixel-art/mhwilds_monsters.py`)이고, 표지는 오리지널 도트 장면(`scripts/pixel-art/mhwilds_cover.py`)입니다.

`data/sources/mhwilds-*.json`을 고친 뒤 `node scripts/build-mhwilds.cjs`로 `dist/mhwilds-collectibles.js`를 다시 만듭니다.
