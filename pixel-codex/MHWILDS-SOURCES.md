# 몬스터 헌터 와일즈 수집 데이터 출처

2026년 12월 4일 기준으로 대형 몬스터 34종을 기록합니다. 기본 게임 29종과 무료 타이틀 업데이트 추가 5종(1: 타마미츠네, 2: 라기아크루스·셀레기오스, 3: 오메가 플라네테스, 4: 고그마지오스)입니다.

- 몬스터 목록·분류·서식지: [MH Wilds Build 몬스터 목록](https://www.mhwildsbuild.com/monsters) (Ver. 1.043 기준), [Fextralife Large Monsters](https://monsterhunterwilds.wiki.fextralife.com/Large_Monsters)
- 한국어 공식 명칭: [인벤 몬스터 헌터 와일즈 DB](https://mhf.inven.co.kr/db/mhwilds/monster/) 페이지 제목, 나무위키 `몬스터 헌터 와일즈/지형` 문서(지역명·생태계 정점 이명)
- 지역명: 경계의 모래 평원, 주홍빛 숲, 기름 솟는 계곡, 빙무의 절벽, 용도의 폐허
- 확장팩 신규 몬스터는 한국어 공식 명칭과 출시 정보를 확인하지 못해 넣지 않았습니다.
- 설명문은 공개 정보를 바탕으로 직접 쓴 짧은 요약입니다. 몬스터 아이콘은 원본 이미지를 볼 수 없어 이름·분류·알려진 특징으로 해석한 64×64 도트(`scripts/pixel-art/mhwilds_monsters.py`)이고, 표지는 오리지널 도트 장면(`scripts/pixel-art/mhwilds_cover.py`)입니다.

`data/sources/mhwilds-large-monsters.json`을 고친 뒤 `node scripts/build-mhwilds.cjs`로 `dist/mhwilds-collectibles.js`를 다시 만듭니다.
