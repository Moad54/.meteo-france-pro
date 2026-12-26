/** Boutique PDF — 3 niveaux par thème, prix EUR, panier + PayPal par e-mail. */
export type ShopLevelKey = "debutant" | "intermediaire" | "avance";
export const shopLevels: { key: ShopLevelKey; tier: 1|2|3; price: number; label_fr: string; label_en: string; desc_fr: string; desc_en: string }[] = [
  { key:"debutant", tier:1, price:2.99, label_fr:"Débutant (Normal)", label_en:"Beginner (Normal)", desc_fr:"Explications simples et fondamentales", desc_en:"Simple, fundamental explanations" },
  { key:"intermediaire", tier:2, price:4.99, label_fr:"Intermédiaire", label_en:"Intermediate", desc_fr:"Détails, exemples et exercices", desc_en:"Detail, examples and exercises" },
  { key:"avance", tier:3, price:7.99, label_fr:"Avancé", label_en:"Advanced", desc_fr:"Scientifique approfondi, analyses techniques, études de cas", desc_en:"Deep science, technical analysis, case studies" },
];
export const levelByKey=(k:string|null|undefined)=>shopLevels.find(l=>l.key===k)||shopLevels[2];
export const fmtEUR=(n:number)=>n.toFixed(2).replace(".",",")+" €";
export type CartItem={id:string;title:string;level:string;price:number};
export const PAYPAL_EMAIL="makrounemoad1@gmail.com";
export function cartPaypalUrl(items:CartItem[]){
  const total=items.reduce((s,i)=>s+i.price,0);
  const p=new URLSearchParams({cmd:"_xclick",business:PAYPAL_EMAIL,
    item_name:`Météo France Pro — ${items.length} PDF (${items.map(i=>i.title+" · "+i.level).join(" ; ").slice(0,180)})`,
    item_number:items.map(i=>i.id).join(",").slice(0,127),
    amount:total.toFixed(2),currency_code:"EUR",no_shipping:"1",no_note:"0"});
  return `https://www.paypal.com/cgi-bin/webscr?${p.toString()}`;
}
