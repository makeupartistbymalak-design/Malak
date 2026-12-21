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
} as const;

export const serviceCatalog = [
  { id: "bridal", name: "Bridal makeup", description: "A timeless, radiant look for your wedding day.", duration: 150, image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900" },
  { id: "engagement", name: "Engagement makeup", description: "A luminous look for your engagement celebration.", duration: 120, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900" },
  { id: "soft-glam", name: "Soft glam makeup", description: "Soft definition and a beautifully polished finish.", duration: 90, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=900" },
  { id: "evening", name: "Evening makeup", description: "Elegant definition for your evening event.", duration: 90, image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=900" },
  { id: "natural", name: "Natural makeup", description: "Fresh, effortless beauty that feels like you.", duration: 60, image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900" },
  { id: "special", name: "Special occasion makeup", description: "A bespoke look for your meaningful moments.", duration: 90, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900" },
  { id: "photoshoot", name: "Photoshoot makeup", description: "Camera-ready makeup with a flawless finish.", duration: 90, image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900" },
] as const;
