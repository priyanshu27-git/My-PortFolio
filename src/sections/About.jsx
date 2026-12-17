import {
  Layers,
  ShieldCheck,
  FlaskConical,
  Terminal,
  GraduationCap,
  Calendar,
  MapPin,
} from "lucide-react";

const engineeringFocus = [
  {
    icon: Layers,
    title: "Full-Stack Systems",
    description:
      "Designing end-to-end React, Node.js, Express.js, and MongoDB applications with JWT authentication, REST APIs, and Supabase media storage.",
  },
  {
    icon: ShieldCheck,
    title: "Geospatial & RBAC Backend",
    description:
      "Building 6-role RBAC authorization models, interactive Leaflet polygon workflows, and MongoDB Atlas 2dsphere GeoJSON spatial indexes.",
  },
  {
    icon: FlaskConical,
    title: "Testing & Reliability",
    description:
      "Validating authorization boundaries and API integrations using Vitest test suites alongside GitHub Actions CI/keep-alive automation.",
  },
  {
    icon: Terminal,
    title: "DSA & Problem Solving",
    description:
      "Strengthening core computer science fundamentals in C++ and Java across 500+ solved DSA problems, LeetCode contests, and Codeforces rounds.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-6 sm:space-y-8">
            <div className="animate-fade-in">
              <span className="text-xl sm:text-2xl font-semibold tracking-wider uppercase">
                About <span className="text-primary">Me</span>
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building production-ready systems,
              <span className="font-serif italic font-normal text-white">
                {" "}
                from schema to UI.
              </span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed animate-fade-in animation-delay-200">
              <p>
                I&apos;m Priyanshu Sahu, a Full Stack Engineer and B.Tech
                Computer Science Engineering student at Baderia Global Institute
                of Engineering and Management in Jabalpur, Madhya Pradesh,
                India, and the builder of BhuSetu and HouseHunt.
              </p>
              <p>
                Working across React, Node.js, Express.js, and MongoDB alongside
                C++ and Java for Data Structures and Algorithms, I focus on
                multi-role RBAC backends, geospatial GeoJSON workflows, Vitest
                integration testing, and reliable cloud deployments.
              </p>
            </div>

            <div className="glass glow-border animate-fade-in animation-delay-300 rounded-2xl p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-center gap-3 mb-5 sm:mb-6">
                <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <GraduationCap
                    size={26}
                    className="text-primary"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                  Education
                </h3>
              </div>

              {/* Education Details */}
              <div className="ml-1 border-l-2 border-primary/30 pl-4 sm:pl-6">
                <h4 className="text-base sm:text-xl font-semibold leading-snug text-foreground">
                  Baderia Global Institute of Engineering and Management
                </h4>

                <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Bachelor of Technology in Computer Science and Engineering
                </p>

                {/* Date and Location */}
                <div className="mt-4 sm:mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar
                      size={17}
                      className="shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>2023 - 2027</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin
                      size={17}
                      className="shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <span>Jabalpur, Madhya Pradesh</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Engineering Focus */}
          <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
            {engineeringFocus.map((item, idx) => (
              <div
                key={item.title}
                className="glass p-5 sm:p-6 rounded-2xl border border-border/60 hover:border-primary/40 transition-colors animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <item.icon
                    className="w-5 h-5 sm:w-6 sm:h-6 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
