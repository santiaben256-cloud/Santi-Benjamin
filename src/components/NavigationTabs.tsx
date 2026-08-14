import React from 'react';
import { LayoutDashboard, ShoppingBag, GraduationCap, Image, Info, MessageSquare, MapPin } from 'lucide-react';

interface NavigationTabsProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  reviewCount: number;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({
  activeTab,
  onSelectTab,
  reviewCount
}) => {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Food Supply', icon: ShoppingBag, badge: 'Wholesale' },
    { id: 'school', label: 'Culinary School', icon: GraduationCap, badge: 'Courses' },
    { id: 'photos', label: 'Gallery & Reels', icon: Image, badge: '0:12 clip' },
    { id: 'about', label: 'About Chef', icon: Info },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare, badge: `3.8 (${reviewCount})` },
    { id: 'location', label: 'Map & Route', icon: MapPin, badge: '37m' }
  ];

  return (
    <div className="bg-[#F7F3EE] border-b border-[#1A1A1A]/10 sticky top-0 z-30 backdrop-blur-md bg-[#F7F3EE]/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-1 sm:space-x-4 overflow-x-auto py-3 scrollbar-none no-scrollbar" aria-label="Tabs" id="business-nav-tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.18em] whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'text-[#1A1A1A] font-bold border-b-2 border-[#1A1A1A] bg-[#1A1A1A]/5'
                    : 'text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 font-medium'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#2E4A31]' : 'text-[#1A1A1A]/40'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 tracking-wider font-mono ${
                      isActive
                        ? 'bg-[#2E4A31] text-[#F7F3EE]'
                        : 'bg-[#1A1A1A]/10 text-[#1A1A1A]/70'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
