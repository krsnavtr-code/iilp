import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function LpuOnlineBbaThankYou({
  subdomain = "lpuonlinebba",
}: {
  subdomain?: string;
}) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="Lovely Professional University (LPU Online)"
      programName="Online BBA"
      brand="lpu"
    />
  );
}
