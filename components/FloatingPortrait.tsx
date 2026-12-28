import Image from "next/image";

export default function FloatingPortrait({ alt }: { alt: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface-subtle">
      <Image
        src="/images/profile.png"
        alt={alt}
        width={978}
        height={1305}
        sizes="(min-width: 768px) 400px, 384px"
        className="block h-auto w-full grayscale"
      />
    </div>
  );
}
