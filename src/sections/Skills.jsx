import { skillCategories } from "../data/skills";

export const Skills = () => {
  return (
    <section id="skills" className="relative py-20 lg:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.3em] mb-3">
            My Expertise
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Skills &amp; Technologies
          </h2>

          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Technologies, tools, and concepts I use to build modern, scalable,
            and user-focused applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;

            return (
              <div
                key={category.title}
                className="group relative rounded-2xl border border-border 
                bg-background/40 backdrop-blur-sm p-6 
                hover:border-primary/50 transition-all duration-500
                hover:-translate-y-1 animate-fade-in"
                style={{
                  animationDelay: `${categoryIndex * 150}ms`,
                }}
              >
                {/* Glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 
                  group-hover:opacity-100 transition-opacity duration-500
                  bg-primary/5 pointer-events-none"
                />

                {/* Category Header */}
                <div className="relative flex items-center gap-4 mb-7">
                  <div
                    className="w-12 h-12 rounded-xl 
                    bg-primary/10 border border-primary/20
                    flex items-center justify-center
                    group-hover:bg-primary/15 transition-colors"
                  >
                    <CategoryIcon className="w-6 h-6 text-primary" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>

                    <div className="h-1 w-8 bg-primary rounded-full mt-2" />
                  </div>
                </div>

                {/* Skills */}
                <div
                  className={`relative flex ${
                    category.isList ? "flex-col gap-2" : "flex-wrap gap-3"
                  }`}
                >
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className={`flex items-center gap-2 text-sm text-muted-foreground transition-all duration-300 ${
                          category.isList
                            ? "py-1"
                            : "px-3 py-2 rounded-lg border border-border bg-background/50 hover:text-foreground hover:border-primary/40 hover:bg-primary/5"
                        }`}
                      >
                        {category.isList && <span aria-hidden="true">•</span>}
                        {SkillIcon && <SkillIcon className="w-4 h-4" />}

                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
