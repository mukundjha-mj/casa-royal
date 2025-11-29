import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutSection } from "@/components/home/AboutSection";
import { VenuesSection } from "@/components/home/VenuesSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { BentoSection } from "@/components/home/BentoSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Casa Royal Banquet — Premier Event Venue in Mayapuri, Delhi</title>
        <meta 
          name="description" 
          content="Host your dream wedding, reception, or corporate event at Casa Royal Banquet, Mayapuri, Delhi. Multiple AC halls, in-house catering, capacity up to 500 guests. Book now!" 
        />
        <meta name="keywords" content="banquet hall delhi, wedding venue mayapuri, event venue delhi, casa royal banquet, party hall west delhi" />
        <link rel="canonical" href="https://casaroyal.in" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Casa Royal Banquet — Premier Event Venue in Mayapuri, Delhi" />
        <meta property="og:description" content="Host your dream wedding, reception, or corporate event at Casa Royal Banquet. Multiple AC halls, in-house catering, capacity up to 500 guests." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://casaroyal.in" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EventVenue",
            "name": "Casa Royal Banquet",
            "description": "Premier banquet hall and event venue in Mayapuri, Delhi offering weddings, receptions, corporate events, and parties.",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "C-102, Mayapuri Industrial Area Phase II",
              "addressLocality": "Mayapuri",
              "addressRegion": "Delhi",
              "postalCode": "110064",
              "addressCountry": "IN"
            },
            "maximumAttendeeCapacity": 500,
            "amenityFeature": [
              { "@type": "LocationFeatureSpecification", "name": "Air Conditioning" },
              { "@type": "LocationFeatureSpecification", "name": "Parking" },
              { "@type": "LocationFeatureSpecification", "name": "Catering" },
              { "@type": "LocationFeatureSpecification", "name": "WiFi" }
            ]
          })}
        </script>
      </Helmet>

      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <AboutSection />
          <VenuesSection />
          <BentoSection />
          <ServicesSection />
          <GalleryPreview />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
