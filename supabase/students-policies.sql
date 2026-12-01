alter table public.students enable row level security;

grant usage on schema public to anon;
grant select, insert, update, delete on table public.students to anon;

do $$
declare
  existing_policy record;
begin
  for existing_policy in
    select policyname
    from pg_policies
    where schemaname = 'public'
      and tablename = 'students'
  loop
    execute format(
      'drop policy %I on public.students',
      existing_policy.policyname
    );
  end loop;
end
$$;

create policy "Public visitors can read students"
on public.students
for select
to anon
using (true);

create policy "Public visitors can add students"
on public.students
for insert
to anon
with check (true);

create policy "Public visitors can update students"
on public.students
for update
to anon
using (true)
with check (true);

create policy "Public visitors can delete students"
on public.students
for delete
to anon
using (true);

do $$
declare
  id_sequence text;
begin
  id_sequence := pg_get_serial_sequence('public.students', 'id');
  if id_sequence is not null then
    execute format('grant usage, select on sequence %s to anon', id_sequence);
  end if;
end
$$;
