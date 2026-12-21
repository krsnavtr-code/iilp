import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function GlaOnlineBcaThankYou({ subdomain = "glaonlinebca" }: { subdomain?: string }) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="GLA University Online"
      programName="Online BCA"
      brand="gla"
    />
  );
}
