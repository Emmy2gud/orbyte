import Image from "next/image";

export function OrbyteLogo({
  className = "",
  size = 40,
}: {
  className?: string;
  size?: number;
}) {
  // Original aspect ratio of the left cropped logo is 244x200 (~1.22)
  const width = Math.round(size * 1.22);
  const height = size;

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      <Image
        src="/logo.png"
        alt="Orbyte Logo"
        width={width}
        height={height}
        className="object-contain drop-shadow-sm select-none"
        priority
      />
    </div>
  );
}

export function OrbyteLogoFull({
  className = "",
  size = 36,
  theme = "dark-text",
}: {
  className?: string;
  size?: number;
  theme?: "dark-text" | "light-text";
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <OrbyteLogo size={size} />
      <div className="flex flex-col">
        <span
          className={`font-black tracking-tight font-sans leading-none ${
            theme === "light-text" ? "text-white" : "text-slate-900"
          }`}
          style={{ fontSize: `${Math.round(size * 0.6)}px` }}
        >
          orbyte
        </span>
        <span
          className={`text-[9px] font-semibold tracking-widest uppercase transition-opacity ${
            theme === "light-text" ? "text-cyan-300" : "text-blue-600"
          }`}
        >
          Digital Engineering
        </span>
      </div>
    </div>
  );
}
