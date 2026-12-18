import { ServicePage, serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("depannage-nice");

export default function Page() {
  return <ServicePage slug="depannage-nice" />;
}
