import { ShieldCheck } from "lucide-react";

import { ComingSoonView } from "@/components/feedback/ComingSoonView";

export default function AdminPage() {
  return (
    <ComingSoonView
      description="La arquitectura ya esta lista para sumar permisos, operacion interna, moderacion y control de vendedores con una experiencia consistente."
      icon={ShieldCheck}
      title="Panel admin en preparacion"
    />
  );
}
