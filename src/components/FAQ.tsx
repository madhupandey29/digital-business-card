import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is a digital business card?",
    answer:
      "A digital business card is a modern, eco-friendly alternative to traditional paper cards. It contains all your professional information in a digital format that can be easily shared via QR code, NFC, or direct link. Recipients can save your details directly to their phones.",
  },
  {
    question: "How do I share my digital business card?",
    answer:
      "You can share your digital card in multiple ways: via QR code that others can scan, through NFC by tapping phones together, by sending a direct link through email or messaging apps, or by displaying it on your phone screen.",
  },
  {
    question: "Can I customize my digital business card?",
    answer:
      "Absolutely! We offer extensive customization options including colors, fonts, layouts, logos, and content. You can personalize your card to perfectly match your brand identity and professional style.",
  },
  {
    question: "How long does it take to create my card?",
    answer:
      "Once you provide all the necessary information and approve the design, we typically deliver your digital business card within 2-3 business days. Rush delivery options are available for urgent needs.",
  },
  {
    question: "Can I update my information later?",
    answer:
      "Yes! One of the biggest advantages of digital business cards is that you can update your information anytime without needing to reprint. Changes are reflected immediately for anyone viewing your card.",
  },
  {
    question: "Is there a limit to how many times I can share my card?",
    answer:
      "No limits! You can share your digital business card as many times as you want. There are no printing costs or running out of cards – your card is always available on your phone.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our digital business cards
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
