"use client";
export default function AdminLogout() {
  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    location.reload();
  }
  return <button type="button" className="btn ghostLight" onClick={logout}>Se déconnecter</button>;
}
