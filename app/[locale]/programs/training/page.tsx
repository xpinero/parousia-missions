import { ProgramPage } from "@/components/programs/ProgramPage";

const services = [
  "yearRound",
  "summerYouth",
  "summerVocational",
  "church",
  "communityHealth",
  "sdaSchools",
];

export default function TrainingPage() {
  return (
    <ProgramPage
      programKey="training"
      serviceKeys={services}
      gradient="from-amber-700 to-forest"
    />
  );
}
