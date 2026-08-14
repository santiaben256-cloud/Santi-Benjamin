/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { NavigationTabs } from './components/NavigationTabs';
import { OverviewTab } from './components/OverviewTab';
import { ProductsTab } from './components/ProductsTab';
import { CookingSchoolTab } from './components/CookingSchoolTab';
import { PhotosTab } from './components/PhotosTab';
import { AboutTab } from './components/AboutTab';
import { ReviewsTab } from './components/ReviewsTab';
import { LocationTab } from './components/LocationTab';
import { OrderDrawer } from './components/OrderDrawer';
import { ShareModal } from './components/ShareModal';
import { CourseEnrollModal } from './components/CourseEnrollModal';
import { ReviewModal } from './components/ReviewModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { LightboxModal } from './components/LightboxModal';
import { Footer } from './components/Footer';
import { reviewsList } from './data/businessData';
import { CartItem, Product, CookingCourse, Review, GalleryPhoto } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isShareOpen, setIsShareOpen] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [selectedCourseForEnroll, setSelectedCourseForEnroll] = useState<CookingCourse | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const [selectedPhotoForLightbox, setSelectedPhotoForLightbox] = useState<GalleryPhoto | null>(null);
  const [allReviews, setAllReviews] = useState<Review[]>(reviewsList);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your order quote`);
  };

  const handleUpdateCartQty = (productId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleToggleSave = () => {
    setIsSaved(!isSaved);
    showToast(
      !isSaved
        ? 'Saved CHEF GODWIN FOODS AND KITCHEN to your favorites!'
        : 'Removed from saved favorites'
    );
  };

  const handleAddNewReview = (newReview: Review) => {
    setAllReviews((prev) => [newReview, ...prev]);
    showToast('Your review has been published!');
  };

  // Map of product id to quantity in cart for quick lookups
  const cartItemsMap = cartItems.reduce<Record<string, number>>((acc, item) => {
    acc[item.product.id] = item.quantity;
    return acc;
  }, {});

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#1A1A1A] flex flex-col selection:bg-[#2E4A31] selection:text-[#F7F3EE] font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1A1A1A] text-[#F7F3EE] text-xs font-sans uppercase tracking-wider px-5 py-3.5 shadow-2xl border border-[#F7F3EE]/20 flex items-center gap-3 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Business Profile Header */}
      <Header
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={totalCartCount}
        onOpenShare={() => setIsShareOpen(true)}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        isSaved={isSaved}
        onToggleSave={handleToggleSave}
      />

      {/* Navigation Tabs Bar */}
      <NavigationTabs
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        reviewCount={allReviews.length}
      />

      {/* Dynamic Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <OverviewTab
            onSelectTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onAddToCart={handleAddToCart}
            onEnrollCourse={(course) => setSelectedCourseForEnroll(course)}
            onPlayVideo={() => setIsVideoModalOpen(true)}
          />
        )}

        {activeTab === 'products' && (
          <ProductsTab
            onAddToCart={handleAddToCart}
            cartItemsMap={cartItemsMap}
          />
        )}

        {activeTab === 'school' && (
          <CookingSchoolTab
            onEnrollCourse={(course) => setSelectedCourseForEnroll(course)}
          />
        )}

        {activeTab === 'photos' && (
          <PhotosTab
            onOpenLightbox={(photo) => setSelectedPhotoForLightbox(photo)}
            onPlayVideo={() => setIsVideoModalOpen(true)}
          />
        )}

        {activeTab === 'about' && <AboutTab />}

        {activeTab === 'reviews' && (
          <ReviewsTab
            reviews={allReviews}
            onOpenWriteReview={() => setIsReviewModalOpen(true)}
          />
        )}

        {activeTab === 'location' && <LocationTab />}
      </main>

      {/* Footer */}
      <Footer
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Modals & Drawers */}
      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />

      <CourseEnrollModal
        course={selectedCourseForEnroll}
        onClose={() => setSelectedCourseForEnroll(null)}
      />

      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSubmitReview={handleAddNewReview}
      />

      <VideoPlayerModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />

      <LightboxModal
        photo={selectedPhotoForLightbox}
        onClose={() => setSelectedPhotoForLightbox(null)}
      />

    </div>
  );
}
