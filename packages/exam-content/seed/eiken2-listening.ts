import type { Item } from './author';

/** 영검 2급 형식 리스닝. 한 줄에 한 사람(W:/M:), 이름표가 없으면 내레이션. 직접 작성, 공식 문제 아님 */
export const EIKEN_DIALOGUE_DETAIL: Item[] = [
  {
    key: 'eiken2-dd-1',
    d: 1,
    passage:
      'M: Good evening. Bella Pizza.\nW: Hi, I’d like to order a large mushroom pizza for delivery.\nM: I’m sorry, but our driver is sick, so we can’t deliver tonight. You can pick it up here.\nW: That’s fine. I live nearby. When will it be ready?\nM: In about thirty minutes.\nW: Great. I’ll be there.',
    stem: 'What will the woman do?',
    right: 'Go to the restaurant to get a pizza',
    wrong: [
      ['Have a pizza delivered to her house', 'superseded-detail'],
      ['Take the sick driver to a doctor', 'heard-word-trap'],
      ['Deliver pizzas for the restaurant', 'wrong-person'],
    ],
    why: 'The restaurant cannot deliver tonight, and the woman says, "That’s fine. I live nearby" and "I’ll be there." Delivery was only her first plan.',
    ko: '오늘은 배달이 안 된다고 하자 여자가 "I’ll be there"라고 해요. 배달은 처음 생각이었을 뿐이에요.',
  },
  {
    key: 'eiken2-dd-2',
    d: 2,
    passage:
      'W: Dad, have you seen my library book? It has a red cover.\nM: Did you look in your school bag?\nW: Yes, and under my bed. I was reading it at breakfast.\nM: Oh, your brother cleared the table this morning. He put some magazines on the shelf by the TV.\nW: Let me check. Yes, here it is, under the newspaper!',
    stem: 'Where was the girl’s library book?',
    right: 'On the shelf by the TV',
    wrong: [
      ['Under her bed', 'heard-word-trap'],
      ['In her brother’s school bag', 'wrong-person'],
      ['On the breakfast table', 'superseded-detail'],
    ],
    why: 'Her father says that her brother put things "on the shelf by the TV", and she finds the book there. She had already looked under her bed.',
    ko: '아빠가 동생이 "on the shelf by the TV"에 물건을 두었다고 했고, 거기서 책을 찾았어요. 침대 밑은 이미 찾아본 곳이에요.',
  },
  {
    key: 'eiken2-dd-3',
    d: 2,
    passage:
      'W: Leo, tennis practice is at four on Wednesday, right?\nM: It was, but the junior team needs the court then. We’re starting at five instead.\nW: Oh, I have a piano lesson at six.\nM: Could you stay for just half an hour?\nW: Yes, that would work.',
    stem: 'What time will tennis practice start on Wednesday?',
    right: 'At five o’clock',
    wrong: [
      ['At four o’clock', 'superseded-detail'],
      ['At six o’clock', 'heard-word-trap'],
      ['At half past five'],
    ],
    why: 'The boy says, "We’re starting at five instead." Four o’clock was the old time, and six o’clock is the girl’s piano lesson.',
    ko: '남자가 "We’re starting at five instead"라고 해요. 4시(four)는 원래 시간이고 6시(six)는 여자의 피아노 수업이에요.',
  },
  {
    key: 'eiken2-dd-4',
    d: 3,
    passage:
      'M: Hello. I’d like two tickets for Saturday’s concert, please.\nW: I’m afraid Saturday is sold out. We still have seats for Friday and Sunday.\nM: Friday is no good. I work until nine. How about Sunday?\nW: There are two seats left, but they’re not next to each other.\nM: That’s all right. My sister and I can meet after the show.',
    stem: 'What is true about the tickets the man will buy?',
    right: 'The two seats are apart.',
    wrong: [
      ['They are for the Friday concert.', 'superseded-detail'],
      ['They are cheaper than other tickets.', 'heard-word-trap'],
      ['They are for the man and the woman at the ticket office.', 'wrong-person'],
    ],
    why: 'The woman says that the Sunday seats are "not next to each other", and the man says, "That’s all right." Friday does not work for him because of his job.',
    ko: '일요일 자리는 붙어 있지 않다고("not next to each other") 했고 남자는 괜찮다고 해요. 금요일은 일 때문에 안 된다고 했어요.',
  },
  {
    key: 'eiken2-dd-5',
    d: 3,
    passage:
      'W: Doctor Hill’s office. How can I help you?\nM: Hello, this is Ken Mori. I have an appointment at ten tomorrow, but I have to take an exam in the morning.\nW: I see. The doctor is free at two or at four thirty.\nM: The exam ends at noon, but the bus takes a long time. The later one would be safer.\nW: All right. See you then.',
    stem: 'When will the man see the doctor tomorrow?',
    right: 'At four thirty',
    wrong: [
      ['At two', 'heard-word-trap'],
      ['At ten', 'superseded-detail'],
      ['At noon', 'wrong-person'],
    ],
    why: 'He is offered two o’clock or four thirty and chooses "the later one". Ten o’clock was the first appointment, and noon is when his exam ends.',
    ko: '두 시(two)와 네 시 반(four thirty) 중에서 더 늦은 시간("the later one")을 골랐어요. 열 시는 원래 예약이고 정오는 시험이 끝나는 시간이에요.',
  },
  {
    key: 'eiken2-dd-6',
    d: 2,
    passage:
      'M: Emma, are you taking the train to the lake on Sunday?\nW: I was going to, but tickets are so expensive during the holidays.\nM: My uncle is driving there, and he has one more seat.\nW: Really? Do you think he’d mind?\nM: Not at all. I’ll ask him tonight.\nW: Thank you! Then I’ll make sandwiches for everyone.',
    stem: 'How will the woman probably go to the lake?',
    right: 'In the uncle’s car',
    wrong: [
      ['By train', 'superseded-detail'],
      ['By bicycle', 'heard-word-trap'],
      ['In her own car', 'wrong-person'],
    ],
    why: 'The man’s uncle "is driving there, and he has one more seat", and the woman accepts. The train was her first idea, but it cost too much.',
    ko: '남자의 삼촌이 운전해서 가고 자리가 하나 더 있다고 하자 여자가 받아들였어요. 기차는 처음 생각이었지만 너무 비쌌어요.',
  },
  {
    key: 'eiken2-dd-7',
    d: 4,
    passage:
      'W: Hi, Diego. Can I borrow your tent for the school camp?\nM: I’d lend it to you, but the zipper is broken. Have you asked Mr. Reed? The school has a few.\nW: He said they were all taken.\nM: Then try my cousin Nina. She went camping last week, and she lives on your street.\nW: Good idea. I’ll stop by her house on my way home.',
    stem: 'Whose tent will the woman try to borrow?',
    right: 'Nina’s',
    wrong: [
      ['Diego’s', 'superseded-detail'],
      ['Mr. Reed’s', 'wrong-person'],
      ['The camp’s', 'heard-word-trap'],
    ],
    why: 'Diego’s tent has a broken zipper and the school’s tents "were all taken", so she will visit Nina, who lives on her street.',
    ko: 'Diego의 텐트는 지퍼가 고장 났고 학교 텐트는 모두 나갔어요("were all taken"). 그래서 같은 길에 사는 Nina에게 들르기로 해요.',
  },
  {
    key: 'eiken2-dd-8',
    d: 5,
    passage:
      'W: Excuse me. I bought this jacket here on Monday, but the sleeves are too long.\nM: I can exchange it for a smaller size. Let me see. We don’t have a small in blue, only in green.\nW: Hmm, I really wanted blue. Do your other stores have one?\nM: The one at the airport does. They can send it here by Friday.\nW: I need it for a trip on Thursday. Well, green looks nice, too. I’ll take that one.',
    stem: 'What will the woman do?',
    right: 'Take a green jacket today',
    wrong: [
      ['Wait for a blue jacket until Friday', 'superseded-detail'],
      ['Pick up a jacket at the airport', 'heard-word-trap'],
      ['Get her money back for the jacket'],
    ],
    why: 'A blue one would arrive on Friday, after her Thursday trip, so she says, "green looks nice, too. I’ll take that one." She exchanges the jacket and does not ask for money.',
    ko: '파란색은 여행 다음 날인 금요일에야 오니 초록색을 가져가기로 해요("I’ll take that one"). 교환이지 환불이 아니에요.',
  },
];

export const EIKEN_DIALOGUE_INTENT: Item[] = [
  {
    key: 'eiken2-di-1',
    d: 3,
    passage:
      'W: Hello, Mr. Grant? This is Sara from upstairs. I’m sorry to call so late.\nM: That’s OK. Is something wrong?\nW: Well, my baby has just fallen asleep, and I can hear your piano very clearly.\nM: Oh, I’m sorry! I didn’t know the sound went up that far. I’ll stop now.\nW: Thank you so much. You play beautifully, by the way.',
    stem: 'Why did the woman call the man?',
    right: 'His piano might wake her baby.',
    wrong: [
      ['She enjoys listening to his piano.', 'detail-as-main-idea'],
      ['She wants him to teach her child music.', 'overreach'],
      ['She heard him play the piano at night.', 'misses-reason'],
    ],
    why: 'She says that her baby "has just fallen asleep" and that she can hear the piano. She adds that he plays beautifully only to be kind.',
    ko: '아기가 막 잠들었는데("has just fallen asleep") 피아노 소리가 들린다고 했어요. 아름답게 친다는 말은 친절하게 덧붙인 것일 뿐이에요.',
  },
  {
    key: 'eiken2-di-2',
    d: 2,
    passage:
      'M: Your new apartment looks great, Yuna. Is it far from work?\nW: It takes fifty minutes by train.\nM: Fifty minutes! Your old place was only a short walk away.\nW: I know, but I couldn’t sleep there. Trucks went by all night. Here I can hear birds in the morning.',
    stem: 'Why did the woman move?',
    right: 'Her old apartment was noisy.',
    wrong: [
      ['Her old apartment was far from her job.', 'misses-reason'],
      ['She can hear birds at her new apartment.', 'detail-as-main-idea'],
      ['She started a new job.', 'overreach'],
    ],
    why: 'She could not sleep because "Trucks went by all night." Her old apartment was close to work, not far. The birds are something that she enjoys now.',
    ko: '밤새 트럭이 지나가서("Trucks went by all night") 잠을 잘 수 없었어요. 예전 집은 직장에서 가까웠고, 새소리는 지금 집에서 즐기는 것이에요.',
  },
  {
    key: 'eiken2-di-3',
    d: 3,
    passage:
      'W: Marco, you look worried.\nM: Our science presentation is tomorrow, and Ana has a fever. She has all the slides on her computer.\nW: Can’t she e-mail them to you?\nM: She’s asleep, and I don’t want to wake her up.\nW: Then why don’t you talk to Ms. Bell? She might let you give the presentation next week.\nM: You’re right. I’ll go to the teachers’ room now.',
    stem: 'What will the boy probably do next?',
    right: 'Ask his teacher for more time',
    wrong: [
      ['Call Ana to get the slides', 'detail-as-main-idea'],
      ['Give the presentation by himself', 'overreach'],
      ['Take Ana to the hospital'],
    ],
    why: 'The girl suggests asking Ms. Bell to move the presentation to next week, and he says, "I’ll go to the teachers’ room now." He does not want to wake Ana.',
    ko: 'Bell 선생님께 다음 주로 미뤄 달라고 해 보라는 말에 "I’ll go to the teachers’ room now"라고 해요. Ana를 깨우고 싶어 하지는 않아요.',
  },
  {
    key: 'eiken2-di-4',
    d: 2,
    passage:
      'M: Front desk. How may I help you?\nW: Hello, this is Room 304. My room is freezing. I turned the heater on an hour ago, but only cold air is coming out.\nM: I’m very sorry. I’ll send someone up right away. If it can’t be fixed soon, we’ll move you to another room.\nW: Thank you. In the meantime, could I have an extra blanket?\nM: Of course.',
    stem: 'What is the woman’s problem?',
    right: 'The heater in her room is not working.',
    wrong: [
      ['She has to move to another room.', 'overreach'],
      ['She has been waiting an hour for a blanket.', 'detail-as-main-idea'],
      ['She does not know how to turn on the heater.', 'misses-reason'],
    ],
    why: 'She turned the heater on, but "only cold air is coming out." Changing rooms is only a possibility if the heater cannot be fixed.',
    ko: '히터를 켰는데 찬바람만 나온다고("only cold air is coming out") 했어요. 방을 옮기는 것은 고칠 수 없을 때의 이야기예요.',
  },
  {
    key: 'eiken2-di-5',
    d: 4,
    passage:
      'W: Dad, everyone in my class has a dog. Can we get one, too?\nM: You know I like dogs, Mia. But who would walk it? Your mother and I leave home at seven.\nW: I’d do it! I’d get up early every day.\nM: Hmm. Mrs. Lane next door needs someone to walk her dog this month. Do that every morning, and then we’ll talk again.\nW: Really? I’ll go and see her now!',
    stem: 'Why does the man tell his daughter to walk Mrs. Lane’s dog?',
    right: 'To see if she can take care of a dog',
    wrong: [
      ['To help Mrs. Lane while she is sick', 'overreach'],
      ['Because he does not like dogs', 'misses-reason'],
      ['Because he leaves home at seven', 'detail-as-main-idea'],
    ],
    why: 'He asks, "who would walk it?" and says that they will "talk again" after a month of walks, so this is a test. He says that he likes dogs, and nobody says that Mrs. Lane is sick.',
    ko: '누가 산책시키겠냐고 묻고, 한 달 해 본 뒤 다시 이야기하자고("talk again") 하니 시험해 보는 거예요. 아빠는 개를 좋아한다고 했고, Lane 씨가 아프다는 말은 없어요.',
  },
  {
    key: 'eiken2-di-6',
    d: 1,
    passage:
      'M: Here’s your cheese sandwich, ma’am.\nW: Oh, I ordered the chicken salad.\nM: Did you? I’m sorry. This must be for the next table. I’ll bring your salad in a minute.\nW: Thanks. And could I have some more water, please?\nM: Certainly.',
    stem: 'What is the woman’s problem?',
    right: 'She was given the wrong food.',
    wrong: [
      ['She does not like the cheese in her sandwich.', 'misses-reason'],
      ['She wants some more water.', 'detail-as-main-idea'],
      ['She has been waiting for a long time.', 'overreach'],
    ],
    why: 'She got a cheese sandwich, but she says, "I ordered the chicken salad." The water is an extra request, not the problem.',
    ko: '치즈 샌드위치를 받았는데 "I ordered the chicken salad"라고 했어요. 물은 따로 부탁한 것이지 문제가 아니에요.',
  },
  {
    key: 'eiken2-di-7',
    d: 4,
    passage:
      'W: Did you decide on a summer job, Kaito?\nM: I think so. The beach café pays more, but I’m going to work at the animal hospital.\nW: Isn’t that hard work? You’ll be cleaning cages all day.\nM: Probably. But I want to be an animal doctor, so I’d like to see what they really do.\nW: That makes sense.',
    stem: 'Why did the man choose the animal hospital?',
    right: 'He wants to learn about his future job.',
    wrong: [
      ['He can earn more money there.', 'misses-reason'],
      ['He enjoys cleaning cages.', 'detail-as-main-idea'],
      ['He was not able to get a job at the café.', 'overreach'],
    ],
    why: 'He says, "I want to be an animal doctor, so I’d like to see what they really do." The café pays more, so money was not the reason.',
    ko: '수의사가 되고 싶어서 실제로 무슨 일을 하는지 보고 싶다고("I’d like to see what they really do") 했어요. 돈은 카페가 더 많이 줘요.',
  },
  {
    key: 'eiken2-di-8',
    d: 3,
    passage:
      'M: Oh no, the last bus has already left!\nW: Are you sure? The sign says ten forty.\nM: That’s for weekdays. Today is Sunday, so it left at ten fifteen.\nW: Should we call a taxi?\nM: It’s only two kilometers, and the rain has stopped. Let’s save our money.\nW: All right. But let’s go by the main street. It’s brighter.',
    stem: 'What will the man and the woman probably do?',
    right: 'Walk home',
    wrong: [
      ['Take a taxi', 'detail-as-main-idea'],
      ['Wait for the next bus', 'misses-reason'],
      ['Go shopping on the main street', 'overreach'],
    ],
    why: 'The last bus has gone, and he does not want to pay for a taxi: "It’s only two kilometers" and "Let’s save our money." So they will walk by the brighter street.',
    ko: '막차는 떠났고, "It’s only two kilometers", "Let’s save our money"라고 하니 택시 대신 밝은 길로 걸어갈 거예요.',
  },
];

export const EIKEN_PASSAGE_DETAIL: Item[] = [
  {
    key: 'eiken2-pd-1',
    d: 2,
    passage:
      'Thank you for shopping at Weston Department Store. Our winter sale starts today. All coats and boots on the third floor are half price until Sunday. Hats and gloves are not in the sale, but if you buy a coat, you can choose one pair of gloves for free. Show your receipt at the counter by the elevator to get them.',
    stem: 'How can shoppers get free gloves?',
    right: 'By buying a coat',
    wrong: [
      ['By buying a hat', 'wrong-person'],
      ['By coming to the store on Sunday', 'heard-word-trap'],
      ['By paying half price for boots'],
    ],
    why: 'The announcement says, "if you buy a coat, you can choose one pair of gloves for free." Boots are half price, but they do not come with gloves.',
    ko: '"if you buy a coat, you can choose one pair of gloves for free"라고 해요. 부츠는 반값이지만 장갑은 주지 않아요.',
  },
  {
    key: 'eiken2-pd-2',
    d: 3,
    passage:
      'Rosa is a nurse, and she sits very little at work, but she was often tired. Her doctor told her to get some exercise. She tried swimming first, but the pool was always crowded. Then a friend invited her to run in the park before work. Now they run three mornings a week, and Rosa is planning to join a ten-kilometer race in May.',
    stem: 'What does Rosa do now for exercise?',
    right: 'She runs with a friend.',
    wrong: [
      ['She swims at a pool.', 'superseded-detail'],
      ['She walks to the hospital.', 'heard-word-trap'],
      ['She races every week in the park.'],
    ],
    why: 'Swimming was the first thing that she tried. Now "they run three mornings a week". The race is a plan for May, not something she does every week.',
    ko: '수영은 처음에 해 본 것이고, 지금은 친구와 일주일에 세 번("three mornings a week") 달려요. 대회는 5월(May) 계획이에요.',
  },
  {
    key: 'eiken2-pd-3',
    d: 2,
    passage:
      'Good morning, and welcome to Green Hill Zoo. We have happy news. Our giraffe, Luna, had a baby last Tuesday. Mother and baby need rest, so the giraffe house is closed this week. From next Monday, you can see them for one hour each day, starting at eleven. Until then, you can watch a video of the baby at the information center.',
    stem: 'What can visitors do this week?',
    right: 'Watch a video of the baby giraffe',
    wrong: [
      ['See the baby giraffe for an hour', 'superseded-detail'],
      ['Enter the giraffe house at eleven', 'heard-word-trap'],
      ['Choose a name for the baby giraffe'],
    ],
    why: 'The giraffe house is closed this week, but "Until then, you can watch a video". Visits for one hour a day begin next Monday.',
    ko: '이번 주에는 기린 집이 문을 닫지만 "you can watch a video"라고 해요. 하루 한 시간(one hour) 관람은 다음 월요일부터예요.',
  },
  {
    key: 'eiken2-pd-4',
    d: 3,
    passage:
      'Ben worked for a computer company for twenty years. One day, his grandmother gave him her old notebook of bread recipes. Ben had never baked before, and his first loaves were as hard as stones. He practiced every weekend, and his neighbors began to ask for his bread. Last spring, he left his company and opened a small bakery. His grandmother helps him there on Saturdays.',
    stem: 'What did Ben’s grandmother give him?',
    right: 'A notebook of recipes',
    wrong: [
      ['A loaf of bread', 'heard-word-trap'],
      ['An old computer', 'wrong-person'],
      ['Money to open a bakery'],
    ],
    why: 'The passage says, "his grandmother gave him her old notebook of bread recipes." The computer company was his job.',
    ko: '"his grandmother gave him her old notebook of bread recipes"라고 했어요. 컴퓨터는 그가 다니던 회사와 관련된 말이에요.',
  },
  {
    key: 'eiken2-pd-5',
    d: 4,
    passage:
      'Listen carefully, everyone. Tomorrow’s trip to the science museum has changed a little. The bus was going to leave at nine, but the road by the river is closed, so we will leave at eight thirty. Please meet at the school gate, not in the gym. Bring a lunch and a pen. You do not need money, because the school has paid for the tickets.',
    stem: 'What should the students do tomorrow?',
    right: 'Come to the school gate by eight thirty',
    wrong: [
      ['Meet in the gym before the trip', 'superseded-detail'],
      ['Bring money for their tickets', 'heard-word-trap'],
      ['Get on the bus at nine o’clock'],
    ],
    why: 'The bus will now leave at eight thirty, and students must meet "at the school gate, not in the gym". The school has already paid for the tickets.',
    ko: '버스가 8시 30분(eight thirty)에 떠나고 체육관이 아니라 교문("at the school gate")에서 모여요. 표 값은 학교가 이미 냈어요.',
  },
  {
    key: 'eiken2-pd-6',
    d: 5,
    passage:
      'A small fish called the archerfish hunts in an unusual way. It lives in rivers, but it often eats insects that sit on leaves above the water. When it finds an insect, it shoots a line of water from its mouth and knocks the insect down. Young archerfish are not good at this. They often miss, and they seem to get better by watching older fish and trying again and again.',
    stem: 'How do young archerfish become better hunters?',
    right: 'By practicing and watching older fish',
    wrong: [
      ['By jumping onto leaves above the water', 'heard-word-trap'],
      ['By moving to a different river'],
      ['By eating insects that older fish have caught', 'wrong-person'],
    ],
    why: 'The passage says they improve "by watching older fish and trying again and again". Insects sit on the leaves; the fish stay in the water.',
    ko: '나이 든 물고기를 보고 계속 시도하면서("by watching older fish and trying again and again") 나아져요. 잎 위에 있는 것은 곤충이에요.',
  },
  {
    key: 'eiken2-pd-7',
    d: 3,
    passage:
      'Good afternoon. This is your captain speaking. We are now flying over the ocean, and the weather ahead is good. We left forty minutes late because of snow, but the wind is helping us, so we expect to land only ten minutes behind schedule. Dinner will be served in half an hour. Passengers with connecting flights, please speak to a member of the cabin crew.',
    stem: 'What does the captain say about the flight?',
    right: 'It will arrive about ten minutes late.',
    wrong: [
      ['It will arrive about forty minutes late.', 'superseded-detail'],
      ['It will land in thirty minutes.', 'heard-word-trap'],
      ['It will fly through heavy snow.'],
    ],
    why: 'The plane left forty minutes late, but it will land "only ten minutes behind schedule". Half an hour is the time until dinner, and the snow was at the start of the trip.',
    ko: '40분(forty) 늦게 떠났지만 10분만("only ten minutes") 늦게 도착할 거예요. 30분(half an hour) 뒤는 저녁 식사이고, 눈은 출발할 때의 일이에요.',
  },
  {
    key: 'eiken2-pd-8',
    d: 4,
    passage:
      'Every October, the town of Millbrook holds a lantern walk. It began one hundred years ago, when the town had no street lights. Farmers carried lanterns to walk home together after the harvest. Today there are plenty of lights, but on this night the town turns them off. Children make their lanterns from paper at school, and the oldest person in town walks at the front.',
    stem: 'What happens on the night of the lantern walk?',
    right: 'The street lights are turned off.',
    wrong: [
      ['Farmers sell lanterns to children.', 'wrong-person'],
      ['New street lights are put up.', 'heard-word-trap'],
      ['The youngest child walks at the front.'],
    ],
    why: 'The town has many lights now, "but on this night the town turns them off". Farmers carried lanterns long ago, and today the oldest person walks first.',
    ko: '지금은 가로등이 많지만 그날 밤에는 끈다고("the town turns them off") 해요. 농부 이야기는 옛날 일이고, 맨 앞에는 가장 나이 많은 사람이 걸어요.',
  },
];

export const EIKEN_PASSAGE_MAIN: Item[] = [
  {
    key: 'eiken2-pm-1',
    d: 3,
    passage:
      'Hana worked at a bank for eight years. The pay was good, but she was happiest on Wednesday evenings, when she taught math to children at the community center. One night, a boy who had always hated math told her that he wanted to be an engineer. The next month, Hana began to study at night to become a teacher. She will start teaching at a junior high school in April.',
    stem: 'Why did Hana decide to change her job?',
    right: 'She found that she enjoyed teaching children.',
    wrong: [
      ['She was not paid enough at the bank.', 'misses-reason'],
      ['She studied at night.', 'detail-as-main-idea'],
      ['She wanted to become an engineer.', 'overreach'],
    ],
    why: 'She "was happiest" when she taught children, and the boy’s words led her to act. The pay at the bank was good, and it was the boy who wanted to be an engineer.',
    ko: '아이들을 가르칠 때 가장 행복했고("was happiest") 소년의 말이 계기가 됐어요. 은행 월급은 좋았고, 엔지니어가 되고 싶다고 한 것은 소년이에요.',
  },
  {
    key: 'eiken2-pm-2',
    d: 4,
    passage:
      'Long ago, people in some mountain villages baked bread only once or twice a year. Wood for the ovens was hard to get, so several families shared one large oven and baked for the whole winter at the same time. The bread became so hard that people had to cut it with a special knife and put it in soup. Some villages still bake together once a year, not because they need to, but because they enjoy it.',
    stem: 'Why did the villagers bake only once or twice a year?',
    right: 'They did not have much wood.',
    wrong: [
      ['They enjoyed baking with other families.', 'misses-reason'],
      ['They ate their bread in soup.', 'detail-as-main-idea'],
      ['They did not like the taste of bread.', 'overreach'],
    ],
    why: '"Wood for the ovens was hard to get", so they baked a lot at one time. Enjoyment is the reason some villages still do it today, not the reason long ago.',
    ko: '오븐에 쓸 나무를 구하기 어려워서("Wood for the ovens was hard to get") 한 번에 많이 구웠어요. 즐거워서 하는 것은 옛날이 아니라 오늘날의 이유예요.',
  },
  {
    key: 'eiken2-pm-3',
    d: 2,
    passage:
      'When Leo entered high school, he joined the photography club because he had a new camera. The members were kind, but they usually took pictures alone, and Leo wanted to talk with people. In June, a classmate took him to watch the drama club. He loved the noise and the laughter. He joined the next day, and now he takes photos of their plays.',
    stem: 'Why did Leo leave the photography club?',
    right: 'He wanted to spend more time with others.',
    wrong: [
      ['The members were not kind to him.', 'overreach'],
      ['He lost interest in taking photos.', 'misses-reason'],
      ['He had bought a new camera.', 'detail-as-main-idea'],
    ],
    why: 'Members "usually took pictures alone, and Leo wanted to talk with people." He still takes photos, so he did not lose interest, and the members were kind.',
    ko: '회원들은 보통 혼자 사진을 찍었고 Leo는 사람들과 이야기하고 싶었어요("wanted to talk with people"). 지금도 사진을 찍으니 흥미를 잃은 것은 아니에요.',
  },
  {
    key: 'eiken2-pm-4',
    d: 1,
    passage:
      'Attention, shoppers. A small blue backpack was found near the ice cream on the second floor. There is a picture of a train on the front, and there is a child’s hat inside. If it belongs to your child, please come to the customer service desk next to the main entrance. Thank you.',
    stem: 'What is the main purpose of this announcement?',
    right: 'To find the owner of a bag',
    wrong: [
      ['To tell shoppers about a sale on ice cream', 'detail-as-main-idea'],
      ['To help a child who is lost', 'overreach'],
      ['To say where children’s hats are sold', 'misses-reason'],
    ],
    why: 'A backpack "was found", and the owner is asked to come to the customer service desk. The child is not lost; only the bag is.',
    ko: '가방을 발견했으니("was found") 주인은 고객 서비스 데스크로 오라는 안내예요. 아이를 잃어버린 것이 아니라 가방만 주인을 찾고 있어요.',
  },
  {
    key: 'eiken2-pm-5',
    d: 3,
    passage:
      'For ninety years, the clock on the town hall of Sandy Bay told everyone the time. Last winter it stopped, and the parts were too old to buy. The mayor wanted to put in a digital clock, but students at the technical high school asked for a chance to repair it. They made the missing parts themselves. When the bell rang again in June, hundreds of people came to listen.',
    stem: 'What did the students do?',
    right: 'They made the old clock work again.',
    wrong: [
      ['They bought new parts for the clock.', 'misses-reason'],
      ['They put in a digital clock.', 'overreach'],
      ['They came to hear the bell.', 'detail-as-main-idea'],
    ],
    why: 'They "made the missing parts themselves", and then the bell rang again. The parts could not be bought, and the digital clock was only the mayor’s idea.',
    ko: '학생들이 없는 부품을 직접 만들어서("made the missing parts themselves") 종이 다시 울렸어요. 부품은 살 수 없었고 디지털시계는 시장의 생각이었을 뿐이에요.',
  },
  {
    key: 'eiken2-pm-6',
    d: 3,
    passage:
      'Naoki loved his car, but he lived in the city and drove it only twice a month. Every year he paid for parking, insurance, and repairs. Last year he wrote down all the costs and was surprised. For the same money, he could take a taxi every weekend. He sold the car in March. Now he rents one when he visits his parents in the country.',
    stem: 'Why did Naoki sell his car?',
    right: 'It cost too much for how little he used it.',
    wrong: [
      ['He can take taxis on weekends.', 'detail-as-main-idea'],
      ['He stopped visiting his parents.', 'overreach'],
      ['It broke down too often.', 'misses-reason'],
    ],
    why: 'He "drove it only twice a month" but was surprised by "all the costs". He still visits his parents in a rented car, and we do not hear that the car broke down often.',
    ko: '한 달에 두 번만("only twice a month") 타는데 드는 비용을 모두 적어 보고 놀랐어요. 부모님은 지금도 빌린 차로 찾아가고, 차가 자주 고장 났다는 말은 없어요.',
  },
  {
    key: 'eiken2-pm-7',
    d: 2,
    passage:
      'Here is the evening weather report. A strong storm is moving toward the coast and will arrive around midnight. Heavy rain and strong winds will continue until tomorrow afternoon. If you live near the river, please move your car to higher ground before you go to bed. Train companies may stop some morning trains, so check their websites before you leave home.',
    stem: 'What are people near the river asked to do?',
    right: 'Move their cars before the storm comes',
    wrong: [
      ['Check the train websites tonight', 'detail-as-main-idea'],
      ['Leave their homes before midnight', 'overreach'],
      ['Go home by train this evening', 'misses-reason'],
    ],
    why: 'They are asked to move their cars "to higher ground" before going to bed. The report does not tell them to leave their homes, and train information is for the morning.',
    ko: '자기 전에 차를 높은 곳으로("to higher ground") 옮기라고 해요. 집을 떠나라는 말은 없고, 기차 정보는 아침에 나가기 전에 확인하라고 했어요.',
  },
  {
    key: 'eiken2-pm-8',
    d: 5,
    passage:
      'Sam’s grandfather lives alone on an island. Sam used to call him every week, but his grandfather could not hear well and always said that everything was fine. So Sam started writing letters. To his surprise, long letters came back. His grandfather wrote about his childhood, his boat, and even the days when he felt lonely. Sam keeps every letter in a box and hopes to make a book of them.',
    stem: 'What surprised Sam?',
    right: 'His grandfather shared much more in letters than on the phone.',
    wrong: [
      ['His grandfather lived alone on an island.', 'detail-as-main-idea'],
      ['His grandfather had already written a book.', 'overreach'],
      ['His grandfather could not hear well.', 'misses-reason'],
    ],
    why: 'On the phone his grandfather "always said that everything was fine", but his letters were long and told of lonely days. Poor hearing is why Sam began to write, not what surprised him.',
    ko: '전화로는 늘 괜찮다고만("everything was fine") 하던 할아버지가 편지에는 외로웠던 날까지 길게 썼어요. 귀가 잘 안 들리는 것은 편지를 쓰기 시작한 이유이지 놀란 점이 아니에요.',
  },
];
