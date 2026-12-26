"use client";
import { shopLevels, fmtEUR, type ShopLevelKey } from "../lib/shop";
import { useCart } from "./Cart";
/** 3 niveaux achetables séparément, prix visible, ajout panier ou lecture en ligne si déjà débloqué — aucun téléchargement. */
export default function LevelOffers({baseId,title,lang,accessTier,readBase,ownedItems=[]}:
 {baseId:string;title:string;lang:"fr"|"en";accessTier:number;readBase:string;ownedItems?:string[]}){
  const cart=useCart();
  const add=lang==="fr"?"Ajouter au panier":"Add to cart";
  const dl=lang==="fr"?"📖 Lire en ligne":"📖 Read online";
  const anyOwned=shopLevels.some(l=>accessTier>=l.tier||ownedItems.includes(`${baseId}:${l.key}:${lang}`));
  return <div className="levelOffers">{!anyOwned&&<div className="pdfMeta">🔒 {lang==="fr"?"Lecture en ligne réservée après achat — ajoutez le niveau au panier.":"Online reading unlocked after purchase — add a level to your cart."}</div>}{shopLevels.map(l=>{
    const id=`${baseId}:${l.key}:${lang}`;
    const owned=accessTier>=l.tier||ownedItems.includes(id);
    const inCart=cart.has(id);
    return <div key={l.key} className="levelRow">
      <div><strong>{lang==="fr"?l.label_fr:l.label_en}</strong>
      <small>{lang==="fr"?l.desc_fr:l.desc_en}</small></div>
      <span className="levelPrice">{fmtEUR(l.price)}</span>
      {owned
        ? <a className="btn small" href={`${readBase}${readBase.includes("?")?"&":"?"}level=${l.key}`}>{dl}</a>
        : <button type="button" className="btn small ghost" disabled={inCart}
            onClick={()=>cart.add({id,title,level:lang==="fr"?l.label_fr:l.label_en,price:l.price})}>
            {inCart?"✓ "+(lang==="fr"?"Au panier":"In cart"):"🛒 "+add}</button>}
    </div>})}</div>;
}
