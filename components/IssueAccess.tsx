"use client";
import { useState } from "react";
export default function IssueAccess(){
  const [msg,setMsg]=useState(""); const [code,setCode]=useState("");
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); setMsg("Émission…"); setCode("");
    const fd=new FormData(e.currentTarget);
    const items=String(fd.get("items")||"").split(/[\s,]+/).filter(Boolean);
    const r=await fetch("/api/admin/issue-access",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({items,txn:String(fd.get("txn")||"")})});
    const d=await r.json().catch(()=>({}));
    if(r.ok){setCode(d.code);setMsg("Code émis pour : "+d.items.join(", "));}else setMsg(d.error||"Erreur.");
  }
  return <form onSubmit={submit} className="accessForm">
    <h2>🛒 Vente PDF à l&apos;unité — émettre un code d&apos;accès</h2>
    <p>Après vérification de la réception du paiement PayPal, collez les identifiants achetés (un par ligne, ex. <code>book:introduction-to-meteorology:debutant:fr</code>) et le numéro de transaction. Le code ne débloque que ces PDF.</p>
    <label>Articles achetés<textarea name="items" required rows={3} placeholder="book:slug:debutant:fr" /></label>
    <label>Numéro de transaction PayPal<input name="txn" required /></label>
    <button className="btn" type="submit">Émettre le code client</button>
    {msg&&<p aria-live="polite">{msg}</p>}
    {code&&<div className="accessCodeBox"><strong>Code à envoyer au client :</strong><code>{code}</code></div>}
  </form>;
}
