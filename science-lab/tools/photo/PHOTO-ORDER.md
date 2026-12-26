# 헤르메스 작업 지시서: 교재 실사 그림 15장

맥미니의 헤르메스에게 이 파일을 그대로 주고 「이 지시서대로 해 줘」라고 하면 됩니다.

## 먼저 할 것
1. 이 컴퓨터에서 그림을 만들 수 있는 도구를 확인한다(헤르메스의 이미지 생성 도구, GPT CLI, 설치된 로컬 이미지 모델). 없으면 만들지 말고 무엇이 없는지 알린다.
2. 장당 요금이 나오는 방식(API 키 과금)이면 시작하기 전에 원장님께 묻는다.

## 공통 규칙
- 사진처럼 보이게 그린다. 그림 안에 글자·숫자·화살표·로고·워터마크를 넣지 않는다(이름표는 교재에서 얹는다).
- 실제 사람, 아이 얼굴, 다친 사람은 그리지 않는다.
- 가로 3:2, 긴 변 1600 px 이상. 이름이 open 으로 끝나는 「여는 그림」만 정사각형.
- 파일 이름은 표의 이름 그대로 `.png`. 저장 위치는 `science-lab/assets/photo-inbox/`.
- 장마다 「확인할 것」을 눈으로 보고, 틀리면 다시 그린다. 세 번 안에 안 맞으면 그 장은 빼고 이유를 적는다.

## 만들 그림
| 이름 | 그릴 것 (영어 프롬프트) | 확인할 것 |
|---|---|---|
| h1u02-quartz | studio macro photo of a clear quartz crystal cluster on white background | 육각기둥 끝이 뾰족하다 |
| h1u02-feldspar | studio macro photo of a pink potassium feldspar specimen on white background | 쪼개진 면이 평평하다 |
| h1u02-biotite | studio macro photo of black biotite mica with thin peeling sheets on white background | 얇은 판이 겹겹이 보인다 |
| h1u02-olivine | studio macro photo of olive green olivine grains in a rock on white background | 올리브색 알갱이다 |
| h2u01-trilobite | museum photo of a trilobite fossil in grey shale, top view | 몸이 세로 세 갈래다 |
| h2u01-ammonite | museum photo of an ammonite fossil, side view, on neutral background | 평면으로 감긴 나선과 주름 무늬가 있다 |
| h2u01-fern | photo of a fern leaf fossil in dark shale | 잎맥과 작은잎이 보인다 |
| h2u01-paleozoic | photorealistic underwater scene of a Paleozoic sea floor with trilobites and crinoids | 지금 물고기 모양 생물·공룡이 없다 |
| h2u01-mesozoic | photorealistic Mesozoic landscape with sauropod dinosaurs, conifers and cycads | 꽃밭·풀밭·포유동물 무리가 없다 |
| h2u01-cenozoic | photorealistic Cenozoic ice age plain with woolly mammoths | 공룡이 없다, 사람이 없다 |
| h2u02-tidalflat | aerial photo of a wide Korean tidal mudflat with winding water channels | 건물·글자가 없다 |
| h2u02-desertification | photo of a dry grassland edge turning into desert, cracked soil and sand | 사람·가축 사체가 없다 |
| h2u02-renewable | photo of wind turbines and solar panels on coastal hills, clear sky | 날개가 셋이다 |
| h2u03-open | square photo of a research lab at evening, a robotic arm moving test tubes, city lights outside the window | 사람이 없다 |
| m32u03-flood | photo of a flooded city street after heavy rain, parked cars, no people | 겁을 주는 장면이 아니다 |

## 끝나면
`photo-inbox` 브랜치를 만들어 그림만 커밋하고 올린다(다른 파일은 바꾸지 않는다).

```
git clone https://github.com/docssam1/science-lab-site.git   # 이미 있으면 건너뜀
cd science-lab-site && git fetch origin && git checkout -B photo-inbox origin/claude/textbook-upgrade
git add science-lab/assets/photo-inbox && git commit -m "교재 실사 그림" && git push -u origin photo-inbox
```

git이 어려우면 그림 파일을 Claude 대화에 첨부해도 됩니다.
