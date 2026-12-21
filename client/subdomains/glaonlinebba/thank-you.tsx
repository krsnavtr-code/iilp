import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function GlaOnlineBbaThankYou({ subdomain = "glaonlinebba" }: { subdomain?: string }) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="GLA University Online"
      programName="Online BBA"
      brand="gla"
    />
  );
}
