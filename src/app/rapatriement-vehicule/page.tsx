import { ServicePage, serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("rapatriement-vehicule");

export default function Page() {
  return <ServicePage slug="rapatriement-vehicule" />;
}
