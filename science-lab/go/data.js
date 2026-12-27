// 교재 QR이 가리키는 「더 보기」 화면의 내용. 열쇠는 교재에 인쇄되므로 바꾸지 않는다(내용은 바꿔도 된다).
export const GO = {
  's41-u01-1': {
    unit: '4학년 1학기 · 자석의 이용', title: '자석과 물체',
    labs: [
      { kind: 'model', unit: 's41-u01', scene: 'pole-bar', title: '클립은 어디에 많이 붙을까', ask: '손가락으로 돌려 보며 클립이 몰린 곳을 찾아보세요.' },
      { kind: 'model', unit: 's41-u01', scene: 'compass-around', title: '자석 둘레의 나침반', ask: '자석 둘레에서 바늘이 가리키는 방향을 견주어 보세요.' },
    ],
    videos: [{ id: 'uI6t5HGjHDQ', title: '네오디뮴 자석의 강력함은 어디까지?', by: 'YTN 사이언스' }],
    book: 's41-u01',
  },
  's41-u01-2': {
    unit: '4학년 1학기 · 자석의 이용', title: '자석과 자석',
    labs: [{ kind: 'v2', lab: 'ring-tower', title: '고리 자석 탑 쌓기', ask: '고리를 뒤집으면 어느 틈이 뜨는지 먼저 예상해 보세요.' }],
    videos: [
      { id: 'fI24_1itvho', title: '자석을 반으로 자르면 어떻게 될까?', by: 'YTN 사이언스' },
      { id: 'HQfP0iuEsIM', title: '초전도체 자기부상 실험', by: 'YTN 사이언스' },
    ],
    links: [{ url: 'https://phet.colorado.edu/ko/simulations/magnet-and-compass', title: '자석과 나침반 모의실험', by: 'PhET · 콜로라도 대학교' }],
    book: 's41-u01',
  },
};
