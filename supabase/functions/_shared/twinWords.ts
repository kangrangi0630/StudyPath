/**
 * SAT 읽기·쓰기 쌍둥이 문제의 문장 재료.
 * 실제 시험의 공개된 지문 길이(25~150단어)에 맞추려고 문장마다 앞뒤 상황을 함께 적었다. 모두 직접 썼다.
 * ACT는 밑줄 친 짧은 문장을 고치는 시험이라 twins.ts의 짧은 재료를 그대로 쓴다.
 */

/** 완전한 문장 두 개 (앞에 상황 한 문장). b는 소문자로 시작한다 */
export const SAT_CLAUSES: readonly { lead: string; a: string; b: string }[] = [
  {
    lead: 'In the spring of 1936, the town of Harwell depended on a single road along the river.',
    a: 'A week of storms knocked down dozens of trees',
    b: 'the road remained closed until the middle of June',
  },
  {
    lead: 'When the regional museum borrowed a collection of ancient masks, its director expected only modest interest.',
    a: 'More than ten thousand visitors came in the first week',
    b: 'the museum soon had to extend its hours',
  },
  {
    lead: 'Honeybees cannot tell one another about food in words, but they do have a kind of language.',
    a: 'A bee that returns from a good field performs a short dance',
    b: 'the angle of her movements shows the others which way to fly',
  },
  {
    lead: 'Engineers built a small robot to study the surface of a distant planet.',
    a: 'They tested the machine for three months in a desert',
    b: 'the fine sand there damaged two of its six wheels',
  },
  {
    lead: 'The volcano above the village of Sanna has been quiet for more than four centuries.',
    a: 'Scientists still measure the temperature of its lake every week',
    b: 'even a small change could be an early sign of an eruption',
  },
  {
    lead: 'The novelist Ruth Calloway wrote her first book while working nights at a telephone exchange.',
    a: 'Publishers rejected the manuscript eleven times',
    b: 'it has since been translated into more than twenty languages',
  },
  {
    lead: 'Photographs taken a century apart show how quickly the Arven glacier has changed.',
    a: 'The ice has retreated by nearly a kilometer',
    b: 'a deep blue lake now fills the space it left behind',
  },
  {
    lead: 'Before the invention of refrigerators, many cities imported ice from cold regions.',
    a: 'Workers cut the ice from frozen lakes in large blocks',
    b: 'layers of sawdust kept it from melting on the long journey',
  },
  {
    lead: 'The composer Anton Reiss became almost completely deaf at the age of forty.',
    a: 'He continued to write music for another twenty years',
    b: 'his last quartet is now considered his finest work',
  },
  {
    lead: 'Archaeologists had long wondered how the builders of the temple moved such heavy stones.',
    a: 'A painting discovered in a nearby tomb offers one answer',
    b: 'it shows workers pouring water on the sand in front of a sled',
  },
  {
    lead: 'Mangrove trees grow along warm coasts where few other trees can survive.',
    a: 'Their tangled roots hold the soil in place during storms',
    b: 'young fish hide among these roots from larger animals',
  },
  {
    lead: 'In 2015, the city of Marlow turned an abandoned railway line into a path for cyclists.',
    a: 'Planners had hoped for five hundred riders a day',
    b: 'nearly three times that number now use the path each morning',
  },
  {
    lead: 'The painter Lena Ortiz rarely talked about the meaning of her work.',
    a: 'Her notebooks are more revealing than her interviews',
    b: 'they describe the childhood memory behind almost every canvas',
  },
  {
    lead: 'Most birds sleep in short periods, and some do so in a surprising way.',
    a: 'A duck at the edge of a group keeps one eye open',
    b: 'half of its brain stays awake to watch for danger',
  },
  {
    lead: 'Early maps of the island were drawn by sailors who never left their ships.',
    a: 'The coastline on these maps is remarkably accurate',
    b: 'the interior, by comparison, is filled with imaginary mountains',
  },
  {
    lead: 'Economists once believed that people always compare prices before they buy.',
    a: 'A study of two thousand shoppers found otherwise',
    b: 'most of them picked up the first familiar brand they saw',
  },
];

/** 사람 이름 뒤에 끼워 넣은 설명 (양쪽 쉼표가 필요하다). tail은 동사로 시작한다 */
export const SAT_INSERTS: readonly { lead: string; head: string; insert: string; tail: string }[] =
  [
    {
      lead: 'For decades, no one could explain why the lake turned pink each August.',
      head: 'In 1998, biologist Mara Lindqvist',
      insert: 'who had grown up in a nearby village',
      tail: 'discovered that tiny algae in the salty water were responsible',
    },
    {
      lead: 'The old theater was scheduled to be torn down in the summer of 1974.',
      head: 'Architect Paul Renner',
      insert: 'who had attended his first play there',
      tail: 'persuaded the city to restore the building instead',
    },
    {
      lead: 'Many people assume that the first computer programs were written in the twentieth century.',
      head: 'The mathematician Ada Lovelace',
      insert: 'who lived a hundred years earlier',
      tail: 'described how a machine could follow a series of instructions',
    },
    {
      lead: 'The cliffs at Dunmore hold one of the richest collections of fossils in the region.',
      head: 'The largest skeleton found there',
      insert: 'which measures almost nine meters',
      tail: 'belongs to a marine reptile that lived long before the dinosaurs disappeared',
    },
    {
      lead: 'Traditional songs are easily lost when they are never written down.',
      head: 'The singer Oona Maddox',
      insert: 'who learned hundreds of ballads from her grandmother',
      tail: 'spent her final years recording them for a public archive',
    },
    {
      lead: 'Desert cities have to find clever ways to stay cool without using much energy.',
      head: 'The wind towers of Yazd',
      insert: 'which were built centuries before air conditioning',
      tail: 'catch the breeze and push it down into the rooms below',
    },
    {
      lead: 'The harvest of 1846 failed across most of the northern provinces.',
      head: 'The port of Veldt',
      insert: 'which traded with more than thirty countries',
      tail: 'was able to import enough grain to feed its people',
    },
    {
      lead: 'Dogs can be trained to recognize certain illnesses by smell alone.',
      head: 'A spaniel named Juno',
      insert: 'who worked at a clinic in Leeds',
      tail: 'identified nine out of ten samples correctly in one study',
    },
  ];

/** 주어와 동사가 떨어져 있는 문장. near는 헷갈리게 하는 가까운 명사 */
export const SAT_AGREEMENT: readonly {
  lead: string;
  head: string;
  mod: string;
  near: string;
  sing: boolean;
  base: string;
  third: string;
  ing: string;
  rest: string;
}[] = [
  {
    lead: 'The town museum owns few objects of great value, but it is proud of one gift.',
    head: 'A collection',
    mod: 'of rare coins donated by three local families',
    near: 'coins',
    sing: true,
    base: 'attract',
    third: 'attracts',
    ing: 'attracting',
    rest: 'visitors from all over the country',
  },
  {
    lead: 'Student leaders at Brook High School wanted to know how their classmates use the library.',
    head: 'The results',
    mod: 'of the survey that the student council conducted',
    near: 'council',
    sing: false,
    base: 'suggest',
    third: 'suggests',
    ing: 'suggesting',
    rest: 'that longer evening hours would help many of them',
  },
  {
    lead: 'The new wing of the gallery was designed with international visitors in mind.',
    head: 'Each',
    mod: 'of the paintings in its five rooms',
    near: 'rooms',
    sing: true,
    base: 'come',
    third: 'comes',
    ing: 'coming',
    rest: 'with a description in three languages',
  },
  {
    lead: 'Coral reefs grow so slowly that studying them requires patience.',
    head: 'The scientists',
    mod: 'who lead a long study of one reef near Fiji',
    near: 'reef',
    sing: false,
    base: 'measure',
    third: 'measures',
    ing: 'measuring',
    rest: 'the same forty colonies every January',
  },
  {
    lead: 'Geese save energy on long flights by traveling in a formation shaped like the letter V.',
    head: 'A bird',
    mod: 'flying behind several others',
    near: 'others',
    sing: true,
    base: 'use',
    third: 'uses',
    ing: 'using',
    rest: 'less energy because the air there is already rising',
  },
  {
    lead: 'The letters of the explorer Edda Norling were published for the first time last year.',
    head: 'Her descriptions',
    mod: 'of daily life at the research station',
    near: 'station',
    sing: false,
    base: 'reveal',
    third: 'reveals',
    ing: 'revealing',
    rest: 'a sense of humor that her official reports never show',
  },
  {
    lead: 'City planners often focus on roads and forget the spaces between buildings.',
    head: 'A row',
    mod: 'of tall trees along narrow streets',
    near: 'streets',
    sing: true,
    base: 'lower',
    third: 'lowers',
    ing: 'lowering',
    rest: 'summer temperatures by as much as four degrees',
  },
  {
    lead: 'Spices were once so valuable that merchants kept the places they came from a secret.',
    head: 'The routes',
    mod: 'described in one sailor’s private journal',
    near: 'journal',
    sing: false,
    base: 'differ',
    third: 'differs',
    ing: 'differing',
    rest: 'in several places from those shown on official maps',
  },
  {
    lead: 'Not every musical instrument is played by a person touching it.',
    head: 'The sound',
    mod: 'of the giant metal pipes on the hills above the bay',
    near: 'pipes',
    sing: true,
    base: 'change',
    third: 'changes',
    ing: 'changing',
    rest: 'with the strength and direction of the wind',
  },
  {
    lead: 'Volunteers have been restoring the old canal boat since it was raised from the water.',
    head: 'The tools',
    mod: 'that a retired carpenter gave to the group',
    near: 'group',
    sing: false,
    base: 'date',
    third: 'dates',
    ing: 'dating',
    rest: 'from the same period as the boat itself',
  },
];

/** 소유 대명사. group이 단수면 its, 복수면 their */
export const SAT_PRONOUNS: readonly {
  lead: string;
  group: string;
  plural: boolean;
  before: string;
  after: string;
}[] = [
  {
    lead: 'Octopuses are famous for escaping from tanks, but that is not their only skill.',
    group: 'an octopus',
    plural: false,
    before: 'When it is threatened, an octopus can change the color and texture of',
    after: 'skin in less than a second',
  },
  {
    lead: 'The orchestra of Vale has no conductor and no permanent leader.',
    group: 'the orchestra',
    plural: false,
    before: 'Before every season, the orchestra chooses the pieces for',
    after: 'concerts by a vote in which all forty musicians take part',
  },
  {
    lead: 'Two astronomers on different continents noticed the same faint object in the same week.',
    group: 'the astronomers',
    plural: true,
    before: 'After comparing notes by email, the astronomers published',
    after: 'discovery together in a single short paper',
  },
  {
    lead: 'Emperor penguins raise their young in the coldest months of the Antarctic winter.',
    group: 'the males',
    plural: true,
    before: 'While the females are away at sea, the males balance the eggs on',
    after: 'feet for about two months without eating',
  },
  {
    lead: 'The village of Orsk lies so far north that the sun does not rise there for six weeks.',
    group: 'the village',
    plural: false,
    before: 'To celebrate the return of the light, the village holds',
    after: 'largest festival of the year at the end of January',
  },
  {
    lead: 'Silk merchants once crossed the mountains in large groups for safety.',
    group: 'the merchants',
    plural: true,
    before: 'At each stop along the way, the merchants wrote',
    after: 'names and the date on the wall of a small stone shelter',
  },
];

export type Relation = 'contrast' | 'result' | 'addition' | 'example';

/** 이어지는 두 문장의 관계. b는 소문자로 시작한다 */
export const SAT_TRANSITIONS: readonly { lead: string; a: string; b: string; rel: Relation }[] = [
  {
    lead: 'Most bats hunt at night and have poor eyesight.',
    a: 'They find insects in the dark by listening for the echoes of their own calls.',
    b: 'fruit bats have large eyes and depend mainly on sight and smell to find food.',
    rel: 'contrast',
  },
  {
    lead: 'Early photographs required the camera to stay open for several minutes.',
    a: 'A person who moved even slightly during that time appeared in the picture as a blur.',
    b: 'smiles, which are hard to hold for long, are rare in portraits from the period.',
    rel: 'result',
  },
  {
    lead: 'Scientists once thought that only humans made tools.',
    a: 'Researchers now know that several kinds of birds make them, too.',
    b: 'one species of crow bends thin twigs into hooks and pulls insects from holes in bark.',
    rel: 'example',
  },
  {
    lead: 'The neighborhood of Eastfield turned an empty parking lot into a small park.',
    a: 'The park gives children a safe place to play after school.',
    b: 'its trees lower the temperature of the surrounding streets in summer.',
    rel: 'addition',
  },
  {
    lead: 'When the subway line opened in 2011, officials promised that it would reduce traffic downtown.',
    a: 'More than sixty thousand people now ride the trains each day.',
    b: 'the number of cars on the main avenue has barely changed.',
    rel: 'contrast',
  },
  {
    lead: 'A factory in Lund used to buy all of its electricity from a coal plant.',
    a: 'In 2020, it covered its roof with solar panels that supply most of its power.',
    b: 'its energy costs had fallen by a third two years later.',
    rel: 'result',
  },
  {
    lead: 'An octopus has a large brain for an animal of its size.',
    a: 'In laboratories, octopuses have proved to be skilled at solving unfamiliar problems.',
    b: 'several have learned to unscrew the lid of a jar to reach the food inside.',
    rel: 'example',
  },
  {
    lead: 'The novelist Edwin Marsh is remembered today for a single book.',
    a: 'That novel sold only a few hundred copies during his lifetime.',
    b: 'his travel writing, which almost no one reads now, made him wealthy.',
    rel: 'contrast',
  },
  {
    lead: 'Dunes protect the coast at Alder Bay from winter storms.',
    a: 'Local volunteers remove trash from the dunes every Saturday.',
    b: 'they plant long grasses whose roots keep the sand from blowing away.',
    rel: 'addition',
  },
  {
    lead: 'Rain in the Sonoran Desert is rare, and it often comes all at once.',
    a: 'Many plants there can store water for long periods.',
    b: 'a large saguaro cactus can hold enough water after a storm to survive for months.',
    rel: 'example',
  },
  {
    lead: 'The printing press made books far cheaper than copies written by hand.',
    a: 'Ordinary families could afford to own a few volumes for the first time.',
    b: 'the demand for teachers of reading grew quickly in many towns.',
    rel: 'result',
  },
  {
    lead: 'Cork is made from the bark of a type of oak tree.',
    a: 'The bark can be removed without cutting down the tree, and it grows back in nine years.',
    b: 'the material is light, holds heat well, and can be recycled many times.',
    rel: 'addition',
  },
  {
    lead: 'Sharks are often described as creatures that must swim constantly in order to breathe.',
    a: 'This is true of some species, including the great white shark.',
    b: 'the nurse shark can rest on the seafloor for hours while it pumps water over its gills.',
    rel: 'contrast',
  },
  {
    lead: 'For many years, the only record of the language was a list of two hundred words.',
    a: 'In 2003, a researcher found forty hours of old recordings in a university basement.',
    b: 'children in the community can now learn to speak the language from native voices.',
    rel: 'result',
  },
];
