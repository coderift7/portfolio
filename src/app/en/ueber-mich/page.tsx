import StoryPage from "@/components/portfolio/StoryPage";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("en", "story");

export default function Page() {
  return <StoryPage lang="en" />;
}
