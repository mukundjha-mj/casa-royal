import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, UtensilsCrossed, Car, Music, Calendar, Sparkles } from "lucide-react";
import venueEntrance from "@/assets/venue-entrance.jpg";

const features = [
  {
    icon: Building2,
    title: "Spacious AC Halls",
    description: "Multiple floors with premium air-conditioned venues",
  },
  {
    icon: UtensilsCrossed,
    title: "In-House Catering",
    description: "Customizable veg & non-veg menu options",
  },
  {
    icon: Car,
    title: "Ample Parking",
    description: "Valet service & easy accessibility",
  },
  {
    icon: Music,
    title: "Full Event Support",
    description: "DJ, lighting, décor & seating arrangements",
  },
  {
    icon: Calendar,
    title: "All Occasions",
    description: "Weddings, receptions, corporate & parties",
  },
  {
    icon: Sparkles,
    title: "Premium Décor",
    description: "Elegant setups tailored to your vision",
  },
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-cream" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src={venueEntrance}
                alt="Casa Royal Banquet entrance in Mayapuri, Delhi"
                className="w-full h-[500px] object-cover shadow-elegant-lg"
              />
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-primary -z-10" />
            </div>
            {/* Stats overlay */}
            <div className="absolute -bottom-8 left-8 bg-secondary p-6 shadow-elegant-lg">
              <div className="text-center">
                <span className="text-4xl font-heading font-bold text-primary">15+</span>
                <p className="text-secondary-foreground/80 text-sm mt-1">Years of Excellence</p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary font-medium tracking-widest uppercase text-sm">
              Why Choose Us
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-6">
              Your Perfect Venue in the
              <span className="text-gold-gradient"> Heart of Delhi</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Casa Royal Banquet at C-102, Mayapuri Industrial Area offers multiple AC-halls, 
              in-house catering, seamless décor & AV support — perfect for weddings, corporate 
              events, family celebrations, and everything in between. Experience the perfect 
              blend of elegance, convenience, and exceptional service.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary transition-colors duration-300">
                    <feature.icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
