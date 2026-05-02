import { Link } from 'react-router-dom';
import { Ship, Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-marine-950 text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-8 group">
              <Ship className="h-8 w-8 text-emerald group-hover:rotate-12 transition-transform duration-500" />
              <span className="font-display font-bold text-2xl tracking-tighter text-white">NAVYA<span className="text-emerald">FLEET</span></span>
            </Link>
            <p className="text-slate-500 mb-8 leading-relaxed font-medium">
              Elite maritime compliance intelligence for the modern fleet operator. Precision at sea, clarity on shore.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-500 hover:text-emerald transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="text-slate-500 hover:text-emerald transition-colors"><Twitter className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs text-emerald mb-8">Solutions</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><Link to="/services" className="hover:text-white transition-colors">Compliance Infrastructure</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Data Validation Protocols</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Regulatory Advisory</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">EU ETS & FuelEU Node</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs text-emerald mb-8">Resources</h4>
            <ul className="space-y-4 text-slate-500 text-sm font-medium">
              <li><Link to="/how-it-works" className="hover:text-white transition-colors">Process Workflow</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Tiered Pricing</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Expert Support</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">Technical Documentation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs text-emerald mb-8">Headquarters</h4>
            <ul className="space-y-6 text-slate-500 text-sm font-medium">
              <li className="flex items-center space-x-4">
                <Mail className="h-4 w-4 text-emerald/50" />
                <span>ops@navyafleet.io</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="h-4 w-4 text-emerald/50" />
                <span>+49 40 123 456 789</span>
              </li>
              <li className="flex items-start space-x-4">
                <MapPin className="h-4 w-4 text-emerald/50 mt-1" />
                <span>Maritime Quarter,<br />20457 Hamburg, Germany</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] uppercase tracking-[0.2em] font-mono">
          <p>© {new Date().getFullYear()} NAVYAFLEET MARITIME COMPLIANCE.</p>
          <p className="mt-4 md:mt-0">ESTABLISHED IN HAMBURG // GLOBAL OPERATIONS</p>
        </div>
      </div>
    </footer>
  );
}
