import PartnerThankYouTemplate from "@/app/components/templates/PartnerThankYouTemplate";

export default function LpuOnlineMcaThankYou({
  subdomain = "lpuonlinemca",
}: {
  subdomain?: string;
}) {
  return (
    <PartnerThankYouTemplate
      subdomain={subdomain}
      universityName="Lovely Professional University (LPU Online)"
      programName="Online MCA"
      brand="lpu"
    />
  );
}
