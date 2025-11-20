import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Basic",
    price: "₹999",
    description: "Perfect for individuals starting out",
    features: [
      "1 Digital Business Card Design",
      "Basic Template Customization",
      "QR Code Integration",
      "Contact Information",
      "Email Support",
    ],
  },
  {
    name: "Professional",
    price: "₹1,999",
    description: "Ideal for established professionals",
    features: [
      "2 Digital Business Card Designs",
      "Advanced Customization",
      "QR Code & NFC Integration",
      "Social Media Links",
      "Portfolio Section",
      "Analytics Dashboard",
      "Priority Support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "₹3,499",
    description: "For teams and organizations",
    features: [
      "Unlimited Card Designs",
      "Full Design Customization",
      "Team Management",
      "Custom Domain",
      "Advanced Analytics",
      "API Access",
      "24/7 Dedicated Support",
      "White Label Solution",
    ],
  },
];

const Plans = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="plans" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Choose Your <span className="text-primary">Plan</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select the perfect plan that fits your professional needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative p-8 bg-card border-border hover:border-primary transition-all duration-300 animate-fade-in ${
                plan.popular ? "border-primary shadow-glow" : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 text-foreground">{plan.name}</h3>
                <div className="text-4xl font-bold text-primary mb-2">{plan.price}</div>
                <p className="text-muted-foreground">{plan.description}</p>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="text-primary mr-2 flex-shrink-0 mt-1" size={20} />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={scrollToContact}
                className={`w-full ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/90"
                }`}
              >
                Get Started
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;
