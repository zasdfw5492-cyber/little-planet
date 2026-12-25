-- 小小星球 2.3 好友祝福籤：已安裝 2.1/2.2 的專案只需執行本檔。
-- 新專案請先執行 social-schema.sql，再執行本檔。
-- 只允許已接受好友互送原創預設籤文（編號 1..120），不上傳私人日記或自訂文字。
begin;
create table if not exists public.lp_blessing_quota (
  account uuid not null references public.lp_profiles(id) on delete cascade,
  day date not null,
  sent integer not null default 0 check(sent between 0 and 5),
  primary key(account,day)
);
create table if not exists public.lp_blessing_gifts (
  id uuid primary key default gen_random_uuid(),
  sender uuid not null references public.lp_profiles(id) on delete cascade,
  recipient uuid not null references public.lp_profiles(id) on delete cascade,
  card_no integer not null check(card_no between 1 and 120),
  created_at timestamptz not null default now(),
  check(sender<>recipient)
);
create index if not exists lp_blessing_recipient on public.lp_blessing_gifts(recipient,created_at desc);
alter table public.lp_blessing_quota enable row level security;
alter table public.lp_blessing_gifts enable row level security;
-- 無直接讀寫政策；只能使用下列檢查登入身份的 RPC。
revoke all on public.lp_blessing_quota,public.lp_blessing_gifts from public,anon,authenticated;

create or replace function public.lp_send_blessing(fid uuid, card_no integer) returns void
language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me();
        target uuid;
        today date:=(now() at time zone 'Asia/Taipei')::date;
        used integer;
        gift_card integer:=card_no;
begin
 if card_no is null or card_no not between 1 and 120 then raise exception '無效的祝福籤編號'; end if;
 -- 鎖定好友關係，以免移除好友與送出動作同時執行。
 select case when a=me then b else a end into target from public.lp_friendships
 where id=fid and status='accepted' and (a=me or b=me) for update;
 if target is null then raise exception '只能送給已接受的好友'; end if;
 -- 交易中的每日配額；各裝置同時操作也無法超出上限。
 insert into public.lp_blessing_quota(account,day) values(me,today) on conflict do nothing;
 select sent into used from public.lp_blessing_quota where account=me and day=today for update;
 if used>=5 then raise exception '今天的五張好友祝福籤已送完，明天可以再送'; end if;
 update public.lp_blessing_quota set sent=sent+1 where account=me and day=today;
 insert into public.lp_blessing_gifts(sender,recipient,card_no) values(me,target,gift_card);
end; $$;

create or replace function public.lp_blessing_snapshot() returns jsonb
language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me();
        today date:=(now() at time zone 'Asia/Taipei')::date;
begin
 return jsonb_build_object(
   'remaining',5-coalesce((select sent from public.lp_blessing_quota where account=me and day=today),0),
   'inbox',coalesce((select jsonb_agg(jsonb_build_object('id',g.id,'card_no',g.card_no,'nickname',g.nickname,'created_at',g.created_at) order by g.created_at desc,g.id)
    from (select b.id,b.card_no,p.nickname,b.created_at
          from public.lp_blessing_gifts b join public.lp_profiles p on p.id=b.sender
          where b.recipient=me order by b.created_at desc,b.id limit 60) g),'[]'::jsonb)
 );
end; $$;

create or replace function public.lp_delete_blessing(gid uuid) returns void
language plpgsql security definer set search_path='' as $$
declare me uuid:=public.lp_ensure_me();
begin
 delete from public.lp_blessing_gifts where id=gid and recipient=me;
 if not found then raise exception '沒有權限刪除此祝福'; end if;
end; $$;
revoke all on function public.lp_send_blessing(uuid,integer),public.lp_blessing_snapshot(),public.lp_delete_blessing(uuid) from public,anon,authenticated;
grant execute on function public.lp_send_blessing(uuid,integer),public.lp_blessing_snapshot(),public.lp_delete_blessing(uuid) to authenticated;
commit;
