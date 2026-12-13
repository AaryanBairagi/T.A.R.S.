CREATE TABLE public.rags (
    id        uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id uuid NOT NULL REFERENCES public.tenants (id),
    name      text NOT NULL,
    UNIQUE (tenant_id, id)
);