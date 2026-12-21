import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function LpuOnlineBcaThankYou({
  subdomain = "lpuonlinebca",
}: {
  subdomain?: string;
}) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="Lovely Professional University (LPU Online)"
      programName="Online BCA"
      brand="lpu"
    />
  );
}
