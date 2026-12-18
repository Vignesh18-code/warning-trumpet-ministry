"use client";

import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Send } from "lucide-react";
import { site } from "@/content/site";
import { useLang } from "@/components/providers/LangProvider";
import { T } from "@/components/ui/T";
import { btn } from "@/lib/ui";
import { cn, whatsappLink } from "@/lib/utils";

type Field = "name" | "phone" | "message";
type Values = Record<Field, string>;

const validate = (v: Values): Partial<Record<Field, true>> => {
  const e: Partial<Record<Field, true>> = {};
  if (v.name.trim().length < 2) e.name = true;
  if (v.phone.trim() && !/^\+?[\d\s-]{8,16}$/.test(v.phone.trim())) e.phone = true;
  if (v.message.trim().length < 5) e.message = true;
  return e;
};

export default function ContactForm() {
  const c = site.contactSection;
  const { t } = useLang();
  const uid = useId();
  const [values, setValues] = useState<Values>({ name: "", phone: "", message: "" });
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [sent, setSent] = useState(false);
  const errors = validate(values);

  const show = (f: Field) => touched[f] && errors[f];

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched({ name: true, phone: true, message: true });
    if (Object.keys(errors).length) {
      const first = (["name", "phone", "message"] as Field[]).find((f) => errors[f]);
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const lines = [t(c.greeting), "", `*${t(c.fields.name)}:* ${values.name.trim()}`];
    if (values.phone.trim()) lines.push(`*${t(c.fields.phone).replace(/\s*\(.*\)/, "")}:* ${values.phone.trim()}`);
    lines.push("", values.message.trim());
    window.open(whatsappLink(site.contact.whatsapp, lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const input = (f: Field, multiline = false) => {
    const id = `${uid}-${f}`;
    const errId = `${id}-error`;
    const common = {
      id,
      name: f,
      value: values[f],
      placeholder: " ",
      "aria-invalid": show(f) ? true : undefined,
      "aria-describedby": show(f) ? errId : undefined,
      onChange: (ev: { target: { value: string } }) => setValues((s) => ({ ...s, [f]: ev.target.value })),
      onBlur: () => setTouched((s) => ({ ...s, [f]: true })),
      className: cn(
        "peer block w-full rounded-2xl border bg-surface px-5 pb-3 pt-7 text-fg outline-none transition-[border-color,box-shadow] duration-200",
        "focus:border-brand focus:ring-4 focus:ring-brand/10",
        show(f) ? "border-brand" : "border-line"
      ),
    };
    return (
      <div className="relative">
        {multiline ? (
          <textarea {...common} rows={5} className={cn(common.className, "resize-none")} />
        ) : (
          <input {...common} type={f === "phone" ? "tel" : "text"} autoComplete={f === "phone" ? "tel" : "name"} inputMode={f === "phone" ? "tel" : undefined} />
        )}
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-5 top-5 origin-left text-muted transition-transform duration-200 ease-out-expo peer-focus:-translate-y-3 peer-focus:scale-[0.8] peer-[:not(:placeholder-shown)]:-translate-y-3 peer-[:not(:placeholder-shown)]:scale-[0.8]"
        >
          <T v={c.fields[f]} />
          {f !== "phone" && <span aria-hidden="true" className="text-brand"> *</span>}
        </label>
        <AnimatePresence initial={false}>
          {show(f) && (
            <motion.p
              id={errId}
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-2 pl-2 text-sm text-brand dark:text-accent"
            >
              <T v={c.errors[f]} />
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-labelledby={`${uid}-title`}>
      <h3 id={`${uid}-title`} className="mb-2 font-display text-2xl font-medium tracking-tight">
        <T v={c.formTitle} />
      </h3>
      {input("name")}
      {input("phone")}
      {input("message", true)}
      <button type="submit" className={cn(btn.whatsapp, "group w-full")}>
        <Send className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        <T v={c.submit} />
      </button>
      <p aria-live="polite" className="min-h-6 text-center text-sm text-muted">
        {sent && <T v={c.sent} />}
      </p>
    </form>
  );
}
