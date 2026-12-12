import HomePages from "@/components/portfolio/HomePages";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("en", "fitness");

export default function Page() {
  return <HomePages lang="en" fitness />;
}
