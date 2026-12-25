/* 2.3 好運補給：本機收藏、每日小任務、抽籤與 PNG 分享。 */
const LuckUI=(()=>{
"use strict";
const $id=id=>document.getElementById(id);
let selected=null,lastDraw=null,seen=new Set(),pending=false,timer=0,drawToken=0,imageVersion=0,shareFile=null,initialized=false;
function options(select,allLabel){
 select.replaceChildren();
 const option=(value,label)=>{const o=document.createElement("option");o.value=value;o.textContent=label;return o;};
 select.append(option("all",allLabel));
 for(const category of LuckData.categories)select.append(option(category,category));
 select.value="all";
}
function nextCard(theme){
 const pool=theme==="all"?LuckData.cards:LuckData.cards.filter(c=>c.category===theme);
 const valid=pool.length?pool:LuckData.cards;
 let available=valid.filter(c=>!seen.has(c.id));
 if(!available.length){for(const c of valid)seen.delete(c.id);available=[...valid];}
 if(available.length>1&&lastDraw)available=available.filter(c=>c.id!==lastDraw.id);
 const c=available[Math.floor(Math.random()*available.length)];
 lastDraw=c;seen.add(c.id);return c;
}
function setDrawButton(){
 if(typeof currentScene==="undefined")return;
 if(currentScene==="luck"){
  $id("feed").disabled=pending;
  $id("feed").textContent=pending?"橘子正在抽籤…":"抽取今日好運";
 }else $id("feed").disabled=false;
 $id("luck-theme").disabled=pending;
 $id("pet").disabled=currentScene==="luck"&&pending;
}
function draw(){
 if(currentScene!=="luck"||pending)return;
 const choice=nextCard($id("luck-theme").value),token=++drawToken;
 pending=true;setDrawButton();$id("luck-result").hidden=true;
 effect={type:"luckdraw",start:performance.now()};
 message("米米抱著籤筒，橘子正在為你抽一張祝福……");
 const reveal=()=>{
  if(token!==drawToken)return;
  pending=false;setDrawButton();
  showCard(choice,false);
  markTask("blessing");
  if(currentScene==="luck")message("這是小動物送給你的一張好運籤。");
  refresh();
 };
 timer=setTimeout(reveal,matchMedia("(prefers-reduced-motion: reduce)").matches?50:1500);
}
function isCollected(id){return state.luck.collected.some(c=>c.id===id);}
function updateSave(){
 if(!selected)return;
 const saved=isCollected(selected.id);
 $id("luck-save").disabled=saved;$id("luck-save").textContent=saved?"已收藏 ✓":"收藏好運籤";
}
function collect(id){
 const c=LuckData.get(id);
 if(!c)return false;
 if(isCollected(c.id)){toast("這張好運籤已在你的收藏冊。");return false;}
 state.luck.collected.push({id:c.id,date:dateKey()});
 refresh();toast("已收藏「"+c.title+"」");return true;
}
function removeCard(id){
 const c=LuckData.get(id);
 if(!c||!confirm("從本機收藏冊移除「"+c.title+"」？"))return;
 state.luck.collected=state.luck.collected.filter(x=>x.id!==c.id);
 refresh();toast("已移除收藏。");
}
function showCard(c,scroll=false){
 if(!c)return;
 selected=c;
 $id("luck-card-category").textContent=c.category;
 $id("luck-card-number").textContent="NO. "+String(c.id).padStart(3,"0");
 $id("luck-card-title").textContent=c.title;
 $id("luck-card-body").textContent=c.body;
 $id("luck-result").hidden=currentScene!=="luck"||pending;
 prepareImage(c);
 updateSave();
 if(scroll&&currentScene==="luck")$id("luck-result").scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}
function renderDaily(){
 const date=dateKey(),d=LuckData.daily(state.luck.seed,date);
 $id("luck-date").textContent=date;
 $id("luck-swatch").style.backgroundColor=d.color[1];
 $id("luck-color").textContent=d.color[0];$id("luck-color-code").textContent=d.color[1];
 $id("luck-item").textContent=d.item[0];$id("luck-item-note").textContent=d.item[1];
 PlanetArt.renderLuckyItem($id("luck-item-art"),d.item[0]);
 $id("luck-task-title").textContent=d.task[0];$id("luck-task-note").textContent=d.task[1];
 const done=Boolean(state.luck.completed[date]),b=$id("luck-task-done");
 b.textContent=done?"今日已完成 ✓（取消）":"完成小任務";
 b.setAttribute("aria-pressed",String(done));
}
function renderCollection(){
 const collection=state.luck.collected;
 $id("luck-count").textContent=collection.length+" / "+LuckData.cards.length;
 const filter=$id("luck-filter").value||"all",list=$id("luck-collection-list");
 const entries=[...collection].reverse().filter(x=>filter==="all"||LuckData.get(x.id)?.category===filter);
 if(!entries.length){empty(list,collection.length?"這個主題還沒有收藏。":"抽一張好運籤，再按下「收藏好運籤」吧。");return;}
 list.replaceChildren(...entries.map(x=>{
  const c=LuckData.get(x.id);
  return append(el("article",undefined,"luck-mini-card"),
   el("span",c.category+" · "+x.date,"muted small"),el("strong",c.title),el("p",c.body),
   append(el("div",undefined,"field-row"),
    button("查看籤文",()=>showCard(c,true)),
    button("移除",()=>removeCard(c.id),"soft danger")));
 }));
}
function update(){
 if(!initialized||currentScene!=="luck")return;
 renderDaily();renderCollection();updateSave();setDrawButton();
}
function sceneChanged(scene){
 const active=scene==="luck";
 $id("luck-tools").hidden=!active;
 $id("luck-section").hidden=!active;
 $id("luck-result").hidden=!active||!selected||pending;
 update();setDrawButton();
}
function reset(){
 clearTimeout(timer);drawToken++;imageVersion++;pending=false;selected=null;lastDraw=null;shareFile=null;seen=new Set();
 $id("luck-result").hidden=true;
 if(effect?.type==="luckdraw")effect=null;
 setDrawButton();
}
// PNG 祝福卡：純本機 canvas，不下載圖片或字型，不包含私人日記、記帳、帳號。
function wrapText(ctx,text,maxWidth){
 const lines=[];let line="";
 for(const letter of Array.from(text)){
  const next=line+letter;
  if(line&&ctx.measureText(next).width>maxWidth){
   // 中文句號、逗號、驚嘆號不孤零零放在下一行。
   if("。，、！？：；）」』】".includes(letter)){lines.push(next);line="";}
   else{lines.push(line);line=letter;}
  }else line=next;
 }
 if(line)lines.push(line);return lines;
}
function cardCanvas(card){
 const canvas=document.createElement("canvas");canvas.width=900;canvas.height=1080;
 const ctx=canvas.getContext("2d"),art=document.createElement("canvas");art.width=480;art.height=270;
 PlanetArt.renderLuckyCardArt(art);
 const paint=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
 paint(0,0,900,1080,"#172a36");paint(20,20,860,1040,"#668b79");
 paint(26,26,848,1028,"#1d3941");
 for(let i=0;i<35;i++){const x=32+(i*137)%824,y=37+(i*97)%1000;paint(x,y,4,4,i%3===0?"#dcc68a":"#405a5d");}
 const font='"Noto Sans CJK TC","Microsoft JhengHei","PingFang TC", sans-serif';
 ctx.textAlign="center";ctx.textBaseline="middle";
 function text(value,y,size,color,bold=false){ctx.fillStyle=color;ctx.font=(bold?"700 ":"")+size+"px "+font;ctx.fillText(value,450,y);}
 text("小小星球・溫柔補給站",68,35,"#f6e7c7",true);
 text("送你一張小小的好運籤",108,24,"#b6d2bd");
 ctx.imageSmoothingEnabled=false;paint(66,143,768,441,"#0f202c");ctx.drawImage(art,72,149,756,425.25);
 paint(70,601,760,366,"#ba9c74");paint(76,607,748,354,"#f5ead1");
 text(card.category+"  ·  NO. "+String(card.id).padStart(3,"0"),650,26,"#826f52");
 text(card.title,712,48,"#4f5946",true);
 ctx.font="32px "+font;
 const lines=wrapText(ctx,card.body,650);
 for(let i=0;i<lines.length;i++)text(lines[i],780+i*46,32,"#5a5041");
 text("願所有溫柔，都能在某一天回到你身邊。",1019,25,"#d8e5cd");
 return canvas;
}
function prepareImage(card){
 const version=++imageVersion;shareFile=null;
 $id("luck-download").disabled=true;$id("luck-share").disabled=true;
 try{
  const canvas=cardCanvas(card);
  canvas.toBlob(blob=>{
   if(version!==imageVersion)return;
   if(!blob){toast("PNG 產生失敗，請重新查看這張籤。");return;}
   try{shareFile=new File([blob],"little-planet-luck-"+String(card.id).padStart(3,"0")+".png",{type:"image/png"});}
   catch{shareFile=blob;}
   $id("luck-download").disabled=false;$id("luck-share").disabled=false;
  },"image/png");
 }catch(e){console.warn("好運籤圖片產生失敗",e);toast("目前無法產生 PNG，仍可閱讀與收藏祝福。");}
}
function downloadImage(){
 if(!shareFile){toast("圖片正在準備中，請稍候。");return;}
 const url=URL.createObjectURL(shareFile),a=document.createElement("a");
 a.href=url;a.download=shareFile.name||"little-planet-blessing.png";document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);
 toast("祝福圖片已開始下載。");
}
function shareImage(){
 if(!shareFile){toast("圖片正在準備中，請稍候。");return;}
 const payload={files:[shareFile],title:"小小星球・溫柔補給站"};
 try{
  if(navigator.share&&navigator.canShare&&navigator.canShare(payload)){
   navigator.share(payload).catch(e=>{if(e.name!=="AbortError"){downloadImage();toast("已下載圖片，可手動傳送給好友。");}});
   return;
  }
 }catch{}
 downloadImage();toast("此瀏覽器未支援直接分享圖片，已下載 PNG，可手動傳送。");
}
function init(){
 if(initialized)return;initialized=true;
 options($id("luck-theme"),"全部主題・隨機好運");
 options($id("luck-filter"),"全部主題");
 $id("luck-filter").addEventListener("change",renderCollection);
 $id("luck-theme").addEventListener("change",()=>{
  const category=$id("luck-theme").value;
  const n=category==="all"?LuckData.cards.length:LuckData.cards.filter(c=>c.category===category).length;
  $id("luck-draw-note").textContent=n+" 則原創祝福，未抽完本主題前不會重複。";
 });
 $id("luck-task-done").addEventListener("click",()=>{
  const date=dateKey();
  if(state.luck.completed[date])delete state.luck.completed[date];
  else{state.luck.completed[date]=true;toast("小任務完成，謝謝你今天照顧自己。");}
  refresh();
 });
 $id("luck-save").addEventListener("click",()=>{if(selected)collect(selected.id);});
 $id("luck-download").addEventListener("click",downloadImage);
 $id("luck-share").addEventListener("click",shareImage);
 $id("luck-gift").addEventListener("click",()=>{if(selected)window.PlanetSocial?.giftBlessing(selected.id);});
}
return {init,update,reset,sceneChanged,draw,collect,current:()=>selected};
})();
