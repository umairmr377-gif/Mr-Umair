import { cn } from "@/lib/utils";

interface GradientMeshProps {
  className?: string;
  variant?: "fixed" | "section";
}

export default function GradientMesh({
  className,
  variant = "section",
}: GradientMeshProps) {
  const positionClass =
    variant === "fixed"
      ? "pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      : "pointer-events-none absolute inset-0 -z-10 overflow-hidden";

  return (
    <div className={cn(positionClass, "opacity-80", className)}>
      <div className="absolute -top-40 -left-48 h-[520px] w-[520px] rounded-full bg-[#06b6d4] opacity-25 blur-[280px] mix-blend-soft-light" />
      <div className="absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#374151] opacity-20 blur-[300px] mix-blend-soft-light" />
      <div className="absolute -bottom-48 -right-56 h-[560px] w-[560px] rounded-full bg-[#f59e0b] opacity-25 blur-[320px] mix-blend-soft-light" />
    </div>
  );
}

