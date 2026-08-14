import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  Heart, 
  Utensils, 
  Flame, 
  Truck,
  Instagram
} from 'lucide-react';
import { businessInfo, chefProfile } from '../data/businessData';

export const AboutTab: React.FC = () => {
  return (
    <div className="space-y-12 py-8 text-[#1A1A1A]" id="about-tab-content">
      {/* Chef Profile Card - Editorial Frame */}
      <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-8 sm:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border border-[#1A1A1A]/20 shadow-md bg-[#EBE7E0]">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
                alt="Chef Godwin"
                className="w-full h-full object-cover grayscale-[20%]"
              />
              <div className="absolute bottom-2 inset-x-0 bg-[#1A1A1A]/85 backdrop-blur-sm text-[#F7F3EE] text-[9px] uppercase font-sans tracking-widest py-1">
                Executive Chef & Founder
              </div>
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-light font-serif text-[#1A1A1A]">
                {chefProfile.name}
              </h3>
              <p className="text-xs text-[#1A1A1A]/60 font-sans tracking-wider uppercase mt-1">
                {chefProfile.title}
              </p>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-[#2E4A31] text-[#F7F3EE] text-[9px] uppercase tracking-widest px-3 py-1 font-sans font-semibold">
                <Flame className="w-3 h-3 text-[#C5A059]" />
                {chefProfile.experienceYears}+ Years Heritage Mastery
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div>
              <span className="text-[9px] uppercase font-sans tracking-[0.3em] opacity-40 block mb-1">
                The Culinary Heritage
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light font-serif text-[#1A1A1A] leading-tight">
                Authentic Ugandan Gastronomy & High-Precision Kitchen Supplies
              </h2>
            </div>

            <p className="text-[#1A1A1A]/75 text-sm sm:text-base leading-relaxed font-sans">
              {chefProfile.bio}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="text-[9px] uppercase font-sans tracking-[0.2em] opacity-50">
                Core Culinary Domains:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {chefProfile.specialties.map((spec, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#1A1A1A]/80 bg-[#EBE7E0] p-3 border border-[#1A1A1A]/10 font-sans">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2E4A31] mt-1.5 shrink-0" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <h4 className="text-[9px] uppercase font-sans tracking-[0.2em] opacity-50 mb-3">
                Accreditations & Professional Milestones:
              </h4>
              <ul className="space-y-2 text-xs text-[#1A1A1A]/80 font-sans">
                {chefProfile.awards.map((award, idx) => (
                  <li key={idx} className="flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-[#C5A059] shrink-0" />
                    <span>{award}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Business Hours & Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Operating Hours Table */}
        <div className="lg:col-span-6 border border-[#1A1A1A]/10 bg-[#F7F3EE] p-8 sm:p-10 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#1A1A1A]/10">
            <div>
              <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 block">Schedule</span>
              <h3 className="text-2xl font-light font-serif text-[#1A1A1A]">
                Operating Hours
              </h3>
            </div>
            <span className="bg-[#2E4A31] text-[#F7F3EE] text-[9px] uppercase tracking-widest font-sans px-3 py-1 font-semibold">
              Open · Closes 4:00 PM
            </span>
          </div>

          <p className="text-xs text-[#1A1A1A]/60 font-sans">
            Godwin Cooking School and food product wholesale counter operates regular business hours in Kampala.
          </p>

          <div className="divide-y divide-[#1A1A1A]/10 text-xs font-sans">
            {businessInfo.operatingHours.map((item, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between">
                <span className="text-[#1A1A1A] font-medium">{item.day}</span>
                <span className={`font-mono text-[11px] ${item.isOpen ? 'text-[#1A1A1A]/80' : 'text-[#8B0000] font-semibold'}`}>
                  {item.hours}
                </span>
              </div>
            ))}
          </div>

          <div className="bg-[#EBE7E0] p-4 border border-[#1A1A1A]/10 text-xs text-[#1A1A1A]/80 font-sans">
            <span className="font-semibold text-[#1A1A1A] block mb-1">Campus Tours & Masterclasses:</span>
            Practical kitchen sessions take place throughout morning and weekend cohorts. Call ahead for guided walkthroughs.
          </div>
        </div>

        {/* Contact & Facility Highlights */}
        <div className="lg:col-span-6 space-y-8">
          <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-8 sm:p-10 space-y-6">
            <div className="pb-4 border-b border-[#1A1A1A]/10">
              <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 block">Inquiries</span>
              <h3 className="text-2xl font-light font-serif text-[#1A1A1A]">
                Official Contact
              </h3>
            </div>

            <div className="space-y-3 text-xs font-sans">
              <div className="flex items-start gap-3.5 p-4 bg-[#EBE7E0] border border-[#1A1A1A]/10">
                <Phone className="w-4 h-4 text-[#2E4A31] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] uppercase font-sans tracking-widest opacity-50 block">Phone & WhatsApp</span>
                  <a href={`tel:${businessInfo.phoneRaw}`} className="font-serif text-base text-[#1A1A1A] hover:text-[#2E4A31]">
                    {businessInfo.phone} ({businessInfo.phoneRaw})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#EBE7E0] border border-[#1A1A1A]/10">
                <MapPin className="w-4 h-4 text-[#2E4A31] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] uppercase font-sans tracking-widest opacity-50 block">Premises Address</span>
                  <span className="font-serif text-base text-[#1A1A1A] block">{businessInfo.address}</span>
                  <span className="text-[10px] text-[#1A1A1A]/60 block mt-0.5">Approx 37 mins from Central Kampala</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 bg-[#EBE7E0] border border-[#1A1A1A]/10">
                <Mail className="w-4 h-4 text-[#2E4A31] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[9px] uppercase font-sans tracking-widest opacity-50 block">Email Inquiries</span>
                  <a href={`mailto:${businessInfo.email}`} className="font-mono text-xs text-[#1A1A1A] hover:underline">
                    {businessInfo.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] text-[#F7F3EE] p-8 border border-[#1A1A1A]/10 space-y-4">
            <span className="text-[9px] uppercase font-sans tracking-[0.3em] text-[#C5A059] block">
              Equipped Facilities
            </span>
            <h4 className="text-xl font-light font-serif text-[#F7F3EE]">
              Kitchen Infrastructure & Services
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#F7F3EE]/80 font-sans">
              {businessInfo.facilities.map((fac, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 bg-[#C5A059] shrink-0" />
                  <span>{fac}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
