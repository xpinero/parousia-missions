import { ProgramPage } from "@/components/programs/ProgramPage";

const services = [
  "christianMedia",
  "literature",
  "mediaEvangelism",
  "healthMessage",
  "prison",
];

export default function MediaPage() {
  return (
    <ProgramPage
      programKey="media"
      serviceKeys={services}
      gradient="from-teal-700 to-forest"
    />
  );
}
