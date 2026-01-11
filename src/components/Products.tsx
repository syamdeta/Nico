import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  Package,
} from "lucide-react";
import {
  products,
  categories,
  type Product,
  type CategoryId,
} from "@/data/products";

/* ---------------- SWIPE HELPERS ---------------- */
const swipeConfidenceThreshold = 80;
const swipePower = (offset: number, velocity: number) =>
  Math.abs(offset) * velocity;

/* ---------------- PRODUCT MODAL ---------------- */
const ProductModal = ({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[999] flex items-start md:items-center justify-center px-4 py-6"
    onClick={onClose}
  >
    <div className="absolute inset-0 bg-background/80 backdrop-blur-lg" />

    <motion.div
      initial={{ scale: 0.95, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.95, y: 20 }}
      transition={{ type: "spring", damping: 22 }}
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-6xl max-h-[80vh] glass-card rounded-3xl border border-border/50 overflow-hidden flex flex-col"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/60"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="grid md:grid-cols-2 h-full min-h-0">
        <div className="relative h-56 md:h-full">
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div className="min-h-0 h-full overflow-y-auto p-6 md:p-8 space-y-6">
          <span className="inline-block text-xs px-3 py-1 rounded-full bg-primary/20 text-primary">
            {categories.find((c) => c.id === product.category)?.name}
          </span>

          <h2 className="text-2xl md:text-3xl font-bold">
            {product.name}
          </h2>

          <p className="text-primary font-medium">
            {product.tagline}
          </p>

          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <div>
            <h4 className="font-semibold mb-3">Key Benefits</h4>
            <ul className="space-y-2">
              {product.benefits.map((b, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <Check className="w-4 h-4 text-secondary mt-0.5" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-muted/50 border border-border/50">
            <div className="flex gap-2 items-center mb-1">
              <Package className="w-4 h-4 text-primary" />
              <span className="font-semibold text-sm">
                Usage Instructions
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {product.usage}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  </motion.div>
);

/* ---------------- MAIN COMPONENT ---------------- */
const Products = () => {
  const [activeCategory, setActiveCategory] =
    useState<CategoryId>(categories[0].id);
  const [selected, setSelected] = useState<Product | null>(null);
  const [index, setIndex] = useState(0);

  const filteredProducts = products.filter(
    (p) => p.category === activeCategory
  );

  return (
    <section
      id="products"
      className="pt-32 pb-24 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 space-y-20">

        {/* SECTION TITLE */}
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold">
            Revolutionary{" "}
            <span className="text-gradient">Innovations</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Science-driven products engineered for sustainable
            aquaculture growth and farmer success.
          </p>
        </div>

        {/* CATEGORY TABS */}
        <div className="flex gap-4 justify-center flex-wrap">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveCategory(c.id);
                setIndex(0);
              }}
              className={`px-6 py-3 rounded-xl font-semibold ${
                activeCategory === c.id
                  ? "bg-gradient-to-r from-primary to-secondary text-primary-foreground"
                  : "glass-card hover:bg-card/80"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* PRODUCT SLIDER */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-12">
            {categories.find((c) => c.id === activeCategory)?.name}{" "}
            <span className="text-gradient">Products</span>
          </h3>

          <div className="relative h-[560px] flex items-center justify-center overflow-hidden">

            {filteredProducts.map((p, i) => {
              const total = filteredProducts.length;
              const offset = (i - index + total) % total;

              let transform: any = {};
              let zIndex = 0;
              let opacity = 0;

              if (offset === 0) {
                transform = { x: 0, y: 0, scale: 1.4 };
                zIndex = 20;
                opacity = 1;
              } else if (offset === 1) {
                transform = { x: 260, y: -120, scale: 0.9 };
                zIndex = 15;
                opacity = 0.7;
              } else if (offset === 2) {
                transform = { x: 520, y: -40, scale: 0.7 };
                zIndex = 10;
                opacity = 0.4;
              } else if (offset === total - 1) {
                transform = { x: -260, y: 140, scale: 0.9 };
                zIndex = 15;
                opacity = 0.7;
              } else if (offset === total - 2) {
                transform = { x: -520, y: 40, scale: 0.7 };
                zIndex = 10;
                opacity = 0.4;
              }

              return (
                <motion.div
                  key={p.id}
                  className="absolute cursor-pointer"
                  animate={{ ...transform, opacity }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  style={{ zIndex }}
                  drag={offset === 0 ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(e, { offset, velocity }) => {
                    const swipe = swipePower(offset.x, velocity.x);
                    if (swipe < -swipeConfidenceThreshold) {
                      setIndex((prev) => (prev + 1) % total);
                    } else if (swipe > swipeConfidenceThreshold) {
                      setIndex(
                        (prev) => (prev - 1 + total) % total
                      );
                    }
                  }}
                  onClick={() => {
                    setIndex(i);
                    setSelected(p);
                  }}
                >
                  <div className="w-80 glass-card rounded-2xl overflow-hidden shadow-2xl">
                    <img
                      src={p.image}
                      className="h-44 w-full object-cover"
                      draggable={false}
                    />
                    <div className="p-4 text-center">
                      <h4 className="font-semibold text-lg">
                        {p.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {p.tagline}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {filteredProducts.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setIndex(
                      (index - 1 + filteredProducts.length) %
                        filteredProducts.length
                    )
                  }
                  className="absolute left-4 z-30 glass-card p-3 hidden md:flex"
                >
                  <ChevronLeft />
                </button>

                <button
                  onClick={() =>
                    setIndex(
                      (index + 1) %
                        filteredProducts.length
                    )
                  }
                  className="absolute right-4 z-30 glass-card p-3 hidden md:flex"
                >
                  <ChevronRight />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProductModal
            product={selected}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Products;
