import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import venueDecorated from "@/assets/venue-decorated.jpg";
import venueSeating from "@/assets/venue-seating.jpg";
import venueLights from "@/assets/venue-lights.jpg";
import venueTable from "@/assets/venue-table.jpg";
import venueEntrance from "@/assets/venue-entrance.jpg";
import venueExterior from "@/assets/venue-exterior.jpg";

const galleryImages = [
  { src: venueDecorated, alt: "Decorated wedding hall at Casa Royal" },
  { src: venueSeating, alt: "Elegant seating arrangement" },
  { src: venueLights, alt: "Beautiful lighting and ambience" },
  { src: venueTable, alt: "Banquet table setup" },
  { src: venueEntrance, alt: "Casa Royal venue entrance" },
  { src: venueExterior, alt: "Exterior view of Casa Royal Banquet" },
];

export const GalleryPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-cream-dark" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Visual Tour
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
            Glimpse of <span className="text-gold-gradient">Elegance</span>
          </h2>
          <p className="text-muted-foreground">
            Explore our beautifully designed spaces and see how we transform 
            venues for unforgettable celebrations.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden group cursor-pointer"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-48 md:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/40 transition-colors duration-300" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="default" size="lg" asChild>
            <Link to="/gallery" className="inline-flex items-center gap-2">
              Explore Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
