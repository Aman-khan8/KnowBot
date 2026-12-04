create extension if not exists vector with schema extensions;

create table public.users (
    id uuid primary key default gen_random_uuid(),
    email text not null unique,
    name text not null,
    password_hash text not null,
    created_at timestamptz not null default now()
);

create table public.bots (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references public.users(id) on delete cascade,
    name text not null,
    business_name text,
    description text,
    created_at timestamptz not null default now()
);

create table public.documents (
    id uuid primary key default gen_random_uuid(),
    bot_id uuid not null references public.bots(id) on delete cascade,
    file_name text not null,
    s3_key text not null,
    created_at timestamptz not null default now()
);

create table public.document_chunks (
    id uuid primary key default gen_random_uuid(),
    document_id uuid not null references public.documents(id) on delete cascade,
    chunk_text text not null,
    embedding extensions.vector not null,
    chunk_index integer not null,
    created_at timestamptz not null default now(),
    unique (document_id, chunk_index)
);