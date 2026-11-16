import { useRef, useState } from "react";
import { AdminApiError, executeAccountDeletionRequest, type AccountDeletionRequest } from "../adminApi";

export function AccountDeletionPanel({ token, requests, onChange }: {
  token: string; requests: AccountDeletionRequest[]; onChange(request: AccountDeletionRequest): void;
}) {
  const [busy, setBusy] = useState<string | null>(null);
  const inFlight = useRef(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [failedId, setFailedId] = useState<string | null>(null);
  const pending = requests.filter(item => item.status !== "completed" || !item.verifiedAt);

  async function execute(item: AccountDeletionRequest) {
    if (inFlight.current || !window.confirm(`Excluir a conta de ${item.name} e os dados associados? Esta ação é irreversível. Uma falha mantém o pedido para nova tentativa.`)) return;
    inFlight.current = true; setBusy(item.id); setError(""); setSuccess("");
    try {
      const { request } = await executeAccountDeletionRequest(token, item.id);
      onChange(request);
      setFailedId(null);
      setSuccess("Exclusão concluída e verificada.");
    } catch (cause) {
      setFailedId(item.id);
      setError(cause instanceof AdminApiError ? cause.message : "A exclusão não foi comprovada. Atualize a lista e tente novamente; o pedido não foi encerrado.");
    } finally { inFlight.current = false; setBusy(null); }
  }

  if (!pending.length && !success && !error) return null;
  return <section className="panel result-panel" aria-label="Solicitações de exclusão de conta">
    <div><p className="eyebrow">Privacidade</p><h2>Solicitações de exclusão</h2></div>
    {success || busy ? <p role="status" aria-live="polite">{success || "Exclusão em andamento. Aguarde a verificação final."}</p> : null}
    {error ? <p role="alert">{error}</p> : null}
    {pending.map(item => <div key={item.id}>
      <p><strong>{item.priority === "overdue" ? "VENCIDO" : item.priority === "warning" ? "ATENÇÃO: 10 dias" : "Pedido registrado"}</strong> — {item.name} ({item.email}) · prazo {new Date(item.dueAt).toLocaleString("pt-BR")}</p>
      {item.needsMediaReview ? <p>Há mídia que precisa de revisão antes de continuar. Nenhuma conclusão foi registrada.</p> : null}
      <button className="secondary-action" type="button" disabled={busy !== null} onClick={() => void execute(item)}>
        {busy === item.id ? "Excluindo e verificando…" : item.needsRetry || failedId === item.id ? "Tentar exclusão novamente" : "Excluir conta e dados"}
      </button>
    </div>)}
  </section>;
}
