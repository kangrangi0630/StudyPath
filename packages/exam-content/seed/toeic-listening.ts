import type { PassageSet } from './author';

/** TOEIC 형식 듣기 Part 3 (대화 7개 × 3문제). 직접 작성, 공식 문제 아님 */
export const TOEIC_CONVERSATIONS: PassageSet[] = [
  {
    passage:
      'W: Hi, this is Grace Okoro. I have a cleaning with Dr. Patel on Wednesday at two, but a client meeting has come up. Could I move it?\nM: Let me look. We have an opening on Thursday at nine, or next Monday at four.\nW: I’m flying to Denver on Thursday. Monday would be fine.\nM: All right, Monday at four. By the way, we’ve moved. We’re still on Lake Street, but now we’re above the pharmacy.\nW: Good to know. Is there parking?\nM: Yes, behind the building. Bring your ticket in with you, and we’ll stamp it so that you don’t have to pay.',
    items: [
      {
        key: 'toeic-cv-1-1',
        skill: 'inference',
        d: 1,
        stem: 'Why is the woman calling?',
        right: 'To change an appointment',
        wrong: [
          ['To ask for directions to a pharmacy', 'detail-as-purpose'],
          ['To complain about a doctor', 'overreach'],
          ['To book a flight to Denver', 'literal-reading'],
        ],
        why: 'She has a cleaning on Wednesday and asks, "Could I move it?" The flight and the pharmacy are details that come up later.',
        ko: '수요일 예약을 말하며 "Could I move it?"이라고 해요. 비행기와 약국은 나중에 나오는 세부 내용이에요.',
      },
      {
        key: 'toeic-cv-1-2',
        skill: 'detail',
        d: 2,
        stem: 'When will the woman see Dr. Patel?',
        right: 'On Monday',
        wrong: [
          ['On Wednesday', 'superseded-detail'],
          ['On Thursday', 'heard-word-trap'],
          ['On Friday'],
        ],
        why: 'She cannot come on Thursday, so she says, "Monday would be fine." Wednesday was the old appointment.',
        ko: '목요일은 안 되니 "Monday would be fine"이라고 해요. 수요일은 원래 예약이에요.',
      },
      {
        key: 'toeic-cv-1-3',
        skill: 'detail',
        d: 3,
        stem: 'What does the man tell the woman to bring?',
        right: 'A parking ticket',
        wrong: [
          ['A plane ticket', 'heard-word-trap'],
          ['A form from the pharmacy', 'wrong-speaker'],
          ['A payment for the cleaning'],
        ],
        why: 'They are talking about parking when he says, "Bring your ticket in with you, and we’ll stamp it". So the ticket is for parking, not for her flight.',
        ko: '주차 이야기를 하면서 "Bring your ticket in with you"라고 했으니 비행기표가 아니라 주차권이에요.',
      },
    ],
  },
  {
    passage:
      'M: Welcome to Sunline Car Rental. How can I help you?\nW: Hi, I reserved a small car under the name Raman. But two of my coworkers are joining me now, and we’ll have sample cases with us.\nM: You’ll want something bigger, then. I have a van for ninety dollars a day or a station wagon for seventy.\nW: The wagon should be enough. Our company pays only up to eighty a day.\nM: No problem. It’s being washed at the moment, so it’ll be about fifteen minutes. There’s coffee by the window while you wait.\nW: Perfect. I’ll call my coworkers and tell them to meet me out front.',
    items: [
      {
        key: 'toeic-cv-2-1',
        skill: 'detail',
        d: 2,
        stem: 'Why does the woman need a different car?',
        right: 'More people will travel with her.',
        wrong: [
          ['Her trip has become longer.'],
          ['The small car is being washed.', 'heard-word-trap'],
          ['Her company has changed its budget.', 'wrong-speaker'],
        ],
        why: 'She says, "two of my coworkers are joining me now". The car being washed is the wagon that she chooses.',
        ko: '"two of my coworkers are joining me now"라고 해요. 세차 중인 것은 작은 차가 아니라 새로 고른 왜건이에요.',
      },
      {
        key: 'toeic-cv-2-2',
        skill: 'detail',
        d: 3,
        stem: 'How much will the woman pay per day?',
        right: '$70',
        wrong: [['$80', 'heard-word-trap'], ['$90', 'superseded-detail'], ['$15']],
        why: 'The wagon is "seventy", and she takes the wagon. Eighty is the most that her company will pay, and ninety is the price of the van.',
        ko: '왜건은 70달러("seventy")이고 여자가 왜건을 골라요. 80은 회사가 내 주는 한도이고 90은 밴의 가격이에요.',
      },
      {
        key: 'toeic-cv-2-3',
        skill: 'inference',
        d: 3,
        stem: 'Why does the man mention coffee?',
        right: 'The woman will have to wait for the car.',
        wrong: [
          ['He wants to sell the woman a drink.', 'literal-reading'],
          ['The woman looks tired after her trip.', 'overreach'],
          ['Coffee was spilled in the car.', 'detail-as-purpose'],
        ],
        why: 'The car will take "about fifteen minutes", so he offers a way to pass the time: "There’s coffee by the window while you wait."',
        ko: '차가 준비되기까지 15분("fifteen minutes")쯤 걸리니 기다리는 동안 마시라고 권하는 거예요.',
      },
    ],
  },
  {
    passage:
      'W: Diego, it’s Elena on the fourth floor. The heater in the design studio stopped working again.\nM: Again? I replaced a part in that unit last week. Is it making any noise?\nW: No, it’s completely silent. And we have clients coming at eleven.\nM: I’m across town at the warehouse until noon. Listen, there are two portable heaters in the storage room next to the elevator.\nW: The storage room is locked.\nM: Mr. Lind at the front desk has a key. I’ll come straight up when I get back, but I think it’s time we ordered a new unit.',
    items: [
      {
        key: 'toeic-cv-3-1',
        skill: 'inference',
        d: 2,
        stem: 'Who most likely is the man?',
        right: 'A building maintenance worker',
        wrong: [
          ['A client of the design studio', 'overreach'],
          ['A front desk clerk', 'detail-as-purpose'],
          ['A furniture salesperson'],
        ],
        why: 'He says, "I replaced a part in that unit last week" and will come to look at the heater. Mr. Lind is the person at the front desk.',
        ko: '지난주에 부품을 교체했고("I replaced a part") 히터를 보러 온다고 하니 시설 관리 직원이에요. 안내 데스크에 있는 사람은 Lind 씨예요.',
      },
      {
        key: 'toeic-cv-3-2',
        skill: 'detail',
        d: 3,
        stem: 'What will the woman probably do next?',
        right: 'Get a key from Mr. Lind',
        wrong: [
          ['Go to the warehouse', 'wrong-speaker'],
          ['Order a new heater', 'heard-word-trap'],
          ['Move the meeting to the afternoon'],
        ],
        why: 'She needs the portable heaters, the storage room is locked, and "Mr. Lind at the front desk has a key". Ordering a new unit is the man’s idea for later.',
        ko: '이동식 히터가 필요한데 창고가 잠겨 있고 Lind 씨가 열쇠를 갖고 있어요("has a key"). 새 기계를 주문하자는 것은 나중 일이에요.',
      },
      {
        key: 'toeic-cv-3-3',
        skill: 'inference',
        d: 4,
        stem: 'What does the man imply when he says, "It’s time we ordered a new unit"?',
        right: 'The old heater is not worth repairing any longer.',
        wrong: [
          ['The new heater was ordered too late.', 'literal-reading'],
          ['The studio needs more than one heater.', 'overreach'],
          ['The clients have asked for a warmer room.', 'detail-as-purpose'],
        ],
        why: 'The heater "stopped working again" only a week after he changed a part. So he thinks that repairs are not the answer now.',
        ko: '부품을 바꾼 지 일주일 만에 또 멈췄어요("stopped working again"). 더 고치는 것은 소용없다는 뜻이에요.',
      },
    ],
  },
  {
    passage:
      'M: Thanks for coming in, Ms. Haddad. These are the samples for your restaurant’s new uniforms.\nW: The gray shirts look sharp. Would the color fade? We wash them every day.\nM: Not this fabric. We supply two hotels, and they’ve used it for three years.\nW: Good. I’d like twenty-five shirts and the same number of aprons.\nM: If you order thirty of each, the price per piece drops by ten percent.\nW: Hmm, we are hiring for the summer. Let’s do thirty, then. Could you add our logo to the aprons?\nM: Of course. Just e-mail me the image, and I’ll send you a drawing to approve before we start.',
    items: [
      {
        key: 'toeic-cv-4-1',
        skill: 'detail',
        d: 2,
        stem: 'What is the woman concerned about?',
        right: 'Whether the color will last',
        wrong: [
          ['Whether the shirts will arrive by summer', 'heard-word-trap'],
          ['Whether the hotels like the uniforms', 'wrong-speaker'],
          ['Whether the logo is too large'],
        ],
        why: 'She asks, "Would the color fade? We wash them every day." The hotels are other customers that the man mentions.',
        ko: '"Would the color fade?"라고 물으며 매일 세탁한다고 해요. 호텔은 남자가 예로 든 다른 고객이에요.',
      },
      {
        key: 'toeic-cv-4-2',
        skill: 'inference',
        d: 4,
        stem: 'Why does the woman say, "We are hiring for the summer"?',
        right: 'To explain why a larger order makes sense',
        wrong: [
          ['To offer the man a job', 'literal-reading'],
          ['To ask for uniforms in summer colors', 'overreach'],
          ['To say that her restaurant is short of money', 'detail-as-purpose'],
        ],
        why: 'The discount starts at thirty pieces, and new workers will need uniforms, so she says, "Let’s do thirty, then."',
        ko: '30벌부터 할인되는데 새 직원에게도 유니폼이 필요하니 "Let’s do thirty, then"이라고 한 거예요.',
      },
      {
        key: 'toeic-cv-4-3',
        skill: 'detail',
        d: 3,
        stem: 'What does the man ask the woman to do?',
        right: 'Send him an image',
        wrong: [
          ['Draw a picture of an apron', 'heard-word-trap'],
          ['Visit one of the hotels', 'wrong-speaker'],
          ['Choose a different fabric'],
        ],
        why: 'He says, "Just e-mail me the image". The man, not the woman, will send a drawing.',
        ko: '"Just e-mail me the image"라고 해요. 그림을 보내는 것은 여자가 아니라 남자예요.',
      },
    ],
  },
  {
    passage:
      'W: Oscar, have you heard from the tile company?\nM: They called an hour ago. The truck won’t get here until Friday. There’s a strike at the port.\nW: Friday? The floor crew is booked for tomorrow morning.\nM: I know. I was thinking we could have the painters start early and move the floor crew to Friday afternoon.\nW: Are the painters free?\nM: I haven’t asked yet.\nW: Then call them first. And let’s not change anything with the floor crew until we hear back.\nM: Right. I’ll do it now.',
    items: [
      {
        key: 'toeic-cv-5-1',
        skill: 'detail',
        d: 2,
        stem: 'What problem are the speakers discussing?',
        right: 'A delivery will be late.',
        wrong: [
          ['A truck was damaged on the road.', 'heard-word-trap'],
          ['Some painters are on strike.', 'wrong-speaker'],
          ['The wrong tiles were sent.'],
        ],
        why: 'The man says, "The truck won’t get here until Friday." The strike is at the port, not among the painters.',
        ko: '"The truck won’t get here until Friday"라고 하니 배송이 늦어지는 거예요. 파업은 페인트공이 아니라 항구에서 일어난 일이에요.',
      },
      {
        key: 'toeic-cv-5-2',
        skill: 'detail',
        d: 4,
        stem: 'What will the man do next?',
        right: 'Contact the painters',
        wrong: [
          ['Contact the floor crew', 'superseded-detail'],
          ['Contact the tile company', 'heard-word-trap'],
          ['Contact the port'],
        ],
        why: 'The woman says of the painters, "Then call them first" and asks him not to change anything with the floor crew yet. He answers, "I’ll do it now."',
        ko: '여자가 페인트공에게 먼저 전화하라고("call them first") 하고 바닥 작업팀은 아직 그대로 두자고 해요. 남자가 "I’ll do it now"라고 답해요.',
      },
      {
        key: 'toeic-cv-5-3',
        skill: 'inference',
        d: 3,
        stem: 'Where do the speakers most likely work?',
        right: 'At a construction company',
        wrong: [
          ['At a shipping port', 'literal-reading'],
          ['At an art school', 'overreach'],
          ['At a tile factory', 'detail-as-purpose'],
        ],
        why: 'They plan the work of painters and a "floor crew" and wait for tiles, so they are managing a building project. The tiles come from another company.',
        ko: '페인트공과 "floor crew"의 일정을 짜고 타일을 기다리니 공사를 관리하는 회사예요. 타일은 다른 회사에서 와요.',
      },
    ],
  },
  {
    passage:
      'M: So, how did the presentation go, Nadia? I had to leave after the first half hour.\nW: Honestly, it ran forty minutes over. The clients had a lot of questions about the schedule.\nM: Isn’t that a good sign?\nW: Maybe. But we never got to the budget, and that’s what they have to sign off on.\nM: Why don’t you send them a one-page summary of the costs today, while it’s fresh?\nW: That’s a good idea. Could you look at it before it goes out? You know those numbers better than I do.\nM: Sure. Leave it on my desk, and I’ll read it after lunch.',
    items: [
      {
        key: 'toeic-cv-6-1',
        skill: 'detail',
        d: 3,
        stem: 'What was not discussed at the presentation?',
        right: 'The budget',
        wrong: [
          ['The schedule', 'heard-word-trap'],
          ['The clients’ questions', 'wrong-speaker'],
          ['The first half of the project'],
        ],
        why: 'The woman says, "we never got to the budget". The schedule was what the clients asked about most.',
        ko: '"we never got to the budget"라고 해요. 일정은 고객들이 많이 물어본 내용이에요.',
      },
      {
        key: 'toeic-cv-6-2',
        skill: 'inference',
        d: 4,
        stem: 'What does the man imply when he says, "Isn’t that a good sign"?',
        right: 'The clients may be interested in the project.',
        wrong: [
          ['The presentation should have been longer.', 'literal-reading'],
          ['The clients have already agreed to pay.', 'overreach'],
          ['The schedule was easy to read.', 'detail-as-purpose'],
        ],
        why: 'People who ask "a lot of questions" are usually interested. He says it only as a hopeful guess, and the woman answers, "Maybe", so nothing has been agreed.',
        ko: '질문이 많다는("a lot of questions") 것은 보통 관심이 있다는 뜻이에요. 희망 섞인 추측일 뿐이고 여자도 "Maybe"라고 하니 합의된 것은 없어요.',
      },
      {
        key: 'toeic-cv-6-3',
        skill: 'detail',
        d: 2,
        stem: 'What does the woman ask the man to do?',
        right: 'Check a document',
        wrong: [
          ['Meet the clients for lunch', 'heard-word-trap'],
          ['Write a summary', 'wrong-speaker'],
          ['Give the rest of the presentation'],
        ],
        why: 'She asks, "Could you look at it before it goes out?" The woman will write the summary herself.',
        ko: '"Could you look at it before it goes out?"라고 부탁해요. 요약을 쓰는 사람은 여자예요.',
      },
    ],
  },
  {
    passage:
      'W: Hello. I bought this blender here two weeks ago, and it shuts off after a minute.\nM: I’m sorry about that. Do you have the receipt?\nW: I do. I’d like my money back, please.\nM: Let me see. You paid with a store gift card, so I can’t give you cash. I can put the amount on a new card, or I can exchange it.\nW: Is this the only model you have?\nM: There’s a newer one that costs ten dollars more. It’s had far fewer returns, and I could give it to you at the same price for the trouble.\nW: That’s kind of you. I’ll take it.',
    items: [
      {
        key: 'toeic-cv-7-1',
        skill: 'detail',
        d: 3,
        stem: 'Why is the woman unable to get cash back?',
        right: 'She did not pay with cash.',
        wrong: [
          ['She lost her receipt.', 'heard-word-trap'],
          ['She has had the blender for too long.'],
          ['The store does not accept returns.', 'wrong-speaker'],
        ],
        why: 'The man explains, "You paid with a store gift card, so I can’t give you cash." She does have the receipt.',
        ko: '"You paid with a store gift card, so I can’t give you cash"라고 설명해요. 영수증은 갖고 있어요.',
      },
      {
        key: 'toeic-cv-7-2',
        skill: 'detail',
        d: 3,
        stem: 'What will the woman receive?',
        right: 'A newer blender at no extra cost',
        wrong: [
          ['A new gift card', 'superseded-detail'],
          ['A ten-dollar discount on her next purchase', 'heard-word-trap'],
          ['The same model of blender'],
        ],
        why: 'The newer one costs more, but he offers it "at the same price", and she says, "I’ll take it." The gift card was another choice.',
        ko: '더 비싼 새 모델을 "at the same price"로 주겠다고 하자 "I’ll take it"이라고 해요. 기프트 카드는 다른 선택지였어요.',
      },
      {
        key: 'toeic-cv-7-3',
        skill: 'inference',
        d: 5,
        stem: 'What does the man suggest about the newer model?',
        right: 'It is more reliable.',
        wrong: [
          ['It has not sold well.', 'literal-reading'],
          ['It can be returned at any time.', 'overreach'],
          ['It is the cheapest blender in the store.', 'detail-as-purpose'],
        ],
        why: '"It’s had far fewer returns" means that fewer customers bring it back with problems. It does not mean that few people buy it, and it costs ten dollars more.',
        ko: '"It’s had far fewer returns"는 문제가 생겨 돌려주는 고객이 적다는 뜻이에요. 잘 안 팔린다는 뜻이 아니고, 값은 10달러(ten dollars) 더 비싸요.',
      },
    ],
  },
];

/** TOEIC 형식 듣기 Part 4 (담화 6개 × 3문제) */
export const TOEIC_TALKS: PassageSet[] = [
  {
    passage:
      'Attention, passengers on Coral Air flight 218 to Vancouver. Your departure gate has changed from gate 12 to gate 27. Gate 27 is in the other terminal, about a ten-minute walk from here. Please follow the green signs. A cart is available for anyone who needs help getting there; just speak to the agent at this desk. Boarding will begin at three fifteen, as planned. Thank you.',
    items: [
      {
        key: 'toeic-tk-1-1',
        skill: 'inference',
        d: 1,
        stem: 'What is the purpose of the announcement?',
        right: 'To report a gate change',
        wrong: [
          ['To report a flight delay', 'overreach'],
          ['To describe the airport’s signs', 'detail-as-purpose'],
          ['To sell seats on a flight'],
        ],
        why: 'The speaker says, "Your departure gate has changed". Boarding begins "as planned", so there is no delay.',
        ko: '"Your departure gate has changed"라고 해요. 탑승은 예정대로("as planned") 시작하니 지연은 아니에요.',
      },
      {
        key: 'toeic-tk-1-2',
        skill: 'detail',
        d: 2,
        stem: 'What is said about gate 27?',
        right: 'It is in a different terminal.',
        wrong: [
          ['It is where the flight was first going to leave.', 'superseded-detail'],
          ['It will open at three fifteen.', 'heard-word-trap'],
          ['It is ten minutes away by cart.', 'wrong-speaker'],
        ],
        why: 'The speaker says that it is "in the other terminal, about a ten-minute walk". Gate 12 was the first gate.',
        ko: '"in the other terminal"에 있고 걸어서 10분("ten-minute walk")쯤이에요. 처음 게이트는 12번(gate 12)이었어요.',
      },
      {
        key: 'toeic-tk-1-3',
        skill: 'detail',
        d: 2,
        stem: 'What should listeners do if they need help?',
        right: 'Talk to an agent',
        wrong: [
          ['Follow the green signs', 'heard-word-trap'],
          ['Call Coral Air', 'wrong-speaker'],
          ['Wait at gate 12'],
        ],
        why: 'A cart is available: "just speak to the agent at this desk." The green signs are for everyone who walks.',
        ko: '도움이 필요하면 "just speak to the agent at this desk"라고 해요. 초록색 표지판은 걸어가는 모든 사람을 위한 안내예요.',
      },
    ],
  },
  {
    passage:
      'Hello, this message is for Peter Novak. This is Ingrid from Maple Home Furniture. We were going to deliver your dining table tomorrow morning, but when our team unpacked it, they noticed a scratch on one of the legs. We don’t want to bring it to you like that. A new leg will arrive on Wednesday, so we can deliver the table on Thursday between one and four. If you’d rather have it tomorrow as it is, we can take fifteen percent off the price. Please call me at 555-0142 before six this evening and tell me which you prefer.',
    items: [
      {
        key: 'toeic-tk-2-1',
        skill: 'detail',
        d: 2,
        stem: 'What problem does the speaker mention?',
        right: 'A piece of furniture is damaged.',
        wrong: [
          ['A delivery truck has broken down.', 'heard-word-trap'],
          ['A customer gave the wrong address.', 'wrong-speaker'],
          ['A table is out of stock.'],
        ],
        why: 'The team "noticed a scratch on one of the legs" of the table. Nothing is wrong with the truck or the address.',
        ko: '테이블 다리 하나에 흠집이 있다고("a scratch on one of the legs") 했어요. 트럭이나 주소에는 문제가 없어요.',
      },
      {
        key: 'toeic-tk-2-2',
        skill: 'detail',
        d: 4,
        stem: 'What does the speaker offer if the table is delivered tomorrow?',
        right: 'A lower price',
        wrong: [
          ['A new leg', 'superseded-detail'],
          ['Free delivery', 'heard-word-trap'],
          ['A set of chairs'],
        ],
        why: 'If he takes the table "as it is", they will "take fifteen percent off the price". The new leg arrives only on Wednesday and goes with the later delivery.',
        ko: '흠집이 있는 그대로("as it is") 받으면 15%(fifteen percent)를 깎아 줘요. 새 다리는 수요일에 오니 나중 배송에 해당해요.',
      },
      {
        key: 'toeic-tk-2-3',
        skill: 'inference',
        d: 3,
        stem: 'Why should the listener call back?',
        right: 'To choose between two options',
        wrong: [
          ['To confirm his phone number', 'detail-as-purpose'],
          ['To complain about the furniture', 'overreach'],
          ['To order a new table leg', 'literal-reading'],
        ],
        why: 'She describes two choices and asks him to call and "tell me which you prefer". The store has already ordered the leg.',
        ko: '두 가지를 설명하고 어느 쪽이 좋은지 알려 달라고("tell me which you prefer") 해요. 다리는 가게가 이미 주문했어요.',
      },
    ],
  },
  {
    passage:
      'Good morning, and welcome to the Hartwell Clock Museum. I’m Tomas, and I’ll be with you for the next hour. We’ll begin in the workshop, where you can watch a clockmaker repair a two-hundred-year-old pocket watch. From there we’ll go up to the tower. Now, there are ninety-six steps and no elevator, so if you’d rather stay down here, my colleague Mei will show you our short film. One more thing: at eleven, every clock in the main hall strikes at once. It’s wonderful, but you may want to cover your ears.',
    items: [
      {
        key: 'toeic-tk-3-1',
        skill: 'inference',
        d: 2,
        stem: 'Who most likely is the speaker?',
        right: 'A tour guide',
        wrong: [
          ['A clockmaker', 'detail-as-purpose'],
          ['A film director', 'overreach'],
          ['An elevator repair worker', 'literal-reading'],
        ],
        why: 'He welcomes people to a museum and says, "I’ll be with you for the next hour." The clockmaker is someone whom the group will watch.',
        ko: '박물관에 온 사람들을 맞이하며 "I’ll be with you for the next hour"라고 해요. 시계공은 일행이 구경할 사람이에요.',
      },
      {
        key: 'toeic-tk-3-2',
        skill: 'detail',
        d: 3,
        stem: 'What can listeners do if they do not want to climb the stairs?',
        right: 'Watch a film',
        wrong: [
          ['Take the elevator', 'heard-word-trap'],
          ['Repair a pocket watch', 'wrong-speaker'],
          ['Wait in the tower'],
        ],
        why: 'For those who stay downstairs, Mei "will show you our short film". There is no elevator.',
        ko: '아래에 남으면 Mei가 짧은 영화를 보여 줘요("will show you our short film"). 엘리베이터는 없어요.',
      },
      {
        key: 'toeic-tk-3-3',
        skill: 'inference',
        d: 4,
        stem: 'What does the speaker imply when he says, "You may want to cover your ears"?',
        right: 'There will be a loud sound.',
        wrong: [
          ['The main hall is very cold.', 'overreach'],
          ['He is going to tell a secret.', 'literal-reading'],
          ['Some visitors are talking too much.', 'detail-as-purpose'],
        ],
        why: 'At eleven "every clock in the main hall strikes at once", so it will be loud. He calls it "wonderful", so it is not a complaint.',
        ko: '11시에 모든 시계가 한꺼번에 울리니("every clock in the main hall strikes at once") 소리가 크다는 뜻이에요. "wonderful"이라고 했으니 불평이 아니에요.',
      },
    ],
  },
  {
    passage:
      'It’s seven forty-five, and here’s your Radio Nine traffic update. The accident on the Harbor Bridge has been cleared, and cars are moving well in both directions. The bigger story this morning is Highway 6. Crews are repairing the road near the stadium, and only one lane is open. Expect a delay of around twenty-five minutes. If you’re heading to the airport, take Mill Road instead. The work should be finished by Thursday night, in time for the soccer final on Friday. Next, stay tuned for the weather with Aisha Karim.',
    items: [
      {
        key: 'toeic-tk-4-1',
        skill: 'detail',
        d: 3,
        stem: 'What is causing a delay on Highway 6?',
        right: 'Road repairs',
        wrong: [
          ['A car accident', 'superseded-detail'],
          ['A soccer game', 'heard-word-trap'],
          ['Bad weather', 'wrong-speaker'],
        ],
        why: '"Crews are repairing the road near the stadium." The accident was on the bridge and has been cleared, and the soccer final is on Friday.',
        ko: '경기장 근처에서 도로를 고치고 있어요("Crews are repairing the road"). 사고는 다리에서 났고 이미 정리됐으며, 축구 결승은 금요일이에요.',
      },
      {
        key: 'toeic-tk-4-2',
        skill: 'detail',
        d: 2,
        stem: 'What are drivers going to the airport told to do?',
        right: 'Use Mill Road',
        wrong: [
          ['Use the Harbor Bridge', 'heard-word-trap'],
          ['Leave after Thursday', 'superseded-detail'],
          ['Park near the stadium'],
        ],
        why: 'The speaker says, "If you’re heading to the airport, take Mill Road instead." The bridge is open again, but it is not given as the way to the airport.',
        ko: '"If you’re heading to the airport, take Mill Road instead"라고 해요. 다리는 다시 열렸지만 공항 가는 길로 말한 것은 아니에요.',
      },
      {
        key: 'toeic-tk-4-3',
        skill: 'inference',
        d: 1,
        stem: 'What will listeners probably hear next?',
        right: 'A weather report',
        wrong: [
          ['A sports report', 'detail-as-purpose'],
          ['An interview with a road worker', 'overreach'],
          ['Another traffic update'],
        ],
        why: 'The speaker ends with "stay tuned for the weather with Aisha Karim". The soccer final is mentioned only to say when the work will end.',
        ko: '마지막에 "stay tuned for the weather"라고 해요. 축구 결승은 공사가 끝나는 때를 말하려고 언급한 것뿐이에요.',
      },
    ],
  },
  {
    passage:
      'Thanks for staying after your shift, everyone. This will take ten minutes. Starting Monday, we’re using new gloves on the cutting line. They’re thinner than the ones you have now, so it will be easier to pick up small parts. They’re also stronger. I tried to cut a pair with a kitchen knife this morning and couldn’t. The old gloves go in the blue boxes by the door; please don’t take them home, because the maker is going to recycle them. Before you leave today, tell Marco your glove size. He has a list by the time clock.',
    items: [
      {
        key: 'toeic-tk-5-1',
        skill: 'inference',
        d: 2,
        stem: 'Where most likely are the listeners?',
        right: 'At a factory',
        wrong: [
          ['At a restaurant', 'literal-reading'],
          ['At a clothing store', 'overreach'],
          ['At a recycling center', 'detail-as-purpose'],
        ],
        why: 'They work shifts on "the cutting line" and handle "small parts". The kitchen knife was only used to test the gloves.',
        ko: '"the cutting line"에서 교대로 일하며 작은 부품("small parts")을 다뤄요. 부엌칼은 장갑을 시험하는 데 썼을 뿐이에요.',
      },
      {
        key: 'toeic-tk-5-2',
        skill: 'inference',
        d: 4,
        stem: 'Why does the speaker mention a kitchen knife?',
        right: 'To show how strong the gloves are',
        wrong: [
          ['To warn people not to bring knives to work', 'overreach'],
          ['To explain how the gloves are made', 'detail-as-purpose'],
          ['To say that lunch is ready', 'literal-reading'],
        ],
        why: 'She says that the gloves are "stronger" and then that she "tried to cut a pair" and could not. The knife is the proof.',
        ko: '장갑이 더 튼튼하다고("stronger") 한 뒤 칼로 잘라 보려 했지만 안 됐다고 해요. 튼튼하다는 증거로 말한 거예요.',
      },
      {
        key: 'toeic-tk-5-3',
        skill: 'detail',
        d: 3,
        stem: 'What are listeners asked to do before they leave?',
        right: 'Tell Marco their glove size',
        wrong: [
          ['Take their old gloves home', 'wrong-speaker'],
          ['Put on the new gloves', 'heard-word-trap'],
          ['Clean the cutting line'],
        ],
        why: '"Before you leave today, tell Marco your glove size." They are told not to take the old gloves home, and the new ones start on Monday.',
        ko: '"Before you leave today, tell Marco your glove size"라고 해요. 헌 장갑은 집에 가져가지 말라고 했고 새 장갑은 월요일부터 써요.',
      },
    ],
  },
  {
    passage:
      'Good evening. Every year we give this award to someone who has made our bank a better place to work, and this year the choice was easy. When our phone lines went down in March, Yuna Seo from the Riverside branch did not wait for instructions. She set up a table on the sidewalk and helped customers there, in the rain, until the system came back at closing time. Since then, she has written an emergency guide that all fourteen of our branches now use. She told me that she’s nervous about speaking tonight, so let’s make her feel welcome. Yuna, please come up.',
    items: [
      {
        key: 'toeic-tk-6-1',
        skill: 'inference',
        d: 2,
        stem: 'What is the purpose of the talk?',
        right: 'To introduce an award winner',
        wrong: [
          ['To announce the opening of a new branch', 'overreach'],
          ['To explain a problem with the phones', 'detail-as-purpose'],
          ['To teach staff how to give speeches', 'literal-reading'],
        ],
        why: 'The speaker begins with "we give this award" and ends with "Yuna, please come up." The phone problem is part of the story about her.',
        ko: '"we give this award"로 시작해 "Yuna, please come up"으로 끝나요. 전화 문제는 Yuna를 소개하는 이야기의 일부예요.',
      },
      {
        key: 'toeic-tk-6-2',
        skill: 'detail',
        d: 3,
        stem: 'What did Ms. Seo do in March?',
        right: 'She helped customers outside the bank.',
        wrong: [
          ['She repaired the phone system.', 'heard-word-trap'],
          ['She gave instructions to other branches.', 'wrong-speaker'],
          ['She closed her branch early.'],
        ],
        why: 'She "set up a table on the sidewalk and helped customers there". The system came back later; the talk does not say that she repaired it.',
        ko: '인도에 테이블을 놓고 고객을 도왔어요("helped customers there"). 시스템은 나중에 복구됐고 Seo 씨가 고쳤다는 말은 없어요.',
      },
      {
        key: 'toeic-tk-6-3',
        skill: 'detail',
        d: 5,
        stem: 'What is true about the emergency guide?',
        right: 'Every branch of the bank uses it.',
        wrong: [
          ['It was written by the speaker.', 'wrong-speaker'],
          ['It was used when the phones stopped working in March.', 'superseded-detail'],
          ['It explains how to walk safely in the rain.', 'heard-word-trap'],
        ],
        why: 'It is a guide "that all fourteen of our branches now use". Ms. Seo wrote it "since then", so it did not exist in March.',
        ko: '지점 14곳(fourteen) 모두가 쓰고 있어요. "since then"이라고 했으니 3월(March)에는 아직 없었어요.',
      },
    ],
  },
];
