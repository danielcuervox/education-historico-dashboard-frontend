import Image from "next/image";

export function OrtopalmaDashboardHeader() {
  return (
    <div className="w-full border-b border-neutral-800 bg-black text-white">
      <header>
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="shrink-0 rounded-md bg-white px-4 py-2.5">
              <Image
                src="/ortopalma-logo.png"
                alt="Ortopalma"
                width={220}
                height={64}
                className="h-auto w-[min(100%,220px)]"
                priority
              />
            </div>
            <div
              className="hidden h-12 w-px shrink-0 bg-neutral-600 sm:block"
              aria-hidden
            />
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Ortopalma Dashboard
              </h2>
              <p className="mt-1 text-sm text-neutral-400 sm:text-base">
                Google Analytics y Notez-Nous.
              </p>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}