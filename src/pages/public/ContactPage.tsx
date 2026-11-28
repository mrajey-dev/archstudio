import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Check, 
  ArrowRight, 
  Quote, 
  Clock, 
  MessageCircle, 
  ExternalLink, 
  Globe, 
  Sparkles, 
  Building2,
  FileCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ContactPage: React.FC = () => {
  const { addCustomer, addContactInquiry, websiteCMS } = useApp();
  const contact = websiteCMS?.contactInfo;
  const branding = websiteCMS?.branding;
  const social = websiteCMS?.socialLinks;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [reqs, setReqs] = useState('');
  const [budget, setBudget] = useState('₹2 Cr - ₹5 Cr');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName) return;

    // 1. Record in dedicated Contact Form Submissions for Website Admin
    addContactInquiry({
      fullName,
      phone: phone || '+91 98000 00000',
      email: email || 'inquiry@pratikwani.com',
      city,
      projectType: 'Architectural Commission',
      budget,
      message: reqs || 'Inquiry submitted from public contact page.',
      source: 'Contact Page'
    });

    // 2. Also record in CRM Customers directory
    addCustomer({
      fullName,
      mobileNumber: phone || '+91 98000 00000',
      email: email || 'inquiry@pratikwani.com',
      address: city,
      projectLocation: city,
      customerRequirements: `Budget: ${budget}. Inquiry: ${reqs || 'Consultation request from website.'}`,
      status: 'Lead',
      inquiryDate: new Date().toISOString().substring(0, 10),
      profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFullName('');
      setPhone('');
      setEmail('');
      setReqs('');
    }, 4500);
  };

  return (
    <div className="bg-[#f8f4ec] dark:bg-[#0e0e10] text-[#2b2b2f] dark:text-[#f8f4ec] min-h-screen py-16 sm:py-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="border-b border-[#2b2b2f]/10 dark:border-white/10 pb-12">
          <p className="eyebrow">— Begin</p>
          <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="h-display text-4xl sm:text-6xl font-light text-[#0e0e10] dark:text-white">
              Have a <em className="font-editorial text-[#b5532a] italic font-normal">site</em>, a sketch,<br />
              or just a feeling?
            </h1>
            <p className="max-w-md text-sm sm:text-base text-[#2b2b2f]/70 dark:text-zinc-400 font-light leading-relaxed">
              We take on a small number of new commissions each year. The earlier we hear from you, the more deeply we can shape the architecture together.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: All Studio Presence & Profile in One Master Frame */}
          <div className="lg:col-span-5">
            <div className="bg-[#eee8dc]/60 dark:bg-[#18191e] rounded-2xl p-6 sm:p-8 border border-[#2b2b2f]/10 dark:border-white/10 shadow-lg space-y-6">
              
              {/* Frame Header */}
              <div className="border-b border-[#2b2b2f]/10 dark:border-white/10 pb-5">
                <p className="eyebrow">— Presence &amp; Atelier</p>
                <h3 className="font-display text-2xl font-light text-[#0e0e10] dark:text-white mt-1">
                  Studio Locations &amp; Presence
                </h3>
              </div>

              {/* 1. Studio Locations & Presence */}
              <div className="space-y-3">
                {contact?.branches && contact.branches.length > 0 ? (
                  contact.branches.map((b) => (
                    <div key={b.id} className="p-4 bg-white/70 dark:bg-[#202126] rounded-xl border border-[#2b2b2f]/10 dark:border-white/10 space-y-1">
                      <span className="eyebrow text-[#b5532a] font-bold">{b.tag || 'Studio'}</span>
                      <h4 className="font-display text-base font-medium text-[#0e0e10] dark:text-white">{b.name}</h4>
                      <p className="text-xs text-[#2b2b2f]/75 dark:text-zinc-300 font-light leading-relaxed">
                        {b.address}
                      </p>
                      <p className="font-display text-xs font-semibold text-[#0e0e10] dark:text-white pt-1">{b.phone}</p>
                      {b.email && (
                        <p className="text-[11px] text-[#8a8d91] font-mono">{b.email}</p>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="p-4 bg-white/70 dark:bg-[#202126] rounded-xl border border-[#2b2b2f]/10 dark:border-white/10 space-y-1">
                    <span className="eyebrow text-[#b5532a] font-bold">Headquarters</span>
                    <h4 className="font-display text-base font-medium text-[#0e0e10] dark:text-white">
                      {branding?.studioName || 'Mumbai Studio'}
                    </h4>
                    <p className="text-xs text-[#2b2b2f]/75 dark:text-zinc-300 font-light leading-relaxed">
                      {contact?.address || 'Pratik Wani House, 8th Floor, Bandra-Kurla Complex (BKC), Mumbai 400051'}
                    </p>
                    <p className="font-display text-xs font-semibold text-[#0e0e10] dark:text-white pt-1">
                      {contact?.phone || '+91 (022) 4890 2200'}
                    </p>
                  </div>
                )}

                {contact?.googleMapsUrl && (
                  <div className="pt-0.5">
                    <a
                      href={contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-wider text-[#b5532a] hover:underline font-medium"
                    >
                      <span>Get Directions on Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>

              {/* 2. Introduction to PW Architects (The Practice) */}
              <div className="pt-5 border-t border-[#2b2b2f]/10 dark:border-white/10 space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#b5532a]" />
                  <span className="eyebrow text-[#b5532a]">The Practice</span>
                </div>
                <h4 className="font-display text-lg font-light text-[#0e0e10] dark:text-white">
                  About {branding?.studioName || 'Pratik Wani'} {branding?.studioSubtitle || 'Architects'}
                </h4>
                <p className="text-xs text-[#2b2b2f]/80 dark:text-zinc-300 leading-relaxed font-light">
                  {contact?.studioIntro || 'Pratik Wani Architects is an award-winning Indian architecture, interior design, and turnkey practice based in Mumbai. We design spaces that feel inevitable — minimal, sensory, and timeless across luxury residential sanctuaries, boutique hotels, executive corporate headquarters, and biophilic landscapes.'}
                </p>
              </div>

              {/* 3. Suitable Brand Quote */}
              <div className="pt-2">
                <div className="relative p-5 bg-[#2b2b2f] dark:bg-[#141519] text-[#f8f4ec] rounded-xl border border-white/10 shadow-sm overflow-hidden">
                  <Quote className="w-8 h-8 text-[#b5532a]/20 absolute -top-1 -left-1 transform -rotate-12 pointer-events-none" />
                  <div className="relative z-10 space-y-2">
                    <p className="font-editorial italic text-sm sm:text-base text-white font-light leading-snug">
                      "{contact?.brandQuote || 'Architecture is not merely the arrangement of stone and glass, but the quiet choreography of daylight, shadow, and human life.'}"
                    </p>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-[#e07a4a]">
                      — {contact?.brandQuoteAuthor || 'Ar. Pratik Wani · Principal Architect'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Contact Details & Direct Channels */}
              <div className="pt-5 border-t border-[#2b2b2f]/10 dark:border-white/10 space-y-3.5">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#b5532a]" />
                  <span className="eyebrow text-[#b5532a]">Contact Details</span>
                </div>

                <div className="space-y-3 text-xs">
                  {/* Telephone */}
                  <div className="flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-[#b5532a]/10 dark:bg-[#b5532a]/20 flex items-center justify-center text-[#b5532a] shrink-0 mt-0.5">
                      <Phone className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="text-[10px] text-[#8a8d91] dark:text-zinc-400 uppercase tracking-wider block">Telephone Desk</span>
                      <a href={`tel:${contact?.phone?.split('/')[0]?.trim() || '+919820011223'}`} className="font-mono font-medium text-[#0e0e10] dark:text-white hover:text-[#b5532a] transition">
                        {contact?.phone || '+91 (022) 4890 2200 / +91 98200 11223'}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  {contact?.whatsapp && (
                    <div className="flex items-start gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                        <MessageCircle className="w-3 h-3" />
                      </div>
                      <div>
                        <span className="text-[10px] text-[#8a8d91] dark:text-zinc-400 uppercase tracking-wider block">WhatsApp Direct Hotline</span>
                        <a 
                          href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="font-mono font-medium text-[#0e0e10] dark:text-white hover:text-emerald-600 transition"
                        >
                          {contact.whatsapp} <span className="text-[10px] text-emerald-600 dark:text-emerald-400">(Instant Chat ↗)</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Email */}
                  <div className="flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-blue-500/10 dark:bg-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                      <Mail className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="text-[10px] text-[#8a8d91] dark:text-zinc-400 uppercase tracking-wider block">Electronic Mail Dispatch</span>
                      <a href={`mailto:${contact?.email || 'contact@pratikwani.com'}`} className="font-mono font-medium text-[#0e0e10] dark:text-white hover:text-[#b5532a] transition">
                        {contact?.email || 'contact@pratikwani.com'}
                      </a>
                    </div>
                  </div>

                  {/* Working Hours */}
                  {contact?.workingHours && (
                    <div className="flex items-start gap-2.5 pt-2 border-t border-[#2b2b2f]/10 dark:border-white/10">
                      <Clock className="w-3.5 h-3.5 text-[#8a8d91] shrink-0 mt-0.5" />
                      <span className="text-[11px] text-[#8a8d91] dark:text-zinc-400 font-mono">
                        Studio Hours: {contact.workingHours}
                      </span>
                    </div>
                  )}

                  {/* Statutory Registration Details */}
                  <div className="pt-2 border-t border-[#2b2b2f]/10 dark:border-white/10 flex flex-wrap gap-2 text-[10px] font-mono text-[#8a8d91]">
                    {contact?.gstNumber && (
                      <span className="bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded border border-[#2b2b2f]/10 dark:border-white/10">
                        GSTIN: {contact.gstNumber}
                      </span>
                    )}
                    {contact?.registrationNumber && (
                      <span className="bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded border border-[#2b2b2f]/10 dark:border-white/10">
                        {contact.registrationNumber}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* 5. Social Media Links */}
              <div className="pt-5 border-t border-[#2b2b2f]/10 dark:border-white/10 space-y-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#b5532a]" />
                  <span className="eyebrow text-[#b5532a]">Social Media Profiles</span>
                </div>
                <p className="text-xs text-[#2b2b2f]/70 dark:text-zinc-400 font-light">
                  Follow our ongoing project site logs, photography monographs, and design journals:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {social?.instagram && (
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/15 dark:border-white/15 text-xs text-[#0e0e10] dark:text-white hover:text-[#b5532a] hover:border-[#b5532a] transition shadow-2xs font-mono"
                    >
                      <span>Instagram ↗</span>
                    </a>
                  )}
                  {social?.linkedin && (
                    <a
                      href={social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/15 dark:border-white/15 text-xs text-[#0e0e10] dark:text-white hover:text-[#b5532a] hover:border-[#b5532a] transition shadow-2xs font-mono"
                    >
                      <span>LinkedIn ↗</span>
                    </a>
                  )}
                  {social?.houzz && (
                    <a
                      href={social.houzz}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/15 dark:border-white/15 text-xs text-[#0e0e10] dark:text-white hover:text-[#b5532a] hover:border-[#b5532a] transition shadow-2xs font-mono"
                    >
                      <span>Houzz Pro ↗</span>
                    </a>
                  )}
                  {social?.pinterest && (
                    <a
                      href={social.pinterest}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/15 dark:border-white/15 text-xs text-[#0e0e10] dark:text-white hover:text-[#b5532a] hover:border-[#b5532a] transition shadow-2xs font-mono"
                    >
                      <span>Pinterest ↗</span>
                    </a>
                  )}
                  {social?.behance && (
                    <a
                      href={social.behance}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#202126] border border-[#2b2b2f]/15 dark:border-white/15 text-xs text-[#0e0e10] dark:text-white hover:text-[#b5532a] hover:border-[#b5532a] transition shadow-2xs font-mono"
                    >
                      <span>Behance ↗</span>
                    </a>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Interactive Inquiry Commission Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#eee8dc]/60 dark:bg-[#18191e] rounded-2xl p-8 sm:p-12 border border-[#2b2b2f]/10 dark:border-white/10 shadow-lg">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-light text-[#0e0e10] dark:text-white">Inquiry Registered in ERP</h3>
                  <p className="text-xs text-[#2b2b2f]/70 dark:text-zinc-400 max-w-sm mx-auto font-light leading-relaxed">
                    Thank you, {fullName}. Your commission brief has been routed to Ar. Pratik Wani. Our office will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-light text-[#0e0e10] dark:text-white">
                      Commission Brief
                    </h3>
                    <p className="text-xs text-[#2b2b2f]/70 dark:text-zinc-400 mt-1 font-light">
                      Tell us about your plot, timeline, or programmatic requirements.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Dr. Anand Mahindra / Priya Narang"
                        className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-[#0e0e10] dark:text-white focus:outline-hidden focus:border-[#b5532a]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98200 12345"
                          className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-[#0e0e10] dark:text-white focus:outline-hidden focus:border-[#b5532a]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="client@familyoffice.com"
                          className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-[#0e0e10] dark:text-white focus:outline-hidden focus:border-[#b5532a]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-1">
                          Project City / Region
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Alibaug / Mumbai / Hyderabad"
                          className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-[#0e0e10] dark:text-white focus:outline-hidden focus:border-[#b5532a]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-1">
                          Anticipated Investment
                        </label>
                        <select
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-[#0e0e10] dark:text-white focus:outline-hidden focus:border-[#b5532a]"
                        >
                          <option>₹1 Cr – ₹3 Cr (Apartment / Penthouse Interior)</option>
                          <option>₹3 Cr – ₹7 Cr (Luxury Villa / Commercial Studio)</option>
                          <option>₹7 Cr – ₹15 Cr (Bespoke Coastal Estate)</option>
                          <option>₹15 Cr+ (Institutional / Boutique Hotel)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-display uppercase tracking-editorial text-[#8a8d91] dark:text-zinc-400 mb-1">
                        Site Description &amp; Requirements
                      </label>
                      <textarea
                        rows={4}
                        value={reqs}
                        onChange={(e) => setReqs(e.target.value)}
                        placeholder="Contoured seaside plot in Alibaug, requesting exposed concrete, courtyard light well, and passive cross-ventilation..."
                        className="w-full bg-[#f8f4ec] dark:bg-[#202126] border border-[#2b2b2f]/20 dark:border-white/10 rounded-xl px-4 py-3 text-xs text-[#0e0e10] dark:text-white focus:outline-hidden focus:border-[#b5532a]"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-full bg-[#1c1d21] hover:bg-[#0e0e10] dark:bg-[#b5532a] dark:hover:bg-[#c75e32] text-white text-xs font-display uppercase tracking-editorial font-medium transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <span>Transmit Commission Brief to Principal Architect</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <p className="text-[10px] text-center text-[#8a8d91] dark:text-zinc-400 mt-3 font-mono">
                      Direct encrypted dispatch to Ar. Pratik Wani · Non-disclosure guaranteed.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
