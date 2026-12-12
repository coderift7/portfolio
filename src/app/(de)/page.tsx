import HomePages from "@/components/portfolio/HomePages";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("de", "home");

export default function Page() {
  return <HomePages lang="de" />;
}
