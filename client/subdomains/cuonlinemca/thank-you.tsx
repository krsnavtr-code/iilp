import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function CuOnlineMcaThankYou({ subdomain = "cuonlinemca" }: { subdomain?: string }) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="Chandigarh University Online"
      programName="Online MCA"
      brand="cu"
    />
  );
}
