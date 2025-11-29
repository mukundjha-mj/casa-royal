import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { UtensilsCrossed, Palette, Music, Camera, Users, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: UtensilsCrossed,
    title: "Catering Services",
    description: "Exquisite in-house catering with customizable veg & non-veg menus. Multi-cuisine options available.",
    price: "Starting ₹1,500/plate",
    features: ["Live Counters", "Custom Menus", "Premium Beverages", "Dessert Station"],
  },
  {
    icon: Palette,
    title: "Décor & Setup",
    description: "Transform your vision into reality with our professional décor team. Theme-based setups available.",
    price: "Custom Packages",
    features: ["Floral Arrangements", "Stage Design", "Lighting Effects", "Theme Decoration"],
  },
  {
    icon: Music,
    title: "Entertainment",
    description: "Complete audio-visual support with professional DJ, live music, and sound systems.",
    price: "Add-on Available",
    features: ["Professional DJ", "Sound System", "LED Screens", "Dance Floor Lighting"],
  },
  {
    icon: Camera,
    title: "Photography",
    description: "Capture every moment with our partner photography and videography services.",
    price: "Package Rates",
    features: ["Pre-wedding Shoot", "Candid Coverage", "Drone Photography", "Same-day Edits"],
  },
  {
    icon: Users,
    title: "Guest Management",
    description: "Seamless guest handling with valet parking, seating arrangements, and hospitality services.",
    price: "Included",
    features: ["Valet Parking", "Guest Reception", "Seating Plans", "Security Services"],
  },
  {
    icon: Gift,
    title: "Complete Packages",
    description: "All-inclusive wedding and event packages tailored to your budget and requirements.",
    price: "Contact for Quote",
    features: ["Venue + Catering", "Décor Included", "Entertainment", "Photography"],
  },
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="section-padding bg-secondary" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            What We Offer
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-secondary-foreground mt-3 mb-4">
            Services & <span className="text-gold-gradient">Packages</span>
          </h2>
          <p className="text-secondary-foreground/70">
            From catering to décor, entertainment to guest management — we offer 
            comprehensive services to make your event truly memorable.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-charcoal-light border border-secondary-foreground/10 p-8 hover:border-primary/30 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="font-heading font-semibold text-xl text-secondary-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-secondary-foreground/60 text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Price Badge */}
              <div className="inline-block bg-primary/10 px-3 py-1 mb-4">
                <span className="text-primary text-sm font-medium">{service.price}</span>
              </div>

              {/* Features List */}
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-secondary-foreground/50 text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <p className="text-secondary-foreground/60 mb-6">
            Want a custom package tailored to your needs?
          </p>
          <Button variant="hero" size="lg" onClick={scrollToContact}>
            Get Custom Quote
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
