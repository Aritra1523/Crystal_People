create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  employee_id text not null,
  month text not null check (month ~ '^\d{4}-\d{2}$'),
  output_quality int not null check (output_quality between 1 and 5),
  attendance int not null check (attendance between 1 and 5),
  teamwork int not null check (teamwork between 1 and 5),
  comment text not null,
  reviewed_by text not null,
  created_at timestamptz not null default now(),
  unique (employee_id, month)  -- one review per employee per month
);
alter table reviews enable row level security; -- no policies: only the server (service role) can read/write

-- Demo seed: 3 past months for all 20 employees (e01..e20)
insert into reviews (employee_id, month, output_quality, attendance, teamwork, comment, reviewed_by)
select 'e' || lpad(n::text, 2, '0'),
       to_char(date_trunc('month', now()) - (m || ' month')::interval, 'YYYY-MM'),
       3 + ((n + m) % 3), 3 + ((n * 2 + m) % 3), 2 + ((n + m * 2) % 4),
       'Steady month. Delivered on commitments and communicated well with the team.',
       'm1'
from generate_series(1, 20) n, generate_series(1, 3) m
on conflict do nothing;
