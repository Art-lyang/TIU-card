// ACT I · ordered fields: body, left, right, left result, right result. Echo pairs: KO, EN.
var ACT08_COPY={
  "CA-002": {
    "ko": [
      "서하은이 결재 서류 열두 건을 올렸다. 석 달 동안 밀린 서류다.\n\n“ORACLE이 정한 순서대로 정리했습니다. 그런데 맨 아래에 있는 이 신청서를 먼저 봐 주셨으면 합니다.”\n\n야간조의 교대 시간 변경 신청서다. 접수일은 석 달 전이다.",
      "순서대로 열두 건을 모두 결재한다",
      "야간조 신청서부터 함께 검토한다",
      "마지막 신청서에 서명하자 서하은이 곧장 전화를 걸었다. “네, 승인됐습니다. 다음 근무표부터 바꿀 수 있어요.”",
      "서하은이 두 근무표를 나란히 폈다. “여길 보시면 야간조 근무가 끝난 뒤에야 다음 조가 출근합니다. 그동안은 누군가 남아야 합니다.”"
    ],
    "en": [
      "Seo brought me twelve requests from the past three months.\n\n“I put them in ORACLE’s order. Could you look at the one on the bottom first?”\n\nThe night crew had asked for a change in shift times. The request was three months old.",
      "Sign all twelve in order",
      "Review the shift change with Seo first",
      "As I signed the last form, Seo picked up the phone. “Yes, it went through. We can change the next roster.”",
      "Seo laid out two rosters. “The next shift starts after the night watch ends. Someone has to stay to cover the gap.”"
    ],
    "echo": [
      [
        "서하은이 종이 한 장을 따로 내밉니다. “지난번 야간조 신청서가 석 달을 기다렸죠. 이번 건은 바로 읽어 주셨으면 합니다.”",
        "서하은이 종이 한 장을 내밉니다. “지난번에 교대 시간 건을 먼저 봐 주셨죠. 이것도 먼저 읽어 주시겠습니까?”"
      ],
      [
        "Seo holds out a sheet. “This can’t wait three months like the shift request did.”",
        "Seo hands me a sheet. “You made time for the shift request. Could you read this first, too?”"
      ]
    ],
    "target": "C-201"
  },
  "CA-007": {
    "ko": [
      "보급차가 스무 분 일찍 도착했습니다. 강도윤이 배분표를 들고 하역장에서 무전을 보냅니다.\n\n[ORACLE] 식량 11일분. 연료 정상. 의약품 D+ 등급.\n\n“의무실에서 벌써 받으러 나왔습니다. 약부터 내릴까요, 배분표대로 갈까요?”",
      "의약품을 먼저 인계한다",
      "권고 배분표대로 내린다",
      "보급차가 도착하기로 했던 시각에 지하 1층 의무실에서 연락이 옵니다. “약품은 벌써 정리까지 마쳤습니다.”",
      "강도윤이 배분표의 마지막 줄을 긋습니다. “의무실까지 전부 받아 갔습니다.”"
    ],
    "en": [
      "The supply truck arrives twenty minutes early. Kang calls from the loading bay.\n\n[ORACLE] Food for eleven days. Fuel normal. Medical supplies D+.\n\n“The infirmary’s here already. Medicines first, or follow the list?”",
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
      "바이퍼 순찰조가 서쪽에서 고라니 떼를 봤습니다. 강도윤이 대원 하나가 그린 그림을 보여 줍니다.\n\n“저도 이건 얼룩인 줄 알았습니다. 맨 앞에서 뛴 새끼랍니다.”\n\n[ORACLE] 계절 이동으로 판단됩니다. 추가 조치는 필요하지 않습니다.",
      "그림도 순찰 일지에 붙여 둔다",
      "계절 이동으로 기록하고 마친다",
      "강도윤이 그림을 붙이고 작은 점 옆에 화살표를 그립니다. “이렇게 해 놔야 다음 조도 알아보죠.”",
      "강도윤이 수첩을 돌려줍니다. 대원이 그 자리에 새끼 고라니의 귀를 그려 넣습니다."
    ],
    "en": [
      "Viper spotted a herd of water deer to the west. Kang shows me a sketch from the patrol.\n\n“I thought that was a smudge, too. It’s the fawn that ran out in front.”\n\n[ORACLE] Seasonal migration. No action required.",
      "File the sketch with the patrol log",
      "Log it as seasonal migration",
      "Kang attaches the sketch and draws an arrow beside the dot. “Now the next patrol will know what it is.”",
      "Kang hands the notebook back. The guard draws a pair of ears on the fawn."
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
      "야간 순찰을 마친 신입이 복귀 명단에 두 번 서명했습니다. 두 번째 서명은 줄 밖으로 삐져나갔습니다.\n\n윤세진이 펜을 받아 듭니다. “아직 손이 떨려요. 오늘은 쉬게 하고 싶어요.”\n\n강도윤이 교대표를 폅니다. “빼면 다음 순찰은 한 명 부족합니다.”",
      "오늘은 후방 업무로 돌린다",
      "다음 순찰 명단에 남긴다",
      "신입이 무전기를 내려놓습니다. 강도윤이 한 명 줄어든 순찰조를 다시 편성합니다.",
      "신입이 무전기를 다시 차다가 묻습니다. “저, 아까 복귀 서명 했습니까?”"
    ],
    "en": [
      "A recruit signs in twice after night patrol. The second signature trails off the line.\n\nYoon takes the pen. “Their hand is still shaking. I’d give them a break tonight.”\n\nKang opens the roster. “That leaves the next patrol one short.”",
      "Move the recruit to desk duty today",
      "Keep the recruit on the next patrol",
      "The recruit puts down the radio. Kang reorganizes the patrol with one fewer agent.",
      "The recruit clips the radio back on. “Did I sign in earlier?”"
    ],
    "echo": [
      [
        "어제 후방으로 돌린 신입 말입니다. 그 친구 몫까지 나눠서 순찰은 마쳤습니다.",
        "어제 순찰에 남긴 신입도 복귀했습니다. 이번엔 제가 옆에서 서명까지 확인했습니다."
      ],
      [
        "About the recruit you reassigned yesterday. We split the route and finished the patrol without them.",
        "The recruit you kept on patrol made it back. This time I stayed to watch them sign in."
      ]
    ],
    "target": "doyun_1_2-5",
    "chat": {
      "low": [
        "다음 순찰에 배치하기 전에 무엇부터 확인할지 지시해 주십시오.",
        "What should I check before assigning the next patrol?"
      ],
      "mid": [
        "그 친구를 다음 순찰에 넣어도 될지 모르겠습니다. 뭘 먼저 확인할까요?",
        "I’m not sure that recruit is fit for the next patrol. What should I check first?"
      ],
      "high": [
        "본인은 괜찮다는데, 다음 근무를 정하기 전에 한 번 더 확인하고 싶습니다.",
        "The recruit says everything’s fine. I’d like to check again before assigning the next shift."
      ],
      "bond": [
        "저도 신입 때는 힘들어도 괜찮다고 했습니다. 이번엔 그냥 넘기고 싶지 않습니다.",
        "When I was new I always said I was fine. I’d like to make sure this time."
      ],
      "a": [
        "몇 시간이나 쉬었는지 근무표부터 봐.",
        "Check how much rest the roster allowed."
      ],
      "ra": [
        "예. 어제 근무를 마친 시각부터 확인하겠습니다.",
        "I’ll start with the time they finished yesterday."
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
      "“현장을 모르는 사람이 결정을 내리고 있다.”\n\n익명 건의함에 들어온 글은 그 한 줄이 전부입니다. 서하은이 묻습니다.\n\n“오늘 전체 회의에서 이 얘기를 꺼내시겠습니까?”",
      "전체 회의에서 읽고 의견을 받는다",
      "답하지 않고 넘긴다",
      "투서를 읽자 현장 근무자가 손을 듭니다. “어떤 지시가 문제였는지 제가 말씀드려도 되겠습니까?”",
      "접었던 자국을 따라 종이가 다시 접힙니다. 서하은이 회의 안건에서 한 줄을 뺍니다."
    ],
    "en": [
      "“Someone who doesn’t know the field is making the decisions.”\n\nThat’s the entire anonymous note. Seo asks, “Shall we bring this up at today’s meeting?”",
      "Read it at the meeting and take comments",
      "Leave it unanswered",
      "A field agent raises a hand as I finish reading. “May I tell you which order caused the problem?”",
      "The paper folds along its old crease. Seo takes an item off the agenda."
    ],
    "echo": [
      [
        "어제 회의에서 나온 의견을 정리했습니다. 누가 무슨 말을 했는지는 뺐습니다.",
        "어제 회의에서 다루지 않은 투서 말입니다. 답변을 기다리는 분이 계실 겁니다."
      ],
      [
        "I’ve summarized yesterday’s discussion without identifying the speakers.",
        "About the note we left off yesterday’s agenda. Someone will be waiting for an answer."
      ]
    ],
    "target": "haeun_1_2-5",
    "chat": {
      "low": [
        "건의에 대한 답변은 누가 맡으시겠습니까?",
        "Who should answer the complaint?"
      ],
      "mid": [
        "건의함에 답변을 붙이려면 누가 책임지고 답할지부터 정해야 합니다.",
        "Before we post a reply, we need to decide who will sign it."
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
        "내 이름으로 답하지. 초안을 가져와.",
        "I’ll sign it. Bring me the draft."
      ],
      "ra": [
        "네. 현장에서 어떤 점이 어려웠는지부터 정리하겠습니다.",
        "I’ll start by setting out what went wrong in the field."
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
      "임재혁이 외곽 감시 영상을 세 번째 돌려 봅니다. 화면 가장자리에서 형체 하나가 물러나는 듯합니다.\n\n“자동 노출이 바뀌는 0.7초입니다. 보정한 쪽도 보시죠.”\n\n같은 시각의 영상인데 이번엔 아무것도 보이지 않습니다.",
      "원본을 남긴다",
      "보정본으로 검토를 끝낸다",
      "임재혁이 0.7초 구간을 표시하고 보정 전 영상을 따로 저장합니다.",
      "임재혁이 보정본을 보고서에 붙입니다. 화면 가장자리에는 아무것도 보이지 않습니다."
    ],
    "en": [
      "Lim replays the perimeter feed a third time. A shape seems to draw back at the edge.\n\n“Those 0.7 seconds are when exposure changes. Now watch the corrected feed.”\n\nSame time. Nothing there.",
      "Keep the original",
      "Finish with the corrected copy",
      "Lim marks the 0.7-second interval and saves a separate copy of the raw feed.",
      "Lim attaches the corrected feed to the report. The edge of the image is empty."
    ],
    "echo": [
      [
        "임재혁이 원본과 요약본을 띄웁니다. “지난번 감시 영상처럼 두 자료를 대조해 보시죠.”",
        "임재혁이 원본 기록을 열었습니다. “지난번엔 보정본으로 보고를 마쳤죠. 이번엔 본부에서 원본까지 요청했습니다.”"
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
      "김동필이 매점 계산대에 장비 반납표 세 장을 펼쳐 놓았습니다.\n\n“창고 찾으시죠? 오늘만 벌써 세 분이 여길 오셨습니다. 혹시 대니 따라오셨어요?”\n\n유리문 너머로 꼬리가 지나갑니다.\n\n“얘는 간식 먹으러 여기 오는 건데.”",
      "갈림길에 반납 표지를 다시 붙인다",
      "지금 쓰는 안내도를 유지한다",
      "매점으로 들어오려던 신입이 화살표를 보고 돌아섭니다. 대니만 들어옵니다.",
      "김동필이 계산대에 종이와 연필을 꺼냅니다. “그럼 제가 약도라도 그려 드려야겠네요.”"
    ],
    "en": [
      "Kim Dong-pil spreads three equipment return slips on the shop counter.\n\n“Looking for stores? Third time today. Did you follow Danny?”\n\nA tail goes past the glass door.\n\n“Danny comes here for treats.”",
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
