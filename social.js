/* 2.3 線上好友模組。資料庫只收好友資料、主動分享的願望、留言和公開家具。 */
(() => {
  "use strict";
  const config=window.LP_SOCIAL_CONFIG||{};
  let client=null,session=null,snapshot=null,wishData={own:[],feed:[]},initPromise=null,refreshing=false,busy=false,epoch=0,selectedWish=null,authMode="normal",blessingData=null,blessingError="",giftEpoch=0;
  const validKey=k=>{
    if(typeof k!=="string")return false;
    if(k.startsWith("sb_publishable_"))return true;
    try{return JSON.parse(atob(k.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role==="anon";}catch{return false;}
  };
  const configured=()=>{
    try{const u=new URL(config.url);return u.protocol==="https:"&&/^[a-z0-9-]+\.supabase\.co$/i.test(u.hostname)&&validKey(config.publishableKey);}catch{return false;}
  };
  const httpsPage=()=>location.protocol==="https:"||["localhost","127.0.0.1"].includes(location.hostname);
  const scopeText=v=>v==="public"?"公開（已登入玩家）":v==="friends"?"好友限定":"私人";
  function status(text,show=true){$("social-status").textContent=text;$("social-status").hidden=!show;}
  function authNote(text){$("auth-message").textContent=text;}
  function ui(){
    $("social-setup").hidden=Boolean(client);
    $("social-auth").hidden=!client||Boolean(session);
    $("social-online").hidden=!session;
    $("social-refresh").hidden=!session;
  }
  function showSetup(msg){$("social-setup-message").textContent=msg;ui();}
  function redirectURL(){const u=new URL("./",location.href);u.search="";u.hash="";return u.href;}
  function sdk(){
    if(window.supabase?.createClient)return Promise.resolve();
    return new Promise((resolve,reject)=>{
      const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";s.async=true;
      const timer=setTimeout(()=>{s.remove();reject(new Error("連線逾時"));},15000);
      s.onload=()=>{clearTimeout(timer);window.supabase?.createClient?resolve():reject(new Error("SDK 讀取失敗"));};
      s.onerror=()=>{clearTimeout(timer);s.remove();reject(new Error("無法下載 Supabase SDK"));};
      document.head.append(s);
    });
  }
  async function init(){
    if(client)return true;
    if(!configured()){showSetup("請先建立 Supabase 專案，執行 social-schema.sql 和 social-blessings.sql，並將 Project URL 與 Publishable key 填在 social-config.js。原本的本機功能仍然正常。");return false;}
    if(!httpsPage()){showSetup("好友功能須從 GitHub Pages 的 HTTPS 網址開啟（或 localhost 測試），直接開啟 HTML 檔案只提供本機功能。");return false;}
    if(initPromise)return initPromise;
    initPromise=(async()=>{
      try{
        showSetup("正在連線好友伺服器…");
        await sdk();
        client=window.supabase.createClient(config.url,config.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:"littlePlanetFriendAuthV21"}});
        client.auth.onAuthStateChange((event,newSession)=>{
          setTimeout(()=>{
            if(event==="PASSWORD_RECOVERY"){authMode="recovery";$("password-dialog").showModal();}
            applySession(newSession);
          },0);
        });
        const {data,error}=await client.auth.getSession();
        if(error)throw error;
        applySession(data.session);
        return true;
      }catch(e){client=null;session=null;showSetup("好友服務無法連線："+(e.message||"請確認設定與網路"));return false;}
      finally{initPromise=null;}
    })();
    return initPromise;
  }
  function applySession(next){
    const old=session?.user?.id,nextId=next?.user?.id;
    session=next||null;
    if(old!==nextId){epoch++;if(old)giftEpoch++;blessingData=null;blessingError="";snapshot=null;wishData={own:[],feed:[]};refreshing=false;selectedWish=null;clearSocialUI();if($("share-dialog").open)$("share-dialog").close();if($("friend-dialog").open)$("friend-dialog").close();if($("blessing-gift-dialog").open)$("blessing-gift-dialog").close();}
    ui();
    if(session){authNote("");void refreshOnline();}
    else status("",false);
    if(typeof renderWishHistory==="function"&&currentScene==="wish")renderWishHistory();
  }
  function clearSocialUI(){
    for(const id of ["friend-requests","friends-list","gift-list","wish-board","own-shared-wishes","blessing-inbox"])$(id).replaceChildren();
    $("blessing-quota").textContent="";$("blessing-inbox-note").textContent="載入祝福中…";$("social-hearts").textContent="0";$("gift-remaining").textContent="3";$("invite-code").textContent="";$("social-nickname").value="";$("room-visible").checked=false;delete $("room-visible").dataset.loaded;
  }
  async function rpc(name,args={}){
    if(!client||!session)throw new Error("請先登入好友帳號");
    const {data,error}=await client.rpc(name,args);
    if(error)throw error;
    return data;
  }
  async function refreshOnline(){
    if(!session||refreshing)return;
    const myEpoch=epoch;refreshing=true;
    try{
      const [s,w,b]=await Promise.all([rpc("lp_snapshot"),rpc("lp_wishes"),rpc("lp_blessing_snapshot").then(data=>({data})).catch(error=>({error}))]);
      if(myEpoch!==epoch)return;
      snapshot=s;wishData=w||{own:[],feed:[]};
      blessingData=b.data&&Array.isArray(b.data.inbox)?b.data:null;
      blessingError=b.error?(b.error.message||"讀取失敗"):"";
      render();
      status("",false);
      if(currentScene==="wish")renderWishHistory();
    }catch(e){if(myEpoch===epoch)status("好友資料讀取失敗："+(e.message||"請稍後重試"));}finally{if(myEpoch===epoch)refreshing=false;}
  }
  async function mutate(name,args={},success="已完成"){
    if(busy){toast("請稍候，上一個動作仍在處理。");return false;}
    const myEpoch=epoch;busy=true;
    try{
      await rpc(name,args);
      if(myEpoch!==epoch)return false;
      toast(success);
      // 避免讀到操作前的舊資料；將在下一次 refresh 取得伺服器最新狀態。
      while(refreshing&&myEpoch===epoch)await new Promise(r=>setTimeout(r,70));
      if(myEpoch===epoch)await refreshOnline();
      return myEpoch===epoch;
    }catch(e){if(myEpoch===epoch){status(e.message||"操作失敗，請重試。");toast(e.message||"操作失敗");}return false;}
    finally{busy=false;}
  }
  function credentials(){
    const email=$("auth-email").value.trim(),password=$("auth-password").value;
    if(!$("auth-email").checkValidity()||!email||password.length<8||password.length>128){authNote("請輸入有效 Email 與至少 8 字元的密碼。");return null;}
    return {email,password};
  }
  $("login-form").addEventListener("submit",async e=>{
    e.preventDefault();const c=credentials();if(!c||!await init())return;
    authNote("正在登入…");
    try{const {data,error}=await client.auth.signInWithPassword(c);if(error)throw error;$("auth-password").value="";applySession(data.session);}
    catch(e){authNote("登入失敗："+(e.message||"請確認帳號密碼"));}
  });
  $("sign-up").addEventListener("click",async()=>{
    const c=credentials();if(!c||!await init())return;
    authNote("正在建立帳號…");
    try{const {data,error}=await client.auth.signUp({...c,options:{emailRedirectTo:redirectURL()}});if(error)throw error;$("auth-password").value="";if(data.session)applySession(data.session);else authNote("若帳號可註冊，請到信箱收取驗證信，再回到網頁登入。");}
    catch(e){authNote("註冊未完成："+(e.message||"請確認驗證郵件設定"));}
  });
  $("reset-password").addEventListener("click",async()=>{
    const email=$("auth-email").value.trim();if(!email||!$("auth-email").checkValidity()){authNote("先填寫帳號 Email。");return;}if(!await init())return;
    try{const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:redirectURL()});if(error)throw error;authNote("若帳號存在，請檢查重設密碼郵件。");}catch(e){authNote(e.message||"無法傳送郵件");}
  });
  $("password-form").addEventListener("submit",async e=>{
    e.preventDefault();if(!client||!session)return;let password=$("new-password").value;
    if(password.length<8||password.length>128)return;
    try{const {error}=await client.auth.updateUser({password});if(error)throw error;$("password-dialog").close();authMode="normal";$("new-password").value="";toast("密碼已更新。");}catch(err){toast(err.message||"更新失敗");}
  });
  $("sign-out").addEventListener("click",async()=>{
    if(!client)return;
    const {error}=await client.auth.signOut({scope:"local"});
    if(error){toast(error.message||"無法登出");return;}
    applySession(null);toast("已登出好友帳號。本機日記及記帳不受影響。");
  });
  $("social-refresh").addEventListener("click",refreshOnline);
  $("copy-invite").addEventListener("click",async()=>{
    const code=snapshot?.me?.invite_code;if(!code)return;
    try{await navigator.clipboard.writeText(code);toast("已複製邀請碼");}catch{toast("請長按或選取邀請碼手動複製。");}
  });
  $("invite-form").addEventListener("submit",async e=>{
    e.preventDefault();const code=$("invite-input").value.trim().toUpperCase();
    if(!/^[0-9A-F]{12}$/.test(code)){toast("請輸入完整 12 碼好友邀請碼。");return;}
    if(await mutate("lp_invite",{code},"好友邀請已送出"))$("invite-input").value="";
  });
  $("social-profile-form").addEventListener("submit",async e=>{
    e.preventDefault();const n=$("social-nickname").value.trim(),visible=$("room-visible").checked;
    if(!n||n.length>24){toast("暱稱須為 1 至 24 字。");return;}
    // 只有確認公開時才傳家具；日記、花費、私願和本機餘額絕不傳送。
    if(visible&&!confirm("允許已接受好友查看目前的小屋家具佈置？"))return;
    await mutate("lp_profile",{n,visible,items:visible?[...state.owned]:[]},"好友小屋設定已儲存");
    if(snapshot){$("social-nickname").value=snapshot.me.nickname;$("room-visible").checked=snapshot.me.room_visible;}
  });
  function friendshipCard(f){
    const box=el("div",undefined,"friend-card");
    if(f.status!=="accepted"){
      const controls=el("div",undefined,"field-row");
      if(f.incoming)controls.append(button("接受",()=>mutate("lp_friend_action",{fid:f.id,action:"accept"},"已成為好友")),button("婉拒",()=>mutate("lp_friend_action",{fid:f.id,action:"remove"},"邀請已婉拒"),"soft danger"));
      else controls.append(button("取消邀請",()=>mutate("lp_friend_action",{fid:f.id,action:"remove"},"邀請已取消")));
      return append(box,el("strong",f.nickname),el("p",f.incoming?"想成為你的好友":"等待好友確認","muted small"),controls);
    }
    const stats=append(el("div",undefined,"friend-stats"),append(el("span"),el("strong",String(f.fed)),el("span"," 次共同餵食")),append(el("span"),el("strong",String(f.petted)),el("span"," 次共同摸摸")));
    const feed=button(f.fed_today?"今日已餵食":"共同餵食",()=>mutate("lp_care",{fid:f.id,action:"feed"},"已一起餵食小動物"));feed.disabled=Boolean(f.fed_today);
    const pet=button(f.petted_today?"今日已摸摸":"共同摸摸",()=>mutate("lp_care",{fid:f.id,action:"pet"},"小動物收到你的溫柔"));pet.disabled=Boolean(f.petted_today);
    const gift=button("贈送 1 ♥",()=>mutate("lp_gift",{fid:f.id},"已贈送好友愛心"),"gold");gift.disabled=snapshot.remaining<=0;
    const visit=button(f.room_visible?"拜訪小屋":"小屋未開放",()=>visitFriend(f));visit.disabled=!f.room_visible;
    const remove=button("移除好友",()=>{if(confirm("確定解除好友關係？共同照顧紀錄也會移除。"))mutate("lp_friend_action",{fid:f.id,action:"remove"},"已移除好友");},"soft danger");
    const pets=el("canvas");pets.width=240;pets.height=135;pets.className="shared-pets";pets.setAttribute("aria-label","一起照顧的像素倉鼠和貓咪");PlanetArt.renderRoom(pets,{owned:[]});
    append(box,el("strong",f.nickname),el("p","一起照顧小星球的倉鼠與貓咪","muted small"),pets,stats,append(el("div",undefined,"field-row"),feed,pet,gift,visit,button("送祝福籤",()=>giftBlessing(null,f.id),"soft"),remove));return box;
  }
  function visitFriend(f){
    if(!f.room_visible)return;
    $("visit-title").textContent=f.nickname+" 的小屋";
    PlanetArt.renderRoom($("friend-room"),{owned:Array.isArray(f.room_items)?f.room_items:[]});
    $("visit-message").textContent="好友選擇分享的家具佈置。你們已一起餵食 "+f.fed+" 次、摸摸 "+f.petted+" 次。";
    $("friend-dialog").showModal();
  }
  for(const id of ["close-visit","visit-done"])$(id).addEventListener("click",()=>$("friend-dialog").close());

  $("wish-board-new").addEventListener("click",()=>{showPage("planet");changeScene("wish");$("wish-input").focus();});
  $("wish-board-filter").addEventListener("change",renderWishBoard);
  function wishCard(w){
    const card=el("article",undefined,"wish-card");
    const name=append(el("div",undefined,"section-head"),el("strong",w.nickname),el("span",scopeText(w.visibility),"tag"));
    const preview=el("canvas");preview.width=320;preview.height=150;preview.setAttribute("aria-label","願望像素動畫預覽");
    PlanetArt.renderWishPreview(preview,w.kind,w.body,0);
    const replay=button("看動畫",()=>{
      const start=performance.now();
      const animatePreview=t=>{if(!preview.isConnected||t-start>3600)return;PlanetArt.renderWishPreview(preview,w.kind,w.body,t-start);requestAnimationFrame(animatePreview);};
      requestAnimationFrame(animatePreview);
    });
    const comments=el("div",undefined,"comment-list");
    if(!w.comments?.length)comments.append(el("p","還沒有留言，留下一句溫柔的祝福吧。","muted small"));
    for(const c of w.comments||[]){
      const wrap=append(el("div",undefined,"comment-line"),append(el("div",undefined,"record-text"),el("strong",c.nickname),el("p",c.body)));
      if(c.can_delete)wrap.append(button("刪除",()=>{if(confirm("刪除這則留言？"))mutate("lp_delete_comment",{cid:c.id},"留言已刪除");},"soft danger"));
      comments.append(wrap);
    }
    const form=el("form",undefined,"comment-form"),input=el("input");input.maxLength=240;input.required=true;input.placeholder="留下一句祝福……";input.setAttribute("aria-label","願望留言");const submit=el("button","留言");submit.type="submit";
    form.addEventListener("submit",async e=>{e.preventDefault();const text=input.value.trim();if(!text){toast("請先寫下留言。");return;}if(await mutate("lp_comment",{wid:w.id,body:text.slice(0,240)},"已送出留言"))input.value="";});
    append(form,input,submit);
    append(card,name,el("p",w.body,"wish-body"),preview,append(el("div",undefined,"field-row"),replay),comments,form);return card;
  }
  function renderWishBoard(){
    if(!session||!snapshot)return;
    let filter=$("wish-board-filter").value||"all",feed=(wishData.feed||[]).filter(w=>filter==="all"||filter==="own"&&w.own||w.visibility===filter);
    const board=$("wish-board");if(!feed.length)empty(board,"目前沒有可見的願望。你可以先分享自己的願望或邀請好友。");else board.replaceChildren(...feed.map(wishCard));
    const own=$("own-shared-wishes"),entries=wishData.own||[];
    if(!entries.length)empty(own,"尚未分享願望。私人願望仍只留在本機。");
    else own.replaceChildren(...entries.map(w=>{
      const select=el("select");select.setAttribute("aria-label","變更願望可見範圍");
      for(const [v,l] of [["friends","好友限定"],["public","公開"],["private","改回私人（撤下）"]]){const option=el("option",l);option.value=v;select.append(option);}select.value=w.visibility;
      const b=button("儲存",async()=>{if(select.value==="private"&&!confirm("撤下此願望的雲端副本及所有留言？本機文字不會刪除。"))return;if(select.value==="public"&&!confirm("允許所有登入玩家閱讀此願望？"))return;await mutate("lp_visibility",{wid:w.id,scope:select.value},"願望權限已更新");});
      return append(el("div",undefined,"wish-card"),el("p",w.body,"wish-body"),el("p",scopeText(w.visibility),"muted small"),append(el("div",undefined,"field-row"),select,b));
    }));
  }
  function render(){
    if(!snapshot||!session)return;
    const me=snapshot.me;
    $("social-hearts").textContent=me.received_hearts;$("gift-remaining").textContent=snapshot.remaining;$("invite-code").textContent=me.invite_code;
    // 週期更新不覆蓋正在輸入的暱稱或尚未送出的公開設定。
    if(!$("social-nickname").value)$("social-nickname").value=me.nickname;
    if(!$("room-visible").dataset.loaded){$("room-visible").checked=me.room_visible;$("room-visible").dataset.loaded="1";}
    const relations=snapshot.relationships||[],friends=relations.filter(f=>f.status==="accepted"),pending=relations.filter(f=>f.status==="pending");
    $("friends-count").textContent=friends.length+" 位";
    if(!pending.length)$("friend-requests").replaceChildren();else $("friend-requests").replaceChildren(el("h3","好友邀請"),...pending.map(friendshipCard));
    if(!friends.length)empty($("friends-list"),"還沒有好友。將邀請碼傳給朋友吧。");else $("friends-list").replaceChildren(...friends.map(friendshipCard));
    const gifts=snapshot.gifts||[];if(!gifts.length)empty($("gift-list"),"還沒有收到好友愛心。");else $("gift-list").replaceChildren(...gifts.map(g=>record(g.nickname+" 送來一顆愛心",new Date(g.created_at).toLocaleString("zh-TW"))));
    renderWishBoard();renderBlessingInbox();
  }
  // 好友祝福：獨立 RPC。未完成 2.3 資料庫升級時，其餘好友功能保持正常。
  function renderBlessingInbox(){
    const box=$("blessing-inbox");
    $("blessing-quota").textContent=blessingData?"今日剩餘 "+blessingData.remaining+" / 5":"";
    if(!blessingData){
      $("blessing-inbox-note").textContent=blessingError?"祝福信箱尚未就緒。請確認已執行 social-blessings.sql 及網路連線。":"祝福信箱尚未就緒。請更新好友資料。";
      empty(box,"原有好友與愛心功能仍可使用。");return;
    }
    $("blessing-inbox-note").textContent="最近 60 則收到的祝福；收藏後會保存在本機。";
    if(!blessingData.inbox.length){empty(box,"目前沒有收到好友祝福。");return;}
    box.replaceChildren(...blessingData.inbox.map(g=>{
      const c=LuckData.get(g.card_no),wrap=el("article",undefined,"blessing-mail");
      if(!c)return append(wrap,el("p","此籤文需更新小小星球才能查看。"));
      const saved=state.luck.collected.some(x=>x.id===c.id);
      const saveBtn=button(saved?"已收藏":"收藏到本機",()=>{LuckUI.collect(c.id);renderBlessingInbox();},"gold");saveBtn.disabled=saved;
      return append(wrap,el("small",g.nickname+" 送給你 · "+new Date(g.created_at).toLocaleString("zh-TW"),"muted small"),
       el("strong",c.title),el("p",c.category,"muted small"),el("p",c.body),
       append(el("div",undefined,"field-row"),saveBtn,button("刪除來信",()=>{if(confirm("刪除這張收到的祝福籤？本機已收藏的籤仍保留。"))mutate("lp_delete_blessing",{gid:g.id},"已移除祝福來信");},"soft danger")));
    }));
  }
  function giftPreview(){
    const c=LuckData.get($("blessing-card-select").value);
    $("blessing-send-preview").textContent=c?c.category+"・"+c.title+"\n"+c.body:"先選一張籤。";
    $("blessing-send").disabled=!c||!$("blessing-friend").value||!blessingData||blessingData.remaining<=0;
  }
  async function giftBlessing(cardId=null,friendId=null){
    const token=++giftEpoch;
    if(!await init()||!session){if(token!==giftEpoch)return;toast("先登入好友帳號後，就能送出祝福籤。");showPage("social");return;}
    const authEpoch=epoch;
    while(refreshing&&authEpoch===epoch)await new Promise(r=>setTimeout(r,70));
    await refreshOnline();
    if(token!==giftEpoch||authEpoch!==epoch||!session)return;
    if(!blessingData){toast("好友祝福需先執行 social-blessings.sql。");showPage("social");return;}
    const friends=(snapshot?.relationships||[]).filter(f=>f.status==="accepted");
    if(!friends.length){toast("先邀請朋友並接受好友關係，再贈送祝福。");showPage("social");return;}
    const friend=$("blessing-friend");friend.replaceChildren(...friends.map(f=>{const o=el("option",f.nickname);o.value=f.id;return o;}));
    friend.value=friends.find(f=>f.id===friendId)?.id||friends[0].id;
    const select=$("blessing-card-select");select.replaceChildren();
    for(const category of LuckData.categories){const group=el("optgroup");group.label=category;
      for(const c of LuckData.cards.filter(c=>c.category===category)){const o=el("option",c.title);o.value=String(c.id);group.append(o);}select.append(group);}
    select.value=String(LuckData.get(cardId)?.id||LuckUI.current()?.id||LuckData.cards[0].id);
    $("blessing-send-note").textContent="今日可送 "+blessingData.remaining+" 張（台灣／香港時間每日重置）。只會送出預設籤文，不會上傳私人紀錄。";
    giftPreview();if(!$("blessing-gift-dialog").open)$("blessing-gift-dialog").showModal();
  }
  $("blessing-card-select").addEventListener("change",giftPreview);
  $("blessing-friend").addEventListener("change",giftPreview);
  $("close-blessing-gift").addEventListener("click",()=>$("blessing-gift-dialog").close());
  $("blessing-gift-form").addEventListener("submit",async e=>{
    e.preventDefault();
    const fid=$("blessing-friend").value,c=LuckData.get($("blessing-card-select").value);
    if(!c||!session||!blessingData||blessingData.remaining<=0||!(snapshot?.relationships||[]).some(f=>f.id===fid&&f.status==="accepted"))return;
    $("blessing-send").disabled=true;
    const success=await mutate("lp_send_blessing",{fid,card_no:c.id},"已贈送「"+c.title+"」給好友！");
    if(success){if($("blessing-gift-dialog").open)$("blessing-gift-dialog").close();}
    else giftPreview();
  });
  async function share(w){
    if(!await init()||!session){toast("願望仍保存在本機。請先前往好友頁登入，再設定分享。");showPage("social");return;}
    await refreshOnline();
    selectedWish=w;
    $("share-preview").textContent=w.text;
    $("share-scope").value=(wishData.own||[]).find(item=>item.client_id===w.id)?.visibility||"private";
    $("share-dialog").showModal();
  }
  $("close-share").addEventListener("click",()=>{$("share-dialog").close();selectedWish=null;});
  $("save-share").addEventListener("click",async()=>{
    const w=selectedWish;if(!w)return;
    const visibility=$("share-scope").value;
    if(visibility==="public"&&!confirm("確定讓所有登入玩家看見這段願望？"))return;
    if(visibility==="private"&&!confirm("若先前有分享，此操作會撤下雲端願望與留言。確定？"))return;
    // 私人模式只傳識別碼，不上傳私人文字。
    if(await mutate("lp_share_wish",{cid:w.id,body:visibility==="private"?"":w.text,kind:visibility==="private"?"star":classify(w.text).id,visibility},visibility==="private"?"願望已設為私人":"願望已分享")){
      $("share-dialog").close();selectedWish=null;renderWishHistory();
    }
  });
  function labelFor(cid){
    if(!snapshot||!session)return "本機紀錄（雲端狀態未確認）";
    return scopeText((wishData.own||[]).find(x=>x.client_id===cid)?.visibility||"private");
  }
  async function open(){if(await init()&&session)await refreshOnline();}
  window.PlanetSocial={open,share,labelFor,giftBlessing};
  // 頁面開啟時只對設定完成的服務連線，無設定時完全維持本機模式。
  if(configured()&&httpsPage())void init(); else ui();
  // 不在留言輸入中自動整頁重繪；可按更新好友即時讀取最新資料。
  setInterval(()=>{if(session&&currentPage==="social"&&!document.hidden&&!document.activeElement?.closest("form,select,textarea")&&!busy)void refreshOnline();},30000);
})();
