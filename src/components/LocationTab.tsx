import React, { useState } from 'react';
import { MapPin, Navigation, Clock, Phone, ExternalLink, Compass, Car, Bike, Info, CheckCircle2 } from 'lucide-react';
import { businessInfo } from '../data/businessData';

export const LocationTab: React.FC = () => {
  const [selectedOrigin, setSelectedOrigin] = useState('Kampala Central / Nakasero');

  const originOptions = [
    { name: 'Kampala Central / Nakasero', driveTime: '37 mins', distance: '11.4 km', traffic: 'Moderate' },
    { name: 'Bugolobi / Port Bell', driveTime: '28 mins', distance: '8.2 km', traffic: 'Light' },
    { name: 'Ntinda / Bukoto', driveTime: '32 mins', distance: '9.6 km', traffic: 'Moderate' },
    { name: 'Kansanga / Ggaba', driveTime: '35 mins', distance: '12.1 km', traffic: 'Light' },
    { name: 'Entebbe International Airport', driveTime: '55 mins', distance: '38.5 km', traffic: 'Via Expressway' },
    { name: 'Mukono Town', driveTime: '48 mins', distance: '21.0 km', traffic: 'Heavy' }
  ];

  const currentRoute = originOptions.find((o) => o.name === selectedOrigin) || originOptions[0];

  return (
    <div className="space-y-10 py-8 text-[#1A1A1A]" id="location-tab-content">
      {/* Header Info */}
      <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-8 sm:p-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="bg-[#2E4A31] text-[#F7F3EE] px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-sans font-semibold">
              Kampala Location & Dispatch
            </span>
            <span className="text-[10px] uppercase font-sans tracking-widest opacity-50">
              37 Mins Drive
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-light font-serif tracking-tight text-[#1A1A1A]">
            Campus & Supply Counter
          </h2>
          <p className="text-[#1A1A1A]/70 text-sm font-sans max-w-2xl leading-relaxed">
            {businessInfo.address}. Estimated <strong>{businessInfo.travelTimeEstimate}</strong> drive under typical Kampala traffic conditions.
          </p>
        </div>

        <a
          id="google-maps-direct-link"
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Godwin Cooking School Kampala Uganda CHEF GODWIN FOODS AND KITCHEN')}`}
          target="_blank"
          rel="noreferrer"
          className="px-7 py-4 bg-[#1A1A1A] hover:bg-[#2E4A31] text-white text-[10px] uppercase tracking-widest font-sans font-medium transition-colors shrink-0 flex items-center gap-2"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Open Google Maps</span>
          <ExternalLink className="w-3 h-3 ml-1" />
        </a>
      </div>

      {/* Interactive Map Mockup & Route Planner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Visual Map Canvas / Vector Representation */}
        <div className="lg:col-span-8 bg-[#1A1A1A] border border-[#1A1A1A]/10 relative min-h-[440px] flex flex-col justify-between p-8 sm:p-10 text-[#F7F3EE]">
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px]" />
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="bg-[#F7F3EE]/10 backdrop-blur-md px-3 py-1.5 border border-[#F7F3EE]/10 flex items-center gap-2 text-[10px] uppercase font-sans tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
              <span className="text-[#F7F3EE]">Live GPS Coordinates</span>
            </div>

            <div className="text-xs font-mono text-[#C5A059]">
              0.3136° N, 32.5811° E (Kampala)
            </div>
          </div>

          {/* Central Pin Showcase */}
          <div className="relative z-10 my-auto text-center space-y-4 py-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 text-[#C5A059] mx-auto">
              <MapPin className="w-8 h-8 text-[#C5A059]" />
            </div>

            <div>
              <span className="text-[9px] uppercase font-sans tracking-[0.25em] text-[#C5A059] block mb-1">
                Kitchen & Academy Hub
              </span>
              <h3 className="text-2xl sm:text-3xl font-light font-serif text-[#F7F3EE]">
                CHEF GODWIN FOODS AND KITCHEN UGANDA
              </h3>
              <p className="text-xs text-[#F7F3EE]/70 font-sans mt-1">
                Godwin Cooking School Campus · Kampala, Uganda
              </p>
            </div>

            {/* Travel Time Tag */}
            <div className="inline-flex items-center gap-2 bg-[#F7F3EE]/5 px-4 py-2 border border-[#F7F3EE]/10 text-xs font-sans text-[#F7F3EE]/90">
              <Car className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Route from {currentRoute.name}: <strong className="text-[#C5A059]">{currentRoute.driveTime}</strong> ({currentRoute.distance})</span>
            </div>
          </div>

          {/* Map Footer Bar */}
          <div className="relative z-10 bg-[#F7F3EE]/10 backdrop-blur-md p-4 border border-[#F7F3EE]/10 flex flex-wrap items-center justify-between gap-3 text-xs font-sans">
            <div className="flex items-center gap-2 text-[#F7F3EE]/80">
              <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Open today until 4:00 PM</span>
            </div>
            <a
              href={`tel:${businessInfo.phoneRaw}`}
              className="text-[#C5A059] hover:underline font-mono text-xs font-semibold"
            >
              Direct Help: 0754 845995
            </a>
          </div>
        </div>

        {/* Route Selector & Dispatch Info */}
        <div className="lg:col-span-4 space-y-8">
          <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-8 space-y-4">
            <div className="pb-3 border-b border-[#1A1A1A]/10">
              <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 block">Drive Estimates</span>
              <h3 className="text-lg font-light font-serif text-[#1A1A1A]">
                Travel Time from Neighborhoods
              </h3>
            </div>

            <div className="space-y-2">
              {originOptions.map((opt) => (
                <button
                  key={opt.name}
                  id={`select-origin-${opt.name.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setSelectedOrigin(opt.name)}
                  className={`w-full text-left p-3 text-xs font-sans transition-all border ${
                    selectedOrigin === opt.name
                      ? 'bg-[#EBE7E0] border-[#1A1A1A] text-[#1A1A1A] font-semibold'
                      : 'bg-transparent hover:bg-[#EBE7E0]/60 border-[#1A1A1A]/10 text-[#1A1A1A]/70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="truncate pr-2">{opt.name}</span>
                    <span className="font-mono text-[#2E4A31] font-semibold shrink-0">{opt.driveTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-[#1A1A1A]/50 mt-1">
                    <span>{opt.distance}</span>
                    <span>Traffic: {opt.traffic}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="border border-[#1A1A1A]/10 bg-[#EBE7E0] p-8 space-y-4">
            <span className="text-[9px] uppercase font-sans tracking-[0.2em] opacity-50 block">
              Doorstep Dispatch Coverage
            </span>
            <div className="grid grid-cols-2 gap-3 text-xs font-sans text-[#1A1A1A]/80">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2E4A31] shrink-0" />
                <span>Kololo & Nakasero</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2E4A31] shrink-0" />
                <span>Ntinda & Bukoto</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2E4A31] shrink-0" />
                <span>Bugolobi & Luzira</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2E4A31] shrink-0" />
                <span>Kansanga & Munyonyo</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2E4A31] shrink-0" />
                <span>Entebbe Corridor</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#2E4A31] shrink-0" />
                <span>Mukono & Wakiso</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
