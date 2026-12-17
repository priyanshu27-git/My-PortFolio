import { stats, recognitions } from "../data/achievements";

const Achievements = () => {
  return (
    <section
      id="achievements"
      className="relative py-20 lg:py-28 px-4 sm:px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-14 animate-fade-in">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">
            Milestones
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Achievements &amp; Certifications
          </h2>

          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Verified competitive programming metrics, hackathon results,
            certifications, and technical training.
          </p>
        </div>

        {/* 4-Stat Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-12 lg:mb-14">
          {stats.map((stat, index) => (
            <div
              key={stat.title}
              className="group rounded-xl border border-border
              bg-card/40 backdrop-blur-sm
              px-4 sm:px-5 py-6 sm:py-7 text-center
              hover:border-primary/40
              transition-all duration-500
              hover:-translate-y-1
              animate-fade-in"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>

              <h3 className="text-xs sm:text-sm md:text-base font-semibold text-foreground">
                {stat.title}
              </h3>

              <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 sm:mt-2">
                {stat.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications & Recognition */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <h3 className="text-lg sm:text-xl font-semibold text-foreground">
            Certifications &amp; Recognition
          </h3>
          <div className="hidden sm:block h-px flex-1 bg-border/70" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {recognitions.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group relative rounded-2xl border
                ${item.featured ? "border-primary/40" : "border-border"}
                bg-card/40 backdrop-blur-sm
                p-6 sm:p-7
                hover:border-primary/50
                transition-all duration-500
                hover:-translate-y-1
                animate-fade-in`}
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >
                {/* Featured Badge */}
                {item.featured && (
                  <span
                    className="absolute -top-3 right-4
                    px-3.5 py-1 rounded-full
                    bg-primary text-primary-foreground
                    text-xs font-semibold"
                  >
                    Verified
                  </span>
                )}

                {/* Top Row */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl
                    flex items-center justify-center
                    border
                    ${
                      item.featured
                        ? "bg-primary/10 border-primary/20"
                        : "bg-secondary border-border"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 sm:w-7 sm:h-7 ${
                        item.featured
                          ? "text-primary"
                          : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">
                    {item.year}
                  </span>
                </div>

                {/* Category & Issuer */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex px-3 py-1 rounded-full
                    border border-border
                    text-xs font-medium
                    text-muted-foreground"
                  >
                    {item.category}
                  </span>
                  <span className="text-xs text-primary/90 font-medium">
                    {item.issuer}
                  </span>
                </div>

                {/* Title */}
                <h4
                  className="text-lg sm:text-xl font-bold
                  text-foreground
                  leading-snug
                  mb-3
                  group-hover:text-primary
                  transition-colors duration-300"
                >
                  {item.title}
                </h4>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div
                  className="absolute bottom-0 left-7 right-7
                  h-px bg-primary/0
                  group-hover:bg-primary/40
                  transition-all duration-500"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
