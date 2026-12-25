/* 小小星球 2.3.1 — 互動與本機生活紀錄。無外部 API。 */
"use strict";
const $ = id => document.getElementById(id);
const KEY="littlePlanetV2";
const LEGACY="littlePlanetSave";
const currencies=["TWD","HKD","USD"];
const categories=["飲食","交通","購物","娛樂","生活","其他"];
const moodList=[
  {id:"happy",face:"😊",label:"開心",message:"小動物也想和你分享今天的快樂！"},
  {id:"calm",face:"😌",label:"平靜",message:"平凡而安穩的日子，也值得被記下來。"},
  {id:"sad",face:"😔",label:"難過",message:"今天不必勉強自己，讓小動物陪陪你吧。"},
  {id:"tired",face:"😴",label:"疲憊",message:"辛苦了，今天留一點時間給自己休息。"},
  {id:"angry",face:"😣",label:"煩躁",message:"先給自己一點空間，慢慢來就好。"}
];
const tasks=[
  {id:"feed",label:"餵食小動物",reward:2},{id:"pet",label:"摸摸小動物",reward:2},
  {id:"diary",label:"記錄一篇日記",reward:5},{id:"flower",label:"種下一朵紀念花",reward:2},
  {id:"expense",label:"記錄一筆花費",reward:3},{id:"blessing",label:"抽取今日祝福",reward:1}
];
const shop=[
  {id:"plant",name:"小小盆栽",price:12,description:"為房間添上一點綠意"},
  {id:"rug",name:"草莓格紋地毯",price:20,description:"溫柔的休息角落"},
  {id:"lamp",name:"暖暖落地燈",price:28,description:"夜晚也有一盞燈"},
  {id:"shelf",name:"回憶書架",price:35,description:"收藏生活的故事"}
];
const scenes={
 home:{title:"歡迎來到小小星球",tag:"星球入口",message:"不管今天過得如何，這裡永遠都有你的位置。"},
 garden:{title:"星星花園",tag:"紀念花園",message:"小小的生命，也能留下大大的愛。讓每一朵花收藏一段回憶。"},
 luck:{title:"好運補給屋",tag:"好運補給",message:"最近辛苦了。你不用今天就把所有事情變好，慢慢來就好。"},
 picnic:{title:"朋友野餐區",tag:"朋友野餐",message:"很高興在這麼大的世界裡，剛好認識了你。"},
 wish:{title:"秘密許願樹",tag:"許願星空",message:"寫下願望，看看小小星球會為你帶來什麼動畫。"}
};
const letters={
 garden:["給正在想念牠的你","想念牠的時候，不需要勉強自己不難過。\n\n那些一起度過的日子、吃東西的模樣、小小的腳步聲，都是值得珍藏的回憶。\n\n我希望能為你留下一個溫柔的地方。想念牠的時候，就回來這座花園看看吧。\n\n這裡的每一朵花，都代表著一份愛。"],
 luck:["給最近辛苦的你","最近的日子，一定不太容易吧。\n\n即使事情沒有按照期待的方向發展，也不代表你不夠好。\n\n累了就休息一下，不用勉強自己。\n\n願接下來的日子，好運、快樂與溫柔慢慢來到你身邊。"],
 picnic:["給我親愛的朋友","很高興在這麼大的世界裡，剛好認識了你。\n\n謝謝你出現在我的生活中。這顆小小星球，是我親手製作的禮物。\n\n希望你無論什麼時候來到這裡，都能感受到一點點快樂。"],
 wish:["給懷抱願望的你","不論你的願望是大還是小，都值得被好好珍惜。\n\n即使有時候走得比較慢，也沒有關係。\n\n願你的生活充滿值得期待的事情。"],
 home:["歡迎來到小小星球","這個小小的世界，是我送給朋友們的禮物。\n\n希望這裡能帶給你一點快樂、一點好運，以及一點溫柔。\n\n謝謝你來到我的小小星球。"]
};
const wishTypes=[
  {id:"partner",label:"理想伴侶・像素角色",match:/女友|男友|女朋友|男朋友|交(?:一個|個|到)?(?:帥|漂亮|可愛|高|有肌肉|肌肉)?.*?(?:男生|女生|男孩|女孩|男人|女人)|高鼻樑|高鼻梁|肌肉男|帥哥|美女|伴侶|另一半/},
  {id:"job",label:"工作順利・辦公桌",match:/工作順利|工作|求職|上班|升職|面試|事業|職場/},
  {id:"home",label:"夢想小屋",match:/買房|自己的家|新家|房子|小屋/},
  {id:"car",label:"夢想汽車",match:/買車|開車|汽車|跑車/},
  {id:"food",label:"美味餐桌",match:/美食|吃到|蛋糕|甜點|火鍋|冰淇淋/},
  {id:"pet",label:"思念小動物",match:/倉鼠|貓咪|小貓|狗狗|寵物|毛孩|彩虹橋|想念牠/},
  {id:"family",label:"家人平安",match:/家人|父母|爸爸|媽媽|家裡|全家|家人平安/},
  {id:"health",label:"健康生命樹",match:/健康|身體|康復|睡眠|病痛|平安/},
  {id:"money",label:"金幣寶箱",match:/賺錢|財富|存錢|發財|收入|加薪|金錢|中獎|財運|金幣/},
  {id:"study",label:"魔法書本",match:/考試|學業|讀書|成績|學習|畢業|上榜/},
  {id:"travel",label:"旅行飛機",match:/旅行|旅遊|出國|飛機|度假|日本|韓國/},
  {id:"love",label:"愛心祝福",match:/愛情|戀愛|伴侶|結婚|告白|姻緣|感情|喜歡的人/},
  {id:"work",label:"幸運四葉草",match:/工作|事業|職場|升職|求職|順利|好運|幸運/},
  {id:"joy",label:"彩虹祝福",match:/開心|快樂|幸福|放鬆|心情|笑容/}
];
const defaultWish={id:"star",label:"星光祝福"};
const wishType=id=>wishTypes.find(x=>x.id===id)||defaultWish;
const classify=text=>({id:WishStudio.cloudKind(text),label:WishStudio.describe(text)});

/* 日期使用本機時區，不依賴 UTC。 */
function dateKey(date=new Date()){
  return date.getFullYear()+"-"+String(date.getMonth()+1).padStart(2,"0")+"-"+String(date.getDate()).padStart(2,"0");
}
function validDate(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(new Date(s+"T12:00:00").getTime())&&dateKey(new Date(s+"T12:00:00"))===s;}
function validMonth(s){return typeof s==="string"&&/^\d{4}-(0[1-9]|1[0-2])$/.test(s);}
function obj(v){return v&&typeof v==="object"&&!Array.isArray(v)?v:{};}
function count(v,max=100000000){return typeof v==="number"&&Number.isFinite(v)?Math.max(0,Math.min(max,Math.floor(v))):0;}
function str(v,max){return typeof v==="string"?v.slice(0,max):"";}
function uid(){return typeof crypto!=="undefined"&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);}
function blankState(){return {version:2,hearts:0,flowers:0,wishes:0,night:true,diaries:{},daily:{},expenses:[],budgets:{},wishHistory:[],owned:[],currency:"TWD",holidayRegion:"TW",luck:LuckData.normalize(null,validDate,uid())};}
function normalize(input){
  const s=obj(input), out=blankState();
  out.hearts=count(s.hearts);out.flowers=count(s.flowers,28);out.wishes=count(s.wishes);
  out.night=s.night!==false;out.currency=currencies.includes(s.currency)?s.currency:"TWD";out.holidayRegion=["TW","HK","BOTH"].includes(s.holidayRegion)?s.holidayRegion:"TW";
  for(const [d,v] of Object.entries(obj(s.diaries))){if(!validDate(d))continue;const entry=obj(v);const mood=moodList.some(x=>x.id===entry.mood)?entry.mood:"calm";out.diaries[d]={mood,text:str(entry.text,4000)};}
  for(const [d,v] of Object.entries(obj(s.daily))){if(!validDate(d))continue;out.daily[d]={};for(const task of tasks){if(obj(v)[task.id]===true)out.daily[d][task.id]=true;}}
  const ids=new Set();
  for(const item of Array.isArray(s.expenses)?s.expenses:[]){const e=obj(item);if(!validDate(e.date)||!currencies.includes(e.currency)||!categories.includes(e.category)||!Number.isSafeInteger(e.cents)||e.cents<=0||e.cents>10000000000||!str(e.name,60).trim())continue;let id=str(e.id,100)||uid();if(ids.has(id))id=uid();ids.add(id);out.expenses.push({id,date:e.date,name:str(e.name,60),currency:e.currency,category:e.category,cents:e.cents});}
  for(const [m,v] of Object.entries(obj(s.budgets))){if(!validMonth(m))continue;out.budgets[m]={};for(const c of currencies)out.budgets[m][c]=count(obj(v)[c],10000000000);}
  for(const item of Array.isArray(s.wishHistory)?s.wishHistory:[]){const w=obj(item);if(!validDate(w.date)||!str(w.text,120).trim())continue;out.wishHistory.push({id:str(w.id,100)||uid(),date:w.date,text:str(w.text,120),kind:wishType(w.kind).id});}
  out.wishes=Math.max(out.wishes,out.wishHistory.length);
  out.luck=LuckData.normalize(s.luck,validDate,out.luck.seed);
  out.owned=shop.filter(x=>Array.isArray(s.owned)&&s.owned.includes(x.id)).map(x=>x.id);
  return out;
}
let storageWorks=true;
function readState(){
  try{const raw=localStorage.getItem(KEY);if(raw)return normalize(JSON.parse(raw));const old=localStorage.getItem(LEGACY);if(old)return normalize(JSON.parse(old));}
  catch(error){storageWorks=false;console.warn("讀取本機資料失敗",error);}
  return blankState();
}
let state=readState(),currentScene="home",currentPage="planet",selectedMood="calm",selectedDate=dateKey(),monthView=selectedDate.slice(0,7),daySeen=dateKey(),effect=null,lastWishText="",wishPreviewToken=0,titleClicks=0,toastTimer,installPrompt=null;
function save(){
  try{localStorage.setItem(KEY,JSON.stringify(state));storageWorks=true;}
  catch(e){storageWorks=false;console.warn("無法儲存資料",e);toast("無法儲存，請先匯出備份。");}
  $("storage-status").textContent=storageWorks?"本機儲存可用。":"目前本機儲存不可用，關閉頁面前請匯出備份。";
}
function toast(message){clearTimeout(toastTimer);$("toast").textContent=message;$("toast").hidden=false;toastTimer=setTimeout(()=>$("toast").hidden=true,3600);}
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function append(parent,...children){parent.append(...children);return parent;}
function button(text,fn,cls="soft"){const b=el("button",text,cls);b.type="button";b.addEventListener("click",fn);return b;}
function empty(parent,message){parent.replaceChildren(el("p",message,"muted small"));}
function money(cents,currency){return currency+" "+(cents/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});}
function record(name,description,actions=[]){const wrapper=el("div",undefined,"record"), left=el("div",undefined,"record-text");append(left,el("strong",name),el("p",description));return append(wrapper,left,...actions);}
function markTask(id){
  const task=tasks.find(x=>x.id===id),today=dateKey();if(!task)return;
  const d=state.daily[today]||(state.daily[today]={});
  if(!d[id]){d[id]=true;state.hearts+=task.reward;toast("今日任務完成：+"+task.reward+" 愛心");}
}
function renderOverview(){
  $("hearts").textContent=state.hearts;$("flower-total").textContent=state.flowers;$("wish-total").textContent=state.wishes;$("streak-total").textContent=Object.keys(state.diaries).length;
  $("today-date").textContent=new Date().toLocaleDateString("zh-TW",{year:"numeric",month:"long",day:"numeric",weekday:"long"});
  const done=state.daily[dateKey()]||{},n=tasks.filter(x=>done[x.id]).length;
  $("task-progress").textContent=n+"/"+tasks.length;$("task-bar").style.width=n/tasks.length*100+"%";
  $("tasks").replaceChildren(...tasks.map(task=>append(el("div",undefined,"task"+(done[task.id]?" done":"")),el("span",done[task.id]?"✓":"·","tick"),el("strong",task.label),el("span","+"+task.reward+" ♥","reward"))));
  $("secret-gift").hidden=!(state.hearts>=10||titleClicks>=5||["garden","luck"].includes(currentScene));
  $("secret-gift").textContent=currentScene==="garden"?"給想念牠的你":currentScene==="luck"?"收下一封好運信":"閱讀秘密信件";
  document.body.classList.toggle("day-mode",!state.night);$("day-night").textContent=state.night?"☾ 夜晚":"☀ 白天";
}
function refresh(){save();renderOverview();LuckUI.update();if(currentPage==="calendar")renderCalendar();if(currentPage==="expenses")renderExpenses();if(currentPage==="profile")renderShop();if(currentPage==="diary")renderDiaryHistory();if(currentScene==="wish")renderWishHistory();}
function showPage(page){if(!["planet","diary","calendar","expenses","social","profile"].includes(page))return;currentPage=page;document.querySelectorAll(".page").forEach(p=>p.hidden=p.id!=="page-"+page);document.querySelectorAll("[data-page]").forEach(b=>{const active=b.dataset.page===page;b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});if(page==="diary")renderDiaryHistory();if(page==="calendar")renderCalendar();if(page==="expenses")renderExpenses();if(page==="profile")renderShop();if(page==="social")window.PlanetSocial?.open();if(page==="planet")renderOverview();window.scrollTo({top:0,behavior:"auto"});}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
function message(text){$("message").textContent=text;}
function changeScene(scene){if(!scenes[scene])return;currentScene=scene;effect=null;document.querySelectorAll("[data-scene]").forEach(b=>{let active=b.dataset.scene===scene;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});$("scene-title").textContent=scenes[scene].title;$("scene-tag").textContent=scenes[scene].tag;message(scenes[scene].message);$("wish-box").hidden=scene!=="wish";$("wish-history-panel").hidden=scene!=="wish";$("wish-preview-panel").hidden=scene!=="wish"||!lastWishText;$("feed").hidden=scene==="wish";$("feed").textContent=scene==="garden"?"種下一朵紀念花":scene==="luck"?"抽取今日好運":"餵食";LuckUI.sceneChanged(scene);renderOverview();if(scene==="wish")renderWishHistory();}
document.querySelectorAll("[data-scene]").forEach(b=>b.addEventListener("click",()=>changeScene(b.dataset.scene)));
$("feed").addEventListener("click",()=>{
  if(currentScene==="garden"){if(state.flowers<28){state.flowers++;message("花園多了一朵紀念花，目前有 "+state.flowers+" 朵。");}else message("花園滿滿都是愛。今天也可以在這裡想念牠。");markTask("flower");effect={type:"pet",start:performance.now()};}
  else if(currentScene==="luck"){LuckUI.draw();return;}
  else{state.hearts+=2;markTask("feed");message("米米開心地收下葵花籽，謝謝你！");effect={type:"feed",start:performance.now()};}
  refresh();
});
$("pet").addEventListener("click",()=>{state.hearts++;markTask("pet");effect={type:"pet",start:performance.now()};message("橘子輕輕蹭了蹭你，送你一個溫暖的抱抱。");refresh();});
function showWishPreview(text){
 lastWishText=text;const token=++wishPreviewToken,parts=WishStudio.parse(text),recognized=parts.some(x=>x.recognized),hasPersonal=parts.some(x=>!x.recognized);
 $("wish-preview-panel").hidden=currentScene!=="wish";
 $("wish-preview-text").textContent=text;
 $("wish-preview-label").textContent=recognized?"願望意象："+WishStudio.describe(text)+(hasPersonal?"（未辨識到的詞句以專屬動態意象呈現）":"")+(parts.length>=8?"（最多展示 8 個主體）":""):"專屬願望意象：尚未辨識到具體物件，以專屬配色、動態圖案與願望文字呈現。";
 const canvas=$("wish-preview-canvas"),start=performance.now();
 const frame=t=>{if(token!==wishPreviewToken||t-start>8000||currentScene!=="wish")return;WishStudio.preview(canvas,parts,t-start);requestAnimationFrame(frame);};
 WishStudio.preview(canvas,parts,0);requestAnimationFrame(frame);
}
function playWish(kind,text=""){effect={type:"wish",kind,text,start:performance.now()};const items=WishStudio.parse(text);message(items.some(i=>i.recognized)?"你的願望化成了「"+WishStudio.describe(text)+"」。":"這個願望先化為專屬意象；保留你的原文，並以獨特的配色與動態圖案呈現。");showWishPreview(text);}
function sendWish(){const text=$("wish-input").value.trim();if(!text){toast("先寫下你的願望吧。");return;}const kind=classify(text);state.wishes++;state.wishHistory.push({id:uid(),date:dateKey(),text:text.slice(0,120),kind:kind.id});$("wish-input").value="";playWish(kind.id,text);refresh();}
$("wish-preview-replay").addEventListener("click",()=>{if(lastWishText)playWish(classify(lastWishText).id,lastWishText);});

$("send-wish").addEventListener("click",sendWish);$("wish-input").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();sendWish();}});
function renderWishHistory(){const p=$("wish-history");if(!state.wishHistory.length){empty(p,"還沒有願望紀錄，寫下你的第一個願望吧。");return;}p.replaceChildren(...[...state.wishHistory].reverse().map(w=>record(w.text,w.date+" · "+WishStudio.describe(w.text)+" · "+(window.PlanetSocial?.labelFor(w.id)||"本機紀錄"),[button("重播",()=>playWish(classify(w.text).id,w.text)),button("分享權限",()=>window.PlanetSocial?.share(w)),button("刪除",async()=>{if(confirm("刪除本機願望？如果曾發佈，也請到好友頁的分享清單撤下雲端副本。")){state.wishHistory=state.wishHistory.filter(x=>x.id!==w.id);if(lastWishText===w.text){lastWishText="";wishPreviewToken++;$("wish-preview-panel").hidden=true;effect=null;}state.wishes=Math.max(0,state.wishes-1);refresh();}}, "soft danger")])));}

$("brand-title").addEventListener("click",()=>{titleClicks++;renderOverview();if(titleClicks===5)toast("發現秘密信件彩蛋！");});
$("secret-gift").addEventListener("click",()=>{const [title,text]=letters[currentScene];$("letter-title").textContent=title;$("letter-message").textContent=text;$("letter-dialog").showModal();});
for(const id of ["close-letter","letter-done"])$(id).addEventListener("click",()=>$("letter-dialog").close());
let dayTimer;
function scheduleDay(){clearTimeout(dayTimer);dayTimer=setTimeout(()=>{state.night=!state.night;refresh();scheduleDay();},60000);}
$("day-night").addEventListener("click",()=>{state.night=!state.night;refresh();scheduleDay();});
$("music").addEventListener("click",async()=>{const audio=$("bgm");if(audio.paused){try{audio.volume=.35;await audio.play();$("music").textContent="♫ 暫停";$("music").setAttribute("aria-pressed","true");}catch(e){toast("音樂無法播放，請確認音樂檔案與瀏覽器設定。");}}else{audio.pause();$("music").textContent="♫ 音樂";$("music").setAttribute("aria-pressed","false");}});

/* 日記：每一天一篇，可以依日期編輯。 */
function updateMood(){document.querySelectorAll("[data-mood]").forEach(b=>{const active=b.dataset.mood===selectedMood;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});$("mood-message").textContent=moodList.find(m=>m.id===selectedMood).message;}
for(const m of moodList){const b=button("",()=>{selectedMood=m.id;updateMood();});b.dataset.mood=m.id;append(b,el("span",m.face),el("strong",m.label));$("moods").append(b);}
function loadDiary(date){if(!validDate(date))return;const entry=state.diaries[date];$("diary-date").value=date;selectedMood=entry?.mood||"calm";$("diary-text").value=entry?.text||"";updateMood();}
$("diary-date").addEventListener("change",()=>loadDiary($("diary-date").value));
$("diary-today").addEventListener("click",()=>loadDiary(dateKey()));
$("to-diary").addEventListener("click",()=>{loadDiary(dateKey());showPage("diary");});
$("diary-form").addEventListener("submit",e=>{e.preventDefault();const date=$("diary-date").value;if(!validDate(date)){toast("請選擇有效日期。");return;}const text=$("diary-text").value.trim();state.diaries[date]={mood:selectedMood,text:text.slice(0,4000)};if(date===dateKey())markTask("diary");refresh();toast("日記已保存。");});
$("diary-delete").addEventListener("click",()=>{let date=$("diary-date").value;if(state.diaries[date]&&confirm("刪除這一天的日記？")){delete state.diaries[date];loadDiary(date);refresh();}});
function renderDiaryHistory(){const p=$("diary-history"),entries=Object.entries(state.diaries).sort(([a],[b])=>b.localeCompare(a));if(!entries.length){empty(p,"還沒有日記。今天的心情值得被記錄。");return;}p.replaceChildren(...entries.map(([d,v])=>record(d+" · "+moodList.find(m=>m.id===v.mood).label,v.text.slice(0,90)||"只有心情紀錄",[button("閱讀／編輯",()=>{loadDiary(d);showPage("diary");})])));}

/* 月曆：標示日記、花費、願望及完成的任務。 */
function monthShift(n){let [y,m]=monthView.split("-").map(Number);monthView=dateKey(new Date(y,m-1+n,1)).slice(0,7);selectedDate=monthView+"-01";renderCalendar();}
$("prev-month").addEventListener("click",()=>monthShift(-1));$("next-month").addEventListener("click",()=>monthShift(1));
$("calendar-today").addEventListener("click",()=>{selectedDate=dateKey();monthView=selectedDate.slice(0,7);renderCalendar();});
function totals(entries){const result={};for(const e of entries)result[e.currency]=(result[e.currency]||0)+e.cents;return result;}
function calendarTypes(d){return [Boolean(state.diaries[d])&&"diary",state.expenses.some(e=>e.date===d)&&"money",state.wishHistory.some(w=>w.date===d)&&"wish",(Object.values(state.daily[d]||{}).some(Boolean)||state.luck.completed[d])&&"task"].filter(Boolean);}
$("calendar-region").addEventListener("change",()=>{const r=$("calendar-region").value;if(["TW","HK","BOTH"].includes(r)){state.holidayRegion=r;save();renderCalendar();}});
function renderCalendar(){
  const [y,m]=monthView.split("-").map(Number),first=new Date(y,m-1,1).getDay(),days=new Date(y,m,0).getDate();
  $("calendar-region").value=state.holidayRegion;
  $("holiday-coverage").textContent=PlanetHolidays.coverage(y)?"官方假期已內建 "+y+" 年資料；節日不一定放假。":"此年份只顯示一般節日，官方假期未收錄；不推測補假。";
  $("calendar-month").textContent=y+" 年 "+m+" 月";const g=$("calendar-grid");g.replaceChildren(...["日","一","二","三","四","五","六"].map(s=>el("div",s,"weekday")));for(let i=0;i<first;i++)g.append(el("div"));
  for(let d=1;d<=days;d++){
    const key=monthView+"-"+String(d).padStart(2,"0"),types=calendarTypes(key),holidays=PlanetHolidays.forDate(key,state.holidayRegion),official=holidays.some(h=>h.official),weekday=new Date(y,m-1,d).getDay();
    const cls="day-cell"+(key===selectedDate?" selected":"")+(key===dateKey()?" today":"")+(weekday===0||weekday===6?" weekend":"")+(official?" holiday":holidays.length?" festival":"");
    const b=button(String(d),()=>{selectedDate=key;renderCalendar();},cls);
    const holidayText=holidays.map(h=>(h.areas.length?h.areas.map(PlanetHolidays.regionName).join("／")+"：":"")+h.name).join("、");
    b.setAttribute("aria-label",key+(holidayText?"，"+holidayText:"")+(types.length?"，有紀錄":""));b.title=holidayText;b.setAttribute("aria-pressed",String(key===selectedDate));
    if(holidays.length){const label=el("span",holidays[0].name+(holidays.length>1?" +"+(holidays.length-1):""),"day-name");b.append(label);}
    const dots=el("span",undefined,"day-dots");for(const type of types)dots.append(el("i",undefined,"dot "+type+"-dot"));b.append(dots);g.append(b);
  }
  $("day-detail-title").textContent=selectedDate;const detail=$("day-detail");detail.replaceChildren();const diary=state.diaries[selectedDate],expenses=state.expenses.filter(x=>x.date===selectedDate),wishes=state.wishHistory.filter(x=>x.date===selectedDate),done=Object.values(state.daily[selectedDate]||{}).filter(Boolean).length;
  const holidays=PlanetHolidays.forDate(selectedDate,state.holidayRegion);
  if(holidays.length){const list=el("div",undefined,"holiday-list");for(const h of holidays)list.append(append(el("div",undefined,"holiday-line"+(h.official?" official":"")),el("strong",h.name),el("small",(h.areas.length?h.areas.map(PlanetHolidays.regionName).join("／")+" · ":"")+(h.official?"官方假期":"節日／紀念日，不一定放假"))));detail.append(list);}
  const block=(title,content)=>detail.append(append(el("div",undefined,"detail-content"),el("strong",title),el("p",content)));
  block("心情日記",diary?moodList.find(x=>x.id===diary.mood).label+"\n"+diary.text:"尚未記錄");block("當日花費",expenses.length?Object.entries(totals(expenses)).map(([c,n])=>money(n,c)).join(" · "):"沒有花費紀錄");block("願望",wishes.length?wishes.map(w=>w.text).join("\n"):"尚未許願");block("每日任務",done+" / "+tasks.length+" 完成");if(state.luck.completed[selectedDate])block("療癒小任務",LuckData.daily(state.luck.seed,selectedDate).task[0]+"（已完成）");
}

$("calendar-diary").addEventListener("click",()=>{loadDiary(selectedDate);showPage("diary");});
$("calendar-expenses").addEventListener("click",()=>{$("expense-date").value=selectedDate;$("expense-month").value=selectedDate.slice(0,7);showPage("expenses");});

/* 記帳使用整數分（避免小數誤差），各幣別分開統計。 */
function centsOf(value){let n=Number(value);return Number.isFinite(n)?Math.round(n*100):NaN;}
$("expense-form").addEventListener("submit",e=>{e.preventDefault();const date=$("expense-date").value,name=$("expense-name").value.trim(),currency=$("expense-currency").value,category=$("expense-category").value,cents=centsOf($("expense-amount").value);if(!validDate(date)||!name||!currencies.includes(currency)||!categories.includes(category)||!Number.isSafeInteger(cents)||cents<=0||cents>10000000000){toast("請確認日期、消費名稱及金額。");return;}state.expenses.push({id:uid(),date,name,currency,category,cents});state.currency=currency;$("expense-month").value=date.slice(0,7);$("expense-name").value="";$("expense-amount").value="";if(date===dateKey())markTask("expense");refresh();toast("已記錄花費。");});
$("expense-month").addEventListener("change",()=>{if(validMonth($("expense-month").value))renderExpenses();});
$("expense-currency").addEventListener("change",()=>{state.currency=$("expense-currency").value;refresh();});
$("budget-form").addEventListener("submit",e=>{e.preventDefault();const m=$("expense-month").value,c=$("expense-currency").value,n=centsOf($("budget-amount").value);if(!validMonth(m)||!currencies.includes(c)||!Number.isSafeInteger(n)||n<0||n>10000000000){toast("請輸入有效預算。");return;}(state.budgets[m]||(state.budgets[m]={}))[c]=n;refresh();toast(n?"每月預算已設定。":"已取消本月預算。");});
function renderExpenses(){
  const month=validMonth($("expense-month").value)?$("expense-month").value:dateKey().slice(0,7),currency=$("expense-currency").value;
  $("expense-month").value=month;const entries=state.expenses.filter(e=>e.date.startsWith(month)).sort((a,b)=>b.date.localeCompare(a.date)),sums=totals(entries),p=$("money-summary");
  const all=currencies.filter(c=>c===currency||sums[c]||state.budgets[month]?.[c]);p.replaceChildren(...all.map(c=>{const spent=sums[c]||0,budget=state.budgets[month]?.[c]||0;return append(el("div",undefined,"money-card"),el("small",c+" 本月支出"),el("strong",money(spent,c)),el("small",budget?(spent>budget?"超出預算 "+money(spent-budget,c):"剩餘預算 "+money(budget-spent,c)):"尚未設定預算"));}));
  $("budget-amount").value=state.budgets[month]?.[currency]?(state.budgets[month][currency]/100).toFixed(2):"";
  $("expense-count").textContent=entries.length+" 筆";
  const list=$("expense-list");if(!entries.length)empty(list,"本月還沒有花費紀錄。");else list.replaceChildren(...entries.map(e=>record(e.name,e.date+" · "+e.category,[el("strong",money(e.cents,e.currency),"price"),button("刪除",()=>{if(confirm("刪除這筆花費？")){state.expenses=state.expenses.filter(x=>x.id!==e.id);refresh();}},"soft danger")])));
  const chart=$("expense-chart"),filtered=entries.filter(e=>e.currency===currency),sum=filtered.reduce((a,e)=>a+e.cents,0);chart.replaceChildren(el("p","目前幣別："+currency,"muted small"));if(!sum)chart.append(el("p","尚無此幣別的花費。","muted small"));else for(const c of categories){let amount=filtered.filter(e=>e.category===c).reduce((a,e)=>a+e.cents,0);if(!amount)continue;const fill=el("div",undefined,"bar-fill");fill.style.width=amount/sum*100+"%";chart.append(append(el("div",undefined,"bar-row"),append(el("div",undefined,"bar-label"),el("span",c),el("span",money(amount,c))),append(el("div",undefined,"bar-track"),fill)));}
}

/* 愛心商店：每件裝飾只需購買一次。 */
$("go-shop").addEventListener("click",()=>showPage("profile"));
function renderShop(){PlanetArt.renderRoom($("room"),state);$("shop-list").replaceChildren(...shop.map(item=>{const owned=state.owned.includes(item.id),b=button(owned?"已擁有":item.price+" ♥",()=>{if(state.owned.includes(item.id))return;if(state.hearts<item.price){toast("愛心還不夠，慢慢收集就好。");return;}state.hearts-=item.price;state.owned.push(item.id);refresh();toast("已佈置 "+item.name+"！");});b.disabled=owned;return record(item.name,item.description,[b]);}));}

/* 備份與安裝。匯入只接受已知資料欄位，不執行檔案內容。 */
$("export-data").addEventListener("click",()=>{const data=new Blob([JSON.stringify(state,null,2)],{type:"application/json"}),url=URL.createObjectURL(data),a=document.createElement("a");a.href=url;a.download="little-planet-backup-"+dateKey()+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("備份已開始下載。");});
function reinitialize(){LuckUI.reset();lastWishText="";wishPreviewToken++;$("wish-preview-panel").hidden=true;selectedDate=dateKey();monthView=selectedDate.slice(0,7);$("expense-date").value=selectedDate;$("expense-month").value=monthView;$("expense-currency").value=state.currency;loadDiary(selectedDate);refresh();renderCalendar();renderExpenses();renderShop();}
$("import-data").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>15*1024*1024)throw Error("過大");const data=JSON.parse(await f.text());if(!data||typeof data!=="object"||Array.isArray(data)||(data.version!==2&&!["hearts","flowers","wishes"].some(k=>Object.hasOwn(data,k))))throw Error("格式");if(confirm("匯入會取代目前本裝置的紀錄，確定繼續？")){state=normalize(data);reinitialize();toast("備份已匯入。");}}catch(err){toast("無法匯入：請選擇有效的小小星球備份。");}finally{e.target.value="";}});
$("reset-data").addEventListener("click",()=>{if(!confirm("這會清除日記、願望、花費、愛心、裝飾及好運籤收藏。請先備份，確定清除？"))return;try{localStorage.removeItem(KEY);localStorage.removeItem(LEGACY);}catch{}state=blankState();effect=null;titleClicks=0;reinitialize();toast("已重設本機資料。");});
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;$("install-help").textContent="可以安裝到這個裝置。";});
$("install-app").addEventListener("click",async()=>{if(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone){toast("你已經在 App 裡了。");return;}if(installPrompt){try{await installPrompt.prompt();const result=await installPrompt.userChoice;if(result.outcome==="accepted")toast("已送出安裝要求。");}catch{toast("請使用瀏覽器的安裝選單。");}installPrompt=null;}else{$("install-help").textContent="請由正式 HTTPS 網址開啟。iPhone 可用 Safari 分享選單的「加入主畫面」；其他裝置可找瀏覽器的安裝或加入主畫面選項。若沒有選項，可繼續使用網頁版。";}});
window.addEventListener("appinstalled",()=>{installPrompt=null;$("install-help").textContent="小小星球已安裝。";});
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1"))navigator.serviceWorker.register("./sw.js").catch(e=>console.warn("離線快取無法啟用",e));

/* 初始化與動畫。跨日後自動切換任務日期。 */
function dayCheck(){if(daySeen!==dateKey()){const previous=daySeen;daySeen=dateKey();if($("diary-date").value===previous)loadDiary(daySeen);if($("expense-date").value===previous)$("expense-date").value=daySeen;if(selectedDate===previous){selectedDate=daySeen;monthView=daySeen.slice(0,7);}if($("expense-month").value===previous.slice(0,7))$("expense-month").value=daySeen.slice(0,7);refresh();}}
setInterval(dayCheck,15000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)dayCheck();});
let startTime=null,lastFrame=-Infinity;const reduced=matchMedia("(prefers-reduced-motion: reduce)");
function animate(ts){if(startTime===null)startTime=ts;if(currentPage==="planet"&&(ts-lastFrame>=(reduced.matches?180:32))){PlanetArt.render($("world"),state,currentScene,ts-startTime,effect,reduced.matches);lastFrame=ts;}requestAnimationFrame(animate);}
LuckUI.init();reinitialize();changeScene("home");scheduleDay();requestAnimationFrame(animate);
