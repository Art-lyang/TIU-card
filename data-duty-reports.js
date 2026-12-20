// ACT I · ordered fields: body, left, right, left result, right result. Echo pairs: KO, EN.
var ACT08_COPY={
  "CA-002": {
    "ko": [
      "서하은이 결재를 기다리는 서류 열두 건을 내민다.\\n\\n“지난 석 달간 밀린 건입니다. ORACLE이 정한 순서대로 놓았습니다.”\\n\\n맨 뒤에 끼운 쪽지만 유난히 닳았다.\\n\\n“그 건은 아직도 순서가 안 왔는지 매일 확인했습니다.”",
      "열두 건을 순서대로 일괄 결재한다",
      "맨 뒤의 안건부터 서하은과 검토한다",
      "마지막 장까지 결재를 마쳤다. 서하은이 닳은 쪽지를 빼며 말한다. “이제 기다리던 분께 알려 드리겠습니다.”",
      "맨 뒷장을 앞으로 옮기자 서하은이 의자를 당긴다. “이분이 석 달 전에 처음 찾아오셨을 때부터 말씀드리겠습니다.”"
    ],
    "en": [
      "Seo hands me twelve requests.\\n\\n“Three months of pending decisions. I put them in ORACLE’s order.”\\n\\nOnly the last tab is worn.\\n\\n“I checked every day to see if that one had moved up.”",
      "Sign all twelve in order",
      "Review the last request with Seo first",
      "I sign the last page. Seo removes the worn tab. “I can finally tell the person who filed this.”",
      "I move the last page to the top. Seo pulls up a chair. “Let me start with the day they came to see me three months ago.”"
    ],
    "echo": [
      [
        "서하은이 결재 서류와 별도로 종이 한 장을 내민다. “이건 순서를 기다리게 해선 안 될 것 같았습니다.”",
        "서하은이 접힌 종이를 맨 위에 올린다. “지난번엔 맨 뒤에 있던 걸 먼저 보셨죠. 오늘은 제가 앞으로 꺼냈습니다.”"
      ],
      [
        "Seo sets a sheet apart from the requests. “I didn’t think this one should have to wait its turn.”",
        "Seo puts a folded sheet on top. “Last time, you read the last page first. Today I brought it forward myself.”"
      ]
    ],
    "target": "C-201"
  },
  "CA-007": {
    "ko": [
      "보급차가 스무 분 일찍 도착했습니다. 강도윤이 배분표를 들고 하역장에서 무전을 보냅니다.\\n\\n[ORACLE] 식량 11일분. 연료 정상. 의약품 D+ 등급.\\n\\n“의무실에서 벌써 받으러 나왔습니다. 약부터 내릴까요, 배분표대로 갈까요?”",
      "의약품을 먼저 인계한다",
      "권고 배분표대로 내린다",
      "보급차가 도착하기로 했던 시각에 지하 1층 의무실에서 연락이 옵니다. “약품은 벌써 정리까지 마쳤습니다.”",
      "강도윤이 배분표의 마지막 줄을 긋습니다. “의무실까지 전부 받아 갔습니다.”"
    ],
    "en": [
      "The supply truck arrives twenty minutes early. Kang calls from the loading bay.\\n\\n[ORACLE] Food for eleven days. Fuel normal. Medical supplies D+.\\n\\n“The infirmary’s here already. Medicines first, or follow the list?”",
      "Hand medical supplies over first",
      "Follow the recommended allocation",
      "At the truck’s scheduled arrival time, the B1 infirmary calls. “We’ve already put the medicine away.”",
      "Kang crosses off the last line. “That’s the infirmary. Everyone’s collected their share.”"
    ],
    "echo": [
      [
        "의무실이 지난번에 먼저 받은 약품의 사용 내역을 보내왔습니다.",
        "의무실이 지난번 배분표 옆에 실제 사용량을 적어 보냈습니다."
      ],
      [
        "The infirmary sends a breakdown of how it used the medicine it collected early.",
        "The infirmary sends the last allocation sheet with actual use written alongside it."
      ]
    ],
    "target": "CA-029"
  },
  "CA-011": {
    "ko": [
      "서쪽에서 고라니 떼를 본 바이퍼 대원이 수첩에 두 마리를 그려 놨다. 한 마리는 작은 점 같다.\n\n[ORACLE] 계절 이동. 대응 불필요.\n\n강도윤이 한쪽 입꼬리를 올린다. “저 작은 놈이 먼저 갔습니다. 보고는 그게 답니다.”",
      "그림까지 현장 일지에 붙인다",
      "계절 이동으로 종결한다",
      "수첩 한 귀퉁이가 일지에 붙는다. 점 옆에 ‘먼저 감’이라고 적혀 있다.",
      "강도윤이 수첩을 돌려준다. “상황 종료. 다음번엔 그림 말고 사진으로 부탁하지.”"
    ],
    "en": [
      "A VIPER patrol member has drawn two of the water deer spotted out west. One is barely a dot.\n\n[ORACLE] Seasonal movement. No action required.\n\nKang almost smiles. “Little one went first. That’s the whole report.”",
      "File the sketch with the field notes",
      "Close as seasonal movement",
      "A corner of the notebook goes into the log. By the dot someone has written “went first.”",
      "Kang hands back the notebook. “All clear. Next time, try a photo.”"
    ],
    "echo": [
      [
        "강도윤이 고라니 그림을 붙였던 일지를 펼칩니다. “이번에도 직접 확인한 것만 적었습니다.”",
        "강도윤이 분류 칸을 비워 둔 보고서를 건넵니다. “저번 고라니 떼와 달리 이번엔 뭔지 모르겠습니다.”"
      ],
      [
        "Kang opens the log with the deer sketch. “Again, I only wrote down what we could verify.”",
        "Kang hands over a report with the classification blank. “Last time we knew they were deer. This time I can’t tell you what we saw.”"
      ]
    ],
    "target": "MS-01"
  },
  "C-199": {
    "ko": [
      "야간 순찰을 마친 신입이 복귀 명단에 두 번 서명했습니다. 두 번째 서명은 줄 밖으로 삐져나갔습니다.\\n\\n윤세진이 펜을 받아 듭니다. “아직 손이 떨려요. 오늘은 쉬게 하고 싶어요.”\\n\\n강도윤이 교대표를 폅니다. “빼면 다음 순찰은 한 명 부족합니다.”",
      "오늘은 후방 업무로 돌린다",
      "다음 순찰 명단에 남긴다",
      "신입이 무전기를 내려놓습니다. 강도윤이 한 명 줄어든 순찰조를 다시 편성합니다.",
      "신입이 무전기를 다시 차다가 묻습니다. “저, 아까 복귀 서명 했습니까?”"
    ],
    "en": [
      "A recruit signs in twice after night patrol. The second signature trails off the line.\\n\\nYoon takes the pen. “Their hand is still shaking. I’d give them a break tonight.”\\n\\nKang opens the roster. “That leaves the next patrol one short.”",
      "Move the recruit to desk duty today",
      "Keep the recruit on the next patrol",
      "The recruit puts down the radio. Kang reorganizes the patrol with one fewer agent.",
      "The recruit clips the radio back on. “Did I sign in earlier?”"
    ],
    "echo": [
      [
        "“어제 후방으로 돌린 신입 말입니다. 그 친구 몫까지 나눠서 순찰은 마쳤습니다.”",
        "“어제 순찰에 남긴 신입도 복귀했습니다. 이번엔 제가 옆에서 서명까지 확인했습니다.”"
      ],
      [
        "“About the recruit you reassigned yesterday. We split the route and finished the patrol without them.”",
        "“The recruit you kept on patrol made it back. This time I stayed to watch them sign in.”"
      ]
    ],
    "target": "doyun_1_2-5",
    "chat": {
      "low": [
        "명단은 올렸습니다. 확인 부탁드립니다.",
        "Roster submitted. Please check it."
      ],
      "mid": [
        "다음 교대를 짜기 전에 그 친구 상태를 확인하고 싶습니다.",
        "I’d like to check on the recruit before I draw up the next shift."
      ],
      "high": [
        "제가 옆에서 봤습니다. 본 대로 적겠습니다.",
        "I was there. I’ll write down what I saw."
      ],
      "bond": [
        "다음 순찰에 내보낼지는 제가 한 번 더 확인하겠습니다.",
        "I’ll check once more before putting them on the next patrol."
      ],
      "a": [
        "근무를 마친 시각부터 확인해.",
        "Check when their shift ended first."
      ],
      "ra": [
        "확인해서 다음 근무표에 같이 올리겠습니다.",
        "I’ll add that to the next roster."
      ],
      "b": [
        "그 친구한테 몸은 어떤지 먼저 물어봐.",
        "Ask how they’re feeling first."
      ],
      "rb": [
        "예. 무전으로 묻지 않고 직접 만나 보겠습니다.",
        "Yes, Commander. I’ll ask in person, off the radio."
      ]
    }
  },
  "C-201": {
    "ko": [
      "“현장을 모르는 사람이 결정을 내리고 있다.”\\n\\n익명 건의함에 들어온 글은 그 한 줄이 전부입니다. 서하은이 묻습니다.\\n\\n“오늘 전체 회의에서 이 얘기를 꺼내시겠습니까?”",
      "전체 회의에서 읽고 의견을 받는다",
      "답하지 않고 넘긴다",
      "투서를 읽자 현장 근무자가 손을 듭니다. “어떤 지시가 문제였는지 제가 말씀드려도 되겠습니까?”",
      "접었던 자국을 따라 종이가 다시 접힙니다. 서하은이 회의 안건에서 한 줄을 뺍니다."
    ],
    "en": [
      "“Someone who doesn’t know the field is making the decisions.”\\n\\nThat’s the entire anonymous note. Seo asks, “Shall we bring this up at today’s meeting?”",
      "Read it at the meeting and take comments",
      "Leave it unanswered",
      "A field agent raises a hand as I finish reading. “May I tell you which order caused the problem?”",
      "The paper folds along its old crease. Seo takes an item off the agenda."
    ],
    "echo": [
      [
        "“어제 회의에서 나온 의견을 정리했습니다. 누가 무슨 말을 했는지는 뺐습니다.”",
        "“어제 회의에서 다루지 않은 투서 말입니다. 답변을 기다리는 분이 계실 겁니다.”"
      ],
      [
        "“I’ve summarized yesterday’s discussion without identifying the speakers.”",
        "“About the note we left off yesterday’s agenda. Someone will be waiting for an answer.”"
      ]
    ],
    "target": "haeun_1_2-5",
    "chat": {
      "low": [
        "건의함에 답변 일정을 공지해도 되겠습니까?",
        "May I post a reply date by the suggestion box?"
      ],
      "mid": [
        "답변을 누가 맡을지 아직 정하지 않았습니다.",
        "We haven’t decided who will answer yet."
      ],
      "high": [
        "쓴 사람은 몰라도 답할 사람은 알려 드렸으면 합니다.",
        "We may not know who wrote it. I’d still like them to know who will answer."
      ],
      "bond": [
        "제가 초안은 쓰겠습니다. 누구 이름으로 답할지 정해 주십시오.",
        "I’ll draft it. Whose name should go on the reply?"
      ],
      "a": [
        "답변 책임자는 나로 올려.",
        "Put me down as responsible."
      ],
      "ra": [
        "예. 다음 질문도 지휘관실에서 받는 걸로 적겠습니다.",
        "Yes. I’ll have the next question sent to your office, too."
      ],
      "b": [
        "의견을 더 들은 뒤에 정하자.",
        "Let’s hear more before we decide."
      ],
      "rb": [
        "그럼 기다리는 분이 알도록 다음 회의 날짜는 적어 두겠습니다.",
        "Then I’ll put down the next meeting date so they know when to check."
      ]
    }
  },
  "C-326": {
    "ko": [
      "임재혁이 외곽 감시 영상을 세 번째 돌려 봅니다. 화면 가장자리에서 형체 하나가 물러나는 듯합니다.\\n\\n“자동 노출이 바뀌는 0.7초입니다. 보정한 쪽도 보시죠.”\\n\\n같은 시각의 영상인데 이번엔 아무것도 보이지 않습니다.",
      "원본을 남긴다",
      "보정본으로 검토를 끝낸다",
      "임재혁이 0.7초 구간을 표시하고 보정 전 영상을 따로 저장합니다.",
      "임재혁이 보정본을 보고서에 붙입니다. 화면 가장자리에는 아무것도 보이지 않습니다."
    ],
    "en": [
      "Lim replays the perimeter feed a third time. A shape seems to draw back at the edge.\\n\\n“Those 0.7 seconds are when exposure changes. Now watch the corrected feed.”\\n\\nSame time. Nothing there.",
      "Keep the original",
      "Finish with the corrected copy",
      "Lim marks the 0.7-second interval and saves a separate copy of the raw feed.",
      "Lim attaches the corrected feed to the report. The edge of the image is empty."
    ],
    "echo": [
      [
        "임재혁이 원본과 요약본을 띄웁니다. “지난번 감시 영상처럼 두 자료를 대조해 보시죠.”",
        "임재혁이 원본 기록을 열었습니다. “지난번엔 보정본만 보셨죠. 이번엔 원본을 달랍니다.”"
      ],
      [
        "Lim opens the source log and the summary. “We can compare them, just like the surveillance footage.”",
        "Lim opens the source log. “Last time you reviewed the corrected copy. This time they want the original.”"
      ]
    ],
    "target": "GOV-ORC-02"
  },
  "C-330": {
    "ko": [
      "김동필이 매점 계산대에 장비 반납표 세 장을 펼쳐 놓았습니다.\\n\\n“창고 찾으시죠? 오늘만 벌써 세 분이 여길 오셨습니다. 혹시 대니 따라오셨어요?”\\n\\n유리문 너머로 꼬리가 지나갑니다.\\n\\n“얘는 간식 먹으러 여기 오는 건데.”",
      "갈림길에 반납 표지를 다시 붙인다",
      "지금 쓰는 안내도를 유지한다",
      "매점으로 들어오려던 신입이 화살표를 보고 돌아섭니다. 대니만 들어옵니다.",
      "김동필이 계산대에 종이와 연필을 꺼냅니다. “그럼 제가 약도라도 그려 드려야겠네요.”"
    ],
    "en": [
      "Kim Dong-pil spreads three equipment return slips on the shop counter.\\n\\n“Looking for stores? Third time today. Did you follow Danny?”\\n\\nA tail goes past the glass door.\\n\\n“Danny comes here for treats.”",
      "Replace the signs at the turn",
      "Keep the current map",
      "A recruit almost walks in, spots the arrow and turns back. Only Danny comes in.",
      "Kim reaches for a pencil and paper. “I’d better draw them a map, then.”"
    ],
    "echo": [
      [
        "늦게 도착하던 신입이 먼저 와서 자리를 잡아 뒀습니다.",
        "신입이 손으로 그린 약도를 접어 사물함에 넣습니다."
      ],
      [
        "The recruit who used to be late has saved a seat.",
        "The recruit folds a hand-drawn map and puts it in a locker."
      ]
    ],
    "target": "C-332"
  }
};
