import "@/styles/app-shell-skeleton.css";
import { CompassLoader } from "@/components/brand/CompassLoader";

/** Mesma tela da abertura (bússola), já no estado final: a troca entre as duas é invisível. */
export function AppShellSkeleton({ label }: { label: string }) {
  return <CompassLoader className="ass" status={label} />;
}
