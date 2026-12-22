import type { PassageSet } from './author';

/** 영검 2급 형식 읽기 Part 3. 이메일 1개와 설명문 3개. 직접 작성, 공식 문제 아님. 연구와 지명은 가상 */
export const EIKEN_READING: PassageSet[] = [
  {
    passage:
      'From: Clara Benson\nTo: Misaki Ueda\nDate: May 12\nSubject: Your homestay\n\nDear Misaki,\n\nThank you for the photos of your family. My name is Clara Benson, and I manage the homestay program at Fairview Language School. I am writing to tell you about your host family. You will stay with Mr. and Mrs. Ortiz, who live about fifteen minutes from the school by bus. They have hosted eleven students in the past, and they love to cook.\n\nIn your application, you wrote that you are allergic to cats. The Ortiz family has a dog, but no cats. If you would like a home without any animals, please tell me by May 20, and I will look for another family. It may be a little farther from the school.\n\nMrs. Ortiz has asked me two questions. First, are there any foods you cannot eat? Second, would you like to join the family on a camping trip during your second week? You would miss two days of classes, but the school will let you take those lessons later. Please write to her directly. Her e-mail address is in the file with this message.\n\nBest wishes,\nClara Benson',
    items: [
      {
        key: 'eiken2-rc-1-1',
        skill: 'main-idea',
        d: 1,
        stem: 'Why is Clara Benson writing to Misaki?',
        right: 'To give her information about her host family',
        wrong: [
          ['To thank her for joining a camping trip', 'detail-as-main-idea'],
          ['To tell her that she must take extra lessons', 'too-strong'],
          ['To ask her to host a student in her home', 'outside-knowledge'],
        ],
        why: 'She says, "I am writing to tell you about your host family." The camping trip is only one question at the end of the message.',
        ko: '"I am writing to tell you about your host family"라고 직접 밝혀요. 캠핑은 메일 끝에 나오는 질문 하나일 뿐이에요.',
      },
      {
        key: 'eiken2-rc-1-2',
        skill: 'detail',
        d: 2,
        stem: 'By May 20, Misaki should',
        right: 'let Clara know if she does not want to live with animals.',
        wrong: [
          ['tell Mrs. Ortiz what foods she cannot eat.', 'wrong-paragraph'],
          ['send Clara some photos of her cats.', 'word-match-only'],
          ['move farther from the school.', 'reverses-relationship'],
        ],
        why: 'The date appears with "If you would like a home without any animals, please tell me by May 20". The question about food has no date, and the answer goes to Mrs. Ortiz.',
        ko: '5월 20일(May 20)은 동물이 없는 집을 원하면 알려 달라는 문장에 나와요. 음식 질문에는 날짜가 없고 답은 Ortiz 부인에게 보내요.',
      },
      {
        key: 'eiken2-rc-1-3',
        skill: 'detail',
        d: 3,
        stem: 'What will happen if Misaki goes on the camping trip?',
        right: 'She will take some of her lessons at another time.',
        wrong: [
          ['She will stay with the family for two more weeks.', 'word-match-only'],
          ['She will have to change her host family.', 'wrong-paragraph'],
          ['She will miss lessons, so she cannot join the trip.', 'reverses-relationship'],
        ],
        why: 'She "would miss two days of classes, but the school will let you take those lessons later". So the trip is possible.',
        ko: '이틀 수업을 빠지지만 나중에 들을 수 있게 해 준다고("the school will let you take those lessons later") 했으니 여행을 갈 수 있어요.',
      },
    ],
  },
  {
    passage:
      'Drinking the Fog\n\nIn some deserts, it almost never rains, but thick fog comes in from the sea in the morning. A few kinds of beetles have learned to use it. When the fog arrives, a beetle climbs to the top of a sand hill, puts its head down, and raises its back into the wind. Tiny drops of water collect on its hard back. When the drops become large enough, they roll down into the beetle’s mouth.\n\nEngineers became interested in the surface of the beetle’s back. It is covered with very small bumps. Water sticks to the tops of the bumps, but the areas between them push water away. This helps the drops grow and then roll off quickly. Engineers have tried to make materials that work in the same way, hoping to collect water for people in dry places.\n\nPeople had, in fact, been collecting fog before they studied beetles. In several dry mountain villages, large nets stand on the hills. Fog passes through the nets, and water drips into pipes that lead to a tank. The nets are cheap and need no electricity. However, they are easily torn by strong winds, and on days without fog they collect nothing. For this reason, villages with nets usually keep another source of water as well.\n\nThe engineer Pilar Soto believes that better materials will make a difference, but she warns against expecting too much. "A net will never replace a river," she says. "But in a village where people walk two hours to a well, a few hundred liters a day can change how a child spends the morning."',
    items: [
      {
        key: 'eiken2-rc-2-1',
        skill: 'detail',
        d: 2,
        stem: 'Why does the beetle climb to the top of a sand hill?',
        right: 'To collect water from the fog on its back',
        wrong: [
          ['To look for a river', 'wrong-paragraph'],
          ['To get out of the strong wind', 'reverses-relationship'],
          ['To cool its head in the sand', 'word-match-only'],
        ],
        why: 'It "raises its back into the wind", and drops of water collect there. It uses the wind; it does not try to escape from it.',
        ko: '바람 쪽으로 등을 들어 올려서("raises its back into the wind") 물방울을 모아요. 바람을 피하는 것이 아니라 이용하는 거예요.',
      },
      {
        key: 'eiken2-rc-2-2',
        skill: 'detail',
        d: 4,
        stem: 'What is one thing we learn about the beetle’s back?',
        right: 'Only some parts of it hold on to water.',
        wrong: [
          ['It pushes water away from the tops of the bumps.', 'reverses-relationship'],
          ['It is easily torn by strong winds.', 'wrong-paragraph'],
          ['It is made of a material that engineers invented.', 'word-match-only'],
        ],
        why: '"Water sticks to the tops of the bumps, but the areas between them push water away." The second choice says the opposite, and it is the nets that tear.',
        ko: '물은 돌기 꼭대기에 붙고 그 사이는 물을 밀어내요("push water away"). 꼭대기가 밀어낸다는 말은 반대이고, 바람에 찢어지는 것은 그물이에요.',
      },
      {
        key: 'eiken2-rc-2-3',
        skill: 'detail',
        d: 3,
        stem: 'Why do villages with nets usually keep another source of water?',
        right: 'The nets do not collect water every day.',
        wrong: [
          ['The nets use too much electricity.', 'word-match-only'],
          ['The water from the nets is not clean.'],
          ['The nets are too expensive to buy.', 'reverses-relationship'],
        ],
        why: '"On days without fog they collect nothing." The nets are cheap and need no electricity, and the passage says nothing about dirty water.',
        ko: '안개가 없는 날에는 물을 전혀 모으지 못해요("they collect nothing"). 그물은 싸고 전기가 필요 없으며, 물이 더럽다는 말은 없어요.',
      },
      {
        key: 'eiken2-rc-2-4',
        skill: 'main-idea',
        d: 5,
        stem: 'What does Pilar Soto think about collecting water from fog?',
        right: 'It is a small source of water that can still improve lives.',
        wrong: [
          ['It will soon provide all the water that dry countries need.', 'too-strong'],
          ['It takes children two hours every morning.', 'detail-as-main-idea'],
          ['It is bad for the beetles that live in the desert.', 'outside-knowledge'],
        ],
        why: 'She says that a net "will never replace a river", but that even a few hundred liters "can change how a child spends the morning". Two hours is the walk to a well.',
        ko: '그물이 강을 대신할 수는 없지만("will never replace a river") 적은 양으로도 아이의 아침이 달라진다고 해요. 두 시간(two hours)은 우물까지 걷는 시간이에요.',
      },
    ],
  },
  {
    passage:
      'The Village That Turned Off Its Lights\n\nThe mountain village of Alder Pass has only four hundred people, but on clear weekends its two small hotels are full. The visitors come to see something that most of them cannot see at home: a dark sky full of stars.\n\nIt began as a way to save money. Ten years ago, the village could not pay its electricity bill, so the council turned off half of the street lights after ten o’clock. Some people were angry and said that the streets would be dangerous. The council promised to turn the lights on again if there were more accidents or crimes. A year later, the numbers had not changed. What had changed was the sky. A teacher named Joan Mercer took her students outside one night, and many of them saw the Milky Way for the first time.\n\nMercer asked the council to go further. The lights that remained were changed to lamps that shine only downward and have a warm color. Shops agreed to switch off their signs at night. Then Mercer and her students began to hold star parties, and people started to come from the city.\n\nThe change has also helped animals. Many night insects fly around bright lights until they die, and birds that travel at night can lose their way. Mercer’s students count moths every summer, and they have found more kinds each year. The children now give talks in other towns. "We don’t tell people to live in the dark," says one of them. "We tell them to put light where they need it, and only when they need it."',
    items: [
      {
        key: 'eiken2-rc-3-1',
        skill: 'detail',
        d: 2,
        stem: 'Why did the village first turn off some of its street lights?',
        right: 'It did not have enough money.',
        wrong: [
          ['It wanted more visitors to come.', 'reverses-relationship'],
          ['It wanted to protect moths.', 'wrong-paragraph'],
          ['It had many accidents on its streets.', 'word-match-only'],
        ],
        why: 'The passage says, "It began as a way to save money." Visitors and moths were results that came later.',
        ko: '"It began as a way to save money"라고 해요. 관광객과 나방은 나중에 나타난 결과예요.',
      },
      {
        key: 'eiken2-rc-3-2',
        skill: 'detail',
        d: 3,
        stem: 'What did the council find after one year?',
        right: 'The streets were as safe as before.',
        wrong: [
          ['There were more crimes at night.', 'reverses-relationship'],
          ['The hotels were full on weekends.', 'wrong-paragraph'],
          ['The number of lights had not changed.', 'word-match-only'],
        ],
        why: 'The council was watching accidents and crimes, and "the numbers had not changed". So darkness had not made the streets more dangerous.',
        ko: '의회가 지켜본 것은 사고와 범죄이고 그 수가 그대로였어요("the numbers had not changed"). 어두워져도 더 위험해지지 않았다는 뜻이에요.',
      },
      {
        key: 'eiken2-rc-3-3',
        skill: 'detail',
        d: 3,
        stem: 'What did Joan Mercer do?',
        right: 'She asked for lamps that send light only to the ground.',
        wrong: [
          ['She promised to turn the lights on again.', 'wrong-paragraph'],
          ['She built two hotels for visitors.', 'word-match-only'],
          ['She stopped students from going out at night.', 'reverses-relationship'],
        ],
        why: 'She "asked the council to go further", and lamps that "shine only downward" were put in. The promise to turn the lights on again came from the council.',
        ko: '의회에 더 나아가자고 했고, 아래로만 비추는("shine only downward") 등으로 바뀌었어요. 불을 다시 켜겠다는 약속은 의회가 한 거예요.',
      },
      {
        key: 'eiken2-rc-3-4',
        skill: 'main-idea',
        d: 4,
        stem: 'What is the message that the students give to other towns?',
        right: 'People should use light more carefully.',
        wrong: [
          ['People should stop using lights at night.', 'too-strong'],
          ['People should count the moths in their towns.', 'detail-as-main-idea'],
          ['People should buy telescopes to study stars.', 'outside-knowledge'],
        ],
        why: 'The student says, "put light where they need it, and only when they need it." The same student says that they "don’t tell people to live in the dark".',
        ko: '필요한 곳에 필요할 때만("only when they need it") 불을 켜자는 말이에요. 어둠 속에서 살라는 것이 아니라고 분명히 말해요.',
      },
    ],
  },
  {
    passage:
      'A Short Sleep in the Afternoon\n\nMost people feel sleepy at some time after lunch. Many believe that the reason is a big meal, but people often feel the same even when they eat very little. Our bodies follow a daily rhythm, and for many of us there is a natural low point in the early afternoon.\n\nSome companies have decided to work with this rhythm. At Tanner Foods, a company with three hundred workers, there is a quiet room with ten reclining chairs. Workers may use it for twenty minutes a day. When the room was opened, few people came. They were afraid that others would think they were lazy. Then the president of the company began to take a nap there every day at one thirty, and soon there was a waiting list.\n\nThe length of a nap is important. After about half an hour, many people enter a deeper sleep, and if they are woken up then, they may feel worse than before. For this reason, a soft bell rings in the room every twenty minutes. The company also closes the room at three o’clock, because sleeping late in the day can make it hard to sleep at night.\n\nHas it worked? Managers at Tanner Foods say that workers make fewer mistakes in the late afternoon than they used to. However, they are careful about the reason. The company also changed its lunch menu and gave people shorter meetings in the same year. "We can’t be sure that it was the naps," says one manager. "But nobody has asked us to take the chairs away."',
    items: [
      {
        key: 'eiken2-rc-4-1',
        skill: 'detail',
        d: 3,
        stem: 'What does the passage say about feeling sleepy after lunch?',
        right: 'It happens even to people who eat small lunches.',
        wrong: [
          ['It is caused only by eating a big meal.', 'reverses-relationship'],
          ['It happens because people sleep late at night.', 'wrong-paragraph'],
          ['It can be stopped by changing the lunch menu.', 'word-match-only'],
        ],
        why: 'People "often feel the same even when they eat very little", because the body has a natural low point then. The big meal is a common belief that the passage corrects.',
        ko: '아주 적게 먹어도("even when they eat very little") 졸린데, 몸의 리듬에 낮은 때가 있기 때문이에요. 많이 먹어서라는 것은 글이 바로잡는 흔한 생각이에요.',
      },
      {
        key: 'eiken2-rc-4-2',
        skill: 'detail',
        d: 4,
        stem: 'Why did more workers begin to use the quiet room?',
        right: 'They saw that the president used it, too.',
        wrong: [
          ['They were told to use it by their managers.', 'reverses-relationship'],
          ['The company bought more comfortable chairs.', 'word-match-only'],
          ['The room began to stay open until later.', 'wrong-paragraph'],
        ],
        why: 'At first workers were afraid of looking lazy. "Then the president of the company began to take a nap there every day", and a waiting list followed.',
        ko: '처음에는 게을러 보일까 봐 걱정했는데, 회장이 매일 낮잠을 자기 시작하자("the president of the company began to take a nap") 대기 명단이 생겼어요.',
      },
      {
        key: 'eiken2-rc-4-3',
        skill: 'main-idea',
        d: 5,
        stem: 'What do managers at Tanner Foods think about the results?',
        right: 'The naps may have helped, but there could be other reasons.',
        wrong: [
          ['The naps are certainly the reason for fewer mistakes.', 'too-strong'],
          ['The company now has shorter meetings.', 'detail-as-main-idea'],
          ['The naps made workers less healthy.', 'outside-knowledge'],
        ],
        why: 'Workers make fewer mistakes, but the menu and meetings also changed, and a manager says, "We can’t be sure that it was the naps." Shorter meetings are only one of those changes.',
        ko: '실수는 줄었지만 메뉴와 회의도 바뀌어서 낮잠 덕분인지 확신할 수 없다고("We can’t be sure") 해요. 회의가 짧아진 것은 그 변화 중 하나일 뿐이에요.',
      },
    ],
  },
];
