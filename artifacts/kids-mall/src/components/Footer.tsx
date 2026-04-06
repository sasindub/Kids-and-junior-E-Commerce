import { Link } from "wouter";
import { Phone, Mail, MapPin, Store } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
              <Store className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-white">Kids & Junior Mall</div>
              <div className="text-xs text-white/60">Mawanella, Sri Lanka</div>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">
            Your one-stop shop for baby clothes, toys, teddy bears, and baby essentials. 
            Affordable, quality products for your little ones.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-white mb-4">Shop Categories</h3>
          <ul className="space-y-2 text-sm text-white/70">
            {[
              { href: "/shop/teddy-bears", label: "Teddy Bears" },
              { href: "/shop/baby-girl-clothes", label: "Baby Girl Clothes" },
              { href: "/shop/baby-boy-clothes", label: "Baby Boy Clothes" },
              { href: "/shop/toys", label: "Toys" },
              { href: "/shop/baby-essentials", label: "Baby Essentials" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-white mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
              <span>Mawanella, Sri Lanka</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0 text-primary" />
              <a href="tel:0743257848" className="hover:text-white transition-colors">074 325 7848</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0 text-primary" />
              <a href="mailto:kidsandjuniormall@gmail.com" className="hover:text-white transition-colors break-all">
                kidsandjuniormall@gmail.com
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <span className="text-xs text-white/50">Facebook</span>
            <span className="text-white/30">|</span>
            <span className="text-xs text-white/50">Instagram</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 text-center text-xs text-white/40 py-4">
        &copy; {new Date().getFullYear()} Kids & Junior Mall. All rights reserved.
      </div>
    </footer>
  );
}
