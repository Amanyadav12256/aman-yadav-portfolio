import { profile } from "@/data/site";

const sizes = {
  md: "size-9 rounded-xl text-sm",
  sm: "size-8 rounded-lg text-xs",
} as const;

export default function Logo({ size = "md" }: { size?: keyof typeof sizes }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center bg-linear-to-br from-accent-strong to-accent-deep font-display font-extrabold tracking-tight text-white shadow-[0_4px_14px_rgb(29_78_216/0.45)] ${sizes[size]}`}
    >
      {profile.initials}
    </span>
  );
}
