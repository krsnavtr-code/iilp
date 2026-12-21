import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function CuOnlineMbaThankYou({ subdomain = "cuonlinemba" }: { subdomain?: string }) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="Chandigarh University Online"
      programName="Online MBA"
      brand="cu"
    />
  );
}
