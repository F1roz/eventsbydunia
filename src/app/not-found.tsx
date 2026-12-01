import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="parchment-wash relative grid min-h-[90vh] place-items-center overflow-hidden px-6 pt-24 text-center">
      <div aria-hidden className="arch-lines pointer-events-none absolute bottom-[-30%] left-1/2 h-[90%] w-[90%] -translate-x-1/2 rounded-t-full text-sand opacity-50" />
      <div className="relative">
        <p className="eyebrow text-gold">Page not found</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,8rem)]">This moment <em>drifted</em> away.</h1>
        <p className="mx-auto mt-6 max-w-md text-cocoa">The page you&apos;re looking for doesn&apos;t exist — but there&apos;s plenty of beauty back home.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="/">Return home</Button>
          <Button href="/portfolio" variant="ghost">View portfolio</Button>
        </div>
      </div>
    </section>
  );
}
