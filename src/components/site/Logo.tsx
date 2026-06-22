import logoUrl from "@/assets/logo.png";

export function Logo({ className = "h-11 w-auto", light = false }: { className?: string; light?: boolean }) {
  return (
    <img
      src={logoUrl}
      alt="Carolina Stump Solutions — We Make Stumps Disappear"
      className={`${className} object-contain ${light ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]" : ""}`}
    />
  );
}
