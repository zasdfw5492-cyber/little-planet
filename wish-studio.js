/* 小小星球 2.3.1：免費本機像素組合工作坊。無 AI API、無網路請求。
 * 將文字轉成多個主體及外觀特徵，再以原創像素圖形渲染。
 */
const WishStudio=(()=>{
"use strict";
const RULES=[
 {id:"partner",name:"理想伴侶",cloud:"partner",re:/男友|女友|男朋友|女朋友|伴侶|另一半|交(?:一個|個|到)?[^，。！？]{0,30}(?:男生|女生|男人|女人)|帥哥|美女|肌肉男|高鼻[樑梁]/},
 {id:"dog",name:"狗狗",cloud:"pet",re:/狗|柴犬|柴柴|柯基|哈士奇|拉布拉多|黃金獵犬|金毛|貴賓犬|博美|吉娃娃|邊境牧羊犬/},
 {id:"cat",name:"貓咪",cloud:"pet",re:/貓|英短|美短|布偶|橘貓/},
 {id:"hamster",name:"倉鼠",cloud:"pet",re:/倉鼠|黃金鼠|三線鼠|布丁鼠/},
 {id:"rabbit",name:"兔子",cloud:"pet",re:/兔子|養兔|兔兔|垂耳兔/},
 {id:"bird",name:"小鳥",cloud:"pet",re:/鳥|鸚鵡|文鳥|虎皮/},
 {id:"fish",name:"魚兒",cloud:"pet",re:/養魚|金魚|鬥魚|水族|熱帶魚/},
 {id:"turtle",name:"烏龜",cloud:"pet",re:/烏龜|養龜|陸龜|水龜/},
 {id:"dragon",name:"小龍",cloud:"pet",re:/東方龍|中國龍|中式龍|神龍|青龍|金龍|西方龍|西式龍|飛龍|火龍|冰龍|水龍|幼龍|龍寶寶|龍蛋|巨龍|龍族|(?:養|想要|擁有|領養|收養|買|得到|召喚)[^，。！？]{0,18}龍(?:$|寶寶|幼崽|當寵物|和|跟|與|及|還有|，|。|陪我|一起|的願望)|^(?:小)?龍$/},
 {id:"lizard",name:"蜥蜴",cloud:"pet",re:/蜥蜴|守宮|壁虎|變色龍|鬃獅蜥|鬆獅蜥|鬣蜥|巨蜥|科莫多龍|石龍子|草蜥|鬍鬚龍|鬍子龍/},
 {id:"snake",name:"小蛇",cloud:"pet",re:/養蛇|小蛇|蛇蛇|玉米蛇|球蟒|蟒蛇|眼鏡蛇|蛇當寵物/},
 {id:"dino",name:"小恐龍",cloud:"pet",re:/恐龍|暴龍|三角龍|劍龍|腕龍|迅猛龍|翼龍/},
 {id:"horse",name:"小馬",cloud:"pet",re:/養馬|小馬|駿馬|騎馬|獨角獸|飛馬|天馬/},
 {id:"woodland",name:"森林小動物",cloud:"pet",re:/狐狸|狐仙|北極狐|熊貓|大熊貓|北極熊|小熊|養熊|松鼠|浣熊|龍貓|毛絲鼠|小熊貓/},
 {id:"frog",name:"小青蛙",cloud:"pet",re:/青蛙|樹蛙|角蛙|蟾蜍/},
 {id:"butterfly",name:"蝴蝶",cloud:"pet",re:/蝴蝶|蝶蛹|蝴蝶翅膀/},
 {id:"seaAnimal",name:"海洋朋友",cloud:"pet",re:/鯨魚|藍鯨|虎鯨|海豚|鯊魚|魟魚|水母|章魚|企鵝|海豹/},
 {id:"flying",name:"飛翔的自己",cloud:"joy",re:/飛翔|在天空(?:中)?飛|飛上天空|飛上天|飛起來|會飛(?!機)|能飛(?!機)|自由飛|(?:想要|想|希望|可以|能夠|要|讓我|學會)(?:自己|真的|能夠|可以|自由)?飛(?!機|行器|行傘|行船)|飛到(?:天|空中|雲端)|飛行(?!器|傘)|翱翔|長出翅膀|擁有翅膀|想要翅膀|^飛$/},
 {id:"space",name:"星際探索",cloud:"travel",re:/太空|宇宙|月球|月亮|星空|星際|銀河|火星|登月|星球|外星|火箭/},
 {id:"time",name:"時間之門",cloud:"joy",re:/時光倒流|時間倒流|回到過去|回到小時候|回到從前|停住時間|時間暫停|穿越時空|時間機器|重來一次/},
 {id:"invisible",name:"隱形魔法",cloud:"joy",re:/隱形|隱身|透明人|消失術/},
 {id:"magic",name:"魔法與超能力",cloud:"joy",re:/魔法|魔術|超能力|瞬間移動|傳送|念力|變身|許願魔杖|魔杖|仙術|法術/},
 {id:"freedom",name:"自由之門",cloud:"joy",re:/自由|不受束縛|不被束縛|解脫|想逃離|放飛自己/},
 {id:"calm",name:"寧靜小湖",cloud:"health",re:/內心平靜|平靜|安心|心安|安穩|不再焦慮|不要焦慮|不再害怕|放下過去|停止內耗|不用擔心|沒有壓力|想休息|放空|清靜/},
 {id:"dream",name:"溫柔夢境",cloud:"joy",re:/好夢|美夢|做夢|夢境|夢到|睡個好覺|想睡覺|睡得好|好好睡/},
 {id:"nature",name:"大自然",cloud:"joy",re:/大自然|森林|山林|山頂|爬山|登山|瀑布|野外|草原|大海|看海|海邊|沙灘|海灘|海洋|湖泊/},
 {id:"achievement",name:"夢想成就",cloud:"work",re:/成功|達成目標|實現夢想|夢想成真|得獎|拿到獎牌|冠軍|金牌|突破|進步|變得更好|變厲害|自信|勇敢|被肯定|有自信/},
 {id:"shop",name:"夢想小店",cloud:"job",re:/咖啡店|咖啡廳|書店|花店|甜點店|餐廳|開店|自己的店|麵包店/},
 {id:"object",name:"夢想物件",cloud:"joy",re:/戒指|項鍊|項鏈|手錶|手表|包包|手提包|背包|鞋子|球鞋|衣服|洋裝|耳機|頭戴式耳機|玩偶|娃娃|布偶娃娃|雨傘|氣球|風箏|熱氣球|眼鏡|畫畫|畫筆|畫布/},
 {id:"job",name:"工作順利",cloud:"job",re:/工作|上班|職場|事業|升職|求職|面試|加薪|轉職|升遷|升官|找到工作|找工作|創業/},
 {id:"money",name:"金幣與存錢罐",cloud:"money",re:/財務自由|賺錢|財富|存錢|發財|收入|金錢|中獎|財運|金幣|存到|有錢|經濟|薪水/},
 {id:"house",name:"夢想房屋",cloud:"home",re:/買房|房子|新家|自己的家|房屋|公寓|別墅|小屋|豪宅/},
 {id:"car",name:"夢想汽車",cloud:"car",re:/買車|汽車|跑車|開車|轎車|電動車/},
 {id:"bike",name:"自行車",cloud:"travel",re:/腳踏車|自行車|單車|單車旅行|自行車/},
 {id:"travel",name:"旅行",cloud:"travel",re:/旅行|旅遊|出國|飛機|度假|日本|韓國|環遊世界|旅程/},
 {id:"study",name:"書本與成績",cloud:"study",re:/考試|學業|讀書|學習|成績|畢業|上榜|學校|大學|證照|學位/},
 {id:"health",name:"健康生命樹",cloud:"health",re:/健康|身體好|康復|睡眠|病痛|長壽|身體健康|痊癒/},
 {id:"family",name:"家人平安",cloud:"family",re:/家人|父母|爸爸|媽媽|全家|家族/},
 {id:"love",name:"愛心與花束",cloud:"love",re:/愛情|戀愛|結婚|告白|姻緣|感情|幸福婚姻|婚禮/},
 {id:"friend",name:"朋友相聚",cloud:"joy",re:/朋友|友誼|友情|知己|聚會/},
 {id:"food",name:"美食",cloud:"food",re:/美食|蛋糕|甜點|火鍋|冰淇淋|冰淇凌|壽司|拉麵|巧克力|草莓|珍珠奶茶|奶茶|披薩|比薩|漢堡|炸雞|薯條|牛排|麵包|咖啡|西瓜|蘋果|香蕉|水果|火龍果|龍蝦|冰棒|便當|飯糰|餅乾/},
 {id:"tech",name:"電腦與科技",cloud:"job",re:/電腦|筆電|手機|平板|遊戲機|相機|攝影|顯示卡|主機|程式|寫程式|程式設計/},
 {id:"music",name:"樂器與音符",cloud:"joy",re:/音樂|鋼琴|吉他|唱歌|演唱會|樂器|提琴/},
 {id:"sports",name:"運動",cloud:"health",re:/打球|籃球|足球|運動|跑步|健身|游泳|馬拉松|重訓/},
 {id:"flower",name:"花束與植物",cloud:"joy",re:/種花|花束|玫瑰|向日葵|鬱金香|花園|植物|盆栽|種樹/},
 {id:"weather",name:"晴天與彩虹",cloud:"joy",re:/晴天|下雪|雪景|彩虹|下雨|天氣|看雪/},
 {id:"gift",name:"禮物",cloud:"joy",re:/禮物|生日|生日快樂|驚喜|禮盒|禮品/},
 {id:"luck",name:"幸運四葉草",cloud:"work",re:/好運|幸運|順利|平安|順心|一切順利/},
 {id:"joy",name:"快樂彩虹",cloud:"joy",re:/開心|快樂|幸福|放鬆|心情|笑容/}
];
const colorWords=[
 [/黑色|黑髮|黑毛|黑狗|黑貓|黑衣/,"黑色","#4b4657"],
 [/白色|白毛|白狗|白貓|銀髮|白髮|白衣/,"白色","#f2e7dc"],
 [/金色|金髮|金毛|黃色|黃金獵犬/,"金色","#e7bc69"],
 [/棕色|咖啡色|棕髮|棕毛/,"棕色","#9c694e"],
 [/粉紅|粉色/,"粉色","#eaa7bd"],
 [/藍色|藍髮/,"藍色","#8fbad9"],
 [/紅色|紅髮/,"紅色","#ca777c"],
 [/灰色|灰毛/,"灰色","#9eabb6"],
 [/橘色|橘貓/,"橘色","#dfa273"]
];
const breeds=[[/柴犬|柴柴/,"柴犬"],[/柯基/,"柯基"],[/哈士奇/,"哈士奇"],[/黃金獵犬|金毛/,"黃金獵犬"],[/貴賓犬|貴賓狗|泰迪/,"貴賓犬"],[/博美/,"博美"],[/拉布拉多/,"拉布拉多"],[/吉娃娃/,"吉娃娃"],[/邊境牧羊犬|邊牧/,"邊境牧羊犬"]];
// 只將爬蟲相關文字常見簡體字正規化；不改動願望原文。
const reptileText=text=>text.replace(/[龙养变狮须胡绿蓝红黄银东国飞宝]/g,ch=>({"龙":"龍","养":"養","变":"變","狮":"獅","须":"鬚","胡":"鬍","绿":"綠","蓝":"藍","红":"紅","黄":"黃","银":"銀","东":"東","国":"國","飞":"飛","宝":"寶"}[ch]||ch));
const nonDragon=/變色龍|科莫多龍|鬍鬚龍|鬍子龍|石龍子|恐龍|暴龍|三角龍|劍龍|腕龍|迅猛龍|翼龍|龍貓|龍蝦|火龍果|龍眼|龍井|龍舟|龍山寺|成龍|龍門/g;
function matches(rule,clause){
 if(rule.id==="dragon")return rule.re.test(reptileText(clause).replace(nonDragon," "));
 if(rule.id==="lizard")return rule.re.test(reptileText(clause));
 if(rule.id==="cat")return rule.re.test(clause.replace(/(?:小)?熊貓|龍貓/g," "));
 if(rule.id==="flying")return rule.re.test(reptileText(clause));
 if(rule.id==="object")return rule.re.test(clause.replace(/眼鏡蛇/g," "));
 return rule.re.test(clause);
}
const fallback={id:"personal",name:"專屬願望意象",cloud:"star",traits:[],recognized:false};
function personal(value){
 const raw=String(value||"").trim(),short=raw.replace(/^(?:我)?(?:好|很)?(?:希望|想要|想|願望是|願能|願|要)(?:自己)?/,"").trim()||raw;
 const chars=Array.from(short),label=chars.slice(0,18).join("")+(chars.length>18?"…":"");
 let seed=2166136261; for(const ch of raw)seed=Math.imul(seed^ch.codePointAt(0),16777619)>>>0;
 return {...fallback,label,seed,traits:[]};
}
function detail(rule,text){
 const traits=[],d={id:rule.id,name:rule.name,cloud:rule.cloud,traits,recognized:true};
 const color=colorWords.find(([r])=>r.test(text));
 if(color){d.color=color[2];traits.push(color[1]);}
 if(rule.id==="partner"){
   d.gender=/女友|女朋友|女生|女人|美女|女性/.test(text)?"female":/男友|男朋友|男生|男人|肌肉男|帥哥|男性/.test(text)?"male":"neutral";
   d.muscular=/肌肉|健壯|壯碩|腹肌|胸肌|重訓|健身|精壯|壯男/.test(text);
   d.tall=/高個子|高挑|身高|高大的|180|185|190/.test(text);
   d.nose=/高鼻[樑梁]|挺鼻|鼻子很挺/.test(text);
   d.long=/長髮|長發|長頭髮/.test(text)||d.gender==="female"&&!/短髮|短发|短頭髮/.test(text);
   d.glasses=/眼鏡|戴眼鏡/.test(text);d.suit=/西裝|正式|襯衫/.test(text);d.beard=/鬍鬚|鬍子|鬍渣|落腮鬍/.test(text);
   d.hair=/金髮|金发|金色頭髮/.test(text)?"#dfb66d":/銀髮|白髮|銀发/.test(text)?"#d0dbe4":/棕髮|棕发|棕色頭髮/.test(text)?"#956445":"#49383d";
   d.name=d.gender==="male"?"理想男友":d.gender==="female"?"理想女友":"理想伴侶";
   traits.length=0;traits.push(d.muscular?"健壯肌肉體型":"一般體型");if(d.tall)traits.push("高挑");if(d.nose)traits.push("高鼻樑");traits.push(d.long?"長髮":"短髮");if(d.hair!=="#49383d")traits.push(d.hair==="#dfb66d"?"金髮":d.hair==="#d0dbe4"?"銀髮":"棕髮");if(d.glasses)traits.push("眼鏡");if(d.beard)traits.push("鬍鬚");if(d.suit)traits.push("西裝");
 }
 if(rule.id==="dog"){const breed=breeds.find(([r])=>r.test(text));d.breed=breed?breed[1]:"";if(d.breed){d.name=d.breed;traits.push("犬種："+d.breed);}d.small=/小型|小狗|幼犬|迷你/.test(text);if(d.small)traits.push("小型犬");}
 if(rule.id==="dragon"||rule.id==="lizard"){
   text=reptileText(text);
   const extra=[[/綠色|綠龍|綠蜥|綠鬣蜥|青龍|青色/,"綠色","#7dbb8a"],[/紫色|紫龍|紫蜥/,"紫色","#be9bd7"],[/藍色|藍龍|藍蜥/,"藍色","#82b6db"],[/紅色|紅龍|紅蜥/,"紅色","#d88484"],[/金色|金龍|黃色|黃金/,"金色","#e7bc69"],[/白色|白龍|白蜥/,"白色","#eee5d8"],[/黑色|黑龍|黑蜥/,"黑色","#777890"],[/橘色|橙色/,"橘色","#e6a477"]];
   const ec=extra.find(([r])=>r.test(text));
   if(ec){if(d.color)traits.shift();d.color=ec[2];traits.unshift(ec[1]);}
   if(rule.id==="dragon"){
     d.eastern=/東方龍|中國龍|中式龍|神龍|青龍|金龍/.test(text);
     d.element=/冰龍|冰霜|冰系|冰屬性/.test(text)?"ice":/火龍|火焰|噴火|火系|火屬性/.test(text)?"fire":/水龍|水系|水屬性/.test(text)?"water":"";
     d.name=d.eastern?"東方小龍":d.element==="ice"?"冰霜飛龍":d.element==="fire"?"火焰飛龍":d.element==="water"?"水之飛龍":"小飛龍";
     if(d.element)traits.push({ice:"冰霜",fire:"火焰",water:"水系"}[d.element]);
   }else{
     d.species=/變色龍/.test(text)?"chameleon":/鬃獅蜥|鬆獅蜥|鬍鬚龍|鬍子龍/.test(text)?"bearded":/睫角守宮|冠紋守宮/.test(text)?"crested":/豹紋守宮/.test(text)?"leopard":/守宮|壁虎/.test(text)?"gecko":/鬣蜥/.test(text)?"iguana":/科莫多|巨蜥/.test(text)?"monitor":/石龍子/.test(text)?"skink":"lizard";
     d.name={chameleon:"變色龍",bearded:"鬃獅蜥",crested:"睫角守宮",leopard:"豹紋守宮",gecko:/壁虎/.test(text)?"壁虎":"守宮",iguana:"鬣蜥",monitor:/科莫多/.test(text)?"科莫多巨蜥":"巨蜥",skink:"石龍子",lizard:"蜥蜴"}[d.species];
   }
 }
 if(rule.id==="dino"){d.species=/翼龍/.test(text)?"ptero":/三角龍/.test(text)?"triceratops":/劍龍/.test(text)?"stego":/腕龍/.test(text)?"longneck":/暴龍|迅猛龍/.test(text)?"rex":"dino";d.name={ptero:"翼龍",triceratops:"三角龍",stego:"劍龍",longneck:"腕龍",rex:"小暴龍",dino:"小恐龍"}[d.species];}
 if(rule.id==="horse"){d.unicorn=/獨角獸/.test(text);d.wings=/飛馬|天馬/.test(text);d.name=d.unicorn?"獨角獸":d.wings?"飛馬":"小馬";}
 if(rule.id==="woodland"){d.species=/狐狸|狐仙|北極狐/.test(text)?"fox":/小熊貓/.test(text)?"redpanda":/熊貓/.test(text)?"panda":/松鼠/.test(text)?"squirrel":/浣熊/.test(text)?"raccoon":/龍貓|毛絲鼠/.test(text)?"chinchilla":"bear";d.name={fox:"狐狸",redpanda:"小熊貓",panda:"熊貓",squirrel:"松鼠",raccoon:"浣熊",chinchilla:"龍貓",bear:/北極熊/.test(text)?"北極熊":"小熊"}[d.species];if(/北極狐|北極熊/.test(text)&&!d.color)d.color="#ece7dc";}
 if(rule.id==="seaAnimal"){d.species=/鯊魚/.test(text)?"shark":/海豚/.test(text)?"dolphin":/水母/.test(text)?"jellyfish":/章魚/.test(text)?"octopus":/企鵝/.test(text)?"penguin":/海豹/.test(text)?"seal":/魟魚/.test(text)?"ray":"whale";d.name={shark:"鯊魚",dolphin:"海豚",jellyfish:"水母",octopus:"章魚",penguin:"企鵝",seal:"海豹",ray:"魟魚",whale:"鯨魚"}[d.species];}
 if(rule.id==="flying"){d.wings=true;d.name="飛翔的自己";}
 if(rule.id==="nature"){d.ocean=/大海|看海|海邊|沙灘|海灘|海洋/.test(text);d.name=d.ocean?"遼闊海洋":/瀑布|湖泊/.test(text)?"山水小景":"森林山景";}
 if(rule.id==="object"){d.object=/戒指/.test(text)?"ring":/項鍊|項鏈/.test(text)?"necklace":/手錶|手表/.test(text)?"watch":/包包|手提包|背包/.test(text)?"bag":/鞋子|球鞋/.test(text)?"shoe":/衣服|洋裝/.test(text)?"dress":/耳機/.test(text)?"headphones":/玩偶|娃娃/.test(text)?"doll":/雨傘/.test(text)?"umbrella":/熱氣球/.test(text)?"balloon":/氣球/.test(text)?"balloon":/風箏/.test(text)?"kite":/眼鏡/.test(text)?"glasses":"paint";d.name={ring:"戒指",necklace:"項鍊",watch:"手錶",bag:"包包",shoe:"鞋子",dress:"衣服",headphones:"耳機",doll:"玩偶",umbrella:"雨傘",balloon:"氣球",kite:"風箏",glasses:"眼鏡",paint:"繪畫"}[d.object];}
 if(rule.id==="shop"){d.name=/書店/.test(text)?"夢想書店":/花店/.test(text)?"夢想花店":/咖啡/.test(text)?"夢想咖啡店":"夢想小店";}
 if(rule.id==="food"){
   d.food=/漢堡/.test(text)?"burger":/炸雞|薯條/.test(text)?"fries":/咖啡/.test(text)?"coffee":/水果|蘋果|香蕉|西瓜|火龍果/.test(text)?"fruit":/龍蝦/.test(text)?"lobster":/牛排|便當|飯糰/.test(text)?"meal":/麵包|餅乾/.test(text)?"bread":/拉麵|火鍋/.test(text)?"bowl":/奶茶/.test(text)?"tea":/壽司/.test(text)?"sushi":/披薩|比薩/.test(text)?"pizza":/冰淇[淋凌]|冰棒/.test(text)?"ice":"cake";
   d.name={burger:"漢堡",fries:/炸雞/.test(text)?"炸雞與薯條":"薯條",coffee:"咖啡",fruit:/西瓜/.test(text)?"西瓜":/香蕉/.test(text)?"香蕉":/火龍果/.test(text)?"火龍果":/蘋果/.test(text)?"蘋果":"水果",lobster:"龍蝦",meal:/牛排/.test(text)?"牛排":/飯糰/.test(text)?"飯糰":"便當",bread:/餅乾/.test(text)?"餅乾":"麵包",bowl:/火鍋/.test(text)?"火鍋":"拉麵",tea:"珍珠奶茶",sushi:"壽司",pizza:"披薩",ice:/冰棒/.test(text)?"冰棒":"冰淇淋",cake:"蛋糕甜點"}[d.food];
 }
 if(rule.id==="tech"){d.device=/手機/.test(text)?"phone":/相機|攝影/.test(text)?"camera":/遊戲機/.test(text)?"console":"computer";d.name={phone:"手機",camera:"相機",console:"遊戲機",computer:"電腦"}[d.device];}
 if(rule.id==="travel"){d.destination=/日本/.test(text)?"日本":/韓國/.test(text)?"韓國":/香港/.test(text)?"香港":/台灣|臺灣/.test(text)?"台灣":"";if(d.destination){d.name=d.destination+"旅行";traits.push(d.destination);}}
 if(rule.id==="house"&&/別墅|豪宅/.test(text)){d.large=true;d.name="夢想別墅";}
 if(rule.id==="car"&&/跑車/.test(text)){d.sport=true;d.name="夢想跑車";}
 if(rule.id==="weather"&&/下雪|雪景|看雪/.test(text)){d.snow=true;d.name="雪景";}
 return d;
}
function parse(value){
 const text=String(value||"").normalize("NFKC").slice(0,120).trim();
 if(!text)return [personal("")];
 // 拆開願望；避免把工作順利同一句再解讀成多餘四葉草。
 const clauses=text.replace(/(?:以及|另外|還想|而且|並且|也想|和我想|跟我想|還要|還有|並想|和(?=一[隻個台輛本套條])|跟(?=一[隻個台輛本套條]))/g,"，").split(/[，,。！？；;、\n]+/).map(x=>x.trim()).filter(Boolean);
 const out=[],seen=new Set();
 for(const clause of clauses.length?clauses:[text]){
   if(/^(?:我)?(?:不想|不要|不希望)(?!要)/.test(clause))continue;
   const hits=RULES.filter(r=>matches(r,clause));
   const has=id=>hits.some(h=>h.id===id);
   const useful=hits.filter(r=>!(r.id==="love"&&has("partner"))&&!(r.id==="luck"&&hits.some(h=>["job","health","family","money","study","achievement"].includes(h.id)))&&!(r.id==="joy"&&hits.some(h=>["partner","health","family","love","friend","calm","dream","flying"].includes(h.id)))&&!(r.id==="sports"&&has("partner"))&&!(r.id==="friend"&&has("partner"))&&!(r.id==="object"&&has("partner")&&/眼鏡/.test(clause))&&!(r.id==="freedom"&&(has("flying")||/財務自由/.test(clause)))&&!(r.id==="magic"&&(has("invisible")||has("time")))&&!(r.id==="health"&&has("dream"))&&!(r.id==="food"&&has("shop"))&&!(r.id==="travel"&&has("space")&&/月球|太空|宇宙|火星|星際/.test(clause)));
   if(!useful.length){
     const traitOnly=/^(?:[\s,，、]*(?:很|比較|有|想要|的|一點|可愛|帥氣|帥|漂亮|高鼻樑|高鼻梁|肌肉|健壯|高挑|高個子|長髮|短髮|戴眼鏡|西裝|鬍鬚|黑色|白色|金色|棕色|粉色|粉紅色|紅色|藍色|綠色|灰色|橘色|紫色|火焰|冰霜|小型|迷你|幼年|有翅膀|\d{2,3}公分|\d{2,3}cm))+[\s。！？]*$/i.test(clause);
     if(!out.length||!traitOnly)out.push(personal(clause));
   }
   for(const rule of useful){
     const d=detail(rule,clause);
     const key=d.id;
     if(seen.has(key)){
       const old=out.find(o=>o.id===key);
       if(d.id==="partner"&&old){Object.assign(old,detail(rule,text));}
       continue;
     }
     seen.add(key);out.push(d);
   }
 }
 // 跨逗號的外觀描述仍歸到前面的人物或動物（如「男友，高鼻樑、肌肉」）。
 const partner=out.find(r=>r.id==="partner");if(partner)Object.assign(partner,detail(RULES[0],text));
 const dog=out.find(r=>r.id==="dog");if(dog&&out.length===1)Object.assign(dog,detail(RULES[1],text));
 if(out.length===1&&["dragon","lizard"].includes(out[0].id))Object.assign(out[0],detail(RULES.find(r=>r.id===out[0].id),text));
 if(!out.length)return [personal(text)];
 return out.slice(0,8);
}
function describe(text){const items=parse(text);return items.map(i=>i.recognized?i.name+(i.traits.length?"（"+i.traits.join("、")+"）":""):i.name+(i.label?"「"+i.label+"」":"")).join(" ＋ ");}
function cloudKind(text){const items=parse(text);return (items.find(i=>i.recognized)||items[0]).cloud;}

/* 每個物件以 64×64 像素設計，渲染時依格子數放大。 */
function paint(ctx,desc,x,y,scale,t=0){
 const c=(a,b,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x+a*scale),Math.round(y+b*scale),Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale)));};
 const disk=(cx,cy,r,col)=>{for(let k=-r;k<=r;k++){let w=Math.floor(Math.sqrt(r*r-k*k));c(cx-w,cy+k,w*2+1,1,col);}};
 const star=(x,y,col,s=2)=>{c(x+2*s,y,2*s,6*s,col);c(x,y+2*s,6*s,2*s,col);};
 const heart=(a,b,col,s=2)=>{c(a,b,4*s,4*s,col);c(a+6*s,b,4*s,4*s,col);c(a-s,b+2*s,12*s,4*s,col);c(a+s,b+6*s,8*s,2*s,col);c(a+3*s,b+8*s,4*s,2*s,col);};
 const shadow=()=>c(9,57,46,3,"#162b39");
 const dog=()=>{
   let fur=desc.color||"#dba36f",dark="#8a5d4d",cream="#f5ddbb";
   let pointed=true,short=false,fluffy=false;
   switch(desc.breed){
     case "哈士奇":fur=desc.color||"#8599aa";dark="#536574";cream="#f8e9de";break;
     case "黃金獵犬":fur=desc.color||"#dcb16e";dark="#ad7948";pointed=false;break;
     case "拉布拉多":fur=desc.color||"#d5b48a";pointed=false;break;
     case "貴賓犬":fur=desc.color||"#ead5bf";dark="#aa8f7f";pointed=false;fluffy=true;break;
     case "博美":fluffy=true;fur=desc.color||"#ce905c";break;
     case "柯基":short=true;fur=desc.color||"#e6a36a";break;
     case "吉娃娃":short=true;fur=desc.color||"#d4a278";break;
     case "邊境牧羊犬":fur=desc.color||"#494752";dark="#353842";cream="#eee6df";break;
   }
   shadow();
   const bodyY=short?37:33;
   c(23,bodyY,29,17,dark);c(25,bodyY+1,25,14,fur);c(45,bodyY-3,5,14,fur);c(49,bodyY-8,7,7,dark);c(50,bodyY-9,7,5,fur);
   c(25,bodyY+13,7,11,dark);c(26,bodyY+13,5,9,fur);c(43,bodyY+13,7,11,dark);c(44,bodyY+13,4,9,cream);
   if(!short)c(34,bodyY+13,8,11,dark);
   // 狗狗的耳朵和突出嘴鼻，而非沿用倉鼠。
   if(pointed){c(8,9,7,19,dark);c(10,6,5,19,fur);c(12,12,3,10,"#bb8b88");c(30,7,7,19,dark);c(31,5,5,18,fur);c(32,11,3,9,"#bb8b88");}
   c(7,18,34,25,dark);c(11,16,26,26,fur);c(6,23,37,15,fur);
   if(!pointed){c(5,17,8,20,dark);c(7,18,6,18,fur);c(35,17,8,20,dark);c(35,18,6,18,fur);}
   if(fluffy){for(let j=0;j<8;j++){let a=9+(j%4)*7,b=15+Math.floor(j/4)*8;disk(a,b,5,fur);}disk(6,28,6,fur);disk(40,28,6,fur);}
   c(10,31,29,8,cream);c(17,36,16,7,cream);
   c(13,25,4,5,"#302b34");c(30,25,4,5,"#302b34");c(14,25,1,1,"#fff2db");c(31,25,1,1,"#fff2db");
   c(21,30,7,4,"#302b34");c(23,34,3,3,dark);c(20,37,9,2,"#a26f68");c(24,39,4,4,"#e58d99");
   // tail wag
   if(Math.floor(t/150)%2===0)c(53,bodyY-11,5,5,fur);
   c(21,43,20,3,"#82aaae");c(29,45,4,4,"#f0cf84");
 };
 const cat=()=>{
   const fur=desc.color||"#e4a76c",outline="#6b4a45",white="#f9e9d3";shadow();
   c(16,8,9,17,outline);c(18,10,6,13,fur);c(19,12,3,8,"#dfa3a7");c(39,8,9,17,outline);c(40,10,6,13,fur);c(42,12,3,8,"#dfa3a7");
   c(12,20,40,27,outline);c(15,17,34,28,fur);c(18,36,28,8,white);c(22,32,20,13,white);c(21,26,5,5,"#332b32");c(39,26,5,5,"#332b32");c(30,32,5,3,"#bd727b");c(10,32,8,1,outline);c(46,32,8,1,outline);
   c(20,45,27,13,outline);c(23,44,21,12,fur);c(29,46,10,10,white);c(43,49,11,5,fur);c(52,41,5,11,fur);
 };
 const hamster=()=>{let fur=desc.color||"#d9ab80";shadow();disk(19,17,8,"#76564d");disk(46,17,8,"#76564d");disk(19,17,5,"#edb7ab");disk(46,17,5,"#edb7ab");disk(32,35,22,"#76564d");disk(32,34,19,fur);disk(32,40,13,"#fff0d6");c(19,27,4,5,"#342d33");c(41,27,4,5,"#342d33");c(29,33,6,3,"#bb7c7d");disk(15,35,4,"#efaaa4");disk(49,35,4,"#efaaa4");c(20,53,8,4,"#76564d");c(39,53,8,4,"#76564d");};
 const rabbit=()=>{let fur=desc.color||"#eee2d8";shadow();c(20,4,10,25,"#8c8584");c(36,4,10,25,"#8c8584");c(22,5,6,24,fur);c(38,5,6,24,fur);c(24,7,3,17,"#e7b6c3");c(40,7,3,17,"#e7b6c3");disk(33,40,20,"#8c8584");disk(33,39,17,fur);c(21,32,4,5,"#39313a");c(42,32,4,5,"#39313a");c(31,39,5,3,"#c98691");c(30,44,8,2,"#be9294");};
 const bird=()=>{let fur=desc.color||"#8fc5ab";c(13,48,43,4,"#8c634c");disk(31,29,16,fur);disk(32,19,11,fur);c(36,17,5,4,"#2e3542");c(43,22,11,5,"#efbd76");c(16,32,12,17,"#548f83");c(25,44,4,7,"#d8a16b");c(35,44,4,7,"#d8a16b");c(12,17,7,2,"#f3dea9");};
 const fish=()=>{let col=desc.color||"#f4ba73";rectWater();disk(32,32,15,col);c(10,22,10,20,"#db8c74");c(6,17,7,30,col);c(39,27,4,4,"#333c50");c(28,32,7,8,"#ffe0aa");for(let i=0;i<3;i++)c(48+i*4,19-i*6,3,3,"#c9e8ee");};
 const rectWater=()=>{c(4,11,56,46,"#517f91");c(5,38,54,18,"#45718a");c(6,53,52,5,"#b4b292");};
 const turtle=()=>{shadow();disk(33,35,20,"#52785d");disk(32,33,17,"#8fb175");c(24,23,3,22,"#648958");c(39,23,3,22,"#648958");c(18,32,31,3,"#648958");disk(52,36,8,"#a5c585");c(54,33,3,3,"#303a41");disk(19,51,6,"#7ea76b");disk(45,51,6,"#7ea76b");};
 // 獨立的像素輪廓：不是用原本狗狗或烏龜換顏色。
 const poly=(points,col)=>{
   const low=Math.max(0,Math.floor(Math.min(...points.map(p=>p[1])))),high=Math.min(63,Math.ceil(Math.max(...points.map(p=>p[1]))));
   for(let yy=low;yy<=high;yy++){
     const xs=[],scan=yy+.5;
     for(let i=0;i<points.length;i++){
       const [ax,ay]=points[i],[bx,by]=points[(i+1)%points.length];
       if((ay<=scan&&by>scan)||(by<=scan&&ay>scan))xs.push(ax+(scan-ay)*(bx-ax)/(by-ay));
     }
     xs.sort((a,b)=>a-b);
     for(let i=0;i+1<xs.length;i+=2){
       const l=Math.max(0,Math.ceil(xs[i])),r=Math.min(63,Math.floor(xs[i+1]));
       if(r>=l)c(l,yy,r-l+1,1,col);
     }
   }
 };
 const trail=(points,outline,fill)=>{
   const samples=[points[0]];
   for(let i=1;i<points.length;i++){
     const [a,b,r]=points[i-1],[u,v,q]=points[i],n=Math.max(1,Math.ceil(Math.hypot(u-a,v-b)));
     for(let j=1;j<=n;j++)samples.push([Math.round(a+(u-a)*j/n),Math.round(b+(v-b)*j/n),Math.max(1,Math.round(r+(q-r)*j/n))]);
   }
   for(const [a,b,r] of samples)disk(a,b,r+1,outline);
   for(const [a,b,r] of samples)disk(a,b,r,fill);
 };
 const dragon=()=>{
   const outline="#3d505c",cream="#f6ddaa",accent=desc.element==="fire"?"#f2af71":desc.element==="ice"?"#c8ebed":"#e8bd83";
   const skin=desc.color||(desc.element==="fire"?"#cb7b6d":desc.element==="ice"?"#88b9d5":desc.eastern?"#8cc29e":"#9d9bce");
   const blink=Math.floor(t/130)%32===16;
   if(desc.eastern){
     // 東方龍：蛇形長身、角、鬃毛、鬍鬚，不畫西方龍翅膀。
     const sway=Math.round(Math.sin(t/220)*2);
     const pts=[[12,48,4],[20,47,6],[26,42,7],[28,33,8],[26,24,8],[28,16,8],[37,13,8],[43,18,9]].map(([a,b,r],i)=>[a,b+(i<4?sway:0),r]);
     trail(pts,outline,skin);
     for(let i=1;i<6;i++){const [a,b]=pts[i];c(a-3,b-1,6,3,cream);}
     for(const [a,b] of [[13,43+sway],[21,36+sway],[19,26],[23,15],[31,7]])poly([[a,b+5],[a+3,b-3],[a+8,b+5]],accent);
     c(29,27,6,4,outline);c(34,28,6,3,skin);c(35,29,2,5,cream);
     c(20,48+sway,7,3,skin);c(25,49+sway,3,4,cream);
     disk(45,19,11,outline);disk(45,19,9,skin);c(48,20,12,8,outline);c(48,20,10,6,skin);c(49,26,10,2,cream);
     poly([[37,12],[35,2],[39,3],[42,11]],accent);poly([[47,10],[50,1],[53,3],[52,12]],accent);
     c(47,15,4,blink?1:5,"#302c3b");if(!blink)c(48,15,1,1,"#fff2d5");c(56,21,2,2,outline);
     c(52,29,7,2,accent);c(59,30,2,6,accent);c(40,26,3,7,accent);
     star(4,13,"#ffe5a6",1);star(48,43,"#e1ebc8",1);return;
   }
   shadow();
   const flap=Math.round(Math.sin(t/150)*4);
   // Bat-shaped animated wing and curling tail, then round body/head.
   trail([[12,37,2],[9,43,3],[11,49,4],[17,50,5],[23,45,6]],outline,skin);
   poly([[31,37],[24,10+flap],[10,4+flap],[4,9+flap],[7,31+flap],[14,25+flap],[19,36+flap],[25,31+flap]],outline);
   poly([[28,34],[22,12+flap],[11,7+flap],[7,10+flap],[9,27+flap],[14,22+flap],[20,32+flap],[25,28+flap]],accent);
   poly([[26,29],[10,9+flap],[13,10+flap],[27,27]],outline);
   disk(31,42,15,outline);disk(31,42,13,skin);disk(35,43,9,cream);
   c(20,49,11,9,outline);c(22,50,9,6,skin);c(22,56,4,2,cream);
   c(35,50,12,8,outline);c(37,51,9,5,skin);c(41,56,4,2,cream);
   c(35,34,10,5,outline);c(36,35,8,4,skin);
   poly([[33,17],[29,5],[34,6],[39,15]],outline);poly([[33,15],[32,7],[36,12],[37,16]],cream);
   poly([[44,14],[48,3],[51,7],[49,17]],outline);poly([[46,13],[48,6],[49,12],[48,15]],cream);
   disk(42,24,14,outline);disk(42,24,12,skin);
   c(49,25,12,10,outline);c(49,26,10,7,skin);c(45,31,13,3,cream);c(42,21,5,blink?1:6,"#302c3b");if(!blink)c(43,21,2,2,"#fff2d5");
   c(56,28,2,2,outline);c(47,28,4,3,"#e5a0ae");
   // Small moving elemental spark above the muzzle, never past the tile boundary.
   if(desc.element==="fire"){const f=Math.floor(t/100)%3;poly([[54,18],[57,10-f],[60,14],[62,9],[63,21],[59,23]],"#da8066");poly([[56,19],[59,14-f],[61,19],[59,22]],"#ffdf9b");}
   else if(desc.element==="ice"){star(54,7+Math.round(Math.sin(t/180)*2),"#d4f1f3",1);}
   else if(desc.element==="water"){disk(58,12+Math.round(Math.sin(t/180)*2),3,"#b0e3ec");c(57,10,1,2,"#f6f4e3");}
   else star(5,2,"#ffe5a7",1);
 };
 const lizard=()=>{
   const species=desc.species||"lizard",gecko=["gecko","leopard","crested"].includes(species),cham=species==="chameleon",beard=species==="bearded",iguana=species==="iguana",monitor=species==="monitor";
   const outline="#344d4d",skin=desc.color||(cham?(Math.floor(t/500)%2?"#97bc84":"#81bca5"):gecko?"#e4be82":beard?"#cfa278":iguana?"#8ebd7b":monitor?"#a29f83":species==="skink"?"#b99a86":"#91c197");
   const light=gecko||beard?"#f1d8a5":"#c8deae",sway=Math.round(Math.sin(t/160)*3),step=Math.round(Math.sin(t/160)*2);
   const blink=Math.floor(t/130)%31===17;
   shadow();
   if(cham){
     // 變色龍：樹枝、側扁身、鼓眼與捲尾。
     c(3,48,57,5,"#92765b");c(7,48,45,2,"#b69b73");
     trail([[43,36,5],[51,38+sway,4],[55,44+sway,4],[51,48+sway,4],[45,46+sway,3],[46,41+sway,2]],outline,skin);
     disk(30,29,17,outline);disk(30,29,15,skin);c(27,17,4,21,light);c(35,21,4,16,light);
     poly([[10,28],[16,10],[26,16],[29,30],[16,34]],outline);poly([[12,27],[17,13],[24,18],[25,28],[16,31]],skin);
     disk(17,22,6,outline);disk(17,22,4,light);c(16,21,3,blink?1:4,"#30333c");
     trail([[23,37,3],[21,43,2],[17,47,2]],outline,skin);
     trail([[36,37,3],[39,43,2],[35,47,2]],outline,skin);c(13,47,8,2,light);c(32,47,8,2,light);return;
   }
   // 四足與趾墊；長尾依時間擺動。
   const tailTip=monitor?58:59;
   trail([[39,35,5],[46,37+sway,4],[52,39+sway,3],[tailTip,35+sway,2]],outline,skin);
   if(gecko&&species!=="crested"){disk(49,38+sway,4,skin);c(49,36+sway,2,4,outline);}
   const legs=[[22,29,18,22+step,13,22+step],[38,29,40,22-step,44,22-step],[22,40,18,49-step,13,49-step],[38,40,41,49+step,45,49+step]];
   for(const [a,b,d,e,f,g] of legs){
     trail([[a,b,3],[d,e,2],[f,g,2]],outline,skin);
     for(let k=-1;k<=1;k++){
       c(f+(f<25?-3:1),g+k*2,4,1,light);
       if(gecko)c(f+(f<25?-5:4),g+k*2,2,2,light);
     }
   }
   // elongated belly and head facing left.
   const width=beard?13:monitor?14:12;
   disk(31,35,width,outline);disk(31,34,width-2,skin);c(23,36,22,4,light);
   if(iguana){for(let i=0;i<5;i++)poly([[21+i*5,24],[23+i*5,16+(i%2)*2],[27+i*5,24]],outline);c(19,38,9,9,light);}
   if(beard){for(let i=0;i<5;i++)poly([[8+i*4,28],[10+i*4,40],[14+i*4,29]],"#846853");}
   const headR=gecko?11:beard?12:monitor?8:9;
   disk(15,31,headR,outline);disk(15,31,headR-2,skin);c(5,30,10,7,skin);c(5,37,10,1,outline);
   if(species==="crested"){for(let i=0;i<3;i++)poly([[9+i*6,21],[11+i*6,16],[15+i*6,22]],light);}
   if(species==="leopard"){for(const [a,b,r] of [[13,24,2],[27,28,2],[35,31,2],[41,34,2],[27,40,2],[12,33,1],[34,39,1]])disk(a,b,r,"#86644e");}
   else if(beard||monitor||species==="skink"){for(let i=0;i<5;i++)c(23+i*4,27+(i%2)*3,2,7,"#877c65");}
   if(gecko){disk(12,27,4,light);c(11,25,3,blink?1:5,"#34303a");if(!blink)c(11,25,1,1,"#fff2d5");}
   else{c(11,26,4,blink?1:4,"#30343a");if(!blink)c(12,26,1,1,"#fff2d5");}
   c(6,33,2,1,outline);
 };
 const person=()=>{
   // 明顯不同的比例：一般身形肩寬 26；健壯型肩寬 44，手臂厚度近兩倍。
   const d=desc,m=d.muscular,shoulder=m?22:13,shirt=d.suit?"#465269":m?"#789fac":d.gender==="female"?"#d9a1b6":"#83a995",skin="#edbd98",outline="#6e5151",hair=d.hair||"#483940";
   const headY=d.tall?2:5,bodyY=headY+25,legY=m?48:47;
   shadow();
   if(d.long){c(20,headY+1,24,31,hair);c(17,headY+9,7,28,hair);c(41,headY+8,7,27,hair);}
   c(27,legY,8,9,outline);c(37,legY,8,9,outline);c(27,legY+1,7,7,"#536273");c(38,legY+1,6,7,"#536273");
   c(30,bodyY-4,7,8,skin);
   c(32-shoulder,bodyY,shoulder*2,20,outline);
   c(33-shoulder,bodyY+1,shoulder*2-2,18,shirt);
   if(m){
     // 寬肩、胸肌線條、二頭肌與收窄腰部。
     c(9,bodyY+3,10,9,skin);c(45,bodyY+3,10,9,skin);c(7,bodyY+9,10,9,skin);c(47,bodyY+9,10,9,skin);
     c(9,bodyY+6,5,4,"#facdaa");c(49,bodyY+6,5,4,"#facdaa");
     c(12,bodyY+14,5,4,"#ca926f");c(47,bodyY+14,5,4,"#ca926f");
     c(21,bodyY+3,9,6,"#a0c2c9");c(34,bodyY+3,9,6,"#a0c2c9");c(31,bodyY+2,2,16,"#4f7984");
     c(23,bodyY+13,6,2,"#4f7984");c(35,bodyY+13,6,2,"#4f7984");c(9,bodyY+18,9,3,outline);c(46,bodyY+18,9,3,outline);
   }else{
     c(15,bodyY+5,5,13,shirt);c(44,bodyY+5,5,13,shirt);c(15,bodyY+16,5,4,skin);c(44,bodyY+16,5,4,skin);
     if(d.suit){c(30,bodyY,6,5,"#f1e5d2");c(32,bodyY+4,3,13,"#c58c82");}
     if(d.gender==="female"){c(19,bodyY+16,28,6,shirt);c(23,bodyY+17,20,2,"#f0c4cf");}
   }
   // 頭部外觀與鼻樑輪廓。
   if(m&&!d.long){
     c(20,headY+1,26,21,outline);c(23,headY+21,20,4,outline);c(22,headY+4,22,17,skin);c(25,headY+20,16,4,skin);
     c(22,headY,24,6,hair);c(20,headY+2,6,10,hair);c(43,headY+4,3,8,hair);c(27,headY-1,15,3,hair);
   }else{
     c(22,headY,22,25,outline);c(24,headY+3,18,21,skin);c(22,headY,23,7,hair);c(21,headY+4,6,10,hair);c(42,headY+4,4,10,hair);
   }
   if(d.long)c(23,headY+6,5,17,hair);
   if(d.nose){c(39,headY+12,5,3,skin);c(41,headY+14,7,4,skin);c(43,headY+17,5,2,outline);c(35,headY+9,2,10,"#f8d3b0");c(37,headY+15,4,3,"#ca906e");}
   else{c(33,headY+13,3,3,"#dba181");}
   c(27,headY+10,4,3,"#3a3037");c(37,headY+10,4,3,"#3a3037");c(27,headY+7,5,1,outline);c(36,headY+7,5,1,outline);
   c(30,headY+20,8,2,"#ac7376");
   if(d.beard){c(25,headY+18,3,5,hair);c(40,headY+18,3,5,hair);c(28,headY+23,12,2,hair);}
   if(d.glasses){c(25,headY+9,8,1,"#50474f");c(25,headY+14,8,1,"#50474f");c(36,headY+9,8,1,"#50474f");c(36,headY+14,8,1,"#50474f");c(33,headY+11,3,1,"#50474f");}
   if(d.gender==="female")heart(50,6,"#eda4bd",1);else star(51,6,"#f4d9a2",1);
 };
 const house=()=>{let col=desc.color||"#d4a67d";shadow();c(10,27,44,28,col);for(let i=0;i<12;i++)c(5+i*2,27-i*2,54-i*4,3,"#a46c7b");c(25,37,14,18,"#795d52");c(15,33,9,9,"#ffe5a7");c(42,33,9,9,"#ffe5a7");if(desc.large){c(8,19,10,9,col);c(47,19,10,9,col);c(11,21,5,5,"#ffe5a7");}};
 const money=()=>{shadow();c(8,27,48,27,"#936443");c(10,23,44,8,"#e0b36d");c(7,32,50,5,"#9b724d");c(29,32,7,11,"#ffdf85");disk(16,19,9,"#e5bd60");disk(32,14,7,"#e5bd60");disk(47,21,8,"#e5bd60");c(14,14,3,9,"#fff0ad");c(30,10,3,7,"#fff0ad");};
 const job=()=>{shadow();c(5,44,54,5,"#d0a17c");c(9,49,4,8,"#9c7657");c(51,49,4,8,"#9c7657");c(9,11,39,27,"#7f9ba9");c(12,14,33,21,"#c4e1d8");c(24,37,6,7,"#6e8797");c(20,42,14,2,"#6e8797");c(15,27,4,5,"#73a97c");c(23,24,4,8,"#73a97c");c(31,19,4,13,"#73a97c");c(39,16,4,16,"#73a97c");c(47,37,9,7,"#f5e4cd");star(45,3,"#ffe1a0",2);};
 const travel=()=>{c(7,42,50,10,"#91b8c9");c(5,29,54,6,"#f3ece2");c(27,13,8,36,"#b1cddd");c(47,22,6,21,"#a1bdce");c(59,30,3,3,"#cfab99");if(desc.destination==="日本"){c(8,7,17,11,"#f7e7dc");disk(16,12,4,"#d47a79");}if(desc.destination==="韓國"){c(8,7,17,11,"#f7e7dc");disk(16,12,4,"#cf8186");c(13,13,7,2,"#6d86b6");}};
 const car=()=>{shadow();let col=desc.color||"#d994a8";c(5,32,54,17,col);c(16,desc.sport?25:18,30,desc.sport?9:16,col);c(19,desc.sport?27:22,23,desc.sport?6:10,"#b1d5df");disk(17,49,7,"#424650");disk(48,49,7,"#424650");disk(17,49,3,"#b6b6b1");disk(48,49,3,"#b6b6b1");c(52,33,6,4,"#ffe6ab");};
 const bike=()=>{shadow();for(const a of [15,49]){disk(a,43,12,"#536272");disk(a,43,8,"#243a4c");disk(a,43,2,"#d8d6c3");}c(15,40,20,3,"#e8a7b8");c(32,23,4,21,"#e8a7b8");c(35,23,15,4,"#e8a7b8");c(46,22,3,20,"#d5b08d");c(27,19,12,4,"#695d65");c(43,18,12,3,"#d2d0c0");};
 const book=()=>{c(5,13,26,38,"#e5ca96");c(33,13,26,38,"#f9e7b6");c(30,15,3,39,"#a17e63");for(let i=0;i<5;i++){c(9,21+i*5,18,2,"#b6996c");c(37,21+i*5,18,2,"#b6996c");}star(25,3,"#ffe2a3",2);};
 const tree=()=>{c(27,29,10,28,"#a47454");disk(32,24,18,"#62aa78");disk(23,18,11,"#8cc38b");disk(41,16,11,"#9bcf94");star(39,19,"#f7edba",2);};
 const family=()=>{house();heart(27,6,"#e8a8bf",1);};
 const love=()=>{heart(22,13,"#ed91b5",3);heart(8,34,"#f3becb",1);heart(46,34,"#f3becb",1);};
 const clover=()=>{for(const [a,b] of [[23,20],[41,20],[23,37],[41,37]]){disk(a,b,10,"#83bd8d");}c(31,41,3,15,"#62966a");star(42,4,"#f8dc94",1);};
 const food=()=>{shadow();switch(desc.food){
   case "burger":disk(32,24,22,"#dba866");c(10,26,44,5,"#8cb47c");c(10,31,44,7,"#73504b");c(13,38,38,5,"#e9c16c");c(10,43,44,7,"#dba866");for(const [a,b] of [[18,18],[29,12],[38,16],[46,20]])c(a,b,3,2,"#fff0c8");break;
   case "fries":for(let i=0;i<6;i++)c(8+i*4,14+(i%2)*3,3,24,"#efd080");poly([[6,30],[33,30],[29,53],[10,53]],"#d07f83");disk(45,32,10,"#cf9668");c(48,40,6,10,"#f3e3c0");break;
   case "coffee":disk(48,32,10,"#ebd6ba");disk(48,32,5,"#253c51");c(12,23,35,27,"#f2ddbc");disk(29,22,17,"#a57957");disk(29,22,13,"#6f4c45");c(26,17,6,7,"#e8d7b5");for(let i=0;i<2;i++)c(24+i*9,5+Math.round(Math.sin(t/200+i)*2),2,10,"#d4d8d7");break;
   case "fruit":if(desc.name==="香蕉"){trail([[11,22,4],[14,34,5],[26,44,6],[41,44,5],[52,35,4]],"#a98a55","#eec96e");c(9,17,5,6,"#684e44");}else if(desc.name==="西瓜"){disk(32,32,23,"#70a57a");disk(32,32,18,"#e48f91");for(let i=0;i<5;i++)c(19+i*6,25+(i%2)*9,2,3,"#473a46");}else if(desc.name==="火龍果"){disk(32,34,20,"#d483b1");for(let i=0;i<5;i++)poly([[16+i*7,22],[16+i*7,12],[22+i*7,24]],"#a2bd85");disk(32,35,12,"#e9e4d6");for(let i=0;i<8;i++)c(23+(i%4)*5,29+Math.floor(i/4)*10,2,2,"#41424b");}else{disk(32,34,20,"#d78d85");c(30,7,4,12,"#785f50");disk(39,15,7,"#9dc08e");}break;
   case "lobster":disk(32,33,12,"#d98d79");for(let i=0;i<4;i++)c(23+i*5,40,4,12,"#b86a63");trail([[24,25,4],[17,20,4],[13,15,7]],"#824b51","#da8672");trail([[40,25,4],[47,20,4],[51,15,7]],"#824b51","#da8672");c(28,20,2,3,"#302f39");c(36,20,2,3,"#302f39");break;
   case "meal":c(6,18,52,34,"#aa8a73");c(9,22,23,26,"#f2e5ca");c(33,22,22,13,"#c58169");c(33,37,22,11,"#93b283");break;
   case "bread":disk(32,34,21,"#c18d5c");disk(32,31,17,"#edcd97");for(let i=0;i<3;i++)c(18+i*10,27,5,3,"#ae7b57");break;
   case "tea":c(18,14,28,38,"#ead8b4");c(21,22,22,27,"#b5825d");for(let i=0;i<6;i++)disk(24+(i%3)*8,36+Math.floor(i/3)*7,3,"#634852");c(34,5,5,18,"#8fb7ad");break;
   case "sushi":c(8,42,48,10,"#725c58");for(let i=0;i<3;i++){c(11+i*15,28,13,14,"#efe5d3");c(11+i*15,25,13,7,"#dc9182");}break;
   case "bowl":c(6,27,52,13,"#deb382");c(10,40,44,11,"#b97f68");c(12,23,40,8,"#f1c98f");for(let i=0;i<5;i++){c(15+i*7,20,4,8,i%2?"#8aad7f":"#f2d8ac");}c(46,5,3,22,"#d7b283");c(51,5,3,22,"#d7b283");break;
   case "pizza":disk(32,32,24,"#d9a468");disk(32,31,19,"#eac585");for(const [a,b] of [[24,20],[41,25],[19,38],[36,42]])disk(a,b,5,"#c77579");break;
   case "ice":c(26,35,13,22,"#d4a174");disk(32,27,15,"#e7a8b9");disk(28,15,12,"#fae0ae");break;
   default:c(9,45,47,5,"#f4e4d3");c(13,25,39,20,"#d2a472");c(13,32,39,7,"#fff0dc");c(10,20,45,7,"#f3c9cc");for(let i=0;i<3;i++)disk(21+i*12,15,5,"#db8496");
 }};
 const tech=()=>{shadow();if(desc.device==="phone"){c(20,5,24,50,"#7d899c");c(23,9,18,39,"#a3d4d8");c(29,50,6,3,"#d9e6e3");}else if(desc.device==="camera"){c(7,23,50,29,"#828d9c");c(15,16,15,9,"#a4acb5");disk(35,37,13,"#354757");disk(35,37,8,"#809eb4");}else if(desc.device==="console"){c(7,19,50,32,"#817b93");c(19,23,26,23,"#bed8cf");c(10,29,6,12,"#465766");c(47,29,6,6,"#edb8bd");}else{c(8,9,48,36,"#607c91");c(11,12,42,29,"#b6dddc");c(29,45,6,7,"#7d8d9c");c(19,52,26,4,"#9aaab2");star(37,17,"#f7edbd",2);}};
 const music=()=>{c(8,25,48,23,"#f0e6d4");for(let i=0;i<8;i++){c(10+i*6,25,1,23,"#45505b");if(i%3!==2)c(13+i*6,25,4,12,"#45505b");}c(24,7,4,20,"#edc7a4");c(24,7,18,4,"#edc7a4");disk(20,27,6,"#edc7a4");};
 const sports=()=>{disk(32,33,22,"#d9a46a");c(10,31,44,3,"#936a4c");c(30,11,3,44,"#936a4c");c(17,14,3,37,"#936a4c");c(44,14,3,37,"#936a4c");};
 const flowers=()=>{c(23,38,18,19,"#c28c72");for(let i=0;i<3;i++){let a=17+i*15,b=15+(i%2)*6;c(a,b+4,3,24,"#7faa80");disk(a,b,8,["#eea8be","#eada9e","#c2afd9"][i]);disk(a,b,3,"#ffeead");}};
 const rainbow=()=>{if(desc.snow){tree();for(let i=0;i<12;i++)star(3+(i*17)%56,3+(i*11)%49,"#e3f1ee",1);return;}for(let i=0;i<5;i++){let r=27-i*4;for(let a=0;a<=Math.PI;a+=.045)c(32+Math.cos(a)*r,48-Math.sin(a)*r,4,4,["#eb9ba9","#f2c285","#f0e297","#94c6a3","#a0c2e0"][i]);}disk(13,48,8,"#e7e7d8");disk(53,48,8,"#e7e7d8");};
 const gift=()=>{c(12,22,40,34,"#dba0b3");c(9,19,46,8,"#eeb9c7");c(28,19,8,37,"#f2d495");disk(23,14,7,"#f2d495");disk(41,14,7,"#f2d495");};
 const friend=()=>{disk(21,25,13,"#ddb593");disk(45,25,13,"#e2bf9f");c(12,37,19,16,"#a4bf9d");c(36,37,19,16,"#d7a3ba");c(16,23,3,4,"#493c44");c(24,23,3,4,"#493c44");c(40,23,3,4,"#493c44");c(48,23,3,4,"#493c44");heart(29,9,"#f2adc3",1);};
 const snake=()=>{shadow();const skin=desc.color||"#9bbf83",ol="#415956";const sway=Math.round(Math.sin(t/220)*2);trail([[9,43+sway,3],[19,48+sway,5],[32,43,7],[43,47,6],[52,40,6],[49,27,6],[40,24,7]],ol,skin);disk(38,21,9,ol);disk(38,21,7,skin);c(32,20,3,3,"#393540");c(30,26,4,2,"#b87d84");if(Math.floor(t/200)%3===0)c(26,27,6,1,"#eaa2b3");for(const [a,b] of [[20,46],[32,39],[48,43]])c(a,b,3,3,"#d5d494");};
 const dino=()=>{let skin=desc.color||"#96bd87",ol="#425955";shadow();const d=desc.species;
   if(d==="ptero"){let rise=Math.round(Math.sin(t/170)*4);poly([[32,32],[4,13+rise],[10,34],[23,39],[32,34],[42,39],[55,34],[62,13+rise]],ol);poly([[32,31],[8,17+rise],[13,32],[24,36],[40,36],[52,32],[58,17+rise]],skin);disk(32,29,8,skin);c(32,20,12,5,"#e9c788");c(34,22,3,3,"#343442");return;}
   trail([[7,38,2],[15,45,4],[24,43,6]],ol,skin);disk(31,38,15,ol);disk(31,38,13,skin);
   if(d==="longneck"){trail([[39,37,6],[43,26,5],[46,16,5],[48,7,5]],ol,skin);disk(51,9,7,ol);disk(51,9,5,skin);c(53,8,2,2,"#36333a");}
   else{let hy=d==="rex"?18:26;disk(45,hy,12,ol);disk(45,hy,10,skin);c(47,hy+4,13,6,skin);c(47,hy-3,4,4,"#343943");if(d==="triceratops"){disk(37,hy-3,10,"#688b73");poly([[43,hy-7],[44,hy-18],[48,hy-6]],"#f3d5a8");poly([[53,hy+2],[60,hy-5],[58,hy+4]],"#f3d5a8");}}
   if(d==="stego"||d==="dino"){for(let i=0;i<4;i++)poly([[16+i*7,28],[19+i*7,16+(i%2)*3],[24+i*7,28]],"#d9af7b");}
   c(23,47,9,11,ol);c(25,48,6,8,skin);c(37,47,9,11,ol);c(39,48,6,8,skin);c(36,35,8,4,skin);
 };
 const horse=()=>{shadow();const skin=desc.color||(desc.unicorn?"#e8d9df":"#d3aa80"),ol="#765c60",mane=desc.unicorn?"#b59cd0":"#8a6557";
   const step=Math.round(Math.sin(t/160)*2);c(19,30,30,18,ol);c(21,31,26,15,skin);for(let i=0;i<3;i++)c(22+i*11,43,6,13+(i%2?step:-step),ol);
   trail([[21,36,6],[18,26,7],[16,19,8]],ol,skin);disk(14,19,10,ol);disk(14,19,8,skin);c(4,20,13,9,skin);c(10,16,3,3,"#393540");poly([[12,11],[10,3],[16,10]],ol);poly([[19,12],[20,4],[24,13]],ol);
   c(23,16,5,18,mane);trail([[49,34,4],[54,37,3],[56,45+step,3]],ol,mane);
   if(desc.unicorn)poly([[12,12],[13,1],[17,12]],"#f3d78c");
   if(desc.wings)poly([[33,35],[24,10+step],[43,19+step],[48,26],[35,40]],"#e3dcd8");
 };
 const woodland=()=>{
   const type=desc.species,fox=type==="fox",squirrel=type==="squirrel",panda=type==="panda",rac=type==="raccoon",red=type==="redpanda",chin=type==="chinchilla";
   const fur=desc.color||(fox||red?"#d6996e":panda?"#e9e4d7":rac||chin?"#b2b4bd":squirrel?"#c99a70":"#b58c72"),ol="#63535c",mask="#454653",cream="#f5e5cd";shadow();
   if(fox||squirrel||rac||red){trail([[45,46,7],[52,40,8],[54,32,7]],ol,fur);if(fox)c(48,25,9,9,cream);if(rac||red)for(let i=0;i<3;i++)c(46+i*3,31+i*5,9,3,mask);}
   if(fox||red||rac){poly([[12,22],[14,4],[28,15],[49,6],[51,25]],ol);poly([[15,19],[16,8],[26,17],[47,10],[48,22]],fur);}
   else{disk(18,15,9,ol);disk(46,15,9,ol);disk(18,15,6,chin?"#d8a9b3":panda?mask:fur);disk(46,15,6,chin?"#d8a9b3":panda?mask:fur);}
   disk(32,43,15,ol);disk(32,43,13,fur);disk(32,43,8,cream);disk(32,29,20,ol);disk(32,28,18,fur);
   if(panda||rac){disk(21,26,6,mask);disk(43,26,6,mask);}
   if(fox||red){poly([[13,27],[25,34],[32,30],[40,34],[51,27],[43,42],[21,42]],cream);}
   else disk(32,34,10,cream);
   c(20,24,4,4,"#34313b");c(40,24,4,4,"#34313b");c(29,31,6,3,ol);c(29,36,7,2,"#b38180");c(21,52,8,5,ol);c(36,52,8,5,ol);
 };
 const frog=()=>{shadow();const skin=desc.color||"#8fbd81",ol="#4a6758";disk(32,39,20,ol);disk(32,37,18,skin);disk(19,21,9,ol);disk(45,21,9,ol);disk(19,21,7,skin);disk(45,21,7,skin);disk(19,20,3,"#333b43");disk(45,20,3,"#333b43");disk(32,42,11,"#d8e2a8");c(24,31,16,2,"#577963");c(11,48,12,6,skin);c(42,48,12,6,skin);};
 const butterfly=()=>{let flap=9+Math.round(Math.sin(t/135)*5);const col=desc.color||"#dba9d3",ol="#675c81";disk(30-flap,21,flap+5,ol);disk(34+flap,21,flap+5,ol);disk(30-flap,21,flap+3,col);disk(34+flap,21,flap+3,col);disk(25-flap/2,38,8,ol);disk(39+flap/2,38,8,ol);disk(25-flap/2,38,6,"#f1c9ac");disk(39+flap/2,38,6,"#f1c9ac");c(30,15,4,30,ol);c(27,9,2,7,ol);c(35,9,2,7,ol);disk(30-flap,21,3,"#ffe4a8");disk(34+flap,21,3,"#ffe4a8");};
 const seaAnimal=()=>{rectWater();let sp=desc.species,skin=desc.color||"#9abacb",rise=Math.round(Math.sin(t/200)*2);for(let i=0;i<4;i++)c(7+i*13,12+(i%2)*8,2,2,"#d1edf0");
   if(sp==="jellyfish"||sp==="octopus"){disk(32,26+rise,16,skin);for(let i=0;i<6;i++)trail([[16+i*6,31+rise,2],[15+i*6,44+rise,2],[18+i*6,49+rise,2]],"#5e8496",skin);c(25,24+rise,3,3,"#343b4b");c(37,24+rise,3,3,"#343b4b");return;}
   if(sp==="penguin"||sp==="seal"){disk(32,34,20,"#5c6e83");disk(32,39,13,"#e9e5db");c(23,26,4,4,"#30333c");c(38,26,4,4,"#30333c");if(sp==="penguin"){poly([[29,31],[35,31],[32,37]],"#edbf81");c(20,51,10,4,"#dab17c");c(35,51,10,4,"#dab17c");}else{c(27,34,10,2,"#5c5062");c(11,41,10,7,skin);c(44,41,10,7,skin);}return;}
   if(sp==="ray"){poly([[4,30],[31,12],[59,30],[43,43],[32,37],[20,43]],skin);trail([[32,35,3],[35,45,2],[40,54,1]],"#4f7687",skin);c(23,28,3,3,"#38404c");c(37,28,3,3,"#38404c");return;}
   disk(34,33+rise,17,skin);c(27,37+rise,22,8,"#d9e6e2");poly([[20,29],[7,19],[10,33],[7,45],[20,37]],skin);if(sp==="shark"||sp==="dolphin")poly([[24,19],[35,5],[39,23]],"#7795a9");else{c(36,11+rise,2,9,"#d5f3f1");c(31,8+rise,2,5,"#d5f3f1");c(41,8+rise,2,5,"#d5f3f1");}c(45,28+rise,4,4,"#364354");c(49,37+rise,6,1,"#647b8d");};
 const cloud=(a,b)=>{disk(a,b,6,"#d0dfde");disk(a+7,b-3,8,"#dce8e5");disk(a+15,b,6,"#d0dfde");c(a-5,b,25,6,"#d0dfde");};
 const flying=()=>{const bob=Math.round(Math.sin(t/210)*4),base=15+bob,wing=Math.round(Math.sin(t/130)*6);
   c(2,3,60,57,"#577f99");c(2,3,60,15,"#456987");cloud(7,48);cloud(44,39);star(45,6,"#ffe7a4",1);
   poly([[28,base+16],[9,base+2+wing],[4,base+9+wing],[9,base+22],[20,base+25],[30,base+20]],"#e9e2d8");
   poly([[37,base+16],[55,base+2+wing],[59,base+8+wing],[56,base+22],[44,base+25],[34,base+20]],"#e9e2d8");
   c(21,base+16,4,10,"#c4dce0");c(39,base+16,4,10,"#c4dce0");disk(32,base+8,9,"#6b4f50");disk(32,base+9,7,"#edbf99");c(25,base+3,14,4,"#6b4f50");c(28,base+8,2,2,"#39323b");c(34,base+8,2,2,"#39323b");
   c(25,base+16,14,15,desc.color||"#e2a8ba");c(25,base+30,6,8,"#6e8da0");c(33,base+30,6,8,"#6e8da0");c(19,base+17,6,3,"#edbf99");c(39,base+17,6,3,"#edbf99");c(29,base+39,6,2,"#f8e0ba");};
 const space=()=>{c(3,3,58,58,"#263047");for(let i=0;i<14;i++)c(5+(i*19)%54,6+(i*31)%49,1+(i%2),1+(i%2),"#e4dab4");disk(47,18,12,"#f2dba1");disk(42,14,2,"#c2ad83");disk(51,22,3,"#c2ad83");
   const lift=Math.round(Math.sin(t/160)*3);poly([[19,9+lift],[28,18+lift],[28,44+lift],[10,44+lift],[10,18+lift]],"#e5e1d8");poly([[19,9+lift],[12,20+lift],[26,20+lift]],"#d28b90");disk(19,29+lift,5,"#6d93ae");poly([[10,32+lift],[5,45+lift],[10,44+lift]],"#d28b90");poly([[28,32+lift],[33,45+lift],[28,44+lift]],"#d28b90");poly([[14,44+lift],[19,59],[24,44+lift]],"#eeb47c");};
 const time=()=>{const r=25;disk(32,31,r,"#b9a47e");disk(32,31,r-3,"#f1deba");for(let i=0;i<12;i++){const a=i*Math.PI/6;c(31+Math.sin(a)*19,30-Math.cos(a)*19,2,2,"#8f7a68");}const a=-t/430;trail([[32,31,1],[Math.round(32+Math.sin(a)*15),Math.round(31-Math.cos(a)*15),1]],"#786e70","#786e70");trail([[32,31,1],[Math.round(32+Math.sin(a/4)*10),Math.round(31-Math.cos(a/4)*10),1]],"#9c7677","#9c7677");disk(32,31,3,"#a36e7c");star(46,4,"#ffe0a0",1);};
 const invisible=()=>{let p=(Math.sin(t/360)+1)/2;for(let i=0;i<12;i++){const a=2*Math.PI*i/12+t/500;disk(32+Math.round(Math.cos(a)*25),31+Math.round(Math.sin(a)*25),1,"#b4d7da");}const col=p>.5?"#a5b5ce":"#46647a";disk(32,21,12,col);disk(32,21,9,"#253c51");for(let i=0;i<4;i++){c(20,35+i*5,2,3,col);c(44,35+i*5,2,3,col);}c(24,33,17,3,col);c(26,55,5,3,col);c(37,55,5,3,col);star(8,6,"#ffe5a7",1);};
 const magic=()=>{const a=t/420;for(let i=0;i<8;i++){const ang=a+i*Math.PI/4;star(28+Math.round(Math.cos(ang)*23),28+Math.round(Math.sin(ang)*23),i%2?"#d0b6e2":"#ffe2a2",1);}trail([[17,50,2],[28,36,2],[41,19,2]],"#67567c","#e3c4a8");star(32,8,"#f7dc8d",3);};
 const freedom=()=>{const c1="#d6b590";c(4,38,56,19,"#6da58d");poly([[5,37],[17,19],[31,37]],"#739d9f");poly([[31,38],[48,15],[60,38]],"#7ba2a4");c(19,13,28,42,c1);c(23,17,20,38,"#a2c9c5");c(23,39,20,16,"#9fc696");poly([[23,55],[29,37],[37,37],[43,55]],"#e5d2a6");const x=44+Math.round(Math.sin(t/250)*4);poly([[x-7,10],[x,13],[x+7,10],[x,17]],"#f1e5ce");};
 const calm=()=>{c(3,3,58,58,"#577b87");disk(46,15,10,"#ebdba9");poly([[3,39],[17,21],[33,39]],"#6a9392");poly([[24,39],[46,21],[61,39]],"#729a91");c(3,38,58,23,"#629591");for(let i=0;i<6;i++)c(7+(i*11+Math.floor(t/150))%43,40+i*3,9+(i%2)*6,1,"#accdc5");c(29,49,15,5,"#90b98a");c(31,46,11,4,"#e7bac5");c(35,43,4,5,"#f1d9d6");};
 const dream=()=>{c(6,35,52,20,"#8197ab");disk(15,34,9,"#cfbdab");disk(23,34,13,"#c99f80");disk(22,30,10,"#e0b98b");c(17,29,8,1,"#6e5052");c(33,33,22,16,"#e0aabd");for(let i=0;i<4;i++)c(34+i*5,38,2,9,"#c88fa6");const up=Math.round(Math.sin(t/280)*2);cloud(35,12+up);star(45,4+up,"#f8dca1",1);};
 const nature=()=>{if(desc.ocean){c(3,3,58,58,"#82abc1");disk(46,18,10,"#f6dca0");c(3,34,58,18,"#719eaf");c(3,51,58,10,"#dac8a0");for(let i=0;i<4;i++)c(4+(Math.floor(t/110)+i*13)%45,35+i*4,12,1,"#d0e9e4");}else{c(3,3,58,58,"#577e97");disk(48,15,9,"#eddba6");poly([[3,39],[23,10],[46,39]],"#709b95");poly([[22,11],[15,22],[29,22]],"#e6e9df");poly([[25,39],[48,12],[61,39]],"#87b398");c(3,41,58,20,"#81aa86");for(let i=0;i<3;i++)poly([[7+i*21,30],[1+i*21,49],[14+i*21,49]],"#456e63");}};
 const achievement=()=>{shadow();const gold="#e7bf74";c(10,12,9,17,gold);c(45,12,9,17,gold);c(13,29,10,4,gold);c(41,29,10,4,gold);poly([[18,8],[46,8],[43,31],[36,39],[28,39],[21,31]],gold);c(29,36,6,14,"#c69b5b");c(20,49,24,8,"#a28268");star(27,14,"#fff0c1",1);star(49,3+Math.round(Math.sin(t/250)*2),"#ffe3a5",1);};
 const shop=()=>{shadow();c(9,22,46,34,"#c7aa83");c(6,16,52,12,"#d8a2b3");for(let i=0;i<5;i++)c(8+i*10,16,5,12,"#e9d8bd");c(13,31,18,15,"#b3d4d1");c(39,31,11,25,"#797f7a");if(desc.name==="夢想咖啡店"){c(24,6,14,7,"#e9d3aa");c(37,7,4,4,"#e9d3aa");}else if(desc.name==="夢想花店"){disk(32,10,6,"#ebaac1");c(31,13,3,5,"#779e78");}else{c(23,6,18,9,"#e5d3aa");c(31,6,2,9,"#9d7a63");}};
 const object=()=>{const col=desc.color||"#d5a4b9";shadow();switch(desc.object){
   case "ring":disk(32,38,16,"#e0b96c");disk(32,38,11,"#253c51");poly([[23,19],[27,10],[37,10],[42,19],[32,28]],"#a6d8de");star(45,2,"#ffe5a4",1);break;
   case "necklace":for(let i=0;i<19;i++){let a=Math.PI*i/18;disk(32+Math.round(22*Math.cos(a)),13+Math.round(27*Math.sin(a)),2,"#dbb773");}heart(27,39,col,1);break;
   case "watch":c(25,3,15,57,col);disk(33,31,17,"#9baab6");disk(33,31,13,"#e8e3d1");c(32,22,2,11,"#626674");c(32,31,8,2,"#626674");break;
   case "bag":disk(32,16,14,"#b88f77");disk(32,16,9,"#253c51");c(11,22,42,32,col);c(11,22,42,8,"#b98aa1");c(29,28,7,7,"#ecc884");break;
   case "shoe":poly([[8,14],[24,14],[27,36],[47,42],[57,43],[57,52],[8,52]],col);c(8,49,49,5,"#e6dac9");for(let i=0;i<3;i++)c(17,22+i*5,12,2,"#f0ebd8");break;
   case "dress":poly([[23,7],[30,13],[34,13],[41,7],[46,13],[39,30],[54,54],[10,54],[25,30],[18,13]],col);c(25,29,14,3,"#efd9b6");break;
   case "headphones":disk(32,29,23,"#909db5");disk(32,29,17,"#253c51");c(10,28,10,20,col);c(44,28,10,20,col);break;
   case "doll":disk(20,15,8,col);disk(44,15,8,col);disk(32,26,18,col);disk(32,44,14,"#dfc0b5");c(23,23,4,4,"#41333c");c(37,23,4,4,"#41333c");c(29,29,6,3,"#9d7882");break;
   case "umbrella":disk(32,30,24,col);c(6,30,52,24,"#253c51");c(31,30,3,20,"#b1bac3");c(32,49,9,3,"#b1bac3");c(39,44,3,8,"#b1bac3");break;
   case "balloon":disk(32,23+Math.round(Math.sin(t/230)*3),20,col);c(29,43,6,3,"#b78c9b");c(31,46,2,6,"#e6d0b4");c(25,51,14,7,"#c49a78");break;
   case "kite":poly([[32,5],[52,26],[32,43],[12,26]],col);c(31,7,2,35,"#ede0bf");c(13,26,38,2,"#ede0bf");trail([[32,43,1],[27,51,1],[36,57,1]],"#cbbda7","#ead8b5");break;
   case "glasses":for(const x of [20,44]){disk(x,31,13,"#c2a5a3");disk(x,31,10,"#8caebf");}c(31,29,3,3,"#c2a5a3");break;
   default:c(9,8,45,43,"#d8c6a5");c(12,11,39,37,"#f3e4c6");poly([[14,40],[25,21],[40,40]],"#74aa92");disk(43,18,5,"#edb77d");trail([[44,55,2],[56,37,2]],"#876f64",col);
 }};
 const personalArt=()=>{const seed=desc.seed>>>0,colors=[["#afabd6","#e4b8d6"],["#8fc9bb","#edd59e"],["#dba0ad","#f2bd8a"],["#9bb4d8","#c3e0c5"],["#e5bc78","#c8accf"]],pair=colors[seed%colors.length],mode=Math.floor(seed/11)%4;
   const phase=t/480;
   if(mode===0){for(let i=0;i<3;i++){let r=13+i*5;for(let j=0;j<18;j++){let a=j*Math.PI/9+phase*(i%2?1:-1);disk(32+Math.round(Math.cos(a)*r),24+Math.round(Math.sin(a)*r*.75),1,pair[i%2]);}}poly([[32,8],[44,22],[32,38],[20,22]],pair[0]);poly([[32,8],[32,38],[20,22]],pair[1]);}
   else if(mode===1){disk(32,23,18,pair[0]);disk(32,23,14,"#253c51");disk(32,23,9,pair[1]);star(25,12,"#f5e1af",2);}
   else if(mode===2){for(let i=0;i<5;i++){let a=phase+i*Math.PI*2/5;disk(32+Math.round(Math.sin(a)*11),24+Math.round(Math.cos(a)*11),8,pair[i%2]);}disk(32,24,5,"#f5e0ad");}
   else{for(let i=0;i<7;i++){let a=(i*17+(seed>>>8))%46+9,b=(i*11+(seed>>>16))%29+7;star(a,b+(Math.floor(t/300+i)%2),pair[i%2],1);}disk(32,25,8,pair[0]);poly([[32,12],[42,25],[32,37],[22,25]],pair[1]);}
   for(let i=0;i<8;i++){const a=(seed%13+i*17)%56+4,b=(i*9+Math.floor(t/200))%39+3;c(a,b,1+(i%3===0),1+(i%3===0),"#f6e0a8");}
   if(desc.label&&typeof ctx.fillText==="function"){
     c(3,46,58,15,"#1d3043");const chars=Array.from(desc.label),chunk=9;ctx.save();ctx.fillStyle="#f0e6c9";ctx.font=Math.max(5,Math.floor(scale*7))+"px system-ui, sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";
     ctx.fillText(chars.slice(0,chunk).join(""),x+32*scale,y+(chars.length>chunk?50:53)*scale,54*scale);
     if(chars.length>chunk)ctx.fillText(chars.slice(chunk).join(""),x+32*scale,y+57*scale,54*scale);ctx.restore();
   }
 };
 const draw={partner:person,dog,cat,hamster,rabbit,bird,fish,turtle,dragon,lizard,snake,dino,horse,woodland,frog,butterfly,seaAnimal,flying,space,time,invisible,magic,freedom,calm,dream,nature,achievement,shop,object,personal:personalArt,job,money,house,car,bike,travel,study:book,health:tree,family,love,friend,food,tech,music,sports,flower:flowers,weather:rainbow,gift,luck:clover,joy:rainbow};
 (draw[desc.id]||personalArt)();
}
let cachedText=null,cachedItems=null;
function draw(ctx,x,y,w,h,text,t=0){
 let items;
 if(Array.isArray(text))items=text;
 else{if(cachedItems===null||cachedText!==text){cachedText=text;cachedItems=parse(text);}items=cachedItems;}
 ctx.fillStyle="#253c51";ctx.fillRect(x,y,w,h);
 ctx.fillStyle="#7f9fa7";ctx.fillRect(x,y,w,2);ctx.fillRect(x,y+h-2,w,2);ctx.fillRect(x,y,2,h);ctx.fillRect(x+w-2,y,2,h);
 const columns=Math.min(items.length,items.length>4?4:Math.max(1,items.length));
 const rows=Math.ceil(items.length/columns);
 const tileW=w/columns,tileH=h/rows;
 const scale=Math.max(.5,Math.min((tileW-10)/64,(tileH-12)/64,2));
 items.forEach((desc,i)=>{
   const col=i%columns,row=Math.floor(i/columns);
   const tileX=x+col*tileW,tileY=y+row*tileH;
   const drift=Math.round(Math.sin(t/350+i)*2);
   if(i>0&&col>0){ctx.fillStyle="#476476";ctx.fillRect(Math.round(tileX),Math.round(tileY+8),1,Math.round(tileH-16));}
   paint(ctx,desc,tileX+(tileW-64*scale)/2,tileY+(tileH-64*scale)/2+drift,scale,t);
 });
 // 特效只裝飾邊緣，不遮住願望主體。
 for(let i=0;i<12;i++){const sx=x+8+(i*43)%(Math.max(10,w-16)),sy=y+(i%2?4:h-7);ctx.fillStyle=(Math.floor(t/480)+i)%2?"#ffe3a6":"#799ca6";ctx.fillRect(Math.round(sx),Math.round(sy),2,2);}
}
function preview(canvas,text,t=0){const ctx=canvas.getContext("2d");ctx.imageSmoothingEnabled=false;draw(ctx,0,0,canvas.width,canvas.height,text,t);}
return {parse,describe,cloudKind,draw,preview};
})();
