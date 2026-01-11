import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative pt-[72px] pb-24 bg-background overflow-hidden"
    >
      {/* BRAND WATERMARK */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="text-[18rem] font-bold text-foreground/5 tracking-tight">
          NICO
        </span>
      </div>

      {/* GRADIENT DEPTH */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm uppercase tracking-widest text-primary mb-3">
              Welcome to
            </p>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight mb-4">
              Nico Bio
              <br />
              <span className="text-gradient">Healthcare</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl mb-8">
              Science-driven aquaculture solutions improving water quality,
              animal health, and sustainable farming outcomes.
            </p>

            <a
              href="#story"
              className="inline-flex items-center px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium shadow-lg hover:shadow-xl transition"
            >
              Our Story
            </a>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center items-center min-h-[420px]"
          >
            <img
              src="/images/hero-aquaculture.png"
              alt="Aquaculture"
              className="w-[420px] shadow-[0_40px_90px_rgba(0,0,0,0.25)]"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
