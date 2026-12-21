export const business = {
  name: "Make Up Artist by Malak",
  owner: "Malak",
  tagline: "Enhancing Beauty, Creating Confidence.",
  phone: "+212679338997",
  whatsapp: "https://wa.me/212679338997",
  instagram: "https://www.instagram.com/malak___makeup_artist/",
  currency: "MAD",
  timezone: "Africa/Casablanca",
  payment: "Cash at appointment",
  location: "Meknes - Ouislane",
  pricingNote: "Final prices depend on travel distance, chosen look and service details.",
} as const;

export const serviceCatalog = [
  { id: "guest-makeup", name: "Invited guest makeup", description: "ميكاب المدعوات مع تحضير البشرة. تحضير البشرة كيتدار حسب نوع البشرة وحسب اللوك. | Maquillage des invitées avec préparation de la peau, adaptée au type de peau et au look.", priceLabel: "500–1,000 MAD", image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900" },
  { id: "makeup-hairstyle", name: "Makeup + hairstyling", description: "الميكاب مع تسريحة الشعر، والثمن كيتحدد حسب اللوك والتفاصيل. | Maquillage avec coiffure, selon le style et les détails.", priceLabel: "800–1,200 MAD", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900" },
  { id: "hairstyling", name: "Hairstyling only", description: "تسريحة بوحدها، والثمن كيتحدد حسب الصعوبة. | Coiffure seule, selon la complexité.", priceLabel: "À partir de 400 MAD", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=900" },
  { id: "royal-bridal", name: "Royal Bridal Package", description: "باقة العروسة الشاملة: تهيئة البشرة، الميكاب الاحترافي، تسريحة الشعر، الرموش، الرتوش، تغيير اللوك والمرافقة حتى القاعة. الثمن حسب المسافة وتفاصيل الخدمة. | Forfait mariée complet : préparation de la peau, maquillage professionnel, coiffure, faux cils, retouches, changement de look et accompagnement jusqu'à la salle.", priceLabel: "5,000–6,000 MAD", image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=900" },
] as const;

export const makeupLooks = [
  "Bronze Glam / Warm Soft Glam",
  "Blue Smokey Eye / Arabic Glam",
  "Soft Glam / Lifted Fox Eye",
  "Frosty / Icy Winter Makeup",
] as const;

export const hairstyleLooks = [
  "Chignon haut 3D",
  "Chignon bas",
] as const;
