import { Button } from "../components/Button";
import { ArrowRight, Download } from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
  "Supabase",
  "Vitest",
  "Git",
  "GitHub Actions",
  "JWT",
  "Leaflet",
];

// Deterministic particle positions avoid impure random recalculation on re-renders.
const heroDots = Array.from({ length: 30 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  duration: `${16 + (i % 7) * 3}s`,
  delay: `${(i % 5) * 0.9}s`,
}));

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Ambient Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {heroDots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration} ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6 sm:space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs sm:text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Engineer • SDE-1 &amp; Full Stack
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Engineering{" "}
                <span className="text-primary glow-text">Reliable</span>
                <br />
                Full-Stack
                <br />
                <span className="font-serif italic font-normal text-white">
                  web systems.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed animate-fade-in animation-delay-200">
                Hi, I&apos;m Priyanshu Sahu, a Full Stack Engineer based in
                Jabalpur, Madhya Pradesh, India, targeting Software Engineer
                (SDE-1) roles. I built BhuSetu and HouseHunt using React,
                Node.js, and MongoDB with role-based access control, geospatial
                indexing, and automated integration testing.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in animation-delay-300">
              <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton
                className="w-full sm:w-auto"
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/Priyanshu_Sahu_Resume.pdf";
                  link.download = "Priyanshu_Sahu_Resume.pdf";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                <Download className="w-5 h-5" />
                Download Resume
              </AnimatedBorderButton>
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="relative animate-fade-in animation-delay-300">
            <div className="relative max-w-sm sm:max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-full p-2 glow-border">
                <img
                  src="/profile-photo.webp"
                  alt="Priyanshu Sahu"
                  className="w-full aspect-square object-cover rounded-full"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-3 right-2 sm:-bottom-4 sm:-right-4 glass rounded-xl px-4 py-2.5 sm:py-3 animate-float">
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                      Available for SDE-1 / Full Stack
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Marquee */}
        <div className="mt-16 sm:mt-20 animate-fade-in animation-delay-600">
          <p className="text-base sm:text-xl text-muted-foreground mb-5 sm:mb-6 text-center">
            Core Technologies &amp; Stack
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-12 sm:w-32
             bg-gradient-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-12 sm:w-32
             bg-gradient-to-l from-background to-transparent z-10"
            />
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="flex-shrink-0 px-6 sm:px-8 py-3 sm:py-4">
                  <span className="text-lg sm:text-xl font-semibold text-muted-foreground/60 hover:text-muted-foreground transition-colors whitespace-nowrap">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
