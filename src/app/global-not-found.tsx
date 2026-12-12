import LegacyLayout from "./(de)/(legacy)/layout";
import NotFound, { metadata } from "./(de)/not-found";
import SiteDocument from "@/components/SiteDocument";

export { metadata };

export default function GlobalNotFound() {
  return (
    <SiteDocument>
      <LegacyLayout>
        <NotFound />
      </LegacyLayout>
    </SiteDocument>
  );
}
