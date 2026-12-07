import { cn } from "@/lib/utils";

/**
 * Reserva o espaço do conteúdo sem desenhar nada: ao atualizar a página não aparecem
 * blocos cinzas piscando; o conteúdo simplesmente entra no lugar quando carrega.
 */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn("rounded-md bg-transparent", className)} {...props} />;
}

export { Skeleton };
