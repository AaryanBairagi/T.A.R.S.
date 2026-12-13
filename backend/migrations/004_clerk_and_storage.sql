BEGIN;

ALTER TABLE public.tenants
    ADD COLUMN clerk_user_id text,
    ADD COLUMN created_at timestamptz NOT NULL DEFAULT now();

UPDATE public.tenants
SET clerk_user_id = 'test_' || id::text
WHERE clerk_user_id IS NULL;

ALTER TABLE public.tenants
    ALTER COLUMN clerk_user_id SET NOT NULL,
    ADD CONSTRAINT tenants_clerk_user_id_key UNIQUE (clerk_user_id);

ALTER TABLE public.rags
    ADD COLUMN status text NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'processing', 'ready', 'failed')),
    ADD COLUMN created_at timestamptz NOT NULL DEFAULT now();

ALTER TABLE public.documents RENAME COLUMN r2_key TO storage_key;

ALTER TABLE public.documents
    ADD COLUMN pages integer,
    ALTER COLUMN status SET DEFAULT 'uploaded',
    ADD CONSTRAINT documents_status_check
        CHECK (status IN ('uploaded', 'processing', 'ready', 'failed'));

COMMIT;
