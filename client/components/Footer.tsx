import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card mt-20">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-black bg-gradient-to-r from-primary to-gold-500 bg-clip-text text-transparent mb-4">
              CoinKrazy
            </h3>
            <p className="text-sm text-muted-foreground">
              The ultimate entertainment gaming platform.
            </p>
          </div>

          {/* Games */}
          <div>
            <h4 className="font-semibold mb-4">Games</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Slots
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Table Games
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Arcade
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/help" className="hover:text-primary transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/responsible-gaming" className="hover:text-primary transition-colors">
                  Responsible Gaming
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="mailto:support@coinkrazy.com"
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2024 CoinKrazy. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-4 md:mt-0">
            This site is for entertainment purposes only. Must be 18+ to play.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
