"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, Controller, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Cake, Check, Gem, Baby, Heart, Briefcase, Sparkles, Flower, ImagePlus, Loader2, Mail, Pencil, X, Home, Building2, Trees, UtensilsCrossed, HelpCircle, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { formEndpoint, site } from "@/config/site";
import { PALETTES } from "@/components/home/ColourStory";

/* ───────── Options ───────── */
const CELEBRATIONS = [
  { v: "Birthday", icon: Cake }, { v: "Engagement", icon: Gem }, { v: "Wedding", icon: Heart },
  { v: "Baby shower", icon: Baby }, { v: "Bridal shower", icon: Flower }, { v: "Corporate event", icon: Briefcase },
  { v: "Other", icon: Sparkles },
] as const;
const VENUES = [
  { v: "Private home", icon: Home }, { v: "Function venue / hall", icon: Building2 }, { v: "Restaurant", icon: UtensilsCrossed },
  { v: "Park / outdoor space", icon: Trees }, { v: "Office", icon: Briefcase }, { v: "Not sure yet", icon: HelpCircle },
] as const;
const SETTINGS = [{ v: "Indoor", icon: Moon }, { v: "Outdoor", icon: Sun }, { v: "Not sure yet", icon: HelpCircle }] as const;
const SERVICES = ["Backdrops", "Balloon installations", "Real-touch florals", "Draping", "Complete styling", "Custom requirements"] as const;
const BUDGETS = ["$600 – $1,000", "$1,000 – $2,500", "$2,500 – $5,000", "$5,000+", "Not sure yet"] as const;

/* ───────── Schema ───────── */
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const schema = z
  .object({
    name: z.string().trim().min(2, "Please share your full name"),
    email: z.string().trim().email("Please enter a valid email address"),
    phone: z.string().trim().refine((v) => v.replace(/\D/g, "").length >= 8, "Please enter a valid phone number"),
    celebration: z.string().min(1, "Choose the type of celebration"),
    celebrationOther: z.string().trim().optional(),
    date: z.string().min(1, "Choose your preferred date").refine((v) => !v || new Date(v + "T00:00:00") >= today(), "Please choose a date from today onwards"),
    location: z.string().trim().min(2, "Where will it be? A suburb is perfect"),
    venue: z.string().min(1, "Choose a venue type"),
    setting: z.string().min(1, "Indoor, outdoor — or not sure yet?"),
    services: z.array(z.string()).min(1, "Select at least one styling element"),
    custom: z.string().trim().max(1500).optional(),
    budget: z.string().min(1, "Choose an estimated budget"),
    palette: z.string().trim().max(200).optional(),
    guests: z.string().trim().refine((v) => !v || /^\d{1,5}$/.test(v), "Numbers only, please").optional(),
    notes: z.string().trim().max(3000, "Please keep this under 3000 characters").optional(),
    links: z.string().trim().max(1500, "Please keep this under 1500 characters").optional(),
    website: z.string().max(0).optional(), // honeypot
  })
  .superRefine((d, ctx) => {
    if (d.celebration === "Other" && !d.celebrationOther) ctx.addIssue({ code: "custom", path: ["celebrationOther"], message: "Tell us what you're celebrating" });
    if (d.services.includes("Custom requirements") && !d.custom) ctx.addIssue({ code: "custom", path: ["custom"], message: "Describe your custom requirements" });
  });
type Data = z.infer<typeof schema>;

const STEPS: { title: string; label: string; fields: FieldPath<Data>[] }[] = [
  { title: "Let's begin with you.", label: "Your details", fields: ["name", "email", "phone"] },
  { title: "What are we celebrating?", label: "Celebration", fields: ["celebration", "celebrationOther"] },
  { title: "Where and when?", label: "Event details", fields: ["date", "location", "venue", "setting"] },
  { title: "Choose your styling.", label: "Styling", fields: ["services", "custom"] },
  { title: "Paint us the picture.", label: "Your vision", fields: ["budget", "palette", "guests", "notes"] },
  { title: "A final look.", label: "Review", fields: [] },
];

const DRAFT_KEY = "ed-booking-draft";
const empty: Data = { name: "", email: "", phone: "", celebration: "", celebrationOther: "", date: "", location: "", venue: "", setting: "", services: [], custom: "", budget: "", palette: "", guests: "", notes: "", links: "", website: "" };

/* ───────── Image compression for attachments ───────── */
async function compress(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const blob: Blob | null = await new Promise((r) => c.toBlob(r, "image/jpeg", 0.82));
    if (!blob || blob.size > file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch { return file; }
}

/* ───────── Small UI pieces ───────── */
function Field({ label, required, error, children, hint, id }: { label: string; required?: boolean; error?: string; children: React.ReactNode; hint?: string; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow flex items-center gap-1 !text-[0.62rem] text-cocoa">
        {label} {required && <span className="text-gold" aria-hidden>*</span>}
        {required && <span className="sr-only">(required)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-2 text-xs text-taupe">{hint}</p>}
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} role="alert" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 text-xs font-medium text-[#9b3d2f]">
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ChoiceCard({ selected, onClick, icon: Icon, label, multi, describedBy }: { selected: boolean; onClick: () => void; icon?: React.ElementType; label: string; multi?: boolean; describedBy?: string }) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      aria-describedby={describedBy}
      onClick={onClick}
      className={`sheen-border group relative flex min-h-[5.5rem] flex-col items-start justify-between gap-3 rounded-[14px] border p-4 text-left transition-all duration-500 ${
        selected ? "border-espresso bg-espresso text-cream shadow-[0_18px_40px_-20px_rgba(47,33,25,.7)]" : "border-espresso/15 bg-linen/60 hover:-translate-y-0.5 hover:border-espresso/40"
      }`}
    >
      {Icon && <Icon size={20} strokeWidth={1.25} className={selected ? "text-champagne" : "text-gold"} aria-hidden />}
      <span className="font-display text-[1.25rem] leading-tight">{label}</span>
      <span className={`absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full border transition-all ${selected ? "border-champagne bg-champagne text-ink" : "border-espresso/20"}`} aria-hidden>
        {selected && <Check size={12} strokeWidth={2.5} />}
      </span>
    </button>
  );
}

function RisingBalloons() {
  const cols = ["#2f2119", "#c4a57c", "#cfcbc6", "#f4ece1", "#a5845a"];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: 16 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute bottom-[-80px] rounded-full"
          style={{ left: `${(i * 61) % 100}%`, width: 26 + (i % 5) * 9, height: (26 + (i % 5) * 9) * 1.08, background: `radial-gradient(circle at 35% 30%, #fff8, ${cols[i % 5]} 50%, ${cols[i % 5]})`, boxShadow: "inset -4px -6px 10px rgba(0,0,0,.15)" }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: -900 - (i % 4) * 120, opacity: [0, 1, 1, 0], x: [0, (i % 2 ? 1 : -1) * 30, 0] }}
          transition={{ duration: 5 + (i % 5), delay: i * 0.18, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

/* ───────── Main form ───────── */
export default function BookingForm() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");
  const topRef = useRef<HTMLDivElement>(null);

  const { register, control, handleSubmit, trigger, watch, setValue, getValues, reset, formState: { errors } } = useForm<Data>({
    resolver: zodResolver(schema),
    defaultValues: empty,
    mode: "onTouched",
  });

  // restore draft + URL prefill
  useEffect(() => {
    let draft: Partial<Data> = {};
    try { draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}"); } catch {}
    const next = { ...empty, ...draft };
    const svc = params.get("service");
    const pal = params.get("palette");
    if (svc && (SERVICES as readonly string[]).includes(svc) && !next.services.includes(svc)) next.services = [...next.services, svc];
    if (pal) next.palette = pal;
    reset(next);
  }, [params, reset]);

  // persist draft
  useEffect(() => {
    const sub = watch((v) => { try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...v, website: "" })); } catch {} });
    return () => sub.unsubscribe();
  }, [watch]);

  const v = watch();
  const minDate = useMemo(() => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }, []);

  const scrollTop = () => {
    const el = topRef.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 110;
    if (window.__lenis) window.__lenis.scrollTo(y); else window.scrollTo({ top: y, behavior: "smooth" });
  };
  const goTo = (n: number) => { setDir(n > step ? 1 : -1); setStep(n); scrollTop(); };
  const next = async () => {
    const ok = await trigger(STEPS[step].fields, { shouldFocus: true });
    if (ok) goTo(step + 1);
  };

  const addFiles = async (list: FileList | null) => {
    setFileError("");
    if (!list) return;
    const incoming = Array.from(list).filter((f) => f.type.startsWith("image/"));
    if (incoming.length < list.length) setFileError("Only image files can be attached.");
    const room = site.forms.maxImages - files.length;
    if (incoming.length > room) setFileError(`You can attach up to ${site.forms.maxImages} images.`);
    const processed = await Promise.all(incoming.slice(0, Math.max(0, room)).map(compress));
    const tooBig = processed.filter((f) => f.size > 4 * 1024 * 1024);
    if (tooBig.length) setFileError("Each image must be under 4 MB.");
    setFiles((prev) => [...prev, ...processed.filter((f) => f.size <= 4 * 1024 * 1024)]);
  };

  const onSubmit = async (d: Data) => {
    if (d.website) { setStatus("sent"); return; } // bot
    setStatus("sending");
    setServerMsg("");
    const fd = new FormData();
    fd.append("access_key", site.forms.web3formsKey);
    fd.append("subject", `${site.forms.subject} — ${d.celebration === "Other" ? d.celebrationOther : d.celebration}, ${d.date}`);
    fd.append("from_name", "Events by Dunia website");
    fd.append("replyto", d.email);
    fd.append("Full name", d.name);
    fd.append("Email", d.email);
    fd.append("Phone", d.phone);
    fd.append("Celebration", d.celebration === "Other" ? `Other — ${d.celebrationOther}` : d.celebration);
    fd.append("Preferred date", new Date(d.date + "T00:00:00").toLocaleDateString("en-AU", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
    fd.append("Location / suburb", d.location);
    fd.append("Venue type", d.venue);
    fd.append("Indoor / outdoor", d.setting);
    fd.append("Styling requested", d.services.join(", "));
    if (d.custom) fd.append("Custom requirements", d.custom);
    fd.append("Estimated budget", d.budget);
    fd.append("Colour palette", d.palette || "—");
    fd.append("Number of guests", d.guests || "—");
    fd.append("Additional information", d.notes || "—");
    fd.append("Inspiration links", d.links || "—");
    if (site.forms.allowImageUploads) {
      fd.append("Inspiration images", files.length ? `${files.length} attached` : "None");
      files.forEach((f) => fd.append("attachment", f, f.name));
    }

    try {
      if (!site.forms.web3formsKey) throw new Error("The booking form isn't connected yet.");
      const res = await fetch(formEndpoint(), { method: "POST", body: fd, headers: { Accept: "application/json" } });
      const json = await res.json().catch(() => ({}));
      const ok = res.ok && json.success === true;
      if (!ok) throw new Error(json.message || `Request failed (${res.status})`);
      setStatus("sent");
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      scrollTop();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      setServerMsg(/failed to fetch|load failed|network/i.test(msg) ? "We couldn't reach our booking service — please check your connection." : msg || "Something went wrong.");
      setStatus("error");
    }
  };

  const mailtoFallback = useMemo(() => {
    const d = getValues();
    const body = [
      `Name: ${d.name}`, `Email: ${d.email}`, `Phone: ${d.phone}`,
      `Celebration: ${d.celebration}${d.celebrationOther ? " — " + d.celebrationOther : ""}`, `Date: ${d.date}`,
      `Location: ${d.location}`, `Venue: ${d.venue} (${d.setting})`, `Styling: ${d.services?.join(", ")}`,
      d.custom ? `Custom: ${d.custom}` : "", `Budget: ${d.budget}`, `Palette: ${d.palette}`, `Guests: ${d.guests}`, `Notes: ${d.notes}`, d.links ? `Inspiration: ${d.links}` : "",
    ].filter(Boolean).join("\n");
    return `mailto:${site.contact.email}?subject=${encodeURIComponent("Celebration enquiry")}&body=${encodeURIComponent(body)}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  /* ───────── Confirmation ───────── */
  if (status === "sent") {
    return (
      <div ref={topRef} className="relative overflow-hidden rounded-[28px] bg-espresso px-6 py-20 text-center text-cream md:px-16 md:py-28">
        <RisingBalloons />
        <div aria-hidden className="arch-lines absolute -bottom-1/2 left-1/2 h-full w-[140%] -translate-x-1/2 rounded-t-full text-champagne opacity-25" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="relative" role="status" aria-live="polite">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-[#e2cba7] to-gold text-ink"><Check size={26} strokeWidth={1.6} /></span>
          <p className="eyebrow mt-10 text-champagne">Enquiry received</p>
          <h2 className="display mt-6 text-[clamp(2.6rem,6vw,5rem)]">Thank you{v.name ? `, ${v.name.split(" ")[0]}` : ""}. <br /><em className="text-champagne">Let the planning begin.</em></h2>
          <p className="mx-auto mt-8 max-w-md text-[0.98rem] leading-[1.8] text-cream/70">
            Your celebration details are on their way to Dunia. She&apos;ll call you to talk everything through, then send an invoice to <span className="text-cream">{v.email}</span> to pay by bank transfer. No payment is needed now.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link href="/portfolio" className="btn btn-champagne">Browse the portfolio</Link>
            <a href={site.social.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost on-dark">Follow on Instagram</a>
          </div>
        </motion.div>
      </div>
    );
  }

  const selectedCelebration = v.celebration;

  return (
    <div ref={topRef} className="grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-16">
      {/* Progress */}
      <aside aria-label="Booking progress" className="lg:sticky lg:top-28 lg:self-start">
        <div className="mb-3 flex items-baseline justify-between lg:hidden">
          <span className="eyebrow text-gold">Step {step + 1} of {STEPS.length}</span>
          <span className="font-display text-lg italic text-cocoa">{STEPS[step].label}</span>
        </div>
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-espresso/10 lg:hidden">
          <motion.div className="h-full bg-gradient-to-r from-gold to-champagne" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
        </div>
        <ol className="relative hidden space-y-1 lg:block">
          <span aria-hidden className="absolute bottom-5 left-[1.05rem] top-5 w-px bg-espresso/10" />
          <motion.span aria-hidden className="absolute left-[1.05rem] top-5 w-px origin-top bg-gold" animate={{ height: `calc(${(step / (STEPS.length - 1)) * 100}% - ${(step / (STEPS.length - 1)) * 2.5}rem)` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
          {STEPS.map((s, i) => (
            <li key={s.label}>
              <button
                type="button"
                disabled={i > step}
                onClick={() => i < step && goTo(i)}
                aria-current={i === step ? "step" : undefined}
                className="relative flex w-full items-center gap-4 py-3 text-left disabled:cursor-default"
              >
                <span className={`relative z-10 grid h-[2.1rem] w-[2.1rem] place-items-center rounded-full border text-[0.7rem] font-semibold transition-all duration-500 ${i < step ? "border-gold bg-gold text-cream" : i === step ? "border-espresso bg-espresso text-cream" : "border-espresso/15 bg-cream text-taupe"}`}>
                  {i < step ? <Check size={14} /> : `0${i + 1}`}
                </span>
                <span className={`font-display text-xl transition-colors ${i === step ? "text-espresso" : i < step ? "text-cocoa" : "text-taupe/70"}`}>{s.label}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-8 hidden text-xs leading-relaxed text-taupe lg:block">Your progress is saved on this device, so you can come back any time.</p>
      </aside>

      {/* Steps */}
      <form onSubmit={(e) => { if (step < STEPS.length - 1) { e.preventDefault(); next(); return; } handleSubmit(onSubmit)(e); }} noValidate className="relative min-w-0 rounded-[28px] border border-espresso/10 bg-linen/70 p-6 shadow-[0_40px_90px_-50px_rgba(47,33,25,.45)] backdrop-blur md:p-12" aria-describedby="req-note">
        <p id="req-note" className="sr-only">Fields marked with an asterisk are required.</p>
        {/* honeypot */}
        <div className="absolute -left-[9999px]" aria-hidden><label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label></div>

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.fieldset
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -40 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0"
          >
            <legend className="mb-10">
              <span className="eyebrow text-gold">Step 0{step + 1} — {STEPS[step].label}</span>
              <span className="display mt-4 block text-[clamp(2.2rem,4.4vw,3.8rem)]">{STEPS[step].title}</span>
            </legend>

            {step === 0 && (
              <div className="grid gap-9">
                <Field id="name" label="Full name" required error={errors.name?.message}>
                  <input id="name" className="field" autoComplete="name" placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} {...register("name")} />
                </Field>
                <div className="grid gap-9 md:grid-cols-2">
                  <Field id="email" label="Email address" required error={errors.email?.message}>
                    <input id="email" type="email" inputMode="email" className="field" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} {...register("email")} />
                  </Field>
                  <Field id="phone" label="Phone number" required error={errors.phone?.message}>
                    <input id="phone" type="tel" inputMode="tel" className="field" autoComplete="tel" placeholder="04xx xxx xxx" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} {...register("phone")} />
                  </Field>
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <Controller
                  control={control}
                  name="celebration"
                  render={({ field }) => (
                    <div role="radiogroup" aria-label="Type of celebration" aria-required="true" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
                      {CELEBRATIONS.map((c) => (
                        <ChoiceCard key={c.v} label={c.v} icon={c.icon} selected={field.value === c.v} onClick={() => { field.onChange(c.v); }} describedBy={errors.celebration ? "celebration-err" : undefined} />
                      ))}
                    </div>
                  )}
                />
                {errors.celebration && <p id="celebration-err" role="alert" className="mt-4 text-xs font-medium text-[#9b3d2f]">{errors.celebration.message}</p>}
                <AnimatePresence>
                  {selectedCelebration === "Other" && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="pt-9">
                        <Field id="celebrationOther" label="What are you celebrating?" required error={errors.celebrationOther?.message}>
                          <input id="celebrationOther" className="field" placeholder="e.g. Gender reveal, anniversary, christening…" aria-invalid={!!errors.celebrationOther} {...register("celebrationOther")} />
                        </Field>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-10">
                <div className="grid gap-9 md:grid-cols-2">
                  <Field id="date" label="Preferred event date" required error={errors.date?.message}>
                    <input id="date" type="date" min={minDate} className="field" aria-invalid={!!errors.date} aria-describedby={errors.date ? "date-err" : undefined} {...register("date")} />
                  </Field>
                  <Field id="location" label="Event location or suburb" required error={errors.location?.message}>
                    <input id="location" className="field" autoComplete="address-level2" placeholder="e.g. Parramatta" aria-invalid={!!errors.location} aria-describedby={errors.location ? "location-err" : undefined} {...register("location")} />
                  </Field>
                </div>
                <div>
                  <p className="eyebrow mb-4 !text-[0.62rem] text-cocoa" id="venue-label">Venue type <span className="text-gold">*</span></p>
                  <Controller control={control} name="venue" render={({ field }) => (
                    <div role="radiogroup" aria-labelledby="venue-label" className="grid grid-cols-2 gap-3 md:grid-cols-3">
                      {VENUES.map((c) => <ChoiceCard key={c.v} label={c.v} icon={c.icon} selected={field.value === c.v} onClick={() => field.onChange(c.v)} />)}
                    </div>
                  )} />
                  {errors.venue && <p role="alert" className="mt-3 text-xs font-medium text-[#9b3d2f]">{errors.venue.message}</p>}
                </div>
                <div>
                  <p className="eyebrow mb-4 !text-[0.62rem] text-cocoa" id="setting-label">Indoor or outdoor <span className="text-gold">*</span></p>
                  <Controller control={control} name="setting" render={({ field }) => (
                    <div role="radiogroup" aria-labelledby="setting-label" className="grid grid-cols-3 gap-3">
                      {SETTINGS.map((c) => <ChoiceCard key={c.v} label={c.v} icon={c.icon} selected={field.value === c.v} onClick={() => field.onChange(c.v)} />)}
                    </div>
                  )} />
                  {errors.setting && <p role="alert" className="mt-3 text-xs font-medium text-[#9b3d2f]">{errors.setting.message}</p>}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <p className="mb-6 text-sm text-cocoa">Select everything you&apos;d love — you can choose more than one.</p>
                <Controller control={control} name="services" render={({ field }) => (
                  <div role="group" aria-label="Styling requirements" className="grid grid-cols-2 gap-3 md:grid-cols-3">
                    {SERVICES.map((s) => {
                      const on = field.value.includes(s);
                      return <ChoiceCard key={s} multi label={s} selected={on} onClick={() => field.onChange(on ? field.value.filter((x) => x !== s) : [...field.value, s])} />;
                    })}
                  </div>
                )} />
                {errors.services && <p role="alert" className="mt-4 text-xs font-medium text-[#9b3d2f]">{errors.services.message}</p>}
                <AnimatePresence>
                  {v.services?.includes("Custom requirements") && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="pt-9">
                        <Field id="custom" label="Describe your custom requirements" required error={errors.custom?.message}>
                          <textarea id="custom" rows={3} className="field resize-none !text-xl" placeholder="Neon signage, a personalised name sign, a themed cake table…" aria-invalid={!!errors.custom} {...register("custom")} />
                        </Field>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {step === 4 && (
              <div className="grid gap-10">
                <div className="grid gap-9 md:grid-cols-2">
                  <Field id="budget" label="Estimated budget" required hint={`Prices start from ${site.pricing.startingFrom}.`} error={errors.budget?.message}>
                    <select id="budget" className="field" aria-invalid={!!errors.budget} {...register("budget")}>
                      <option value="">Select a range</option>
                      {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </Field>
                  <Field id="guests" label="Number of guests" error={errors.guests?.message}>
                    <input id="guests" inputMode="numeric" className="field" placeholder="Approximate number" aria-invalid={!!errors.guests} {...register("guests")} />
                  </Field>
                </div>
                <div>
                  <Field id="palette" label="Preferred colour palette" hint="Type your own, or tap one of the studio's palettes." error={errors.palette?.message}>
                    <input id="palette" className="field" placeholder="e.g. Sage, ivory and gold" {...register("palette")} />
                  </Field>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {PALETTES.map((p) => (
                      <button key={p.name} type="button" onClick={() => setValue("palette", p.name, { shouldDirty: true })} className={`flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs transition-colors ${v.palette === p.name ? "border-espresso bg-espresso text-cream" : "border-espresso/15 hover:border-espresso/50"}`}>
                        <span className="flex -space-x-1.5">{p.swatches.slice(0, 3).map((c) => <span key={c} className="h-4 w-4 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.1)]" style={{ background: c }} />)}</span>
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>
                <Field id="notes" label="Additional information" error={errors.notes?.message}>
                  <textarea id="notes" rows={4} className="field resize-none !text-xl" placeholder="Theme, timing, names for signage, anything we should know…" {...register("notes")} />
                </Field>
                {site.forms.allowImageUploads ? (
                <div>
                  <p className="eyebrow mb-4 !text-[0.62rem] text-cocoa">Inspiration images <span className="normal-case tracking-normal text-taupe">(optional · up to {site.forms.maxImages})</span></p>
                  <label
                    className="sheen-border flex cursor-pointer flex-col items-center justify-center gap-3 rounded-[18px] border border-dashed border-espresso/25 bg-cream/60 px-6 py-9 text-center transition-colors hover:border-gold focus-within:border-gold"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
                  >
                    <ImagePlus size={26} strokeWidth={1.2} className="text-gold" aria-hidden />
                    <span className="font-display text-xl">Drop images here, or <span className="underline decoration-gold underline-offset-4">browse</span></span>
                    <span className="text-xs text-taupe">JPG, PNG or HEIC — resized automatically</span>
                    <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} disabled={files.length >= site.forms.maxImages} aria-label="Upload inspiration images" />
                  </label>
                  {fileError && <p role="alert" className="mt-3 text-xs font-medium text-[#9b3d2f]">{fileError}</p>}
                  {files.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-3">
                      {files.map((f, i) => (
                        <li key={i} className="relative">
                          <img src={URL.createObjectURL(f)} alt={`Inspiration ${i + 1}`} className="h-24 w-24 rounded-xl object-cover" />
                          <button type="button" onClick={() => setFiles(files.filter((_, k) => k !== i))} className="absolute -right-2 -top-2 grid h-7 w-7 place-items-center rounded-full bg-espresso text-cream" aria-label={`Remove image ${i + 1}`}><X size={13} /></button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                ) : (
                  <Field id="links" label="Inspiration links" hint="Pinterest boards, Instagram posts or any links you love. You can also share photos with Dunia when she calls." error={errors.links?.message}>
                    <textarea id="links" rows={2} className="field resize-none !text-xl" placeholder="Paste links here (optional)" {...register("links")} />
                  </Field>
                )}
              </div>
            )}

            {step === 5 && (
              <div className="space-y-4">
                <p className="rounded-[18px] border border-gold/30 bg-champagne/10 p-5 text-sm leading-relaxed text-cocoa">
                  <span className="font-semibold text-espresso">No payment is needed now.</span> Dunia will call you to talk through your celebration and confirm the details. Once everything is agreed, she&apos;ll send you an invoice to pay by bank transfer.
                </p>
                {[
                  { s: 0, rows: [["Name", v.name], ["Email", v.email], ["Phone", v.phone]] },
                  { s: 1, rows: [["Celebration", v.celebration === "Other" ? `Other — ${v.celebrationOther}` : v.celebration]] },
                  { s: 2, rows: [["Date", v.date ? new Date(v.date + "T00:00:00").toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" }) : ""], ["Location", v.location], ["Venue", v.venue], ["Setting", v.setting]] },
                  { s: 3, rows: [["Styling", v.services?.join(", ")], ...(v.custom ? [["Custom", v.custom]] : [])] },
                  { s: 4, rows: [["Budget", v.budget], ["Palette", v.palette || "—"], ["Guests", v.guests || "—"], ["Notes", v.notes || "—"], site.forms.allowImageUploads ? ["Images", files.length ? `${files.length} attached` : "None"] : ["Inspiration", v.links || "—"]] },
                ].map((g) => (
                  <div key={g.s} className="rounded-[18px] border border-espresso/10 bg-cream/60 p-5 md:p-6">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="eyebrow text-gold">{STEPS[g.s].label}</span>
                      <button type="button" onClick={() => goTo(g.s)} className="eyebrow inline-flex items-center gap-1.5 !text-[0.6rem] text-cocoa hover:text-espresso" aria-label={`Edit ${STEPS[g.s].label}`}>
                        <Pencil size={11} aria-hidden /> Edit
                      </button>
                    </div>
                    <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[8rem_1fr]">
                      {g.rows.map(([k, val]) => (
                        <div key={k} className="contents">
                          <dt className="text-xs uppercase tracking-[0.14em] text-taupe">{k}</dt>
                          <dd className="break-words font-display text-lg leading-snug">{val}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
                {files.length > 0 && (
                  <div className="flex gap-3">{files.map((f, i) => <img key={i} src={URL.createObjectURL(f)} alt={`Inspiration ${i + 1}`} className="h-16 w-16 rounded-lg object-cover" />)}</div>
                )}
                {status === "error" && (
                  <div role="alert" className="rounded-[18px] border border-[#9b3d2f]/30 bg-[#9b3d2f]/5 p-5 text-sm leading-relaxed text-[#6d2a20]">
                    <p className="font-semibold">We couldn&apos;t send your enquiry just now.</p>
                    <p className="mt-1 opacity-80">{serverMsg}</p>
                    <p className="mt-3">Please try again, or <a href={mailtoFallback} className="inline-flex items-center gap-1 underline underline-offset-4"><Mail size={13} aria-hidden /> email your details directly</a>.</p>
                  </div>
                )}
              </div>
            )}
          </motion.fieldset>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between gap-4 border-t border-espresso/10 pt-8">
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} className="eyebrow inline-flex items-center gap-2 text-cocoa transition-colors hover:text-espresso">
              <ArrowLeft size={14} aria-hidden /> Back
            </button>
          ) : <span />}
          {step < STEPS.length - 1 ? (
            <button key="continue" type="button" onClick={next} className="btn btn-solid" data-cursor="Next">
              Continue <ArrowRight size={14} aria-hidden />
            </button>
          ) : (
            <button key="submit" type="submit" disabled={status === "sending"} className="btn btn-champagne disabled:opacity-70" data-cursor="Send">
              {status === "sending" ? <><Loader2 size={14} className="animate-spin" aria-hidden /> Sending…</> : <>Submit enquiry <ArrowRight size={14} aria-hidden /></>}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
