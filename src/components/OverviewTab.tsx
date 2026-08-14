import React from 'react';
import { 
  ShoppingBag, 
  GraduationCap, 
  Phone, 
  Clock, 
  MapPin, 
  Star, 
  Utensils, 
  Truck, 
  Award, 
  Play, 
  ArrowRight, 
  MessageCircle,
  Sparkles,
  HeartHandshake,
  CheckCircle,
  ExternalLink,
  Navigation
} from 'lucide-react';
import { businessInfo, productsList, cookingCourses, reviewsList, galleryPhotos } from '../data/businessData';
import { Product, CookingCourse } from '../types';

interface OverviewTabProps {
  onSelectTab: (tab: string) => void;
  onAddToCart: (product: Product) => void;
  onEnrollCourse: (course: CookingCourse) => void;
  onPlayVideo: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  onSelectTab,
  onAddToCart,
  onEnrollCourse,
  onPlayVideo
}) => {
  const featuredProducts = productsList.slice(0, 4);
  const featuredCourses = cookingCourses.slice(0, 2);
  const recentReviews = reviewsList.slice(0, 3);
  const videoItem = galleryPhotos.find(p => p.isVideo);

  return (
    <div className="space-y-12 py-8 text-[#1A1A1A]" id="overview-tab-content">
      {/* Editorial Split Hero Section (Matches Design Theme) */}
      <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-sm">
        
        {/* Left Editorial Section (5 cols on lg) */}
        <section className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#1A1A1A]/10 bg-[#F7F3EE]">
          <div>
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <span className="bg-[#2E4A31] text-[#F7F3EE] px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-sans font-semibold">
                Open Now
              </span>
              <span className="text-xs font-sans italic opacity-60 font-medium">
                Closes {businessInfo.closingTime}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light font-serif leading-[0.9] mb-6 sm:mb-8 tracking-tight text-[#1A1A1A]">
              The Soul of <br />
              <span className="italic font-normal">Kampala's</span> <br />
              Kitchen.
            </h1>

            <p className="font-sans text-sm sm:text-base opacity-70 leading-relaxed mb-8 max-w-sm">
              Premium food product supplies and professional culinary training. Bridging the gap between field and flavor with authentic Ugandan spices, pure Ankole ghee, and Godwin Cooking School.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <button 
                id="hero-directions-btn"
                onClick={() => onSelectTab('location')}
                className="bg-[#1A1A1A] text-white px-7 py-4 font-sans text-[10px] uppercase tracking-widest hover:bg-[#2E4A31] transition-colors active:scale-95"
              >
                Directions
              </button>
              <button 
                id="hero-save-spot-btn"
                onClick={() => onSelectTab('products')}
                className="border border-[#1A1A1A] px-7 py-4 font-sans text-[10px] uppercase tracking-widest text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors active:scale-95"
              >
                Food Catalog
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-[#1A1A1A]/10 flex items-baseline justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-5xl sm:text-6xl font-light font-serif tracking-tighter text-[#1A1A1A]">3.8</span>
              <div className="flex flex-col">
                <span className="text-[#C5A059] text-sm tracking-widest font-serif">★★★★☆</span>
                <span className="text-[9px] uppercase font-sans tracking-[0.2em] font-bold opacity-40">
                  17 Verified Reviews
                </span>
              </div>
            </div>

            <div className="text-right hidden sm:block">
              <span className="text-[9px] uppercase font-sans tracking-[0.2em] opacity-40 block">Kampala Dispatch</span>
              <span className="text-xs font-mono font-medium text-[#2E4A31]">Rider Express</span>
            </div>
          </div>
        </section>

        {/* Right Editorial Showcase Section (7 cols on lg) */}
        <section className="lg:col-span-7 bg-[#EBE7E0] flex flex-col justify-between overflow-hidden relative">
          
          <div className="flex-1 relative flex items-center justify-center p-8 sm:p-14">
            <div className="absolute top-6 left-6 text-[10px] uppercase tracking-[0.3em] font-sans opacity-30 [writing-mode:vertical-rl] hidden sm:block">
              Established 2024
            </div>

            {/* Arched Architectural Window */}
            <div className="w-full max-w-md border border-[#1A1A1A]/15 rounded-t-full flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-white/40 backdrop-blur-sm shadow-sm relative group">
              
              {/* Play Button Triggering 0:12 Reel */}
              <button
                id="play-hero-reel-btn"
                onClick={onPlayVideo}
                className="w-16 h-16 sm:w-20 sm:h-20 bg-[#1A1A1A] hover:bg-[#2E4A31] rounded-full flex items-center justify-center mb-6 sm:mb-8 cursor-pointer shadow-2xl transition-transform group-hover:scale-105"
                title="Play 0:12 Instagram Masterclass Reel"
                aria-label="Play 0:12 reel"
              >
                <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1"></div>
              </button>

              <div className="inline-block bg-[#1A1A1A]/5 text-[#1A1A1A] text-[9px] uppercase font-sans tracking-[0.25em] px-2.5 py-1 mb-3">
                0:12 Video Preview
              </div>

              <h2 className="text-2xl sm:text-4xl font-light font-serif italic mb-3 text-[#1A1A1A]">
                Godwin Cooking School
              </h2>

              <p className="font-sans text-xs tracking-[0.2em] uppercase opacity-70 mb-3 text-[#1A1A1A]">
                Master the Art of Ugandan & Continental Cuisine
              </p>

              <span className="text-[10px] font-sans opacity-50 uppercase tracking-widest">
                37 mins from center • Kampala
              </span>
            </div>
          </div>

          {/* Lower Grid Info Bars */}
          <div className="border-t border-[#1A1A1A]/10 grid grid-cols-1 sm:grid-cols-2 bg-white/20">
            <div className="flex flex-col justify-center p-6 sm:px-10 border-b sm:border-b-0 sm:border-r border-[#1A1A1A]/10">
              <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 mb-1">Direct Inquiries</span>
              <a href={`tel:${businessInfo.phoneRaw}`} className="text-lg sm:text-xl font-light font-serif tracking-tight text-[#1A1A1A] hover:text-[#2E4A31]">
                +256 754 845995
              </a>
            </div>
            <div className="flex flex-col justify-center p-6 sm:px-10">
              <span className="text-[9px] uppercase font-sans tracking-widest opacity-40 mb-1">Location</span>
              <span className="text-lg sm:text-xl font-light font-serif tracking-tight text-[#1A1A1A]">
                Kampala, Uganda
              </span>
            </div>
          </div>

        </section>

      </div>

      {/* 4 Pillars of Chef Godwin (Editorial Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => onSelectTab('products')}
          className="bg-[#F7F3EE] p-6 border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40 transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-sans opacity-40 block mb-2">01 / Wholesale</span>
            <h3 className="font-serif text-lg font-medium text-[#1A1A1A] group-hover:text-[#2E4A31] transition-colors mb-2">
              Food Supply Chain
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
              Pure Ankole ghee, groundnut pastes, matooke flour, and chef spice mixes for restaurants and households.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-[#1A1A1A]/5 flex items-center justify-between text-[10px] uppercase tracking-widest font-sans text-[#2E4A31]">
            <span>Explore Catalog</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div 
          onClick={() => onSelectTab('school')}
          className="bg-[#F7F3EE] p-6 border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40 transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-sans opacity-40 block mb-2">02 / Academy</span>
            <h3 className="font-serif text-lg font-medium text-[#1A1A1A] group-hover:text-[#2E4A31] transition-colors mb-2">
              Culinary Training
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
              Accredited masterclasses in authentic Ugandan Luwombo, European pastry, and commercial chef techniques.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-[#1A1A1A]/5 flex items-center justify-between text-[10px] uppercase tracking-widest font-sans text-[#2E4A31]">
            <span>View Courses</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div 
          onClick={() => onSelectTab('about')}
          className="bg-[#F7F3EE] p-6 border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40 transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-sans opacity-40 block mb-2">03 / Hospitality</span>
            <h3 className="font-serif text-lg font-medium text-[#1A1A1A] group-hover:text-[#2E4A31] transition-colors mb-2">
              Banquets & Muchomo
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
              Full-service artisanal event catering, live wood-smoked muchomo, and executive banqueting.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-[#1A1A1A]/5 flex items-center justify-between text-[10px] uppercase tracking-widest font-sans text-[#2E4A31]">
            <span>Chef Profile</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div 
          onClick={() => onSelectTab('location')}
          className="bg-[#F7F3EE] p-6 border border-[#1A1A1A]/10 hover:border-[#1A1A1A]/40 transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-sans opacity-40 block mb-2">04 / Logistics</span>
            <h3 className="font-serif text-lg font-medium text-[#1A1A1A] group-hover:text-[#2E4A31] transition-colors mb-2">
              Kampala Delivery
            </h3>
            <p className="text-xs text-[#1A1A1A]/70 leading-relaxed font-sans">
              37 mins away. Express dispatch throughout Nakasero, Kololo, Ntinda, Entebbe, and Wakiso.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-[#1A1A1A]/5 flex items-center justify-between text-[10px] uppercase tracking-widest font-sans text-[#2E4A31]">
            <span>View Map</span>
            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>

      {/* Featured Food Products Section with Editorial Frame */}
      <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#1A1A1A]/10">
          <div>
            <span className="text-[9px] uppercase font-sans tracking-[0.3em] opacity-50 block mb-1">
              Curated Supplies
            </span>
            <h3 className="text-3xl sm:text-4xl font-light font-serif text-[#1A1A1A]">
              Pantry & Spice Provisions
            </h3>
          </div>
          <button
            id="view-all-products-btn"
            onClick={() => onSelectTab('products')}
            className="flex items-center gap-2 text-[10px] uppercase font-sans tracking-widest text-[#1A1A1A] hover:text-[#2E4A31] transition-colors self-start sm:self-auto"
          >
            <span>Full Catalog (7 Items)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div 
              key={product.id}
              className="bg-[#EBE7E0]/40 border border-[#1A1A1A]/10 flex flex-col group hover:border-[#1A1A1A]/30 transition-all"
            >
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
                <span className="absolute bottom-3 right-3 bg-[#F7F3EE]/90 text-[#1A1A1A] text-[10px] font-mono px-2 py-0.5 border border-[#1A1A1A]/10">
                  {product.unit}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between bg-[#F7F3EE]">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#2E4A31] font-sans font-semibold block mb-1">
                    {product.category}
                  </span>
                  <h4 className="font-serif font-normal text-[#1A1A1A] text-base line-clamp-2">
                    {product.name}
                  </h4>
                  <p className="text-xs text-[#1A1A1A]/60 mt-1.5 line-clamp-2 font-sans">
                    {product.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider font-sans opacity-40 block">Price</span>
                    <p className="font-serif text-base text-[#1A1A1A] font-medium">
                      UGX {product.priceUGX.toLocaleString()}
                    </p>
                  </div>
                  <button
                    id={`add-product-${product.id}`}
                    onClick={() => onAddToCart(product)}
                    className="px-3.5 py-2 bg-[#1A1A1A] hover:bg-[#2E4A31] text-white text-[10px] uppercase tracking-widest font-sans transition-colors active:scale-95 flex items-center gap-1.5"
                    title="Add to order quote"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    <span>Quote</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Godwin Cooking School Highlight (Editorial Presentation) */}
      <div className="border border-[#1A1A1A]/10 bg-[#1A1A1A] text-[#F7F3EE] p-8 sm:p-12 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F7F3EE]/10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[9px] uppercase font-sans tracking-[0.3em] text-[#C5A059] block">
              Godwin Cooking School · Kampala
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light font-serif tracking-tight leading-tight">
              Culinary Mastery & Professional Certification
            </h3>
            <p className="text-[#F7F3EE]/70 text-sm font-sans leading-relaxed">
              Equipped commercial kitchens in Kampala offering intensive modules in Ugandan heritage gastronomy, continental fine dining, and artisan bakery arts.
            </p>
          </div>

          <button
            id="explore-all-courses-btn"
            onClick={() => onSelectTab('school')}
            className="self-start lg:self-auto bg-[#F7F3EE] text-[#1A1A1A] hover:bg-[#C5A059] px-7 py-4 font-sans text-[10px] uppercase tracking-widest transition-colors font-medium"
          >
            All Courses & Syllabus
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              className="border border-[#F7F3EE]/10 bg-white/5 p-6 flex flex-col sm:flex-row gap-5 hover:border-[#F7F3EE]/30 transition-all"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full sm:w-40 h-36 object-cover shrink-0"
              />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[10px] uppercase font-sans tracking-widest text-[#C5A059] mb-1">
                    <span>{course.level} Level</span>
                    <span className="opacity-70 font-mono">{course.duration}</span>
                  </div>
                  <h4 className="font-serif text-lg text-white font-normal line-clamp-1">{course.title}</h4>
                  <p className="text-xs text-[#F7F3EE]/60 mt-1 line-clamp-2 font-sans">{course.description}</p>
                </div>

                <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#F7F3EE]/10">
                  <div>
                    <span className="text-[9px] uppercase font-sans tracking-widest opacity-50 block">Tuition</span>
                    <p className="text-sm font-serif text-[#C5A059] font-medium">
                      UGX {course.priceUGX.toLocaleString()}
                    </p>
                  </div>
                  <button
                    id={`enroll-course-${course.id}`}
                    onClick={() => onEnrollCourse(course)}
                    className="px-4 py-2 bg-[#2E4A31] hover:bg-[#F7F3EE] hover:text-[#1A1A1A] text-[#F7F3EE] text-[9px] uppercase tracking-widest font-sans font-semibold transition-colors"
                  >
                    Enroll
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Reviews & Google Rating Preview */}
      <div className="border border-[#1A1A1A]/10 bg-[#F7F3EE] p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#1A1A1A]/10">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-[9px] uppercase font-sans tracking-[0.3em] opacity-50 block">
                Google Business Feed
              </span>
              <span className="bg-[#2E4A31] text-[#F7F3EE] text-[9px] font-sans uppercase tracking-widest px-2 py-0.5">
                3.8 ★ (17 Reviews)
              </span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-light font-serif text-[#1A1A1A] mt-1">
              Testimonials from Kampala
            </h3>
          </div>

          <button
            id="view-all-reviews-btn"
            onClick={() => onSelectTab('reviews')}
            className="flex items-center gap-2 text-[10px] uppercase font-sans tracking-widest text-[#1A1A1A] hover:text-[#2E4A31] transition-colors self-start sm:self-auto"
          >
            <span>Read All 17 Reviews</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#EBE7E0]/30 p-6 border border-[#1A1A1A]/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-serif text-base font-normal text-[#1A1A1A]">{rev.author}</p>
                    <p className="text-[10px] uppercase font-sans tracking-widest opacity-50">{rev.relativeTime}</p>
                  </div>
                  <div className="flex text-[#C5A059] text-xs">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3 h-3 ${s <= rev.rating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-stone-300'}`}
                      />
                    ))}
                  </div>
                </div>

                <span className="text-[9px] uppercase font-sans tracking-wider bg-[#1A1A1A]/5 text-[#1A1A1A]/80 px-2 py-0.5 inline-block mb-3">
                  {rev.serviceType}
                </span>

                <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-serif italic">
                  "{rev.content}"
                </p>
              </div>

              {rev.ownerResponse && (
                <div className="mt-4 pt-3 border-t border-[#1A1A1A]/10 text-[10px] text-[#1A1A1A]/70 bg-white/40 p-3">
                  <span className="font-sans font-semibold uppercase tracking-wider text-[#2E4A31] block mb-1 text-[9px]">Chef Godwin:</span>
                  <span className="italic line-clamp-2">"{rev.ownerResponse.text}"</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Contact & Wholesale Inquiry Strip */}
      <div className="bg-[#EBE7E0] border border-[#1A1A1A]/10 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-2 max-w-xl">
          <span className="text-[9px] uppercase font-sans tracking-[0.3em] opacity-40 block">Direct Line</span>
          <h3 className="text-2xl sm:text-3xl font-light font-serif text-[#1A1A1A]">
            Wholesale Inquiries & Event Bookings
          </h3>
          <p className="text-[#1A1A1A]/70 text-xs sm:text-sm font-sans leading-relaxed">
            Speak directly with Chef Godwin at <strong>0754 845995</strong>. Tailored supply pricing for hotels, caterers, schools, and diaspora shipments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            id="overview-footer-call-btn"
            href={`tel:${businessInfo.phoneRaw}`}
            className="px-7 py-4 bg-[#1A1A1A] hover:bg-[#2E4A31] text-white font-sans text-[10px] uppercase tracking-widest transition-colors active:scale-95 flex items-center gap-2"
          >
            <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Call 0754 845995</span>
          </a>
          <a
            id="overview-footer-whatsapp-btn"
            href={`https://wa.me/${businessInfo.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="px-7 py-4 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[#1A1A1A] font-sans text-[10px] uppercase tracking-widest transition-colors active:scale-95 flex items-center gap-2"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
