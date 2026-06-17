function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
    >
      <path
        d="M5 2L10 7L5 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-[11px] font-bold tracking-[0.22em] text-white uppercase">
        {children}
      </h3>
      <span className="mt-3 block h-px w-10 bg-white/50" aria-hidden />
    </div>
  );
}

function LsceLogo() {
  return (
    <svg
      width="72"
      height="56"
      viewBox="0 0 72 56"
      fill="none"
      aria-hidden
      className="shrink-0"
    >
      <path d="M8 44 L22 8 L36 44 Z" stroke="white" strokeWidth="1.5" fill="none" />
      <path d="M36 44 L50 8 L64 44 Z" stroke="white" strokeWidth="1.5" fill="none" />
      <path
        d="M34 44 C34 40 36 36 40 34 C44 36 46 40 46 44"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
      />
      <ellipse cx="40" cy="46" rx="3.5" ry="5" fill="white" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="currentColor"
      aria-hidden
    >
      <path d="M3.5 6.5h2.5v8.5H3.5V6.5zm1.25-4a1.45 1.45 0 110 2.9 1.45 1.45 0 010-2.9zM7.25 6.5h2.4v1.15h.05c.35-.65 1.2-1.35 2.45-1.35 2.6 0 3.1 1.7 3.1 3.95v4.75H12.4v-4.2c0-1-.02-2.3-1.4-2.3-1.4 0-1.6 1.1-1.6 2.25v4.25H7.25V6.5z" />
    </svg>
  );
}

const servicesCol1 = [
  { label: "Groundwater Resources", href: "#service-1" },
  { label: "Wells & Pump Stations", href: "#service-2" },
  { label: "Treatment, Storage & Distribution", href: "#service-3" },
] as const;

const servicesCol2 = [
  { label: "Environmental", href: "#service-4" },
  { label: "Modeling", href: "#service-5" },
  { label: "Data Management Systems", href: "#service-6" },
] as const;

const otherLocations = [
  "Roseville, CA",
  "Daly City, CA",
  "Chico, CA",
  "Boise, ID",
] as const;

export default function FooterSection() {
  return (
    <footer className="relative z-10" aria-label="Site footer">
      <div className="relative overflow-hidden bg-[#1c2c3d] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          aria-hidden
          style={{
            backgroundImage: "url(/environment.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="relative mx-auto max-w-[1400px] px-6 pt-14 pb-16 sm:px-10 sm:pt-16 sm:pb-20 lg:px-14 lg:pt-20 lg:pb-24">
          {/* Top tier */}
          <div className="grid gap-12 lg:grid-cols-[1fr_auto_1fr] lg:items-start lg:gap-16">
            <div>
              <FooterHeading>Address</FooterHeading>
              <address className="not-italic">
                <p className="text-sm font-bold tracking-wide text-white uppercase">
                  Luhdorff &amp; Scalmanini
                </p>
                <p className="text-sm font-bold tracking-wide text-white uppercase">
                  Consulting Engineers
                </p>
                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  500 1st Street Woodland,
                  <br />
                  California 95695
                </p>
              </address>
              <a
                href="https://maps.google.com/?q=500+1st+Street+Woodland+CA+95695"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Get Directions
                <span className="transition-transform group-hover:translate-x-0.5">
                  <ArrowIcon />
                </span>
              </a>
            </div>

            <div className="flex items-center justify-center gap-5 lg:px-8">
              <LsceLogo />
              <div>
                <p className="font-serif text-[clamp(1.1rem,2vw,1.35rem)] font-bold leading-tight text-white">
                  Luhdorff &amp; Scalmanini
                </p>
                <p className="mt-1 text-sm text-white/75">Consulting Engineers</p>
              </div>
            </div>

            <div>
              <FooterHeading>Connect</FooterHeading>
              <ul className="space-y-2 text-sm leading-relaxed text-white/75">
                <li>
                  <span className="font-semibold tracking-wide text-white/90 uppercase">
                    Phone:
                  </span>{" "}
                  <a
                    href="tel:5306610109"
                    className="transition-colors hover:text-white"
                  >
                    (530) 661-0109
                  </a>
                </li>
                <li>
                  <span className="font-semibold tracking-wide text-white/90 uppercase">
                    Fax:
                  </span>{" "}
                  (530) 661-6806
                </li>
                <li>
                  <span className="font-semibold tracking-wide text-white/90 uppercase">
                    Email:
                  </span>{" "}
                  <a
                    href="mailto:admin@lsce.com"
                    className="transition-colors hover:text-white"
                  >
                    ADMIN@LSCE.COM
                  </a>
                </li>
              </ul>
              <a
                href="https://www.linkedin.com/company/luhdorff-scalmanini-consulting-engineers"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex text-white/80 transition-colors hover:text-white"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          <div className="my-12 h-px bg-white/15 sm:my-14 lg:my-16" aria-hidden />

          {/* Bottom tier */}
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <FooterHeading>Services</FooterHeading>
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
                <ul className="space-y-3">
                  {servicesCol1.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-3">
                  {servicesCol2.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-sm text-white/75 transition-colors hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <FooterHeading>Other Locations</FooterHeading>
              <div className="grid gap-8 sm:grid-cols-2 sm:gap-12">
                <ul className="space-y-3">
                  {otherLocations.map((city) => (
                    <li key={city} className="text-sm text-white/75">
                      {city}
                    </li>
                  ))}
                </ul>
                <div className="text-sm leading-relaxed text-white/75">
                  <p className="font-semibold text-white/90">Roseville Office</p>
                  <p className="mt-3">1430 Blue Oaks Boulevard, Suite 225</p>
                  <p>Roseville, CA 95747</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
