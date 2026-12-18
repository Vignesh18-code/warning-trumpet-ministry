/** Shared button / chip class names (keeps every CTA consistent) */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.95rem] font-medium transition-[transform,box-shadow,background-color,color,opacity] duration-200 ease-out-expo active:scale-[0.98] select-none";

export const btn = {
  primary: `${base} bg-brand text-white shadow-brand hover:bg-brand-dark`,
  glass: `${base} glass text-fg hover:bg-surface`,
  glassDark: `${base} border border-white/25 bg-white/10 text-white backdrop-blur-xl hover:bg-white/20`,
  outline: `${base} border border-line bg-surface text-fg shadow-soft hover:-translate-y-0.5 hover:shadow-lift`,
  whatsapp: `${base} bg-whatsapp text-ink hover:brightness-95`,
  white: `${base} bg-white text-brand-dark shadow-soft hover:-translate-y-0.5 hover:shadow-lift`,
};

export const chip =
  "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium";

export const card = "rounded-3xl bg-surface shadow-soft";
