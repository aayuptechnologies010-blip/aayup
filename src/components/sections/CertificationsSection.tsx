"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Building2, CheckCircle2, FileCheck2, Eye, X } from "lucide-react";
import { DYNAMIC_KEYS, getDynamicData } from "@/lib/dynamicDataService";

export interface CertificateItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  regLabel: string;
  regNumber: string;
  details: string;
  image?: string;
  isActive?: boolean;
}

export default function CertificationsSection() {
  const [certs, setCerts] = useState<CertificateItem[]>([]);
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    let isMounted = true;
    const loadCerts = () => {
      getDynamicData<CertificateItem[]>(DYNAMIC_KEYS.CERTIFICATIONS, []).then((data) => {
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

  if (certs.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-[#F8FBFE] to-white border-y border-slate-200/70">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E3EEF8] border border-[#C5DCF0] text-[#1769AA] text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified & Registered Entity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1220] tracking-tight">
            Official Registrations &{" "}
            <span className="text-[#1769AA]">Certifications</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3">
            Aayup Technologies Private Limited is a Government of India registered software & IT services company built for enterprise trust.
          </p>
        </div>

        <div className="flex flex-wrap items-start justify-center gap-5">
          {certs.map((cert, idx) => {
            const Icon = idx % 3 === 0 ? Building2 : idx % 3 === 1 ? Award : FileCheck2;
            const bgLight =
              idx % 3 === 0
                ? "bg-[#E3EEF8] text-[#1769AA]"
                : idx % 3 === 1
                ? "bg-emerald-50 text-emerald-700"
                : "bg-indigo-50 text-indigo-700";

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex flex-col items-center text-center group w-[calc(50%-10px)] sm:w-[185px] lg:w-[180px]"
              >
                <div
                  onClick={() => cert.image && setPreviewCert(cert)}
                  className={`w-full h-24 rounded-xl bg-white border border-slate-200/90 p-3 flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:border-[#1769AA]/40 transition-all overflow-hidden ${
                    cert.image ? "cursor-pointer" : ""
                  }`}
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  ) : (
                    <div className={`w-12 h-12 rounded-xl ${bgLight} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  )}
                </div>

                <p className="text-xs font-bold text-[#0B1220] mt-2.5 line-clamp-1">
                  {cert.title}
                </p>
                <p className="text-[11px] font-mono font-semibold text-[#1769AA] mt-0.5">
                  {cert.regLabel}: {cert.regNumber}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {previewCert && previewCert.image && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-2xl p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewCert(null)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-slate-700 hover:bg-slate-100"
              aria-label="Close certificate preview"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={previewCert.image}
              alt={previewCert.title}
              className="w-full h-auto rounded-xl object-contain max-h-[80vh]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
