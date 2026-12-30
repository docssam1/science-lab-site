export const similar = [
  {
    "id": "c22-s52-u02-p1-01",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 1,
        "page": 1,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T09",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "온도와 단위·느낌/측정 구별",
      "concept": "온도와 단위·느낌/측정 구별",
      "inquirySkill": "온도의 뜻·수치/단위·촉감의 한계"
    },
    "prompt": "물놀이 전 기록표의 빈칸을 순서대로 쓰세요. (1) 수조 속 물의 온도는 [ ]이라 부른다. (2) 이 기록표의 온도 단위℃는 [ ]라고 읽는다.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "수온, 섭씨도",
      "accepted": [
        "수온, 섭씨도",
        "(1) 수온 (2) 섭씨도",
        "수온 섭씨도"
      ]
    },
    "explanation": "물의 온도를 수온이라 해요.℃는 섭씨도라는 단위이므로 물의 온도 이름과 단위 이름을 구별해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-1",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-02",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 2,
        "page": 1,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T10",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "알코올 온도계 구조·안정/눈높이",
      "concept": "알코올 온도계 구조·안정/눈높이",
      "inquirySkill": "액체샘·표시 안정·액체 기둥 끝 눈높이"
    },
    "prompt": "알코올 온도계에서 아래쪽의 둥근 부분에는 빨간 액체가 모여 있어요. 물의 온도를 잴 때 이 부분이 물속에 들어가도록 확인했어요. 이 부분의 이름을 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "액체샘",
      "accepted": [
        "액체샘",
        "액체 샘"
      ]
    },
    "explanation": "빨간 액체가 모인 둥근 아래 부분이 액체샘이에요. 물에 잠기게 하되 벽이나 바닥에 닿지 않게 사용해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-2",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-03",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 3,
        "page": 1,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T10",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "알코올 온도계 구조·안정/눈높이",
      "concept": "알코올 온도계 구조·안정/눈높이",
      "inquirySkill": "액체샘·표시 안정·액체 기둥 끝 눈높이"
    },
    "prompt": "안정된 알코올 온도계를 읽을 때 알맞은 관찰 위치와 읽을 곳을 고르세요.",
    "givens": null,
    "choices": [
      "액체 기둥보다 높은 곳에서 온도계 맨 위 눈금",
      "액체 기둥보다 낮은 곳에서 온도계 맨 아래 눈금",
      "액체 기둥 끝과 같은 높이에서 그 끝의 눈금",
      "같은 눈높이지만 온도계 전체 길이의 중간 눈금",
      "물에서 꺼내 한참 지난 뒤 손잡이 가까운 눈금"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "액체 기둥 끝과 눈높이를 맞추고 그 끝이 가리키는 눈금을 읽어요. 기구의 중간이나 임의의 끝을 읽지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-3",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-04",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 4,
        "page": 1,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T14",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "온도 차이와 열 이동 방향",
      "concept": "온도 차이와 열 이동 방향",
      "inquirySkill": "높은 온도→낮은 온도·표적 물체와 경로"
    },
    "prompt": "연습 상황에서 따뜻한 금속 컵을 그보다 차가운 물에 넣었어요. 두 물체 사이 열의 이동 방향을 나타낸 보기의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 차가운 물→따뜻한 컵",
        "ㄴ. 두 물체 사이에 열은 이동하지 않음",
        "ㄷ. 따뜻한 컵→차가운 물"
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/contact-photo-v1.webp",
    "figureNote": "큰 비커 안의 작은 금속 컵과 두 온도 탐침. 두 물을 분리한 예시 배치다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "contact",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ",
        "따뜻한 컵→차가운 물",
        "컵→물"
      ]
    },
    "explanation": "접촉한 따뜻한 컵에서 더 차가운 물 쪽으로 열이 이동해요. 그림의 위치가 열 이동 방향을 정하는 것은 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-4",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-05",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 5,
        "page": 2,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T15",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "고체 전도와 생활 속 전달 경로",
      "concept": "고체 전도와 생활 속 전달 경로",
      "inquirySkill": "고체를 따르는 전달과 다른 구간 구별"
    },
    "prompt": "금속 띠의 아래쪽 끝을 교사가 데운 물에 넣는 자료예요. 띠를 따라 위쪽도 따뜻해졌다면, 금속 띠 자체를 따라 일어난 열 이동의 이름을 고르세요.",
    "givens": null,
    "choices": [
      "전도",
      "대류",
      "빛의 반사",
      "물의 증발",
      "공기의 흐름"
    ],
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/conduction-photo-v1.webp",
    "figureNote": "같은 물에 놓인 세 띠와 같은 모양의 시온 표시. 색깔은 실제 관찰 결과가 아니다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "conduction",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "고체인 금속 띠를 따라 높은 온도 부분에서 낮은 온도 부분으로 열이 전달되는 전도예요. 띠 전체가 흘러간다는 뜻은 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-5",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-06",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 6,
        "page": 2,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T17",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "재료별 열 전달의 공정 비교",
      "concept": "재료별 열 전달의 공정 비교",
      "inquirySkill": "크기/버터/시온·시간/온도 조건을 맞춘 관찰"
    },
    "prompt": "서로 다른 재료의 판A·B·C를 같은 크기·같은 시온 표시·같은 가열 조건에서 비교했어요. 같은 시각에 변한 길이가 아래와 같을 때, 열이 더 멀리 전달된 판부터 순서대로 쓰세요.",
    "givens": {
      "표": {
        "머리": [
          "판",
          "변한 길이(cm)"
        ],
        "행": [
          [
            "A",
            "6"
          ],
          [
            "B",
            "2"
          ],
          [
            "C",
            "4"
          ]
        ]
      }
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "A→C→B",
      "accepted": [
        "A→C→B",
        "A, C, B",
        "A C B",
        "판A→판C→판B"
      ]
    },
    "explanation": "같은 시각의 변색 길이는A6cm>C4cm>B2cm예요. 이 조건에서 더 멀리 전달된 순서를 읽으며 모든 재료의 보편 수치로 만들지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-6",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-07",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 7,
        "page": 2,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E7",
      "type": "T18",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-04",
      "topic": "전달/단열 재료와 쓰임",
      "concept": "전달/단열 재료와 쓰임",
      "inquirySkill": "전달하려는 부분과 이동을 줄이려는 부분"
    },
    "prompt": "가열판으로 열을 전할 밑면과 손으로 잡을 손잡이의 재료를 짝 지으려 해요. 목적에 맞는 짝을 고르세요.",
    "givens": null,
    "choices": [
      "밑면—천, 손잡이—열이 잘 이동하는 금속",
      "밑면—두꺼운 솜, 손잡이—얇은 금속판",
      "밑면—플라스틱, 손잡이—열판과 이어진 구리",
      "밑면—보온재, 손잡이—가열판과 같은 재료",
      "밑면—금속, 손잡이—목재"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "밑면은 열을 잘 전달하고 손잡이는 손까지 전달을 줄이는 목적이에요. 재료 이름만이 아니라 어느 부분에 쓰는지 연결해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-7",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-08",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 8,
        "page": 2,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "연습 관찰에서 수조 바닥 가까이 데워진 물과 그 안의 색소가 위로 움직였어요. 물의 움직임으로 열이 옮겨지는 주된 방식을 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/water-photo-v1.webp",
    "figureNote": "교사용 가열판 위 비커의 붉은 표시. 실제 물 움직임의 측정 증거가 아니다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "water",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "대류",
      "accepted": [
        "대류"
      ]
    },
    "explanation": "액체가 실제로 움직이며 열을 옮기는 대류예요. 색소는 물의 움직임을 보는 표시이지 열 자체가 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-8",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-09",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 9,
        "page": 2,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "교사가 물을 아래쪽에서 데우는 자료를 보여 주었어요. 다음 과정의 빈칸을 바르게 연결한 것을 고르세요.",
    "givens": {
      "자료": "바닥 물의 온도(가)→데워진 물은(나)로 이동→위쪽 물은(다)로 이동"
    },
    "choices": [
      "낮아짐 / 위 / 아래",
      "높아짐 / 위 / 아래",
      "높아짐 / 아래 / 위",
      "변화 없음 / 아래 / 위",
      "낮아짐 / 아래 / 위"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "바닥 쪽에서 데워진 물의 온도가 높아지고 위로 움직여요. 그에 따라 주변의 물이 아래로 움직이며 물의 대류가 이어질 수 있어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-9",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p1-10",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "no": 10,
        "page": 3,
        "originalSet": 1,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "팬이나 바람의 영향을 제외하고 자연 대류를 이용하는 연습 배치를 생각해요. (1) 따뜻한 공기를 내는 장치는 높은 곳/낮은 곳 중 어디가 알맞을까요? (2) 찬 공기를 내는 장치는 어디가 알맞을까요? 순서대로 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/air-photo-v1.webp",
    "figureNote": "교실 높은 곳과 낮은 곳의 냉난방 기구 배치. 공기 흐름은 사진만으로 보이지 않는다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "air",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "낮은 곳, 높은 곳",
      "accepted": [
        "낮은 곳, 높은 곳",
        "(1) 낮은 곳 (2) 높은 곳",
        "낮은곳 높은곳"
      ]
    },
    "explanation": "주변보다 따뜻한 공기는 위로 움직이고 차가운 공기는 아래로 움직이는 경향을 이용해요. 실제 설치는 제품과 방의 조건도 확인해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "1-10",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-01",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 1,
        "page": 1,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T09",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "온도와 단위·느낌/측정 구별",
      "concept": "온도와 단위·느낌/측정 구별",
      "inquirySkill": "온도의 뜻·수치/단위·촉감의 한계"
    },
    "prompt": "두 학생 중 서로의 물이 얼마나 더 따뜻한지 비교하는 방법을 알맞게 말한 학생의 이름을 쓰세요.",
    "givens": {
      "대화": [
        "수아: 두 사람이 모두 따뜻하다고 했으니 반드시 온도가 같아.",
        "지우: 온도를 재어 숫자와 단위를 비교해 보자."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "지우",
      "accepted": [
        "지우"
      ]
    },
    "explanation": "따뜻하다는 말만으로 차이를 수치로 비교하기 어려워요. 같은 방법으로 온도를 측정하고 값을 비교해야 해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-1",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-02",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 2,
        "page": 1,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T09",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "온도와 단위·느낌/측정 구별",
      "concept": "온도와 단위·느낌/측정 구별",
      "inquirySkill": "온도의 뜻·수치/단위·촉감의 한계"
    },
    "prompt": "온도의 뜻을 바르게 고친 보기의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 온도는 물체의 무게를 나타낸다.",
        "ㄴ. 온도는 물체의 따뜻하고 차가운 정도를 나타낸다.",
        "ㄷ. 온도는 물체의 단단함을 나타낸다."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ",
      "accepted": [
        "ㄴ"
      ]
    },
    "explanation": "온도는 물체의 따뜻하고 차가운 정도예요. 단단함이나 무게와 같은 양으로 바꾸지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-2",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-03",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 3,
        "page": 1,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T09",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "온도와 단위·느낌/측정 구별",
      "concept": "온도와 단위·느낌/측정 구별",
      "inquirySkill": "온도의 뜻·수치/단위·촉감의 한계"
    },
    "prompt": "온도 측정 기록이 목적에 직접 필요한 활동만 묶은 것을 고르세요.",
    "givens": {
      "보기": [
        "ㄱ. 읽을 책의 표지 색 고르기",
        "ㄴ. 수조 물을 정한 온도 범위로 관리하기",
        "ㄷ. 접촉한 두 물의 온도 변화를 기록하기"
      ]
    },
    "choices": [
      "ㄱ만",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "수조 물을 일정 범위로 관리하고 두 물의 온도 변화를 비교하려면 온도 기록이 필요해요. 책 표지 색을 고르는 기준과는 달라요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-3",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-04",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 4,
        "page": 1,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T11",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "대상에 맞는 온도계와 사용 범위",
      "concept": "대상에 맞는 온도계와 사용 범위",
      "inquirySkill": "표면/물/공기·제품 허용범위와 방법"
    },
    "prompt": "학교에서 준비한 도구 설명은 다음과 같아요. 이 도구를 설명서대로 쓸 수 있는 활동을 모두 묶은 것을 고르세요.",
    "givens": {
      "도구 설명": "교실 공기와 물에 사용 가능. 보호 장치가 없는 유리관을 흙에 찌르지 말 것.",
      "보기": [
        "ㄱ. 교실 공기 측정",
        "ㄴ. 수조 물 측정",
        "ㄷ. 단단한 흙에 유리관을 직접 찔러 측정"
      ]
    },
    "choices": [
      "ㄱ만",
      "ㄷ만",
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "제공한 도구는 공기/물용이며 흙에 찌르는 사용을 금지했어요. 모든 알코올 방식 기구가 흙을 잴 수 없다는 일반화 대신 이 제품의 범위를 적용해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-4",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-05",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 5,
        "page": 1,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T11",
      "format": "서술형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "대상에 맞는 온도계와 사용 범위",
      "concept": "대상에 맞는 온도계와 사용 범위",
      "inquirySkill": "표면/물/공기·제품 허용범위와 방법"
    },
    "prompt": "온도계를 고를 때 측정 대상과 사용 범위를 먼저 확인해야 하는 까닭을 정확성·사용 편리함과 연결해 두 가지 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "written-explanation",
    "answerContract": {
      "type": "written-explanation",
      "sample": "대상과 사용 범위가 맞아야 그 온도를 정확하게 잴 수 있고, 감지 부분을 알맞게 놓아 편리하게 사용할 수 있기 때문이다.",
      "rubric": {
        "required": [
          "대상/범위에 맞는 정확성",
          "대상에 알맞게 놓아 사용하는 편리함"
        ],
        "pass": "교사 확인 · 같은 뜻과 타당한 대안 인정",
        "note": "학습용 기준. 실제 수행/학교 공식 성적은 별도 확인."
      }
    },
    "explanation": "물체의 표면/물속/공기 중 어디를 재는지와 도구가 허용하는 범위가 맞아야 해요. 정확한 측정과 알맞은 사용이라는 두 이유를 구별해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-5",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-06",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 6,
        "page": 1,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T12",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "장소별 온도 자료와 주장 범위",
      "concept": "장소별 온도 자료와 주장 범위",
      "inquirySkill": "같은 시각 자료 비교와 모든 시각 일반화 구별"
    },
    "prompt": "연습 관찰 결과가 다음과 같을 때 자료로 뒷받침할 수 없는 설명을 고르세요.",
    "givens": {
      "표": {
        "머리": [
          "측정 대상",
          "온도(℃)"
        ],
        "행": [
          [
            "그늘에 둔 물",
            "22"
          ],
          [
            "빛을 받은 같은 종류의 물",
            "27"
          ]
        ]
      }
    },
    "choices": [
      "같은 종류의 물은 장소가 달라도 언제나 온도가 같다.",
      "이 자료에서 안쪽 물과 바깥쪽 물의 온도는 서로 다르다.",
      "같은 종류의 물도 놓인 조건에 따라 온도가 달라질 수 있다.",
      "물의 위치와 측정 시각을 기록해야 비교가 가능하다.",
      "이 표의 수치는 이후 모든 시각의 온도를 뜻하지 않는다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "같은 물도 놓인 조건이 다르면 온도가 달라질 수 있어요. 이 자료의22℃/27℃만으로 언제나 같다는 주장을 할 수 없어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-6",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-07",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 7,
        "page": 2,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T13",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "접촉한 두 물체의 온도 변화",
      "concept": "접촉한 두 물체의 온도 변화",
      "inquirySkill": "두 값의 같은 시점 변화·측정한 범위와 추론"
    },
    "prompt": "서로 섞이지 않는 두 용기의 물이 금속 벽을 사이에 두고 접촉해요. 가상 자료를 보고(가)차가운 물과(나)따뜻한 물의 온도 변화 방향을 순서대로 쓰세요.",
    "givens": {
      "표": {
        "머리": [
          "물",
          "처음(℃)",
          "4분(℃)"
        ],
        "행": [
          [
            "차가운 물",
            "18",
            "24"
          ],
          [
            "따뜻한 물",
            "48",
            "39"
          ]
        ]
      }
    },
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/contact-photo-v1.webp",
    "figureNote": "큰 비커 안의 작은 금속 컵과 두 온도 탐침. 두 물을 분리한 예시 배치다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "contact",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "높아짐, 낮아짐",
      "accepted": [
        "높아짐, 낮아짐",
        "높아, 낮아",
        "높아짐 낮아짐"
      ]
    },
    "explanation": "차가운 물은18→24℃로 높아지고 따뜻한 물은48→39℃로 낮아졌어요. 두 물의 값과 변화 방향을 함께 확인해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-7",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-08",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 8,
        "page": 2,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T14",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "온도 차이와 열 이동 방향",
      "concept": "온도 차이와 열 이동 방향",
      "inquirySkill": "높은 온도→낮은 온도·표적 물체와 경로"
    },
    "prompt": "접촉한 두 물의 연습 관찰에서 온도가 높은 쪽은 식고 낮은 쪽은 따뜻해졌어요. 이 변화의 원인을 알맞게 말한 사람의 이름을 쓰세요.",
    "givens": {
      "대화": [
        "도윤: 낮은 온도의 물에서 높은 온도의 물로만 열이 갔어.",
        "민서: 높은 온도의 물에서 낮은 온도의 물로 열이 전달됐어.",
        "하람: 두 물이 서로 닿아 있어도 열은 전혀 전달될 수 없어."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "민서",
      "accepted": [
        "민서"
      ]
    },
    "explanation": "온도가 높은 물에서 낮은 물 쪽으로 열이 전달된 결과로 설명해요. 온도가 이동하는 물질처럼 흘러갔다고 표현하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-8",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-09",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 9,
        "page": 2,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T14",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "온도 차이와 열 이동 방향",
      "concept": "온도 차이와 열 이동 방향",
      "inquirySkill": "높은 온도→낮은 온도·표적 물체와 경로"
    },
    "prompt": "교사가 데운 금속 추를 더 차가운 물에 넣는 자료에서 열의 이동 방향을 쓰세요. (가)→(나)의 순서로 씁니다.",
    "givens": {
      "조건": "추와 물은 접촉하며 처음에는 금속 추의 온도가 더 높다."
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "금속 추→물",
      "accepted": [
        "금속 추→물",
        "추→물",
        "(가) 금속 추 (나) 물"
      ]
    },
    "explanation": "이 상황에서는 금속 추가 물보다 따뜻해요. 높은 온도의 추에서 낮은 온도의 물로 열이 전달돼요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-9",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-10",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 10,
        "page": 2,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T16",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "판의 연결·가열점과 전달 방향",
      "concept": "판의 연결·가열점과 전달 방향",
      "inquirySkill": "같은 고체의 연결·끊김/퍼지는 방향과 다른 방식"
    },
    "prompt": "가상 관찰표에서 시온 표시가 변하기 시작한 곳을 읽고, 알맞은 보기의 기호를 쓰세요.",
    "givens": {
      "자료": "A는 가열점 가까이, B는 가운데, C는 멀리 있다. 1분:A / 2분:A·B / 3분:A·B·C의 표시가 변함.",
      "보기": [
        "ㄱ. 먼C부터 변했다.",
        "ㄴ. 가열점 가까운A부터 변했다.",
        "ㄷ. 판의 표시가 전혀 변하지 않았다."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ",
      "accepted": [
        "ㄴ"
      ]
    },
    "explanation": "1분에는 가열점 가까운A만,2분에는A/B,3분에는A/B/C의 표시가 변했어요. 이 조건에서 가열점 가까운 곳부터 변화가 나타났어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-10",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-11",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 11,
        "page": 2,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T16",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "판의 연결·가열점과 전달 방향",
      "concept": "판의 연결·가열점과 전달 방향",
      "inquirySkill": "같은 고체의 연결·끊김/퍼지는 방향과 다른 방식"
    },
    "prompt": "금속 판을 따라 일어나는 전도에 관한 설명으로 옳은 것을 두 개 고르세요.",
    "givens": null,
    "choices": [
      "판의 온도가 높은 부분에서 낮은 부분으로 열이 이동한다.",
      "판 전체가 물처럼 흘러가야만 전도가 일어난다.",
      "금속 판 자체를 따라 열이 전달될 수 있다.",
      "가열한 부분에서 먼 부분 쪽으로 열이 전혀 전달되지 않는다.",
      "판이 끊겨도 같은 금속을 따른 경로는 끊기지 않는다."
    ],
    "choiceUnderlines": null,
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        0,
        2
      ]
    },
    "explanation": "전도에서는 고체 전체가 흘러가지 않아도 고체를 따라 열이 전달돼요. 같은 고체를 따른 연결 경로와 다른 방식의 열 전달을 구별해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-11",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-12",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 12,
        "page": 3,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T17",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "재료별 열 전달의 공정 비교",
      "concept": "재료별 열 전달의 공정 비교",
      "inquirySkill": "크기/버터/시온·시간/온도 조건을 맞춘 관찰"
    },
    "prompt": "같은 크기의 판과 같은 버터량·같은 높이·같은 가열 조건으로 비교한 가상 자료예요. 옳은 결론을 고르세요.",
    "givens": {
      "표": {
        "머리": [
          "판",
          "녹기 시작한 시각(초)"
        ],
        "행": [
          [
            "A",
            "8"
          ],
          [
            "B",
            "14"
          ],
          [
            "C",
            "35"
          ]
        ]
      }
    },
    "choices": [
      "모든 판에서 언제나 같은 시각에 버터가 녹는다.",
      "가장 늦게 녹은C가 이 자료에서 가장 빨리 전달한 판이다.",
      "버터량이 달라야 재료 종류만 공정하게 비교할 수 있다.",
      "한 번의 자료만으로 모든 크기와 두께의 판 순위가 정해진다.",
      "이 조건에서 판의 종류에 따라 버터가 녹은 시각이 다르다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "A/B/C에서 버터가 녹은 시각이8/14/35초로 달라요. 같은 조건에서 비교한 관찰 범위의 결론이며 다른 모양까지 보증하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-12",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-13",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 13,
        "page": 3,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T17",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "재료별 열 전달의 공정 비교",
      "concept": "재료별 열 전달의 공정 비교",
      "inquirySkill": "크기/버터/시온·시간/온도 조건을 맞춘 관찰"
    },
    "prompt": "시온 표시와 판의 크기·가열 조건을 맞춘 연습 자료예요. 같은 표시가 변한 시각으로 볼 때 가장 먼저/가장 나중의 짝을 고르세요.",
    "givens": {
      "표": {
        "머리": [
          "판",
          "변한 시각(초)"
        ],
        "행": [
          [
            "A",
            "18"
          ],
          [
            "B",
            "9"
          ],
          [
            "C",
            "31"
          ]
        ]
      }
    },
    "choices": [
      "A / B",
      "B / C",
      "C / A",
      "C / B",
      "A / C"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "표에서B는9초로 가장 먼저, C는31초로 가장 나중이에요. 재료 이름을 외워 고르지 않고 이 자료를 읽어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-13",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-14",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 14,
        "page": 3,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E7",
      "type": "T18",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-04",
      "topic": "전달/단열 재료와 쓰임",
      "concept": "전달/단열 재료와 쓰임",
      "inquirySkill": "전달하려는 부분과 이동을 줄이려는 부분"
    },
    "prompt": "열을 잘 전달하는 재료를 쓰는 목적의 사례를 모두 묶은 것을 고르세요.",
    "givens": {
      "보기": [
        "ㄱ. 음식을 데우는 금속 조리판",
        "ㄴ. 손을 보호하는 마른 주방 장갑",
        "ㄷ. 보냉 가방의 두꺼운 속재료",
        "ㄹ. 옷감에 열을 전달하는 다리미 밑면"
      ]
    },
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄹ",
      "ㄷ, ㄹ"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "금속 조리판과 다리미 밑면은 열을 전달하는 부분이에요. 손을 보호하거나 열 이동을 줄이는 부분과 목적이 달라요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-14",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-15",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 15,
        "page": 4,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "교사가 물을 아주 조금 표시한 뒤 그 아래쪽만 안전하게 데우는 자료를 준비했어요. 색이 있는 물과 주변 물이 위로 움직였다는 관찰을 옳게 읽은 사람을 쓰세요.",
    "givens": {
      "대화": [
        "유나: 데운 곳 위에서 물이 위로 움직인 관찰이야.",
        "준호: 색소 자체가 열이므로 물은 전혀 움직이지 않았어.",
        "서연: 이 자료는 모든 물이 언제나 아래로만 움직인다는 뜻이야."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/water-photo-v1.webp",
    "figureNote": "교사용 가열판 위 비커의 붉은 표시. 실제 물 움직임의 측정 증거가 아니다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "water",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "유나",
      "accepted": [
        "유나"
      ]
    },
    "explanation": "색이 표시된 물이 주변 물과 함께 위로 움직이는 관찰이 주어졌어요. 표시한 물의 움직임을 열 자체의 모습으로 착각하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-15",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-16",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 16,
        "page": 4,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "아래쪽에서 일부 물을 데운 뒤 물이 순환하는 연습 장면이에요. 물 전체가 따뜻해지는 주된 까닭을 고르세요.",
    "givens": null,
    "choices": [
      "물은 움직이지 않고 빛만 모두 반사하기 때문이다.",
      "데워진 물은 주변보다 무조건 아래로만 이동하기 때문이다.",
      "물의 움직임이 열을 함께 옮기기 때문이다.",
      "데워진 물은 바닥에 고정되고 그 자리를 떠날 수 없기 때문이다.",
      "열은 온도 차이와 관계없이 전혀 이동하지 않기 때문이다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "데워진 물과 주변 물의 움직임으로 열이 옮겨지는 대류예요. 이 장면의 주된 방식을 설명하며 다른 전달 방식의 존재를 부정하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-16",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-17",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 17,
        "page": 4,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "같은 시각에 수조 위쪽 물은29℃, 아래쪽 물은24℃로 실제 측정했다고 가정해요. (가)더 따뜻한 부분과(나)더 차가운 부분을 순서대로 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "위쪽, 아래쪽",
      "accepted": [
        "위쪽, 아래쪽",
        "윗부분, 아랫부분",
        "위쪽 아래쪽"
      ]
    },
    "explanation": "주어진 시각의29℃가24℃보다 높으므로 위쪽/아래쪽이에요. 잘 섞인 다른 수조에서도 언제나 이 차이가 있다는 뜻은 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-17",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-18",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 18,
        "page": 4,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "팬이 꺼진 교사 시범에서 낮은 위치의 따뜻한 기구 위로 가벼운 표시 리본이 올라갔어요. 공기의 움직임을 나타내는 알맞은 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 따뜻해진 공기가 위로 이동한 경우",
        "ㄴ. 모든 공기가 움직이지 않은 경우",
        "ㄷ. 낮은 곳의 공기가 아래로만 이동한 경우"
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/air-photo-v1.webp",
    "figureNote": "교실 높은 곳과 낮은 곳의 냉난방 기구 배치. 공기 흐름은 사진만으로 보이지 않는다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "air",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄱ",
      "accepted": [
        "ㄱ"
      ]
    },
    "explanation": "주변보다 따뜻해진 공기가 위로 움직인 상황으로 해석해요. 팬·문·손 움직임 같은 다른 원인도 실제 관찰에서는 점검해야 해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-18",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-19",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 19,
        "page": 4,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "공기의 자연 대류를 설명한 문장이 맞으면○, 틀리면×를 순서대로 쓰세요.",
    "givens": {
      "문항": [
        "(1) 따뜻해진 공기가 주변보다 위로 움직일 수 있다.",
        "(2) 공기가 움직여도 그 움직임으로 열을 옮길 수는 없다."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "○, ×",
      "accepted": [
        "○, ×",
        "(1) ○ (2) ×",
        "O, X",
        "O X",
        "○ ×"
      ]
    },
    "explanation": "주변보다 따뜻해진 공기가 위로 움직이는 경향을 이용해요. 공기의 움직임으로 열이 옮겨질 수 있으므로 두 번째 문장은 틀려요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-19",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p2-20",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "no": 20,
        "page": 4,
        "originalSet": 2,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "자연 대류를 이용한 연습 배치에서 찬 공기를 내는 장치를 위쪽에 둔 까닭을 고르세요.",
    "givens": null,
    "choices": [
      "찬 공기가 주변보다 아래로 움직이는 경향을 이용한다.",
      "찬 공기가 언제나 위쪽 천장에만 머무는 성질을 이용한다.",
      "방 안 공기의 온도 차이는 어떤 움직임도 만들 수 없다.",
      "찬 공기가 따뜻한 공기보다 높은 온도이기 때문이다.",
      "장치가 높은 곳에 있으면 팬과 문은 전혀 영향을 주지 않는다."
    ],
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/air-photo-v1.webp",
    "figureNote": "교실 높은 곳과 낮은 곳의 냉난방 기구 배치. 공기 흐름은 사진만으로 보이지 않는다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "air",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "차가운 공기의 아래로 움직이는 경향을 이용한 배치예요. 실제 제품 설치/팬·방 구조는 추가 조건이에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "2-20",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-01",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 1,
        "page": 1,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T09",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "온도와 단위·느낌/측정 구별",
      "concept": "온도와 단위·느낌/측정 구별",
      "inquirySkill": "온도의 뜻·수치/단위·촉감의 한계"
    },
    "prompt": "수온을 수치와 단위로 나타낸 보기의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 물이 기분 좋게 따뜻하다.",
        "ㄴ. 수조 물의 온도는22℃로 기록했다.",
        "ㄷ. 바람이 서늘하게 느껴진다.",
        "ㄹ. 얼음이 차갑게 느껴진다."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ",
      "accepted": [
        "ㄴ"
      ]
    },
    "explanation": "따뜻함/차가움의 느낌과22℃라는 측정 기록을 구별해요. 온도 수치와 단위로 표시한 것은ㄴ이에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-1",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-02",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 2,
        "page": 1,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T09",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "온도와 단위·느낌/측정 구별",
      "concept": "온도와 단위·느낌/측정 구별",
      "inquirySkill": "온도의 뜻·수치/단위·촉감의 한계"
    },
    "prompt": "다음 기록에서 빠진 말의 기호를 쓰세요. “얼마나 따뜻하거나 차가운지는 [ ]로 나타내며 기록에는℃를 썼다.”",
    "givens": {
      "보기": [
        "ㄱ. 온도",
        "ㄴ. 무게",
        "ㄷ. 길이"
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄱ",
      "accepted": [
        "ㄱ"
      ]
    },
    "explanation": "온도는 따뜻하고 차가운 정도를 나타내요.℃는 그 기록에 붙인 단위예요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-2",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-03",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 3,
        "page": 1,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T10",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "알코올 온도계 구조·안정/눈높이",
      "concept": "알코올 온도계 구조·안정/눈높이",
      "inquirySkill": "액체샘·표시 안정·액체 기둥 끝 눈높이"
    },
    "prompt": "물속에 액체샘을 놓고 알코올 온도계를 읽는 세 학생 중 잘못된 방법을 말한 이름을 쓰세요.",
    "givens": {
      "대화": [
        "하늘: 감지하는 부분을 물속에 두고 벽에 닿지 않게 하자.",
        "다온: 빨간 기둥이 올라가는 중일 때 가장 급히 읽자.",
        "시우: 기둥 끝과 눈높이를 맞춰 읽자."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "다온",
      "accepted": [
        "다온"
      ]
    },
    "explanation": "표시가 계속 움직일 때 급히 읽지 않고 안정된 뒤 읽어요. 실제 시각도 함께 기록해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-3",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-04",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 4,
        "page": 1,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T11",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "대상에 맞는 온도계와 사용 범위",
      "concept": "대상에 맞는 온도계와 사용 범위",
      "inquirySkill": "표면/물/공기·제품 허용범위와 방법"
    },
    "prompt": "표면 측정용 적외선 온도계를 제품 설명서대로 사용하려 해요. 측정 대상에 알맞은 것을 고르세요.",
    "givens": null,
    "choices": [
      "교실 공기 자체의 온도",
      "투명 컵 속 물 전체의 내부 온도",
      "닫힌 병 한가운데의 물 온도",
      "두꺼운 상자 안 공기의 온도",
      "책상 표면의 온도"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "이 도구는 겨눈 대상 표면의 온도를 읽어요. 표면을 겨눴다고 그 안쪽이나 공기 온도까지 직접 읽는 것은 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-4",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-05",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 5,
        "page": 1,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T12",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "장소별 온도 자료와 주장 범위",
      "concept": "장소별 온도 자료와 주장 범위",
      "inquirySkill": "같은 시각 자료 비교와 모든 시각 일반화 구별"
    },
    "prompt": "다음은 같은 시각에 잰 가상 온도표예요. 옳은 설명 두 개를 고르세요.",
    "givens": {
      "표": {
        "머리": [
          "대상",
          "온도(℃)"
        ],
        "행": [
          [
            "그늘의 물",
            "19"
          ],
          [
            "창가의 물",
            "24"
          ],
          [
            "교실 책상",
            "21"
          ],
          [
            "창가 벽",
            "23"
          ]
        ]
      }
    },
    "choices": [
      "그늘의 물 온도가 이 표에서 가장 낮다.",
      "창가 벽의 온도가 이 표에서 가장 낮다.",
      "이 자료는 모든 날의 온도 순서를 보증한다.",
      "두 장소의 물 온도는 서로 다르다.",
      "모든 대상의 온도가24℃이다."
    ],
    "choiceUnderlines": null,
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        0,
        3
      ]
    },
    "explanation": "최솟값은그늘 물19℃예요. 같은 종류의 물이라도 두 장소의19/24℃처럼 달라질 수 있어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-5",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-06",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 6,
        "page": 1,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T13",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "접촉한 두 물체의 온도 변화",
      "concept": "접촉한 두 물체의 온도 변화",
      "inquirySkill": "두 값의 같은 시점 변화·측정한 범위와 추론"
    },
    "prompt": "연습 자료에서 두 용기의 처음 온도는A43℃/B21℃,3분 뒤는A37℃/B25℃예요. 접촉 중 A와B의 온도 변화 방향을 순서대로 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "낮아짐, 높아짐",
      "accepted": [
        "낮아짐, 높아짐",
        "낮아, 높아",
        "낮아짐 높아짐"
      ]
    },
    "explanation": "A는6℃내려가고B는4℃올라갔어요. 두 온도의 변화량이 반드시 같거나 끝 온도가 단순 평균이라는 뜻은 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-6",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-07",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 7,
        "page": 2,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T14",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "온도 차이와 열 이동 방향",
      "concept": "온도 차이와 열 이동 방향",
      "inquirySkill": "높은 온도→낮은 온도·표적 물체와 경로"
    },
    "prompt": "다음은 모두 주어진 시각의 연습 관찰이에요. 밑줄 친 물체의 온도가 높아진 경우 두 개를 고르세요.",
    "givens": null,
    "choices": [
      "따뜻한 주머니를 둔 차가운 판: 16℃→20℃",
      "식어 가는 금속 컵: 35℃→30℃",
      "시원한 물에 넣은 금속 추: 42℃→32℃",
      "실내에 둔 차가운 물: 12℃→18℃",
      "그늘에 옮긴 따뜻한 돌: 31℃→28℃"
    ],
    "choiceUnderlines": [
      [
        "판"
      ],
      [
        "컵"
      ],
      [
        "추"
      ],
      [
        "물"
      ],
      [
        "돌"
      ]
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        0,
        3
      ]
    },
    "explanation": "판은16→20℃, 물은12→18℃로 높아졌어요. 열 유입만 추정하지 않고 문제에 제시된 실제 시각의 온도 변화를 비교해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-7",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-08",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 8,
        "page": 2,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T13",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "접촉한 두 물체의 온도 변화",
      "concept": "접촉한 두 물체의 온도 변화",
      "inquirySkill": "두 값의 같은 시점 변화·측정한 범위와 추론"
    },
    "prompt": "용기A와B가 금속 벽을 사이에 두고 접촉했어요. 연습표에서 가/나에 들어갈 용기 이름을 순서대로 쓰세요.",
    "givens": {
      "표": {
        "머리": [
          "시각",
          "가(℃)",
          "나(℃)"
        ],
        "행": [
          [
            "처음",
            "17",
            "51"
          ],
          [
            "4분",
            "23",
            "39"
          ]
        ]
      },
      "조건": "처음A51℃, B17℃. 두 물은 서로 섞이지 않는다."
    },
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/contact-photo-v1.webp",
    "figureNote": "큰 비커 안의 작은 금속 컵과 두 온도 탐침. 두 물을 분리한 예시 배치다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "contact",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "B, A",
      "accepted": [
        "B, A",
        "가 B, 나 A",
        "가-B 나-A",
        "B A"
      ]
    },
    "explanation": "처음 더 차가운B는17→23℃로 높아지고 더 따뜻한A는51→39℃로 낮아졌어요. 이 자료의 값으로 가/나를 맞춰요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-8",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-09",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 9,
        "page": 2,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T13",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "접촉한 두 물체의 온도 변화",
      "concept": "접촉한 두 물체의 온도 변화",
      "inquirySkill": "두 값의 같은 시점 변화·측정한 범위와 추론"
    },
    "prompt": "두 물을 접촉시킨 가상 자료에서 관찰한 범위 안의 설명을 고르세요.",
    "givens": {
      "표": {
        "머리": [
          "시각(분)",
          "물A(℃)",
          "물B(℃)"
        ],
        "행": [
          [
            "0",
            "20",
            "50"
          ],
          [
            "2",
            "24",
            "43"
          ],
          [
            "4",
            "26",
            "38"
          ]
        ]
      }
    },
    "choices": [
      "두 온도는0분부터 언제나 같았다.",
      "4분에 두 온도는 아직 서로 다르다.",
      "4분에는 차가웠던 쪽이 더 뜨겁다.",
      "측정하지 않은8분에 반드시30℃가 되었다.",
      "처음 온도가 낮던 물에서 높던 물로만 열이 갔다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "4분 값은26℃/38℃이므로 아직 같지 않아요. 측정하지 않은 시각이나 끝 온도까지 실제 결과라고 만들지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-9",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-10",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 10,
        "page": 2,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T15",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "고체 전도와 생활 속 전달 경로",
      "concept": "고체 전도와 생활 속 전달 경로",
      "inquirySkill": "고체를 따르는 전달과 다른 구간 구별"
    },
    "prompt": "교사가 데운 금속 막대의 끝과 떨어진 손잡이 쪽도 따뜻해졌어요. 막대를 따라 일어난 변화의 까닭을 고르세요.",
    "givens": null,
    "choices": [
      "막대를 이루는 모든 부분이 스스로 새 열을 똑같이 만들었다.",
      "차가운 부분에서 높은 온도 부분으로만 열이 전달됐다.",
      "고체가 통째로 위로 떠오르기 때문에 손잡이가 따뜻해졌다.",
      "막대의 높은 온도 부분에서 낮은 온도 부분으로 열이 전달됐다.",
      "높은 온도 부분이 있어도 고체 안에서는 전달이 일어나지 않는다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "고체 막대를 따르는 전도 경로를 설명해요. 손잡이가 따뜻해진 것을 막대 전체의 흐름이나 스스로 열 생성으로 바꾸지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-10",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-11",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 11,
        "page": 3,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T16",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "판의 연결·가열점과 전달 방향",
      "concept": "판의 연결·가열점과 전달 방향",
      "inquirySkill": "같은 고체의 연결·끊김/퍼지는 방향과 다른 방식"
    },
    "prompt": "ㄷ자 모양 금속의 한 끝을 교사가 데우는 자료예요. 같은 금속을 따르는 전도 경로에 관한 옳은 설명을 고르세요.",
    "givens": null,
    "choices": [
      "끊어진 틈에도 같은 금속이 이어져 있다고 본다.",
      "금속 안에서는 낮은 온도 쪽에서 높은 쪽으로만 전달된다.",
      "이어진 금속 부분을 따라 열이 전달될 수 있다.",
      "전도는 고체가 액체처럼 순환해야만 일어난다.",
      "틈이 있으면 주변 공기나 복사에 의한 전달도 모두 사라진다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "같은 고체를 따르는 경로는 실제로 이어진 부분이에요. 틈이 전도 경로를 끊어도 다른 열 전달 방식까지 전부 없다는 뜻은 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-11",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-12",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 12,
        "page": 3,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T16",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "판의 연결·가열점과 전달 방향",
      "concept": "판의 연결·가열점과 전달 방향",
      "inquirySkill": "같은 고체의 연결·끊김/퍼지는 방향과 다른 방식"
    },
    "prompt": "넓은 금속판의 오른쪽 아래 모서리를 교사가 데웠어요. 그 모서리에서 판을 따라 퍼지는 전도 방향에 맞는 보기의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 판의 테두리를 따라 한 방향으로만 회전",
        "ㄴ. 모든 화살표가 차가운 쪽에서 가열점으로 모임",
        "ㄷ. 가열점에서 판의 위·왼쪽 등 주변으로 퍼짐"
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ"
      ]
    },
    "explanation": "가열해 온도가 높아진 오른쪽 아래 부분에서 주변의 낮은 온도 부분으로 퍼지는 방향이에요. 한 바퀴 회전하거나 차가운 곳에서만 몰려오는 화살표가 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-12",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-13",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 13,
        "page": 3,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T15",
      "format": "서술형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "고체 전도와 생활 속 전달 경로",
      "concept": "고체 전도와 생활 속 전달 경로",
      "inquirySkill": "고체를 따르는 전달과 다른 구간 구별"
    },
    "prompt": "교사가 금속 조리판 한쪽을 데워 그 위의 음식을 익히는 자료를 보여 주었어요. 조리판 내부와 판에서 음식으로 이어지는 두 전달을 온도 차이와 연결해 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "written-explanation",
    "answerContract": {
      "type": "written-explanation",
      "sample": "조리판의 높은 온도 부분에서 낮은 온도 부분으로 열이 전달되고, 접촉한 음식이 판보다 차가우면 판에서 음식으로 열이 전달되어 음식이 익는다.",
      "rubric": {
        "required": [
          "판의 높은 온도 부분→낮은 온도 부분",
          "판→더 차가운 음식의 접촉 전달"
        ],
        "pass": "교사 확인 · 같은 뜻과 타당한 대안 인정",
        "note": "학습용 기준. 실제 수행/학교 공식 성적은 별도 확인."
      }
    },
    "explanation": "고체 판을 따르는 전달과 판/음식 사이의 접촉 전달을 각각 설명해요. 불에서 판으로 오는 모든 전달 구간을 한 종류로 단정하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-13",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-14",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 14,
        "page": 3,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T15",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "고체 전도와 생활 속 전달 경로",
      "concept": "고체 전도와 생활 속 전달 경로",
      "inquirySkill": "고체를 따르는 전달과 다른 구간 구별"
    },
    "prompt": "물질 전체가 흘러가지 않아도 금속 자를 따라 높은 온도 부분에서 낮은 온도 부분으로 열이 전달됐어요. 이 방식의 이름을 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "전도",
      "accepted": [
        "전도"
      ]
    },
    "explanation": "고체를 따라 전달되는 방식을 전도라고 해요. 이름만 외우기보다 고체를 따른 경로인지 확인해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-14",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-15",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 15,
        "page": 3,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T17",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "재료별 열 전달의 공정 비교",
      "concept": "재료별 열 전달의 공정 비교",
      "inquirySkill": "크기/버터/시온·시간/온도 조건을 맞춘 관찰"
    },
    "prompt": "같은 조건에서 판P·Q·R의 버터가 녹기 시작한 시각이 각각12초·30초·18초였어요. 이 자료에서 가장 먼저 전달 효과가 나타난 판의 기호를 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "P",
      "accepted": [
        "P",
        "판P",
        "P판"
      ]
    },
    "explanation": "시간이 가장 짧은P의12초가 먼저예요. 이 자료의 비교 결과이며 모든 크기/조건의 순위를 뜻하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-15",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-16",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 16,
        "page": 3,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E7",
      "type": "T18",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-04",
      "topic": "전달/단열 재료와 쓰임",
      "concept": "전달/단열 재료와 쓰임",
      "inquirySkill": "전달하려는 부분과 이동을 줄이려는 부분"
    },
    "prompt": "보냉 가방 속 온도 변화가 빨리 일어나지 않도록 겉감과 안감 사이에 넣는 재료 이름을 보기에서 골라 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 단열재",
        "ㄴ. 온도 눈금",
        "ㄷ. 측정 버튼"
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/insulation-photo-v1.webp",
    "figureNote": "보냉 가방의 안감과 같은 모양 물병/천을 놓은 설명용 장면. 성능 결과가 아니다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "insulation",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄱ",
      "accepted": [
        "ㄱ"
      ]
    },
    "explanation": "단열재는 안팎 사이 열 이동을 줄여 온도 변화를 늦추려는 재료예요. 온도를 영구히 고정하는 재료는 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-16",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-17",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 17,
        "page": 4,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "따뜻한 공기가 움직이며 열을 옮기는 방식과 같은 주된 방식의 사례를 고르세요.",
    "givens": null,
    "choices": [
      "아래에서 데운 물이 움직이며 열을 옮김",
      "금속 막대 자체를 따라 열이 전달됨",
      "햇빛을 받은 물체가 빛을 흡수함",
      "금속 접촉면을 사이에 두고 열이 전달됨",
      "열판에서 금속 냄비 바닥으로 전달됨"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "공기와 물이 실제로 움직여 열을 옮기는 것은 대류예요. 고체 경로나 빛에 의한 전달과 구별해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-17",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-18",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 18,
        "page": 4,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "공기 움직임으로 열을 옮긴 구간만 묶은 것을 고르세요.",
    "givens": {
      "보기": [
        "ㄱ. 조리판 금속 내부를 따른 전달",
        "ㄴ. 난방 기구 위 따뜻한 공기의 이동",
        "ㄷ. 햇빛이 검은 판에 흡수되는 구간",
        "ㄹ. 찬 공기가 방의 아래쪽으로 이동하는 구간"
      ]
    },
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄷ, ㄹ",
      "ㄴ, ㄹ"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "공기가 이동한ㄴ/ㄹ이 공기 대류 구간이에요. 한 장치에서 다른 방식도 함께 일어날 수 있으므로 전달 구간을 지정해서 읽어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-18",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-19",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 19,
        "page": 4,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "자연 대류를 이용한 배치 예에서(가)찬 공기를 내는 장치와(나)따뜻한 공기를 내는 장치를 높은/낮은 위치 중 어디에 둘지 순서대로 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "높은 곳, 낮은 곳",
      "accepted": [
        "높은 곳, 낮은 곳",
        "높은곳 낮은곳",
        "(가) 높은 곳 (나) 낮은 곳"
      ]
    },
    "explanation": "찬 공기는 주변보다 아래로, 따뜻한 공기는 위로 움직이는 경향을 이용한 배치예요. 제품 설명서와 방의 실제 조건을 따로 확인해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-19",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p3-20",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "no": 20,
        "page": 4,
        "originalSet": 3,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E7",
      "type": "T18",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-04",
      "topic": "전달/단열 재료와 쓰임",
      "concept": "전달/단열 재료와 쓰임",
      "inquirySkill": "전달하려는 부분과 이동을 줄이려는 부분"
    },
    "prompt": "문장의 두 빈칸에 공통으로 들어갈 말을 쓰세요. “보냉 가방의 두꺼운 속재료는 [ ]의 이동을 줄인다. 따뜻한 물통을 감싼 재료도 [ ]의 이동을 줄이려는 것이다.”",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/insulation-photo-v1.webp",
    "figureNote": "보냉 가방의 안감과 같은 모양 물병/천을 놓은 설명용 장면. 성능 결과가 아니다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "insulation",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "열",
      "accepted": [
        "열"
      ]
    },
    "explanation": "보온과 보냉 모두 안팎 사이 열 이동을 줄이는 목적이에요. 더운 조건의 찬 물통에는 바깥에서 안으로 열이 들어올 수 있어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "3-20",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-01",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 1,
        "page": 1,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T09",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "온도와 단위·느낌/측정 구별",
      "concept": "온도와 단위·느낌/측정 구별",
      "inquirySkill": "온도의 뜻·수치/단위·촉감의 한계"
    },
    "prompt": "안전한 온도 측정 방법으로 알맞지 않은 것을 고르세요.",
    "givens": null,
    "choices": [
      "도구의 측정 대상과 사용 범위를 먼저 확인한다.",
      "대상 색만 보고 온도가 정확히35℃라고 기록한다.",
      "물에 넣는 감지 부분이 알맞게 놓였는지 확인한다.",
      "안정된 표시값에 온도 단위와 시각을 함께 적는다.",
      "직접 재지 못했으면 미측정으로 남겨 둔다."
    ],
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/measure-photo-v1.webp",
    "figureNote": "물속 중앙에 온도 탐침을 고정한 설명용 배치. 실제 수치는 표시하지 않는다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "measure",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "색만으로 정확한 온도를 정할 수 없어요. 다른 보기들은 도구/배치/시각/실제 측정 여부를 확인하는 방법이에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-1",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-02",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 2,
        "page": 1,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T12",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "장소별 온도 자료와 주장 범위",
      "concept": "장소별 온도 자료와 주장 범위",
      "inquirySkill": "같은 시각 자료 비교와 모든 시각 일반화 구별"
    },
    "prompt": "온도 측정에 관한 옳은 설명 두 개를 고르세요.",
    "givens": null,
    "choices": [
      "같은 물이라도 빛/그늘 조건에 따라 온도가 다를 수 있다.",
      "표면용 적외선 온도계는 교실 공기 자체를 직접 잰다.",
      "측정값과 단위를 기록하면 두 물의 온도를 비교할 수 있다.",
      "교실에 있는 물체는 모든 시각에 반드시 같은 온도다.",
      "체온은 물이 얼마나 단단한지를 뜻한다."
    ],
    "choiceUnderlines": null,
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        0,
        2
      ]
    },
    "explanation": "조건이 다르면 같은 종류의 물도 온도가 달라질 수 있어요. 측정한 값과 단위를 비교하되 표면 측정/공기 측정의 대상을 섞지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-2",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-03",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 3,
        "page": 1,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T11",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "대상에 맞는 온도계와 사용 범위",
      "concept": "대상에 맞는 온도계와 사용 범위",
      "inquirySkill": "표면/물/공기·제품 허용범위와 방법"
    },
    "prompt": "표면용 적외선 온도계의 다음 세 단계 사용 설명을 읽었어요. 실행 순서를 기호로 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 측정 버튼을 누른다.",
        "ㄴ. 표시된 온도와 단위를 읽어 기록한다.",
        "ㄷ. 설명서에 맞는 거리에서 대상 표면을 겨눈다."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ→ㄱ→ㄴ",
      "accepted": [
        "ㄷ→ㄱ→ㄴ",
        "ㄷ, ㄱ, ㄴ",
        "ㄷ ㄱ ㄴ"
      ]
    },
    "explanation": "먼저 대상을 겨눈 뒤 측정하고 표시값을 확인하는 이 제품의 안내를 따르는 순서예요. 다른 제품의 절차까지 같은 것으로 강요하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-3",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-04",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 4,
        "page": 1,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T10",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "알코올 온도계 구조·안정/눈높이",
      "concept": "알코올 온도계 구조·안정/눈높이",
      "inquirySkill": "액체샘·표시 안정·액체 기둥 끝 눈높이"
    },
    "prompt": "알코올 온도계로 물을 재는 올바른 방법만 묶은 것을 고르세요.",
    "givens": {
      "보기": [
        "ㄱ. 액체샘이 물속에 잠기도록 한다.",
        "ㄴ. 온도계로 물을 세게 휘저어 섞는다.",
        "ㄷ. 액체 기둥 끝과 눈높이를 맞춰 읽는다.",
        "ㄹ. 액체샘을 용기 벽에 강하게 누른다."
      ]
    },
    "choices": [
      "ㄱ, ㄴ",
      "ㄴ, ㄷ",
      "ㄴ, ㄹ",
      "ㄱ, ㄷ",
      "ㄷ, ㄹ"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "액체샘을 물 안에 두고 표시가 안정된 뒤 같은 눈높이에서 읽어요. 유리 온도계로 젓거나 벽에 강하게 누르지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-4",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-05",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 5,
        "page": 1,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T10",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "알코올 온도계 구조·안정/눈높이",
      "concept": "알코올 온도계 구조·안정/눈높이",
      "inquirySkill": "액체샘·표시 안정·액체 기둥 끝 눈높이"
    },
    "prompt": "가상 측정 기록에 “18.0℃”라고 적혀 있어요. 온도와 단위를 빠짐없이 읽은 것을 고르세요.",
    "givens": null,
    "choices": [
      "십팔 점 영",
      "섭씨 팔 점 영 도",
      "섭씨 십팔 점 영 도",
      "섭씨 이십팔 점 영 도",
      "십팔 그램"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "숫자18.0과 온도 단위℃를 함께 읽어 섭씨 십팔 점 영 도예요. 소수점과 단위를 빼거나 질량 단위를 붙이지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-5",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-06",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 6,
        "page": 2,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T11",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "대상에 맞는 온도계와 사용 범위",
      "concept": "대상에 맞는 온도계와 사용 범위",
      "inquirySkill": "표면/물/공기·제품 허용범위와 방법"
    },
    "prompt": "온도계를 고를 때 알맞지 않은 이유를 말한 보기의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 대상의 온도를 알맞게 측정하려고",
        "ㄴ. 모든 온도계가 항상 똑같은 속도로 읽히기 때문에",
        "ㄷ. 대상에 맞게 편리하게 사용하려고"
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ",
      "accepted": [
        "ㄴ"
      ]
    },
    "explanation": "대상/범위에 맞는 측정과 알맞은 사용을 위해 골라요. 어떤 온도계든 같은 상황에서 항상 같은 속도로 읽는다는 이유는 성립하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-6",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-07",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 7,
        "page": 2,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E1",
      "type": "T12",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-01",
      "topic": "장소별 온도 자료와 주장 범위",
      "concept": "장소별 온도 자료와 주장 범위",
      "inquirySkill": "같은 시각 자료 비교와 모든 시각 일반화 구별"
    },
    "prompt": "같은 날 한 시각의 가상 자료를 보고 말한 내용 중 근거를 넘어선 것을 고르세요.",
    "givens": {
      "표": {
        "머리": [
          "대상",
          "온도(℃)"
        ],
        "행": [
          [
            "금속 난간",
            "32"
          ],
          [
            "그늘 물",
            "21"
          ],
          [
            "빛 받은 물",
            "25"
          ]
        ]
      }
    },
    "choices": [
      "금속 난간은 모든 시각에 그늘 물보다 항상 뜨겁다.",
      "이 시각의 난간 온도는 그늘 물보다 높다.",
      "물의 위치와 측정 시각을 함께 남겨야 비교가 쉽다.",
      "이 표는 이후의 온도까지 모두 측정했다는 뜻은 아니다.",
      "같은 종류의 물도 조건에 따라 온도가 달라질 수 있다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "표는 그 시각의32/21℃만 보여 줘요. 그 결과를 모든 시각의 항상이라는 주장으로 확대할 수 없어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-7",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-08",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 8,
        "page": 2,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T14",
      "format": "서술형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "온도 차이와 열 이동 방향",
      "concept": "온도 차이와 열 이동 방향",
      "inquirySkill": "높은 온도→낮은 온도·표적 물체와 경로"
    },
    "prompt": "금속 벽을 사이에 두고 접촉한 두 물의 가상 기록을 읽고, 두 온도가 서로 반대 방향으로 변한 원인을 열의 이동 방향과 연결해 쓰세요.",
    "givens": {
      "표": {
        "머리": [
          "시각",
          "물A(℃)",
          "물B(℃)"
        ],
        "행": [
          [
            "처음",
            "46",
            "19"
          ],
          [
            "3분",
            "39",
            "24"
          ]
        ]
      }
    },
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/contact-photo-v1.webp",
    "figureNote": "큰 비커 안의 작은 금속 컵과 두 온도 탐침. 두 물을 분리한 예시 배치다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "contact",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "written-explanation",
    "answerContract": {
      "type": "written-explanation",
      "sample": "온도가 높은 물A에서 낮은 물B로 열이 전달되어 A는 식고B는 따뜻해졌다.",
      "rubric": {
        "required": [
          "A에서B로 높은→낮은 열 이동",
          "A 하강/B 상승과 실제 표 연결"
        ],
        "pass": "교사 확인 · 같은 뜻과 타당한 대안 인정",
        "note": "학습용 기준. 실제 수행/학교 공식 성적은 별도 확인."
      }
    },
    "explanation": "A46→39℃와B19→24℃의 두 변화를 함께 읽어요. 고온→저온의 열 이동이 두 변화와 맞지만 관찰하지 않은 끝 온도는 알 수 없어요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-8",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-09",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 9,
        "page": 2,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T14",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "온도 차이와 열 이동 방향",
      "concept": "온도 차이와 열 이동 방향",
      "inquirySkill": "높은 온도→낮은 온도·표적 물체와 경로"
    },
    "prompt": "교사가 데운 금속 받침 위에 그보다 차가운 물컵을 올리는 자료예요. 접촉 부분에서 열의 이동 방향을 나타낸 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 금속 받침→물컵",
        "ㄴ. 물컵→금속 받침",
        "ㄷ. 온도 차이와 관계없이 두 물체 사이 전달 없음"
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄱ",
      "accepted": [
        "ㄱ"
      ]
    },
    "explanation": "받침이 컵보다 따뜻하다는 조건이 있으므로 받침에서 컵 쪽으로 열이 전달돼요. 위/아래 위치만으로 방향을 정하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-9",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-10",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 10,
        "page": 2,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E2",
      "type": "T13",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-02",
      "topic": "접촉한 두 물체의 온도 변화",
      "concept": "접촉한 두 물체의 온도 변화",
      "inquirySkill": "두 값의 같은 시점 변화·측정한 범위와 추론"
    },
    "prompt": "주변보다 차가운 물통을 따뜻한 실내에 두는 연습 상황이에요. 물통과 주변 사이 변화에 관한 옳은 보기의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 차가운 물통에서 더 따뜻한 주변으로만 열이 전달된다.",
        "ㄴ. 처음 차가웠으면 그 온도는 영원히 유지된다.",
        "ㄷ. 더 따뜻한 주변에서 물통으로 열이 들어갈 수 있다."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/insulation-photo-v1.webp",
    "figureNote": "보냉 가방의 안감과 같은 모양 물병/천을 놓은 설명용 장면. 성능 결과가 아니다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "insulation",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ"
      ]
    },
    "explanation": "주변에서 더 차가운 물통으로 열이 들어갈 수 있어요. 찬 물통을 둔다고 주변과의 열 이동이 영원히 멈추지는 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-10",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-11",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 11,
        "page": 3,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T15",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "고체 전도와 생활 속 전달 경로",
      "concept": "고체 전도와 생활 속 전달 경로",
      "inquirySkill": "고체를 따르는 전달과 다른 구간 구별"
    },
    "prompt": "금속 숟가락의 음식에 닿은 부분에서 손잡이 부분까지, 고체를 따라 일어난 열 이동을 고르세요.",
    "givens": null,
    "choices": [
      "물의 대류",
      "빛의 반사",
      "공기의 이동",
      "물의 증발",
      "전도"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "숟가락 자체를 따른 전달 구간이므로 전도예요. 음식/주변 공기 등 다른 구간과 구별해서 이름을 붙여요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-11",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-12",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 12,
        "page": 3,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T16",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "판의 연결·가열점과 전달 방향",
      "concept": "판의 연결·가열점과 전달 방향",
      "inquirySkill": "같은 고체의 연결·끊김/퍼지는 방향과 다른 방식"
    },
    "prompt": "긴 금속 막대의 왼쪽 끝이 오른쪽보다 더 따뜻해요. 같은 막대를 따라 전달되는 열의 방향을 나타낸 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 오른쪽→왼쪽",
        "ㄴ. 왼쪽→오른쪽"
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ",
      "accepted": [
        "ㄴ"
      ]
    },
    "explanation": "이 막대에서는 왼쪽의 높은 온도 부분에서 오른쪽의 낮은 온도 부분으로 전달돼요. 열이 언제나 위로만 간다는 설명은 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-12",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-13",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 13,
        "page": 3,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T16",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "판의 연결·가열점과 전달 방향",
      "concept": "판의 연결·가열점과 전달 방향",
      "inquirySkill": "같은 고체의 연결·끊김/퍼지는 방향과 다른 방식"
    },
    "prompt": "같은 금속 판을 따르는 전도 경로에 대한 옳은 설명만 묶은 것을 고르세요.",
    "givens": {
      "보기": [
        "ㄱ. 이어진 금속 부분을 따라 전달될 수 있다.",
        "ㄴ. 금속이 끊겨도 그 틈이 같은 금속으로 이어져 있다.",
        "ㄷ. 금속의 높은 온도 부분에서 낮은 온도 부분으로 전달된다."
      ]
    },
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ만",
      "ㄴ, ㄷ",
      "ㄱ, ㄴ, ㄷ"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "같은 금속을 따른 경로는 실제 이어진 부분이며 높은 온도 쪽에서 낮은 쪽으로 전달돼요. 틈을 통한 다른 방식의 전달과 같은 고체 경로를 구별해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-13",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-14",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 14,
        "page": 4,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T17",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "재료별 열 전달의 공정 비교",
      "concept": "재료별 열 전달의 공정 비교",
      "inquirySkill": "크기/버터/시온·시간/온도 조건을 맞춘 관찰"
    },
    "prompt": "판의 재료 종류에 따른 열 전달을 비교하려는 연습 계획이에요. 공정한 비교를 방해하는 방법을 고르세요.",
    "givens": null,
    "choices": [
      "판의 길이와 두께를 같게 준비한다.",
      "같은 크기의 버터를 같은 위치에 붙인다.",
      "뜨거운 물의 처음 온도와 넣는 시각을 맞춘다.",
      "한 판만 버터량을 두 배로 바꾸고 비교한다.",
      "같은 방법으로 관찰 시각을 재어 기록한다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "재료 종류를 비교하려면 버터량 같은 다른 조건을 맞춰야 해요. 한 판의 양만 바꾸면 재료의 영향과 구별하기 어려워요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-14",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-15",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 15,
        "page": 4,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E3",
      "type": "T17",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "재료별 열 전달의 공정 비교",
      "concept": "재료별 열 전달의 공정 비교",
      "inquirySkill": "크기/버터/시온·시간/온도 조건을 맞춘 관찰"
    },
    "prompt": "연습 기록에서 같은 위치의 시온 표시가 판L은7초, M은15초, N은25초에 변했어요. 조건을 맞춘 이 자료에서 가장 먼저 변한 판을 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "L",
      "accepted": [
        "L",
        "L판",
        "판L"
      ]
    },
    "explanation": "표시 변화 시각이 가장 짧은L이 먼저예요. 시온 물질/표시 위치/판 크기/처음 온도 조건을 맞춘 비교로 한정해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-15",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-16",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 16,
        "page": 4,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E7",
      "type": "T18",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-04",
      "topic": "전달/단열 재료와 쓰임",
      "concept": "전달/단열 재료와 쓰임",
      "inquirySkill": "전달하려는 부분과 이동을 줄이려는 부분"
    },
    "prompt": "열을 잘 전달하는 재료를 쓰는 목적에 알맞은 부분을 고르세요.",
    "givens": null,
    "choices": [
      "손을 보호하는 장갑 속 천",
      "보냉 가방 안쪽의 두꺼운 단열층",
      "음식을 데우는 금속 열판",
      "차가운 병을 감싼 보온 덮개",
      "뜨거운 손잡이를 잡는 마른 천"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "음식을 데우는 열판은 열을 전달하는 목적이에요. 다른 보기들은 손을 보호하거나 열 이동을 줄이려는 부분이에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-16",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-17",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 17,
        "page": 4,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E7",
      "type": "T18",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-04",
      "topic": "전달/단열 재료와 쓰임",
      "concept": "전달/단열 재료와 쓰임",
      "inquirySkill": "전달하려는 부분과 이동을 줄이려는 부분"
    },
    "prompt": "실내와 바깥 사이 열의 이동을 줄이려고 벽 사이에 단열재를 넣었어요. 직접 줄이려는 것은 무엇인가요?",
    "givens": null,
    "choices": [
      "열의 이동",
      "바깥 공기의 온도 자체",
      "집 안팎 온도 차이의 발생 자체",
      "벽을 비추는 햇빛의 양 자체",
      "온도계 측정값의 정확성"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "단열재는 열의 이동을 줄여 실내 온도가 빠르게 변하지 않도록 도와요. 온도 변화가 영원히0이 된다는 뜻은 아니에요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-17",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-18",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 18,
        "page": 4,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "색으로 표시한 물 아래를 교사가 데웠더니 표시된 물이 주변보다 따뜻해져 올라가는 자료예요. 주어진 방향(위/아래/왼쪽/오른쪽)을 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/water-photo-v1.webp",
    "figureNote": "교사용 가열판 위 비커의 붉은 표시. 실제 물 움직임의 측정 증거가 아니다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "water",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "위",
      "accepted": [
        "위"
      ]
    },
    "explanation": "이 자료에서는 데운 곳 위에서 물이 위로 움직였어요. 실제 관찰하지 않은 다른 지점의 방향까지 같은 것으로 채우지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-18",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-19",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 19,
        "page": 4,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "교사가 아래에서 물을 데우는 자료의 흐름을 바르게 나타낸 것을 고르세요.",
    "givens": {
      "보기": [
        "ㄱ. 주변의 물이 아래로 움직인다.",
        "ㄴ. 바닥 가까운 물이 데워진다.",
        "ㄷ. 데워진 물이 위로 움직인다.",
        "ㄹ. 이런 움직임이 이어져 물 전체가 따뜻해진다."
      ]
    },
    "choices": [
      "ㄱ→ㄹ→ㄴ→ㄷ",
      "ㄹ→ㄴ→ㄱ→ㄷ",
      "ㄷ→ㄴ→ㄹ→ㄱ",
      "ㄴ→ㄹ→ㄷ→ㄱ",
      "ㄴ→ㄷ→ㄱ→ㄹ"
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "바닥 물이 데워지고 위로 움직이며 주변 물이 아래로 움직여요. 이 순환이 이어져 물 전체의 온도 변화에 영향을 줘요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-19",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-20",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 20,
        "page": 5,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "물의 대류를 설명한 세 빈칸을 순서대로 쓰세요. “아래에서 데워진 물은 주변보다(가)로 움직이고, 주변 물은(나)로 움직이는 흐름이 생긴다. 물의 움직임으로 열을 옮기는 방식은(다)이다.”",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "위, 아래, 대류",
      "accepted": [
        "위, 아래, 대류",
        "(가) 위 (나) 아래 (다) 대류",
        "위 아래 대류"
      ]
    },
    "explanation": "이 상황의 위/아래 움직임으로 열이 옮겨지는 대류를 설명해요. 물질 전체가 흘러가지 않는 전도와 구별해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-20",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-21",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 21,
        "page": 5,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E4",
      "type": "T19",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "물 움직임과 대류 관찰",
      "concept": "물 움직임과 대류 관찰",
      "inquirySkill": "데운 위치·실제 이동 방향·주어진 관찰 범위"
    },
    "prompt": "연습 관찰에서 수조의 위쪽27℃/아래쪽22℃인 상태가 확인됐어요. 아래쪽에서 데운 물이 위로 움직이는 원인과 맞는 보기의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 물은 온도 차이가 있어도 절대로 움직이지 않는다.",
        "ㄴ. 데운 물은 언제나 아래쪽으로만 움직인다.",
        "ㄷ. 주변보다 따뜻해진 물이 위로 움직일 수 있다."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ"
      ]
    },
    "explanation": "이 문제는 주어진 온도 차이와 데운 위치의 상황이에요. 주변보다 따뜻해진 물의 위쪽 이동으로 설명하되 모든 수조의 항구적인 상태라고 하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-21",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-22",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 22,
        "page": 5,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "팬을 끄고 낮은 위치의 난방 기구 위에서 공기 움직임을 관찰한 연습 자료예요. 주변보다(가)해진 공기가(나)로 움직이는지 순서대로 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/air-photo-v1.webp",
    "figureNote": "교실 높은 곳과 낮은 곳의 냉난방 기구 배치. 공기 흐름은 사진만으로 보이지 않는다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "air",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "따뜻, 위",
      "accepted": [
        "따뜻, 위",
        "따뜻해짐, 위",
        "뜨거워, 위",
        "따뜻 위",
        "따뜻해진, 위"
      ]
    },
    "explanation": "주변보다 따뜻해진 공기가 위로 움직이는 자연 대류 상황이에요. 실제 바람이나 팬이 작용한 장면과 구별해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-22",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-23",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 23,
        "page": 5,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "공기 대류에 관한 세 문장이 맞으면○, 틀리면×를 차례대로 쓰세요.",
    "givens": {
      "문항": [
        "(1) 공기에서는 물질의 움직임으로 열이 이동할 수 없다.",
        "(2) 실제 방의 공기 흐름에는 팬과 문도 영향을 줄 수 있다.",
        "(3) 같은 금속판을 따르는 전달의 이름도 공기의 대류이다."
      ]
    },
    "choices": null,
    "choiceUnderlines": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "×, ○, ×",
      "accepted": [
        "×, ○, ×",
        "(1) × (2) ○ (3) ×",
        "X O X",
        "× ○ ×",
        "X, O, X"
      ]
    },
    "explanation": "공기가 실제로 움직이며 열을 옮길 수 있고 팬/문도 흐름에 영향을 줘요. 같은 고체를 따른 전달은 전도이므로 세 번째 문장도 틀려요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-23",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-24",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 24,
        "page": 5,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "실내 공기의 움직임과 열 전달에 관한 옳은 설명을 고르세요.",
    "givens": null,
    "choices": [
      "모든 방에서는 팬과 문의 영향이 전혀 없다.",
      "찬 공기와 따뜻한 공기의 움직임을 이용해 온도를 고르게 할 수 있다.",
      "따뜻한 공기는 주변보다 반드시 아래로만 움직인다.",
      "공기가 이동해도 그 움직임으로 열을 옮길 수 없다.",
      "찬 공기 장치를 높은 곳에 두면 실제 설치 규정은 확인하지 않아도 된다."
    ],
    "choiceUnderlines": null,
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "공기의 움직임이 열을 옮기는 대류를 이용할 수 있어요. 실제 흐름과 기구 설치는 팬·문·방 구조/제품 조건도 함께 확인해요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-24",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  },
  {
    "id": "c22-s52-u02-p4-25",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "no": 25,
        "page": 5,
        "originalSet": 4,
        "course": "초등 5-1"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 5,
      "semester": 2,
      "unit": "u02",
      "area": "운동과 에너지",
      "element": "E5",
      "type": "T20",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과07-03",
      "topic": "공기 움직임과 냉난방 배치",
      "concept": "공기 움직임과 냉난방 배치",
      "inquirySkill": "자연 대류·팬/문/기구 설치 조건"
    },
    "prompt": "난방 기구 위의 공기가 위로 움직이고 다른 공기가 그 자리를 채우며 열을 옮긴다면, 이 열 이동 방식의 이름을 쓰세요.",
    "givens": null,
    "choices": null,
    "choiceUnderlines": null,
    "figure": "assets/activities/c22-s52-u02/air-photo-v1.webp",
    "figureNote": "교실 높은 곳과 낮은 곳의 냉난방 기구 배치. 공기 흐름은 사진만으로 보이지 않는다.",
    "photoLabels": [
      "설명용 배치 · 사진에서 정답 수치/실제 결과를 읽지 않아요"
    ],
    "photoCredit": "설명 자료 그림 · 실제 실험/측정 사진 아님",
    "visualModel": {
      "kind": "photo-explanation",
      "model": "air",
      "actualStudentEvidence": false,
      "exactScale": false
    },
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "대류",
      "accepted": [
        "대류"
      ]
    },
    "explanation": "공기가 실제로 움직여 열을 옮기는 대류예요. 집의 모든 지점이 동시에 같은 온도가 된다는 뜻으로 확장하지 않아요.",
    "variantRules": {
      "kind": "persisted-independent-pair",
      "sourceKey": "4-25",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "짝 자체 발문/자료/응답/사진 자료 표시 대조",
      "date": "2026-10-18",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "against": "교육부6과07·자가 이론/실험·짝 자체 조건",
      "note": "원문 없이 풀이. 연습 수치/AI사진은 실제 수행 증거 아님."
    }
  }
];
