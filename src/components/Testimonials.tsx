import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Rajesh Kumar",
    profession: "Cardiologist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop",
    rating: 5,
    text: "The digital business card has revolutionized how I network with other medical professionals. It's professional, convenient, and my patients love the modern approach!",
  },
  {
    name: "Priya Sharma",
    profession: "Entrepreneur",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop",
    rating: 5,
    text: "Absolutely brilliant! The design team captured my brand perfectly. I've received so many compliments and it's made networking at events much easier.",
  },
  {
    name: "Advocate Anil Mehta",
    profession: "Senior Lawyer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop",
    rating: 5,
    text: "Professional, elegant, and practical. The digital card gives my law practice a modern edge while maintaining the sophistication expected in my field.",
  },
  {
    name: "Prof. Neha Gupta",
    profession: "University Professor",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop",
    rating: 5,
    text: "I love how easy it is to share my contact information with students and colleagues. The environmental benefit of going paperless is an added bonus!",
  },
  {
    name: "Vikram Patel",
    profession: "Business Consultant",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    rating: 5,
    text: "The analytics feature helps me track engagement, and the seamless integration with my CRM has streamlined my follow-up process significantly.",
  },
  {
    name: "Dr. Sunita Reddy",
    profession: "Dentist",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop",
    rating: 5,
    text: "My patients appreciate being able to save my contact information instantly. The design is beautiful and represents my practice perfectly!",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Client <span className="text-primary">Testimonials</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our satisfied clients have to say about our digital business cards
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.profession}</p>
                </div>
              </div>
              <div className="flex mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground italic">"{testimonial.text}"</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
