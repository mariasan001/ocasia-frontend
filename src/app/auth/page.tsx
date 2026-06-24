import { LogIn } from "lucide-react";

import { ComingSoonView } from "@/components/feedback/ComingSoonView";

export default function AuthPage() {
  return (
    <ComingSoonView
      description="La base visual y de layout esta preparada para incorporar login, registro, recuperacion de acceso y flujos de autenticacion sin rehacer estilos."
      icon={LogIn}
      title="Acceso Ocasia en preparacion"
    />
  );
}
