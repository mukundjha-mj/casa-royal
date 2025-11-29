import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Priya & Rahul Sharma",
    event: "Wedding Reception",
    rating: 5,
    quote: "Casa Royal made our dream wedding a reality. The décor was stunning, the food was exceptional, and the staff was incredibly attentive. Our guests are still talking about it!",
  },
  {
    name: "Shivam Arora",
    event: "Corporate Event",
    rating: 5,
    quote: "It's cost effective, supportive and hygienic place. The team went above and beyond to ensure our corporate event was a grand success. Highly recommended!",
  },
  {
    name: "Meera Kapoor",
    event: "Engagement Ceremony",
    rating: 5,
    quote: "The venue is absolutely beautiful and the team is so professional. They handled everything seamlessly. We couldn't have asked for a better place for our engagement.",
  },
  {
    name: "Vikram Malhotra",
    event: "Birthday Celebration",
    rating: 5,
    quote: "Organized my mother's 60th birthday here and it was perfect. The food quality was excellent and the staff was courteous. Will definitely book again!",
  },
];

export const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-secondary" ref={ref}>
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Testimonials
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-secondary-foreground mt-3 mb-4">
            What Our <span className="text-gold-gradient">Clients Say</span>
          </h2>
          <p className="text-secondary-foreground/70">
            Don't just take our word for it — hear from families and organizations 
            who celebrated their special moments with us.
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-charcoal-light border border-secondary-foreground/10 p-8 md:p-12"
          >
            {/* Quote Icon */}
            <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mx-auto mb-8">
              <Quote className="w-8 h-8 text-primary" />
            </div>

            {/* Testimonial Content */}
            <div className="text-center">
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-secondary-foreground/80 text-lg md:text-xl leading-relaxed mb-8 italic">
                "{testimonials[activeIndex].quote}"
              </p>

              {/* Author */}
              <div>
                <p className="font-heading font-semibold text-secondary-foreground text-lg">
                  {testimonials[activeIndex].name}
                </p>
                <p className="text-primary text-sm">
                  {testimonials[activeIndex].event}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 border border-secondary-foreground/20 flex items-center justify-center text-secondary-foreground/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-2 h-2 transition-colors ${
                      index === activeIndex ? "bg-primary" : "bg-secondary-foreground/20"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="w-10 h-10 border border-secondary-foreground/20 flex items-center justify-center text-secondary-foreground/60 hover:border-primary hover:text-primary transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { number: "500+", label: "Events Hosted" },
            { number: "15+", label: "Years Experience" },
            { number: "98%", label: "Client Satisfaction" },
            { number: "50+", label: "Corporate Clients" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading font-bold text-3xl md:text-4xl text-primary mb-2">
                {stat.number}
              </p>
              <p className="text-secondary-foreground/60 text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
