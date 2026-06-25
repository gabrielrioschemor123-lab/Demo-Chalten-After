/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Search, ShoppingBag, MapPin, Beer, Phone, Trash2, ChevronDown } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "./data";
import { Product, CartItem } from "./types";
import Header from "./components/Header";
import CategoryNav from "./components/CategoryNav";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>("desayuno-merienda");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("chalten_cart");
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error("Error reading cart from localStorage", e);
    }
  }, []);

  // Save cart to localStorage on change
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem("chalten_cart", JSON.stringify(newCart));
    } catch (e) {
      console.error("Error writing cart to localStorage", e);
    }
  };

  // Toast helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Add item to cart
  const handleAddToCart = (product: Product) => {
    const existing = cart.find((item) => item.product.id === product.id);
    let newCart: CartItem[];
    if (existing) {
      newCart = cart.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newCart = [...cart, { product, quantity: 1, notes: "" }];
    }
    saveCart(newCart);
    triggerToast(`¡"${product.name}" agregado al pedido!`);
  };

  // Update item quantity
  const handleUpdateQuantity = (productId: string, delta: number) => {
    const newCart = cart.map((item) => {
      if (item.product.id === productId) {
        const nextQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, nextQty) };
      }
      return item;
    });
    saveCart(newCart);
  };

  // Remove item
  const handleRemoveItem = (productId: string) => {
    const newCart = cart.filter((item) => item.product.id !== productId);
    saveCart(newCart);
  };

  // Clear cart
  const handleClearCart = () => {
    saveCart([]);
    triggerToast("Se ha vaciado el pedido.");
  };

  // Filter products by category and search term
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.tags && product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  // Obtener subcategorías únicas presentes en los productos de la categoría activa
  const activeSubcategories = Array.from(
    new Set(
      PRODUCTS.filter((p) => p.category === activeCategory && p.subcategory)
        .map((p) => p.subcategory)
    )
  ) as string[];

  // Keep track of which subcategories are expanded
  const [openSubcategories, setOpenSubcategories] = useState<Record<string, boolean>>({});

  // Reset/set all subcategories as open by default when category changes
  useEffect(() => {
    const initialOpen: Record<string, boolean> = {};
    activeSubcategories.forEach((subcat) => {
      initialOpen[subcat] = true;
    });
    setOpenSubcategories(initialOpen);
  }, [activeCategory]);

  const toggleSubcategory = (subcat: string) => {
    setOpenSubcategories((prev) => ({
      ...prev,
      [subcat]: !prev[subcat],
    }));
  };

  const isSubcategoryOpen = (subcat: string) => {
    if (searchTerm.trim() !== "") return true; // Force expand when searching
    return !!openSubcategories[subcat];
  };

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-[#e0e0e0] antialiased selection:bg-gastro-accent selection:text-zinc-950">
      {/* Dynamic background lighting */}
      <div className="pointer-events-none fixed top-0 left-1/2 -z-10 h-[500px] w-full max-w-7xl -translate-x-1/2 bg-[radial-gradient(circle_at_top,rgba(217,119,54,0.08),transparent_60%)]" />

      {/* Header component */}
      <Header />

      {/* Category Navigation (horizontal scrollable) */}
      <CategoryNav
        categories={CATEGORIES}
        activeCategoryId={activeCategory}
        onSelectCategory={(id) => {
          setActiveCategory(id);
          setSearchTerm(""); // Reset search when switching categories
        }}
      />

      <main className="mx-auto max-w-4xl px-4 py-8 space-y-8">
        {/* Search and Filters bar */}
        <div className="relative flex items-center">
          <div className="absolute left-4 text-zinc-500">
            <Search className="h-4.5 w-4.5" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Buscar en ${CATEGORIES.find(c => c.id === activeCategory)?.name || "carta"}...`}
            className="w-full rounded-2xl border border-white/5 bg-[#141414]/80 py-3.5 pl-11 pr-4 text-sm text-white placeholder-zinc-500 transition-all duration-300 focus:border-gastro-accent/50 focus:bg-[#141414] focus:outline-none focus:ring-1 focus:ring-gastro-accent/30"
            id="search-input"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-4 text-xs text-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              Borrar
            </button>
          )}
        </div>

        {/* Section Heading */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-black text-white uppercase tracking-tight">
              {CATEGORIES.find(c => c.id === activeCategory)?.name}
            </h2>
            <p className="text-xs text-zinc-500">
              Selección de productos frescos preparados para vos
            </p>
          </div>
          <span className="text-xs font-mono font-medium text-zinc-500">
            {filteredProducts.length} {filteredProducts.length === 1 ? "producto" : "productos"}
          </span>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className={activeSubcategories.length > 0 ? "space-y-4" : "space-y-10"}>
            {activeSubcategories.length > 0 ? (
              activeSubcategories.map((subcat) => {
                const subcatProducts = filteredProducts.filter(
                  (p) => p.subcategory === subcat
                );
                if (subcatProducts.length === 0) return null;
                const isOpen = isSubcategoryOpen(subcat);
                return (
                  <div key={subcat} className="overflow-hidden rounded-2xl border border-white/5 bg-[#141414]/30">
                    {/* Accordion Header */}
                    <button
                      onClick={() => toggleSubcategory(subcat)}
                      className="flex w-full items-center justify-between p-4 px-5 text-left bg-[#141414]/80 hover:bg-[#1a1a1a] active:bg-zinc-900 transition-colors duration-300 focus:outline-none focus:ring-1 focus:ring-gastro-accent/20 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${isOpen ? "bg-gastro-accent scale-110 shadow-[0_0_8px_rgba(217,119,54,0.6)]" : "bg-zinc-600"}`} />
                        <h3 className={`font-display text-xs font-black uppercase tracking-[0.2em] transition-colors duration-300 ${isOpen ? "text-gastro-accent" : "text-zinc-300"}`}>
                          {subcat}
                        </h3>
                        <span className="text-[10px] font-mono font-medium text-zinc-500 bg-black/40 px-2 py-0.5 rounded-full border border-white/5">
                          {subcatProducts.length} {subcatProducts.length === 1 ? "ítem" : "ítems"}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 text-zinc-400 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-gastro-accent" : ""
                        }`}
                      />
                    </button>

                    {/* Accordion Content */}
                    <motion.div
                      initial={false}
                      animate={isOpen ? "open" : "collapsed"}
                      variants={{
                        open: { height: "auto", opacity: 1 },
                        collapsed: { height: 0, opacity: 0 }
                      }}
                      transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 border-t border-white/5 bg-black/20">
                        <div className="grid gap-6 sm:grid-cols-2">
                          <AnimatePresence mode="popLayout">
                            {subcatProducts.map((product) => {
                              const isAdded = cart.some((item) => item.product.id === product.id);
                              return (
                                <ProductCard
                                  key={product.id}
                                  product={product}
                                  onAddToCart={handleAddToCart}
                                  isAdded={isAdded}
                                />
                              );
                            })}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                );
              })
            ) : (
              <div className="grid gap-6 sm:grid-cols-2" id="products-grid">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product) => {
                    const isAdded = cart.some((item) => item.product.id === product.id);
                    return (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                        isAdded={isAdded}
                      />
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-900 bg-zinc-900/10 py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-zinc-700" />
            <h3 className="mt-4 text-sm font-bold text-zinc-400">No encontramos productos</h3>
            <p className="mt-1 text-xs text-zinc-500 max-w-xs mx-auto">
              {searchTerm
                ? `Ningún ítem coincide con tu búsqueda "${searchTerm}" en esta categoría.`
                : "No hay productos disponibles actualmente en esta sección."}
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-gastro-accent hover:text-white transition-colors cursor-pointer"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        )}

        {/* About Local Card */}
        <div className="rounded-3xl border border-white/5 bg-[#141414] p-6 space-y-4 shadow-2xl">
          <div className="flex items-center gap-2.5">
            <MapPin className="h-5 w-5 text-gastro-accent" />
            <h3 className="font-display text-base font-bold text-white uppercase tracking-wider">Sobre Chaltén After</h3>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Ubicados en <span className="text-white font-medium">Av. San Martín 220</span> (Santa Rosa, La Pampa), creamos un refugio para los amantes de la buena cerveza y los momentos compartidos. Nuestra carta digital te permite armar tu pedido para enviarlo por WhatsApp directamente a nuestro personal, facilitando un servicio rápido y eficiente. ¡Salud!
          </p>
        </div>
      </main>

      {/* Simple elegant Footer */}
      <footer className="border-t border-white/5 bg-black/50 py-8 text-zinc-500">
        <div className="mx-auto max-w-4xl px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest">
          <div>CARTA DIGITAL · v1.2</div>
          <div className="flex gap-6">
            <span>Wi-Fi: Chaltén_Public</span>
            <span className="text-gastro-accent">Siguenos @chaltenafter</span>
          </div>
        </div>
      </footer>

      {/* Cart Drawer component */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Floating Action Button (FAB) for Cart */}
      <AnimatePresence>
        {cartTotalItems > 0 && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsCartOpen(true)}
            id="floating-cart-button"
            className="fixed bottom-6 right-6 z-40 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-gastro-accent text-zinc-950 shadow-xl shadow-gastro-accent/20 border-2 border-zinc-950"
            title="Ver mi pedido"
          >
            <ShoppingBag className="h-6 w-6 stroke-[2.5]" />
            <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-white text-[11px] font-black text-zinc-950 shadow-md">
              {cartTotalItems}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-6 left-1/2 z-50 transform rounded-xl bg-zinc-900 border border-zinc-800 px-5 py-3 text-sm text-zinc-100 shadow-xl flex items-center gap-2.5"
          >
            <span className="h-2 w-2 rounded-full bg-gastro-accent animate-ping" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
