import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Users, Snowflake, Wifi, Zap, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import venueSeating from "@/assets/venue-seating.jpg";
import venueLights from "@/assets/venue-lights.jpg";
import venueTable from "@/assets/venue-table.jpg";

const venues = [
  {
    name: "Grand Ballroom",
    floor: "Ground Floor",
    image: venueSeating,
    seating: "200-300",
    floating: "400-500",
    area: "8,000 sq ft",
    features: ["Central AC", "Dedicated Stage", "Dance Floor", "Separate Entrance"],
    description: "Our largest venue, perfect for grand weddings and large corporate events.",
  },
  {
    name: "Royal Hall",
    floor: "First Floor",
    image: venueLights,
    seating: "100-150",
    floating: "200-250",
    area: "5,000 sq ft",
    features: ["Central AC", "Private Lounge", "Bridal Room", "Lift Access"],
    description: "Elegant mid-sized hall ideal for receptions and social gatherings.",
  },
  {
    name: "Heritage Room",
    floor: "Second Floor",
    image: venueTable,
    seating: "50-80",
    floating: "100-120",
    area: "3,000 sq ft",
    features: ["Split AC", "Intimate Setting", "Panoramic View", "Private Balcony"],
    description: "Cozy space for intimate celebrations, birthday parties, and small corporate meetings.",
  },
];

export const VenuesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="venues" className="section-padding bg-cream-dark" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Our Venues
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-4">
            Halls & <span className="text-gold-gradient">Capacity</span>
          </h2>
          <p className="text-muted-foreground">
            Choose from our range of versatile venues, each designed to accommodate 
            events of different scales with elegance and comfort.
          </p>
        </motion.div>

        {/* Venues Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {venues.map((venue, index) => (
            <motion.div
              key={venue.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-card border border-border overflow-hidden shadow-elegant hover:shadow-elegant-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={venue.image}
                  alt={`${venue.name} at Casa Royal Banquet`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-secondary/90 px-3 py-1">
                  <span className="text-primary text-xs font-medium tracking-wider uppercase">
                    {venue.floor}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                  {venue.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {venue.description}
                </p>

                {/* Capacity Info */}
                <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <div>
                      <span className="text-xs text-muted-foreground block">Seating</span>
                      <span className="text-sm font-semibold text-foreground">{venue.seating}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <div>
                      <span className="text-xs text-muted-foreground block">Floating</span>
                      <span className="text-sm font-semibold text-foreground">{venue.floating}</span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {venue.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs bg-muted px-2 py-1 text-muted-foreground"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={scrollToContact}
                >
                  Check Availability
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { icon: Snowflake, label: "Fully Air Conditioned" },
            { icon: Zap, label: "Power Backup" },
            { icon: Wifi, label: "High-Speed WiFi" },
            { icon: Square, label: "Flexible Layouts" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 bg-card p-4 border border-border"
            >
              <item.icon className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-foreground">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
