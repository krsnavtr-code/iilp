import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function CuOnlineBbaThankYou({ subdomain = "cuonlinebba" }: { subdomain?: string }) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="Chandigarh University Online"
      programName="Online BBA"
      brand="cu"
    />
  );
}
