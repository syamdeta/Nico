import { motion } from "framer-motion";

const timeline = [
  {
    year: "2014",
    title: "Where It Started",
    text: "Nico Bio Healthcare began with a clear purpose — to bring scientifically proven solutions to aquaculture farming and solve real pond-level problems."
  },
  {
    year: "2017",
    title: "Science & Field Research",
    text: "With continuous R&D and on-ground trials, our formulations evolved to address mineral imbalance, water quality, and animal health challenges."
  },
  {
    year: "2020",
    title: "Farmer Trust Built",
    text: "Our products earned trust through consistent performance, helping farmers improve survival rates, growth, and pond ecology."
  },
  {
    year: "Today",
    title: "Growing Beyond Borders",
    text: "Nico Bio solutions are now used across multiple regions and countries, supporting sustainable and modern aquaculture practices."
  }
];

const About = () => {
  return (
    <section
      id="about"
      className="relative pt-16 pb-28 bg-background overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">

        {/* TOP STORY SECTION */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-28">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-base uppercase tracking-[0.25em] text-primary mb-5 font-medium">
              Our Story
            </p>

            <h2 className="text-5xl md:text-6xl font-semibold leading-tight mb-6">
              Built on Science.
              <br />
              <span className="text-gradient">Proven in Real Ponds.</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              We focus on practical, science-led aquaculture solutions that help
              farmers maintain healthier ponds, improve survival, and achieve
              consistent results in real farming conditions.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="/girlwithaquamin.png"
              alt="Aquaculture ponds"
              className="w-full h-[420px] object-cover shadow-2xl"
            />
          </motion.div>
        </div>

        {/* CENTER TIMELINE */}
        <div className="relative max-w-5xl mx-auto">

          {/* CENTER LINE */}
          <div className="absolute left-1/2 top-0 h-full w-px bg-border" />

          <div className="space-y-24">
            {timeline.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex ${
                    isLeft ? "justify-start" : "justify-end"
                  }`}
                >
                  {/* DOT */}
                  <span className="absolute left-1/2 -translate-x-1/2 top-2 w-4 h-4 rounded-full bg-primary" />

                  {/* CONTENT CARD */}
                  <div
                    className={`w-full md:w-[45%] ${
                      isLeft ? "pr-12 text-right" : "pl-12 text-left"
                    }`}
                  >
                    <p className="text-sm font-medium text-primary mb-2 tracking-wide">
                      {item.year}
                    </p>

                    <h3 className="text-2xl font-semibold mb-3">
                      {item.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
