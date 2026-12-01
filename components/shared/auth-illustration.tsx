import { GraduationCap } from "lucide-react";

export function AuthIllustration() {
  return (
    <section className="relative hidden min-h-svh flex-col justify-between overflow-hidden bg-muted/50 p-10 lg:flex xl:p-14">
      {/* Branding */}
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <GraduationCap className="size-6" />
        </div>

        <span className="text-lg font-semibold tracking-tight">
          School Management
        </span>
      </div>

      {/* Illustration */}
      <div className="relative z-10 mx-auto w-full max-w-lg">
        <svg
          viewBox="0 0 520 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          role="img"
          aria-label="Illustration of a school building"
        >
          {/* Ground */}
          <path
            d="M35 340H485"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* School building */}
          <path
            d="M105 175L260 85L415 175V330H105V175Z"
            className="fill-background stroke-border"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M80 180L260 75L440 180"
            className="stroke-primary"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Roof detail */}
          <path
            d="M235 90V55H285V90"
            className="fill-primary/15 stroke-primary"
            strokeWidth="3"
          />

          {/* Windows */}
          {[145, 225, 305].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y="205"
                width="48"
                height="48"
                rx="5"
                className="fill-primary/10 stroke-primary/50"
                strokeWidth="2"
              />
              <path
                d={`M${x + 24} 205V253 M${x} 229H${x + 48}`}
                className="stroke-primary/40"
                strokeWidth="2"
              />
            </g>
          ))}

          {/* Door */}
          <rect
            x="230"
            y="270"
            width="60"
            height="60"
            rx="5"
            className="fill-primary/15 stroke-primary"
            strokeWidth="2"
          />
          <circle cx="278" cy="301" r="3" className="fill-primary" />

          {/* Side trees */}
          <path
            d="M65 330V255"
            className="stroke-primary/60"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="65" cy="240" r="25" className="fill-primary/15" />
          <circle cx="45" cy="255" r="17" className="fill-primary/20" />
          <circle cx="85" cy="255" r="17" className="fill-primary/20" />

          <path
            d="M455 330V255"
            className="stroke-primary/60"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="455" cy="240" r="25" className="fill-primary/15" />
          <circle cx="435" cy="255" r="17" className="fill-primary/20" />
          <circle cx="475" cy="255" r="17" className="fill-primary/20" />

          {/* Decorative book */}
          <rect
            x="35"
            y="55"
            width="55"
            height="42"
            rx="5"
            className="fill-primary/15 stroke-primary/50"
            strokeWidth="2"
          />
          <path
            d="M62 57V95"
            className="stroke-primary/50"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Message */}
      <div className="relative z-10 max-w-lg">
        <h1 className="text-3xl font-semibold tracking-tight xl:text-4xl">
          Manage your school.
          <span className="block text-primary">Simplify your work.</span>
        </h1>

        <p className="mt-4 max-w-md leading-7 text-muted-foreground">
          A central place to manage students, teachers, attendance, and
          academic activities efficiently.
        </p>
      </div>
    </section>
  );
}