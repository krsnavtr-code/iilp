import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function GlaOnlineMcaThankYou({ subdomain = "glaonlinemca" }: { subdomain?: string }) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="GLA University Online"
      programName="Online MCA"
      brand="gla"
    />
  );
}
