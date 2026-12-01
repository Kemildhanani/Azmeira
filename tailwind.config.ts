import type { Config } from 'tailwindcss';
export default { content:['./index.html','./src/**/*.{ts,tsx}'], theme:{extend:{colors:{brand:{primary:'var(--brand-primary)',background:'var(--brand-background)',secondary:'var(--brand-secondary)',foreground:'var(--brand-foreground)',surface:'var(--brand-surface)'}}}}, plugins:[] } satisfies Config;
