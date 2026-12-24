import { profile } from "@/data/site";

const sizes = {
  md: "size-9 rounded-xl text-sm",
  sm: "size-8 rounded-lg text-xs",
} as const;

export default function Logo({ size = "md" }: { size?: keyof typeof sizes }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center bg-accent-strong font-display font-extrabold tracking-tight text-white ${sizes[size]}`}
    >
      {profile.initials}
    </span>
  );
}
