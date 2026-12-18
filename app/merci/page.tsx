import type { Metadata } from "next";
import { BoutonsAgenda, BoutonWhatsApp, TitreMerci } from "@/components/Merci";
import { CompteARebours } from "@/components/CompteARebours";
import { VideoPresentation } from "@/components/VideoPresentation";
import { WistiaVideo } from "@/components/WistiaVideo";
import { Footer } from "@/components/Footer";
import { publicFileExists } from "@/lib/assets";
import { POSTER_MERCI, VIDEO_MERCI, WHATSAPP_URL, WISTIA_MERCI } from "@/content/evenement";
import styles from "./merci.module.css";

export const metadata: Metadata = {
  title: "Ta place est réservée · Live boudoir avec Benjamin · 9 et 10 janvier",
  robots: { index: false, follow: false },
};

// Page merci, volontairement simple : vidéo, groupe WhatsApp (la priorité), petite note sur le cadeau,
// programme, puis agenda et compte à rebours. Un seul bouton WhatsApp, juste sous la vidéo.

// Janvier 2027 : reprend ce que Benjamin dit dans la vidéo de validation.
const AVANTAGES_GROUPE = [
  "Le lien du live, c'est là que je l'envoie",
  "Les rappels juste avant chaque soirée",
  "Des petits bonus d'ici le 9 janvier",
];

export default function MerciPage() {
  const video = publicFileExists(VIDEO_MERCI) ? VIDEO_MERCI : undefined;
  const poster = publicFileExists(POSTER_MERCI) ? POSTER_MERCI : undefined;

  return (
    <>
      <a href="#whatsapp" className={styles.bandeau}>
        <span className="pulse" aria-hidden="true" />
        <b>Ne ferme pas cette page.</b>
        <span className={styles.bandeauSuite}>1 dernière étape</span>
        <span aria-hidden="true">↓</span>
      </a>

      <main className={styles.page}>
        <header className={`conteneur ${styles.entete}`}>
          <span className="surtitre">Inscription confirmée</span>
          <p className={styles.felicitations}>Félicitations, je suis ravi de te compter parmi nous.</p>
          <TitreMerci />
          {/* Vidéo Wistia (WISTIA_MERCI) ou, à défaut, /public/benjamin-merci.mp4 ; sinon, pas de bloc. */}
          {(WISTIA_MERCI || video) && (
            <div className={styles.video}>
              {WISTIA_MERCI ? (
                <WistiaVideo mediaId={WISTIA_MERCI} titre="Un mot de Benjamin" />
              ) : (
                <VideoPresentation src={video} poster={poster} duree="30 s" aFournir="" />
              )}
            </div>
          )}
          <div id="whatsapp" className={styles.ctaVideo}>
            <span className={`surtitre ${styles.obligatoire}`}>
              <span className="pulse" aria-hidden="true" />
              Obligatoire
            </span>
            <BoutonWhatsApp url={WHATSAPP_URL} />
            <ul className={styles.avantages}>
              {AVANTAGES_GROUPE.map((a) => (
                <li key={a}>
                  <span className={styles.coche} aria-hidden="true">✓</span>
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.noteCadeau}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="8" width="18" height="4" rx="1" />
              <path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
              <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
            </svg>
            <span>
              Une petite surprise t&apos;arrive aussi par email dans quelques minutes. Pas reçue ? Regarde dans
              Promotions ou dans tes spams, et glisse-la dans ta boîte principale.
            </span>
          </p>
        </header>

        <section className={styles.programme}>
          <div className="conteneur">
            <div className="entete-section">
              <span className="surtitre">Ce qui t&apos;attend</span>
              <h2>
                2 soirées, <em>en direct</em>
              </h2>
              <p>Sois là aux deux : le programme est réparti sur les deux soirées.</p>
            </div>
            <div className={styles.soirees}>
              <article className={styles.soiree}>
                <span className={styles.soireeTag}>Soirée 1 · Sam. 9 janv. · 20h</span>
                <h3>Poser les fondations</h3>
                <p>La méthode, ton offre et tes prix.</p>
              </article>
              <article className={styles.soiree}>
                <span className={styles.soireeTag}>Soirée 2 · Dim. 10 janv. · 20h</span>
                <h3>Aller chercher tes clientes</h3>
                <p>Ton contenu, et comment vendre tes séances.</p>
              </article>
            </div>
            <p className={styles.jusquauBout}>
              Reste jusqu&apos;au bout, les deux soirs : surprises et annonces réservées aux présents.
            </p>
            <div className={styles.questions}>
              <span className="surtitre">D&apos;ici là</span>
              <h3>Note tes questions</h3>
              <p>
                Je suis sûr que tu en as des tonnes. Écris-les dès maintenant : pendant le live, je fais des
                questions-réponses en direct.
              </p>
            </div>
          </div>
        </section>

        <section className={`conteneur ${styles.agendaSection}`}>
          <h2>Note les deux soirées dans ton agenda</h2>
          <BoutonsAgenda />
          <div className={styles.reboursCarte}>
            <p className={styles.reboursTitre}>La première soirée commence dans</p>
            <CompteARebours variante="blocs" />
            <p className={styles.reboursDates}>Samedi 9 & dimanche 10 janvier · 20h · en ligne</p>
          </div>
          <p className={styles.signature}>À samedi, 20h. Benjamin</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
