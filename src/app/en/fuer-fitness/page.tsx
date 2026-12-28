import FitnessPage from "@/components/portfolio/FitnessPage";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("en", "fitness");

export default function Page() {
  return <FitnessPage lang="en" />;
}
