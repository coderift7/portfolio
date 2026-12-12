import { CheckPage } from "@/components/portfolio/CheckPages";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("en", "check");

export default function Page() {
  return <CheckPage lang="en" />;
}
