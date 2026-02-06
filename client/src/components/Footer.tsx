import { Link } from "wouter";
import { Star, Instagram, Facebook, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <Star className="w-5 h-5 text-primary" />
              <span className="font-serif text-xl font-bold tracking-wider text-foreground">
                Aura<span className="text-primary">Mystic</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Guiding you through the stars and numbers to discover your true potential and life's purpose.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/services" className="hover:text-primary transition-colors">Numerology Charts</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Tarot Readings</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Spiritual Coaching</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Couple Compatibility</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Me</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-6 text-foreground">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="mailto:hello@auramystic.com" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AuraMystic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
