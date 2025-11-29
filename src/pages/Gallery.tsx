import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import venueDecorated from "@/assets/venue-decorated.jpg";
import venueSeating from "@/assets/venue-seating.jpg";
import venueLights from "@/assets/venue-lights.jpg";
import venueTable from "@/assets/venue-table.jpg";
import venueEntrance from "@/assets/venue-entrance.jpg";
import venueExterior from "@/assets/venue-exterior.jpg";

const galleryImages = [
  { src: venueDecorated, alt: "Beautifully decorated wedding hall at Casa Royal Banquet", category: "Weddings" },
  { src: venueSeating, alt: "Elegant seating arrangement for reception", category: "Setup" },
  { src: venueLights, alt: "Stunning lighting and ambience at Casa Royal", category: "Décor" },
  { src: venueTable, alt: "Premium banquet table setup", category: "Setup" },
  { src: venueEntrance, alt: "Grand entrance of Casa Royal Banquet Mayapuri", category: "Venue" },
  { src: venueExterior, alt: "Exterior view of Casa Royal Banquet hall", category: "Venue" },
  { src: venueDecorated, alt: "Wedding ceremony setup at Casa Royal", category: "Weddings" },
  { src: venueLights, alt: "Reception party lighting at Casa Royal", category: "Décor" },
  { src: venueSeating, alt: "Corporate event seating arrangement", category: "Corporate" },
];

const Gallery = () => {
  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  return (
    <>
      <Helmet>
        <title>Gallery — Casa Royal Banquet | Event Photos & Venue Tour</title>
        <meta 
          name="description" 
          content="Explore our gallery of stunning wedding setups, corporate events, and venue photos at Casa Royal Banquet, Mayapuri, Delhi. See our elegant halls and décor options." 
        />
        <link rel="canonical" href="https://casaroyal.in/gallery" />
      </Helmet>

      <div className="min-h-screen bg-cream">
        <Header />
        
        {/* Hero */}
        <section className="pt-32 pb-16 bg-secondary">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-medium tracking-widest uppercase text-sm">
                Visual Tour
              </span>
              <h1 className="font-heading font-bold text-4xl md:text-5xl text-secondary-foreground mt-3 mb-4">
                Our <span className="text-gold-gradient">Gallery</span>
              </h1>
              <p className="text-secondary-foreground/70 max-w-2xl mx-auto">
                Take a visual tour of Casa Royal Banquet and see how we transform our 
                elegant spaces into unforgettable venues for your celebrations.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="section-padding">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative group overflow-hidden cursor-pointer"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/60 transition-all duration-300 flex items-end justify-start p-6">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                      <span className="text-primary text-xs font-medium tracking-wider uppercase">
                        {image.category}
                      </span>
                      <p className="text-secondary-foreground text-sm mt-1">
                        {image.alt}
                      </p>
                    </div>
                  </div>
                  {/* Category badge */}
                  <div className="absolute top-4 left-4 bg-secondary/90 px-3 py-1">
                    <span className="text-primary text-xs font-medium tracking-wider uppercase">
                      {image.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-center mt-16"
            >
              <p className="text-muted-foreground mb-6">
                Ready to host your event at Casa Royal?
              </p>
              <Button variant="gold" size="lg" onClick={scrollToContact}>
                Book Your Event
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default Gallery;
