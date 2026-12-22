import type { Item } from './author';

/** 영검 2급 형식 읽기 Part 1·2. 직접 작성, 공식 문제 아님 */
export const EIKEN_WORDS: Item[] = [
  {
    key: 'eiken2-wd-1',
    d: 2,
    passage:
      'The small restaurant has an excellent ______ in town. People often wait an hour because their friends told them how good the food is.',
    right: 'reputation',
    wrong: [
      ['reservation', 'topic-word'],
      ['repetition', 'similar-form'],
      ['disadvantage', 'opposite-meaning'],
    ],
    why: 'People wait because friends say the food is good, so the restaurant is known to be good: it has an excellent "reputation". "Reservation" is a restaurant word, but it means booking a table.',
    ko: '친구들이 음식이 맛있다고 말해서 사람들이 기다리므로, 평판이 좋다는 뜻의 "reputation"이 맞아요. "reservation"은 식당과 관련 있지만 예약이라는 뜻이에요.',
  },
  {
    key: 'eiken2-wd-2',
    d: 2,
    passage:
      'Because of the typhoon, the school decided to ______ the sports festival. It will now be held next weekend.',
    right: 'postpone',
    wrong: [
      ['compete', 'topic-word'],
      ['continue', 'opposite-meaning'],
      ['propose', 'similar-form'],
    ],
    why: 'The festival "will now be held next weekend", so it was moved to a later date: "postpone". "Continue" would mean that they did not stop for the typhoon.',
    ko: '축제가 다음 주말에 열린다고 했으니 미룬다는 뜻의 "postpone"이 맞아요. "continue"라면 태풍에도 계속했다는 뜻이에요.',
  },
  {
    key: 'eiken2-wd-3',
    d: 3,
    passage:
      'It was ______ that Kaito had not done his homework. When the teacher asked him about it, his face turned red and he looked at the floor.',
    right: 'obvious',
    wrong: [
      ['educational', 'topic-word'],
      ['uncertain', 'opposite-meaning'],
      ['previous', 'similar-form'],
    ],
    why: 'His red face made the truth easy to see, and "obvious" means easy to see or understand. "Uncertain" is the opposite, because nobody needed to guess.',
    ko: '얼굴이 빨개져서 누구나 알 수 있었으니 분명하다는 뜻의 "obvious"가 맞아요. "uncertain"은 확실하지 않다는 반대 뜻이에요.',
  },
  {
    key: 'eiken2-wd-4',
    d: 2,
    passage:
      'When Emi moved to Canada, she could not understand her classmates. However, her English ______ improved, and after a year she could enjoy their jokes.',
    right: 'gradually',
    wrong: [
      ['fluently', 'topic-word'],
      ['suddenly', 'opposite-meaning'],
      ['generally', 'similar-form'],
    ],
    why: 'It took a year, so her English got better little by little: "gradually". "Suddenly" would mean that it changed in a moment.',
    ko: '1년이 걸렸으니 조금씩 늘었다는 뜻의 "gradually"가 맞아요. "suddenly"는 갑자기라는 반대 뜻이에요.',
  },
  {
    key: 'eiken2-wd-5',
    d: 1,
    passage:
      'A: This is my first visit to Kyoto. Which temple should I see?\nB: I ______ the one on the hill. The view from there is beautiful.',
    right: 'recommend',
    wrong: [
      ['pray', 'topic-word'],
      ['refuse', 'opposite-meaning'],
      ['recognize', 'similar-form'],
    ],
    why: 'B gives advice and a reason ("The view from there is beautiful"), and "recommend" means to say that something is good to choose. "Recognize" looks similar but means to know something you have seen before.',
    ko: 'B가 이유까지 말하며 권하고 있으니 추천한다는 뜻의 "recommend"가 맞아요. "recognize"는 모양이 비슷하지만 알아본다는 뜻이에요.',
  },
  {
    key: 'eiken2-wd-6',
    d: 3,
    passage:
      'It did not rain for three months, so the island had a serious water ______. People were asked to take shorter showers.',
    right: 'shortage',
    wrong: [
      ['temperature', 'topic-word'],
      ['supply', 'opposite-meaning'],
      ['storage', 'similar-form'],
    ],
    why: 'Without rain there was not enough water, and a "shortage" means not having enough. "Storage" looks similar but means keeping things for later.',
    ko: '비가 오지 않아 물이 모자랐으니 부족하다는 뜻의 "shortage"가 맞아요. "storage"는 모양이 비슷하지만 저장이라는 뜻이에요.',
  },
  {
    key: 'eiken2-wd-7',
    d: 3,
    passage:
      'Last year Mr. Hill failed to climb the mountain because of heavy snow. His second ______ was successful, and he reached the top in June.',
    right: 'attempt',
    wrong: [
      ['height', 'topic-word'],
      ['defeat', 'opposite-meaning'],
      ['attention', 'similar-form'],
    ],
    why: 'He tried once and failed, then tried again, and an "attempt" is an act of trying. "Defeat" means losing, which cannot be "successful".',
    ko: '한 번 실패하고 다시 도전했으니 시도라는 뜻의 "attempt"가 맞아요. "defeat"는 패배라서 "successful"과 어울리지 않아요.',
  },
  {
    key: 'eiken2-wd-8',
    d: 3,
    passage:
      'At the animal shelter, each volunteer is ______ for two dogs. He or she must feed them, walk them, and keep their beds clean.',
    right: 'responsible',
    wrong: [
      ['friendly', 'topic-word'],
      ['careless', 'opposite-meaning'],
      ['reasonable', 'similar-form'],
    ],
    why: 'The next sentence lists duties, and "be responsible for" means having the duty to take care of something. "Careless" is the opposite of what a good volunteer should be.',
    ko: '다음 문장에 맡은 일이 나오므로 책임진다는 뜻의 "be responsible for"가 맞아요. "careless"는 부주의하다는 반대 뜻이에요.',
  },
  {
    key: 'eiken2-wd-9',
    d: 4,
    passage:
      'The new air conditioner ______ only half as much electricity as the old one, so the family’s bills have become much lower.',
    right: 'consumes',
    wrong: [
      ['cools', 'topic-word'],
      ['produces', 'opposite-meaning'],
      ['consists', 'similar-form'],
    ],
    why: 'Lower bills mean the machine uses less electricity, and "consume" means to use up. "Produces" is the opposite, because an air conditioner does not make electricity.',
    ko: '요금이 줄었으니 전기를 덜 쓴다는 뜻이고, "consume"은 소비한다는 뜻이에요. "produces"는 만들어 낸다는 반대 뜻이에요.',
  },
  {
    key: 'eiken2-wd-10',
    d: 4,
    passage:
      'The factory changed the order of the machines so that workers could work more ______. Now they make the same number of toys in less time.',
    right: 'efficiently',
    wrong: [
      ['mechanically', 'topic-word'],
      ['wastefully', 'opposite-meaning'],
      ['sufficiently', 'similar-form'],
    ],
    why: 'Making the same number "in less time" is working "efficiently". "Sufficiently" looks similar but means "enough".',
    ko: '같은 양을 더 짧은 시간에 만드니 효율적이라는 뜻의 "efficiently"가 맞아요. "sufficiently"는 모양이 비슷하지만 충분히라는 뜻이에요.',
  },
  {
    key: 'eiken2-wd-11',
    d: 4,
    passage:
      'Mina found an old book about her family. She learned that her ______ came to this village by boat more than two hundred years ago.',
    right: 'ancestors',
    wrong: [
      ['sailors', 'topic-word'],
      ['descendants', 'opposite-meaning'],
      ['answers', 'similar-form'],
    ],
    why: 'Family members who lived two hundred years ago are "ancestors". "Descendants" are the opposite: the children and grandchildren who come later.',
    ko: '200년(two hundred years) 전에 살았던 가족은 조상이라는 뜻의 "ancestors"예요. "descendants"는 나중에 태어난 자손이라는 반대 뜻이에요.',
  },
  {
    key: 'eiken2-wd-12',
    d: 5,
    passage:
      'The artist did not want her sand drawings to be ______. She enjoyed watching the waves wash them away every evening.',
    right: 'permanent',
    wrong: [
      ['colorful', 'topic-word'],
      ['temporary', 'opposite-meaning'],
      ['prominent', 'similar-form'],
    ],
    why: 'She liked it when the drawings disappeared, so she did not want them to last forever, or be "permanent". Be careful with "did not want": the drawings were in fact "temporary".',
    ko: '그림이 사라지는 것을 좋아했으니 영원히 남는("permanent") 것을 원하지 않았어요. "did not want"에 주의하세요. 실제 그림은 "temporary"했지만, 원하지 않은 것은 그 반대예요.',
  },
];

export const EIKEN_PHRASES: Item[] = [
  {
    key: 'eiken2-ph-1',
    d: 1,
    passage:
      'A: Why are you going out again?\nB: I was making a cake, but I ______ sugar. I need to buy some more.',
    right: 'ran out of',
    wrong: [
      ['ran away from', 'same-verb'],
      ['went outside', 'word-by-word'],
      ['took care of', 'ignores-context'],
    ],
    why: 'B needs to buy more sugar because there was none left, and "run out of" means to use all of something. "Run away from" shares the verb "run" but means to escape.',
    ko: '설탕을 더 사야 하니 다 떨어졌다는 뜻의 "ran out of"가 맞아요. "ran away from"은 같은 동사 "run"을 쓰지만 도망갔다는 뜻이에요.',
  },
  {
    key: 'eiken2-ph-2',
    d: 3,
    passage:
      'Rina’s neighbor practices the drums every night. She could not ______ the noise any longer, so she finally spoke to him about it.',
    right: 'put up with',
    wrong: [
      ['put off', 'same-verb'],
      ['hear about', 'word-by-word'],
      ['look up to', 'ignores-context'],
    ],
    why: 'She spoke to him because she could not accept the noise any more, and "put up with" means to accept something unpleasant. "Put off" means to delay.',
    ko: '소음을 더는 참을 수 없어서 말했으니 참는다는 뜻의 "put up with"가 맞아요. "put off"는 미룬다는 뜻이에요.',
  },
  {
    key: 'eiken2-ph-3',
    d: 2,
    passage:
      'Mr. Sato was offered a job in Osaka, but he ______ because he did not want to live far from his parents.',
    right: 'turned it down',
    wrong: [
      ['turned it on', 'same-verb'],
      ['went down there', 'word-by-word'],
      ['took it over', 'ignores-context'],
    ],
    why: 'He did not want to live far away, so he said no to the job, and "turn down" means to refuse. "Turn on" shares the verb but means to start a machine.',
    ko: '멀리 살고 싶지 않아서 거절했으니 "turned it down"이 맞아요. "turned it on"은 같은 동사지만 기계를 켠다는 뜻이에요.',
  },
  {
    key: 'eiken2-ph-4',
    d: 2,
    passage:
      'My brother has too many old comic books. Our mother told him to ______ some of them because his room was full.',
    right: 'get rid of',
    wrong: [
      ['get along with', 'same-verb'],
      ['read through', 'word-by-word'],
      ['add to', 'ignores-context'],
    ],
    why: 'The room was full, so he had to throw some away or give them to someone, and that is "get rid of". "Get along with" is about being friendly with people.',
    ko: '방이 가득 차서 치워야 했으니 없앤다는 뜻의 "get rid of"가 맞아요. "get along with"는 사람과 잘 지낸다는 뜻이에요.',
  },
  {
    key: 'eiken2-ph-5',
    d: 1,
    passage:
      'Dear Grandma, we are going to stay with you for ten days this summer. I am really ______ your apple pie!',
    right: 'looking forward to',
    wrong: [
      ['looking after', 'same-verb'],
      ['seeing in front', 'word-by-word'],
      ['giving up on', 'ignores-context'],
    ],
    why: '"Look forward to" means to feel happy about something that will happen, and the visit is this summer. "Look after" means to take care of someone.',
    ko: '앞으로 있을 일을 기대한다는 뜻의 "look forward to"가 맞아요. "look after"는 돌본다는 뜻이에요.',
  },
  {
    key: 'eiken2-ph-6',
    d: 4,
    passage:
      'The train was late, so the class arrived at the museum at eleven. To ______ the lost time, they skipped the film and went straight to the dinosaur hall.',
    right: 'make up for',
    wrong: [
      ['make fun of', 'same-verb'],
      ['look back at', 'word-by-word'],
      ['run short of', 'ignores-context'],
    ],
    why: 'They skipped the film to win back the time they had lost, and "make up for" means to replace something lost. "Make fun of" means to laugh at someone.',
    ko: '잃은 시간을 되찾으려고 영화를 건너뛰었으니 보충한다는 뜻의 "make up for"가 맞아요. "make fun of"는 놀린다는 뜻이에요.',
  },
  {
    key: 'eiken2-ph-7',
    d: 3,
    passage:
      'Scientists at the university ______ an experiment to find out how much sleep mice need. It took them two years to finish it.',
    right: 'carried out',
    wrong: [
      ['carried away', 'same-verb'],
      ['brought outside', 'word-by-word'],
      ['called for', 'ignores-context'],
    ],
    why: '"Carry out an experiment" means to do it, and "it took them two years to finish it" shows that they really did it. "Called for" would only mean that they asked for one.',
    ko: '"Carry out an experiment"는 실험을 한다는 뜻이고, 끝내는 데 2년이 걸렸으니 실제로 한 거예요. "called for"는 요구했다는 뜻일 뿐이에요.',
  },
  {
    key: 'eiken2-ph-8',
    d: 3,
    passage:
      'A: I heard the baseball game was ______. What happened?\nB: The rain made the field too wet to play on. They will choose a new date tomorrow.',
    right: 'called off',
    wrong: [
      ['called on', 'same-verb'],
      ['spoken out', 'word-by-word'],
      ['carried on', 'ignores-context'],
    ],
    why: 'The game was not played, and "call off" means to cancel. "Carried on" would mean that the game continued, which the rain made impossible.',
    ko: '경기가 열리지 않았으니 취소한다는 뜻의 "called off"가 맞아요. "carried on"은 계속했다는 뜻인데 비 때문에 할 수 없었어요.',
  },
  {
    key: 'eiken2-ph-9',
    d: 4,
    passage:
      'The students needed a name for their new café. After talking for an hour, Yuto finally ______ one that everybody liked.',
    right: 'came up with',
    wrong: [
      ['came across to', 'same-verb'],
      ['went up to', 'word-by-word'],
      ['did away with', 'ignores-context'],
    ],
    why: 'They needed a name and Yuto thought of one, and "come up with" means to think of an idea. "Did away with" means to remove something.',
    ko: '이름이 필요했고 Yuto가 생각해 냈으니 "come up with"가 맞아요. "did away with"는 없앴다는 뜻이에요.',
  },
];

export const EIKEN_CLOZE: Item[] = [
  {
    key: 'eiken2-cl-1',
    d: 2,
    passage:
      'Many towns now lend bicycles to visitors. People can take a bicycle from one station and return it to another. This is cheap and good for the environment. ______, there are some problems. In the town of Marlow, most visitors ride down the hill to the beach but go back by bus. Every evening, a truck has to carry the bicycles up the hill again.',
    right: 'On the other hand',
    wrong: [
      ['As a result', 'contrast-vs-result'],
      ['For example', 'reads-one-sentence'],
      ['In the same way'],
    ],
    why: 'The text first gives good points and then "some problems", so a contrast is needed: "On the other hand". "As a result" would mean that the good points cause the problems.',
    ko: '좋은 점을 말한 뒤 "some problems"가 나오므로 대조를 나타내는 "On the other hand"가 맞아요. "As a result"라면 좋은 점 때문에 문제가 생긴다는 뜻이 돼요.',
  },
  {
    key: 'eiken2-cl-2',
    d: 3,
    passage:
      'The public library in Fernhill lends more than books. On the second floor, people can borrow hammers, sewing machines, and even tents. The idea came from a librarian who noticed that many tools are used only once or twice a year. She thought that families could save money if they ______. The service has become so popular that some tools must be reserved a month before.',
    right: 'shared these things with others',
    wrong: [
      ['read more books at home', 'reads-one-sentence'],
      ['learned to make their own tools', 'true-but-off-topic'],
      ['bought tools of better quality'],
    ],
    why: 'Tools are used "only once or twice a year", so many families can use the same ones and save money by sharing. Buying better tools would cost more, not less.',
    ko: '도구는 1년에 한두 번만 쓰니 여러 집이 함께 쓰면 돈을 아낄 수 있어요. 더 좋은 도구를 사면 돈이 더 들어요.',
  },
  {
    key: 'eiken2-cl-3',
    d: 4,
    passage:
      'Most small birds sing early in the morning, but a few birds in cities sing at night. Some people believed that street lights confused these birds. A group of researchers studied one city park for two years and found a different reason. The birds near the busiest roads sang at night, even where there were no lights. The researchers think that the birds do this because ______. At night, when there are fewer cars, their songs can be heard by other birds.',
    right: 'the days are too noisy',
    wrong: [
      ['the lights are too bright', 'reads-one-sentence'],
      ['they cannot find food', 'true-but-off-topic'],
      ['there are fewer trees'],
    ],
    why: 'The birds near "the busiest roads" sang at night, and at night "there are fewer cars", so noise is the reason. Light cannot be the reason because they sang "even where there were no lights".',
    ko: '가장 붐비는 길 근처의 새들이 차가 적은 밤에 울었으니 이유는 소음이에요. 불빛이 없는 곳에서도 울었으므로 빛은 이유가 될 수 없어요.',
  },
  {
    key: 'eiken2-cl-4',
    d: 3,
    passage:
      'As the number of children falls, many schools in the countryside are closing. Some towns have found new uses for the empty buildings. In Tanabe Village, an old elementary school is now a small hotel. Guests sleep in the classrooms and eat lunch from school trays. The hotel is run by people who once studied there. They say they are happy because the building ______. Every weekend, the hallways are full of voices.',
    right: 'is full of life again',
    wrong: [
      ['will be a school again', 'reads-one-sentence'],
      ['is close to the city', 'true-but-off-topic'],
      ['was sold for a high price'],
    ],
    why: 'The last sentence explains the feeling: "the hallways are full of voices". So the building is lively again, although it is now a hotel and not a school.',
    ko: '마지막 문장 "the hallways are full of voices"가 이유를 보여 줘요. 건물이 다시 활기를 찾았다는 뜻이고, 이제는 학교가 아니라 호텔이에요.',
  },
  {
    key: 'eiken2-cl-5',
    d: 3,
    passage:
      'On a farm in the north, a robot now helps to sort carrots. It takes a picture of each carrot and moves the ones with cuts or spots into a different box. Before the robot came, four workers did this job by hand for ten hours a day, and their backs often hurt. ______, the workers have time for other jobs, such as talking with customers and planning next year’s fields.',
    right: 'Thanks to the machine',
    wrong: [
      ['In spite of this', 'contrast-vs-result'],
      ['Before that time', 'reads-one-sentence'],
      ['Just like the carrots', 'true-but-off-topic'],
    ],
    why: 'The robot does the sorting now, so the workers are free for other jobs. This is a good result, and "Thanks to the machine" shows it. "In spite of this" would show a contrast.',
    ko: '로봇이 분류를 해 줘서 일꾼들이 다른 일을 할 시간이 생겼으니 좋은 결과를 나타내는 "Thanks to the machine"이 맞아요. "In spite of this"는 대조를 나타내요.',
  },
  {
    key: 'eiken2-cl-6',
    d: 2,
    passage:
      'In Westbrook, children do not go to school by car. They walk in groups with two adults, and new children join the group at each corner. Parents call it the "walking bus". The program started because there were too many cars in front of the school every morning. Now the street is quiet, and teachers have noticed another good point. Children who walk ______ in the first class of the day.',
    right: 'are able to pay more attention',
    wrong: [
      ['often arrive too late', 'contrast-vs-result'],
      ['have to take a bus', 'reads-one-sentence'],
      ['wear warmer clothes', 'true-but-off-topic'],
    ],
    why: 'The sentence must describe "another good point" that teachers noticed in class, and paying more attention is one. Arriving late would be a bad point.',
    ko: '선생님이 발견한 "another good point"를 설명해야 하니 수업에 더 집중한다는 내용이 맞아요. 늦게 오는 것은 나쁜 점이에요.',
  },
  {
    key: 'eiken2-cl-7',
    d: 5,
    passage:
      'For a long time, many people thought that bread was first made by farmers. In a dry valley, however, a research team discovered burned pieces of flat bread that were older than any farm in the area. The people who made it moved from place to place and collected wild plants. Grinding wild seeds is hard work, so the team believes that ______. It was probably made only for special meals with guests.',
    right: 'bread was not an everyday food',
    wrong: [
      ['farmers had better tools', 'reads-one-sentence'],
      ['people soon stopped making bread', 'contrast-vs-result'],
      ['the valley was once full of farms', 'true-but-off-topic'],
    ],
    why: 'Making bread was "hard work" and it was made "only for special meals", so people did not eat it every day. The text says the bread was older than any farm, so the farms in the last choice do not fit.',
    ko: '빵을 만드는 일이 힘들었고("hard work") 특별한 식사 때만 만들었으니 매일 먹는 음식이 아니었어요. 이 빵은 농장보다 오래되었다고 했으니 농장이 많았다는 내용은 맞지 않아요.',
  },
  {
    key: 'eiken2-cl-8',
    d: 4,
    passage:
      'At most museums, visitors see signs that say "Do not touch." The Hands Museum is different. It was started by a teacher whose students could not see. Every object there, from tiny shells to a full-size boat, is meant to be touched. Visitors who can see are asked to wear a cloth over their eyes. ______, they notice things that they usually miss, such as the weight of a stone or the smell of old wood.',
    right: 'By doing so',
    wrong: [
      ['Even so', 'contrast-vs-result'],
      ['Until then', 'reads-one-sentence'],
      ['Instead of touching', 'true-but-off-topic'],
    ],
    why: '"By doing so" refers to covering their eyes, and this is how visitors notice new things. "Even so" would mean that the result is surprising or opposite.',
    ko: '"By doing so"는 눈을 가리는 것을 가리키고, 그 덕분에 새로운 것을 알아차려요. "Even so"는 앞 내용과 반대되는 결과가 올 때 써요.',
  },
];
