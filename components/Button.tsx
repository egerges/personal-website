import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

import { cn } from "@lib/utils";

interface ButtonProps {
  text: string;
  link: string;
  variant?: "primary" | "secondary";
}

const Button: React.FC<ButtonProps> = ({ text, link, variant = "primary" }) => {
  const buttonStyles = cn(
    "group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm sm:text-base font-semibold transition-all duration-300 active:scale-[0.98]",
    variant === "primary"
      ? "border border-white/15 bg-white/[0.04] text-white hover:bg-white/[0.08] hover:border-white/25"
      : "bg-white text-ink-950 hover:bg-zinc-200 hover:shadow-glow-blue"
  );

  return (
    <Link href={link} className={buttonStyles}>
      {text}
      <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
};

export default Button;
