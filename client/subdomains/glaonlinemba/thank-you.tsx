import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function GlaOnlineMbaThankYou({ subdomain = "glaonlinemba" }: { subdomain?: string }) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="GLA University Online"
      programName="Online MBA"
      brand="gla"
    />
  );
}
