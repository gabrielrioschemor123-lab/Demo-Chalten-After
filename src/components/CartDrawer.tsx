/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Plus, Minus, Trash2, Send, ShoppingBag } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [tableNumber, setTableNumber] = useState<string>("");
  const [deliveryType, setDeliveryType] = useState<"mesa" | "takeaway">("mesa");

  const getNumericPrice = (p: number | string | null): number => {
    if (typeof p === "number") return p;
    return 0;
  };

  const total = cartItems.reduce((acc, item) => {
    const price = getNumericPrice(item.product.price);
    return acc + price * item.quantity;
  }, 0);

  const formatPrice = (val: number) => {
    return `$${val.toLocaleString("es-AR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  const handleSendWhatsApp = () => {
    if (cartItems.length === 0) return;

    let message = `¡Hola Chaltén After! 👋\n`;
    message += `Me gustaría realizar el siguiente pedido desde la Carta Digital:\n\n`;
    message += `🔹 *Tipo:* ${deliveryType === "mesa" ? `Consumo en Mesa ${tableNumber ? `#${tableNumber}` : "(No especificada)"}` : "Para retirar (Take Away)"}\n`;
    message += `-------------------------------------------\n`;

    cartItems.forEach((item) => {
      const numPrice = getNumericPrice(item.product.price);
      const priceStr = numPrice > 0 ? formatPrice(numPrice * item.quantity) : "Consultar";
      message += `• *${item.quantity}x* ${item.product.name} (${priceStr})\n`;
      if (item.notes) {
        message += `  _Nota: ${item.notes}_\n`;
      }
    });

    message += `-------------------------------------------\n`;
    message += `💰 *Total estimado:* ${formatPrice(total)}\n\n`;
    message += `¡Muchas gracias! 😊`;

    const encodedMessage = encodeURIComponent(message);
    // WhatsApp link - using a placeholder number for Chaltén After
    const whatsappUrl = `https://wa.me/5492954123456?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black"
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-zinc-950 border-l border-zinc-900 shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-zinc-900 p-5">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gastro-accent/10 border border-gastro-accent/20">
                  <ShoppingBag className="h-5 w-5 text-gastro-accent" />
                  {cartItems.length > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gastro-accent text-[10px] font-bold text-zinc-950">
                      {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white uppercase tracking-tight">Tu Pedido</h2>
                  <p className="text-[10px] text-zinc-500 font-medium tracking-wide uppercase">Chaltén After</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-zinc-400 hover:text-white transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {cartItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-20">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-900 border border-zinc-850 text-zinc-600 mb-4">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-base font-bold text-zinc-400">Tu bolsa está vacía</h3>
                  <p className="mt-1 text-xs text-zinc-500 max-w-xs leading-relaxed">
                    Navegá por la carta y agregá tus productos favoritos para armar tu pedido.
                  </p>
                </div>
              ) : (
                <>
                  {/* Delivery Mode selector */}
                  <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-900 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Modalidad</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setDeliveryType("mesa")}
                        className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          deliveryType === "mesa"
                            ? "bg-gastro-accent/15 border-gastro-accent text-gastro-accent"
                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        Consumo en Mesa
                      </button>
                      <button
                        onClick={() => setDeliveryType("takeaway")}
                        className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          deliveryType === "takeaway"
                            ? "bg-gastro-accent/15 border-gastro-accent text-gastro-accent"
                            : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        Para Llevar
                      </button>
                    </div>

                    {deliveryType === "mesa" && (
                      <div className="pt-2 animate-fadeIn">
                        <label className="block text-[10px] uppercase font-bold text-zinc-500 tracking-wider mb-1.5">
                          Número de Mesa
                        </label>
                        <input
                          type="text"
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          placeholder="Ej. Mesa 4 o Barra"
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gastro-accent transition-all"
                        />
                      </div>
                    )}
                  </div>

                  {/* Items list */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Items Seleccionados</h4>
                      <button
                        onClick={onClearCart}
                        className="text-xs text-zinc-500 hover:text-red-400 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Vaciar</span>
                      </button>
                    </div>

                    <div className="divide-y divide-zinc-900">
                      {cartItems.map((item) => (
                        <div key={item.product.id} className="py-4 flex gap-3 first:pt-0 last:pb-0">
                          <div className="flex-1 space-y-1.5">
                            <div className="flex items-start justify-between">
                              <h5 className="text-sm font-bold text-zinc-100 pr-2">
                                {item.product.name}
                              </h5>
                              <span className="text-sm font-black text-gastro-accent whitespace-nowrap">
                                {typeof item.product.price === "number"
                                  ? formatPrice(item.product.price * item.quantity)
                                  : "Consultar"}
                              </span>
                            </div>
                            <p className="text-xs text-zinc-500 line-clamp-1">
                              {item.product.description}
                            </p>

                            {/* Item Notes */}
                            <input
                              type="text"
                              value={item.notes || ""}
                              onChange={(e) => {
                                // Trigger update notes via quantity hook or similar
                                item.notes = e.target.value;
                              }}
                              placeholder="Agregar nota (ej. Sin hielo)"
                              className="w-full bg-zinc-900/30 border border-zinc-900/80 rounded px-2.5 py-1 text-[11px] text-zinc-400 placeholder-zinc-700 focus:outline-none focus:border-zinc-800"
                            />
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex flex-col items-center justify-between h-20 bg-zinc-900/80 rounded-xl p-1 border border-zinc-900">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              className="p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                            <span className="text-xs font-black text-white px-2">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => {
                                if (item.quantity === 1) {
                                  onRemoveItem(item.product.id);
                                } else {
                                  onUpdateQuantity(item.product.id, -1);
                                }
                              }}
                              className="p-1 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Drawer Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-zinc-900 bg-zinc-950 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Total Estimado</span>
                  <span className="text-2xl font-black text-gastro-accent tracking-tight">
                    {formatPrice(total)}
                  </span>
                </div>

                <p className="text-[10px] text-zinc-500 text-center leading-relaxed">
                  El pedido se enviará por WhatsApp como un borrador listo para enviar. Esto agiliza la atención en el local o cocina.
                </p>

                <button
                  onClick={handleSendWhatsApp}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gastro-accent hover:bg-gastro-accent-hover text-zinc-950 py-3.5 text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-gastro-accent/20 cursor-pointer active:scale-95"
                >
                  <Send className="h-4 w-4" />
                  <span>Enviar Pedido por WhatsApp</span>
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
