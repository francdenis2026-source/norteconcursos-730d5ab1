import * as React from "react";
import { AlertTriangle, Loader2, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { removeVisualPieceAsOwner } from "@/lib/visualRemovals";
import type { VisualCard } from "@/data/visualCards";

const CONFIRM_WORD = "EXCLUIR";

const MESSAGE = {
  password: "Senha do administrador incorreta. Confira e tente novamente.",
  forbidden: "Só a conta do administrador pode excluir imagens.",
  failed: "Não foi possível excluir agora. Tente novamente em instantes.",
} as const;

/** Exclusão definitiva de uma peça: senha do dono + confirmação escrita. */
export function OwnerRemoveDialog({
  card,
  onClose,
  onRemoved,
}: {
  card: VisualCard | null;
  onClose: () => void;
  onRemoved: (id: string) => void;
}) {
  const [password, setPassword] = React.useState("");
  const [word, setWord] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    setPassword("");
    setWord("");
    setError("");
    setBusy(false);
  }, [card?.id]);

  const ready = password.length > 0 && word.trim().toUpperCase() === CONFIRM_WORD && !busy;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!card || !ready) return;
    setBusy(true);
    setError("");
    const result = await removeVisualPieceAsOwner({ id: card.id, image: card.image, back: card.back }, password);
    setPassword("");
    setBusy(false);
    if (result.ok) {
      onRemoved(card.id);
      onClose();
    } else {
      setError(MESSAGE[result.reason]);
    }
  };

  return (
    <Dialog open={!!card} onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent className="max-w-md">
        <form onSubmit={submit} className="grid gap-4" autoComplete="off">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" aria-hidden="true" /> Excluir definitivamente
            </DialogTitle>
            <DialogDescription>
              A imagem <strong>{card?.title}</strong> deixa de aparecer para todos os alunos. Esta ação não pode ser
              desfeita pelo painel.
            </DialogDescription>
          </DialogHeader>
          <label className="grid gap-1.5 text-sm font-medium">
            Senha do administrador
            <input
              type="password"
              name="owner-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="h-11 rounded-md border border-input bg-background px-3 text-base"
              required
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Para confirmar, digite {CONFIRM_WORD}
            <input
              type="text"
              name="confirm-word"
              spellCheck={false}
              value={word}
              onChange={(e) => setWord(e.target.value)}
              autoComplete="off"
              autoCapitalize="characters"
              className="h-11 rounded-md border border-input bg-background px-3 text-base"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm font-medium text-destructive">
              {error}
            </p>
          )}
          <DialogFooter className="gap-2 sm:gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={busy}
              className="inline-flex h-11 items-center justify-center rounded-md border border-border px-4 text-sm font-semibold"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!ready}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-destructive px-4 text-sm font-semibold text-destructive-foreground disabled:opacity-50"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Trash2 className="h-4 w-4" aria-hidden="true" />}
              Excluir definitivamente
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
