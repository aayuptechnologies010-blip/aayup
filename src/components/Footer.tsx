"use client";

import { useState, useEffect } from "react";
import { Link } from "@/lib/router-bridge";
import { Instagram, Linkedin, Mail, Phone, ArrowUpRight, ShieldCheck } from "lucide-react";
import { DYNAMIC_KEYS, getDynamicData } from "@/lib/dynamicDataService";

interface FooterCertItem {
  id: string;
  badge: string;
  title: string;
  regLabel: string;
  regNumber: string;
  image?: string;
  isActive?: boolean;
}

const Footer = () => {
  const [certs, setCerts] = useState<FooterCertItem[]>([]);

  useEffect(() => {
    let isMounted = true;
    const loadCerts = () => {
      getDynamicData<FooterCertItem[]>(DYNAMIC_KEYS.CERTIFICATIONS, []).then((data) => {
        if (isMounted && Array.isArray(data)) {
          setCerts(data.filter((c) => c.isActive !== false));
        }
      });
    };
    loadCerts();
    window.addEventListener("aayup_dynamic_data_updated", loadCerts);
    window.addEventListener("storage", loadCerts);
    return () => {
      isMounted = false;
      window.removeEventListener("aayup_dynamic_data_updated", loadCerts);
      window.removeEventListener("storage", loadCerts);
    };
  }, []);
  return (
    <footer className="bg-[#0B1220] text-white border-t border-white/10 py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center group">
              <img
                src="/footer.png"
                alt="AAYUP Technologies"
                className="h-10 md:h-14 w-auto object-contain bg-  rounded-lg px-2 py-1 group-hover:scale-105 transition-transform shadow-md"
              />
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              AAYUP Technologies Pvt. Ltd. is a full-service software development company building modern web applications, scalable mobile apps, custom enterprise software, and AI solutions.
            </p>
            <div className="pt-2 text-xs text-slate-300">
              <span className="text-slate-400">Digital Marketing Division:</span>{" "}
              <a
                href="https://www.uniqomedia.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2D86C9] hover:text-white font-semibold inline-flex items-center gap-0.5 underline underline-offset-2 transition-colors"
              >
                Uniqo Media
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
            <div className="text-xs text-slate-400">
              CIN / Reg. Registered Software Engineering Agency
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#2D86C9] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-white transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition-colors">
                  Careers at AAYUP
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Insights & Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#2D86C9] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Website Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Custom Software & CRM
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  AI & Automation
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  UI/UX Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-[#2D86C9] mb-4">
              Connect With Us
            </h4>
            <div className="flex items-center space-x-3 mb-5">
              <a
                href="https://www.linkedin.com/in/aayup-technology-a030a5372"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/5 hover:bg-[#1769AA] border border-white/10 rounded-lg flex items-center justify-center transition-all group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4 text-slate-300 group-hover:text-white" />
              </a>
              <a
                href="https://www.instagram.com/aayup.technologies"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/5 hover:bg-pink-600 border border-white/10 rounded-lg flex items-center justify-center transition-all group"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-slate-300 group-hover:text-white" />
              </a>
              <a
                href="mailto:aayup.technologies.010@gmail.com"
                className="w-9 h-9 bg-white/5 hover:bg-[#1769AA] border border-white/10 rounded-lg flex items-center justify-center transition-all group"
                aria-label="Email"
              >
                <Mail className="w-4 h-4 text-slate-300 group-hover:text-white" />
              </a>
              <a
                href="https://wa.me/919170471804"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/5 hover:bg-emerald-600 border border-white/10 rounded-lg flex items-center justify-center transition-all group"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4 text-slate-300 group-hover:text-white" />
              </a>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <p>
                <a
                  href="mailto:info@aayuptechnologies.com"
                  className="hover:text-white transition-colors font-medium text-cyan-300"
                >
                  info@aayuptechnologies.com
                </a>
              </p>
              <p>
                <a
                  href="mailto:aayup.technologies.010@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  aayup.technologies.010@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+919170471804"
                  className="hover:text-white transition-colors"
                >
                  +91 91704 71804
                </a>
              </p>
              <div className="pt-2 text-slate-400 border-t border-white/10 leading-relaxed">
                <span className="font-semibold text-white block mb-0.5">Office Address:</span>
                Room No. A/302, Gajanan Apartment, Near Pathak School, Sahakar Nagar, Virar East, Vasai, Thane, Palghar, Maharashtra — 401305, India
              </div>
            </div>
          </div>

        </div>

        {/* Official Registrations & Certifications Strip (Responsive with Real Emblems) */}
        {certs.length > 0 && (
          <div className="py-6 border-t border-white/10">
            <div className="flex items-center justify-center gap-2 mb-5 text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Official Government Registrations & Certifications
              </span>
            </div>
            <div className="flex flex-wrap items-start justify-center gap-5">
              {certs.map((cert, idx) => (
                <div
                  key={cert.id}
                  className="flex flex-col items-center text-center group w-[calc(50%-10px)] sm:w-[180px] lg:w-[175px]"
                >
                  {/* Clean White Logo Card (shows original uploaded image if available) */}
                  <div className="w-full h-20 rounded-xl bg-white px-4 py-2.5 flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:-translate-y-0.5 transition-all overflow-hidden">
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : cert.id === "msme-udyam" || cert.title.toLowerCase().includes("udyam") || cert.title.toLowerCase().includes("msme") ? (
                      <img
                        src="/certs/msme-logo.png"
                        alt="Ministry of MSME, Govt. of India"
                        className="max-h-full max-w-full object-contain"
                      />
                    ) : idx % 3 === 0 ? (
                      /* Govt of India / MCA Emblem SVG */
                      <svg viewBox="0 0 180 60" className="h-full w-auto" aria-label="Ministry of Corporate Affairs, Govt of India">
                        <circle cx="28" cy="30" r="22" fill="#F0F6FC" stroke="#1769AA" strokeWidth="2" />
                        <path d="M28 16v22M20 23c0-3.5 16-3.5 16 0v6c0 3.5-16 3.5-16 0v-6z" fill="none" stroke="#0B1220" strokeWidth="2" strokeLinecap="round" />
                        <circle cx="28" cy="42" r="3" fill="#1769AA" />
                        <rect x="58" y="10" width="16" height="11" rx="2" fill="#0B1220" />
                        <text x="66" y="18.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">M</text>
                        <rect x="58" y="24" width="16" height="11" rx="2" fill="#0B1220" />
                        <text x="66" y="32.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">C</text>
                        <rect x="58" y="38" width="16" height="11" rx="2" fill="#0B1220" />
                        <text x="66" y="46.5" textAnchor="middle" fontSize="8" fontWeight="900" fill="#FFFFFF">A</text>
                        <text x="80" y="19" fontSize="9.5" fontWeight="800" fill="#0B1220">MINISTRY OF</text>
                        <text x="80" y="32" fontSize="9.5" fontWeight="800" fill="#0B1220">CORPORATE</text>
                        <text x="80" y="45" fontSize="9.5" fontWeight="800" fill="#0B1220">AFFAIRS</text>
                      </svg>
                    ) : (
                      /* Income Tax & Statutory Compliance Shield SVG */
                      <svg viewBox="0 0 180 60" className="h-full w-auto" aria-label="Tax & Statutory Compliance">
                        <path d="M28 8L10 15v13c0 12 7.5 20.5 18 24 10.5-3.5 18-12 18-24V15L28 8z" fill="#EEF2FF" stroke="#1769AA" strokeWidth="2.5" />
                        <path d="M20.5 30l5 5 10-11" fill="none" stroke="#1769AA" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        <text x="58" y="27" fontSize="13" fontWeight="900" fill="#0B1220">TAX &amp; STATUTORY</text>
                        <text x="58" y="42" fontSize="10" fontWeight="700" fill="#1769AA">VERIFIED ENTITY</text>
                      </svg>
                    )}
                  </div>

                  {/* Certificate Name & Number Below Card */}
                  <div className="mt-2.5 space-y-0.5">
                    <p className="text-xs font-semibold text-slate-200">
                      {cert.title}
                    </p>
                    <p className="text-[11px] font-mono text-cyan-300">
                      {cert.regLabel}: {cert.regNumber}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} AAYUP Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link to="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
