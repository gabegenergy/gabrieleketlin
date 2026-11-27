import { useMemo, useState } from "react";
import { ArrowLeft, Copy, LogOut, Plus, ShieldCheck, Users } from "lucide-react";
import { Link } from "wouter";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

export default function Admin() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [familyName, setFamilyName] = useState("");
  const [createdToken, setCreatedToken] = useState("");
  const familiesQuery = trpc.families.adminList.useQuery(undefined, { enabled: Boolean(user?.role === "admin") });
  const createFamily = trpc.families.adminCreate.useMutation({ onSuccess: (family) => { setCreatedToken(family?.inviteToken ?? ""); setFamilyName(""); familiesQuery.refetch(); } });
  const summary = useMemo(() => {
    const families = familiesQuery.data ?? [];
    return { total: families.length, confirmed: families.filter((family) => family.status === "confirmed").length, pending: families.filter((family) => family.status === "pending").length };
  }, [familiesQuery.data]);

  if (loading) return <div className="admin-page"><div className="admin-loading">Abrindo área protegida…</div></div>;
  if (!isAuthenticated) return <div className="admin-page"><div className="admin-gate"><ShieldCheck size={32} /><p className="eyebrow warm">área reservada</p><h1>Painel do convite</h1><p>Entre com a conta administrativa para visualizar famílias e confirmações.</p><button className="gold-button" onClick={() => startLogin()}>Entrar com segurança</button><Link href="/" className="admin-back"><ArrowLeft size={15} /> voltar ao convite</Link></div></div>;
  if (user?.role !== "admin") return <div className="admin-page"><div className="admin-gate"><ShieldCheck size={32} /><p className="eyebrow warm">acesso restrito</p><h1>Sem permissão</h1><p>Esta conta não possui acesso ao painel privado.</p><button className="outline-button" onClick={() => logout()}>Sair</button></div></div>;

  return <div className="admin-page"><header className="admin-header"><div><p className="eyebrow warm">gabriel & ketlin</p><h1>Painel do convite</h1></div><div className="admin-actions"><Link href="/" className="admin-back"><ArrowLeft size={15} /> ver convite</Link><button className="admin-logout" onClick={() => logout()}><LogOut size={15} /> sair</button></div></header><main className="admin-content"><div className="admin-stats"><div><span>famílias</span><strong>{summary.total}</strong></div><div><span>confirmadas</span><strong>{summary.confirmed}</strong></div><div><span>pendentes</span><strong>{summary.pending}</strong></div></div><section className="admin-panel"><div className="admin-panel-title"><div><p className="eyebrow warm">links exclusivos</p><h2>Famílias convidadas</h2></div><form onSubmit={(event) => { event.preventDefault(); if (familyName.trim()) createFamily.mutate({ familyName }); }}><input value={familyName} onChange={(event) => setFamilyName(event.target.value)} placeholder="Nome da família" /><button className="gold-button" type="submit"><Plus size={16} /> cadastrar</button></form></div>{createdToken && <div className="created-link"><span>Link criado: <b>{window.location.origin}/?familia={createdToken}</b></span><button onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/?familia=${createdToken}`)}><Copy size={15} /> copiar</button></div>}<div className="family-table">{familiesQuery.isLoading ? <p className="empty-state">Carregando famílias…</p> : (familiesQuery.data ?? []).length === 0 ? <p className="empty-state"><Users size={20} /> Nenhuma família cadastrada ainda.</p> : (familiesQuery.data ?? []).map((family) => <div className="family-row" key={family.id}><span><b>{family.familyName}</b><small>{family.inviteToken}</small></span><em className={`status-${family.status}`}>{family.status === "confirmed" ? "confirmada" : family.status === "declined" ? "recusada" : "pendente"}</em><span className="guest-count">{family.guestNames || "sem nomes informados"}</span></div>)}</div></section></main></div>;
}
