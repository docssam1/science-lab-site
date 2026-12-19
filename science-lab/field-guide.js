// 지도와 관찰 화면에서 같은 그림과 질문으로 장소를 연결한다.
// 질문은 표본의 이름이나 기능을 미리 알려 주지 않고 눈으로 확인할 단서를 짚는다.
export const fieldQuestions = {
  pond: '물 위에 뜬 둥근 잎을 보세요. 가장자리에서 안쪽으로 난 틈은 어디까지 이어지나요?',
  meadow: '곤충의 다리가 몸에 붙은 자리를 찾아보세요. 앞다리와 뒷다리 중 어느 쪽이 더 길고 굵나요?',
  flowers: '줄기를 아래부터 따라가 보세요. 한 마디에 잎이 몇 장씩 붙어 있나요?',
  litter: '낙엽 아래 작은 동물의 등을 살펴보세요. 머리에서 꼬리 쪽으로 갈수록 마디의 폭이 어떻게 달라지나요?',
  leaves: '작은 잎 여러 장이 한 줄에 달려 있어요. 가지에서 잎 한 장이 시작되는 곳을 찾아볼까요?',
  marsh: '물속 줄기를 따라가며 잎이 붙은 자리를 찾아보세요. 물살이 생기면 어느 부분이 흔들릴까요?',
  sand: '파도가 닿는 곳과 마른 모래밭을 비교해요. 같은 힘으로 눌렀을 때 어느 쪽에 더 깊은 자국이 날까요?',
  beach: '조개껍데기 표면의 가는 선을 따라가 보세요. 선이 시작되는 곳과 퍼지는 방향이 보이나요?',
};

// 모래 관찰과 조개 관찰은 같은 세트에 속하지만 첫 참고 사진은 별개다.
export const fieldPhoto = (id, specimen) => id === 'sand'
  ? './assets/activities/c22-s32-u01/sand-grains-reference.webp'
  : `./assets/observe/${specimen.id}-1.jpg`;

const drawings = {
  gate: '<path fill="#edb04b" d="M5 16 16 5l11 11v11H5z"/><path fill="#a55c32" d="m10 27 6-12 6 12"/><path fill="#fff1c3" d="M3 17 16 5l13 12H3Z"/><path d="M16 5v12M5 17v10h22V17"/>',
  pond: '<path fill="#67a66b" d="M3 22Q4 17 15 20L28 20Q30 27 14 27Q3 27 3 22Z"/><path fill="#ea8298" d="M16 23Q4 23 3 11q8 1 13 9 4-8 13-9-2 12-13 12Z"/><path fill="#ffc5d0" d="M16 22Q6 15 16 4q10 11 0 18Z"/><path d="M16 21v-7" stroke="#bd5266"/>',
  meadow: '<path d="m18 17-8-9-6 16m11-5-4 7h-4m14-8 3 6h3M23 11l6-7M22 11l-1-7"/><path fill="#94bb4d" d="m4 19 13-6q6-9 10 2l-5 4-18 1Z"/><path d="m19 14-3 4"/><circle cx="23" cy="14" r="1"/>',
  flowers: '<path fill="#83b866" d="M16 20v9Q6 28 5 21q7-1 11 7 4-9 11-8-2 7-11 9"/><path fill="#ffc951" d="M16 6C22-1 26 6 23 10 32 11 28 20 22 17 22 25 11 23 11 18 2 21 1 11 8 10 4 3 13 1 16 6Z"/><circle fill="#d57b28" cx="16" cy="12" r="4"/>',
  litter: '<path fill="#b97a4d" d="M15 23Q7 20 5 10q11-3 13 9"/><path fill="#e5a65b" d="M10 25q3-15 16-17 4 13-10 17Z"/><path d="m6 28 15-14m-5 6 6-1M11 3l3 4M5 4l3 2"/>',
  leaves: '<path fill="#80af62" d="M8 23Q2 9 26 4q1 25-18 19Z"/><path d="M4 28 21 10m-8 8v-6m3 3h5m-11 6h7"/>',
  marsh: '<path fill="#7ca459" d="m15 27-4-12m4 12q-1-6-11-10l5 9m9 1 2-14m-2 13q3-8 10-10l-5 10"/><path fill="#c58a42" d="M8 7q2-3 4 0l2 8-4 1Z M19 4q2-3 4 0l-1 9h-4Z"/><path d="M4 27h24" stroke="#3a9c9b"/>',
  sand: '<path d="m18 10-6 16"/><path fill="#fa9959" d="M4 12Q13-4 29 18Z"/><path fill="#ffe8b1" d="M11 14q4-8 9-8 2 3 1 10ZM3 27Q15 19 29 27Z"/><path d="M22 22h5" stroke="#56a3a7"/>',
  beach: '<path fill="#f0ad8b" d="M13 26 3 15q-1-6 4-6 0-5 6-4 3-4 6 0 5-1 6 4 5 0 4 6L19 26Z"/><path d="m8 12 7 13-2-16m6 0-2 16 7-13M12 27h8" stroke="#ab6143"/>',
};
export function spotIcon(id) {
  return `<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true" fill="none" stroke="#304636" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${drawings[id] || ''}</svg>`;
}
