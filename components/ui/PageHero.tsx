import { FadeIn } from "./FadeIn";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  gradient?: string;
}

export function PageHero({
  title,
  subtitle,
  gradient = "from-forest to-forest-light",
}: PageHeroProps) {
  return (
    <div className={`bg-gradient-to-br ${gradient} py-20 md:py-28`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <h1 className="text-4xl font-bold tracking-tight text-cream md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-2xl text-lg text-cream/85 md:text-xl">
              {subtitle}
            </p>
          )}
        </FadeIn>
      </div>
    </div>
  );
}
