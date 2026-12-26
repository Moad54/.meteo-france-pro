"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { cartPaypalUrl, fmtEUR, PAYPAL_EMAIL, type CartItem } from "../lib/shop";
type Ctx={items:CartItem[];add:(i:CartItem)=>void;remove:(id:string)=>void;has:(id:string)=>boolean;open:boolean;setOpen:(b:boolean)=>void;total:number};
const C=createContext<Ctx|null>(null);
export const useCart=()=>useContext(C)!;
export function CartProvider({children}:{children:React.ReactNode}){
  const [items,setItems]=useState<CartItem[]>([]); const [open,setOpen]=useState(false);
  useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("mfp_cart")||"[]"))}catch{}},[]);
  useEffect(()=>{try{localStorage.setItem("mfp_cart",JSON.stringify(items))}catch{}},[items]);
  const total=useMemo(()=>items.reduce((s,i)=>s+i.price,0),[items]);
  const v:Ctx={items,open,setOpen,total,has:id=>items.some(i=>i.id===id),
    add:i=>{setItems(p=>p.some(x=>x.id===i.id)?p:[...p,i]);setOpen(true)},
    remove:id=>setItems(p=>p.filter(i=>i.id!==id))};
  return <C.Provider value={v}>{children}<CartDrawer/></C.Provider>;
}
export function CartButton(){const c=useCart();return <button type="button" className="navbtn cartBtn" onClick={()=>c.setOpen(true)} aria-label="Panier">🛒 Panier{c.items.length?` (${c.items.length})`:""}</button>}
function CartDrawer(){
  const c=useCart(); if(!c.open) return null;
  const orderText=c.items.map(i=>`- ${i.title} · ${i.level} · ${fmtEUR(i.price)} [${i.id}]`).join("\n");
  return <div className="cartOverlay" onClick={()=>c.setOpen(false)}>
    <aside className="cartDrawer" onClick={e=>e.stopPropagation()} aria-label="Panier">
      <div className="cartHead"><h2>🛒 Votre panier</h2><button type="button" onClick={()=>c.setOpen(false)} aria-label="Fermer">✕</button></div>
      {c.items.length===0?<p>Votre panier est vide. Choisissez un niveau (Débutant, Intermédiaire ou Avancé) sur un livre ou un module.</p>:<>
      <ul className="cartList">{c.items.map(i=><li key={i.id}><div><strong>{i.title}</strong><small>{i.level} · PDF</small></div>
        <span>{fmtEUR(i.price)}</span><button type="button" onClick={()=>c.remove(i.id)} aria-label={"Retirer "+i.title}>🗑️</button></li>)}</ul>
      <div className="cartTotals"><div><span>Documents sélectionnés</span><b>{c.items.length}</b></div>
        <div><span>Sous-total</span><b>{fmtEUR(c.total)}</b></div>
        <div className="cartGrand"><span>Total à payer</span><b>{fmtEUR(c.total)}</b></div></div>
      <a className="btn cartPay" href={cartPaypalUrl(c.items)} target="_blank" rel="noreferrer">Procéder au paiement — PayPal {fmtEUR(c.total)}</a>
      <p className="cartNote">Paiement PayPal à <b>{PAYPAL_EMAIL}</b> (aucun mot de passe demandé ici). Après le paiement, envoyez votre <b>numéro de transaction</b> et la liste ci-dessous à cette adresse : votre code d&apos;accès aux PDF achetés vous sera envoyé après vérification de la réception.</p>
      <a className="btn small ghost" href={`mailto:${PAYPAL_EMAIL}?subject=${encodeURIComponent("Commande PDF Météo France Pro — "+fmtEUR(c.total))}&body=${encodeURIComponent("Bonjour,\nJe viens de payer via PayPal.\nNuméro de transaction : \nDocuments achetés :\n"+orderText+"\nTotal : "+fmtEUR(c.total))}`}>✉️ Envoyer ma commande par e-mail</a>
      </>}
    </aside></div>;
}
