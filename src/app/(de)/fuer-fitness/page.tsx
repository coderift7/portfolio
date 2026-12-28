import FitnessPage from "@/components/portfolio/FitnessPage";
import { portfolioMetadata } from "@/components/portfolio/seo";

export const metadata = portfolioMetadata("de", "fitness");

export default function Page() {
  return <FitnessPage lang="de" />;
}
