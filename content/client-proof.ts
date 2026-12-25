export const clients = [
  { name: "Aegon Shipping LLC", src: "/images/clients/client-aegon-shipping.png", width: 280, height: 115 },
  { name: "Regale Innovation Polyclinic", src: "/images/clients/client-regale-polyclinic.png", width: 210, height: 120 },
  { name: "Don Padel Sports Academy", src: "/images/clients/client-don-padel-transparent.png", width: 170, height: 170 },
  { name: "Prompt Interiors", src: "/images/clients/client-prompt-interiors.png", width: 270, height: 120 },
];

export type GoogleRating = { rating: number; reviewCount: number };

/** Keep null until the owner supplies the real Google rating and review count. Nothing is rendered while it is null. */
export const googleRating: GoogleRating | null = null;
