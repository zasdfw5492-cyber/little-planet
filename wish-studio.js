/* 小小星球 2.2：免費本機像素組合工作坊。無 AI API、無網路請求。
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
 {id:"job",name:"工作順利",cloud:"job",re:/工作|上班|職場|事業|升職|求職|面試|加薪|轉職|升遷|升官|找到工作|找工作|創業/},
 {id:"money",name:"金幣與存錢罐",cloud:"money",re:/賺錢|財富|存錢|發財|收入|金錢|中獎|財運|金幣|存到|有錢|經濟|薪水/},
 {id:"house",name:"夢想房屋",cloud:"home",re:/買房|房子|新家|自己的家|房屋|公寓|別墅|小屋|豪宅/},
 {id:"car",name:"夢想汽車",cloud:"car",re:/買車|汽車|跑車|開車|轎車|電動車/},
 {id:"bike",name:"自行車",cloud:"travel",re:/腳踏車|自行車|單車|單車旅行|自行車/},
 {id:"travel",name:"旅行",cloud:"travel",re:/旅行|旅遊|出國|飛機|度假|日本|韓國|環遊世界|旅程/},
 {id:"study",name:"書本與成績",cloud:"study",re:/考試|學業|讀書|學習|成績|畢業|上榜|學校|大學|證照|學位/},
 {id:"health",name:"健康生命樹",cloud:"health",re:/健康|身體好|康復|睡眠|病痛|長壽|身體健康|痊癒/},
 {id:"family",name:"家人平安",cloud:"family",re:/家人|父母|爸爸|媽媽|全家|家族/},
 {id:"love",name:"愛心與花束",cloud:"love",re:/愛情|戀愛|結婚|告白|姻緣|感情|幸福婚姻|婚禮/},
 {id:"friend",name:"朋友相聚",cloud:"joy",re:/朋友|友誼|友情|知己|聚會/},
 {id:"food",name:"美食",cloud:"food",re:/美食|想吃|吃到|蛋糕|甜點|火鍋|冰淇淋|冰淇凌|壽司|拉麵|巧克力|草莓|珍珠奶茶|奶茶|披薩|比薩/},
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
const fallback={id:"star",name:"通用願望星",cloud:"star",traits:[],recognized:false};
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
 if(rule.id==="food"){
   d.food=/拉麵|火鍋/.test(text)?"bowl":/奶茶/.test(text)?"tea":/壽司/.test(text)?"sushi":/披薩|比薩/.test(text)?"pizza":/冰淇[淋凌]/.test(text)?"ice":"cake";
   d.name={bowl:/火鍋/.test(text)?"火鍋":"拉麵",tea:"珍珠奶茶",sushi:"壽司",pizza:"披薩",ice:"冰淇淋",cake:"蛋糕甜點"}[d.food];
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
 if(!text)return [{...fallback,traits:[]}];
 // 拆開願望；避免把工作順利同一句再解讀成多餘四葉草。
 const clauses=text.replace(/(?:以及|另外|還想|而且|並且|也想|和我想)/g,"，").split(/[，,。！？；;、\n]+/).map(x=>x.trim()).filter(Boolean);
 const out=[],seen=new Set();
 for(const clause of clauses.length?clauses:[text]){
   if(/^(?:我)?(?:不想|不要|不希望)(?!要)/.test(clause))continue;
   const hits=RULES.filter(r=>r.re.test(clause));
   const useful=hits.filter(r=>!(r.id==="love"&&hits.some(h=>h.id==="partner"))&&!(r.id==="luck"&&hits.some(h=>["job","health","family","money","study"].includes(h.id)))&&!(r.id==="joy"&&hits.some(h=>["partner","health","family","love","friend"].includes(h.id)))&&!(r.id==="sports"&&hits.some(h=>h.id==="partner"))&&!(r.id==="friend"&&hits.some(h=>h.id==="partner")));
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
 if(!out.length)return [{...fallback,traits:[]}];
 return out.slice(0,8);
}
function describe(text){const items=parse(text);return items.map(i=>i.name+(i.traits.length?"（"+i.traits.join("、")+"）":"")).join(" ＋ ");}
function cloudKind(text){return parse(text)[0].cloud;}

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
 const draw={partner:person,dog,cat,hamster,rabbit,bird,fish,turtle,job,money,house,car,bike,travel,study:book,health:tree,family,love,friend,food,tech,music,sports,flower:flowers,weather:rainbow,gift,luck:clover,joy:rainbow};
 (draw[desc.id]||(()=>star(15,14,"#ffe5a7",6)))();
}
function draw(ctx,x,y,w,h,text,t=0){
 const items=Array.isArray(text)?text:parse(text);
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
