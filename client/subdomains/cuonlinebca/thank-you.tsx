import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function CuOnlineBcaThankYou({ subdomain = "cuonlinebca" }: { subdomain?: string }) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="Chandigarh University Online"
      programName="Online BCA"
      brand="cu"
    />
  );
}
