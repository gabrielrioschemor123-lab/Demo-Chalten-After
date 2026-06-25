/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Plus, Check, Star } from "lucide-react";
import { Product } from "../types";

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart?: (product: Product) => void;
  isAdded?: boolean;
}

export default function ProductCard({
  product,
  onAddToCart,
  isAdded = false,
}: ProductCardProps) {
  // Format price helper
  const formatPrice = (val: number | string | null) => {
    if (val === null || val === "Consultar") return product.priceLabel || "Consultar";
    if (typeof val === "string") return val;
    return `$${val.toLocaleString("es-AR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const isConsultative = product.price === null || product.price === "Consultar";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-2xl transition-all duration-350 ${
        isConsultative
          ? "bg-gradient-to-br from-[#1E1E1E] to-[#141414] border border-gastro-accent/20"
          : "bg-[#141414] border border-white/5 hover:border-white/10"
      }`}
      id={`product-card-${product.id}`}
    >
      {/* Background glow highlights */}
      {isConsultative ? (
        <div className="absolute right-[-20%] bottom-[-20%] w-48 h-48 bg-gastro-accent opacity-10 rounded-full blur-[80px] pointer-events-none" />
      ) : (
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-gastro-accent opacity-5 blur-3xl group-hover:opacity-10 group-hover:scale-125 transition-all duration-500 pointer-events-none" />
      )}

      <div>
        {/* Optional Product Image */}
        {product.image && (
          <div className="relative mb-5 h-48 w-full overflow-hidden rounded-2xl border border-white/5 bg-zinc-900">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Badges overlaid on top of image */}
            <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 pointer-events-none">
              {product.badge ? (
                <span className="px-2.5 py-1 bg-black/75 backdrop-blur-md rounded text-[10px] text-gastro-accent uppercase tracking-widest font-bold border border-gastro-accent/20">
                  {product.badge}
                </span>
              ) : (
                <div />
              )}
              {product.popular && (
                <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500 uppercase tracking-widest bg-black/75 backdrop-blur-md px-2.5 py-1 rounded border border-amber-500/20">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  <span>Destacado</span>
                </span>
              )}
            </div>
          </div>
        )}

        {/* Badge & Popularity Star (Rendered normally if NO image exists) */}
        {!product.image && (
          <div className="flex items-center justify-between gap-2 mb-4">
            {product.badge ? (
              <span className="px-2.5 py-1 bg-white/5 rounded text-[10px] text-gastro-accent uppercase tracking-widest font-bold border border-gastro-accent/20">
                {product.badge}
              </span>
            ) : (
              <div />
            )}
            {product.popular && (
              <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500 uppercase tracking-widest bg-amber-500/5 px-2.5 py-1 rounded border border-amber-500/20">
                <Star className="h-3 w-3 fill-amber-500" />
                <span>Destacado</span>
              </span>
            )}
          </div>
        )}

        {/* Title / Header */}
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-bold text-white group-hover:text-gastro-accent transition-colors duration-200 leading-tight">
            {product.name}
          </h3>
          {isConsultative && (
            <span className="bg-gastro-accent px-3 py-1 rounded-lg text-black font-black text-xs uppercase tracking-tighter whitespace-nowrap shadow-[0_0_15px_rgba(217,119,54,0.2)]">
              Consultar
            </span>
          )}
        </div>

        {/* Description */}
        {product.description && (
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {product.description}
          </p>
        )}

        {/* Ingredients/Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-white/5 px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider text-zinc-500 border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Price and Add Button */}
      <div className="mt-6 flex items-center justify-between pt-4 border-t border-white/5">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Precio</span>
          <span
            className={`text-2xl font-black tracking-tight ${
              isConsultative ? "text-zinc-500" : "text-gastro-accent"
            }`}
          >
            {formatPrice(product.price)}
          </span>
        </div>

        {onAddToCart && !isConsultative && (
          <button
            onClick={() => onAddToCart(product)}
            id={`btn-add-${product.id}`}
            className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-all duration-300 ${
              isAdded
                ? "bg-zinc-900 border-zinc-850 text-gastro-accent shadow-inner"
                : "bg-gastro-accent hover:bg-gastro-accent-hover text-zinc-950 border-transparent hover:scale-105 shadow-lg shadow-gastro-accent/10"
            }`}
            title="Agregar al pedido"
          >
            {isAdded ? (
              <Check className="h-5 w-5 stroke-[2.5]" />
            ) : (
              <Plus className="h-5 w-5 stroke-[2.5]" />
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
}
