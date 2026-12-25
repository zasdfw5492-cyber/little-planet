-- 小小星球 2.1：在自己新建的 Supabase 專案 SQL Editor 執行一次。
-- 所有好友／願望／留言操作經由有身份檢查的 RPC；私人日記與記帳不在雲端資料表。
begin;
create table public.lp_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nickname text not null default '星球旅人' check (char_length(nickname) between 1 and 24),
  invite_code text unique not null default upper(substr(replace(gen_random_uuid()::text,'-',''),1,12)),
  received_hearts bigint not null default 0 check(received_hearts >= 0),
  room_visible boolean not null default false,
  room_items text[] not null default '{}'
);
create table public.lp_friendships (
  id uuid primary key default gen_random_uuid(),
  a uuid not null references public.lp_profiles(id) on delete cascade,
  b uuid not null references public.lp_profiles(id) on delete cascade,
  requester uuid not null references public.lp_profiles(id) on delete cascade,
  status text not null default 'pending' check(status in ('pending','accepted')),
  fed bigint not null default 0, petted bigint not null default 0,
  created_at timestamptz not null default now(),
  unique(a,b), check(a < b),check(requester=a or requester=b)
);
create table public.lp_gift_quota (
  account uuid not null references public.lp_profiles(id) on delete cascade,
  day date not null, sent integer not null default 0 check(sent between 0 and 3),
  primary key(account,day)
);
create table public.lp_gifts (
  id uuid primary key default gen_random_uuid(),
  sender uuid not null references public.lp_profiles(id) on delete cascade,
  recipient uuid not null references public.lp_profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table public.lp_pet_actions (
  friendship uuid not null references public.lp_friendships(id) on delete cascade,
  account uuid not null references public.lp_profiles(id) on delete cascade,
  day date not null, action text not null check(action in ('feed','pet')),
  primary key(friendship,account,day,action)
);
create table public.lp_shared_wishes (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references public.lp_profiles(id) on delete cascade,
  client_id text not null check(char_length(client_id) between 1 and 100),
  body text not null check(char_length(body) between 1 and 120),
  kind text not null check(kind in ('money','health','work','love','study','travel','pet','family','joy','star','partner','job','home','car','food','wealth','peace')),
  visibility text not null check(visibility in ('friends','public')),
  created_at timestamptz not null default now(),
  unique(owner,client_id)
);
create table public.lp_comments (
  id uuid primary key default gen_random_uuid(),
  wish_id uuid not null references public.lp_shared_wishes(id) on delete cascade,
  author uuid not null references public.lp_profiles(id) on delete cascade,
  body text not null check(char_length(body) between 1 and 240),
  created_at timestamptz not null default now()
);
create index lp_friend_b on public.lp_friendships(b);
create index lp_wish_recent on public.lp_shared_wishes(created_at desc);
create index lp_comment_wish on public.lp_comments(wish_id,created_at);
create index lp_comment_author on public.lp_comments(author,created_at);
create index lp_gift_recipient on public.lp_gifts(recipient,created_at desc);
alter table public.lp_profiles enable row level security;
alter table public.lp_friendships enable row level security;
alter table public.lp_gift_quota enable row level security;
alter table public.lp_gifts enable row level security;
alter table public.lp_pet_actions enable row level security;
alter table public.lp_shared_wishes enable row level security;
alter table public.lp_comments enable row level security;
-- 不設直接讀寫政策：所有瀏覽器需求由下面 RPC 核對 auth.uid() 後允許。
revoke all on public.lp_profiles,public.lp_friendships,public.lp_gift_quota,public.lp_gifts,public.lp_pet_actions,public.lp_shared_wishes,public.lp_comments from anon,authenticated,public;

create function public.lp_ensure_me() returns uuid language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
 if me is null then raise exception '請先登入'; end if;
 insert into public.lp_profiles(id) values(me) on conflict(id) do nothing;
 return me;
end; $$;
create function public.lp_are_friends(x uuid,y uuid) returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.lp_friendships f where f.a=least(x,y) and f.b=greatest(x,y) and f.status='accepted');
$$;
create function public.lp_can_view(x uuid,scope text,viewer uuid) returns boolean language sql stable security definer set search_path='' as $$
 select viewer is not null and (x=viewer or scope='public' or (scope='friends' and public.lp_are_friends(x,viewer)));
$$;

create function public.lp_profile(n text, visible boolean, items text[]) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me();
begin
 if n is null or char_length(trim(n)) not between 1 and 24 then raise exception '暱稱須為 1 至 24 字'; end if;
 if visible is null then raise exception '請選擇小屋公開設定'; end if;
 update public.lp_profiles set nickname=trim(n),room_visible=visible,
 room_items=case when visible then array(select distinct v from unnest(coalesce(items,'{}')) v where v in ('plant','rug','lamp','shelf')) else '{}'::text[] end
 where id=me;
end; $$;

create function public.lp_invite(code text) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me(); target uuid; pairs integer;
begin
 select id into target from public.lp_profiles where invite_code=upper(trim(code));
 if target is null or target=me then raise exception '邀請碼無效或是自己的邀請碼'; end if;
 -- 限制好友及待確認邀請數，不提供搜尋帳號或電郵的介面。
 select count(*) into pairs from public.lp_friendships where a=me or b=me;
 if pairs>=100 then raise exception '好友與邀請已達上限'; end if;
 select count(*) into pairs from public.lp_friendships where requester=me and status='pending';
 if pairs>=20 then raise exception '先等待既有的邀請回覆'; end if;
 insert into public.lp_friendships(a,b,requester) values(least(me,target),greatest(me,target),me)
 on conflict(a,b) do nothing;
 if not found then raise exception '已經是好友或有待確認邀請'; end if;
end; $$;
create function public.lp_friend_action(fid uuid, action text) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me(); f public.lp_friendships%rowtype;
begin
 select * into f from public.lp_friendships where id=fid and (a=me or b=me) for update;
 if not found then raise exception '沒有此邀請或好友關係'; end if;
 if action='accept' then
  if f.status<>'pending' or f.requester=me then raise exception '只有接收邀請的人可以接受'; end if;
  update public.lp_friendships set status='accepted' where id=fid;
 elsif action='remove' then delete from public.lp_friendships where id=fid;
 else raise exception '無效操作'; end if;
end; $$;

create function public.lp_gift(fid uuid) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me(); target uuid; today date:=(now() at time zone 'Asia/Taipei')::date; used integer;
begin
 select case when a=me then b else a end into target from public.lp_friendships
 where id=fid and status='accepted' and (a=me or b=me) for update;
 if target is null then raise exception '只能送給已接受的好友'; end if;
 insert into public.lp_gift_quota(account,day) values(me,today) on conflict do nothing;
 select sent into used from public.lp_gift_quota where account=me and day=today for update;
 if used>=3 then raise exception '今日三顆好友愛心已送完'; end if;
 update public.lp_gift_quota set sent=sent+1 where account=me and day=today;
 insert into public.lp_gifts(sender,recipient) values(me,target);
 update public.lp_profiles set received_hearts=received_hearts+1 where id=target;
end; $$;
create function public.lp_care(fid uuid, action text) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me(); found_id uuid; today date:=(now() at time zone 'Asia/Taipei')::date;
begin
 if action is null or action not in ('feed','pet') then raise exception '無效的照顧動作'; end if;
 select id into found_id from public.lp_friendships where id=fid and status='accepted' and (a=me or b=me) for update;
 if found_id is null then raise exception '只能與好友共同照顧'; end if;
 insert into public.lp_pet_actions(friendship,account,day,action) values(fid,me,today,action) on conflict do nothing;
 if not found then raise exception '今天已做過這個照顧動作'; end if;
 update public.lp_friendships set fed=fed+case when action='feed' then 1 else 0 end,
 petted=petted+case when action='pet' then 1 else 0 end where id=fid;
end; $$;

create function public.lp_snapshot() returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me(); today date:=(now() at time zone 'Asia/Taipei')::date;
begin
 return jsonb_build_object(
 'me',(select jsonb_build_object('id',p.id,'nickname',p.nickname,'invite_code',p.invite_code,'received_hearts',p.received_hearts,'room_visible',p.room_visible) from public.lp_profiles p where p.id=me),
 'remaining',3-coalesce((select sent from public.lp_gift_quota where account=me and day=today),0),
 'relationships',coalesce((select jsonb_agg(jsonb_build_object('id',f.id,'status',f.status,'incoming',f.requester<>me,'nickname',p.nickname,'room_visible',f.status='accepted' and p.room_visible,
 'room_items',case when f.status='accepted' and p.room_visible then p.room_items else '{}'::text[] end,
 'fed',f.fed,'petted',f.petted,'fed_today',exists(select 1 from public.lp_pet_actions t where t.friendship=f.id and t.account=me and t.day=today and t.action='feed'),
 'petted_today',exists(select 1 from public.lp_pet_actions t where t.friendship=f.id and t.account=me and t.day=today and t.action='pet')) order by f.created_at desc)
 from public.lp_friendships f join public.lp_profiles p on p.id=case when f.a=me then f.b else f.a end where f.a=me or f.b=me),'[]'::jsonb),
 'gifts',coalesce((select jsonb_agg(jsonb_build_object('nickname',g.nickname,'created_at',g.created_at) order by g.created_at desc) from (select p.nickname,g.created_at from public.lp_gifts g join public.lp_profiles p on p.id=g.sender where g.recipient=me order by g.created_at desc limit 30) g),'[]'::jsonb));
end; $$;

create function public.lp_share_wish(cid text, body text, kind text, visibility text) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me();
begin
 if cid is null or char_length(cid) not between 1 and 100 then raise exception '願望識別碼不正確'; end if;
 if visibility='private' then
  delete from public.lp_shared_wishes w where w.owner=me and w.client_id=cid; return;
 end if;
 if visibility is null or visibility not in ('friends','public') or body is null or char_length(trim(body)) not between 1 and 120 then raise exception '願望或分享設定無效'; end if;
 if not exists(select 1 from public.lp_shared_wishes w where w.owner=me and w.client_id=cid) and (select count(*) from public.lp_shared_wishes where owner=me)>=100 then raise exception '已達 100 則分享願望上限'; end if;
 insert into public.lp_shared_wishes(owner,client_id,body,kind,visibility)
 values(me,cid,trim(body),kind,visibility)
 on conflict(owner,client_id) do update set body=excluded.body,kind=excluded.kind,visibility=excluded.visibility;
end; $$;
create function public.lp_visibility(wid uuid, scope text) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me();
begin
 if scope='private' then delete from public.lp_shared_wishes where id=wid and owner=me;
 elsif scope in ('friends','public') then update public.lp_shared_wishes set visibility=scope where id=wid and owner=me;
 else raise exception '無效的權限'; end if;
 if not found then raise exception '沒有權限修改此願望'; end if;
end; $$;

create function public.lp_wishes() returns jsonb language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me();
begin
 return jsonb_build_object(
 'own',coalesce((select jsonb_agg(jsonb_build_object('id',w.id,'client_id',w.client_id,'body',w.body,'kind',w.kind,'visibility',w.visibility,'created_at',w.created_at) order by w.created_at desc) from public.lp_shared_wishes w where w.owner=me),'[]'::jsonb),
 'feed',coalesce((select jsonb_agg(jsonb_build_object('id',w.id,'client_id',case when w.owner=me then w.client_id else null end,'own',w.owner=me,'nickname',w.nickname,'body',w.body,'kind',w.kind,'visibility',w.visibility,'created_at',w.created_at,
 'comments',coalesce((select jsonb_agg(jsonb_build_object('id',c.id,'body',c.body,'nickname',c.nickname,'created_at',c.created_at,'can_delete',c.author=me or w.owner=me) order by c.created_at) from (select c.id,c.body,p.nickname,c.created_at,c.author from public.lp_comments c join public.lp_profiles p on p.id=c.author where c.wish_id=w.id order by c.created_at desc limit 50)c),'[]'::jsonb)) order by w.created_at desc) from
 (select w.*,p.nickname from public.lp_shared_wishes w join public.lp_profiles p on p.id=w.owner where public.lp_can_view(w.owner,w.visibility,me) order by w.created_at desc limit 100) w),'[]'::jsonb));
end; $$;
create function public.lp_comment(wid uuid, body text) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me(); w public.lp_shared_wishes%rowtype;
begin
 select * into w from public.lp_shared_wishes where id=wid for share;
 if not found or not public.lp_can_view(w.owner,w.visibility,me) then raise exception '沒有權限留言'; end if;
 if body is null or char_length(trim(body)) not between 1 and 240 then raise exception '留言須為 1 至 240 字'; end if;
 -- 每帳號每小時最多 20 則，避免連續灌水。
 perform pg_advisory_xact_lock(hashtextextended(me::text,0));
 if (select count(*) from public.lp_comments c where c.author=me and c.created_at>now()-interval '1 hour')>=20 then raise exception '留言太頻繁，稍後再試'; end if;
 insert into public.lp_comments(wish_id,author,body) values(wid,me,trim(body));
end; $$;
create function public.lp_delete_comment(cid uuid) returns void language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me();
begin
 delete from public.lp_comments c using public.lp_shared_wishes w where c.id=cid and c.wish_id=w.id and (c.author=me or w.owner=me);
 if not found then raise exception '沒有權限刪除留言'; end if;
end; $$;

-- 明確撤銷各個函式的預設權限。內部 helper 不開放瀏覽器呼叫。
revoke all on function public.lp_ensure_me(),public.lp_are_friends(uuid,uuid),public.lp_can_view(uuid,text,uuid),public.lp_profile(text,boolean,text[]),public.lp_invite(text),public.lp_friend_action(uuid,text),public.lp_gift(uuid),public.lp_care(uuid,text),public.lp_snapshot(),public.lp_share_wish(text,text,text,text),public.lp_visibility(uuid,text),public.lp_wishes(),public.lp_comment(uuid,text),public.lp_delete_comment(uuid) from public,anon,authenticated;
grant execute on function public.lp_profile(text,boolean,text[]),public.lp_invite(text),public.lp_friend_action(uuid,text),public.lp_gift(uuid),public.lp_care(uuid,text),public.lp_snapshot(),public.lp_share_wish(text,text,text,text),public.lp_visibility(uuid,text),public.lp_wishes(),public.lp_comment(uuid,text),public.lp_delete_comment(uuid) to authenticated;
commit;
