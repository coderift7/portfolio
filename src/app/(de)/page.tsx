import StartPage from "@/components/portfolio/start/StartPage";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("de", "home");

export default function Page() {
  return <StartPage lang="de" />;
}
