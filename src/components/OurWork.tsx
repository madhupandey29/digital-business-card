import { Card } from "@/components/ui/card";
import doctorCard from "@/assets/card-sample-doctor.jpg";
import entrepreneurCard from "@/assets/card-sample-entrepreneur.jpg";
import lawyerCard from "@/assets/card-sample-lawyer.jpg";
import teacherCard from "@/assets/card-sample-teacher.jpg";
import businessCard from "@/assets/card-sample-business.jpg";

const workSamples = [
  {
    title: "Medical Professional",
    category: "Doctor",
    image: doctorCard,
  },
  {
    title: "Business Entrepreneur",
    category: "Entrepreneur",
    image: entrepreneurCard,
  },
  {
    title: "Legal Professional",
    category: "Lawyer",
    image: lawyerCard,
  },
  {
    title: "Education Expert",
    category: "Teacher",
    image: teacherCard,
  },
  {
    title: "Corporate Executive",
    category: "Business",
    image: businessCard,
  },
];

const OurWork = () => {
  return (
    <section id="work" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our <span className="text-primary">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our stunning collection of digital business cards tailored for various professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workSamples.map((sample, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-glow animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={sample.image}
                  alt={sample.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="text-sm text-primary mb-2">{sample.category}</div>
                <h3 className="text-xl font-semibold text-foreground">{sample.title}</h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWork;
