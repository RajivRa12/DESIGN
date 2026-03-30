import { Link } from "react-router";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#151a2a] text-[#f6f4ef]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#c27f34]">
                <div className="h-5 w-5 rounded-sm border-2 border-[#f6f4ef] rotate-45" />
              </div>
              <div>
                <div className="text-lg font-bold">DigitalRisk</div>
                <div className="text-xs uppercase tracking-[0.22em] text-[#f0d59f]">Academy and Advisory</div>
              </div>
            </div>
            <p className="text-sm text-[#d3d7e0]">
              Leading the way in digital risk management, regulatory compliance, and professional development.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#f0d59f]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-[#d3d7e0] hover:text-[#f0d59f] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/advisory" className="text-sm text-[#d3d7e0] hover:text-[#f0d59f] transition-colors">
                  Advisory Services
                </Link>
              </li>
              <li>
                <Link to="/academy" className="text-sm text-[#d3d7e0] hover:text-[#f0d59f] transition-colors">
                  Academy Programs
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-[#d3d7e0] hover:text-[#f0d59f] transition-colors">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#f0d59f]">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-[#d3d7e0]">Risk Audits</li>
              <li className="text-sm text-[#d3d7e0]">Cyber Resilience</li>
              <li className="text-sm text-[#d3d7e0]">AI Risk Management</li>
              <li className="text-sm text-[#d3d7e0]">Compliance Training</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#f0d59f]">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-[#d3d7e0]">
                <Mail className="w-4 h-4 mt-0.5 text-[#f0d59f]" />
                <span>akoininfo@gmail.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#d3d7e0]">
                <Phone className="w-4 h-4 mt-0.5 text-[#f0d59f]" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-[#d3d7e0]">
                <MapPin className="w-4 h-4 mt-0.5 text-[#f0d59f]" />
                <span>123 Business District, Tech City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/15 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#c5ccda]">
            © 2026 DigitalRisk Academy & Advisory. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-[#c5ccda] hover:text-[#f0d59f] transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-[#c5ccda] hover:text-[#f0d59f] transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-[#c5ccda] hover:text-[#f0d59f] transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
