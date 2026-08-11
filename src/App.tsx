import React, { useState, useMemo } from 'react';
import { MOCK_PRODUCTS, MOCK_FARMS } from './data/mockData';
import { Product, CartItem, FilterState, Order, RegionType, CategoryType, Farm } from './types';
import { Navbar } from './components/Navbar';
import { LiveMarketTicker } from './components/LiveMarketTicker';
import { HeroSection } from './components/HeroSection';
import { SmartFilterBar } from './components/SmartFilterBar';
import { ProductGrid } from './components/ProductGrid';
import { FreshTodaySection } from './components/FreshTodaySection';
import { FarmNetworkSection } from './components/FarmNetworkSection';
import { TraceabilitySection } from './components/TraceabilitySection';
import { MarketPicksSection } from './components/MarketPicksSection';
import { FarmerPortal } from './components/FarmerPortal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AccountDashboard } from './components/AccountDashboard';
import { LocationModal } from './components/LocationModal';
import { Footer } from './components/Footer';

export default function App() {
  // App state
  const [productsList, setProductsList] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([
    { product: MOCK_PRODUCTS[0], quantity: 2 },
    { product: MOCK_PRODUCTS[3], quantity: 5 }
  ]);
  const [savedProductIds, setSavedProductIds] = useState<string[]>(['prod-1', 'prod-3']);
  const [orders, setOrders] = useState<Order[]>([]);

  // Navigation & Modals state
  const [activeTab, setActiveTab] = useState<string>('marketplace');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const [isFarmerPortalOpen, setIsFarmerPortalOpen] = useState<boolean>(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filters state
  const [filterState, setFilterState] = useState<FilterState>({
    category: 'ALL',
    region: 'ALL',
    minPrice: 0,
    maxPrice: 3000,
    organicOnly: false,
    inStockOnly: false,
    deliveryMaxHours: 48,
    searchQuery: ''
  });

  // Filter handlers
  const handleFilterChange = (updated: Partial<FilterState>) => {
    setFilterState(prev => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilterState({
      category: 'ALL',
      region: 'ALL',
      minPrice: 0,
      maxPrice: 3000,
      organicOnly: false,
      inStockOnly: false,
      deliveryMaxHours: 48,
      searchQuery: ''
    });
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleBuyNow = (product: Product, quantity: number) => {
    handleAddToCart(product, quantity);
    setSelectedProduct(null);
    setIsCheckoutOpen(true);
  };

  // Favorites
  const handleToggleSaveProduct = (productId: string) => {
    setSavedProductIds(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  // New product listed by farmer
  const handleAddNewProduct = (newProd: Partial<Product>) => {
    const created: Product = {
      id: `prod-${Date.now()}`,
      name: newProd.name || 'New Harvest Produce',
      category: newProd.category || 'VEGETABLES',
      origin: newProd.origin || 'Regional Farm Hub',
      region: newProd.region || 'ERODE',
      farmId: 'farm-1',
      farmName: newProd.farmName || 'Verified Regional Co-op',
      price: newProd.price || 100,
      unit: newProd.unit || 'kg',
      stockKg: newProd.stockKg || 100,
      rating: 5.0,
      reviewsCount: 1,
      image: newProd.image || 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800',
      isFreshToday: true,
      harvestTime: 'Harvested Today',
      organic: newProd.organic ?? true,
      deliveryHours: newProd.deliveryHours || 24,
      qualityGrade: newProd.qualityGrade || 'Grade A+',
      traceabilityCode: newProd.traceabilityCode || 'AG-NEW-1001',
      description: newProd.description || 'Freshly harvested produce listed directly by verified farmer.',
      minOrderKg: 1
    };

    setProductsList(prev => [created, ...prev]);
  };

  // Filtered products calculation
  const filteredProducts = useMemo(() => {
    return productsList.filter(p => {
      // Category filter
      if (filterState.category !== 'ALL' && p.category !== filterState.category) return false;

      // Region filter
      if (filterState.region !== 'ALL' && p.region !== filterState.region) return false;

      // Organic filter
      if (filterState.organicOnly && !p.organic) return false;

      // In Stock filter
      if (filterState.inStockOnly && p.stockKg <= 0) return false;

      // Delivery Max Hours filter
      if (filterState.deliveryMaxHours < 48 && p.deliveryHours > filterState.deliveryMaxHours) return false;

      // Price filter
      if (p.price > filterState.maxPrice) return false;

      // Search Query
      if (filterState.searchQuery.trim() !== '') {
        const q = filterState.searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesCategory = p.category.toLowerCase().includes(q);
        const matchesFarm = p.farmName.toLowerCase().includes(q);
        const matchesRegion = p.region.toLowerCase().includes(q);
        const matchesOrigin = p.origin.toLowerCase().includes(q);
        if (!matchesName && !matchesCategory && !matchesFarm && !matchesRegion && !matchesOrigin) {
          return false;
        }
      }

      return true;
    });
  }, [productsList, filterState]);

  const savedProducts = productsList.filter(p => savedProductIds.includes(p.id));
  const favoriteFarms = MOCK_FARMS.slice(0, 3);
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Scroll smoothly to section when tab changes
  const handleTabSelect = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'fresh-today') {
      const el = document.getElementById('fresh-today-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'farm-network') {
      const el = document.getElementById('farm-network');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'traceability') {
      const el = document.getElementById('traceability');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'offers') {
      const el = document.getElementById('offers');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8F5] text-[#17201C] flex flex-col font-sans">
      
      {/* Dark Sticky Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenFarmerPortal={() => setIsFarmerPortalOpen(true)}
        selectedRegion={filterState.region}
        onSelectRegion={(reg) => handleFilterChange({ region: reg })}
        searchQuery={filterState.searchQuery}
        onSearchChange={(q) => handleFilterChange({ searchQuery: q })}
        activeTab={activeTab}
        setActiveTab={handleTabSelect}
        onOpenLocationModal={() => setIsLocationModalOpen(true)}
      />

      {/* Real-time Telemetry Data Banner */}
      <LiveMarketTicker />

      {/* Main Dashboard Hero */}
      <HeroSection
        onShopProducts={() => {
          const el = document.getElementById('marketplace-grid');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onExploreFarms={() => handleTabSelect('farm-network')}
        onOpenTraceability={() => handleTabSelect('traceability')}
      />

      {/* Horizontal Smart Filter System */}
      <SmartFilterBar
        filterState={filterState}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        totalProductsCount={filteredProducts.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 space-y-12 pb-16">
        
        {/* Marketplace Product Grid */}
        <div id="marketplace-grid">
          <ProductGrid
            products={filteredProducts}
            filterState={filterState}
            onAddToCart={handleAddToCart}
            onViewProduct={(p) => setSelectedProduct(p)}
            savedProductIds={savedProductIds}
            onToggleSave={handleToggleSaveProduct}
            onResetFilters={handleResetFilters}
          />
        </div>

        {/* High Priority Fresh Today Section */}
        <div id="fresh-today-section">
          <FreshTodaySection
            products={productsList}
            onAddToCart={handleAddToCart}
            onViewProduct={(p) => setSelectedProduct(p)}
          />
        </div>

        {/* Regional Farm Network */}
        <FarmNetworkSection
          onSelectRegionFilter={(reg) => {
            handleFilterChange({ region: reg });
            const el = document.getElementById('marketplace-grid');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onViewProduct={(p) => setSelectedProduct(p)}
        />

        {/* Traceability Know Your Source Section */}
        <TraceabilitySection />

        {/* Market Picks Offers Section */}
        <MarketPicksSection
          products={productsList}
          onAddToCart={handleAddToCart}
          onViewProduct={(p) => setSelectedProduct(p)}
        />

      </main>

      {/* Structured Dark Footer */}
      <Footer
        onOpenFarmerPortal={() => setIsFarmerPortalOpen(true)}
        onSelectRegion={(reg) => handleFilterChange({ region: reg })}
        setActiveTab={handleTabSelect}
      />

      {/* Modals & Slideout Drawers */}
      
      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      {/* Cart Slide-out Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Commercial Checkout Stepper Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        onOrderPlaced={(order) => {
          setOrders(prev => [order, ...prev]);
          setCart([]);
        }}
      />

      {/* Seller & Farmer Portal Modal */}
      <FarmerPortal
        isOpen={isFarmerPortalOpen}
        onClose={() => setIsFarmerPortalOpen(false)}
        onAddNewProduct={handleAddNewProduct}
      />

      {/* My Market Account Dashboard */}
      <AccountDashboard
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        orders={orders}
        savedProducts={savedProducts}
        favoriteFarms={favoriteFarms}
        onOpenFarmerPortal={() => {
          setIsAccountOpen(false);
          setIsFarmerPortalOpen(true);
        }}
        onViewProduct={(p) => {
          setIsAccountOpen(false);
          setSelectedProduct(p);
        }}
      />

      {/* Location Node Selector Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        selectedRegion={filterState.region}
        onSelectRegion={(reg) => handleFilterChange({ region: reg })}
      />

    </div>
  );
}
