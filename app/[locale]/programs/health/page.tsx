import { useTranslations } from "next-intl";
import { ProgramPage } from "@/components/programs/ProgramPage";
import { FadeIn } from "@/components/ui/FadeIn";

const services = [
  "expo",
  "consultations",
  "lectures",
  "treatments",
  "cooking",
  "sanitarium",
  "restaurant",
  "products",
];

export default function HealthPage() {
  const t = useTranslations("programs.health");

  return (
    <ProgramPage
      programKey="health"
      serviceKeys={services}
      gradient="from-emerald-800 to-forest"
      extraContent={
        <FadeIn>
          <p className="mx-auto mt-8 max-w-2xl text-center text-base font-medium italic text-forest">
            {t("mission")}
          </p>
        </FadeIn>
      }
    />
  );
}
