import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  formats,
  packages,
  sessionTypes,
  site,
  waLink,
  type FormatId,
  type PackageId,
  type SessionType,
} from "../data";
import { ArrowRight, ArrowUpRight, WhatsApp } from "./Icons";
import { WhatsAppLink } from "./WhatsAppButton";
import { Reveal, SplitLines } from "./Reveal";
import { SectionMeta } from "./SectionMeta";

export type EnquirySeed = {
  format?: FormatId;
  pkg?: PackageId;
  nonce: number;
};

const STEPS = ["Format", "Package", "Details", "Review"] as const;

const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
const MIN_DATE = today.toISOString().slice(0, 10);

const prettyDate = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";

type EnquiryProps = { seed: EnquirySeed | null };

export function Enquiry({ seed }: EnquiryProps) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(1);
  const [format, setFormat] = useState<FormatId | null>(null);
  const [pkg, setPkg] = useState<PackageId | null>(null);
  const [session, setSession] = useState<SessionType | null>(null);
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!seed) return;
    if (seed.format) setFormat(seed.format);
    if (seed.pkg) setPkg(seed.pkg);
    setStep(seed.format && seed.pkg ? 3 : seed.format ? 2 : 1);
    setError("");
    setSent(false);
  }, [seed]);

  const selectedPackage = packages.find((p) => p.id === pkg) ?? null;

  const message = useMemo(() => {
    const lines = [
      "New photography enquiry — Pixel Bees",
      "",
      `Photography format: ${format ?? "—"}`,
      `Package: ${selectedPackage ? `${selectedPackage.name} — ${selectedPackage.tier}` : "—"}`,
      `Session: ${session ?? "—"}`,
      `Preferred date: ${prettyDate(date)}`,
      `Additional requirements: ${notes.trim() || "—"}`,
      "",
      "Sent from the Pixel Bees website.",
    ];
    return lines.join("\n");
  }, [format, selectedPackage, session, date, notes]);

  const waHref = waLink(message);

  const next = () => {
    if (step === 1 && !format) {
      setError("Choose a photography format to continue.");
      return;
    }
    if (step === 2 && !pkg) {
      setError("Select the experience you have in mind.");
      return;
    }
    if (step === 3) {
      if (!session) {
        setError("Choose a half-day or full-day session.");
        return;
      }
      if (!date) {
        setError("Add your preferred date so we can check availability.");
        return;
      }
      if (date < MIN_DATE) {
        setError("Please choose today or a future date.");
        return;
      }
    }
    setError("");
    setStep((s) => Math.min(4, s + 1));
  };

  const back = () => {
    setError("");
    setStep((s) => Math.max(1, s - 1));
  };

  const jumpTo = (target: number) => {
    if (target < step) {
      setError("");
      setStep(target);
    }
  };

  const stepTransition = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, x: 24 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
      };

  return (
    <section id="enquire" className="enquiry section section--dark" aria-labelledby="enquiry-title">
      <div className="shell">
        <div className="enquiry__grid">
          <div className="enquiry__intro">
            <Reveal>
              <SectionMeta index="05" label="Enquiry Portal" light />
            </Reveal>

            <h2 id="enquiry-title" className="display enquiry__title">
              <SplitLines inView lines={[<>Begin your</>, <em>story.</em>]} />
            </h2>

            <Reveal delay={0.1}>
              <p className="enquiry__lead">
                Tell us a little about the story you want to keep. Four short steps,
                then a direct conversation on WhatsApp — no automated booking, no
                payment.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="enquiry__meta">
                <li>
                  <span>01</span> Four considered steps
                </li>
                <li>
                  <span>02</span> About two minutes
                </li>
                <li>
                  <span>03</span> Sent straight to the studio
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="enquiry__direct">
                <span>Prefer to speak first?</span>
                <WhatsAppLink
                  className="enquiry__direct-link"
                  message="Hello Pixel Bees, I'd like to talk about a photography commission before starting an enquiry."
                >
                  Message the studio
                  <ArrowUpRight className="enquiry__direct-icon" />
                </WhatsAppLink>
                <p>{site.hours}</p>
              </div>
            </Reveal>
          </div>

          <Reveal className="enquiry__panel-wrap" delay={0.1}>
            <div className="wizard">
              <div className="wizard__top">
                <ol className="wizard__progress" aria-label="Enquiry progress">
                  {STEPS.map((label, i) => {
                    const n = i + 1;
                    const state = n === step ? "is-current" : n < step ? "is-done" : "";
                    return (
                      <li key={label} className={`wizard__progress-item ${state}`}>
                        <button
                          type="button"
                          onClick={() => jumpTo(n)}
                          disabled={n >= step}
                          aria-current={n === step ? "step" : undefined}
                        >
                          <span className="wizard__progress-num">{String(n).padStart(2, "0")}</span>
                          <span className="wizard__progress-label">{label}</span>
                          <span className="wizard__progress-line" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <span className="wizard__stepcount">
                  {String(step).padStart(2, "0")} <i>/</i> 04
                </span>
              </div>

              <p className="sr-only" aria-live="polite">
                Step {step} of 4: {STEPS[step - 1]}
              </p>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={step} className="wizard__step" {...stepTransition} transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}>
                  {step === 1 && (
                    <fieldset className="field">
                      <legend className="wizard__legend">Photography format</legend>
                      <p className="wizard__hint">What kind of story are we telling?</p>
                      <div className="choice-grid">
                        {formats.map((f, i) => (
                          <button
                            key={f.id}
                            type="button"
                            className={`choice ${format === f.id ? "is-selected" : ""}`}
                            aria-pressed={format === f.id}
                            onClick={() => {
                              setFormat(f.id);
                              setError("");
                            }}
                          >
                            <span className="choice__num">{String(i + 1).padStart(2, "0")}</span>
                            <span className="choice__body">
                              <span className="choice__name">{f.id}</span>
                              <span className="choice__blurb">{f.blurb}</span>
                            </span>
                            <span className="choice__mark" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 2 && (
                    <fieldset className="field">
                      <legend className="wizard__legend">Select a package</legend>
                      <p className="wizard__hint">A starting point — every commission is tailored.</p>
                      <div className="packchoice-list">
                        {packages.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            className={`packchoice ${pkg === p.id ? "is-selected" : ""}`}
                            aria-pressed={pkg === p.id}
                            onClick={() => {
                              setPkg(p.id);
                              setError("");
                            }}
                          >
                            <span className="packchoice__index">{p.index}</span>
                            <span className="packchoice__body">
                              <span className="packchoice__name">
                                {p.name}
                                {p.tag && <em className="packchoice__tag">{p.tag}</em>}
                              </span>
                              <span className="packchoice__meta">
                                {p.tier} · {p.focus}
                              </span>
                            </span>
                            <span className="packchoice__price">On request</span>
                            <span className="choice__mark" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  )}

                  {step === 3 && (
                    <div className="field">
                      <h3 className="wizard__legend">Session details</h3>
                      <p className="wizard__hint">A few practical notes before we speak.</p>

                      <fieldset className="field field--sub">
                        <legend className="wizard__label">Session length</legend>
                        <div className="segment">
                          {sessionTypes.map((type) => (
                            <button
                              key={type}
                              type="button"
                              className={`segment__btn ${session === type ? "is-active" : ""}`}
                              aria-pressed={session === type}
                              onClick={() => {
                                setSession(type);
                                setError("");
                              }}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </fieldset>

                      <div className="field field--sub">
                        <label className="wizard__label" htmlFor="preferred-date">
                          Preferred date <span aria-hidden="true">*</span>
                        </label>
                        <input
                          id="preferred-date"
                          className="input"
                          type="date"
                          min={MIN_DATE}
                          value={date}
                          onChange={(e) => {
                            setDate(e.target.value);
                            setError("");
                          }}
                          required
                        />
                      </div>

                      <div className="field field--sub">
                        <label className="wizard__label" htmlFor="enquiry-notes">
                          Additional requirements <span className="wizard__optional">(optional)</span>
                        </label>
                        <textarea
                          id="enquiry-notes"
                          className="input input--area"
                          rows={4}
                          maxLength={700}
                          placeholder="Location, guest count, mood references, or anything we should know…"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                        />
                        <span className="input__counter">{notes.length} / 700</span>
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="review">
                      <h3 className="wizard__legend">Review your enquiry</h3>
                      <p className="wizard__hint">One look before it opens in WhatsApp.</p>

                      <dl className="review__list">
                        <ReviewRow label="Photography format" value={format ?? "—"} onEdit={() => setStep(1)} />
                        <ReviewRow
                          label="Package"
                          value={selectedPackage ? `${selectedPackage.name} — ${selectedPackage.tier}` : "—"}
                          onEdit={() => setStep(2)}
                        />
                        <ReviewRow label="Session" value={session ?? "—"} onEdit={() => setStep(3)} />
                        <ReviewRow label="Preferred date" value={prettyDate(date)} onEdit={() => setStep(3)} />
                        <ReviewRow
                          label="Requirements"
                          value={notes.trim() || "None shared"}
                          onEdit={() => setStep(3)}
                        />
                      </dl>

                      <div className="review__note">
                        <WhatsApp className="review__note-icon" />
                        <p>
                          This opens WhatsApp with your enquiry already written out.
                          Nothing is submitted through this website and no payment is
                          requested online.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="wizard__error" role="alert" aria-live="assertive">
                {error && <p>{error}</p>}
              </div>

              <div className="wizard__actions">
                {step > 1 ? (
                  <button type="button" className="wizard__back" onClick={back}>
                    Back
                  </button>
                ) : (
                  <span className="wizard__time">≈ 2 min · no payment</span>
                )}

                {step < 4 ? (
                  <button type="button" className="wizard__next" onClick={next}>
                    Continue
                    <ArrowRight className="wizard__next-icon" />
                  </button>
                ) : waHref ? (
                  <a
                    className="wizard__send"
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSent(true)}
                  >
                    <WhatsApp className="wizard__send-icon" />
                    Send via WhatsApp
                  </a>
                ) : (
                  <button type="button" className="wizard__send" disabled>
                    <WhatsApp className="wizard__send-icon" />
                    WhatsApp coming soon
                  </button>
                )}
              </div>

              {step === 4 && sent && waHref && (
                <div className="wizard__sent" role="status">
                  <p>Your enquiry is ready in WhatsApp.</p>
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    Didn&apos;t open? Tap here.
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ReviewRow({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="review__row">
      <dt>{label}</dt>
      <dd>
        <span>{value}</span>
        <button type="button" className="review__edit" onClick={onEdit} aria-label={`Edit ${label.toLowerCase()}`}>
          Edit
        </button>
      </dd>
    </div>
  );
}
