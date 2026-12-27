// 교재 QR이 가리키는 「더 보기」 화면의 내용. 열쇠는 교재에 인쇄되므로 바꾸지 않는다(내용은 바꿔도 된다).
export const GO = {
  's41-u01-1': {
    unit: '4학년 1학기 · 자석의 이용', title: '자석과 물체',
    labs: [
      { kind: 'v2', lab: 'mag-stick', title: '붙을까, 안 붙을까' },
      { kind: 'v2', lab: 'mag-clips', title: '어디에 가장 많이 붙을까' },
    ],
    videos: [{ id: 'uI6t5HGjHDQ', title: '네오디뮴 자석의 강력함은 어디까지?', by: 'YTN 사이언스' }],
    book: 's41-u01',
  },
  's41-u01-2': {
    unit: '4학년 1학기 · 자석의 이용', title: '자석과 자석',
    labs: [
      { kind: 'v2', lab: 'mag-push', title: '밀까, 당길까' },
      { kind: 'v2', lab: 'mag-compass', title: '나침반 따라 돌기' },
      { kind: 'v2', lab: 'ring-tower', title: '고리 자석 탑 쌓기', ask: '고리를 뒤집으면 어느 틈이 뜨는지 먼저 예상해요.' },
    ],
    videos: [
      { id: 'fI24_1itvho', title: '자석을 반으로 자르면 어떻게 될까?', by: 'YTN 사이언스' },
      { id: 'HQfP0iuEsIM', title: '초전도체 자기부상 실험', by: 'YTN 사이언스' },
    ],
    book: 's41-u01',
  },
  's41-u02-1': {
    unit: '4학년 1학기 · 물의 상태 변화', title: '물이 얼 때',
    labs: [
      { kind: 'v2', lab: 'freeze', title: '물이 얼면 어떻게 달라질까', guide: ['물의 양을 골라요.', '「얼리기」를 눌러 높이와 무게를 지켜봐요.'] },
    ],
    videos: [
      { id: 'IlTlNkgw7vY', title: '물에 뜨는 얼음, 식용유에는 어떻게 될까?', by: 'YTN 사이언스' },
    ],
    book: 's41-u02',
  },
  's41-u02-2': {
    unit: '4학년 1학기 · 물의 상태 변화', title: '물방울이 맺힐 때',
    labs: [
      { kind: 'v2', lab: 'humidifier', title: '차가운 판에 맺히는 물방울', guide: ['물과 판의 온도를 골라요.', '「실험 시작」을 누르고 판 아래를 살펴봐요.'] },
    ],
    book: 's41-u02',
  },
  's41-u03-1': {
    unit: '4학년 1학기 · 땅의 변화', title: '흐르는 물과 땅',
    labs: [
      { kind: 'v2', lab: 'hill', title: '흙 언덕에 물 붓기', guide: ['경사와 물의 양을 골라요.', '「물 붓기」를 누른 채로 흙이 어디서 깎이는지 봐요.'] },
    ],
    book: 's41-u03',
  },
  's41-u03-2': {
    unit: '4학년 1학기 · 땅의 변화', title: '화산',
    labs: [
      { kind: 'v2', lab: 'volcano', title: '화산 모형과 암석' },
    ],
    videos: [
      { id: 'fVAhFLRzEBU', title: '하와이 화산 폭발, 원리는?', by: 'YTN 사이언스' },
    ],
    book: 's41-u03',
  },
  's41-u03-3': {
    unit: '4학년 1학기 · 땅의 변화', title: '지진',
    labs: [
      { kind: 'v2', lab: 'quake', title: '흔들려도 버티는 집', guide: ['미는 힘과 집을 골라요.', '「밀기」를 눌러 집이 어떻게 되는지 봐요.'] },
    ],
    videos: [
      { id: 'OshKmeBwZP4', title: '지진의 원리는 무엇일까?', by: 'YTN 사이언스' },
      { id: 'qAFb6Do5q6Q', title: '지진으로부터 건물을 보호하는 내진설계', by: 'YTN 사이언스' },
    ],
    book: 's41-u03',
  },
  's41-u04-1': {
    unit: '4학년 1학기 · 다양한 생물과 우리 생활', title: '효모와 반죽',
    labs: [
      { kind: 'v2', lab: 'bread', title: '따뜻한 물과 찬물의 반죽', guide: ['반죽에 넣을 물의 온도를 골라요.', '「발효시키기」를 눌러 40분 동안 지켜봐요.'] },
    ],
    videos: [
      { id: 'oRYbJDXJ6-s', title: '맛있는 빵의 비밀, 이스트', by: 'YTN 사이언스' },
      { id: 'IijNlvDxiiM', title: '효모의 모습을 눈으로 볼 수 있을까?', by: 'YTN 사이언스' },
    ],
    book: 's41-u04',
  },
  's42-u01-1': {
    unit: '4학년 2학기 · 밤하늘 관찰', title: '달의 구덩이와 모양 변화',
    labs: [
      { kind: 'v2', lab: 'crater', title: '구슬을 떨어뜨려 구덩이 만들기' },
      { kind: 'v2', lab: 'moonphase', title: '날짜를 넘기며 달 모양 보기' },
    ],
    videos: [
      { id: 'DCbNOUIOJoI', title: '[별별실험실] 우주의 아름다운 동반자, 지구와 달', by: 'YTN 사이언스' },
    ],
    book: 's42-u01',
  },
  's42-u01-2': {
    unit: '4학년 2학기 · 밤하늘 관찰', title: '태양계 행성',
    labs: [
      { kind: 'v2', lab: 'planets', title: '행성을 차례대로 놓고 크기 비교하기' },
    ],
    videos: [
      { id: 'hjhSYLaZ2BQ', title: '태양계 행성 중 가장 큰 목성, 지구보다 부피가 1,300배 크다?', by: 'YTN 사이언스' },
    ],
    book: 's42-u01',
  },
  's42-u02-1': {
    unit: '4학년 2학기 · 생물과 환경', title: '생물의 양분과 먹이 관계',
    labs: [
      { kind: 'v2', lab: 'foodweb', title: '실로 먹이 관계 잇기' },
      { kind: 'v2', lab: 'nutrient', title: '양분을 얻는 방법으로 나누기' },
    ],
    book: 's42-u02',
  },
  's42-u02-2': {
    unit: '4학년 2학기 · 생물과 환경', title: '강물과 사는 동물',
    labs: [
      { kind: 'v2', lab: 'river', title: '뜰채로 강 속 동물 살펴보기' },
    ],
    videos: [
      { id: 'sTHVC5hSnek', title: '강물 속 작은 생명 탐사기, 다슬기의 비밀 [현장답사 걸어보고서]', by: 'YTN 사이언스' },
      { id: 'GUItP8CA1fU', title: '죽음의 하천에서 자연 하천으로 변신한 탄천', by: 'YTN 사이언스' },
    ],
    book: 's42-u02',
  },
  's42-u03-1': {
    unit: '4학년 2학기 · 여러 가지 기체', title: '기체의 무게와 부피',
    labs: [
      { kind: 'v2', lab: 'gas-weigh', title: '공기를 더 넣으면 무거워질까' },
      { kind: 'v2', lab: 'gas-syringe', title: '공기와 물 주사기 누르기' },
    ],
    videos: [
      { id: 'FOvRFadkhPE', title: '[별별실험실] 공기의 힘이 이렇게 세다고? 기압', by: 'YTN 사이언스' },
    ],
    book: 's42-u03',
  },
  's42-u03-2': {
    unit: '4학년 2학기 · 여러 가지 기체', title: '여러 가지 기체와 이용',
    labs: [
      { kind: 'v2', lab: 'gas-oxygen', title: '산소 모으기' },
      { kind: 'v2', lab: 'gas-incense', title: '향불로 산소 찾기' },
    ],
    videos: [
      { id: '4PKizsx3LHI', title: '우리 생활에 밀접한 기체들', by: 'YTN 사이언스' },
    ],
    book: 's42-u03',
  },
  's42-u04-1': {
    unit: '4학년 2학기 · 기후변화와 우리 생활', title: '기후변화와 그 영향',
    labs: [
      { kind: 'v2', lab: 'sea-rise', title: '바닷물이 높아지면 어디가 잠길까' },
    ],
    videos: [
      { id: '5bclZiXWBYo', title: '[날씨학개론] 기후변화로 해수면 상승…물에 잠기는 도시들', by: 'YTN 사이언스' },
    ],
    book: 's42-u04',
  },
  's42-u04-2': {
    unit: '4학년 2학기 · 기후변화와 우리 생활', title: '기후변화에 대응하기',
    labs: [
      { kind: 'v2', lab: 'low-carbon', title: '나의 하루와 온실가스' },
    ],
    videos: [
      { id: 'DJxmOrLw_yQ', title: '당신의 \'탄소 발자국\' 오늘 얼마나?', by: 'YTN 사이언스' },
      { id: 'Q_27dQO0c_Q', title: '[핫클립] 일상 속 탄소 발자국을 줄이기 위해', by: 'YTN 사이언스' },
    ],
    book: 's42-u04',
  },
  's31-u01-1': {
    unit: '3학년 1학기 · 힘과 우리 생활', title: '밀고, 수평 잡아요',
    labs: [
      { kind: 'v2', lab: 'push-cart', title: '빈 수레와 짐 실은 수레 밀기' },
      { kind: 'v2', lab: 'level-board', title: '나무판 수평 잡기' },
    ],
    book: 's31-u01',
  },
  's31-u01-2': {
    unit: '3학년 1학기 · 힘과 우리 생활', title: '무게를 재고, 빗면으로 올려요',
    labs: [
      { kind: 'v2', lab: 'bead-scale', title: '바둑돌로 무게 재기' },
      { kind: 'v2', lab: 'ramp-pull', title: '똑바로 들기와 빗면으로 끌기' },
    ],
    videos: [
      { id: 'rYtA3xqFQW0', title: '[오늘의 과학실] 힘을 아껴! 지레의 원리', by: 'YTN 사이언스' },
    ],
    book: 's31-u01',
  },
  's31-u02-1': {
    unit: '3학년 1학기 · 동물의 생활', title: '기준을 정해 나누어요',
    labs: [
      { kind: 'v2', lab: 'animal-sort', title: '동물 카드 나누기' },
    ],
    book: 's31-u02',
  },
  's31-u02-2': {
    unit: '3학년 1학기 · 동물의 생활', title: '동물이 사는 곳을 찾아요',
    labs: [
      { kind: 'v2', lab: 'animal-home', title: '동물을 사는 곳에 놓기' },
    ],
    videos: [
      { id: 'Wsgz0MsVVjs', title: '동물들이 사막에서 살아남는 방법 [핫클립]', by: 'YTN 사이언스' },
      { id: 'AvdlSjKMfSw', title: '세상에서 가장 작은 여우, \'사막여우\'', by: 'YTN 사이언스' },
    ],
    book: 's31-u02',
  },
  's31-u03-1': {
    unit: '3학년 1학기 · 식물의 생활', title: '잎맥 본뜨기와 잎 분류하기',
    labs: [
      { kind: 'v2', lab: 'veinrub', title: '잎맥 본뜨기' },
      { kind: 'v2', lab: 'leafsort', title: '잎 분류하기' },
    ],
    book: 's31-u03',
  },
  's31-u03-2': {
    unit: '3학년 1학기 · 식물의 생활', title: '부레옥잠과 연못 식물',
    labs: [
      { kind: 'v2', lab: 'petiole', title: '부레옥잠 잎자루 속 보기' },
      { kind: 'v2', lab: 'pondplant', title: '연못에 식물 심기' },
    ],
    videos: [
      { id: 'rVL0Mt9yl_w', title: '[핫클립] 부유 식물 부레옥잠, 물에 뜨는 이유', by: 'YTN 사이언스' },
    ],
    book: 's31-u03',
  },
  's31-u04-1': {
    unit: '3학년 1학기 · 생물의 한살이', title: '배추흰나비의 한살이',
    labs: [
      { kind: 'v2', lab: 'cabbage', title: '배추흰나비 키우기' },
    ],
    videos: [
      { id: 'aRTSJDUoE4I', title: '배추흰나비', by: 'YTN' },
    ],
    book: 's31-u04',
  },
  's31-u04-2': {
    unit: '3학년 1학기 · 생물의 한살이', title: '강낭콩이 싹트고 자라는 조건',
    labs: [
      { kind: 'v2', lab: 'germ', title: '씨가 싹트는 조건' },
      { kind: 'v2', lab: 'beangrow', title: '물과 햇빛과 식물의 자람' },
    ],
    book: 's31-u04',
  },
  's32-u03-1': {
    unit: '3학년 2학기 · 소리의 성질', title: '북을 치고, 자를 튕겨요',
    labs: [
      { kind: 'v2', lab: 'drum-hit', title: '북을 살살, 세게 치기' },
      { kind: 'v2', lab: 'ruler-pitch', title: '자를 튕겨 높낮이 견주기' },
    ],
    videos: [
      { id: 'FDpDVEFz-iM', title: '[핫클립] 소리는 어떻게 생겨나는 것일까?', by: 'YTN 사이언스' },
    ],
    book: 's32-u03',
  },
  's32-u03-2': {
    unit: '3학년 2학기 · 소리의 성질', title: '책상과 실로 소리를 들어요',
    labs: [
      { kind: 'v2', lab: 'desk-ear', title: '책상에 귀 대고 듣기' },
      { kind: 'v2', lab: 'string-phone', title: '실 전화기로 말하기' },
    ],
    videos: [
      { id: 'tYC9qM0HMMk', title: '[톡 쏘는 과학 사이다] 응답하라! 종이컵 전화기', by: 'YTN 사이언스' },
    ],
    book: 's32-u03',
  },
  's32-u04-1': {
    unit: '3학년 2학기 · 감염병과 건강한 생활', title: '반짝이 손이 퍼져요',
    labs: [
      { kind: 'v2', lab: 'glitter-shake', title: '반짝이 손으로 악수하기' },
    ],
    videos: [
      { id: 'bkwa4ry4B6w', title: '씻지 않은 손은 얼마나 더러울까? [핫클립]', by: 'YTN 사이언스' },
    ],
    book: 's32-u04',
  },
  's32-u04-2': {
    unit: '3학년 2학기 · 감염병과 건강한 생활', title: '손을 씻고, 기침을 가려요',
    labs: [
      { kind: 'v2', lab: 'hand-wash', title: '구석구석 손 씻기' },
      { kind: 'v2', lab: 'cough-cover', title: '기침 가리고 손잡이 잡기' },
    ],
    videos: [
      { id: 'bYfuzbziaBU', title: '[질병청 실험맨] 손씻기, 이렇게 하면 세균 걱정 끝!?', by: '질병관리청' },
    ],
    book: 's32-u04',
  },
  's32-u01-1': {
    unit: '3학년 2학기 · 물체와 물질', title: '네 가지 물질을 견줘요',
    labs: [
      { kind: 'v2', lab: 'mat-float', title: '네 막대를 물에 넣기' },
      { kind: 'v2', lab: 'mat-bend', title: '네 막대에 추 올리기' },
    ],
    book: 's32-u01',
  },
  's32-u01-2': {
    unit: '3학년 2학기 · 물체와 물질', title: '고체, 액체, 공기를 알아봐요',
    labs: [
      { kind: 'v2', lab: 'state-shape', title: '나무토막과 주스 옮겨 담기' },
      { kind: 'v2', lab: 'state-air', title: '컵을 물속에 눌러 보기' },
    ],
    book: 's32-u01',
  },
  's32-u02-1': {
    unit: '3학년 2학기 · 지구와 바다', title: '바다를 세고, 바닷물을 끓여요',
    labs: [
      { kind: 'v2', lab: 'earth-map', title: '지도 칸을 색칠해 세기' },
      { kind: 'v2', lab: 'sea-evap', title: '바닷물과 수돗물 끓이기' },
    ],
    videos: [
      { id: 'nSfRz_9t_to', title: '[과학다반사] 이보다 짠내나는 실험은 없다! 바닷물과 땀으로 소금 만들기!', by: 'YTN 사이언스' },
    ],
    book: 's32-u02',
  },
  's32-u02-2': {
    unit: '3학년 2학기 · 지구와 바다', title: '밀물과 썰물을 지켜봐요',
    labs: [
      { kind: 'v2', lab: 'sea-tide', title: '하루 동안 바닷가 물 높이 재기' },
    ],
    book: 's32-u02',
  },
  's51-u03-1': {
    unit: '5학년 1학기 · 용해와 용액', title: '녹기 전과 녹은 뒤, 얼마나 녹을까?',
    labs: [
      { kind: 'v2', lab: 'dissolve-weigh', title: '녹기 전과 녹은 뒤의 무게 재기' },
      { kind: 'v2', lab: 'spoon-limit', title: '어떤 가루가 가장 많이 녹을까?' },
    ],
    videos: [
      { id: '0cVdXTSoVvw', title: '각설탕, 물에 넣어도 안 녹는다?', by: 'YTN 사이언스' },
    ],
    book: 's51-u03',
  },
  's51-u03-2': {
    unit: '5학년 1학기 · 용해와 용액', title: '진하기가 다른 용액',
    labs: [
      { kind: 'v2', lab: 'sugar-shade', title: '황설탕물의 진하기 견주기' },
      { kind: 'v2', lab: 'quail-float', title: '메추리알 띄우기' },
    ],
    videos: [
      { id: 'zT1ws_gmdKE', title: '사해 바다에 누워서 책 보기, 진짜 가능할까?', by: 'EBS 세계테마기행' },
    ],
    book: 's51-u03',
  },
  's51-u04-1': {
    unit: '5학년 1학기 · 우리 몸의 구조와 기능', title: '몸을 움직이고 음식물 소화하기',
    labs: [
      { kind: 'v2', lab: 'arm-bag', title: '팔 모형 움직이기' },
      { kind: 'v2', lab: 'food-path', title: '음식물이 지나가는 길' },
    ],
    videos: [
      { id: '-F-ZDxwEKhE', title: '[핫클립] 긴밀하게 영향을 주고받는 뼈와 근육', by: 'YTN 사이언스' },
    ],
    book: 's51-u04',
  },
  's51-u04-2': {
    unit: '5학년 1학기 · 우리 몸의 구조와 기능', title: '숨 쉬고 혈액 보내기',
    labs: [
      { kind: 'v2', lab: 'lung-bottle', title: '숨 쉬는 폐 모형' },
      { kind: 'v2', lab: 'heart-pump', title: '펌프로 심장이 하는 일 알아보기' },
    ],
    book: 's51-u04',
  },
  's51-u01-1': {
    unit: '5학년 1학기 · 지층과 화석', title: '지층과 퇴적암',
    labs: [
      { kind: 'v2', lab: 'strata-pour', title: '층은 어떤 차례로 쌓일까요?' },
      { kind: 'v2', lab: 'rock-lens', title: '이암, 사암, 역암 관찰하기' },
    ],
    book: 's51-u01',
  },
  's51-u01-2': {
    unit: '5학년 1학기 · 지층과 화석', title: '화석',
    labs: [
      { kind: 'v2', lab: 'fossil-mold', title: '화석 모형 만들기' },
      { kind: 'v2', lab: 'fossil-env', title: '화석으로 옛날 환경 알아내기' },
    ],
    videos: [
      { id: 'uBSMmOJcfho', title: '[핫클립] 공룡의 생태 환경을 알 수 있는 발바닥 화석', by: 'YTN 사이언스' },
      { id: 'F7A4mv2xtqM', title: '화석을 통해 알아보는 한반도의 역사', by: 'YTN 사이언스' },
    ],
    book: 's51-u01',
  },
  's51-u02-1': {
    unit: '5학년 1학기 · 빛의 성질', title: '빛의 직진과 거울',
    labs: [
      { kind: 'v2', lab: 'light-holes', title: '구멍 뚫린 판 세 개를 빛이 지나가요' },
      { kind: 'v2', lab: 'light-mirror', title: '평면거울에 빛 비추기' },
    ],
    videos: [
      { id: '5LLQtTXjxJ8', title: '[교과서 속 숨은과학찾기] 빛의 반사와 굴절', by: 'YTN 사이언스' },
    ],
    book: 's51-u02',
  },
  's51-u02-2': {
    unit: '5학년 1학기 · 빛의 성질', title: '꺾이는 빛과 렌즈',
    labs: [
      { kind: 'v2', lab: 'light-water', title: '빛이 물을 만나면?' },
      { kind: 'v2', lab: 'light-lens', title: '나란한 빛과 두 렌즈' },
    ],
    videos: [
      { id: 'sFiT6c287Tk', title: '간단한 실험으로 알아보는 빛의 굴절', by: 'YTN 사이언스' },
      { id: 'qdGhpe2JxYo', title: '[핫클립] 물 돋보기는 볼록렌즈만큼 잘 보일까?', by: 'YTN 사이언스' },
    ],
    book: 's51-u02',
  },
  's52-u03-1': {
    unit: '5학년 2학기 · 날씨와 우리 생활', title: '물방울이 맺혀요',
    labs: [
      { kind: 'v2', lab: 'dew-cup', title: '차가운 컵 겉면 관찰하기' },
      { kind: 'v2', lab: 'bottle-fog', title: '병 속이 뿌옇게 되는 까닭' },
    ],
    book: 's52-u03',
  },
  's52-u03-2': {
    unit: '5학년 2학기 · 날씨와 우리 생활', title: '바람은 왜 불까요',
    labs: [
      { kind: 'v2', lab: 'sand-water', title: '모래와 물 데우고 향 연기 보기' },
      { kind: 'v2', lab: 'sea-breeze', title: '바닷가의 낮과 밤 바람' },
    ],
    book: 's52-u03',
  },
  's52-u04-1': {
    unit: '5학년 2학기 · 자원과 에너지', title: '아껴 쓰고 나누어 버려요',
    labs: [
      { kind: 'v2', lab: 'go-stones', title: '바둑돌로 자원 쓰기' },
      { kind: 'v2', lab: 'pet-sort', title: '페트병 분리배출하기' },
    ],
    videos: [
      { id: 'mWonYcS1Tjw', title: '페트병에 붙어있는 라벨, 물에 담그면 분리된다?', by: 'YTN 사이언스' },
    ],
    book: 's52-u04',
  },
  's52-u04-2': {
    unit: '5학년 2학기 · 자원과 에너지', title: '에너지를 알맞게 써요',
    labs: [
      { kind: 'v2', lab: 'ice-house', title: '창이 두 겹인 집 실험' },
      { kind: 'v2', lab: 'power-village', title: '마을에 맞는 발전기 놓기' },
    ],
    videos: [
      { id: 'Of07hQfiFaY', title: '[이지사이언스] 친환경 신재생에너지: 태양광, 풍력, 수력', by: 'YTN 사이언스' },
      { id: 'fv_7n8Gzq_U', title: '\'그린 뉴딜\', 시화호 조력발전에서 답을 찾다', by: 'YTN' },
    ],
    book: 's52-u04',
  },
  's52-u01-1': {
    unit: '5학년 2학기 · 혼합물의 분리', title: '알갱이 크기와 뜨는 성질로 나눠요',
    labs: [
      { kind: 'v2', lab: 'grain-sieve', title: '체로 콩, 팥, 좁쌀 나누기' },
      { kind: 'v2', lab: 'oil-funnel', title: '물과 식용유 나누기' },
    ],
    book: 's52-u01',
  },
  's52-u01-2': {
    unit: '5학년 2학기 · 혼합물의 분리', title: '녹이고, 거르고, 말려요',
    labs: [
      { kind: 'v2', lab: 'salt-filter', title: '소금과 모래 나누기' },
      { kind: 'v2', lab: 'salt-dry', title: '소금물에서 소금 얻기' },
    ],
    videos: [
      { id: 'nSfRz_9t_to', title: '[과학다반사] 이보다 짠내나는 실험은 없다! 바닷물과 땀으로 소금 만들기!', by: 'YTN 사이언스' },
    ],
    book: 's52-u01',
  },
  's52-u02-1': {
    unit: '5학년 2학기 · 열과 우리 생활', title: '온도를 느끼고 재어 봐요',
    labs: [
      { kind: 'v2', lab: 'two-beakers', title: '두 온도는 어떻게 바뀔까요?' },
      { kind: 'v2', lab: 'hand-temp', title: '손은 온도를 정확하게 알까요?' },
    ],
    book: 's52-u02',
  },
  's52-u02-2': {
    unit: '5학년 2학기 · 열과 우리 생활', title: '열은 어떻게 이동할까요?',
    labs: [
      { kind: 'v2', lab: 'plate-race', title: '어느 판이 열을 빨리 전할까요?' },
      { kind: 'v2', lab: 'dye-flow', title: '색소로 보는 물의 흐름' },
    ],
    videos: [
      { id: 'wbaTPcBWwxc', title: '[핫클립] 찬물과 뜨거운 물이 섞이지 않는 이유는?', by: 'YTN 사이언스' },
    ],
    book: 's52-u02',
  },
  's61-u01-1': {
    unit: '6학년 1학기 · 산과 염기', title: '지시약으로 용액 나누기',
    labs: [
      { kind: 'v2', lab: 's611-litmus', title: '리트머스 종이와 페놀프탈레인' },
      { kind: 'v2', lab: 's611-redcab', title: '붉은 양배추 지시약' },
    ],
    videos: [
      { id: 'IMYFC9YxJZ8', title: '양배추 지시약으로 산성과 염기성 구분하기', by: 'YTN 사이언스' },
    ],
    book: 's61-u01',
  },
  's61-u01-2': {
    unit: '6학년 1학기 · 산과 염기', title: '산성 용액과 염기성 용액의 성질',
    labs: [
      { kind: 'v2', lab: 's611-tweezer', title: '물질을 넣으면 어떻게 될까요?' },
      { kind: 'v2', lab: 's611-neutral', title: '섞으면 색이 어떻게 변할까요?' },
    ],
    videos: [
      { id: 'PuK46r-yKeU', title: '산성과 염기성의 성질을 이용한 과학 실험', by: 'YTN 사이언스' },
    ],
    book: 's61-u01',
  },
  's61-u02-1': {
    unit: '6학년 1학기 · 물체의 운동', title: '운동과 빠르기',
    labs: [
      { kind: 'v2', lab: 's612-moved', title: '무엇이 운동했을까요?' },
      { kind: 'v2', lab: 's612-race', title: '10초 동안 누가 멀리 갈까요?' },
    ],
    videos: [
      { id: 'hTqhHE9pkJI', title: '우린 얼마나 빨라질 수 있을까? 속력의 과학', by: 'YTN 사이언스' },
    ],
    book: 's61-u02',
  },
  's61-u02-2': {
    unit: '6학년 1학기 · 물체의 운동', title: '속력과 교통안전',
    labs: [
      { kind: 'v2', lab: 's612-car', title: '종이 자동차의 속력 재기' },
      { kind: 'v2', lab: 's612-brake', title: '브레이크! 어디에서 설까요?' },
    ],
    videos: [
      { id: 'YyX0cLKKdIY', title: '빙판길 제동거리 최대 8배, 시속 30km 넘으면 위험', by: 'YTN' },
    ],
    book: 's61-u02',
  },
  's61-u03-1': {
    unit: '6학년 1학기 · 식물의 구조와 기능', title: '세포와 줄기 속 통로',
    labs: [
      { kind: 'v2', lab: 'onion-scope', title: '양파 껍질을 현미경으로 보기' },
      { kind: 'v2', lab: 'stem-dye', title: '줄기에서 물이 올라가는 길' },
    ],
    book: 's61-u03',
  },
  's61-u03-2': {
    unit: '6학년 1학기 · 식물의 구조와 기능', title: '잎에서 일어나는 일',
    labs: [
      { kind: 'v2', lab: 'leaf-starch', title: '빛을 받은 잎의 녹말 확인하기' },
      { kind: 'v2', lab: 'leaf-bag', title: '잎에서 빠져나가는 물 관찰하기' },
    ],
    videos: [
      { id: 'CBSFdHHh_XI', title: '[핫클립] 식물이 광합성으로 어떻게 녹말을 만들어낼까?', by: 'YTN 사이언스' },
    ],
    book: 's61-u03',
  },
  's61-u04-1': {
    unit: '6학년 1학기 · 지구의 운동', title: '태양의 위치와 지구의 자전',
    labs: [
      { kind: 'v2', lab: 'sun-path', title: '하루 동안 태양의 위치' },
      { kind: 'v2', lab: 'chair-spin', title: '회전의자로 알아보는 자전' },
    ],
    book: 's61-u04',
  },
  's61-u04-2': {
    unit: '6학년 1학기 · 지구의 운동', title: '계절마다 달라지는 별자리',
    labs: [
      { kind: 'v2', lab: 'season-sky', title: '계절별 별자리 관찰하기' },
    ],
    videos: [
      { id: 'lIO36ZVPJNM', title: '[별별이야기] 보석처럼 밝게 빛나는 \'겨울철 별자리\'', by: 'YTN 사이언스' },
      { id: 'yh5CdKKbIw8', title: '[궁금한 S] 천문학의 오해와 진실…천동설과 지동설', by: 'YTN 사이언스' },
    ],
    book: 's61-u04',
  },
  's62-u01-1': {
    unit: '6학년 2학기 · 계절의 변화', title: '하루 동안 태양의 높이',
    labs: [
      { kind: 'v2', lab: 'sun-gauge', title: '태양 고도 재기' },
      { kind: 'v2', lab: 'sun-day', title: '하루 동안 고도·그림자·기온' },
    ],
    book: 's62-u01',
  },
  's62-u01-2': {
    unit: '6학년 2학기 · 계절의 변화', title: '계절이 변하는 까닭',
    labs: [
      { kind: 'v2', lab: 'light-angle', title: '빛의 각도와 밝기' },
      { kind: 'v2', lab: 'globe-tilt', title: '지구본의 자전축 기울이기' },
    ],
    book: 's62-u01',
  },
  's62-u02-1': {
    unit: '6학년 2학기 · 물질의 연소', title: '물질의 변화와 연소',
    labs: [
      { kind: 'v2', lab: 'candle-jars', title: '어느 촛불이 먼저 꺼질까' },
      { kind: 'v2', lab: 'match-heat', title: '성냥 머리와 나무' },
    ],
    videos: [
      { id: 'YnY1ZeVHryU', title: '연소의 3요소', by: 'YTN 사이언스' },
    ],
    book: 's62-u02',
  },
  's62-u02-2': {
    unit: '6학년 2학기 · 물질의 연소', title: '연소한 뒤에 생기는 물질',
    labs: [
      { kind: 'v2', lab: 'candle-products', title: '초가 타면 생기는 물질' },
      { kind: 'v2', lab: 'candle-weigh', title: '타는 초의 무게' },
    ],
    book: 's62-u02',
  },
  's62-u03-1': {
    unit: '6학년 2학기 · 전기의 이용', title: '전구에 불 켜기',
    labs: [
      { kind: 'v2', lab: 'bulb-wire', title: '전선을 이어 전구에 불 켜기' },
      { kind: 'v2', lab: 'conductor-test', title: '불이 켜지는 물체 찾기' },
    ],
    videos: [
      { id: 'zCqWaYw-CsQ', title: '[핫클립] 사람의 몸은 전기가 통하는 전도체일까?', by: 'YTN 사이언스' },
    ],
    book: 's62-u03',
  },
  's62-u03-2': {
    unit: '6학년 2학기 · 전기의 이용', title: '전지의 수와 여러 가지 부품',
    labs: [
      { kind: 'v2', lab: 'batt-parts', title: '전지를 하나 더 잇고 부품 바꾸기' },
    ],
    book: 's62-u03',
  },
  's62-u03-3': {
    unit: '6학년 2학기 · 전기의 이용', title: '전자석의 세기와 극',
    labs: [
      { kind: 'v2', lab: 'emag-clips', title: '전자석에 붙은 클립 세기' },
      { kind: 'v2', lab: 'emag-poles', title: '나침반으로 전자석의 극 찾기' },
    ],
    book: 's62-u03',
  },
  's62-u04-1': {
    unit: '6학년 2학기 · 과학과 나의 진로', title: '제빵사의 과학',
    labs: [
      { kind: 'v2', lab: 'dough-temp', title: '반죽이 가장 잘 부푸는 온도 찾기' },
    ],
    videos: [
      { id: 'IijNlvDxiiM', title: '[핫클립] 효모의 모습을 눈으로 직접 볼 수는 없을까?', by: 'YTN 사이언스' },
    ],
    book: 's62-u04',
  },
};
