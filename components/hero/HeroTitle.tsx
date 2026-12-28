export default function HeroTitle({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return <h1 className={className}>{children}</h1>;
}
