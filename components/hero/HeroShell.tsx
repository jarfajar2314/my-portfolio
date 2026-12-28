export default function HeroShell({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="relative scroll-mt-16">
      <div className="mx-auto w-full max-w-5xl px-6 pt-16 pb-20 md:px-8 md:pt-24 md:pb-24">
        {children}
      </div>
    </section>
  );
}
