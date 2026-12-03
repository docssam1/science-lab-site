export const similar = [
  {
    "id": "c22-s61-u01-v001",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 1,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "제공한 관찰 카드와 맞지 않는 설명을 모두 고르세요. (정답 2개)",
    "givens": {
      "교사가 제공한 관찰": "밀폐한 시료 P는 노란색이며, 뒤에 놓은 격자무늬가 보였다. 교사가 같은 방법으로 흔든 뒤 거품은 1초 안에 사라졌다. 학생이 열거나 맛보는 활동 아님."
    },
    "choices": [
      "시료는 무색이다.",
      "시료는 노란색이다.",
      "뒤의 무늬가 보인다.",
      "4초 뒤에도 거품이 남는다.",
      "1초 안에 거품이 사라졌다."
    ],
    "figure": "assets/activities/c22-s61-u01/observe.webp",
    "figureNote": "같은 모양의 닫힌 병에 무색·노란색·푸른색 액체가 따로 담긴 설명 장면.",
    "photoLabels": [
      "닫힌 시료병",
      "실제 결과는 제공 표를 사용"
    ],
    "photoCredit": "AI 실사형 설명 이미지 · 실제 실험/측정/환경 조사 사진 아님",
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        0,
        3
      ]
    },
    "explanation": "노란색이 있어도 뒤의 무늬가 보이면 투명해요. 카드에는 노란색이며 거품이 1초 안에 사라졌다고 적혀 있어요. 따라서 무색이라는①과 4초 뒤에도 거품이 남았다는④가 자료와 달라요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-1",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v002",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 2,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "밀폐 용기 속 시료들을 나눌 기준으로 알맞지 않은 것을 고르세요.",
    "givens": {
      "제공 자료": "색·투명함·교사가 같은 방법으로 흔든 뒤 4초의 거품을 기록한 카드로 분류해요. 시료를 직접 열지 않아요."
    },
    "choices": [
      "노란색이 보이는가?",
      "뒤의 선이 보이는가?",
      "거품이 4초 뒤 남는가?",
      "내 마음에 드는가?",
      "파란색이 보이는가?"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "누가 보더라도 같은 관찰로 나눌 기준이 필요해요. 마음에 드는지는 보는 사람마다 달라 같은 시료가 다른 무리로 갈 수 있어④가 부적절해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-2",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v003",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 3,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "겉보기 자료 두 가지로 구별할 수 없는 시료의 짝을 고르세요.",
    "givens": {
      "관찰 표": {
        "가": "무색 / 뒤 글씨 보임",
        "나": "파란색 / 뒤 글씨 보임",
        "다": "노란색 / 뒤 글씨 안 보임",
        "라": "무색 / 뒤 글씨 보임"
      }
    },
    "choices": [
      "가, 나",
      "가, 라",
      "나, 다",
      "다, 라",
      "나, 라"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "가와 라는 모두 무색이며 뒤의 글씨가 보여요. 나·다는 색 또는 글씨가 보이는지에서 다르므로 두 관찰만으로 구별하기 어려운 짝은②예요. 두 시료의 산성/염기성은 이 자료로 확정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-3",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v004",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 4,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E2",
      "type": "T02",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "지시약의 역할과 비교 조건",
      "concept": "지시약의 역할과 비교 조건",
      "inquirySkill": "같은 지시약·시료/지시약 양·처음색과 관찰 조건을 확인한다."
    },
    "prompt": "안내문의 빈칸에 알맞은 말을 보기에서 골라 쓰세요.",
    "givens": {
      "안내문": "같은 지시약을 사용해 시료의 (    )에 따른 색 변화를 비교한다.",
      "보기": "성질 / 용기 크기 / 보관 장소"
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "성질",
      "accepted": [
        "성질"
      ]
    },
    "explanation": "시료의 크기나 보관 장소가 아니라 산성·염기성과 같은 성질에 따라 지시약의 색이 달라져요. 안내문의 낱말은 성질이에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-4",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v005",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 5,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E3",
      "type": "T03",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "리트머스의 처음·나중 색",
      "concept": "리트머스의 처음·나중 색",
      "inquirySkill": "붉은/푸른 종이의 처음색과 바뀐색을 연결한다."
    },
    "prompt": "주어진 산성 시료를 푸른 리트머스 종이로 확인할 때 붉게 바뀔 시료를 모두 고르세요. (정답 2개)",
    "givens": {
      "교사가 확인한 시료": "R 염기성 / S 산성 / T 염기성 / U 염기성 / V 산성. 이 단원 지시약으로 확인 가능한 준비 시료예요."
    },
    "choices": [
      "R",
      "S",
      "T",
      "U",
      "V"
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        1,
        4
      ]
    },
    "explanation": "푸른 리트머스를 붉게 바꾸는 것은 산성 시료예요. 조건표에서 산성인 S와 V를 고르면②⑤예요. 이름이나 원래 색으로 추측하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-5",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v006",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 6,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E4",
      "type": "T04",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "페놀프탈레인의 변화와 한계",
      "concept": "페놀프탈레인의 변화와 한계",
      "inquirySkill": "붉은 계열과 무색의 근거 범위를 구별하고 다른 지시약과 비교한다."
    },
    "prompt": "조건표의 시료에 페놀프탈레인 용액을 넣었을 때의 예상으로 옳은 것을 고르세요.",
    "givens": {
      "준비 시료": "가·나 산성, 다·라·마 염기성. 시료는 처음 무색이며 교사가 준비한 수업용 묽은 용액이에요."
    },
    "choices": [
      "가 — 붉은 계열",
      "나 — 붉은 계열",
      "다 — 붉은 계열",
      "라 — 무색 유지",
      "마 — 무색 유지"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "조건표에서 다는 염기성이고 이 수업의 페놀프탈레인은 염기성에서 붉은 계열이 나타나요. 산성 가·나는 붉게 바뀌지 않아③만 조건에 맞아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-6",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v007",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 7,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "비교표에서 빠진 관찰 낱말을 보기에서 골라 쓰세요.",
    "givens": {
      "양배추 지시약 비교표": {
        "산성 대조 A": "붉은색",
        "염기성 대조 B": "노란색",
        "미지 Z": "B와 같은 색, (    )"
      },
      "보기": "붉은색 / 노란색 / 분홍색",
      "조건": "지시약 종류·양과 관찰 방법이 같은 가상 학습 기록이에요."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "노란색",
      "accepted": [
        "노란색"
      ]
    },
    "explanation": "염기성으로 확인한 Z는 같은 조건의 대조 시료 B와 같은 색을 보였어요. B가 노란색이므로 Z의 빈칸도 노란색이에요. 같은 종류 성질이어도 모든 시료의 색이 반드시 같다는 뜻은 아니에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-7",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v008",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 8,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "이 관찰표로 뒷받침되는 설명을 하나 고르세요.",
    "givens": {
      "가상 관찰표": {
        "A 산성": "연한 붉은색",
        "B 산성": "붉은색",
        "C 염기성": "푸른색",
        "D 염기성": "노란색"
      }
    },
    "choices": [
      "네 시료는 원래 색도 모두 같다.",
      "네 시료에 넣은 양을 색만으로 안다.",
      "산성 A는 반드시 C보다 더 뜨겁다.",
      "염기성 C와 D는 같은 색이어야 한다.",
      "이 네 시료는 지시약 색으로 나뉜다."
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "산성 A·B에서는 붉은 계열, 염기성 C·D에서는 다른 계열이 관찰됐어요. 따라서 이 네 시료는 양배추 지시약 색을 이용해 두 성질 무리로 나눌 수 있어⑤예요. 색만으로 실제 양·온도·세기를 알 수는 없어요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-8",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v009",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 9,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "껍데기 조각과 염기성 시료 B를 비교한 기록입니다. B에 넣은 조각의 변화에 맞는 기호를 쓰세요.",
    "givens": {
      "교사 시범 가상 기록": "같은 크기의 달걀 껍데기를 A(산성), B(염기성)에 각각 넣었다. 같은 시간 뒤 A: 기포/크기 감소, B: 기포 없음/뚜렷한 크기 변화 없음.",
      "보기": [
        "ㄱ. 기포가 계속 생기며 작아졌다.",
        "ㄴ. 삶은 흰자처럼 흐물흐물해졌다.",
        "ㄷ. 관찰 시간에 뚜렷한 변화가 없었다."
      ]
    },
    "choices": null,
    "figure": "assets/activities/c22-s61-u01/carbonate.webp",
    "figureNote": "껍데기와 작은 흰 돌 표본을 별도 접시에 준비한 설명 장면.",
    "photoLabels": [
      "껍데기 표본",
      "별도 돌 표본"
    ],
    "photoCredit": "AI 실사형 설명 이미지 · 실제 실험/측정/환경 조사 사진 아님",
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ"
      ]
    },
    "explanation": "같은 시간 동안 A에서는 기포가 났지만 B에서는 기포와 뚜렷한 크기 변화가 기록되지 않았어요. 따라서ㄷ이 기록과 맞아요. 관찰한 시간 밖에서 영원히 변화가 없다고 단정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-9",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v010",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 10,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "교사가 준비한 용액 R에서 삶은 흰자 조각이 흐물흐물해졌습니다. 이 수업의 산성·염기성 비교에서 R의 지시약 결과로 알맞은 기호를 쓰세요.",
    "givens": {
      "보기": [
        "가. 푸른 리트머스를 붉게 바꾼다.",
        "나. 붉은 리트머스를 푸르게 바꾼다.",
        "다. 양배추 지시약이 붉은 계열이다."
      ],
      "조건": "산성/염기성이 확인된 두 종류의 수업용 시료 중 하나예요. 교사 시범 자료만 해석해요."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "나",
      "accepted": [
        "나"
      ]
    },
    "explanation": "단백질이 포함된 삶은 흰자의 변화는 이 수업에서 염기성 시료의 특징과 연결해요. R은 붉은 리트머스를 푸르게 바꾸는 나에 해당해요. 탄산 칼슘 껍데기의 산성 반응과 구별해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-10",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v011",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 11,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E7",
      "type": "T07",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "혼합의 색 변화와 기록",
      "concept": "혼합의 색 변화와 기록",
      "inquirySkill": "처음 조건·첨가 순서·추가/누적량·색을 기록하고 색만의 실제 첨가량 추정을 피한다."
    },
    "prompt": "기록 방법을 읽고, 이 활동에서 알아보려는 것을 고르세요.",
    "givens": {
      "교사 시범 기록 계획": "같은 염기성 시료에 양배추 지시약을 넣어 처음 색을 기록한다. 산성 시료를 조금씩 더할 때마다 색을 비교하고 단계·관찰을 남긴다."
    },
    "choices": [
      "서로 다른 두 성질을 섞을 때의 변화",
      "용기를 기울일 때 겉모양의 변화",
      "빛을 비출 때 그림자 길이의 변화",
      "시료의 무게로 색을 구별하는 방법",
      "지시약 없이 겉보기로 나누는 방법"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "처음의 염기성 시료에 산성 시료를 나누어 더하며 같은 지시약의 색을 기록해요. 바뀌는 조건이 첨가 과정이므로 섞을 때의 성질 변화를 살피는①이 목적이에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-11",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v012",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 12,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E7",
      "type": "T07",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "혼합의 색 변화와 기록",
      "concept": "혼합의 색 변화와 기록",
      "inquirySkill": "처음 조건·첨가 순서·추가/누적량·색을 기록하고 색만의 실제 첨가량 추정을 피한다."
    },
    "prompt": "제공된 세 관찰 단계를 순서대로 연결한 것을 고르세요.",
    "givens": {
      "가상 관찰 기록": "처음 염기성 시료+양배추 지시약: 노란 계열 / 산성 시료를 더한 중간: 푸른 계열 / 계속 더한 마지막: 붉은 계열. 수업용 예시이며 모든 혼합의 고정 순서/첨가량 표가 아니에요."
    },
    "choices": [
      "붉은 계열 → 노란 계열 → 푸른 계열",
      "푸른 계열 → 붉은 계열 → 노란 계열",
      "노란 계열 → 붉은 계열 → 푸른 계열",
      "노란 계열 → 푸른 계열 → 붉은 계열",
      "붉은 계열 → 푸른 계열 → 노란 계열"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "이 기록은 처음 노란 계열, 중간 푸른 계열, 마지막 붉은 계열이에요. 따라서④가 순서와 맞아요. 각 단계의 실제 첨가량·모든 중간색을 이 세 이름만으로 정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-12",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v013",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 13,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E8",
      "type": "T08",
      "format": "서술형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-03",
      "topic": "성질과 생활 이용의 근거",
      "concept": "성질과 생활 이용의 근거",
      "inquirySkill": "제공한 성질·사용 목적·본문 근거와 제품별 조건을 연결한다."
    },
    "prompt": "제공한 토양 관리 자료에서 염기성 재료를 연구한 까닭을 두 성질의 관계로 설명하세요.",
    "givens": {
      "제공 자료": "연구진은 산성으로 확인한 흙을 관리할 방법으로 염기성 재료를 비교했다. 이 조건의 실험에서 흙의 산성 성질이 약해졌다. 학생이 실제 흙에 약품을 넣는 활동은 아니에요."
    },
    "choices": null,
    "responseContract": "written-explanation",
    "answerContract": {
      "type": "written-explanation",
      "sample": "산성인 흙의 성질을 염기성 재료가 약하게 할 수 있기 때문에 연구했습니다.",
      "rubric": {
        "required": [
          "흙의 산성 성질과 재료의 염기성 성질을 모두 연결한다.",
          "반대 성질을 이용해 산성 성질을 약하게 하는 관계를 설명한다."
        ],
        "pass": "교사 확인 · 동등 표현/타당한 대안 인정"
      }
    },
    "explanation": "자료는 산성으로 확인한 흙에 다른 성질의 재료를 넣었을 때를 연구한 사례예요. 산성인 흙의 성질을 염기성 재료로 약하게 할 수 있다는 관계를 근거로 설명해요. 이 자료로 실제 밭의 재료나 넣을 양을 정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-13",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v014",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 14,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E8",
      "type": "T08",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-03",
      "topic": "성질과 생활 이용의 근거",
      "concept": "성질과 생활 이용의 근거",
      "inquirySkill": "제공한 성질·사용 목적·본문 근거와 제품별 조건을 연결한다."
    },
    "prompt": "두 생활 재료 시료의 공통된 지시약 결과로 알맞은 것을 고르세요.",
    "givens": {
      "생활 재료 조사 카드": "교사가 제공한 식초 시료 A와 구연산 용액 시료 B는 각각 산성으로 확인됐다. 제공 카드의 성질을 비교하며 실제 세정/혼합을 하지 않아요."
    },
    "choices": [
      "붉은 리트머스를 푸르게 바꾼다.",
      "푸른 리트머스를 붉게 바꾼다.",
      "페놀프탈레인이 붉은 계열이 된다.",
      "양배추 지시약이 노란 계열이 된다.",
      "어느 지시약에서도 변화가 없다."
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "교사가 조사한 이 두 시료는 모두 산성이에요. 산성은 푸른 리트머스를 붉게 바꾸므로②가 공통이에요. 실제 생활 제품 전체의 성질이나 효능을 이 표로 정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-14",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v015",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 1,
        "originalSet": 1,
        "no": 15,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "양배추 지시약을 묻힌 종이의 목표 부분을 붉은 계열로 표현하려 합니다. 이 조건에 맞는 시료의 기호를 쓰세요.",
    "givens": {
      "교사 준비 카드": [
        "가. 염기성으로 확인한 시료",
        "나. 염기성으로 확인한 다른 시료",
        "다. 산성으로 확인한 시료"
      ],
      "활동 조건": "교사가 준비한 지시약 종이와 시료의 가상 설계 자료예요. 학생이 세정제나 가정 약품으로 실행하지 않아요."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "다",
      "accepted": [
        "다"
      ]
    },
    "explanation": "지시약을 묻힌 종이에서도 이 수업에서 산성 시료는 붉은 계열을 나타내요. 제공 카드의 산성은 다이므로 다를 골라요. 그림의 모양이 아니라 시료의 성질로 선택해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "1-15",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v016",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 1,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "색이 있으면서 뒤의 글씨도 보이는 시료끼리 짝 지은 것을 고르세요.",
    "givens": {
      "가상 관찰표": {
        "가": "무색/글씨 보임",
        "나": "파란색/글씨 보임",
        "다": "노란색/글씨 안 보임",
        "라": "무색/글씨 보임",
        "마": "노란색/글씨 보임"
      }
    },
    "choices": [
      "가, 나",
      "나, 다",
      "나, 마",
      "다, 라",
      "가, 마"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "나와 마는 각각 파란색·노란색이며 뒤 글씨가 보여요. 색이 있어도 투명할 수 있으므로③이에요. 다는 글씨가 안 보여 조건에서 빠져요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-1",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v017",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 2,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "두 조건을 모두 만족하는 시료를 고르세요.",
    "givens": {
      "찾는 조건": "뒤 무늬가 보이지 않고, 교사가 같은 방법으로 흔든 뒤 5초에 거품이 남음.",
      "제공 관찰표": {
        "P": "무늬 안 보임 / 거품 없음",
        "Q": "무늬 보임 / 거품 없음",
        "R": "무늬 보임 / 거품 없음",
        "S": "무늬 보임 / 거품 남음",
        "T": "무늬 안 보임 / 거품 남음"
      }
    },
    "choices": [
      "P",
      "Q",
      "R",
      "S",
      "T"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "뒤의 무늬가 보이지 않는 것은 P와 T예요. 그중 5초 뒤 거품이 남은 것은 T뿐이므로⑤예요. 한 조건만 만족한 P나 S를 고르지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-2",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v018",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 3,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "이 다섯 시료를 서로 다른 무리로 나눌 수 없는 기준을 고르세요.",
    "givens": {
      "관찰 요약": "모두 액체. 투명한 것/불투명한 것, 노란색/파란색/무색, 5초 뒤 거품 있음/없음이 각각 있다. 교사가 제공한 기록만 사용해요."
    },
    "choices": [
      "그릇에 따라 모양이 바뀌는가?",
      "뒤 무늬가 선명하게 보이는가?",
      "노란색이 눈에 보이는가?",
      "파란색이 눈에 보이는가?",
      "5초 뒤 거품이 남아 있는가?"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "다섯 시료가 모두 액체이고 담긴 그릇에 따라 모양이 바뀌어요. 그러므로①은 모두 같은 무리에 들어가 나누지 못해요. 나머지 기준은 제공 표에서 그렇다/아니다가 모두 있어요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-3",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v019",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 4,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E2",
      "type": "T02",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "지시약의 역할과 비교 조건",
      "concept": "지시약의 역할과 비교 조건",
      "inquirySkill": "같은 지시약·시료/지시약 양·처음색과 관찰 조건을 확인한다."
    },
    "prompt": "관찰 도구 안내판의 빈칸에 알맞은 말을 쓰세요.",
    "givens": {
      "안내판": "이름: (    ) / 역할: 용액의 성질에 따라 나타나는 색 등의 변화로 성질을 알아본다."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "지시약",
      "accepted": [
        "지시약"
      ]
    },
    "explanation": "용액의 성질에 따라 눈에 띄는 색 변화 등을 보여 분류를 돕는 물질을 지시약이라고 해요. 온도계나 눈금실린더와 역할이 달라요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-4",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v020",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 5,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E3",
      "type": "T03",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "리트머스의 처음·나중 색",
      "concept": "리트머스의 처음·나중 색",
      "inquirySkill": "붉은/푸른 종이의 처음색과 바뀐색을 연결한다."
    },
    "prompt": "㉠과 ㉡의 성질을 순서대로 각각 쓰세요.",
    "givens": {
      "교사 관찰표": {
        "㉠": "붉은 리트머스 → 푸른색",
        "㉡": "푸른 리트머스 → 붉은색"
      }
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "㉠-염기성 용액, ㉡-산성 용액",
      "accepted": [
        "㉠-염기성 용액, ㉡-산성 용액",
        "㉠ 염기성 ㉡ 산성",
        "염기성, 산성",
        "염기성 용액, 산성 용액",
        "염기성 산성"
      ]
    },
    "explanation": "㉠은 붉은 리트머스를 푸르게 바꾸므로 염기성이고,㉡은 푸른 종이를 붉게 바꾸므로 산성이에요. 처음 종이 색과 바뀐 색을 함께 읽어 순서대로 써요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-5",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v021",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 6,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "식혀 둔 양배추 추출액을 준비하는 교사의 작업 카드입니다. 준비물을 사용하기까지의 순서대로 기호를 쓰세요.",
    "givens": {
      "교사 작업": [
        "ㄱ. 걸러 받은 용액의 이름을 표시해 관찰용으로 전달한다.",
        "ㄴ. 준비한 거름장치에 식힌 추출액을 부어 거른다.",
        "ㄷ. 미리 식힌 추출액과 빈 받는 그릇·거름장치를 준비한다."
      ]
    },
    "choices": null,
    "figure": "assets/activities/c22-s61-u01/cabbage.webp",
    "figureNote": "양배추 잎과 식힌 자주색 추출액·거름장치를 준비한 설명 장면.",
    "photoLabels": [
      "교사가 준비한 추출액",
      "식힌 액체와 거름장치"
    ],
    "photoCredit": "AI 실사형 설명 이미지 · 실제 실험/측정/환경 조사 사진 아님",
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ → ㄴ → ㄱ",
      "accepted": [
        "ㄷ → ㄴ → ㄱ",
        "ㄷㄴㄱ",
        "ㄷ, ㄴ, ㄱ",
        "ㄷ-ㄴ-ㄱ",
        "ㄷ ㄴ ㄱ"
      ]
    },
    "explanation": "먼저 식힌 추출액과 거름장치를 준비하고, 그 장치로 거른 뒤, 걸러 받은 용액을 표시해 전달해요. 따라서ㄷ→ㄴ→ㄱ이에요. 학생이 가열·절단하거나 뜨거운 액체를 만지는 과정은 없어요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-6",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v022",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 7,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E4",
      "type": "T04",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "페놀프탈레인의 변화와 한계",
      "concept": "페놀프탈레인의 변화와 한계",
      "inquirySkill": "붉은 계열과 무색의 근거 범위를 구별하고 다른 지시약과 비교한다."
    },
    "prompt": "이 수업에서 염기성으로 확인한 무색 시료의 예상으로 옳은 것을 고르세요.",
    "givens": {
      "조건": "교사가 준비한 이 단원 비교용 염기성 시료를 해석해요."
    },
    "choices": [
      "푸른 리트머스가 붉게 변한다.",
      "페놀프탈레인이 붉게 변한다.",
      "양배추 지시약이 붉게 변한다.",
      "붉은 리트머스가 검게 변한다.",
      "지시약을 넣어도 모두 무색이다."
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "염기성 시료를 페놀프탈레인으로 확인하면 붉은 계열이 나타나요. 양배추와 리트머스는 다른 기준색을 쓰므로②만 맞아요. 원래 시료의 무색과 지시약 결과를 구별해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-7",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v023",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 8,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "양배추 지시약의 색이 나머지 네 시료와 다른 계열로 예상되는 것을 고르세요.",
    "givens": {
      "수업용 시료표": "A 산성 / B 산성 / C 산성 / D 염기성 / E 산성"
    },
    "choices": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "A·B·C·E는 산성으로 붉은 계열, D만 염기성으로 푸른/노란 계열이에요. 따라서④가 다른 무리예요. 시료 이름의 인상이 아니라 확인된 성질을 사용해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-8",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v024",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 9,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "제공한 염기성 시료의 비교 결과에 맞는 설명을 고르세요.",
    "givens": {
      "교사 시범 가상 기록": "같은 크기 조각을 같은 염기성 시료에 각각 넣고 같은 시간 뒤 확인. 대리석: 뚜렷한 변화 없음 / 달걀 껍데기: 뚜렷한 변화 없음 / 삶은 흰자: 흐물흐물해짐."
    },
    "choices": [
      "껍데기에 많은 기포가 기록됐다.",
      "대리석에 많은 기포가 기록됐다.",
      "삶은 흰자가 흐물흐물해졌다.",
      "삶은 흰자가 더 단단해졌다.",
      "세 재료 모두 검게 변해 갔다."
    ],
    "figure": "assets/activities/c22-s61-u01/protein.webp",
    "figureNote": "뚜껑 있는 용기에 삶은 흰자와 두부를 따로 준비한 설명 장면.",
    "photoLabels": [
      "별도 흰자 표본",
      "별도 두부 표본"
    ],
    "photoCredit": "AI 실사형 설명 이미지 · 실제 실험/측정/환경 조사 사진 아님",
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "같은 시간의 제공 기록에서 삶은 흰자만 흐물흐물해졌어요.③이 이에 맞고 껍데기와 대리석의 기포는 이 표에 없어요. 단백질이 포함된 흰자와 탄산 칼슘 재료를 구별해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-9",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer",
        "visual"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v025",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 10,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "산성 시료의 관찰을 바르게 읽은 문장끼리 짝 지은 것을 고르세요.",
    "givens": {
      "산성 시료의 가상 관찰": "껍데기: 기포 / 대리석: 기포 / 두부: 뚜렷한 변화 없음. 같은 시간 뒤 비교.",
      "문장": [
        "ㄱ. 껍데기에서 기포가 관찰됐다.",
        "ㄴ. 대리석에서 기포가 관찰됐다.",
        "ㄷ. 두부가 흐물흐물하게 변했다.",
        "ㄹ. 두부에서 뚜렷한 변화는 없었다."
      ]
    },
    "choices": [
      "ㄱ, ㄴ",
      "ㄱ, ㄷ",
      "ㄴ, ㄷ",
      "ㄱ, ㄷ, ㄹ",
      "ㄱ, ㄴ, ㄹ"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "껍데기와 대리석에서 기포가 기록되고 두부는 뚜렷한 변화가 없어요.ㄱ·ㄴ·ㄹ이 맞아⑤예요. 모든 물질을 똑같이 녹인다는 해석이나 이 시간 밖의 절대적 결론은 아니에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-10",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v026",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 11,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E9",
      "type": "T09",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-04",
      "topic": "산성화 피해와 조사 범위",
      "concept": "산성화 피해와 조사 범위",
      "inquirySkill": "산성비/해양/토양 산성화의 원인·현황·전망·대책과 불확실성을 구별한다."
    },
    "prompt": "탄산 칼슘 재료를 산성 강수와 접촉하지 않게 덮는 이유와 관련 없는 설명을 모두 고르세요. (정답 2개)",
    "givens": {
      "설명 자료": "야외 조형물은 탄산 칼슘이 포함된 재료로 만들어졌다. 연구 자료에서 이 재료는 산성 용액과 반응할 수 있었다. 보호 덮개의 이 화학적 목적을 생각해요. 실제 장소의 측정/피해 보고가 아닌 가상 사례예요."
    },
    "choices": [
      "재료에 탄산 칼슘이 포함돼 있다.",
      "바람 때문에 조각상이 쓰러졌다.",
      "산성 강수와 닿는 것을 줄인다.",
      "해충이 주변에 많이 번식했다.",
      "산성 용액이 재료와 반응한다."
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        1,
        3
      ]
    },
    "explanation": "제공 자료의 보호 목적은 산성 강수와 탄산 칼슘 재료의 접촉을 줄이는 것이에요.②의 쓰러짐이나④의 해충 번식은 그 반응과 관련이 없어요. 실제 문화재의 관리 이유 전체를 이 예시로 확정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-11",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v027",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 12,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E7",
      "type": "T07",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "혼합의 색 변화와 기록",
      "concept": "혼합의 색 변화와 기록",
      "inquirySkill": "처음 조건·첨가 순서·추가/누적량·색을 기록하고 색만의 실제 첨가량 추정을 피한다."
    },
    "prompt": "처음 단계㉠과 뒤 단계㉡의 양배추 지시약 색을 바르게 연결한 것을 고르세요.",
    "givens": {
      "가상 교사 기록": "㉠ 산성 시료에 양배추 지시약을 넣어 시작했다. ㉡ 염기성 시료를 조금씩 더한 뒤 푸른 계열이 관찰된 단계를 표시했다. 실제 학생 조작 안내가 아니에요."
    },
    "choices": [
      "㉠ 붉은 계열 / ㉡ 푸른 계열",
      "㉠ 푸른 계열 / ㉡ 붉은 계열",
      "㉠ 노란 계열 / ㉡ 푸른 계열",
      "㉠ 푸른 계열 / ㉡ 노란 계열",
      "㉠ 노란 계열 / ㉡ 붉은 계열"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "㉠은 산성 시료 단계라 붉은 계열이에요. 염기성 시료를 더한 뒤의 관찰㉡은 푸른 계열로 주어져①이에요. 산성이 계속 강해진다고 설명하지 않으며 부피에 따른 색을 일반화하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-12",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v028",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 13,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E7",
      "type": "T07",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "혼합의 색 변화와 기록",
      "concept": "혼합의 색 변화와 기록",
      "inquirySkill": "처음 조건·첨가 순서·추가/누적량·색을 기록하고 색만의 실제 첨가량 추정을 피한다."
    },
    "prompt": "이 혼합 기록에서 성질의 변화를 설명한 문장의 기호를 쓰세요.",
    "givens": {
      "관찰 상황": "교사가 산성 시료에 염기성 시료를 조금씩 더해 양배추 지시약 색이 붉은 계열에서 달라지는 과정을 기록했다.",
      "문장": [
        "가. 산성 성질이 더 강해지는 과정이다.",
        "나. 두 성질을 섞어도 변화할 수 없다.",
        "다. 산성 성질이 약해질 수 있는 과정이다."
      ]
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "다",
      "accepted": [
        "다"
      ]
    },
    "explanation": "산성 시료에 염기성 시료를 더하면서 지시약 색이 산성 때와 달라졌어요. 이때 산성 성질이 약해질 수 있다는 다가 맞아요. 색 변화만으로 실제 넣은 양이나 모든 단계의 성질을 확정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-13",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v029",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 14,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E8",
      "type": "T08",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-03",
      "topic": "성질과 생활 이용의 근거",
      "concept": "성질과 생활 이용의 근거",
      "inquirySkill": "제공한 성질·사용 목적·본문 근거와 제품별 조건을 연결한다."
    },
    "prompt": "자료에 산성 또는 염기성 성질을 이용했다고 명시한 생활 사례를 모두 고르세요. (정답 2개)",
    "givens": {
      "조건": "실제 생활/산업 자료를 학습용으로 요약한 가상 카드예요. 학생이 제품이나 약품을 선택·사용·혼합하지 않아요."
    },
    "choices": [
      "산성 재료로 탄산 칼슘 침전물을 처리한 연구",
      "통의 크기에 맞추어 보관 장소를 바꾼 정리",
      "염기성 재료로 단백질 오염을 처리한 연구",
      "물감의 색에 맞추어 전시 위치를 바꾼 활동",
      "찬물과 따뜻한 물의 온도 차이를 비교한 활동"
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        0,
        2
      ]
    },
    "explanation": "①은 산성 재료와 탄산 칼슘 침전물,③은 염기성 재료와 단백질이 든 오염의 관계를 이용했다고 주어졌어요. 나머지는 크기·색·온도에 관한 사례예요. 두 제품의 실제 사용·혼합이나 효능을 안내하는 문제가 아니에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-14",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v030",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 2,
        "originalSet": 2,
        "no": 15,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "천연 지시약 후보를 검사한 기록입니다. 이 조건에서 후보로 고르기 어려운 것을 고르세요.",
    "givens": {
      "교사 제공 가상 검사": {
        "A": "산성 붉은색 / 염기성 푸른색",
        "B": "산성 분홍색 / 염기성 노란색",
        "C": "산성 무색 / 염기성 무색",
        "D": "산성 연한 붉은색 / 염기성 푸른색",
        "E": "산성 붉은색 / 염기성 노란색"
      },
      "조건": "식물에서 교사가 미리 준비한 추출액. 원래 색이 아닌 두 성질에서의 차이를 비교해요."
    },
    "choices": [
      "추출액 A",
      "추출액 B",
      "추출액 C",
      "추출액 D",
      "추출액 E"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "천연 재료라는 이유만으로 지시약이 되는 것은 아니에요. 산성·염기성 시료에서 눈에 띄게 다른 색을 보이는지 확인해야 해요. C는 둘 다 무색이라③이 이 조건의 후보로 부적절해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "2-15",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v031",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 1,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "무색이면서 투명한 시료를 고르세요.",
    "givens": {
      "관찰 카드": {
        "A": "노란색/무늬 보임",
        "B": "파란색/무늬 보임",
        "C": "무색/무늬 안 보임",
        "D": "무색/무늬 보임",
        "E": "붉은색/무늬 안 보임"
      }
    },
    "choices": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "D는 무색이고 뒤 무늬도 선명해요. A·B·E는 색이 있고 C는 무색이어도 뒤 무늬가 안 보여④예요. 무색과 투명은 서로 다른 조건이에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-1",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v032",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 2,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "분류 약속에서 두 빈칸에 공통으로 들어갈 말을 쓰세요.",
    "givens": {
      "분류 약속": "모둠마다 같은 관찰 (    )을 사용해 시료를 나누자. 새 시료가 와도 그 (    )을 적용하자."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "기준",
      "accepted": [
        "기준",
        "분류 기준",
        "분류기준"
      ]
    },
    "explanation": "무엇을 보고 나눌지를 정한 공통 약속이 기준이에요. 결과를 본 뒤 사람마다 다르게 바꾸지 않고 같은 기준으로 나누어야 해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-2",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v033",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 3,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "분류표의 ‘아니다’ 칸에 들어갈 시료를 모두 고르세요. (정답 2개)",
    "givens": {
      "기준": "뒤에 놓은 검은 선이 보이는가?",
      "관찰": {
        "A": "노란색/선 보임",
        "B": "무색/선 보임",
        "C": "흰색/선 안 보임",
        "D": "파란색/선 보임",
        "E": "연한 노란색/선 안 보임"
      }
    },
    "choices": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        2,
        4
      ]
    },
    "explanation": "기준은 뒤의 선이 보이는지예요. C와 E에서 선이 가려져 ‘아니다’ 무리에 들어가므로③⑤예요. A·D는 색이 있어도 선이 보여요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-3",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v034",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 4,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E2",
      "type": "T02",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "지시약의 역할과 비교 조건",
      "concept": "지시약의 역할과 비교 조건",
      "inquirySkill": "같은 지시약·시료/지시약 양·처음색과 관찰 조건을 확인한다."
    },
    "prompt": "겉보기가 같은 두 시료를 산성·염기성으로 나누려 합니다. 가장 적절한 방법을 고르세요.",
    "givens": {
      "준비 조건": "교사가 확인한 산성 시료 하나와 염기성 시료 하나. 둘 다 무색·투명하고 같은 모양 용기에 담겨 있다."
    },
    "choices": [
      "두 시료를 입으로 맛보아 나눈다.",
      "담긴 병의 높이만 비교해 나눈다.",
      "같은 지시약의 변화로 나눈다.",
      "보관 상자의 색깔만 보고 나눈다.",
      "표지 글자의 길이만 보고 나눈다."
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "겉보기·용기 크기·이름은 이 두 시료의 성질을 알려 주지 않아요. 교사가 준비한 지시약으로 같은 조건의 변화 결과를 비교하는③이 목적에 맞아요. 맛보거나 직접 냄새를 맡지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-4",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v035",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 5,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E2",
      "type": "T02",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "지시약의 역할과 비교 조건",
      "concept": "지시약의 역할과 비교 조건",
      "inquirySkill": "같은 지시약·시료/지시약 양·처음색과 관찰 조건을 확인한다."
    },
    "prompt": "용액의 성질을 색 변화로 구별하는 지시약 도구를 모두 고르세요. (정답 2개)",
    "givens": null,
    "choices": [
      "붉고 푸른 리트머스 종이",
      "용기의 높이를 재는 눈금자",
      "시료 용기를 놓는 빈 받침",
      "시료 이름만 적어 놓은 라벨",
      "교사가 준비한 양배추 지시약"
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        0,
        4
      ]
    },
    "explanation": "리트머스 종이와 양배추 지시약은 시료 성질에 따른 색 변화를 이용해요. 눈금자·빈 받침·라벨 자체는 그런 반응 도구가 아니므로①⑤예요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-5",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v036",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 6,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E3",
      "type": "T03",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "리트머스의 처음·나중 색",
      "concept": "리트머스의 처음·나중 색",
      "inquirySkill": "붉은/푸른 종이의 처음색과 바뀐색을 연결한다."
    },
    "prompt": "주어진 리트머스 결과를 보일 시료를 모두 고르세요. (정답 2개)",
    "givens": {
      "찾는 결과": "푸른 리트머스 → 붉은색 / 붉은 리트머스 → 붉은색 유지",
      "확인된 성질": "A 염기성 / B 산성 / C 염기성 / D 산성 / E 염기성"
    },
    "choices": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        1,
        3
      ]
    },
    "explanation": "푸른 리트머스를 붉게 바꾸고 붉은 종이는 유지하는 것은 산성의 특징이에요. 산성으로 확인한 B와 D가 해당해②④예요. 나머지는 염기성이에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-6",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v037",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 7,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E4",
      "type": "T04",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "페놀프탈레인의 변화와 한계",
      "concept": "페놀프탈레인의 변화와 한계",
      "inquirySkill": "붉은 계열과 무색의 근거 범위를 구별하고 다른 지시약과 비교한다."
    },
    "prompt": "시료 M이 붉은 리트머스를 푸르게 바꾸었습니다. 이 수업에서 M에 페놀프탈레인을 넣었을 때의 결과 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 붉은 계열을 나타낸다.",
        "ㄴ. 푸른 계열을 나타낸다.",
        "ㄷ. 검은 계열을 나타낸다."
      ],
      "조건": "교사가 준비한 이 단원 비교용 시료예요."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄱ",
      "accepted": [
        "ㄱ"
      ]
    },
    "explanation": "붉은 리트머스가 푸르게 변했으므로 M은 염기성이에요. 같은 시료에 페놀프탈레인을 넣으면 붉은 계열이 나타나ㄱ이에요. 리트머스의 푸른색을 그대로 옮기지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-7",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v038",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 8,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "양배추 지시약의 산성·염기성 대조 결과 중 염기성 시료의 결과에 맞는 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 붉은색 또는 분홍색",
        "ㄴ. 연한 붉은색 또는 붉은색",
        "ㄷ. 푸른색 또는 노란색",
        "ㄹ. 분홍색 또는 연한 붉은색"
      ]
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ"
      ]
    },
    "explanation": "이 수업에서 산성은 붉은 계열, 염기성은 푸른/노란 계열을 나타내요. 보기에서 푸른색·노란색 조합은ㄷ이에요. 색을 수치 세기나 첨가량으로 바꾸지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-8",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v039",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 9,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "양배추 지시약 결과에서 산성 시료 세 개를 모두 골라 기호를 쓰세요. 순서는 상관없어요.",
    "givens": {
      "가상 관찰표": {
        "ㄱ": "푸른색",
        "ㄴ": "분홍색",
        "ㄷ": "붉은색",
        "ㄹ": "노란색",
        "ㅁ": "연한 푸른색",
        "ㅂ": "연한 붉은색"
      }
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ, ㄷ, ㅂ",
      "accepted": [
        "ㄴ, ㄷ, ㅂ",
        "ㄴ ㄷ ㅂ",
        "ㄴㄷㅂ",
        "ㄴ, ㅂ, ㄷ",
        "ㄴ ㅂ ㄷ",
        "ㄴㅂㄷ",
        "ㄷ, ㄴ, ㅂ",
        "ㄷ ㄴ ㅂ",
        "ㄷㄴㅂ",
        "ㄷ, ㅂ, ㄴ",
        "ㄷ ㅂ ㄴ",
        "ㄷㅂㄴ",
        "ㅂ, ㄴ, ㄷ",
        "ㅂ ㄴ ㄷ",
        "ㅂㄴㄷ",
        "ㅂ, ㄷ, ㄴ",
        "ㅂ ㄷ ㄴ",
        "ㅂㄷㄴ"
      ]
    },
    "explanation": "붉은 계열인ㄴ·ㄷ·ㅂ을 찾아요. ㄱ·ㄹ·ㅁ은 푸른/노란 계열이므로 산성 세 개와 다른 무리예요. 연하고 진한 차이로 산성 세기를 정하는 문제가 아니에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-9",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v040",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 10,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "제공한 두 종류 시료의 차이를 확인할 수 있는 방법을 모두 고르세요. (정답 2개)",
    "givens": {
      "시료 조건": "산성/염기성이 확인된 무색 시료를 같은 병에 담았다. 교사 시범에서 흰자는 염기성 쪽만 흐물흐물해졌다. 리트머스는 산성 쪽에서 푸른→붉은, 염기성 쪽에서 붉은→푸른 변화가 나타났다."
    },
    "choices": [
      "시료 이름의 글자 수를 비교한다.",
      "시료를 담은 병의 크기를 비교한다.",
      "교사의 삶은 흰자 변화 기록을 본다.",
      "같은 리트머스의 변화 결과를 본다.",
      "처음의 무색인 겉보기만 비교한다."
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        2,
        3
      ]
    },
    "explanation": "제공 비교에서는 교사의 흰자 변화 기록과 리트머스 변화가 산성/염기성 시료에서 달라요.③④로 구별할 수 있어요. 병 크기·이름 길이·원래 색은 같거나 성질과 연결되지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-10",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v041",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 11,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "껍데기의 탄산 칼슘과 반응한 산성 시료와 다른 성질의 시료를 고르세요.",
    "givens": {
      "기준": "교사 시범의 산성 시료에서 달걀 껍데기에 기포가 나타났어요.",
      "제공 성질표": "A 염기성 / B 산성 / C 산성 / D 산성 / E 산성"
    },
    "choices": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "기준 시료는 산성이고 A만 염기성으로 확인됐어요. 따라서①이 다른 성질이에요. 껍데기와 삶은 흰자를 같은 재료로 취급하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-11",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v042",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 12,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "교사의 산성·염기성 시료 비교에서, 대리석을 염기성 시료에 넣었을 때의 예상으로 알맞은 것을 고르세요.",
    "givens": {
      "조건": "교사가 준비한 수업용 묽은 시료, 같은 크기 대리석 조각, 같은 관찰 시간으로 비교해요."
    },
    "choices": [
      "기포가 나면서 빠르게 작아진다.",
      "표면이 흐물흐물해지고 용액이 흐려진다.",
      "삶은 흰자처럼 흐물흐물해진다.",
      "처음부터 전부 투명하게 사라진다.",
      "관찰 시간에 뚜렷한 변화가 없다."
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "이 수업의 같은 시간 비교에서 탄산 칼슘이 포함된 대리석은 산성 쪽에서 기포를 나타내고 염기성 쪽은 뚜렷한 변화가 없어요.⑤가 맞고 영원히 모든 조건에서 변화가 없다는 뜻은 아니에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-12",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v043",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 13,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "두부가 흐물흐물해진 교사 시범의 염기성 시료에 대한 설명을 모두 고르세요. (정답 2개)",
    "givens": {
      "조건": "두부·삶은 흰자는 단백질이 포함된 비교 재료예요. 실제 약품 사용은 교사 시범으로만 다뤄요."
    },
    "choices": [
      "붉은 리트머스를 푸르게 바꾼다.",
      "푸른 리트머스를 붉게 바꾼다.",
      "양배추 지시약이 붉은 계열이다.",
      "삶은 흰자도 흐물흐물해질 수 있다.",
      "대리석에서는 반드시 기포가 난다."
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        0,
        3
      ]
    },
    "explanation": "염기성 시료는 붉은 리트머스를 푸르게 바꾸며, 수업 비교에서 다른 단백질 재료인 삶은 흰자도 변할 수 있어요. 따라서①④예요. 탄산 칼슘 재료의 산성 반응과 구별해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-13",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v044",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 14,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E7",
      "type": "T07",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "혼합의 색 변화와 기록",
      "concept": "혼합의 색 변화와 기록",
      "inquirySkill": "처음 조건·첨가 순서·추가/누적량·색을 기록하고 색만의 실제 첨가량 추정을 피한다."
    },
    "prompt": "염기성 시료에 산성 시료를 더하는 과정에 맞는 문장의 기호를 쓰세요.",
    "givens": {
      "문장": [
        "가. 처음의 염기성 성질이 약해질 수 있다.",
        "나. 처음의 염기성 성질은 언제나 더 강해진다.",
        "다. 성질이 다른 시료를 섞어도 변화는 불가능하다."
      ],
      "상황": "교사가 염기성 시료에 양배추 지시약을 넣고 산성 시료를 조금씩 더하며 색이 달라지는 과정을 기록했어요."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "가",
      "accepted": [
        "가"
      ]
    },
    "explanation": "이 과정에서는 처음 염기성 시료에 반대 성질인 산성 시료를 더하므로 염기성 성질이 약해질 수 있어요. 가가 타당해요. 양배추 지시약 변화로 관찰하며 모든 단계의 최종 성질을 미리 정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-14",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v045",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 15,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E7",
      "type": "T07",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "혼합의 색 변화와 기록",
      "concept": "혼합의 색 변화와 기록",
      "inquirySkill": "처음 조건·첨가 순서·추가/누적량·색을 기록하고 색만의 실제 첨가량 추정을 피한다."
    },
    "prompt": "교사가 산성 시료에 염기성 시료를 계속 더해, 처음 붉은색·중간 푸른색·나중 노란색을 기록했습니다. 기록 순서와 맞는 것을 고르세요.",
    "givens": {
      "자료 성격": "같은 양배추 지시약을 사용한 가상 수업 기록이에요. 실제 측정값 또는 학생 실험 지시가 아니에요."
    },
    "choices": [
      "노란색 → 푸른색 → 붉은색",
      "붉은색 → 푸른색 → 노란색",
      "푸른색 → 노란색 → 붉은색",
      "붉은색 → 노란색 → 푸른색",
      "노란색 → 붉은색 → 푸른색"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "주어진 관찰 순서는 붉은색→푸른색→노란색이므로②예요. 이 기록은 반대 성질을 섞을 때의 변화 사례이며, 모든 시료의 단계별 색·넣을 양이 같은 것은 아니에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-15",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v046",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 16,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E7",
      "type": "T07",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "혼합의 색 변화와 기록",
      "concept": "혼합의 색 변화와 기록",
      "inquirySkill": "처음 조건·첨가 순서·추가/누적량·색을 기록하고 색만의 실제 첨가량 추정을 피한다."
    },
    "prompt": "이 비교 기준표의 세 단계 중 산성 시료를 가장 많이 더한 관찰 용기의 기호를 쓰세요.",
    "givens": {
      "가상 비교 기준": "동일한 처음 양/진하기의 염기성 시료와 동일한 양배추 지시약·혼합 방법을 사용했다. 교사가 준비한 이 세 단계의 산성 시료 누적 첨가량과 색은 1mL=노란색 / 4mL=푸른색 / 7mL=붉은색이다.",
      "세 관찰 용기": "ㄱ 푸른색 / ㄴ 붉은색 / ㄷ 노란색. 각 용기는 기준표의 세 단계 중 하나이다. 다른 단계·시료에는 적용하지 않아요."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ",
      "accepted": [
        "ㄴ"
      ]
    },
    "explanation": "이 예시의 세 단계는 1mL 노란색,4mL 푸른색,7mL 붉은색이에요. ㄴ의 붉은색은 7mL 단계에 해당해 세 단계 중 가장 많아요. 같은 처음 시료·방법과 이 제공 기준 안에서만 비교하며 색만으로 일반적인 실제 첨가량을 정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-16",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v047",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 17,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E8",
      "type": "T08",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-03",
      "topic": "성질과 생활 이용의 근거",
      "concept": "성질과 생활 이용의 근거",
      "inquirySkill": "제공한 성질·사용 목적·본문 근거와 제품별 조건을 연결한다."
    },
    "prompt": "생활 재료 연구 카드에서 산성 재료를 이용한 사례를 모두 고르세요. (정답 2개)",
    "givens": {
      "조건": "생활/산업에서 사용하는 재료를 연구한 카드예요. 약품의 실제 사용·복용·제품 혼합을 안내하지 않아요."
    },
    "choices": [
      "A — 붉은 리트머스를 푸르게 바꾼 재료",
      "B — 푸른 리트머스를 붉게 바꾼 재료",
      "C — 페놀프탈레인을 붉게 바꾼 재료",
      "D — 양배추 지시약을 노랗게 바꾼 재료",
      "E — 양배추 지시약을 붉게 바꾼 재료"
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        1,
        4
      ]
    },
    "explanation": "B는 푸른 리트머스를 붉게 바꾸고 E는 양배추 지시약에서 붉은 계열을 나타내 산성에 해당해요.②⑤를 고르면 돼요. A·C·D는 이 수업의 염기성 결과예요. 실제 제품의 이름만으로 성질이나 효능을 확정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-17",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v048",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 18,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E3",
      "type": "T03",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "리트머스의 처음·나중 색",
      "concept": "리트머스의 처음·나중 색",
      "inquirySkill": "붉은/푸른 종이의 처음색과 바뀐색을 연결한다."
    },
    "prompt": "푸른 리트머스를 붉게 바꿀 시료의 기호를 쓰세요.",
    "givens": {
      "생활 재료 시료 확인 카드": [
        "ㄱ. 붉은 리트머스를 푸르게 바꾼 시료",
        "ㄴ. 붉은 리트머스를 푸르게 바꾼 다른 시료",
        "ㄷ. 양배추 지시약에서 붉은 계열을 보인 시료"
      ]
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ"
      ]
    },
    "explanation": "산성 시료는 푸른 리트머스를 붉게 바꿔요. 확인 카드에서 ㄷ이 산성이므로ㄷ이에요. 생활 제품의 이름만으로 분류하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-18",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v049",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 19,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E8",
      "type": "T08",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-03",
      "topic": "성질과 생활 이용의 근거",
      "concept": "성질과 생활 이용의 근거",
      "inquirySkill": "제공한 성질·사용 목적·본문 근거와 제품별 조건을 연결한다."
    },
    "prompt": "생활 재료 조사 카드의 빈칸을 산성·염기성 중에서 골라 쓰세요.",
    "givens": {
      "조사 카드": "생활 재료의 수업용 시료 P: 붉은 리트머스를 푸르게 바꿈. P는 (산성, 염기성) 시료로 분류함."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "염기성",
      "accepted": [
        "염기성",
        "염기성 용액"
      ]
    },
    "explanation": "이 시료는 붉은 리트머스를 푸르게 바꾸었으므로 염기성이에요. 조사한 시료 하나의 성질만 분류하며 모든 제품이나 실제 효능을 일반화하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-19",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v050",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 3,
        "originalSet": 3,
        "no": 20,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "식물 추출액 안내문에서 두 빈칸에 공통으로 들어갈 말을 쓰세요.",
    "givens": {
      "안내문": "교사가 식물 추출액을 산성/염기성 시료에 넣어 서로 다른 색을 확인했다. 이 추출액을 천연 (    )으로 사용할 수 있다. 천연 (    )도 조건과 결과를 기록한다."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "지시약",
      "accepted": [
        "지시약",
        "천연 지시약",
        "천연지시약"
      ]
    },
    "explanation": "추출액이 용액 성질에 따라 다른 색을 나타내면 지시약으로 쓸 수 있어요. 천연 재료라는 사실만으로 판단하지 않고 비교 결과를 확인한다는 점을 함께 읽어요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "3-20",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v051",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 1,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "두 시료에 공통으로 나타난 관찰 특징을 모두 고르세요. (정답 2개)",
    "givens": {
      "교사 제공 관찰표": {
        "A": "푸른색/투명/5초 뒤 거품 남음/가만히 둔 뒤 두 층 아님",
        "B": "노란색/불투명/5초 뒤 거품 남음/가만히 둔 뒤 두 층 아님"
      }
    },
    "choices": [
      "둘 다 뒤의 무늬가 보였다.",
      "둘 다 푸른색으로 관찰됐다.",
      "둘 다 5초 뒤 거품이 남았다.",
      "둘 다 노란색으로 관찰됐다.",
      "둘 다 두 층으로 나뉘지 않았다."
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        2,
        4
      ]
    },
    "explanation": "A와 B는 색과 투명함은 다르지만 같은 기록 시간에 거품이 남고, 가만히 둔 뒤 두 층으로 나뉘지 않았어요. 공통은③⑤예요. 한 시료의 특징을 다른 시료에 옮기지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-1",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v052",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 2,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "이 분류표에 사용한 기준의 기호를 쓰세요.",
    "givens": {
      "관찰": "A 무색/무늬 보임, B 흰색/무늬 안 보임, C 노란색/무늬 보임, D 연한 노란색/무늬 안 보임",
      "분류": "그렇다 A·C / 아니다 B·D",
      "보기": [
        "ㄱ. 노란색인가?",
        "ㄴ. 뒤 무늬가 보이는가?",
        "ㄷ. 무색인가?",
        "ㄹ. 이름이 한 글자인가?"
      ]
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ",
      "accepted": [
        "ㄴ"
      ]
    },
    "explanation": "그렇다에는 뒤 무늬가 보이는 A·C, 아니다에는 보이지 않는 B·D가 들어가 있어요. 따라서ㄴ이에요. 두 무리에는 각각 색이 있는 시료가 있어 색의 유무 기준과 달라요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-2",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v053",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 3,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E1",
      "type": "T01",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "겉보기와 일관된 분류",
      "concept": "겉보기와 일관된 분류",
      "inquirySkill": "색/투명함·공통점/차이점과 관찰/추론을 구별한다."
    },
    "prompt": "관찰 카드에 비추어 잘못 들어간 시료 이름을 쓰세요.",
    "givens": {
      "관찰": "P 거품 사라짐 / Q 거품 남음 / R 거품 사라짐 / S 거품 남음 / T 거품 사라짐. 모두 같은 방법으로 흔들고 4초 뒤 확인.",
      "기준": "4초 뒤 거품이 남는가?",
      "분류": "그렇다 Q·R·S / 아니다 P·T"
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "R",
      "accepted": [
        "R",
        "시료 R",
        "R 시료"
      ]
    },
    "explanation": "기준은 4초 뒤에도 거품이 남는가예요. Q·S만 남았는데 R이 그렇다에 들어갔어요. R은 거품이 사라졌으므로 아니다로 옮겨야 해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-3",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v054",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 4,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E2",
      "type": "T02",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "지시약의 역할과 비교 조건",
      "concept": "지시약의 역할과 비교 조건",
      "inquirySkill": "같은 지시약·시료/지시약 양·처음색과 관찰 조건을 확인한다."
    },
    "prompt": "색 변화 관찰 일지의 빈칸에 알맞은 말을 보기에서 골라 쓰세요.",
    "givens": {
      "관찰 일지": "지시약을 넣기 전과 뒤의 (    )을 비교해 시료의 성질을 알아보았다.",
      "보기": "색깔 / 용기 무게 / 액체 높이"
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "색깔",
      "accepted": [
        "색깔",
        "색"
      ]
    },
    "explanation": "이 단원의 지시약으로 성질을 알아볼 때는 넣기 전후의 색깔을 비교해요. 액체 높이나 병 무게를 지시약 색과 같은 뜻으로 기록하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-4",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v055",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 5,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E4",
      "type": "T04",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "페놀프탈레인의 변화와 한계",
      "concept": "페놀프탈레인의 변화와 한계",
      "inquirySkill": "붉은 계열과 무색의 근거 범위를 구별하고 다른 지시약과 비교한다."
    },
    "prompt": "붉은 리트머스를 푸르게 하고 페놀프탈레인을 붉게 할 시료의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "가. 염기성으로 확인한 생활 재료 시료",
        "나. 산성으로 확인한 생활 재료 시료",
        "다. 산성으로 확인한 다른 시료"
      ]
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "가",
      "accepted": [
        "가"
      ]
    },
    "explanation": "두 변화는 이 수업의 염기성 시료에 해당해요. 카드에서 염기성인 가를 골라요. 나·다는 산성이어서 푸른 리트머스를 붉게 바꾸는 쪽이에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-5",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v056",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 6,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E4",
      "type": "T04",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "페놀프탈레인의 변화와 한계",
      "concept": "페놀프탈레인의 변화와 한계",
      "inquirySkill": "붉은 계열과 무색의 근거 범위를 구별하고 다른 지시약과 비교한다."
    },
    "prompt": "페놀프탈레인을 사용한 설명으로 타당한 것의 기호를 쓰세요.",
    "givens": {
      "문장": [
        "ㄱ. 무색이면 어떤 시료든 반드시 산성이다.",
        "ㄴ. 용액의 따뜻한 정도를 재는 도구이다.",
        "ㄷ. 이 수업의 염기성 시료에서 붉은 계열이다."
      ]
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ"
      ]
    },
    "explanation": "페놀프탈레인은 이 수업의 염기성 시료에서 붉은 계열을 나타내요. ㄷ이 맞아요. 무색 결과 하나로 모든 미지 시료를 산성이라고 확정하거나 용액 온도를 재지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-6",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v057",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 7,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E3",
      "type": "T03",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "리트머스의 처음·나중 색",
      "concept": "리트머스의 처음·나중 색",
      "inquirySkill": "붉은/푸른 종이의 처음색과 바뀐색을 연결한다."
    },
    "prompt": "두 무리의 빈칸㉠·㉡에 들어갈 성질을 순서대로 각각 쓰세요.",
    "givens": {
      "분류 결과": {
        "㉠ 무리": "A·D — 붉은 리트머스를 푸르게 바꿈",
        "㉡ 무리": "B·C — 푸른 리트머스를 붉게 바꿈"
      }
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "㉠-염기성, ㉡-산성",
      "accepted": [
        "㉠-염기성, ㉡-산성",
        "㉠ 염기성 ㉡ 산성",
        "염기성, 산성",
        "염기성 산성",
        "염기성 용액, 산성 용액"
      ]
    },
    "explanation": "㉠ 무리는 붉은 리트머스를 푸르게 바꾸므로 염기성,㉡ 무리는 푸른 리트머스를 붉게 바꾸므로 산성이에요. 두 칸 순서를 바꾸지 않고 써요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-7",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v058",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 8,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "이 단원 양배추 지시약에서 염기성 시료에 해당하는 관찰 기호 두 개를 모두 쓰세요. 순서는 상관없어요.",
    "givens": {
      "보기": [
        "ㄱ. 노란색",
        "ㄴ. 분홍색",
        "ㄷ. 연한 붉은색",
        "ㄹ. 푸른색"
      ]
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄱ, ㄹ",
      "accepted": [
        "ㄱ, ㄹ",
        "ㄱ ㄹ",
        "ㄱㄹ",
        "ㄹ, ㄱ",
        "ㄹ ㄱ",
        "ㄹㄱ"
      ]
    },
    "explanation": "염기성 시료는 이 비교에서 푸른색 또는 노란색 계열을 보여요. ㄱ의 노란색과 ㄹ의 푸른색을 골라요. ㄴ·ㄷ의 붉은 계열은 산성 쪽이에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-8",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v059",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 9,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "양배추 지시약을 넣었을 때 둘 다 붉은 계열로 예상되는 짝을 고르세요.",
    "givens": {
      "확인된 시료 성질": "A 산성 / B 염기성 / C 염기성 / D 산성 / E 산성"
    },
    "choices": [
      "A, B",
      "B, C",
      "C, D",
      "D, E",
      "A, C"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 3,
      "accepted": [
        3
      ]
    },
    "explanation": "조건표에서 A·D·E가 산성이에요. 보기 중 둘 다 산성인 것은 D·E뿐이므로④예요. 같은 붉은 계열이어도 색의 진하기나 산성 세기가 같다고 단정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-9",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v060",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 10,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E5",
      "type": "T05",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "양배추 지시약과 자료 비교",
      "concept": "양배추 지시약과 자료 비교",
      "inquirySkill": "산성의 붉은 계열/염기성의 푸른·노란 계열을 제공 조건 안에서 비교한다."
    },
    "prompt": "두 지시약 기록으로 판단할 때 양배추 지시약의 예상 계열을 고르세요.",
    "givens": {
      "교사 제공 기록": "붉은 리트머스 → 푸른색 / 페놀프탈레인 → 붉은 계열. 이 단원 수업용 시료예요."
    },
    "choices": [
      "푸른색 또는 노란색 계열",
      "붉은색 또는 분홍색 계열",
      "붉은색 또는 연한 붉은색",
      "분홍색 또는 연한 붉은색",
      "반드시 아무 색도 없는 무색"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 0,
      "accepted": [
        0
      ]
    },
    "explanation": "붉은 리트머스를 푸르게 바꾼 것이 염기성의 근거예요. 페놀프탈레인의 붉은 계열도 일치해요. 이 비교의 양배추 지시약은 푸른/노란 계열이므로①이에요. 지시약 이름을 바꾸어 같은 붉은색이라고 하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-10",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v061",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 11,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "산성 시료에 넣었을 때 기포가 생기며 변하는 비교 재료의 기호를 쓰세요.",
    "givens": {
      "보기": [
        "ㄱ. 삶은 달걀 흰자 조각",
        "ㄴ. 두부 조각",
        "ㄷ. 탄산 칼슘이 포함된 대리석 조각"
      ],
      "조건": "교사의 같은 시간 비교 자료를 해석해요."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄷ",
      "accepted": [
        "ㄷ"
      ]
    },
    "explanation": "이 수업에서는 탄산 칼슘이 포함된 재료가 산성 시료와 반응해 기포를 보여요. ㄷ의 대리석이 이에 해당해요. 단백질을 포함한 두부·흰자와 구별해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-11",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v062",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 12,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "교사의 염기성 시료 비교에서 단백질이 포함된 두부 조각에 나타날 수 있는 변화로 알맞은 것을 고르세요.",
    "givens": {
      "조건": "교사가 준비한 수업용 묽은 염기성 시료와 두부를 같은 관찰 시간에 비교해요. 학생이 생활 약품으로 실행하지 않아요."
    },
    "choices": [
      "기포가 생기고 조각이 더 단단해진다.",
      "흐물흐물해지지 않고 오히려 단단해진다.",
      "흐물흐물해지고 용액이 흐려진다.",
      "모양은 그대로이고 용액만 맑아진다.",
      "흰자와 달리 이 조건에서 변화할 수 없다."
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 2,
      "accepted": [
        2
      ]
    },
    "explanation": "이 수업 비교에서 염기성 시료는 단백질이 포함된 두부를 흐물흐물하게 하고 용액을 흐리게 할 수 있어③이에요. 탄산 칼슘 조각의 기포와 다른 변화예요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-12",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v063",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 13,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E6",
      "type": "T06",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "탄산 칼슘·단백질의 비교",
      "concept": "탄산 칼슘·단백질의 비교",
      "inquirySkill": "껍데기/대리석과 두부/흰자·성분·공정 조건·관찰 시간의 한계를 나눈다."
    },
    "prompt": "이 수업에서 껍데기의 탄산 칼슘과 반응하는 산성 시료와 다른 것을 고르세요.",
    "givens": null,
    "choices": [
      "A — 푸른 종이 → 붉은색",
      "B — 붉은 종이 → 푸른색",
      "C — 양배추 지시약 → 붉은색",
      "D — 푸른 종이 → 붉은색",
      "E — 양배추 지시약 → 분홍색"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 1,
      "accepted": [
        1
      ]
    },
    "explanation": "B는 붉은 리트머스를 푸르게 바꿔 염기성이에요. 나머지는 산성 지시약 결과이므로 산성 시료와 다른 것은②예요. 관찰 조건과 재료를 먼저 연결해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-13",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v064",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 14,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E9",
      "type": "T09",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-04",
      "topic": "산성화 피해와 조사 범위",
      "concept": "산성화 피해와 조사 범위",
      "inquirySkill": "산성비/해양/토양 산성화의 원인·현황·전망·대책과 불확실성을 구별한다."
    },
    "prompt": "보호 계획 설명의 빈칸에 알맞은 말을 쓰세요.",
    "givens": {
      "학습용 보호 계획": "탄산 칼슘이 포함된 야외 장식물을 (    )을 띤 강수와의 접촉에서 보호하려고 덮개를 검토한다. 실제 장소의 측정 보고가 아닌 예시이다."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "산성",
      "accepted": [
        "산성",
        "산성 성질"
      ]
    },
    "explanation": "탄산 칼슘을 포함한 재료가 산성을 띤 물과 반응할 수 있다는 관계로 덮개의 목적을 설명해요. 빈칸은 산성이에요. 실제 피해 정도·현황은 현장/기관 자료로 별도 확인해야 해요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-14",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v065",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 15,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E7",
      "type": "T07",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-02",
      "topic": "혼합의 색 변화와 기록",
      "concept": "혼합의 색 변화와 기록",
      "inquirySkill": "처음 조건·첨가 순서·추가/누적량·색을 기록하고 색만의 실제 첨가량 추정을 피한다."
    },
    "prompt": "제공한 세 기준 단계 중 염기성 시료를 가장 많이 더한 용기의 기호를 쓰세요.",
    "givens": {
      "가상 기준표": "동일한 처음 양/진하기의 산성 시료·같은 양배추 지시약과 혼합 방법. 교사가 준비한 이 세 단계는 염기성 시료 누적 2mL=붉은색 / 5mL=푸른색 / 8mL=노란색.",
      "관찰 용기": "ㄱ 노란색 / ㄴ 붉은색 / ㄷ 푸른색. 각 용기는 이 세 기준 단계 중 하나이다. 다른 시료·단계의 첨가량을 색만으로 정하지 않아요."
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄱ",
      "accepted": [
        "ㄱ"
      ]
    },
    "explanation": "이 가상 비교의 2mL는 붉은색,5mL는 푸른색,8mL는 노란색이에요. ㄱ은 노란색이라 8mL 단계에 해당해 세 단계 중 가장 많아요. 조건과 기준이 제공된 이 세 단계만 비교하고 일반적인 색-실제첨가량 관계로 확장하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-15",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v066",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 17,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E3",
      "type": "T03",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-01",
      "topic": "리트머스의 처음·나중 색",
      "concept": "리트머스의 처음·나중 색",
      "inquirySkill": "붉은/푸른 종이의 처음색과 바뀐색을 연결한다."
    },
    "prompt": "주어진 발효 음료 시료의 성질을 쓰세요.",
    "givens": {
      "교사가 제공한 시료 기록": "푸른 리트머스 → 붉은색 / 붉은 리트머스 → 변화 없음 / 페놀프탈레인 → 무색 유지"
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "산성",
      "accepted": [
        "산성",
        "산성 용액"
      ]
    },
    "explanation": "푸른 리트머스가 붉게 바뀐 관찰이 산성의 근거예요. 페놀프탈레인이 무색이라는 사실만 사용하는 것이 아니에요. 제공 시료의 결과이며 모든 음료를 같은 성질로 단정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-17",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v067",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 18,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E8",
      "type": "T08",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-03",
      "topic": "성질과 생활 이용의 근거",
      "concept": "성질과 생활 이용의 근거",
      "inquirySkill": "제공한 성질·사용 목적·본문 근거와 제품별 조건을 연결한다."
    },
    "prompt": "생활 재료의 제공 카드 중 산성 시료를 고르세요.",
    "givens": {
      "조건": "교사가 준비한 이 단원 비교용 생활 재료 시료의 확인 카드예요."
    },
    "choices": [
      "A — 붉은 리트머스가 푸르게 변함",
      "B — 페놀프탈레인이 붉게 변함",
      "C — 양배추 지시약이 노란 계열",
      "D — 양배추 지시약이 푸른 계열",
      "E — 푸른 리트머스가 붉게 변함"
    ],
    "responseContract": "single-choice",
    "answerContract": {
      "type": "single-choice",
      "answer": 4,
      "accepted": [
        4
      ]
    },
    "explanation": "푸른 리트머스를 붉게 바꾸는 E가 산성이므로⑤예요. A·B·C·D는 붉은 리트머스를 푸르게 바꾸거나 염기성 쪽의 다른 지시약 결과가 주어져요. 제품 이름으로 추정하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-18",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v068",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 19,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E8",
      "type": "T08",
      "format": "단답형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-03",
      "topic": "성질과 생활 이용의 근거",
      "concept": "성질과 생활 이용의 근거",
      "inquirySkill": "제공한 성질·사용 목적·본문 근거와 제품별 조건을 연결한다."
    },
    "prompt": "생활 재료 조사 카드에서 나머지 셋과 다른 성질인 시료의 기호를 쓰세요.",
    "givens": {
      "조사 카드": [
        "ㄱ. 붉은 리트머스 → 푸른색",
        "ㄴ. 푸른 리트머스 → 붉은색",
        "ㄷ. 붉은 리트머스 → 푸른색",
        "ㄹ. 붉은 리트머스 → 푸른색"
      ]
    },
    "choices": null,
    "responseContract": "short-text",
    "answerContract": {
      "type": "short-text",
      "answer": "ㄴ",
      "accepted": [
        "ㄴ"
      ]
    },
    "explanation": "ㄱ·ㄷ·ㄹ은 붉은 리트머스를 푸르게 바꿔 염기성이에요. ㄴ은 푸른 리트머스를 붉게 바꿔 산성이므로 다른 성질이에요. 생활 재료의 성질을 효능/건강 판단으로 확대하지 않아요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-19",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  },
  {
    "id": "c22-s61-u01-v069",
    "status": "authored",
    "sourceRef": {
      "type": "similar",
      "of": {
        "set": 4,
        "originalSet": 4,
        "no": 20,
        "course": "초등5-2"
      }
    },
    "taxonomy": {
      "curriculum": "2022 개정",
      "grade": 6,
      "semester": 1,
      "unit": "u01",
      "area": "물질",
      "element": "E8",
      "type": "T08",
      "format": "선택형",
      "level": "기본",
      "track": "교과",
      "standard": "6과09-03",
      "topic": "성질과 생활 이용의 근거",
      "concept": "성질과 생활 이용의 근거",
      "inquirySkill": "제공한 성질·사용 목적·본문 근거와 제품별 조건을 연결한다."
    },
    "prompt": "산성인 흙의 성질을 약하게 하는 염기성 재료의 연구 자료에서 타당한 설명을 모두 고르세요. (정답 2개)",
    "givens": {
      "연구 카드": "산성으로 확인한 흙을 관리하는 연구에서 염기성으로 확인한 재료를 비교했다. 이 조건에서 흙의 산성 성질이 약해졌다. 실제 토양 관리의 재료/양 처방이 아닌 제공 자료 해석이다."
    },
    "choices": [
      "연구 재료는 산성으로 확인됐다.",
      "연구 재료는 염기성으로 확인됐다.",
      "모든 흙에 같은 양을 넣으면 된다.",
      "학생이 약품을 직접 섞어도 된다.",
      "이 조건에서 흙의 산성이 약해졌다."
    ],
    "responseContract": "multi-choice",
    "answerContract": {
      "type": "multi-choice",
      "answers": [
        1,
        4
      ]
    },
    "explanation": "자료에는 재료가 염기성이고 주어진 흙의 산성 성질을 약하게 했다고 주어졌어요.②⑤가 이를 설명해요. 다른 흙에도 같은 양을 넣으면 된다는 뜻이나 학생이 약품을 넣는 안내가 아니에요.",
    "variantRules": {
      "kind": "independent-pair",
      "sourceKey": "4-20",
      "answerFromOwnConditions": true
    },
    "evidence": {
      "checkedBy": "독립짝 자체 지문·표/단위·조건·답안 대조",
      "date": "2026-10-19",
      "gates": [
        "science",
        "answer"
      ],
      "note": "원문 없이 자체 조건으로 풀이. 가상 학습표·AI 설명 이미지는 실제 측정/학생 수행 근거 아님."
    }
  }
];
