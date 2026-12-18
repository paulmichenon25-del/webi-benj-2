// Habillage de l'événement, inspiré du funnel Déclic (Shootiful) :
// un nom d'événement, une vidéo courte en tête de page, un cadeau dès
// l'inscription et un cadeau réservé aux présents en direct.

// Nom interne du live de janvier 2027 (reprend la vidéo de Benjamin).
export const NOM_EVENEMENT = "Cette année, c'est la bonne";

// Vidéo de présentation (1 min 35, format 16:9) en tête de page, + .jpg en aperçu.
export const VIDEO_PRESENTATION = "/benjamin-presentation.mp4";
// Vidéos hébergées sur Wistia (prioritaires sur les fichiers .mp4). Identifiant = code dans l'URL Wistia.
// Janvier 2027 : nouvelles vidéos, servies depuis /public tant qu'elles ne sont pas sur Wistia.
// Une fois mises en ligne sur Wistia, renseigner NEXT_PUBLIC_WISTIA_PRESENTATION / NEXT_PUBLIC_WISTIA_MERCI.
// (Octobre 2026 : présentation 8o0tcya8ft, merci dt1scp9yv0.)
export const WISTIA_PRESENTATION = process.env.NEXT_PUBLIC_WISTIA_PRESENTATION || "";
export const WISTIA_MERCI = process.env.NEXT_PUBLIC_WISTIA_MERCI || "";
export const POSTER_PRESENTATION = "/benjamin-presentation.jpg";

// Cadeaux volontairement mystérieux sur la page : le contenu se découvre par email et en live.
export const CADEAU_INSCRIPTION = {
  titre: "Un cadeau mystère",
  texte: "Je ne te dis rien. Ouvre tes emails juste après ton inscription.",
};

export const CADEAU_LIVE = {
  titre: "Des surprises pour bien démarrer 2027",
  texte:
    "Des outils, des bonus et une annonce que je garde pour le live. Si tu n'es pas là, tu passes à côté.",
};

// Page merci : vidéo de Benjamin (16:9), + .jpg en aperçu.
export const VIDEO_MERCI = "/benjamin-merci.mp4";
export const POSTER_MERCI = "/benjamin-merci.jpg";

// Lien d'invitation du groupe WhatsApp privé (NEXT_PUBLIC_WHATSAPP_URL dans Vercel pour le changer sans toucher au code).
export const WHATSAPP_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://chat.whatsapp.com/Hl0fILz0BsuKwAapGSL3Vr";
