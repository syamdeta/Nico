import { motion } from "framer-motion";

const images = [
  "/carousel/image1.jpeg",
  "/carousel/image2.jpeg",
  "/carousel/image3.jpeg",
  "/carousel/image4.jpeg",
  "/carousel/image5.jpeg",
  "/carousel/image6.jpeg",
  "/carousel/image7.jpeg",
  "/carousel/image8.jpeg",
  "/carousel/image9.jpeg",
  "/carousel/image10.jpeg",
  "/carousel/image11.jpeg",
  "/carousel/image12.jpeg",
  "/carousel/image13.jpeg",
  "/carousel/image14.jpeg",
  "/carousel/image15.jpeg",
  "/carousel/image16.jpeg",
];

// Split images into 4 columns
const columns = [
  images.slice(0, 4),
  images.slice(4, 8),
  images.slice(8, 12),
  images.slice(12, 16),
];

const ColumnCarousel = ({
  imgs,
  direction,
}: {
  imgs: string[];
  direction: "up" | "down";
}) => {
  return (
    <div className="overflow-hidden h-[520px]">
      <motion.div
        className="flex flex-col gap-4"
        animate={{
          y: direction === "up" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: 32,          // slow = luxury
          ease: "easeInOut",
          repeat: Infinity,
        }}
      >
        {[...imgs, ...imgs].map((img, i) => (
          <div
            key={i}
            className="
              group
              rounded-3xl
              overflow-hidden
              bg-white
              shadow-[0_10px_30px_rgba(0,0,0,0.06)]
              transition-shadow
              duration-700
              hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)]
            "
          >
            <img
              src={img}
              alt="NicoBio Gallery"
              loading="lazy"
              className="
                w-full
                h-56
                object-cover
                transition-transform
                duration-[5000ms]
                group-hover:scale-105
              "
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const ImageGallerySection = () => {
  return (
    <section className="relative py-40 overflow-hidden bg-white">
      <div className="container mx-auto px-4 space-y-24">

        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
            NicoBio <span className="text-gradient">Gallery</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            A calm look into our facilities, innovation, and the care behind
            everything we build at Nico Bio Healthcare.
          </p>
        </div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white">
          <ColumnCarousel imgs={columns[0]} direction="down" />
          <ColumnCarousel imgs={columns[1]} direction="up" />
          <ColumnCarousel imgs={columns[2]} direction="down" />
          <ColumnCarousel imgs={columns[3]} direction="up" />
        </div>
      </div>

      {/* VERY SOFT OCEAN GLOW */}
      <div className="absolute inset-0 -z-10">
        <div
          className="
            absolute
            top-1/2
            left-1/2
            w-[1000px]
            h-[1000px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-primary/5
            blur-[180px]
          "
        />
      </div>
    </section>
  );
};

export default ImageGallerySection;
