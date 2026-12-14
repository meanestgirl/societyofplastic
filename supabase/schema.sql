-- HANYA untuk project Supabase yang BELUM punya tabel burnbook_pages.
-- Kalau tabelmu sudah ada dan jalan, file ini tidak perlu dijalankan.
-- Cara: Supabase > SQL Editor > tempel semua > Run.

create table public.burnbook_pages (
  id         bigint generated always as identity primary key,
  nama       text not null check (char_length(nama) between 1 and 24),
  teks       text not null default '' check (char_length(teks) <= 140),
  isi        jsonb not null default '{}' check (char_length(isi::text) <= 70000),
  reaksi     jsonb not null default '{}',
  laporan    int not null default 0,
  hidden     boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.burnbook_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

alter table public.burnbook_pages enable row level security;
alter table public.burnbook_admins enable row level security;

create function public.is_burnbook_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.burnbook_admins where user_id = auth.uid());
$$;

create policy "baca halaman" on public.burnbook_pages for select
  using (not hidden or public.is_burnbook_admin());
create policy "tambah halaman" on public.burnbook_pages for insert
  with check (true);
create policy "admin hapus" on public.burnbook_pages for delete
  using (public.is_burnbook_admin());

-- Pengunjung hanya boleh mengisi nama, teks, isi.
revoke all on public.burnbook_pages from anon, authenticated;
grant select on public.burnbook_pages to anon, authenticated;
grant insert (nama, teks, isi) on public.burnbook_pages to anon, authenticated;
grant delete on public.burnbook_pages to authenticated;
revoke all on public.burnbook_admins from anon, authenticated;

-- Disembunyikan otomatis setelah 3 laporan.
create function public.lapor_halaman(p_id bigint) returns void
language sql security definer set search_path = '' as $$
  update public.burnbook_pages
  set laporan = laporan + 1, hidden = hidden or laporan + 1 >= 3
  where id = p_id;
$$;

create function public.reaksi_halaman(p_id bigint, p_emoji text, p_delta int) returns void
language sql security definer set search_path = '' as $$
  update public.burnbook_pages
  set reaksi = jsonb_set(reaksi, array[p_emoji],
    to_jsonb(greatest(0, coalesce((reaksi ->> p_emoji)::int, 0) + p_delta)))
  where id = p_id and not hidden and p_delta in (-1, 1)
    and p_emoji in ('💋','💅','🎀','💖','👑','🦄','🍒','✨');
$$;

create function public.pulihkan_halaman(p_id bigint) returns void
language sql security definer set search_path = '' as $$
  update public.burnbook_pages set hidden = false, laporan = 0
  where id = p_id and public.is_burnbook_admin();
$$;

alter publication supabase_realtime add table public.burnbook_pages;

-- Jadikan dirimu admin: buat user di Authentication > Users, lalu jalankan
-- (ganti emailnya):
-- insert into public.burnbook_admins
--   select id from auth.users where email = 'emailkamu@contoh.com';
