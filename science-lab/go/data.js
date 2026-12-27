// 교재 QR이 가리키는 「더 보기」 화면의 내용. 열쇠는 교재에 인쇄되므로 바꾸지 않는다(내용은 바꿔도 된다).
export const GO = {
  's41-u01-1': {
    unit: '4학년 1학기 · 자석의 이용', title: '자석과 물체',
    labs: [
      { kind: 'v2', lab: 'mag-stick', title: '붙을까, 안 붙을까', ask: '물체를 고르고 먼저 예상해요. 그다음 자석을 끌어 가까이 가져가요.' },
      { kind: 'v2', lab: 'mag-clips', title: '어디에 가장 많이 붙을까', ask: '자석을 끌어 클립에 댔다가 들어 올려요. 어느 부분에 많이 붙는지 세어 봐요.' },
    ],
    videos: [{ id: 'uI6t5HGjHDQ', title: '네오디뮴 자석의 강력함은 어디까지?', by: 'YTN 사이언스' }],
    book: 's41-u01',
  },
  's41-u01-2': {
    unit: '4학년 1학기 · 자석의 이용', title: '자석과 자석',
    labs: [
      { kind: 'v2', lab: 'mag-push', title: '밀까, 당길까', ask: '먼저 예상하고, 손 자석을 끌어 가까이 가져가요.' },
      { kind: 'v2', lab: 'mag-compass', title: '나침반 따라 돌기', ask: '자석을 올려놓고 끌거나 돌려요. 바늘이 어디를 가리키는지 살펴봐요.' },
      { kind: 'v2', lab: 'ring-tower', title: '고리 자석 탑 쌓기', ask: '고리를 뒤집으면 어느 틈이 뜨는지 먼저 예상해요.' },
    ],
    videos: [
      { id: 'fI24_1itvho', title: '자석을 반으로 자르면 어떻게 될까?', by: 'YTN 사이언스' },
      { id: 'HQfP0iuEsIM', title: '초전도체 자기부상 실험', by: 'YTN 사이언스' },
    ],
    links: [{ url: 'https://phet.colorado.edu/ko/simulations/magnet-and-compass', title: '자석과 나침반 모의실험', by: 'PhET · 콜로라도 대학교' }],
    book: 's41-u01',
  },
};
