import HomePages from "@/components/portfolio/HomePages";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("de", "fitness");

export default function Page() {
  return <HomePages lang="de" fitness />;
}
