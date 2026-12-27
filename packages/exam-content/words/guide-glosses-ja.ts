/**
 * 읽기 도움(seed/guides/ko.ts)에 나오는 단어의 일본어 뜻. 직접 작성, 검수 전.
 * 일본어 읽기 도움 전체는 AI로 만들지만, AI를 쓸 수 없는 학생에게도 단어 뜻은 보여 주기 위한 것이다.
 * 모의고사에 숨겨 두지 않은 지문의 단어만 있다. SAT 단어 목록(sat-glosses.ts)에 있는 단어는 뺀다.
 * 한 줄: 단어|일본어 뜻
 */
const LINES = String.raw`
volcano|火山
dormant|活動を休んでいる
monitor|監視する、見守る
closely|綿密に
aviator|飛行士
solo|一人で
journey|旅
nearly|ほぼ
storm|嵐
knock down|倒す
several|いくつかの
engineer|技術者、エンジニア
design|設計する
three-story|3階建ての
robotics|ロボット工学
sign up|申し込む
comet|彗星
loop|輪を描いて回る
orbit|軌道
carry|運ぶ、連れて行く
far beyond|〜のはるか向こうに
inner solar system|太陽系の内側
sociologist|社会学者
survey|調査（する）、アンケート
commuter|通勤者
surprising|驚くべき
predictable|予測できる
report|報告する、（調査で）答える
poem|詩
aloud|声に出して
lesson|授業
present|発表する；存在している
findings|研究結果
conference|学会
researcher|研究者
ancient|古代の
several weeks|数週間
seed|種
frost|霜
practice|慣行、習慣；練習（する）
grandparent|祖父母
follow|従う、ついて行く
result|結果
include|含む
response|反応、回答
teenager|10代の若者
less than|〜より少なく
edge|縁、端
nature reserve|自然保護区
a series of|一連の
shallow|浅い
attract|引き寄せる
migrate|（季節ごとに）移動する、渡る
crane|ツル
novelist|小説家
along with|〜と一緒に
former|以前の、元の
public reading|公開朗読会
recital|演奏会
mistake|間違い
echolocation|反響定位（音で位置を知る能力）
insect|昆虫
rely on|〜に頼る
mainly|主に
sense of smell|嗅覚
sight|視覚、視力
locate|見つけ出す
subway line|地下鉄の路線
expect|予想する、期待する
traffic|交通量
ridership|利用者数
hardly|ほとんど〜ない
planner|（都市）計画の担当者
photograph|写真
exposure time|露光時間
subject|（写真に）写る人
perfectly still|じっと動かずに
portrait studio|肖像写真館
brace|支え（の器具）
sitter|（写真のために）座る人
octopus|タコ
skin|皮膚
texture|質感
coral|サンゴ
repair|修理（する）、直す
route|道、路線
valley|谷、谷間の地域
poet|詩人
rarely|めったに〜ない
rhyme|韻
prefer|〜のほうを好む
loose|ゆるい、ほぐれた
speech|話し言葉、話すこと
strict|厳格な
couplet|2行で一組の詩句
battery|電池
store|蓄える、保管する
energy|エネルギー
capacity|容量
charge|充電；料金；非難；電荷
impractical|実用的でない
historian|歴史家
rapid|急速な
growth|成長
census|人口調査、国勢調査
resident|住民
axolotl|アホロートル（メキシコサンショウウオ）
salamander|サンショウウオ
feathery|羽のような
gill|えら
regrow|再び生やす
monarch butterfly|オオカバマダラ（チョウの一種）
painted lady|ヒメアカタテハ（チョウの一種）
distance|距離
composer|作曲家
alongside|〜と並んで
string orchestra|弦楽合奏団
premiere|初演
critic|批評家
noise|騒音
cite|（例として）挙げる
combine|組み合わせる
instrument|楽器；器具
farmland|農地
rain forest|熱帯雨林
empty into|〜に流れ込む
gulf|湾
set in|〜を舞台にした
fishing village|漁村
industrial|工業の
point of view|視点
narrator|語り手
natural light|自然光
wide|広い
aisle|通路
wheelchair|車いす
move around|動き回る
collection|収蔵品、コレクション
coin|硬貨
curator|学芸員
portion|部分
at any one time|一度に
storage|保管庫
experiment|実験
trial|試験、実験
trade guild|同業者組合、ギルド
restrictive|制限の厳しい
standard|基準
reputation|評判
quality|品質、性質
as a whole|全体として
goldfish|金魚
memory span|記憶が続く時間
train|訓練する
lever|レバー
certain|決まった、特定の
remove|取り除く
commonly|一般に
century|世紀
the dead|死者
complex|複雑な
roughly|おおよそ
mummy|ミイラ
debate|議論する
mummification|ミイラ作り
retired|引退した
watchmaker|時計職人
workshop|作業場
bulb|電球
bench|作業台
beneath|〜の下に
varnish|ニス
groove|溝
elbow|ひじ
wear|すり減らす（過去分詞 worn）
scholar|学者
describe|描写する、説明する
care about|〜に関心を持つ
appear|現れる、登場する
closer reading|より丁寧に読むこと
image|イメージ、心象
stand for|〜を表す
bent|曲がった
willow|柳
aging|老いていく
flooded|水浸しの
credit|功績を認める、〜のおかげとする
streetcar|路面電車
draw|引き出す；描く
crowded|混雑した
accept|受け入れる、認める
commute|通勤
decade|10年間
matter|重要である
arrival|到着、登場
affordable|手ごろな価格の
home loan|住宅ローン
spread|広がり
wealthy|裕福な
subscription|定期購読
literacy|読み書きの能力
limited|限られた
costly|高価な
tavern|居酒屋
afford|買う余裕がある
gold rush|ゴールドラッシュ
territory|地域、領土
period|時期、期間
chaos|混乱
miner|鉱夫
ignore|無視する
diary|日記
theft|盗み
claim code|採掘権の規則
settle|解決する
disorder|無秩序
self-rule|自治
nutrition|栄養学
average|平均的な
skip|抜かす
manage|管理する
randomly assign|無作為に割り当てる
nearly identical|ほとんど同じ
habit|習慣
common|よくある
city planner|都市計画の担当者
neighborhood|近所、地区
shade|日陰にする
sidewalk|歩道
release|放出する
measurement|測定
depend on|〜によって決まる
dense|密集した、密度の高い
crown|樹冠（木の上の部分）
lower|下げる
narrow|狭い
master|完全に身につける
sheet music|楽譜
play by ear|（楽譜なしで）耳で覚えて弾く
solid|しっかりした
foundation|基礎
beginning|初心者の
educator|教育者
overall|全体的な
progress|進歩
warn|警告する
nap|昼寝
fall asleep|眠り込む
slightly|わずかに
rested|よく休んだ
attention|注意力
caution|注意を促す
participant|参加者
apply to|〜に当てはまる
sleep disorder|睡眠障害
ecologist|生態学者
invasive|外来で侵入性の
native|在来の
recover|回復する、取り戻す
reason|推論する
regain|取り戻す
access to|〜を利用できること
plot|小さな区画の土地
invasion|侵入
supply|供給量
bare|むき出しの
take over|占領する
printing press|印刷機
complicate|単純でなくする
account|説明
parish record|教区の記録
found|設立する
widely available|広く手に入る
schooling|学校教育
glassmaker|ガラス職人
medieval|中世の
craft|技術、工芸
artisan|職人
chemical analysis|化学分析
plant ash|植物の灰
develop|発展させる
choreographer|振付師
perform|上演する
keep time|拍子を合わせる
breathing|呼吸の音
add|加える
recorded score|録音された音楽
section|部分
silent|音のない
audience|観客、聴衆
notice|気づく
hide|隠す
economist|経済学者
silk boom|絹の好景気
wealth|富
triple|3倍になる
deny|否定する
household record|家計の記録
income|収入
merchant|商人
silkworm|カイコ
go into debt|借金をする
mulberry tree|桑の木
living conditions|生活状況
urban planner|都市計画の担当者
temperature|温度
energy use|エネルギー使用量
harbor|港
speaker|（詩の）語り手
fishing town|漁業の町
moment of rest|休息のひととき
present A as B|AをBとして描く
earn|（努力して）得る、稼ぐ
labor|労働
local audience|地元の読者
aim at|〜に向ける
international|国際的な
literature|文学
style|文体
shift|変化
lantern|ランタン、灯
keeper|番人
lighthouse|灯台
comfort|慰め、安らぎ
routine|日課
archaeologist|考古学者
tower|塔
culture|文化
flood|洪水
disagree|同意しない
grain|穀物
songbird|鳴き鳥
great tit|シジュウカラの仲間の鳥
pitch|音の高さ
fixed|固定された
literary historian|文学史の研究者
polished|磨き上げられた
ordinary|普通の、平凡な
point to|〜を根拠に挙げる
manuscript|原稿、写本
frequently|頻繁に
draft|下書き；すきま風
for pleasure|楽しみのために
share|分かち合う；割合
contain|含む
nature center|自然学習館
season|季節
visitor|来訪者
busiest|最も混雑する
measure|測る
sprout|芽を出す
likely|〜しそうな
adult|大人
local news|地域のニュース
bakery|パン屋
whole-grain bread|全粒粉パン
sell out|売り切れる
weekday|平日
left over|残った
owner|持ち主、店主
office worker|会社員
nearby|近くの
marine biologist|海洋生物学者
warm-water vent|温かい水が噴き出す穴
healthy|健康な
harm|害を与える
elsewhere|ほかの場所で
expose|さらす
at least|少なくとも
vocabulary|語彙
daily|毎日の
reading period|読書の時間
surviving|現存する
coast|海岸
straight|まっすぐな
bay|湾、入り江
record|記録（する）、録音する
earthquake|地震
strike|襲う（過去形 struck）；ストライキ
raise|上げる
minimum wage|最低賃金
amount|額、量
local business|地元の店や会社
shorten|短くする
hours of operation|営業時間
total employment|全体の雇用
paleontologist|古生物学者
fossil|化石
dinosaur|恐竜
riverbed|川底
point out|指摘する
hillside|丘の斜面
plain|平野
whereas|〜である一方で
baker|パン職人
recipe|レシピ、作り方
gram|グラム
rumor|うわさ
mayor|市長
resign|辞任する
term|任期
biographer|伝記作家
admirer|称賛する人
explorer|探検家
promise|約束
geologist|地質学者
mineral|鉱物
basin|盆地
meteorite|隕石
pressure|圧力
reef|サンゴ礁
expected|予想された
forecast|予測
assumption|仮定、思い込み
trade|貿易
translator|翻訳家
idiom|慣用句
reader|読者
enzyme|酵素
chemist|化学者
hot spring|温泉
notable|注目すべき
philosopher|哲学者
essay|随筆、エッセイ
objection|反論
orchestra|管弦楽団
conductor|指揮者
rehearsal|リハーサル、練習
reform|改革
senator|上院議員
bill|法案
supporter|支持者
purpose|目的
catch|漁獲量
limit|制限する
beekeeper|養蜂家
colony|（生き物の）群れ、コロニー
sting|刺す
inspect|点検する
shelter|保護施設；保護する
breed|品種
seldom|めったに〜ない
indoors|屋内で
barn|納屋
price|値段、価格
nod|うなずく
wonderful|すばらしい
geographer|地理学者
directly|直接
government|政府
exist|存在する
copy|書き写す
cup|カップ
explain|説明する
neighbor|隣人
drawer|引き出し
weather|天気
bamboo|竹
grow back|再び生える
attractive|魅力的な
bookstore|書店
voter turnout|投票率
resist|抵抗する、受け入れない
residence|居住
throw away|捨てる
strip|細長い一片
rug|敷物
patch|継ぎを当てる
useful|役に立つ
install|設置する
giant|巨大な
mirror|鏡
square|広場
gather|集まる
tempting|ついそうしたくなる
shortage|不足
board|板
gull|カモメ
pier|桟橋
stamp|スタンプ、印
signature|署名
neat|きちんとした
ruin|破滅
edition|（本の）版
indecision|優柔不断
decisive|決断力のある
bone|骨
glue|接着剤（でつける）
harden|固まる
rough|粗い
cell|細胞
original|元の
yawn|あくびをする
empathy|共感
link|関連
destroy|破壊する
flame|炎
ash|灰
spending|支出
shrink|縮む、減る
budget|予算
label|ラベルをつける
explanation|説明
in practice|実際には
background|背景
first-time|初めての
grade|成績
semester|学期
weaken|弱める
interest|興味
tired|疲れた
dark|暗闇
stuck|動けなくなった
trust|信頼
heroine|女性の主人公
allow|許す
fiction|小説
count|数を数える；拍
dot|点
constant|一定の
bind|縛る、結びつける
rely|頼る
imagine|想像する
betrayal|裏切り
anonymous|匿名の
rate|評価する
match|一致
confidence|自信
percentage|割合、パーセント
invisible|目に見えない
user|利用者
ease|容易さ
vote|投票（する）
cap|ふた
effort|努力
dance hall|ダンスホール
dockworker|港湾労働者
banker|銀行家
ticket|切符、チケット
newspaper|新聞
eruption|噴火
unnoticed|気づかれない
wolf|オオカミ
pack|群れ
captive|飼育されている、捕らわれた
pen|囲い
offspring|（動物の）子
sculptor|彫刻家
visible|目に見える
decision|決定
firefly|ホタル
flash|光を点滅させる
at random|でたらめに
signal|合図
instead|その代わりに
point|指す
put down|下に置く
camel|ラクダ
hump|こぶ
fat|脂肪
official|役人
citizen|市民
search|検索；探す
attend|出席する
proverb|ことわざ
broth|スープ、だし
weakness|弱点
community|共同体、地域社会
sonata|ソナタ
exciting|わくわくする
tempo|テンポ
listener|聞き手
hurry|急ぐ
role|役
precisely|まさに
eyebrow|まゆ
pause|間、休止
weight|重さ
wool|羊毛
private|私的な
clerk|書記
stained|染みのついた
barely|かろうじて
cookbook|料理本
misspell|つづりを間違える
unusual|珍しい
missing|欠けている
patient|患者
medicine|薬
pill|錠剤
blood test|血液検査
regularly|きちんと、定期的に
household|家庭
behave|行動する
shop|店
close|閉店する
notebook|ノート
past|〜を過ぎて
line|線、列
borrow|借りる
goat|ヤギ
plow|すき（畑を耕す道具）
wheat|小麦
neighboring|隣の
death rate|死亡率
clinic|診療所
rank|順位をつける
judge|判断する
skill|技能
moth|ガ
nectar|花の蜜
tube|管
tongue|舌
pollen|花粉
disappear|消える
weaver|織り手
wage|賃金
independence|独立、自立
loom|織機
course|進路、水路
under way|進行中の
professional|プロの、専門の
performer|演奏者、演者
remember|覚えている
quiz|小テスト
object|物；反対する
action|行動
in view|見える所に
moment|瞬間
linguist|言語学者
mint|ミント
cabbage|キャベツ
butterfly|チョウ
row|列
bridge|橋
construction|建設
length|長さ
cost|費用
darkness|暗闇
bury|埋める
botanist|植物学者
admission|入場
attendance|来場者数
maritime|海の、海事の
false|偽の
journalist|記者
fool|だます
reply|答える
improve|よくなる
director|館長、責任者
umbrella|傘
sales|売り上げ、販売量
blame|〜のせいにする
analyst|分析家
wait|待ち時間
nearly equal|ほぼ同じ
mural|壁画
fade|色あせる
outdoors|屋外で
wall|壁
poll|世論調査
announce|発表する
statistician|統計学者
justify|正当化する
cork|コルク
float|浮く
steel|鋼鉄
hollow|中が空洞の
irregular|不規則な
hidden|隠れた
reptile|爬虫類
guard|守る
shell|殻
dig|掘る
view|見方
ability|能力
vaccine|ワクチン
disease|病気
recommend|勧める
fear|恐れる
rise|上がる、増える；膨らむ
opening|（チェスの）序盤の手
by heart|暗記して
opponent|対戦相手
memorized|暗記した
risk|危険
felt|フェルト
soap|せっけん
fiber|繊維
cloth|布
come apart|ばらばらになる
outsider|外部の人
cemetery|墓地
festival|祭り
museum|博物館、美術館
café|カフェ
gallery|展示室
archive|記録保管所
factory|工場
value|大切にする
owl|フクロウ
communicate|伝え合う
answer|答える
simply|単に
dictionary|辞書
publish|出版する
authority|権威
quote|引用する
canal|運河
by hand|手で
steam-powered|蒸気で動く
machine|機械
tidal|潮の
turbine|タービン
seawater|海水
in advance|前もって
glass artist|ガラス工芸家
hang|かかっている
broken|壊れた、割れた
collect|集める、集まる
jellyfish|クラゲ
actually|実際は
digest|消化する
produce|作り出す、産む
survive|生き残る
spice|香辛料
account book|帳簿
article|記事、論文
parrot|オウム
heaviest|最も重い
fly|飛ぶ
active|活動する
architect|建築家
hallway|廊下
covered|屋根のある
algae|藻類
drift|漂う
skeleton|骨格
beetle|甲虫
fog|霧
surface|表面、水面
license plate|ナンバープレート
cable|ケーブル、電線
sense|感知する
track|追跡する
planet|惑星
ring|輪
faint|かすかな
dust|ちり、ほこり
discover|発見する
mussel|ムール貝の仲間
attach|くっつける
protein|タンパク質
molecule|分子
hedge|生け垣
nest|巣を作る
volunteer|ボランティア
yeast|酵母
wild|野生の
flour|小麦粉
ban|禁止する
double|2倍になる
pup|（動物の）子
mainland|本土
connect|つなぐ
reach|届く、達する
coat|表面を覆う
layer|層
clay pot|土器のつぼ
untreated|処理していない
camera|カメラ
choose|選ぶ
doorway|戸口
angle|角度
lens|レンズ
biologist|生物学者
deep sea|深海
fall apart|崩れる
ship|船
serve as|〜として使われる
hospital|病院
finally|最後に
cross|渡る
slowly|ゆっくり
lecture|講義
lifetime|一生
observer|観察者
tell apart|見分ける
song|歌
almost|ほとんど
clock|時計
stop|止まる、やむ
cleaner|清掃する人
unplug|プラグを抜く
outlet|コンセント
place name|地名
cape|岬
sailor|船乗り
return|戻る
rain|雨
outside|外へ
puddle|水たまり
newest|最も新しい
whale|クジラ
stairs|階段
colleague|同僚
spend|使う、費やす
keep|保つ、とっておく
kiln|窯
clay|粘土
bowl|鉢、わん
crack|ひびが入る
cause|原因
dated|日付のある
publisher|出版社
crossed-out|線を引いて消された
kelp|ケルプ（大きな海藻）
forest|森
crab|カニ
seal|アザラシ
marathon|マラソン
runner|走者
drink|飲む
dangerous|危険な
little|少ししか〜ない
inventor|発明家
zipper|ファスナー
file|（書類を）提出する
pine|松
sealed|閉じられた、密封された
cone|松ぼっくり
resin|樹脂、松やに
melt|溶かす
printed|印刷された
meant for|〜のための
host|（客を迎える）主人
town|町
bank|銀行
hotel|ホテル
remain|残る
desert|砂漠
empty|空の
network|網、ネットワーク
well|井戸
soldier|兵士
send|送る
war|戦争
locked|鍵のかかった
kept|保管された
ruined|荒れ果てた
palace|宮殿
dusk|夕暮れ
robot|ロボット
own|自分自身の
local|地元の
reckless|無謀な
admired|称賛される
honeybee|ミツバチ
queen|女王
worker|働きバチ
fill|満たす
honey|はちみつ
out of print|絶版の
for sixty years|60年間
sea otter|ラッコ
wrap|巻く、包む
current|水の流れ、海流
away|遠くへ
scientist|科学者
condition|条件
change|変化
bird|鳥
garden|庭
every morning|毎朝
delta|三角州
field|畑、野原
mud|泥
dam|ダム
fertilizer|肥料
company|会社
test|試す
longer|より長く
known for|〜で知られる
paint|絵を描く
at night|夜に
pair|一組、つがい
falcon|ハヤブサ
spring|春
chick|ひな
silence|沈黙、静けさ
frog|カエル
smoke|煙
restless|落ち着かない
farmer|農民
ice sheet|氷床（広い氷）
entirely|完全に
sea level|海面
note|音、音符；注釈
apprentice|見習い
pigment|顔料
prepare|準備する
plaster|しっくい
admire|感心する、称賛する
handling|扱い方
agree|同意する
sky|空
tree ring|年輪
drought|干ばつ
violinist|バイオリン奏者
difficult|難しい
passage|（音楽の）一節
model|模型、モデル
failure|失敗
meeting|会議
clumsy|不器用な
waddle|よちよち歩く
graceful|優雅な
stiff|硬い
useless|役に立たない
flipper|ひれ状の足
fruit|果実
plenty of|たくさんの
soil|土
block|さえぎる
pot|鉢
yard|庭
furniture|家具
flee|逃げる
port|港
pay attention|注意を払う
sponge|海綿、スポンジ
protect|守る
hunt|狩りをする
lose|失う
worry|心配
market|市場
stall|屋台、売り台
seller|売り手
loaf|パン1個
closing time|閉店時間
food bank|フードバンク（食料を分ける所）
as usual|いつものように
streetlight|街灯
unlit|明かりのついていない
full of|〜でいっぱいの
artist|芸術家、画家
log|丸太
therefore|したがって
herb|ハーブ
every other day|1日おきに
lightly|軽く
hiker|ハイカー
moss|コケ
damp|湿った
shady|日陰の
trunk|木の幹
used to|以前は〜した
rider|乗客
spot|見つける
sign|標識
melody|メロディー
rhythm|リズム
verse|（歌の）節
songwriter|作詞作曲家
`;

export const GUIDE_WORDS_JA: ReadonlyMap<string, string> = new Map(
  LINES.trim()
    .split('\n')
    .map((line) => {
      const [word, meaning] = line.split('|') as [string, string];
      return [word.toLowerCase(), meaning];
    }),
);
