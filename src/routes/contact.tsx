import { createFileRoute, Link } from "@tanstack/react-router";
import { CONTACT_EMAIL } from "@/lib/coachs-form";
import { COACHS_FONTS_URL, SITE_URL } from "@/lib/site";
import coachsCss from "@/styles/coachs.css?url";
import pagesCss from "@/styles/pages-coachs.css?url";

const title = "Contact — Jetassiste";
const shareDescription = "Une question, un projet ? Écris-moi et je te réponds sous 1 jour ouvré.";
const pageUrl = `${SITE_URL}/contact`;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      {
        name: "description",
        content:
          "Contacte Jetassiste pour discuter de tes besoins en opérations, automatisation et IA. Réponse sous 1 jour ouvré.",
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
  component: ContactPage,
});

const infos = [
  {
    tag: "Email",
    title: "Écris-moi directement",
    text: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    action: "Envoyer un message",
    internal: false,
  },
  {
    tag: "Audit",
    title: "Recevoir un audit personnalisé",
    text: "Réponds à quelques questions pour recevoir une analyse adaptée à ton activité.",
    href: "/audit",
    action: "Démarrer l'audit",
    internal: true,
  },
] as const;

function ContactPage() {
  return (
    <div className="coachs-page sub-page">
      <header>
        <div className="wrap">
          <Link className="logo" to="/">
            Jetassiste
          </Link>
          <nav>
            <Link className="lk" to="/">
              ACCUEIL
            </Link>
            <Link className="lk on" to="/contact">
              CONTACT
            </Link>
            <Link className="btn" to="/audit">
              AUDIT GRATUIT
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="narrow center-block">
            <p className="sur">Contact</p>
            <h1>Discutons de tes besoins.</h1>
            <p className="lead douce">
              Une question, un projet, une envie de simplifier ton quotidien ? Écris-moi directement
              et je te réponds sous 1 jour ouvré.
            </p>
          </div>
        </section>

        <section className="tight">
          <div className="narrow cards2">
            {infos.map((info) => (
              <article key={info.title} className="card lg sticker">
                <span className="pill mono yellow">{info.tag}</span>
                <h2 className="fs26">{info.title}</h2>
                <p className="douce">{info.text}</p>
                {info.internal ? (
                  <Link to="/audit" className="btn push self-start">
                    {info.action}
                  </Link>
                ) : (
                  <a href={info.href} className="btn main push self-start">
                    {info.action}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="alt">
          <div className="narrow center-block">
            <p className="quote">
              « Chaque conversation commence par une écoute. Décris-moi ton fonctionnement actuel,
              je te réponds avec des pistes concrètes. »
            </p>
            <p className="mono douce">Réponse sous 1 jour ouvré · 100% confidentiel</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="about-col">
            <span className="footer-logo">Jetassiste</span>
            <p>
              Consultante en opérations IA et automatisation pour entrepreneurs, coachs et
              consultants.
            </p>
          </div>
          <div>
            <p className="mono">Liens utiles</p>
            <ul>
              <li>
                <Link to="/">Accueil</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/audit">Audit gratuit</Link>
              </li>
              <li>
                <Link to="/mentions-legales">Mentions légales</Link>
              </li>
            </ul>
          </div>
          <p className="legal-line">© {new Date().getFullYear()} Jetassiste</p>
        </div>
      </footer>
    </div>
  );
}
