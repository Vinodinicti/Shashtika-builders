import React, { useState } from 'react';
import LegalModal from './LegalModal';

export default function Footer() {
  const [legalModalType, setLegalModalType] = useState(null);

  return (
    <>
      <footer className="footer-section bg-white text-[#1A0709] pt-8 pb-5 sm:pt-9 sm:pb-5 border-t-2 border-[#852718]/45 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="footer-main-grid grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 mb-5 sm:mb-6">
            
            {/* Col 1: Brand & Identity */}
            <div className="footer-col-brand">
              <div className="flex items-center gap-2.5 mb-1.5 footer-brand-header">
                <img
                  src="/Images/Shashtika_Emblem.png"
                  alt="SHASHTIKA Emblem"
                  className="h-[28px] sm:h-[30px] w-auto object-contain rounded border border-[#852718]/40 shadow-[0_2px_8px_rgba(0,0,0,0.12)] footer-brand-img"
                />
                <span className="font-heading font-black text-xl sm:text-2xl tracking-wider text-[#1A0709] footer-brand-title">
                  SHASHTIKA
                </span>
              </div>
              <span className="font-mono text-[9.5px] sm:text-[10px] tracking-[1.5px] text-[#852718] uppercase block mb-2 footer-brand-sub font-black">
                PLOT DEVELOPERS &amp; BUILDERS • 26+ YEARS OF TRUST
              </span>
              <p className="font-body text-xs text-[#1A0709] font-bold leading-relaxed mb-3 footer-brand-desc">
                Pioneering premium DTCP &amp; RERA approved plot enclaves, farm residency layouts, and custom building construction across Kambalampatti, Siruvani &amp; Kovilpalayam.
              </p>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white border border-[#852718]/40 text-[9.5px] font-mono font-black text-[#852718] tracking-wider uppercase footer-cert-badge shadow-2xs">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#852718" strokeWidth="2.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>100% LEGAL &amp; DTCP APPROVED</span>
              </div>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="footer-col footer-col-links">
              <h4 className="font-mono text-[11px] sm:text-xs font-black tracking-widest text-[#852718] uppercase mb-2.5 footer-col-title">
                QUICK LINKS
              </h4>
              <ul className="footer-nav-list space-y-1.5 sm:space-y-2 font-body text-xs text-[#1A0709]">
                <li><a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="font-bold text-[#1A0709] hover:text-[#852718] transition-colors">Home</a></li>
                <li><a href="#plots" className="font-bold text-[#1A0709] hover:text-[#852718] transition-colors">Find Plots</a></li>
                <li><a href="#about" className="font-bold text-[#1A0709] hover:text-[#852718] transition-colors">About Us</a></li>
                <li><a href="#gallery" className="font-bold text-[#1A0709] hover:text-[#852718] transition-colors">Gallery</a></li>
                <li><a href="#contact" className="font-bold text-[#1A0709] hover:text-[#852718] transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Col 3: Direct Contact & Socials */}
            <div className="footer-col footer-col-contact">
              <h4 className="font-mono text-[11px] sm:text-xs font-black tracking-widest text-[#852718] uppercase mb-2 footer-col-title">
                DIRECT CONTACT
              </h4>
              <p className="font-body text-xs text-[#1A0709] font-bold leading-relaxed mb-2.5 footer-contact-desc">
                Connect with our advisors instantly via phone, WhatsApp, or follow our developments on social media.
              </p>
              
              {/* Sleek Luxury Icon Row */}
              <div className="footer-contact-icons flex items-center gap-2 sm:gap-2.5 flex-wrap">
                {/* Phone Call */}
                <a
                  href="tel:+919363599754"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white border border-[#852718]/40 text-[#852718] hover:bg-[#852718] hover:text-white hover:border-[#852718] flex items-center justify-center transition-all duration-300 shadow-2xs hover:scale-105"
                  title="Call Helpline (+91 93635 99754)"
                  aria-label="Call Helpline"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/919363599754?text=Hello%20SHASHTIKA,%20I%20want%20to%20enquire%20about%20plots"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white border border-[#852718]/40 text-[#852718] hover:bg-[#852718] hover:text-white hover:border-[#852718] flex items-center justify-center transition-all duration-300 shadow-2xs hover:scale-105"
                  title="Chat on WhatsApp (+91 93635 99754)"
                  aria-label="Chat on WhatsApp"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.031 0C5.385 0 0 5.386 0 12.031c0 2.124.553 4.197 1.604 6.02L0 24l6.155-1.614A11.968 11.968 0 0 0 12.03 24c6.645 0 12.03-5.385 12.03-12.031C24.06 5.386 18.675 0 12.031 0zm.012 22.012c-1.808 0-3.585-.486-5.143-1.408l-.369-.219-3.817 1.001 1.019-3.721-.241-.383A9.99 9.99 0 0 1 2.012 12.03c0-5.524 4.496-10.02 10.031-10.02 5.524 0 10.02 4.496 10.02 10.02 0 5.536-4.496 10.012-10.02 10.012zm5.503-7.519c-.302-.152-1.785-.881-2.062-.981-.277-.101-.479-.152-.68.152-.202.302-.782.981-.959 1.183-.176.201-.353.226-.655.075-1.745-.875-2.894-1.559-4.04-3.535-.302-.52.302-.482.864-1.608.101-.201.05-.378-.025-.529-.075-.152-.68-1.636-.932-2.24-.244-.588-.493-.508-.68-.518-.176-.009-.378-.009-.58-.009-.201 0-.528.075-.804.378-.277.302-1.057 1.032-1.057 2.518 0 1.486 1.082 2.92 1.233 3.122.151.201 2.128 3.25 5.156 4.558 2.164.935 2.809.845 3.791.7.636-.094 1.785-.73 2.037-1.435.252-.705.252-1.309.176-1.435-.076-.125-.278-.201-.58-.352z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/shashtikadevelopers?obrf=cnducHcweGx5OGxz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white border border-[#852718]/40 text-[#852718] hover:bg-[#E1306C] hover:text-white hover:border-[#E1306C] flex items-center justify-center transition-all duration-300 shadow-2xs hover:scale-105"
                  title="Follow on Instagram"
                  aria-label="Follow on Instagram"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                  </svg>
                </a>

                {/* Email */}
                <a
                  href="mailto:shashtikadevelopers@gmail.com"
                  className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full bg-white border border-[#852718]/40 text-[#852718] hover:bg-[#852718] hover:text-white hover:border-[#852718] flex items-center justify-center transition-all duration-300 shadow-2xs hover:scale-105"
                  title="Send Email (shashtikadevelopers@gmail.com)"
                  aria-label="Send Email"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </a>
              </div>

              {/* Quick Contact Info */}
              <div className="mt-2.5 pt-2 border-t border-[#852718]/25 font-mono text-[11px] text-[#1A0709] footer-helpline-box">
                <div>
                  <span className="font-bold text-[#852718]">Helpline: </span>
                  <a href="tel:+919363599754" className="text-[#1A0709] font-black hover:text-[#852718] hover:underline">
                    +91 93635 99754
                  </a>
                </div>
                <div className="mt-0.5">
                  <span className="font-bold text-[#852718]">Email: </span>
                  <a href="mailto:shashtikadevelopers@gmail.com" className="text-[#1A0709] font-black hover:text-[#852718] hover:underline break-all">
                    shashtikadevelopers@gmail.com
                  </a>
                </div>
                <div className="mt-1 text-[10.5px] leading-snug">
                  <span className="font-black text-[#852718]">Office Address: </span>
                  <span className="text-[#1A0709] font-bold font-sans block mt-0.5 text-[11px] leading-snug">
                    4/598 Near Apollo Pharmacy Sarojini Naidu Road Coimbatore, Close to Siddhapudur, New Siddhapudur, Coimbatore
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Footer Bottom Bar */}
          <div className="footer-bottom-bar pt-3.5 sm:pt-4 border-t border-[#852718]/25 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 font-mono text-[10.5px] sm:text-[11px] text-[#1A0709] font-bold text-center sm:text-left">
            <span className="text-[#1A0709] font-bold">© 2026 SHASHTIKA Plot Developers and Builders. All Rights Reserved.</span>
            
            <div className="flex items-center gap-2 sm:gap-3 text-[#1A0709] font-bold">
              <button
                type="button"
                onClick={() => setLegalModalType('privacy')}
                className="hover:text-[#852718] underline cursor-pointer text-[#1A0709] font-bold"
              >
                Privacy Policy
              </button>
              <span className="text-[#852718]">•</span>
              <button
                type="button"
                onClick={() => setLegalModalType('terms')}
                className="hover:text-[#852718] underline cursor-pointer text-[#1A0709] font-bold"
              >
                Terms &amp; Conditions
              </button>
            </div>

            <span className="text-[#852718] font-bold">Coimbatore &amp; Pollachi, Tamil Nadu</span>
          </div>
        </div>
      </footer>

      {legalModalType && (
        <LegalModal
          type={legalModalType}
          onClose={() => setLegalModalType(null)}
        />
      )}
    </>
  );
}
