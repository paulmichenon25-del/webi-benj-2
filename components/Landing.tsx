import { BoutonInscription, InscriptionProvider } from "@/components/Inscription";
import { CtaMobile } from "@/components/CtaMobile";
import { Portrait } from "@/components/Portrait";
import { Footer } from "@/components/Footer";
import { VideoPresentation } from "@/components/VideoPresentation";
import { WistiaVideo } from "@/components/WistiaVideo";
import { CompteARebours } from "@/components/CompteARebours";
import {
  CADEAU_INSCRIPTION,
  CADEAU_LIVE,
  POSTER_PRESENTATION,
  VIDEO_PRESENTATION,
  WISTIA_PRESENTATION,
} from "@/content/evenement";
import { TEMOIGNAGES, URL_TEMOIGNAGES } from "@/content/temoignages";
import { publicFileExists } from "@/lib/assets";
import type { Variante } from "@/content/variantes";
import styles from "@/app/page.module.css";

// Live de janvier 2027 (9 et 10 janvier, 20h). Gabarit repris des lives de juillet et d'octobre
// (live.benjaminphoto.space) : pastille « Live offert », grand visuel avec badge, carte événement, objections, programme par soirée, intervenant,
// FAQ et carte finale. Couleurs : crème, noir, cuivre #BC6C2E sur les détails.

const PHOTO_HERO = "/benjamin-hero.jpg"; // facultative : à défaut, la photo portrait est utilisée
const PHOTO_PORTRAIT = "/benjamin-portrait.jpg"; // photo fournie par Paul

// Janvier 2027 : l'angle « bonnes résolutions » de la vidéo de Benjamin.
const RESOLUTIONS = ["Faire plus de sport", "Manger moins de sucre"];

const DOULEURS = [
  "« Chaque 1er janvier, je me dis : cette année, j'en vis. »",
  "« Je fais de belles photos, mais je ne sais pas me vendre. »",
  "« Je me brade pour remplir mon agenda. »",
  "« On compare mes tarifs, on me demande de faire un prix. »",
  "« Mon agenda est plein un mois, vide le suivant. »",
  "« Instagram a encore retiré ma plus belle photo. »",
];

type Cible = { id: "debutant" | "photo" | "boudoir"; tag: string; titre: string; texte: string };

const CIBLES: Cible[] = [
  {
    id: "debutant",
    tag: "Tu débutes",
    titre: "Partir dès le début avec la bonne méthode",
    texte:
      "Tu as envie d'accompagner les femmes, les hommes, les couples dans leur bien-être. Même si tu n'as jamais tenu un appareil photo, c'est possible : certains de mes élèves sont partis de zéro.",
  },
  {
    id: "photo",
    tag: "Tu fais déjà de la photo",
    titre: "Ajouter le boudoir à ton activité",
    texte:
      "Mariage, portrait, grossesse… Le boudoir vient en complément de ce que tu fais déjà. Tes futures clientes sont déjà dans tes contacts, et tu l'intègres sans changer d'image.",
  },
  {
    id: "boudoir",
    tag: "Tu fais déjà du boudoir",
    titre: "Enfin percer, et en vivre à plein temps",
    texte:
      "Tes clientes repartent ravies, mais ton agenda fait le yoyo et on compare tes tarifs. Il te manque la méthode : ton positionnement, ton contenu, ton prix.",
  },
];

const FAQ: { q: string; r: string }[] = [
  { q: "C'est vraiment gratuit ?", r: "Oui. Deux soirées en direct, sans carte bancaire. Tu t'inscris, tu reçois ton lien, tu viens." },
  {
    q: "Je dois être là aux deux soirées ?",
    r: "Oui, si tu peux. Le programme est réparti sur les deux : samedi, les fondations (la méthode, ton offre, tes prix) ; dimanche, tes clientes (ton contenu et la vente de tes séances). Bloque tes deux soirées dès maintenant.",
  },
  {
    q: "Je ne fais pas encore de boudoir, c'est pour moi ?",
    r: "Oui. Si tu fais du mariage, du portrait ou de la grossesse, tes futures clientes boudoir sont déjà dans tes contacts. Je te montre comment l'intégrer sans changer d'image.",
  },
  {
    q: "Je débute, c'est trop tôt ?",
    r: "Non, pas du tout. Même si tu n'as jamais tenu un appareil photo de ta vie, si tu as envie de faire du boudoir, c'est possible. Certains de mes élèves sont partis de là. Autant poser les bonnes bases dès le début.",
  },
  { q: "Il faut un studio ?", r: "Non. Le boudoir se fait en intérieur, et tu peux commencer sans studio. J'en parle pendant le live." },
  {
    q: "C'est technique (lumière, matériel) ?",
    r: "Non. On ne parle ni de lumière ni de réglages. Ce qui manque à la plupart des photographes, ce n'est pas la technique, c'est une méthode : tes clientes, ton offre, ton prix, ton contenu.",
  },
  {
    q: "Je pourrai poser mes questions ?",
    r: "Oui. Je fais des questions-réponses en direct pendant le live. Note-les dès maintenant pour ne rien oublier.",
  },
];

export function Landing({ variante }: { variante: Variante }) {
  const videoPresentation = publicFileExists(VIDEO_PRESENTATION) ? VIDEO_PRESENTATION : undefined;
  const photoHero = publicFileExists(PHOTO_HERO) ? PHOTO_HERO : undefined;
  const posterPresentation = publicFileExists(POSTER_PRESENTATION) ? POSTER_PRESENTATION : photoHero;
  const portrait = publicFileExists(PHOTO_PORTRAIT) ? PHOTO_PORTRAIT : PHOTO_HERO;

  return (
    <InscriptionProvider variante={variante.nom}>
      <main className={styles.landing}>
        {/* ============ HERO ============ */}
        <section id="hero" className={styles.hero}>
          <div className={`conteneur ${styles.heroCentre}`}>
            <p className={styles.eyebrow}>
              <span className="pulse" aria-hidden="true" /> Live gratuit · 9 & 10 janv. · 20h
            </p>

            <h1 className={variante.id === "c" ? `${styles.h1} ${styles.h1Long}` : styles.h1}>
              {variante.titre} <em>{variante.titreEm}</em>
            </h1>

            {/* Vidéo : Wistia (WISTIA_PRESENTATION) ou, à défaut, /public/benjamin-presentation.mp4.
                Sans l'un ni l'autre, le bloc n'apparaît pas. */}
            {variante.media === "video" ? (
              (WISTIA_PRESENTATION || videoPresentation) && (
                <div className={styles.heroMedia}>
                  {WISTIA_PRESENTATION ? (
                    <WistiaVideo mediaId={WISTIA_PRESENTATION} titre="Le mot de Benjamin" />
                  ) : (
                    <VideoPresentation src={videoPresentation} poster={posterPresentation} duree="1 min 30" />
                  )}
                </div>
              )
            ) : (
              <div className={styles.heroMedia}>
                <div className={styles.heroImage}>
                  <Portrait
                    src={photoHero ?? PHOTO_PORTRAIT}
                    alt="Benjamin Hanachowicz dans son studio boudoir à Roanne"
                    variante="grand"
                    priority
                    sizes="(min-width: 800px) 760px, 100vw"
                  />
                </div>
              </div>
            )}

            <BoutonInscription className={styles.heroBouton}>
              Je réserve ma place gratuite <span aria-hidden="true">→</span>
            </BoutonInscription>

            <p className={styles.sousBouton}>100 % gratuit · 2 soirées en direct</p>
          </div>
        </section>

        {/* ============ PROMESSE (reprend mot pour mot les pubs) ============ */}
        <section className={styles.promesse}>
          <div className="conteneur etroit">
            <p>{variante.lede}</p>
            <ul className={styles.bulles}>
              <li><span className="check">✓</span>Débutant ou déjà lancé</li>
              <li><span className="check">✓</span>La méthode complète</li>
            </ul>
            <p className={styles.signatureHero}>
              <b>Benjamin Hanachowicz</b> · Photographe boudoir depuis plus de 10 ans
            </p>
          </div>
        </section>

        {/* ============ CARTE ÉVÉNEMENT ============ */}
        <div className={`conteneur ${styles.cadreEvent}`}>
          <aside className={styles.event}>
            <span className={styles.eventBadge}>2 soirées en direct</span>
            <div className={styles.eventDates}>
              <div className={styles.quand}>
                <span className={styles.quandJour}>9</span>
                <span className={styles.quandMois}>janvier · sam.</span>
                <span className={styles.quandHeure}>20h</span>
              </div>
              <div className={styles.quand}>
                <span className={styles.quandJour}>10</span>
                <span className={styles.quandMois}>janvier · dim.</span>
                <span className={styles.quandHeure}>20h</span>
              </div>
            </div>
            <div className={styles.eventLignes}>
              <div><span>Format</span><b>Live en ligne</b></div>
              <div><span>Tarif</span><b>0 € · sans CB</b></div>
              <div><span>En direct avec</span><b>Benjamin Hanachowicz</b></div>
              <div><span>Pour</span><b>Débutants, photographes, photographes boudoir</b></div>
            </div>
            <BoutonInscription plein>Je réserve ma place <span aria-hidden="true">→</span></BoutonInscription>
            <CompteARebours variante="sombre" />
          </aside>
        </div>


        {/* ============ RÉSOLUTIONS 2027 (accroche de la vidéo) ============ */}
        <section className={`section ${styles.sectionHaute}`}>
          <div className="conteneur">
            <div className={styles.resolutions}>
              <div className={styles.resolutionsTexte}>
                <span className="surtitre">Tes résolutions 2027</span>
                <h2>Chaque 1er janvier, <em>la même résolution revient</em></h2>
                <p>
                  Si « vivre de la photo boudoir » remonte en haut de ta liste tous les ans, ce n&apos;est pas un
                  problème de photo. <b>C&apos;est un problème de marketing.</b>
                </p>
                <p>
                  Des photographes qui font des photos incroyables, il y en a plein. Des photographes qui savent se
                  vendre, beaucoup moins. Bonne nouvelle : ça s&apos;apprend.
                </p>
              </div>
              <div className={styles.liste} aria-label="Ta liste de résolutions 2027">
                <p className={styles.listeTitre}>Mes résolutions 2027</p>
                <ul>
                  {RESOLUTIONS.map((r) => (
                    <li key={r}>
                      <span className={styles.case} aria-hidden="true" />
                      {r}
                    </li>
                  ))}
                  <li className={styles.cochee}>
                    <span className={styles.case} aria-hidden="true">✓</span>
                    Vivre de la photo boudoir
                  </li>
                </ul>
                <p className={styles.listeNote}>Celle-là, on la coche ensemble les 9 et 10 janvier.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ POUR QUI ============ */}
        <section className="section section--sable">
          <div className="conteneur">
            <div className="entete-section">
              <span className="surtitre">Pour qui</span>
              <h2>Ces deux soirées sont <em>pour toi si…</em></h2>
              <p>Tu aimes accompagner les gens avec bienveillance, pas seulement les photographier.</p>
            </div>
            <div className={styles.cibles}>
              {(variante.ciblesAutresDabord
                ? [CIBLES[1], CIBLES[2], CIBLES[0]]
                : CIBLES
              ).map((c) => (
                <article key={c.id} className={styles.cible}>
                  <span className={styles.cibleTag}>{c.tag}</span>
                  <h3>{c.titre}</h3>
                  <p>{c.texte}</p>
                </article>
              ))}
            </div>
            <p className={styles.debutants}>Cette année, c&apos;est la bonne.</p>
          </div>
        </section>

        {/* ============ PROGRAMME ============ */}
        {/* Découpage annoncé par Benjamin dans sa vidéo : samedi les fondations, dimanche les clientes. */}
        <section className="section">
          <div className="conteneur">
            <div className="entete-section">
              <span className="surtitre">Le programme</span>
              <h2>Ce que je te montre <em>en direct</em></h2>
            </div>
            <div className={styles.programme}>
              <article className={styles.soiree}>
                <span className={styles.soireeTag}>Soirée 1 · Sam. 9 janvier · 20h</span>
                <h3>Poser les fondations : la méthode, ton offre, tes prix</h3>
                <ol>
                  <li><span>01</span>Pourquoi tant de bons photographes n&apos;en vivent pas, et ce qui change tout</li>
                  <li><span>02</span>À qui t&apos;adresser : ton positionnement, pour qu&apos;on ne te compare plus aux autres</li>
                  <li><span>03</span>Construire ton offre premium et fixer le prix qui te fait vivre, sans négocier</li>
                  <li className={styles.bonusLive}><span>+</span>Surprises et annonce réservées aux présents</li>
                </ol>
              </article>
              <article className={`${styles.soiree} ${styles.soireeForte}`}>
                <span className={styles.soireeTag}>Soirée 2 · Dim. 10 janvier · 20h</span>
                <h3>Aller chercher tes clientes : ton contenu, tes ventes</h3>
                <ol>
                  <li><span>01</span>Où trouver tes clientes boudoir, y compris dans tes contacts actuels</li>
                  <li><span>02</span>Le contenu qui attire les bonnes clientes</li>
                  <li><span>03</span>Comment vendre tes séances, sans te brader</li>
                  <li className={styles.bonusLive}><span>+</span>Questions-réponses, surprises et annonce réservées aux présents</li>
                </ol>
              </article>
            </div>

            <div className={styles.cadeaux}>
              <div className={styles.cadeau}>
                <span className={styles.cadeauQuand}>Dès ton inscription</span>
                <b>{CADEAU_INSCRIPTION.titre}</b>
                <span className={styles.cadeauTexte}>{CADEAU_INSCRIPTION.texte}</span>
              </div>
              <div className={styles.cadeau}>
                <span className={styles.cadeauQuand}>Réservé aux présents</span>
                <b>{CADEAU_LIVE.titre}</b>
                <span className={styles.cadeauTexte}>{CADEAU_LIVE.texte}</span>
              </div>
            </div>
            <p className={styles.eleves}>
              Les deux soirs, tu découvres aussi <b>le parcours de certains de mes élèves</b> et leurs retours.
              Sois là aux deux : le programme est réparti sur les deux soirées.
            </p>

            <div className="texte-centre">
              <BoutonInscription>Je réserve ma place <span aria-hidden="true">→</span></BoutonInscription>
            </div>
          </div>
        </section>

        {/* ============ INTERVENANT ============ */}
        <section className="section">
          <div className="conteneur">
            <div className="entete-section">
              <span className="surtitre">Ton intervenant</span>
              <h2>Moi, c&apos;est <em>Benjamin</em></h2>
            </div>
            <div className={styles.intervenant}>
              <div className={styles.photoRonde}>
                <Portrait src={portrait} alt="Benjamin Hanachowicz" variante="grand" sizes="220px" cadrage="38% 40%" />
              </div>
              <p className={styles.role}>J&apos;anime les deux soirées</p>
              <p className={styles.nom}>Benjamin Hanachowicz</p>
              <p className={styles.ligne}>
                Photographe boudoir à Roanne depuis <b>plus de 10 ans</b>. Je vis <b>à 100 % de mes séances</b>,
                toute l&apos;année, et 5 ou 6 séances par mois suffisent. Ce que j&apos;aime dans ce métier : le
                moment où quelqu&apos;un découvre ses photos et se regarde autrement.
              </p>
              <span className={styles.tagChiffre}>
                Une quarantaine de photographes accompagnés dans la FineArt Académie
              </span>
            </div>
          </div>
        </section>

        {/* ============ TÉMOIGNAGES : lien vers la page complète ============ */}
        <section className={styles.temoignagesSection}>
          <div className="conteneur">
            <a className={styles.temoignages} href={URL_TEMOIGNAGES} target="_blank" rel="noopener">
              <span className={styles.visages} aria-hidden="true">
                {TEMOIGNAGES.map((t) => (
                  <span key={t.slug}>{t.nom.charAt(0)}</span>
                ))}
                <span>+</span>
              </span>
              <span className={styles.temoignagesTexte}>
                <span className={styles.temoignagesSur}>Témoignages</span>
                <span className={styles.temoignagesTitre}>Ils et elles l&apos;ont fait avant toi</span>
                <span className={styles.temoignagesNoms}>
                  {TEMOIGNAGES.map((t) => t.nom.split(" · ")[0]).join(", ")} et les autres racontent leur
                  parcours.
                </span>
              </span>
              <span className={styles.temoignagesBouton}>
                Voir tous les témoignages <span aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </section>

        {/* ============ TU TE RECONNAIS ? (objections) ============ */}
        <section className="section section--sable">
          <div className="conteneur">
            <div className="entete-section">
              <span className="surtitre">Tu te reconnais ?</span>
              <h2>Ce qui te freine <em>n&apos;est pas ton talent</em></h2>
            </div>
            <div className={styles.objections}>
              {DOULEURS.map((d) => (
                <p key={d} className={styles.objection}>{d}</p>
              ))}
            </div>
            <p className={styles.reponse}>
              Ce qui te manque, ce n&apos;est ni le talent ni le matériel. C&apos;est une méthode : <b>savoir à qui
              tu t&apos;adresses, quoi leur proposer, à quel prix, et comment aller chercher tes clientes.</b>
            </p>
          </div>
        </section>

        {/* ============ LA SOLUTION : LE BOUDOIR AVEC LA BONNE MÉTHODE ============ */}
        <section className="section">
          <div className="conteneur">
            <div className="entete-section">
              <span className="surtitre">La solution</span>
              <h2>
                Le boudoir, avec la bonne méthode, <em>c&apos;est ce qui fait vivre de la photo à plein temps</em>
              </h2>
              <p>
                Que tu fasses déjà du boudoir ou du mariage, du portrait, de la grossesse : c&apos;est la prestation
                qui remplit un agenda toute l&apos;année.
              </p>
            </div>
            <div className={styles.comparatif}>
              <div className={styles.comparatifAvant}>
                <span className={styles.comparatifTitre}>Ce que vivent la plupart des photographes</span>
                <ul>
                  <li>Une saison chargée, puis des mois creux</li>
                  <li>Des prix tirés vers le bas par la concurrence</li>
                  <li>Des clientes qui comparent et négocient</li>
                  <li>La même résolution, chaque 1er janvier</li>
                </ul>
              </div>
              <div className={styles.comparatifApres}>
                <span className={styles.comparatifTitre}>Le boudoir, avec la bonne méthode</span>
                <ul>
                  <li>5 ou 6 séances par mois suffisent pour en vivre confortablement</li>
                  <li>Ton propre positionnement : on ne te compare plus aux autres</li>
                  <li>Ta propre stratégie de contenu, qui attire les bonnes clientes</li>
                  <li>Une offre premium, un prix qui ne se négocie pas, toute l&apos;année</li>
                </ul>
              </div>
            </div>
            <div className="texte-centre">
              <BoutonInscription>Je veux découvrir la méthode <span aria-hidden="true">→</span></BoutonInscription>
            </div>
          </div>
        </section>

        {/* ============ PIVOT / VOCATION ============ */}
        <section className={styles.citation}>
          <div className="conteneur etroit">
            <p className={styles.citationTexte}>
              Une femme n&apos;achète pas des fichiers.{" "}
              <span className={styles.cuivreVif}>Elle achète le jour où elle s&apos;est trouvée belle.</span>
            </p>
            <p className={styles.citationSuite}>
              Le boudoir, c&apos;est d&apos;abord un accompagnement. En vivre toute l&apos;année, c&apos;est la
              conséquence de bien le faire.
            </p>
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="section section--sable">
          <div className="conteneur">
            <div className="entete-section">
              <span className="surtitre">Questions fréquentes</span>
              <h2>Tout ce que <em>tu te demandes</em></h2>
            </div>
            <div className={styles.faq}>
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ CTA FINAL ============ */}
        <section id="cta-final" className={styles.final}>
          <div className="conteneur">
            <div className={styles.carteFinale}>
              <span className="surtitre">
                <span className="pulse" aria-hidden="true" /> Dernière étape
              </span>
              <h2>Samedi 9 et dimanche 10 janvier, 20h. <em>Cette année, c&apos;est la bonne.</em></h2>
              <p>
                Coche enfin la résolution qui revient chaque année. Viens avec tes questions, j&apos;y réponds en
                direct.
              </p>
              <CompteARebours variante="blocs" />
              <div className={styles.tableau}>
                <div><span>Soirée 1</span><b>Sam. 9 janv. · 20h</b></div>
                <div><span>Soirée 2</span><b>Dim. 10 janv. · 20h</b></div>
                <div><span>Format</span><b>Live en ligne</b></div>
                <div><span>Tarif</span><b>Gratuit</b></div>
              </div>
              <BoutonInscription plein className={styles.boutonFinal}>
                Je réserve ma place gratuite <span aria-hidden="true">→</span>
              </BoutonInscription>
              <p className={styles.avertissement}>
                Le programme est réparti sur les deux soirées. Surprises et annonces réservées aux personnes
                présentes en direct.
              </p>
              <p className={styles.signature}>Je t&apos;attends. Benjamin</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <CtaMobile />
    </InscriptionProvider>
  );
}
