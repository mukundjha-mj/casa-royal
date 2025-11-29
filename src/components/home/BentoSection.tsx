import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import venueDecorated from "@/assets/venue-decorated.jpg";
import venueSeating from "@/assets/venue-seating.jpg";
import venueLights from "@/assets/venue-lights.jpg";
import venueTable from "@/assets/venue-table.jpg";
import venueEntrance from "@/assets/venue-entrance.jpg";
import venueExterior from "@/assets/venue-exterior.jpg";

const bentoItems = [
  {
    title: "Weddings & Receptions",
    image: venueDecorated,
    link: "/#contact",
    size: "large",
  },
  {
    title: "Birthday Parties",
    image: venueLights,
    link: "/#contact",
    size: "small",
  },
  {
    title: "Corporate Events",
    image: venueTable,
    link: "/#contact",
    size: "small",
  },
  {
    title: "Menu & Catering",
    image: venueEntrance,
    link: "/#services",
    size: "small",
  },
  {
    title: "Hall Capacities",
    image: venueSeating,
    link: "/#venues",
    size: "small",
  },
  {
    title: "Gallery & Moments",
    image: venueExterior,
    link: "/gallery",
    size: "large",
  },
];

export const BentoSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleClick = (link: string) => {
    if (link.startsWith("/#")) {
      const elementId = link.slice(2);
      const element = document.getElementById(elementId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section className="section-padding bg-cream" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Explore
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
            Your Event, <span className="text-gold-gradient">Our Expertise</span>
          </h2>
          <p className="text-muted-foreground">
            Whatever the occasion, Casa Royal delivers exceptional experiences 
            tailored to your unique celebration.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {bentoItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bento-item ${
                item.size === "large" ? "md:row-span-2 h-[300px] md:h-auto" : "h-[200px] md:h-[250px]"
              }`}
            >
              {item.link.startsWith("/") && !item.link.startsWith("/#") ? (
                <Link to={item.link} className="block w-full h-full relative">
                  <img src={item.image} alt={item.title} />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-semibold text-lg md:text-xl text-secondary-foreground">
                        {item.title}
                      </h3>
                      <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                  </div>
                </Link>
              ) : (
                <button
                  onClick={() => handleClick(item.link)}
                  className="block w-full h-full relative text-left"
                >
                  <img src={item.image} alt={item.title} />
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-semibold text-lg md:text-xl text-secondary-foreground">
                        {item.title}
                      </h3>
                      <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                    </div>
                  </div>
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
