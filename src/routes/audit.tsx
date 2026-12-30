import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitAudit, type AuditInput } from "@/lib/audit.functions";
import { CONTACT_EMAIL } from "@/lib/coachs-form";
import { COACHS_FONTS_URL, SITE_URL } from "@/lib/site";
import coachsCss from "@/styles/coachs.css?url";
import pagesCss from "@/styles/pages-coachs.css?url";

const title = "Audit gratuit — Jetassiste";
const shareDescription = "Transforme ton activité en système. Audit personnalisé, sans engagement.";
const pageUrl = `${SITE_URL}/audit`;

export const Route = createFileRoute("/audit")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content:
          "Réponds à quelques questions et reçois une analyse personnalisée des tâches que tu pourrais simplifier ou automatiser dans ton activité.",
      },
      { property: "og:title", content: title },
      { property: "og:type", content: "website" },
      { property: "og:description", content: shareDescription },
      { property: "og:url", content: pageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: shareDescription },
    ],
    links: [
      { rel: "canonical", href: pageUrl },
      { rel: "stylesheet", href: coachsCss },
      { rel: "stylesheet", href: pagesCss },
      { rel: "stylesheet", href: COACHS_FONTS_URL },
    ],
  }),
  component: AuditPage,
});

const BOOKING_URL = "https://cal.com/aina261/30min";

const TASKS = [
  "Gestion administrative",
  "Suivi clients",
  "Relances de paiement",
  "Création de contenu",
  "Réseaux sociaux",
  "Emails",
  "Prospection",
  "Facturation",
  "Reporting",
  "Autre",
];

const TOOLS = [
  "Google Sheets",
  "Notion",
  "ClickUp",
  "Stripe",
  "Agenda en ligne",
  "Go High Level",
  "Airtable",
  "Make",
  "Autre",
];

const PRIORITIES: AuditInput["priority"][] = [
  "Gagner du temps",
  "Réduire les tâches répétitives",
  "Mieux suivre mes clients",
  "Produire plus de contenu",
  "Structurer mon activité",
  "Automatiser certains processus",
];

const CLIENTS: { value: AuditInput["clientsPerMonth"]; label: string }[] = [
  { value: "<10", label: "Moins de 10" },
  { value: "10-30", label: "Entre 10 et 30" },
  { value: "30-100", label: "Entre 30 et 100" },
  { value: ">100", label: "Plus de 100" },
];

type FormState = {
  fullName: string;
  email: string;
  company: string;
  website: string;
  profession: string;
  clientsPerMonth: AuditInput["clientsPerMonth"] | "";
  timeConsumingTasks: string[];
  tools: string[];
  priority: AuditInput["priority"] | "";
  context: string;
};

const initial: FormState = {
  fullName: "",
  email: "",
  company: "",
  website: "",
  profession: "",
  clientsPerMonth: "",
  timeConsumingTasks: [],
  tools: [],
  priority: "",
  context: "",
};

const STEPS = 4;

function AuditPage() {
  const submit = useServerFn(submitAudit);
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormState>(initial);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const update = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setData((d) => ({ ...d, [k]: v }));

  const toggle = (key: "timeConsumingTasks" | "tools", value: string) => {
    setData((d) => {
      const arr = d[key];
      return {
        ...d,
        [key]: arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value],
      };
    });
  };

  const canNext = (() => {
    if (step === 1)
      return (
        data.fullName.trim().length >= 2 &&
        /.+@.+\..+/.test(data.email) &&
        data.company.trim().length > 0
      );
    if (step === 2)
      return data.profession.trim().length > 0 && data.clientsPerMonth !== "";
    if (step === 3) return data.timeConsumingTasks.length > 0;
    if (step === 4) return data.priority !== "" && data.context.trim().length > 0;
    return false;
  })();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!canNext) return;
    setSubmitting(true);
    setError(null);
    try {
      await submit({
        data: {
          fullName: data.fullName.trim(),
          email: data.email.trim(),
          company: data.company.trim(),
          website: data.website.trim(),
          profession: data.profession.trim(),
          clientsPerMonth: data.clientsPerMonth as AuditInput["clientsPerMonth"],
          timeConsumingTasks: data.timeConsumingTasks,
          tools: data.tools,
          priority: data.priority as AuditInput["priority"],
          context: data.context.trim(),
        },
      });
      setDone(true);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'envoi. Merci de réessayer.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="coachs-page sub-page">
        <main>
          <section>
            <div className="narrow center-block animate-reveal">
              <span className="pill mono yellow">Demande reçue</span>
              <h1>Merci pour ta demande.</h1>
              <p className="lead douce">
                Ton activité semble présenter plusieurs opportunités d'optimisation et
                d'automatisation.
              </p>
              <p className="lead douce">
                Afin que nous puissions échanger sur ta situation et identifier les actions
                prioritaires, je t'invite à réserver un rendez-vous.
              </p>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn main mt32"
              >
                Réserver mon rendez-vous
              </a>
              <p className="small mt32">
                <Link to="/">Retour à l'accueil</Link>
              </p>
            </div>
          </section>
        </main>
        <PageFooter />
      </div>
    );
  }

  return (
    <div className="coachs-page sub-page">
      <header>
        <div className="wrap">
          <Link className="logo" to="/">
            Jetassiste
          </Link>
          <span className="mono douce">
            Étape {step} / {STEPS}
          </span>
        </div>
      </header>
      <div className="steps-bar">
        <div style={{ width: `${(step / STEPS) * 100}%` }} />
      </div>

      <main>
        <section>
          <div className="form-wrap">
            <div className="head center-block">
              <h1>Découvre ce que tu pourrais automatiser dans ton activité</h1>
              <p className="douce">
                Réponds à quelques questions rapides (3 minutes) et reçois une analyse personnalisée
                des tâches qui pourraient être simplifiées ou automatisées dans ton entreprise.
              </p>
            </div>

            <form onSubmit={onSubmit} noValidate>
              {step === 1 && (
                <section className="animate-reveal">
                  <Field label="Nom complet" required>
                    <input
                      type="text"
                      required
                      value={data.fullName}
                      onChange={(e) => update("fullName", e.target.value)}
                    />
                  </Field>
                  <Field label="Email" required>
                    <input
                      type="email"
                      required
                      value={data.email}
                      onChange={(e) => update("email", e.target.value)}
                    />
                  </Field>
                  <Field label="Entreprise" required>
                    <input
                      type="text"
                      required
                      value={data.company}
                      onChange={(e) => update("company", e.target.value)}
                    />
                  </Field>
                  <Field label="Site internet (facultatif)">
                    <input
                      type="url"
                      placeholder="https://"
                      value={data.website}
                      onChange={(e) => update("website", e.target.value)}
                    />
                  </Field>
                </section>
              )}

              {step === 2 && (
                <section className="animate-reveal">
                  <Field label="Quel est ton métier ?" required>
                    <input
                      type="text"
                      required
                      placeholder="Coach business, coach de vie, coach sportif…"
                      value={data.profession}
                      onChange={(e) => update("profession", e.target.value)}
                    />
                  </Field>
                  <Field label="Combien de clients accompagnes-tu chaque mois ?" required>
                    <div className="checks">
                      {CLIENTS.map((c) => (
                        <RadioCard
                          key={c.value}
                          name="clients"
                          value={c.value}
                          label={c.label}
                          checked={data.clientsPerMonth === c.value}
                          onChange={() => update("clientsPerMonth", c.value)}
                        />
                      ))}
                    </div>
                  </Field>
                </section>
              )}

              {step === 3 && (
                <section className="animate-reveal">
                  <Field
                    label="Quelles tâches te prennent le plus de temps ?"
                    hint="Plusieurs choix possibles"
                    required
                  >
                    <div className="checks">
                      {TASKS.map((t) => (
                        <CheckboxCard
                          key={t}
                          label={t}
                          checked={data.timeConsumingTasks.includes(t)}
                          onChange={() => toggle("timeConsumingTasks", t)}
                        />
                      ))}
                    </div>
                  </Field>
                  <Field
                    label="Quels outils utilises-tu actuellement ?"
                    hint="Plusieurs choix possibles"
                  >
                    <div className="checks">
                      {TOOLS.map((t) => (
                        <CheckboxCard
                          key={t}
                          label={t}
                          checked={data.tools.includes(t)}
                          onChange={() => toggle("tools", t)}
                        />
                      ))}
                    </div>
                  </Field>
                </section>
              )}

              {step === 4 && (
                <section className="animate-reveal">
                  <Field label="Quelle est ta priorité aujourd'hui ?" required>
                    <div className="checks one">
                      {PRIORITIES.map((p) => (
                        <RadioCard
                          key={p}
                          name="priority"
                          value={p}
                          label={p}
                          checked={data.priority === p}
                          onChange={() => update("priority", p)}
                        />
                      ))}
                    </div>
                  </Field>
                  <Field
                    label="Décris brièvement ton fonctionnement actuel et les difficultés que tu rencontres."
                    required
                  >
                    <textarea
                      required
                      rows={6}
                      value={data.context}
                      onChange={(e) => update("context", e.target.value)}
                    />
                  </Field>
                </section>
              )}

              {error && <p className="form-error">{error}</p>}

              <div className="actions">
                {step > 1 ? (
                  <button type="button" onClick={() => setStep((s) => s - 1)} className="btn">
                    ← Précédent
                  </button>
                ) : (
                  <Link to="/" className="btn">
                    ← Retour
                  </Link>
                )}

                {step < STEPS ? (
                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={() => setStep((s) => s + 1)}
                    className="btn j"
                  >
                    Continuer →
                  </button>
                ) : (
                  <button type="submit" disabled={!canNext || submitting} className="btn main">
                    {submitting ? "Envoi en cours…" : "Recevoir mon analyse personnalisée"}
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}

function PageFooter() {
  return (
    <footer>
      <div className="wrap">
        <span className="footer-logo">Jetassiste</span>
        <span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> ·{" "}
          <Link to="/mentions-legales">Mentions légales</Link>
        </span>
      </div>
    </footer>
  );
}

function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label>
      <span>
        {label}
        {required && <span className="req">*</span>}
      </span>
      {hint && <span className="hint">{hint}</span>}
      {children}
    </label>
  );
}

function RadioCard({
  name,
  value,
  label,
  checked,
  onChange,
}: {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className={checked ? "on" : undefined}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}

function CheckboxCard({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className={checked ? "on" : undefined}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}
