import StoryPage from "@/components/portfolio/StoryPage";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("de", "story");

export default function Page() {
  return <StoryPage lang="de" />;
}
