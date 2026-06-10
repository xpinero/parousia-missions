import { useTranslations } from "next-intl";
import { ProgramPage } from "@/components/programs/ProgramPage";
import { FadeIn } from "@/components/ui/FadeIn";

const services = ["education", "labour", "market"];

export default function AgriculturePage() {
  const t = useTranslations("programs.agriculture");

  return (
    <ProgramPage
      programKey="agriculture"
      serviceKeys={services}
      gradient="from-lime-700 to-forest"
      extraContent={
        <FadeIn>
          <p className="mx-auto mt-8 max-w-2xl text-center text-base text-warm-gray">
            {t("location")}
          </p>
        </FadeIn>
      }
    />
  );
}
