import type { Item } from './author';

/** ACT 형식 English 문장 연결·구두점·어법. 직접 작성, 공식 문제 아님 */
export const ACT_ORGANIZATION: Item[] = [
  {
    key: 'act-en-or-1',
    d: 1,
    passage:
      'The bakery sells out of cinnamon rolls by nine o’clock most mornings. ______ regular customers call the night before to reserve theirs.',
    right: 'For this reason,',
    wrong: [
      ['Nevertheless,', 'contrast-vs-addition'],
      ['Meanwhile,', 'cause-vs-sequence'],
      ['In other words,', 'example-vs-restatement'],
    ],
    why: 'Selling out early is the cause, and reserving the night before is the result, so "For this reason" fits. "Meanwhile" would only say that two things happen at the same time.',
    ko: '일찍 다 팔리는 것이 원인이고 전날 예약하는 것이 결과라서 "For this reason"이 맞아요. "Meanwhile"은 두 일이 동시에 일어난다는 뜻일 뿐이에요.',
  },
  {
    key: 'act-en-or-2',
    d: 2,
    passage:
      'Early bicycles had no brakes on the front wheel. ______ riders dragged a foot on the ground to slow down, which wore out their shoes and sometimes their ankles.',
    right: 'Instead,',
    wrong: [
      ['Similarly,', 'contrast-vs-addition'],
      ['For example,', 'example-vs-restatement'],
      ['Afterward,', 'cause-vs-sequence'],
    ],
    why: 'Riders used a foot in place of a brake, and "Instead" means "in place of that". Dragging a foot is not an example of having no brakes.',
    ko: '브레이크 대신 발을 썼으니 그 대신이라는 뜻의 "Instead"가 맞아요. 발을 끄는 것은 브레이크가 없다는 것의 예가 아니에요.',
  },
  {
    key: 'act-en-or-3',
    d: 3,
    passage:
      'The museum’s dinosaur skeleton looks complete, but almost a third of it is plaster. ______ the skull was made by an artist in 1923 from drawings of a related species.',
    right: 'In fact,',
    wrong: [
      ['Even so,', 'contrast-vs-addition'],
      ['Therefore,', 'cause-vs-sequence'],
      ['Likewise,', 'reads-one-sentence'],
    ],
    why: 'The second sentence strengthens the first with a surprising detail, which is what "In fact" does. The skull does not contradict the claim about plaster, so "Even so" is wrong.',
    ko: '두 번째 문장이 놀라운 사실로 앞 내용을 강조하니 "In fact"가 맞아요. 두개골 이야기는 석고라는 말과 반대되지 않으니 "Even so"는 맞지 않아요.',
  },
  {
    key: 'act-en-or-4',
    d: 3,
    passage:
      'Some desert plants store water in thick stems. Others send roots thirty feet down to reach damp soil. ______ still others avoid the problem altogether, sprouting, blooming, and dying within a few weeks of a single rain.',
    right: 'Finally,',
    wrong: [
      ['In contrast to rain,', 'reads-one-sentence'],
      ['As a result,', 'cause-vs-sequence'],
      ['That is,', 'example-vs-restatement'],
    ],
    why: 'The sentences list three kinds of plants, and "Finally" introduces the last one. "As a result" would mean that the long roots cause other plants to live briefly.',
    ko: '세 종류의 식물을 차례로 말하고 있으니 마지막 항목을 여는 "Finally"가 맞아요. "As a result"라면 긴 뿌리 때문에 다른 식물이 짧게 산다는 뜻이 돼요.',
  },
  {
    key: 'act-en-or-5',
    d: 4,
    passage:
      '(1) Mix the clay with water until it feels like soft butter. (2) Set the finished bowl on a shelf for two days. (3) Press your thumb into the center of the ball and turn it slowly, pinching the walls thinner as you go. (4) Then roll a handful of it into a smooth ball.',
    stem: 'Which sequence of sentences makes the paragraph most logical?',
    right: '1, 4, 3, 2',
    wrong: [
      ['1, 2, 3, 4', 'reads-one-sentence'],
      ['1, 3, 4, 2', 'cause-vs-sequence'],
      ['4, 1, 3, 2'],
    ],
    why: 'Sentence 4 rolls "a handful of it" into a ball, so it must follow the clay in sentence 1, and sentence 3 refers to "the ball". Drying "the finished bowl" comes last.',
    ko: '4번 문장의 "a handful of it"은 1번의 흙을 가리키고, 3번의 "the ball"은 4번에서 만든 공이에요. 완성된 그릇("the finished bowl")을 말리는 것이 마지막이에요.',
  },
  {
    key: 'act-en-or-6',
    d: 2,
    passage:
      'My sister alphabetizes her spices, labels her drawers, and irons her pillowcases. ______ her car looks as if someone has been living in it since spring.',
    right: 'Yet',
    wrong: [
      ['Also,', 'contrast-vs-addition'],
      ['Consequently,', 'cause-vs-sequence'],
      ['Specifically,', 'example-vs-restatement'],
    ],
    why: 'A neat home and a messy car are opposites, so a contrast word is needed: "Yet". "Also" would add another example of neatness.',
    ko: '깔끔한 집과 어질러진 차는 반대이므로 대조를 나타내는 "Yet"이 필요해요. "Also"라면 깔끔한 예가 하나 더 나와야 해요.',
  },
  {
    key: 'act-en-or-7',
    d: 5,
    passage:
      'Critics said that the city’s new library was too beautiful to be useful. ______ in its first year it lent more books than the three branches it replaced had lent together. Nor did visitors seem to find its reading rooms too grand to nap in.',
    right: 'The numbers suggested otherwise:',
    wrong: [
      ['They made the same point again:', 'example-vs-restatement'],
      ['For that reason,', 'cause-vs-sequence'],
      ['The building was expensive, too:', 'contrast-vs-addition'],
    ],
    why: 'Lending more books goes against "too beautiful to be useful", so the link must show disagreement. The next sentence, "Nor did visitors…", continues the case against the critics.',
    ko: '책을 더 많이 빌려주었다는 사실은 "too beautiful to be useful"이라는 비판과 어긋나니 반박하는 말이 필요해요. 다음 문장의 "Nor did visitors"도 비판을 계속 반박해요.',
  },
  {
    key: 'act-en-or-8',
    d: 3,
    passage:
      'For its first two years, the community orchestra had no conductor. The violinists watched the cellist’s shoulders, the cellist listened for the flute, and somehow everyone finished together. ______',
    stem: 'Which sentence most effectively leads into a next paragraph about the orchestra’s first conductor?',
    right: 'Then, one October, Ms. Adair walked in carrying a baton.',
    wrong: [
      ['The flute is one of the oldest instruments in the world.', 'reads-one-sentence'],
      ['It is hard for musicians to finish a piece together.', 'example-vs-restatement'],
      ['The orchestra practiced on Tuesdays.'],
    ],
    why: 'The next paragraph is about the first conductor, and a woman "carrying a baton" introduces her. The sentence about finishing together only repeats what was just said.',
    ko: '다음 문단은 첫 지휘자 이야기이고, 지휘봉을 든("carrying a baton") 사람의 등장이 자연스럽게 이어 줘요. 함께 끝내기 어렵다는 말은 앞 내용을 되풀이할 뿐이에요.',
  },
  {
    key: 'act-en-or-9',
    d: 4,
    passage:
      'Salt was once so valuable that cities taxed it, guarded it, and went to war over it. ______ we shake it over French fries without a thought.',
    right: 'Today,',
    wrong: [
      ['Because of this,', 'cause-vs-sequence'],
      ['For instance,', 'example-vs-restatement'],
      ['In the same way,', 'contrast-vs-addition'],
    ],
    why: 'The sentences contrast "once" with the present, so "Today" marks the change in time. Using salt "without a thought" is not a result of its old value.',
    ko: '"once"와 현재를 대비하고 있으니 시간의 변화를 나타내는 "Today"가 맞아요. 아무 생각 없이 쓰는 것은 예전에 귀했던 것의 결과가 아니에요.',
  },
  {
    key: 'act-en-or-10',
    d: 5,
    passage:
      'Glass is often described as a liquid that flows very slowly, and old church windows, thicker at the bottom, are offered as proof. ______ glassmakers of the time could not produce panes of even thickness, and builders usually set the heavier edge at the base.',
    right: 'The windows have a simpler explanation:',
    wrong: [
      ['The windows prove the point:', 'reads-one-sentence'],
      ['As the glass continued to flow,', 'cause-vs-sequence'],
      ['Church windows are also colorful:', 'contrast-vs-addition'],
    ],
    why: 'What follows is another reason for the thick bottoms: uneven panes set with "the heavier edge at the base". This replaces the idea of flowing glass, so it cannot "prove the point".',
    ko: '뒤에는 아래쪽이 두꺼운 다른 이유, 즉 고르지 않은 유리의 무거운 쪽("the heavier edge")을 아래에 끼웠다는 설명이 나와요. 유리가 흐른다는 생각을 대신하는 설명이니 그 주장을 증명한다고 할 수 없어요.',
  },
];

export const ACT_PUNCTUATION: Item[] = [
  {
    key: 'act-en-pn-1',
    d: 1,
    passage: 'The hikers reached the ______ they had left their map in the car.',
    right: 'trailhead, but',
    wrong: [
      ['trailhead,', 'comma-splice'],
      ['trailhead but,', 'extra-comma'],
      ['trailhead; but because', 'semicolon-misuse'],
    ],
    why: 'Two complete sentences are joined, so a comma and "but" are needed. A comma alone makes a comma splice.',
    ko: '완전한 문장 두 개를 이으려면 쉼표와 "but"이 함께 필요해요. 쉼표만 쓰면 문장을 잘못 이은 것이에요.',
  },
  {
    key: 'act-en-pn-2',
    d: 2,
    passage: 'The recipe calls for only three ______ flour, butter, and salt.',
    right: 'ingredients:',
    wrong: [
      ['ingredients;', 'semicolon-misuse'],
      ['ingredients, they are', 'comma-splice'],
      ['ingredients'],
    ],
    why: 'The words before the blank form a complete sentence, and a list follows, so a colon is correct. A semicolon must have a complete sentence on both sides.',
    ko: '앞부분이 완전한 문장이고 뒤에 목록이 오니 콜론이 맞아요. 세미콜론은 양쪽이 모두 완전한 문장이어야 해요.',
  },
  {
    key: 'act-en-pn-3',
    d: 2,
    passage: 'The old lighthouse on the northern tip of the ______ been painted red since 1911.',
    right: 'island has',
    wrong: [
      ['island, has', 'extra-comma'],
      ['island; has', 'semicolon-misuse'],
      ['island: has', 'colon-misuse'],
    ],
    why: 'The subject is "The old lighthouse on the northern tip of the island", and nothing should separate it from its verb, "has". Its length does not call for a comma.',
    ko: '주어는 "The old lighthouse on the northern tip of the island"이고 동사 "has"와의 사이에는 아무 부호도 넣지 않아요. 주어가 길어도 쉼표는 필요 없어요.',
  },
  {
    key: 'act-en-pn-4',
    d: 3,
    passage:
      'Wangari Okello, who designed the city’s first public ______ in a house with no yard at all.',
    right: 'garden, grew up',
    wrong: [
      ['garden grew up', 'extra-comma'],
      ['garden; grew up', 'semicolon-misuse'],
      ['garden, she grew up', 'comma-splice'],
    ],
    why: 'The phrase that begins with "who designed" is extra information that opens with a comma, so it must close with one. Adding "she" would give the sentence a second subject.',
    ko: '"who designed"로 시작하는 부분은 덧붙인 정보라서 쉼표로 열었으면 쉼표로 닫아야 해요. "she"를 넣으면 주어가 두 개가 돼요.',
  },
  {
    key: 'act-en-pn-5',
    d: 3,
    passage:
      'Bats are the only mammals that truly ______ squirrels merely glide from tree to tree.',
    right: 'fly; flying',
    wrong: [['fly, flying', 'comma-splice'], ['fly flying'], ['fly: and flying', 'colon-misuse']],
    why: 'Both parts are complete sentences with closely related ideas, so a semicolon can join them. A comma alone cannot.',
    ko: '양쪽이 모두 완전한 문장이고 내용이 가까우니 세미콜론으로 이을 수 있어요. 쉼표만으로는 이을 수 없어요.',
  },
  {
    key: 'act-en-pn-6',
    d: 3,
    passage:
      'Although the first test ______ the engineers learned enough to try again within a week.',
    right: 'failed,',
    wrong: [['failed;', 'semicolon-misuse'], ['failed:', 'colon-misuse'], ['failed. Then']],
    why: '"Although the first test failed" cannot stand alone, so a comma joins it to the main sentence. A semicolon or period would leave it as a fragment.',
    ko: '"Although the first test failed"는 혼자 설 수 없으니 쉼표로 주절에 이어요. 세미콜론이나 마침표를 쓰면 미완성 문장이 남아요.',
  },
  {
    key: 'act-en-pn-7',
    d: 4,
    passage: 'The committee visited schools in Dover, ______ and Salem, Oregon.',
    right: 'Delaware; Aurora, Illinois;',
    wrong: [
      ['Delaware, Aurora, Illinois,'],
      ['Delaware; Aurora; Illinois;', 'semicolon-misuse'],
      ['Delaware: Aurora, Illinois:', 'colon-misuse'],
    ],
    why: 'Each item already has a comma between the city and the state, so semicolons separate the items: Dover, Delaware; Aurora, Illinois; and Salem, Oregon. With commas only, readers could not tell cities from states.',
    ko: '각 항목 안에 도시와 주를 나누는 쉼표가 이미 있으니 항목 사이는 세미콜론으로 나눠요. 쉼표만 쓰면 도시와 주를 구별하기 어려워요.',
  },
  {
    key: 'act-en-pn-8',
    d: 4,
    passage:
      'What surprised the biologists most ______ the size of the whale but the age of the harpoon tip buried in its side.',
    right: 'was not',
    wrong: [
      ['was, not', 'extra-comma'],
      ['was: not', 'colon-misuse'],
      ['was; not', 'semicolon-misuse'],
    ],
    why: '"What surprised the biologists most" is the subject, and "was not … but …" runs on without a break. No mark belongs between a verb and what completes it.',
    ko: '"What surprised the biologists most"가 주어이고 "was not … but …"은 끊지 않고 이어져요. 동사와 그 뒤의 말 사이에는 부호를 넣지 않아요.',
  },
  {
    key: 'act-en-pn-9',
    d: 5,
    passage:
      'The painter mixed her own colors from local ______ red clay, crushed shells, even soot from the kitchen ______ and never bought a tube of paint.',
    stem: 'Which pair of punctuation marks best completes both blanks, in order?',
    right: 'a dash and a dash',
    wrong: [
      ['a colon and a comma', 'colon-misuse'],
      ['a semicolon and a dash', 'semicolon-misuse'],
      ['a comma and a semicolon'],
    ],
    why: 'The list interrupts the sentence and must be set off by a matching pair of marks. It has commas inside, so two dashes make the edges clear. A colon could open the list but could not close it.',
    ko: '목록이 문장 중간에 끼어 있으니 같은 부호 한 쌍으로 묶어야 해요. 안에 쉼표가 있어서 대시 두 개가 경계를 분명히 해 줘요. 콜론은 목록을 열 수는 있어도 닫지는 못해요.',
  },
  {
    key: 'act-en-pn-10',
    d: 5,
    passage: 'Students who arrive after the bell ______ sign in at the front office.',
    right: 'must',
    wrong: [
      [', must', 'extra-comma'],
      ['; must', 'semicolon-misuse'],
      [': they must', 'colon-misuse'],
    ],
    why: '"Who arrive after the bell" tells which students are meant, so it is necessary and takes no commas. A comma before "must" would cut the subject off from its verb.',
    ko: '"who arrive after the bell"은 어떤 학생인지 정해 주는 꼭 필요한 말이라 쉼표를 쓰지 않아요. "must" 앞에 쉼표를 넣으면 주어와 동사가 끊겨요.',
  },
  {
    key: 'act-en-pn-11',
    d: 1,
    passage: 'After dinner we washed the ______ the floor, and carried the chairs outside.',
    right: 'dishes, swept',
    wrong: [
      ['dishes swept'],
      ['dishes; swept', 'semicolon-misuse'],
      ['dishes: swept', 'colon-misuse'],
    ],
    why: 'Three actions form a list: "washed", "swept", and "carried". Commas separate the items of a simple list.',
    ko: '"washed", "swept", "carried" 세 가지 행동의 목록이라 쉼표로 나눠요.',
  },
  {
    key: 'act-en-pn-12',
    d: 4,
    passage: 'The violin was nearly three hundred years ______ its owner let children play it.',
    right: 'old; nevertheless,',
    wrong: [
      ['old, nevertheless,', 'comma-splice'],
      ['old nevertheless;', 'semicolon-misuse'],
      ['old: nevertheless', 'colon-misuse'],
    ],
    why: '"Nevertheless" is not a conjunction like "but", so it cannot join two sentences with only a comma. A semicolon ends the first sentence, and a comma follows "nevertheless".',
    ko: '"nevertheless"는 "but" 같은 접속사가 아니라서 쉼표만으로 두 문장을 이을 수 없어요. 세미콜론으로 첫 문장을 끝내고 "nevertheless" 뒤에 쉼표를 써요.',
  },
];

export const ACT_USAGE: Item[] = [
  {
    key: 'act-en-us-1',
    d: 1,
    passage: 'The dog wagged ______ tail whenever the mail truck turned the corner.',
    right: 'its',
    wrong: [['it’s', 'possessive-plural'], ['their', 'pronoun-number'], ['its’']],
    why: '"Its" shows that the tail belongs to the dog. "It’s" means "it is", and "The dog wagged it is tail" makes no sense.',
    ko: '"its"는 꼬리가 개의 것임을 나타내요. "it’s"는 "it is"라는 뜻이라 맞지 않아요.',
  },
  {
    key: 'act-en-us-2',
    d: 2,
    passage: 'The box of old photographs ______ on the top shelf of the hall closet.',
    right: 'sits',
    wrong: [['sit', 'subject-verb-distance'], ['are sitting'], ['sitting', 'verb-tense-shift']],
    why: 'The subject is "box", which is singular, so the verb is "sits". "Photographs" is nearer, but it is part of the phrase "of old photographs".',
    ko: '주어는 단수인 "box"라서 "sits"가 맞아요. "photographs"가 더 가깝지만 "of old photographs"라는 구의 일부일 뿐이에요.',
  },
  {
    key: 'act-en-us-3',
    d: 3,
    passage: 'Walking home in the rain, ______',
    right: 'Marcus noticed a light in the empty house.',
    wrong: [
      ['a light appeared in the empty house.', 'dangling-modifier'],
      ['the empty house had a light in it, Marcus noticed.'],
      ['Marcus notices that a light was in the empty house.', 'verb-tense-shift'],
    ],
    why: '"Walking home in the rain" must describe the person right after the comma, and only Marcus was walking. In the other sentences, a light or a house seems to be walking.',
    ko: '"Walking home in the rain"은 쉼표 바로 뒤의 사람을 꾸며야 하는데 걷고 있던 것은 Marcus뿐이에요. 다른 문장에서는 불빛이나 집이 걷는 것처럼 돼요.',
  },
  {
    key: 'act-en-us-4',
    d: 2,
    passage:
      'Before the show, the actors checked their costumes, and the director ______ each of them good luck.',
    right: 'wished',
    wrong: [['wishes', 'verb-tense-shift'], ['wishing'], ['have wished', 'subject-verb-distance']],
    why: '"Checked" sets the story in the past, and nothing signals a change of time, so the second verb is also past: "wished".',
    ko: '"checked"가 과거이고 시간이 바뀐다는 신호가 없으니 두 번째 동사도 과거형 "wished"예요.',
  },
  {
    key: 'act-en-us-5',
    d: 3,
    passage: 'The three ______ costumes were made from the same bolt of green silk.',
    right: 'dancers’',
    wrong: [['dancer’s', 'possessive-plural'], ['dancers'], ['dancers’s']],
    why: 'There are three dancers and the costumes belong to them, so the apostrophe goes after the plural "s". "Dancer’s" would mean one dancer.',
    ko: '무용수가 세 명이고 의상이 그들의 것이니 복수 "s" 뒤에 아포스트로피를 써요. "dancer’s"는 무용수 한 명이라는 뜻이에요.',
  },
  {
    key: 'act-en-us-6',
    d: 4,
    passage: 'Neither the coach nor the players ______ expecting the final to be moved to Sunday.',
    right: 'were',
    wrong: [['was', 'subject-verb-distance'], ['are being', 'verb-tense-shift'], ['has been']],
    why: 'With "neither … nor", the verb agrees with the nearer subject, "players", so it is plural: "were". "Was" would be right only if "the coach" came second.',
    ko: '"neither … nor"에서는 가까운 주어 "players"에 맞춰 복수 "were"를 써요. "the coach"가 뒤에 왔다면 "was"가 맞았을 거예요.',
  },
  {
    key: 'act-en-us-7',
    d: 3,
    passage: 'My grandfather taught my brother and ______ how to sharpen a chisel.',
    right: 'me',
    wrong: [['I', 'pronoun-number'], ['myself'], ['we']],
    why: 'The pronoun is the object of "taught". Take away "my brother and", and the choice is clear: "taught me", not "taught I".',
    ko: '"taught"의 목적어 자리예요. "my brother and"를 빼 보면 "taught me"가 맞고 "taught I"는 틀린 것을 알 수 있어요.',
  },
  {
    key: 'act-en-us-8',
    d: 4,
    passage:
      'By the time the rescue boat arrived, the sailors ______ on the rock for eleven hours.',
    right: 'had been sitting',
    wrong: [
      ['have been sitting', 'verb-tense-shift'],
      ['sit'],
      ['was sitting', 'subject-verb-distance'],
    ],
    why: 'The waiting began before another past event, "arrived", and lasted until then, so the past perfect "had been sitting" is needed. "Have been" would connect it to the present.',
    ko: '기다림이 과거의 "arrived"보다 먼저 시작되어 그때까지 이어졌으니 과거완료 "had been sitting"이 필요해요. "have been"은 현재와 이어질 때 써요.',
  },
  {
    key: 'act-en-us-9',
    d: 4,
    passage:
      'Each of the volunteers, including the two who had driven all night, ______ given a blanket and a cup of soup.',
    right: 'was',
    wrong: [['were', 'subject-verb-distance'], ['is being', 'verb-tense-shift'], ['have been']],
    why: 'The subject is "Each", which is singular, no matter what comes between it and the verb. "Had driven" sets the past, so "was" is correct.',
    ko: '주어는 단수인 "Each"이고 사이에 무엇이 와도 변하지 않아요. "had driven"이 과거를 나타내니 "was"가 맞아요.',
  },
  {
    key: 'act-en-us-10',
    d: 5,
    passage: 'The new trail is longer than ______',
    right: 'the one it replaced.',
    wrong: [
      ['the trail’s that it replaced.', 'possessive-plural'],
      ['it was when they replaced.', 'verb-tense-shift'],
      ['what they replaced them with.', 'pronoun-number'],
    ],
    why: 'One trail must be compared with another trail, and "the one it replaced" names the old trail clearly. In "what they replaced them with", "them" has nothing to refer to.',
    ko: '길은 다른 길과 비교해야 하고 "the one it replaced"가 옛길을 분명히 가리켜요. "what they replaced them with"에서는 "them"이 가리키는 것이 없어요.',
  },
  {
    key: 'act-en-us-11',
    d: 5,
    passage: 'The chef is known for growing her own herbs, for baking her own bread, and ______',
    right: 'for never writing down a recipe.',
    wrong: [
      ['she never writes down a recipe.', 'verb-tense-shift'],
      ['to never write down a recipe.'],
      ['that recipes are never written down by her.', 'dangling-modifier'],
    ],
    why: 'The first two items have the form "for growing" and "for baking", so the third must match: "for never writing". The other choices break the pattern.',
    ko: '앞의 두 항목이 "for growing", "for baking" 형태이니 세 번째도 "for never writing"으로 맞춰야 해요. 다른 선택지는 형태가 어긋나요.',
  },
  {
    key: 'act-en-us-12',
    d: 1,
    passage: 'Of the two routes to the summit, the northern one is ______.',
    right: 'steeper',
    wrong: [['steepest'], ['more steeper'], ['most steep']],
    why: 'Two things are compared, so the "-er" form is used. "Steepest" is for three or more, and "more steeper" marks the comparison twice.',
    ko: '두 가지를 비교하니 "-er" 형태를 써요. "steepest"는 셋 이상일 때 쓰고 "more steeper"는 비교를 두 번 나타낸 거예요.',
  },
];
