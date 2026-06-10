import Image from "next/image";
import { Link } from "@/i18n/navigation";

type LogoVariant = "full" | "icon";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  href?: string;
}

export function Logo({ variant = "full", className = "", href = "/" }: LogoProps) {
  const isFull = variant === "full";

  const image = (
    <Image
      src={isFull ? "/images/logo-full.png" : "/images/logo-icon.png"}
      alt="Parousia Mission"
      width={isFull ? 200 : 40}
      height={isFull ? 50 : 40}
      className={`object-contain ${isFull ? "h-10 w-auto sm:h-12" : "h-10 w-10"} ${className}`}
      priority
    />
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex shrink-0 items-center">
        {image}
      </Link>
    );
  }

  return <div className="inline-flex shrink-0 items-center">{image}</div>;
}
