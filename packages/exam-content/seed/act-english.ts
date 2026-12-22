import type { Item } from './author';

const KEEP =
  'The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?';

/** ACT 형식 English (글의 전개·간결성). 직접 작성, 공식 문제 아님. 문법과 연결어는 act-generated.ts */
export const ACT_TOPIC: Item[] = [
  {
    key: 'act-en-td-1',
    d: 2,
    passage:
      'My great-uncle kept the lighthouse at Gull Point for thirty-one years. Each evening he climbed the ninety-four steps, trimmed the lamp, and wrote the weather in a green notebook. On clear nights the work was easy. In fog, however, he had to sound the horn by hand every two minutes until morning. [Today, many lighthouses have gift shops that sell postcards and candy.] He told me once that he never minded the fog, because it was the only time he was sure someone needed him.',
    stem: KEEP,
    right: 'Deleted, because it interrupts the account of the great-uncle’s work.',
    wrong: [
      [
        'Deleted, because it repeats information given earlier in the paragraph.',
        'reason-mismatch',
      ],
      ['Kept, because it explains why the great-uncle liked the fog.', 'ignores-goal'],
      ['Kept, because it adds an interesting fact about modern lighthouses.', 'off-topic-detail'],
    ],
    why: 'The paragraph is about one man’s nightly work, and gift shops have nothing to do with it, so the sentence should go. It does not repeat anything, which makes "repeats information" the wrong reason.',
    ko: '한 사람이 밤마다 한 일을 다루는 문단이라 기념품 가게 이야기는 흐름을 끊어요. 그래서 지워야 해요. 앞에 나온 내용을 되풀이한 것은 아니므로 "repeats information"은 틀린 이유예요.',
  },
  {
    key: 'act-en-td-2',
    d: 3,
    passage:
      'Odile Marchetti repairs clocks that other shops have given up on. Her workbench holds tweezers, tiny brushes, and drawers of gears sorted by size. When no spare part exists, she makes one herself. ______ The clock has kept perfect time ever since, and its owner now sends her a loaf of bread every New Year’s Day.',
    stem: 'The writer wants to add a specific example of a difficult repair here. Which choice best accomplishes this goal?',
    right: 'Last winter she spent nine days cutting a single brass wheel for a clock from 1780.',
    wrong: [
      ['She has always been known as a patient and skillful person.', 'ignores-goal'],
      ['Clocks were once the most expensive objects in many homes.', 'off-topic-detail'],
      ['Many of her repairs are difficult, and some take a long time.'],
    ],
    why: 'Only "nine days cutting a single brass wheel" gives one particular repair with details, and "The clock" in the next sentence refers to it. "Many of her repairs are difficult" is on the topic, but it is general.',
    ko: '한 번의 수리를 자세히 말한 것은 "nine days cutting a single brass wheel"뿐이고, 다음 문장의 "The clock"도 이것을 가리켜요. "Many of her repairs are difficult"는 주제에는 맞지만 구체적인 예가 아니에요.',
  },
  {
    key: 'act-en-td-3',
    d: 3,
    passage:
      'The garden on Alder Street began as an empty lot full of broken glass. Neighbors hauled away the trash and built twelve raised beds. [A raised bed is a wooden frame filled with clean soil and set on top of the ground.] Because the old soil contained lead, this method let families grow vegetables that were safe to eat. By August, the first tomatoes were ripe.',
    stem: KEEP,
    right: 'Kept, because it defines a term that readers need to understand the next sentence.',
    wrong: [
      ['Kept, because it shows that the neighbors were expert carpenters.', 'reason-mismatch'],
      ['Deleted, because it shifts the focus from the garden to the trash.', 'off-topic-detail'],
      ['Deleted, because it contradicts the claim that the soil contained lead.', 'ignores-goal'],
    ],
    why: 'The next sentence refers to "this method", and readers can understand why it was safe only if they know that a raised bed holds clean soil above the ground. Nothing in the sentence says that the neighbors were experts.',
    ko: '다음 문장의 "this method"가 왜 안전한지 이해하려면 raised bed가 땅 위에 깨끗한 흙을 담은 틀이라는 설명이 필요해요. 이웃들이 전문가였다는 내용은 없어요.',
  },
  {
    key: 'act-en-td-4',
    d: 2,
    passage:
      'For two summers, artists in Port Calder worked on a mural along the old seawall. Residents posed as fishermen, dancers, and bakers. ______ From the ferry, passengers can now watch the town’s whole history slide past the windows.',
    stem: 'The writer wants to emphasize the great size of the mural with a concrete detail. Which choice best accomplishes this goal?',
    right:
      'The finished painting is longer than four football fields and used 900 gallons of paint.',
    wrong: [
      [
        'The finished painting is very large and impressive to everyone who sees it.',
        'ignores-goal',
      ],
      ['The seawall was built to protect the harbor from winter storms.', 'off-topic-detail'],
      ['The artists chose blue and gold as the main colors.'],
    ],
    why: 'The goal has two parts: size and a concrete detail. "Longer than four football fields" and "900 gallons" do both, while "very large and impressive" gives no detail.',
    ko: '목표는 크기를 강조하는 것과 구체적인 정보, 두 가지예요. "longer than four football fields"와 "900 gallons"가 둘 다 만족해요. "very large and impressive"에는 구체적인 정보가 없어요.',
  },
  {
    key: 'act-en-td-5',
    d: 4,
    passage:
      'I was eleven when I had my first violin lesson. The instrument was too big for me, and the bow slid across the strings with a sound like a rusty gate. My teacher, Mr. Abara, did not laugh. He simply moved my elbow an inch and told me to try again. [Learning the violin was hard for me at first because I was a beginner.] By the end of the hour, I could play one clear note.',
    stem: KEEP,
    right: 'Deleted, because it states directly what the details already show.',
    wrong: [
      ['Deleted, because it introduces a new topic that is never developed.', 'reason-mismatch'],
      ['Kept, because it provides the narrator’s age at the first lesson.', 'ignores-goal'],
      ['Kept, because it explains how Mr. Abara became a teacher.', 'off-topic-detail'],
    ],
    why: 'The "sound like a rusty gate" and the teacher’s correction already show that the lesson was hard, so the sentence adds nothing. It stays on the same topic, so "introduces a new topic" is the wrong reason.',
    ko: '"sound like a rusty gate"와 선생님이 자세를 고쳐 준 장면이 이미 어려웠다는 것을 보여 주므로 이 문장은 더하는 것이 없어요. 주제는 그대로라서 "introduces a new topic"은 틀린 이유예요.',
  },
  {
    key: 'act-en-td-6',
    d: 5,
    passage:
      'At dawn the tide pool looks like a gray puddle. Kneel beside it, though, and it begins to move. A snail drags its house across a stone. Two crabs argue over a scrap of weed. A sea star, slower than the shadow of the cliff, closes in on a mussel. An hour later the sea returns, and the pool vanishes beneath it. ______',
    stem: 'The writer wants to conclude by returning to the image that opens the paragraph. Which choice best accomplishes this goal?',
    right: 'Tomorrow at first light, it will look like nothing more than a gray puddle again.',
    wrong: [
      ['The sea star will probably have eaten the mussel by then.', 'ignores-goal'],
      ['Tide pools can be found on rocky coasts in many countries.', 'off-topic-detail'],
      ['The ocean is powerful, and we should all respect it.'],
    ],
    why: 'The paragraph opens with a pool that "looks like a gray puddle" at dawn, and the correct choice brings back both the time and the image. The sea star appears in the middle of the paragraph, not at the opening.',
    ko: '문단은 새벽에 "looks like a gray puddle"인 웅덩이로 시작하고, 정답은 그 시간과 이미지를 다시 가져와요. 불가사리는 시작이 아니라 중간에 나온 내용이에요.',
  },
  {
    key: 'act-en-td-7',
    d: 3,
    passage:
      'When the city redesigned Union Station, its planners listened to the people who used it most. They moved the ticket machines away from the stairs and added benches with armrests. [In a survey taken six months later, eight out of ten riders said the station was easier to use.] The most praised change was also the cheapest: painting colored lines on the floor to guide travelers to each platform.',
    stem: KEEP,
    right: 'Kept, because it provides evidence that the redesign helped riders.',
    wrong: [
      ['Kept, because it explains how the city paid for the redesign.', 'reason-mismatch'],
      [
        'Deleted, because surveys are not mentioned anywhere else in the paragraph.',
        'ignores-goal',
      ],
      ['Deleted, because it draws attention away from the colored lines.', 'off-topic-detail'],
    ],
    why: 'The paragraph claims that planners listened to riders, and a result of "eight out of ten riders" supports the claim that the changes worked. The sentence says nothing about money.',
    ko: '승객의 말을 들었다는 내용의 문단이고, "eight out of ten riders"라는 결과가 변화가 효과 있었다는 근거가 돼요. 비용에 대한 내용은 없어요.',
  },
  {
    key: 'act-en-td-8',
    d: 4,
    passage:
      'Early mapmakers drew coastlines from sailors’ stories. A cape might be placed a hundred miles from its true position, and an island might appear on one map and disappear from the next. ______ Yet both kinds of mapmaker face the same question: out of everything in the world, what should be left off the page?',
    stem: 'The writer wants to introduce a contrast between early mapmakers and those of today. Which choice best accomplishes this goal?',
    right: 'Their modern successors work from satellite images accurate to within a few feet.',
    wrong: [
      ['Some of these old maps are now sold for high prices.', 'off-topic-detail'],
      ['Sailors often exaggerated the dangers they had faced at sea.', 'ignores-goal'],
      ['Later mapmakers copied many of these mistakes.'],
    ],
    why: '"Modern successors" and "accurate to within a few feet" contrast with the mistakes described before, and "both kinds of mapmaker" in the next sentence needs a second group. Copying mistakes would show a similarity, not a contrast.',
    ko: '"Modern successors"와 "accurate to within a few feet"가 앞의 부정확한 지도와 대조되고, 다음 문장의 "both kinds of mapmaker"에는 두 번째 집단이 필요해요. 실수를 베꼈다는 내용은 대조가 아니라 비슷한 점이에요.',
  },
];

export const ACT_CONCISION: Item[] = [
  {
    key: 'act-en-cs-1',
    d: 1,
    passage:
      'The village holds its lantern festival ______. Families start folding the paper lanterns weeks ahead, and by the night of the festival every window glows.',
    stem: 'Which choice is the least redundant in context?',
    right: 'every autumn',
    wrong: [
      ['annually every autumn', 'redundancy'],
      ['each and every year in autumn', 'wordiness'],
      ['every autumn on a yearly basis'],
    ],
    why: '"Every autumn" already means once a year, so "annually" and "on a yearly basis" repeat it. The shortest choice keeps the full meaning.',
    ko: '"Every autumn"에 이미 해마다라는 뜻이 있어서 "annually"나 "on a yearly basis"는 같은 말을 되풀이해요. 가장 짧은 선택지에 뜻이 모두 들어 있어요.',
  },
  {
    key: 'act-en-cs-2',
    d: 3,
    passage:
      'Before the footbridge opened, engineer Lucia Ferro asked two hundred volunteers to jump on it at the same time. She recorded how far the deck moved ______.',
    stem: 'Which choice is the most concise without losing necessary information?',
    right: 'and how quickly it stopped shaking',
    wrong: [
      ['and also recorded the speed with which it stopped shaking', 'redundancy'],
      ['and how quickly it was that the shaking came to a stop', 'wordiness'],
      ['and it', 'imprecise-word'],
    ],
    why: 'The verb "recorded" covers both parts, so it does not need to be said again. "And it" is short, but it drops the second measurement and leaves the sentence unfinished.',
    ko: '동사 "recorded"가 두 부분에 모두 걸리므로 다시 쓸 필요가 없어요. "and it"은 짧지만 두 번째 측정 내용이 사라지고 문장이 끝나지 않아요.',
  },
  {
    key: 'act-en-cs-3',
    d: 3,
    passage:
      'Over thousands of years, the river ______ the soft stone, leaving a canyon so narrow that sunlight reaches the bottom for only an hour each day.',
    stem: 'Which choice is the most precise in this context?',
    right: 'carved through',
    wrong: [['broke', 'imprecise-word'], ['messed up', 'tone-mismatch'], ['went by']],
    why: 'A river that slowly removes stone and leaves a narrow canyon "carves through" it. "Broke" suggests a sudden event, not thousands of years of wear.',
    ko: '강이 천천히 돌을 깎아 좁은 협곡을 남겼으니 "carved through"가 정확해요. "broke"는 수천 년이 아니라 갑자기 일어난 일처럼 들려요.',
  },
  {
    key: 'act-en-cs-4',
    d: 2,
    passage:
      'In the final scene, the dancer crosses the stage without a sound. She seems to ______, as if her feet never quite touch the floor.',
    stem: 'Which choice is the most precise in this context?',
    right: 'glide',
    wrong: [
      ['stomp', 'imprecise-word'],
      ['move in some way', 'wordiness'],
      ['zip around', 'tone-mismatch'],
    ],
    why: '"Without a sound" and "never quite touch the floor" describe smooth, quiet movement, which is what "glide" means. "Stomp" is loud and heavy.',
    ko: '"Without a sound"와 "never quite touch the floor"는 부드럽고 조용한 움직임이라 "glide"가 맞아요. "stomp"는 쿵쿵거리는 큰 소리의 움직임이에요.',
  },
  {
    key: 'act-en-cs-5',
    d: 3,
    passage:
      'The two-year study measured salt levels at forty points along the river. The results ______ that the new dam has changed the balance of fresh and salt water downstream.',
    stem: 'Which choice best matches the style and tone of the passage?',
    right: 'indicate',
    wrong: [
      ['are totally screaming', 'tone-mismatch'],
      ['kind of hint', 'imprecise-word'],
      ['serve to provide an indication', 'wordiness'],
    ],
    why: 'A formal report uses plain, neutral words, and "indicate" is exact and neutral. "Are totally screaming" is far too casual for a study.',
    ko: '격식 있는 보고서에는 담백하고 중립적인 말이 어울리고 "indicate"가 정확해요. "are totally screaming"은 연구 글에 쓰기에 너무 가벼워요.',
  },
  {
    key: 'act-en-cs-6',
    d: 4,
    passage:
      'Mrs. Oyelaran taught chemistry in the same room for thirty-four years. At her retirement, former students filled the hall to ______ a teacher who had never let one of them give up.',
    stem: 'Which choice best matches the respectful tone of the passage?',
    right: 'honor',
    wrong: [
      ['give props to', 'tone-mismatch'],
      ['notice', 'imprecise-word'],
      ['honor and pay their respects in honor of', 'redundancy'],
    ],
    why: '"Honor" is respectful and says exactly why the students came. "Give props to" has a similar meaning, but it is slang, and "notice" is too weak.',
    ko: '"Honor"는 존경을 담으면서 학생들이 온 이유를 정확히 말해요. "give props to"는 뜻은 비슷하지만 속어이고, "notice"는 뜻이 너무 약해요.',
  },
  {
    key: 'act-en-cs-7',
    d: 2,
    passage:
      'Chef Danilo Reyes still cooks his grandmother’s bean soup, ______. He changes nothing, not even the chipped blue pot.',
    stem: 'Which choice is the least redundant in context?',
    right: 'a recipe she never wrote down',
    wrong: [
      ['an old family recipe that came from his grandmother', 'redundancy'],
      ['which is a kind of soup that is made with beans'],
      ['a recipe that, as a matter of fact, was not at any time written down by her', 'wordiness'],
    ],
    why: 'The sentence already says that the soup is his grandmother’s and that it is made of beans. Only "a recipe she never wrote down" adds something new in few words.',
    ko: '할머니의 수프이고 콩으로 만든다는 말은 이미 나왔어요. 짧으면서 새로운 정보를 더하는 것은 "a recipe she never wrote down"뿐이에요.',
  },
  {
    key: 'act-en-cs-8',
    d: 4,
    passage:
      'Because the powder reacts with even a trace of moisture, Dr. Lemaire ______ each sample to a thousandth of a gram inside a sealed glass box.',
    stem: 'Which choice is the most precise in this context?',
    right: 'weighs',
    wrong: [
      ['looks at', 'imprecise-word'],
      ['figures out', 'tone-mismatch'],
      ['does the weighing of the weight of', 'redundancy'],
    ],
    why: '"To a thousandth of a gram" is a measurement of weight, so "weighs" is exact. "Looks at" does not tell how she gets that number.',
    ko: '"To a thousandth of a gram"은 무게를 잰 값이므로 "weighs"가 정확해요. "looks at"으로는 그 값을 어떻게 얻었는지 알 수 없어요.',
  },
  {
    key: 'act-en-cs-9',
    d: 1,
    passage:
      'We left the cabin ______ and followed the creek uphill. The first birds were just waking, and frost still covered the path.',
    stem: 'Which choice is the least redundant in context?',
    right: 'at dawn',
    wrong: [
      ['at dawn, early in the morning,', 'redundancy'],
      ['at the time of day when dawn was taking place', 'wordiness'],
      ['at dawn when the sun was rising'],
    ],
    why: '"Dawn" already means the early morning time when the sun rises, so the other choices say the same thing twice or use many extra words.',
    ko: '"Dawn"에 이미 해가 뜨는 이른 아침이라는 뜻이 있어서 다른 선택지는 같은 말을 두 번 하거나 불필요하게 길어요.',
  },
  {
    key: 'act-en-cs-10',
    d: 5,
    passage:
      'Historians once described the salt road as a single route. Newer research ______ this view: merchants used at least five paths and chose among them according to the season.',
    stem: 'Which choice is the most precise and best matches the tone of the passage?',
    right: 'complicates',
    wrong: [
      ['trashes', 'tone-mismatch'],
      ['continues', 'imprecise-word'],
      ['makes more complicated and less simple', 'redundancy'],
    ],
    why: 'The new research shows that the truth is less simple than one route, which is what "complicates" means. "Continues" would mean that the research agrees, and "trashes" is slang.',
    ko: '새 연구는 길이 하나가 아니었다며 사실이 더 복잡하다는 것을 보여 주니 "complicates"가 맞아요. "continues"는 같은 의견이라는 뜻이 되고, "trashes"는 속어예요.',
  },
];
