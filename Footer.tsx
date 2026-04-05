import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Kapurthala District</h3>
          <p className="text-sm leading-relaxed">
            Known as the "Paris of Punjab", Kapurthala is famous for its magnificent architecture, 
            rich cultural heritage, and beautiful gardens. Explore the history and beauty of our district.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="hover:text-amber-500 transition-colors">About District</a></li>
            <li><a href="/places" className="hover:text-amber-500 transition-colors">Tourist Places</a></li>
            <li><a href="/services" className="hover:text-amber-500 transition-colors">Citizen Services</a></li>
            <li><a href="/contact" className="hover:text-amber-500 transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">Contact Info</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-amber-500" />
              District Administrative Complex, Kapurthala
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-amber-500" />
              +91 1822 292001
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-amber-500" />
              dc.kpt@punjab.gov.in
            </li>
          </ul>
          
          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a href="#" className="hover:text-amber-500 transition-colors"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="hover:text-amber-500 transition-colors"><Instagram className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      
      <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Kapurthala District Administration. All rights reserved.</p>
      </div>
    </footer>
  );
}
