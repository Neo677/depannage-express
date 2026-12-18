import Link from "next/link";
import type { ComponentProps } from "react";

// Lien interne sans préchargement automatique : la page d'accueil contient
// des dizaines de liens (services, villes) et le préchargement de chacun
// alourdirait fortement le chargement sur mobile.
export function AppLink(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />;
}
