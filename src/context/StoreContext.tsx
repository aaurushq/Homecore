import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { COUPONS, PRODUCTS } from '../data/catalog';
import { DEFAULT_SITE_CONFIG } from '../data/defaultSiteConfig';
import type { SiteConfig } from '../types/siteConfig';
import type {
  CartItem,
  CouponRule,
  InquiryRecord,
  OrderRecord,
  Product,
  ProductReview,
} from '../types/store';

interface StoreContextValue {
  siteConfig: SiteConfig;
  updateSiteConfig: (next: SiteConfig, silent?: boolean) => void;
  resetSiteConfig: () => void;
  products: Product[];
  coupons: CouponRule[];
  inquiries: InquiryRecord[];
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  customReviews: Record<string, ProductReview[]>;
  appliedCoupon: string | null;
  cartOpen: boolean;
  searchOpen: boolean;
  quickViewProduct: Product | null;
  toast: string | null;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (productId: string, variantId?: string, quantity?: number, openDrawer?: boolean) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  placeOrder: (customer: OrderRecord['customer'], paymentMethod: string) => OrderRecord;
  addReview: (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => void;
  showToast: (msg: string) => void;
  // Admin actions
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderRecord['status']) => void;
  addCoupon: (coupon: CouponRule) => void;
  toggleCouponActive: (code: string) => void;
  deleteCoupon: (code: string) => void;
  addInquiry: (inquiry: Omit<InquiryRecord, 'id' | 'status' | 'createdAt'>) => string;
  toggleInquiryStatus: (id: string) => void;
  resetStoreData: () => void;
  cartCount: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const DEFAULT_COUPONS: CouponRule[] = Object.values(COUPONS).map((c) => ({
  ...c,
  active: true,
}));

const SAMPLE_ORDERS: OrderRecord[] = [
  {
    id: 'HC-2026-8419',
    createdAt: '03 Dec 2026, 04:15 PM',
    status: 'Out for Delivery',
    estimatedDelivery: 'Arriving Today by 8:00 PM',
    items: [
      {
        productId: 'hc-honeycomb-kadai',
        name: 'Triply Honey Comb Kadai | Free Lid | Induction Compatible',
        variantLabel: '24 cm (3.0 L)',
        price: 2999,
        quantity: 1,
        image: '/images/prod-honeycomb-kadai.webp',
      },
    ],
    subtotal: 2999,
    discount: 450,
    shipping: 0,
    total: 2549,
    couponCode: 'HOMECORE15',
    paymentMethod: 'UPI (GPay / PhonePe)',
    customer: {
      fullName: 'Aarav Sharma',
      email: 'aarav.sharma@example.in',
      phone: '+91 98765 43210',
      address: 'B-402, Emerald Residency, Vesu',
      city: 'Surat',
      state: 'Gujarat',
      pincode: '395007',
    },
  },
  {
    id: 'HC-2026-8304',
    createdAt: '01 Dec 2026, 11:20 AM',
    status: 'Delivered',
    estimatedDelivery: 'Delivered on 04 Dec 2026',
    items: [
      {
        productId: 'hc-combo-5pc',
        name: 'Honey Comb Triply Kadai + Fry Pan + Tasra Set with Lid (5 Pcs Set)',
        variantLabel: '5-Piece Master Set',
        price: 6499,
        quantity: 1,
        image: '/images/prod-combo-set.webp',
      },
    ],
    subtotal: 6499,
    discount: 500,
    shipping: 0,
    total: 5999,
    couponCode: 'SAVE500',
    paymentMethod: 'Credit / Debit Card',
    customer: {
      fullName: 'Sneha Kulkarni',
      email: 'sneha.k@example.in',
      phone: '+91 98220 55110',
      address: 'Flat 12, Lotus Heights, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
    },
  },
];

const SAMPLE_INQUIRIES: InquiryRecord[] = [
  {
    id: 'INQ-4012',
    type: 'Corporate Gifting',
    name: 'Ritesh Desai (Apex Fintech)',
    email: 'procurement@apexfintech.in',
    phone: '+91 98251 77880',
    message: 'Need 45 units of 3-Pc Honey Comb Combo with laser logo for Diwali client gifting.',
    status: 'Open',
    createdAt: '06 Dec 2026, 02:10 PM',
  },
  {
    id: 'INQ-3985',
    type: 'Warranty',
    name: 'Meera Nair',
    email: 'meera.nair@example.in',
    phone: '+91 94470 11223',
    orderId: 'HC-2026-8112',
    message: 'Requesting replacement gasket for Super Cuker 5L cooker.',
    status: 'Resolved',
    createdAt: '04 Dec 2026, 10:05 AM',
  },
];

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(() => {
    const saved = safeLoad<Partial<SiteConfig>>('hc_site_config', {});
    return {
      ...DEFAULT_SITE_CONFIG,
      ...saved,
      brand: { ...DEFAULT_SITE_CONFIG.brand, ...(saved.brand || {}) },
      colors: { ...DEFAULT_SITE_CONFIG.colors, ...(saved.colors || {}) },
      announcement: { ...DEFAULT_SITE_CONFIG.announcement, ...(saved.announcement || {}) },
      hero: { ...DEFAULT_SITE_CONFIG.hero, ...(saved.hero || {}) },
      sections: {
        ...DEFAULT_SITE_CONFIG.sections,
        ...(saved.sections || {}),
      },
      footer: { ...DEFAULT_SITE_CONFIG.footer, ...(saved.footer || {}) },
    };
  });
  const [products, setProducts] = useState<Product[]>(() => safeLoad('hc_products', PRODUCTS));
  const [coupons, setCoupons] = useState<CouponRule[]>(() => safeLoad('hc_coupons', DEFAULT_COUPONS));
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(() =>
    safeLoad('hc_inquiries', SAMPLE_INQUIRIES)
  );
  const [cart, setCart] = useState<CartItem[]>(() => safeLoad('hc_cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => safeLoad('hc_wishlist', []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => safeLoad('hc_orders', SAMPLE_ORDERS));
  const [customReviews, setCustomReviews] = useState<Record<string, ProductReview[]>>(() =>
    safeLoad('hc_reviews', {})
  );
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(() =>
    safeLoad('hc_coupon', null)
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('hc_site_config', JSON.stringify(siteConfig));
    document.title = `${siteConfig.brand.name} — Healthy Triply & Honeycomb Cookware`;
  }, [siteConfig]);

  useEffect(() => {
    localStorage.setItem('hc_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('hc_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('hc_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    localStorage.setItem('hc_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('hc_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('hc_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('hc_reviews', JSON.stringify(customReviews));
  }, [customReviews]);

  useEffect(() => {
    localStorage.setItem('hc_coupon', JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  // Real-time multi-tab sync so changes in /hc-portal reflect immediately in open storefront tabs
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (!e.newValue) return;
      try {
        if (e.key === 'hc_site_config') {
          const parsed = JSON.parse(e.newValue) as Partial<SiteConfig>;
          setSiteConfig({
            ...DEFAULT_SITE_CONFIG,
            ...parsed,
            brand: { ...DEFAULT_SITE_CONFIG.brand, ...(parsed.brand || {}) },
            colors: { ...DEFAULT_SITE_CONFIG.colors, ...(parsed.colors || {}) },
            announcement: { ...DEFAULT_SITE_CONFIG.announcement, ...(parsed.announcement || {}) },
            hero: { ...DEFAULT_SITE_CONFIG.hero, ...(parsed.hero || {}) },
            sections: { ...DEFAULT_SITE_CONFIG.sections, ...(parsed.sections || {}) },
            footer: { ...DEFAULT_SITE_CONFIG.footer, ...(parsed.footer || {}) },
          });
        } else if (e.key === 'hc_products') {
          setProducts(JSON.parse(e.newValue) as Product[]);
        } else if (e.key === 'hc_coupons') {
          setCoupons(JSON.parse(e.newValue) as CouponRule[]);
        } else if (e.key === 'hc_orders') {
          setOrders(JSON.parse(e.newValue) as OrderRecord[]);
        } else if (e.key === 'hc_inquiries') {
          setInquiries(JSON.parse(e.newValue) as InquiryRecord[]);
        }
      } catch {
        // ignore malformed storage sync
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addToCart = (
    productId: string,
    variantId?: string,
    quantity = 1,
    openDrawer = true
  ) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    const resolvedVariant = variantId || product.variants[0].id;

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === resolvedVariant
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, variantId: resolvedVariant, quantity }];
    });

    showToast(`Added ${product.shortName} to your bag`);
    if (openDrawer) setCartOpen(true);
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const { cartCount, subtotal } = useMemo(() => {
    let count = 0;
    let sum = 0;
    for (const item of cart) {
      const product = products.find((p) => p.id === item.productId);
      const variant = product?.variants.find((v) => v.id === item.variantId) || product?.variants[0];
      if (product && variant) {
        count += item.quantity;
        sum += variant.price * item.quantity;
      }
    }
    return { cartCount: count, subtotal: sum };
  }, [cart, products]);

  const discount = useMemo(() => {
    if (!appliedCoupon) return 0;
    const coupon = coupons.find((c) => c.code === appliedCoupon && c.active);
    if (!coupon || subtotal < coupon.minOrder) return 0;
    if (coupon.type === 'percent') {
      return Math.round((subtotal * coupon.value) / 100);
    }
    return Math.min(coupon.value, subtotal);
  }, [appliedCoupon, subtotal, coupons]);

  const shippingFee =
    subtotal === 0 || subtotal >= siteConfig.brand.freeShippingThreshold ? 0 : 99;
  const total = Math.max(0, subtotal - discount + shippingFee);

  const applyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    const coupon = coupons.find((c) => c.code === code && c.active);
    if (!coupon) {
      return { ok: false, message: 'Invalid or inactive coupon code. Try HOMECORE15 or FIRST10.' };
    }
    if (subtotal < coupon.minOrder) {
      return {
        ok: false,
        message: `Add ₹${(coupon.minOrder - subtotal).toLocaleString('en-IN')} more to unlock ${code}.`,
      };
    }
    setAppliedCoupon(code);
    showToast(`Coupon ${code} applied!`);
    return { ok: true, message: `${coupon.label} applied!` };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const placeOrder = (
    customer: OrderRecord['customer'],
    paymentMethod: string
  ): OrderRecord => {
    const orderItems = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        const variant =
          product?.variants.find((v) => v.id === item.variantId) || product?.variants[0];
        if (!product || !variant) return null;
        return {
          productId: product.id,
          name: product.name,
          variantLabel: variant.label,
          price: variant.price,
          quantity: item.quantity,
          image: product.images[0],
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const newOrder: OrderRecord = {
      id: `HC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Confirmed',
      estimatedDelivery: '3–5 Business Days',
      items: orderItems,
      subtotal,
      discount,
      shipping: shippingFee,
      total,
      couponCode: appliedCoupon || undefined,
      paymentMethod,
      customer,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const addReview = (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date' | 'verified'>
  ) => {
    const newRev: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      verified: true,
    };
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [newRev, ...(prev[productId] || [])],
    }));
    showToast('Thank you! Your review has been published.');
  };

  // Admin actions
  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    showToast(`Added "${product.shortName}" to catalog`);
  };

  const updateProduct = (product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === product.id ? product : p)));
    showToast(`Updated "${product.shortName}"`);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    showToast('Product deleted from catalog');
  };

  const updateOrderStatus = (orderId: string, status: OrderRecord['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast(`Order ${orderId} marked as ${status}`);
  };

  const addCoupon = (coupon: CouponRule) => {
    setCoupons((prev) => [coupon, ...prev.filter((c) => c.code !== coupon.code)]);
    showToast(`Coupon ${coupon.code} created`);
  };

  const toggleCouponActive = (code: string) => {
    setCoupons((prev) =>
      prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c))
    );
  };

  const deleteCoupon = (code: string) => {
    setCoupons((prev) => prev.filter((c) => c.code !== code));
    if (appliedCoupon === code) setAppliedCoupon(null);
    showToast(`Deleted coupon ${code}`);
  };

  const addInquiry = (inquiry: Omit<InquiryRecord, 'id' | 'status' | 'createdAt'>) => {
    const id = `INQ-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: InquiryRecord = {
      ...inquiry,
      id,
      status: 'Open',
      createdAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setInquiries((prev) => [record, ...prev]);
    return id;
  };

  const toggleInquiryStatus = (id: string) => {
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === id ? { ...inq, status: inq.status === 'Open' ? 'Resolved' : 'Open' } : inq
      )
    );
  };

  const updateSiteConfig = (next: SiteConfig, silent = false) => {
    setSiteConfig(next);
    if (!silent) showToast('Website customizations saved & live!');
  };

  const resetSiteConfig = () => {
    setSiteConfig(DEFAULT_SITE_CONFIG);
    showToast('Website theme & layout reset to defaults');
  };

  const resetStoreData = () => {
    setProducts(PRODUCTS);
    setCoupons(DEFAULT_COUPONS);
    setOrders(SAMPLE_ORDERS);
    setInquiries(SAMPLE_INQUIRIES);
    setSiteConfig(DEFAULT_SITE_CONFIG);
    setCart([]);
    setAppliedCoupon(null);
    showToast('Store data & customizer reset to defaults');
  };

  return (
    <StoreContext.Provider
      value={{
        siteConfig,
        updateSiteConfig,
        resetSiteConfig,
        products,
        coupons,
        inquiries,
        cart,
        wishlist,
        orders,
        customReviews,
        appliedCoupon,
        cartOpen,
        searchOpen,
        quickViewProduct,
        toast,
        setCartOpen,
        setSearchOpen,
        setQuickViewProduct,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        applyCoupon,
        removeCoupon,
        placeOrder,
        addReview,
        showToast,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        addCoupon,
        toggleCouponActive,
        deleteCoupon,
        addInquiry,
        toggleInquiryStatus,
        resetStoreData,
        cartCount,
        subtotal,
        discount,
        shippingFee,
        total,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
