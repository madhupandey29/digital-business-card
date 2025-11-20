import { Facebook, Instagram, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-4">
              Digital Cards Pro
            </h3>
            <p className="text-muted-foreground">
              Creating professional digital business cards for modern professionals.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("work")}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Our Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("plans")}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Plans
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("faq")}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>Doctor Business Cards</li>
              <li>Entrepreneur Cards</li>
              <li>Lawyer Business Cards</li>
              <li>Teacher Cards</li>
              <li>Corporate Cards</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect With Us</h4>
            <div className="flex space-x-4 mb-4">
              <a
                href="#"
                className="bg-primary/10 p-2 rounded-lg text-primary hover:bg-primary/20 transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-primary/10 p-2 rounded-lg text-primary hover:bg-primary/20 transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-primary/10 p-2 rounded-lg text-primary hover:bg-primary/20 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="bg-primary/10 p-2 rounded-lg text-primary hover:bg-primary/20 transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
            <div className="flex items-center text-muted-foreground">
              <Mail size={16} className="mr-2" />
              <span className="text-sm">contact@digitalcardspro.com</span>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>&copy; 2025 Digital Cards Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
