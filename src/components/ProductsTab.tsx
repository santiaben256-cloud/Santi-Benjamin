import React, { useState, useMemo } from 'react';
import { Search, ShoppingBag, Check, Filter, Sparkles, Phone, MessageCircle, PackageCheck, AlertCircle } from 'lucide-react';
import { productsList, businessInfo } from '../data/businessData';
import { Product } from '../types';

interface ProductsTabProps {
  onAddToCart: (product: Product) => void;
  cartItemsMap: Record<string, number>;
}

export const ProductsTab: React.FC<ProductsTabProps> = ({
  onAddToCart,
  cartItemsMap
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Supplies' },
    { id: 'spices', label: 'Spices & Blends' },
    { id: 'sauces', label: 'Sauces & Pastes' },
    { id: 'flours', label: 'Flours & Powders' },
    { id: 'oils', label: 'Ghee & Oils' },
    { id: 'grains', label: 'Grains & Rice' },
    { id: 'supplies', label: 'Kitchen Cutlery' }
  ];

  const filteredProducts = useMemo(() => {
    return productsList.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.origin && product.origin.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="space-y-10 py-8 text-[#1A1A1A]" id="products-tab-content">
      {/* Editorial Header Banner */}
      <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-8 sm:p-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="bg-[#2E4A31] text-[#F7F3EE] px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-sans font-semibold">
              Food Supply Division
            </span>
            <span className="text-[10px] uppercase font-sans tracking-widest opacity-50">
              Wholesale & Retail
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-light font-serif tracking-tight text-[#1A1A1A]">
            Chef Godwin Food Supplies & Spice Pantry
          </h2>
          <p className="text-[#1A1A1A]/70 text-sm font-sans max-w-2xl leading-relaxed">
            Authentic spices, unadulterated Ankole ghee, and specialty milling prepared in our Kampala kitchens. Trusted by restaurateurs, caterers, and households throughout Uganda.
          </p>
        </div>

        <div className="bg-[#EBE7E0] p-6 border border-[#1A1A1A]/10 text-left md:text-right shrink-0">
          <span className="text-[9px] uppercase font-sans tracking-widest opacity-50 block">Wholesale Direct</span>
          <p className="text-xl font-light font-serif text-[#1A1A1A] mt-0.5">0754 845995</p>
          <a
            id="products-whatsapp-inquiry-link"
            href={`https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent('Hello Chef Godwin, I would like to inquire about wholesale food supplies pricing and supply terms.')}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-[#2E4A31] font-sans font-semibold hover:underline mt-2"
          >
            <MessageCircle className="w-3 h-3" />
            <span>WhatsApp Bulk Orders</span>
          </a>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-[#1A1A1A]/10 pb-4">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`filter-category-${cat.id}`}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 text-[10px] uppercase tracking-widest font-sans whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#1A1A1A] text-white font-semibold'
                  : 'bg-transparent text-[#1A1A1A]/70 hover:text-[#1A1A1A] border border-[#1A1A1A]/15 hover:border-[#1A1A1A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#1A1A1A]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="search-food-products-input"
            type="text"
            placeholder="Search spices, ghee, flours..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-white/70 border border-[#1A1A1A]/20 focus:outline-none focus:border-[#1A1A1A] font-sans"
          />
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-[#F7F3EE] p-12 text-center border border-[#1A1A1A]/10">
          <AlertCircle className="w-8 h-8 text-[#1A1A1A]/40 mx-auto mb-3" />
          <h3 className="text-lg font-serif text-[#1A1A1A]">No food products found</h3>
          <p className="text-xs text-[#1A1A1A]/60 mt-1 font-sans">Try adjusting your search keywords or category filters.</p>
          <button
            onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
            className="mt-4 px-5 py-2 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-sans"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const currentQtyInCart = cartItemsMap[product.id] || 0;

            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                className="bg-[#EBE7E0]/30 border border-[#1A1A1A]/10 overflow-hidden flex flex-col hover:border-[#1A1A1A]/40 transition-all duration-200 group"
              >
                {/* Product Image */}
                <div className="relative h-52 overflow-hidden bg-stone-200">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {product.isPopular && (
                    <span className="absolute top-3 left-3 bg-[#1A1A1A] text-[#F7F3EE] text-[9px] font-sans uppercase tracking-widest px-2.5 py-1">
                      Signature
                    </span>
                  )}

                  {product.bulkDiscountAvailable && (
                    <span className="absolute top-3 right-3 bg-[#2E4A31] text-[#F7F3EE] text-[9px] font-sans uppercase tracking-widest px-2.5 py-0.5">
                      Bulk Tier
                    </span>
                  )}

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <span className="bg-[#F7F3EE]/95 text-[#1A1A1A] text-[9px] font-mono px-2 py-0.5 border border-[#1A1A1A]/10">
                      {product.unit}
                    </span>
                    {product.origin && (
                      <span className="bg-[#F7F3EE]/95 text-[#2E4A31] text-[9px] font-sans uppercase tracking-wider px-2 py-0.5 border border-[#1A1A1A]/10 font-semibold">
                        {product.origin}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4 bg-[#F7F3EE]">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-[#2E4A31] font-sans font-semibold block mb-1">
                      {product.category}
                    </span>
                    <h3 className="font-serif font-normal text-[#1A1A1A] text-lg leading-snug line-clamp-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#1A1A1A]/70 mt-2 line-clamp-3 leading-relaxed font-sans">
                      {product.description}
                    </p>

                    {product.packagingSize && (
                      <div className="mt-3 text-[10px] text-[#1A1A1A]/60 bg-[#EBE7E0] p-2 border border-[#1A1A1A]/10 font-sans">
                        <span className="font-semibold text-[#1A1A1A]">Package:</span> {product.packagingSize}
                      </div>
                    )}
                  </div>

                  {/* Price and Cart Action */}
                  <div className="pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 block">Price</span>
                      <p className="font-serif text-lg text-[#1A1A1A] font-medium">
                        UGX {product.priceUGX.toLocaleString()}
                      </p>
                    </div>

                    <button
                      id={`buy-btn-${product.id}`}
                      onClick={() => onAddToCart(product)}
                      className={`flex items-center gap-1.5 px-4 py-2.5 text-[9px] uppercase tracking-widest font-sans transition-all active:scale-95 ${
                        currentQtyInCart > 0
                          ? 'bg-[#2E4A31] text-white'
                          : 'bg-[#1A1A1A] hover:bg-[#2E4A31] text-white'
                      }`}
                    >
                      {currentQtyInCart > 0 ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Added ({currentQtyInCart})</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3 h-3" />
                          <span>Add to Quote</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bulk & Wholesale Catering Notice */}
      <div className="bg-[#1A1A1A] text-[#F7F3EE] p-8 sm:p-12 border border-[#1A1A1A]/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-3xl">
          <span className="text-[9px] uppercase font-sans tracking-[0.3em] text-[#C5A059] block">
            Institutional Supply
          </span>
          <h3 className="text-2xl sm:text-3xl font-light font-serif text-[#F7F3EE]">
            Commercial Supply Contracts for Hotels, Lodges & Supermarkets
          </h3>
          <p className="text-[#F7F3EE]/70 text-xs sm:text-sm font-sans leading-relaxed">
            We deliver bulk pilau spice drums, 10kg–50kg pure Ankole ghee tins, matooke flour bags, and chef-curated marinades across Kampala, Jinja, Entebbe, and international cargo dispatches.
          </p>
        </div>

        <a
          id="products-call-wholesale-btn"
          href={`tel:${businessInfo.phoneRaw}`}
          className="px-7 py-4 bg-[#F7F3EE] hover:bg-[#C5A059] text-[#1A1A1A] font-sans text-[10px] uppercase tracking-widest transition-colors active:scale-95 shrink-0 flex items-center gap-2 font-medium"
        >
          <Phone className="w-3.5 h-3.5 text-[#2E4A31]" />
          <span>Call 0754 845995</span>
        </a>
      </div>
    </div>
  );
};
