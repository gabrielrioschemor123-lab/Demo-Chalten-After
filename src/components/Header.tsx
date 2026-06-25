/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { MapPin, Clock, Instagram, Phone } from "lucide-react";

export default function Header() {
  return (
    <header className="relative w-full border-b border-zinc-900 bg-[#0a0a0a] transition-all duration-300">
      {/* Decorative top bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-amber-600 via-gastro-accent to-yellow-500" />

      <div className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        <div className="flex flex-col items-center text-center">
          {/* Logo Badge */}
          <div className="relative mb-6 flex h-28 w-28 items-center justify-center rounded-full border border-gastro-accent/30 bg-white shadow-lg shadow-gastro-accent/5 transition-transform duration-500 hover:scale-105 overflow-hidden">
            <img 
              src="https://i.postimg.cc/TPMZxdgF/logo-png.png" 
              alt="Chaltén After Logo" 
              className="h-20 w-20 object-contain z-10"
              referrerPolicy="no-referrer" 
            />
            {/* Outer rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-gastro-accent/20 animate-spin" style={{ animationDuration: "40s" }} />
            <div className="absolute -inset-1 rounded-full border border-zinc-900" />
          </div>

          {/* Location details with elegant underlining */}
          <div className="tracking-[0.3em] text-gastro-accent text-xs font-semibold uppercase mb-3 underline underline-offset-8 decoration-gastro-accent/30">
            Santa Rosa · La Pampa
          </div>

          {/* Title & Tagline */}
          <h1 className="font-display text-5xl font-black tracking-tighter text-white md:text-6xl uppercase">
            Chaltén<span className="text-gastro-accent"> After</span>
          </h1>
          <p className="mt-4 text-xs font-medium tracking-widest uppercase text-zinc-400">
            Cervecería & Espacio Gastronómico
          </p>

          <div className="mt-4 h-[2px] w-12 bg-gastro-accent/40" />

          {/* Quick Info Tags */}
          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-zinc-300">
            <div className="flex items-center gap-1.5 rounded-full bg-zinc-900/60 px-3 py-1.5 border border-zinc-800 shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-gastro-accent" />
              <span>Av. San Martín 220</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-zinc-900/60 px-3 py-1.5 border border-zinc-800 shadow-sm">
              <Clock className="h-3.5 w-3.5 text-gastro-accent" />
              <span>Todos los días: 09:00 a 03:00 hs</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-5 flex gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-gastro-accent transition-colors duration-200"
              id="instagram-link"
            >
              <Instagram className="h-4 w-4" />
              <span>@chaltenafter</span>
            </a>
            <span className="text-zinc-700">|</span>
            <a
              href="https://wa.me/5492954000000"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-gastro-accent transition-colors duration-200"
              id="whatsapp-contact-link"
            >
              <Phone className="h-4 w-4" />
              <span>Consultas WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
