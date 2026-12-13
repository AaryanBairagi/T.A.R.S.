CREATE TABLE public.documents (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id  uuid NOT NULL,
    rag_id     uuid NOT NULL,
    filename   text NOT NULL,
    mime       text NOT NULL,
    size_bytes bigint NOT NULL CHECK (size_bytes > 0),
    r2_key     text NOT NULL UNIQUE,
    status     text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),

    FOREIGN KEY (tenant_id, rag_id)
        REFERENCES public.rags (tenant_id, id)
);