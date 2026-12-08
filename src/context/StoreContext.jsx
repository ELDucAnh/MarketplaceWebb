import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { message } from 'antd';
import { PRODUCTS as INITIAL_PRODUCTS } from '../data/electronicsData';

const StoreContext = createContext(null);

const INITIAL_CART = [
  {
    cartKey: 'iphone-16-pro-max__256gb__Titan Tự Nhiên__care',
    productId: 'iphone-16-pro-max',
    qty: 1,
    variantId: '256gb',
    variantLabel: '256GB · Bản Quốc tế VN/A',
    color: 'Titan Tự Nhiên',
    unitPrice: 1099,
    carePlan: true,
    carePlanPrice: 69,
  },
  {
    cartKey: 'sony-wh-1000xm5__standard__Đen Midnight__nocare',
    productId: 'sony-wh-1000xm5',
    qty: 1,
    variantId: 'standard',
    variantLabel: 'WH-1000XM5 + Hộp Đựng Gấp Gọn',
    color: 'Đen Midnight',
    unitPrice: 328,
    carePlan: false,
    carePlanPrice: 0,
  },
];

const COUPONS = {
  VOLT10: { code: 'VOLT10', type: 'percent', value: 10, desc: 'Giảm 10% toàn bộ sản phẩm công nghệ' },
  FLASH20: { code: 'FLASH20', type: 'percent', value: 20, desc: 'Giảm 20% ưu đãi Flash Sale VIP' },
  TECH50: { code: 'TECH50', type: 'fixed', value: 50, desc: 'Giảm trực tiếp 1.250.000₫ cho đơn hàng lớn' },
};

export const ADMIN_DEMO_ACCOUNT = {
  email: 'admin@voltmarket.vn',
  password: 'Admin123!',
  name: 'Quản trị viên VoltMarket',
  role: 'admin',
  avatar: '/assets/images/avatars/marcus.svg',
};

export const USER_DEMO_ACCOUNT = {
  email: 'khachhang@voltmarket.vn',
  password: 'User123!',
  name: 'Nguyễn Minh Hoàng',
  role: 'user',
  avatar: '/assets/images/avatars/alex.svg',
};

export const ORDER_STATUSES = [
  'Chờ xác nhận',
  'Đang đóng gói',
  'Đang giao hàng',
  'Hoàn thành',
  'Đã hủy',
];

const INITIAL_ORDERS = [
  {
    orderNo: 'VM-918402',
    date: '07/12/2026',
    status: 'Đang giao hàng',
    paymentMethod: 'Thẻ Tín dụng / Ghi nợ Quốc tế (Visa •••• 4242)',
    shippingAddress: '72 Lê Thánh Tôn, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    customerName: 'Nguyễn Minh Hoàng',
    customerEmail: 'khachhang@voltmarket.vn',
    userEmail: 'khachhang@voltmarket.vn',
    items: [
      {
        productId: 'iphone-16-pro-max',
        title: 'iPhone 16 Pro Max — 256GB Titan Tự Nhiên (VN/A)',
        variantLabel: '256GB · Bản Quốc tế VN/A',
        color: 'Titan Tự Nhiên',
        carePlan: true,
        qty: 1,
        lineTotal: 1168,
      },
    ],
    subtotal: 1168,
    discountAmount: 0,
    shippingCost: 0,
    taxAmount: 70.08,
    grandTotal: 1238.08,
  },
  {
    orderNo: 'VM-912155',
    date: '29/11/2026',
    status: 'Hoàn thành',
    paymentMethod: 'Apple Pay / Ví MoMo Siêu Tốc',
    shippingAddress: '72 Lê Thánh Tôn, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
    customerName: 'Nguyễn Minh Hoàng',
    customerEmail: 'khachhang@voltmarket.vn',
    userEmail: 'khachhang@voltmarket.vn',
    items: [
      {
        productId: 'airpods-max-usbc',
        title: 'AirPods Max (USB-C) — Chụp Tai Chống Ồn Hi-Fi',
        variantLabel: 'USB-C Lossless · Kèm Smart Case',
        color: 'Xanh Midnight',
        carePlan: false,
        qty: 1,
        lineTotal: 499,
      },
    ],
    subtotal: 499,
    discountAmount: 49.9,
    shippingCost: 0,
    taxAmount: 26.95,
    grandTotal: 476.05,
  },
];

export function StoreProvider({ children }) {
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('vm_theme') || 'light');
  const [currency, setCurrency] = useState(() => localStorage.getItem('vm_vi_currency') || 'VND');

  // Dynamic Products Catalog (supports Admin Create / Update / Delete)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_vi_products');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // Auth State: null (guest) | { role: 'admin' | 'user', name, email, avatar }
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_vi_auth');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_vi_cart');
      return saved ? JSON.parse(saved) : INITIAL_CART;
    } catch {
      return INITIAL_CART;
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_wishlist');
      return saved ? JSON.parse(saved) : ['ipad-pro-m4-13', 'apple-watch-ultra-2'];
    } catch {
      return ['ipad-pro-m4-13'];
    }
  });

  const [followedBrands, setFollowedBrands] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_followed_brands');
      return saved ? JSON.parse(saved) : ['apple', 'samsung', 'sony'];
    } catch {
      return ['apple', 'samsung'];
    }
  });

  const [compareIds, setCompareIds] = useState(['iphone-16-pro-max', 'galaxy-s25-ultra']);
  const [compareOpen, setCompareOpen] = useState(false);

  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const [checkoutInfo, setCheckoutInfo] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_vi_checkout_info');
      return saved
        ? JSON.parse(saved)
        : {
            firstName: 'Minh Hoàng',
            lastName: 'Nguyễn',
            email: 'khachhang@voltmarket.vn',
            phone: '0909 886 688',
            address: '72 Lê Thánh Tôn, Phường Bến Nghé, Quận 1',
            city: 'TP. Hồ Chí Minh',
            state: 'Miền Nam',
            zip: '700000',
            country: 'Việt Nam',
            shippingMethod: 'express',
            paymentMethod: 'Thẻ Tín dụng / Ghi nợ Quốc tế (Visa •••• 4242)',
            notes: 'Gọi điện trước khi giao 15 phút, gửi tại sảnh lễ tân nếu bận họp.',
          };
    } catch {
      return {};
    }
  });

  const [lastOrder, setLastOrder] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_vi_last_order');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_vi_orders');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
      return INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  useEffect(() => {
    localStorage.setItem('vm_theme', themeMode);
    document.documentElement.classList.toggle('dark', themeMode === 'dark');
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem('vm_vi_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('vm_vi_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    if (currentUser) localStorage.setItem('vm_vi_auth', JSON.stringify(currentUser));
    else localStorage.removeItem('vm_vi_auth');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('vm_vi_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('vm_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('vm_followed_brands', JSON.stringify(followedBrands));
  }, [followedBrands]);

  useEffect(() => {
    localStorage.setItem('vm_vi_checkout_info', JSON.stringify(checkoutInfo));
  }, [checkoutInfo]);

  useEffect(() => {
    localStorage.setItem('vm_vi_orders', JSON.stringify(orders));
  }, [orders]);

  const toggleTheme = () => setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  // ==================== Auth Actions ====================
  const isAdmin = currentUser?.role === 'admin';

  const loginAccount = ({ email, password, mode = 'user' }) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    const isTryingAdmin = mode === 'admin' || cleanEmail === ADMIN_DEMO_ACCOUNT.email;

    if (isTryingAdmin) {
      if (cleanEmail !== ADMIN_DEMO_ACCOUNT.email || password !== ADMIN_DEMO_ACCOUNT.password) {
        message.error('Sai email hoặc mật khẩu Quản trị viên! (Demo: admin@voltmarket.vn / Admin123!)');
        return { ok: false };
      }
      const adminSession = {
        role: 'admin',
        name: ADMIN_DEMO_ACCOUNT.name,
        email: ADMIN_DEMO_ACCOUNT.email,
        avatar: ADMIN_DEMO_ACCOUNT.avatar,
      };
      setCurrentUser(adminSession);
      message.success('Đăng nhập Quản trị viên thành công!');
      return { ok: true, role: 'admin' };
    }

    const displayName =
      cleanEmail === USER_DEMO_ACCOUNT.email
        ? USER_DEMO_ACCOUNT.name
        : cleanEmail
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

    const userSession = {
      role: 'user',
      name: displayName || 'Khách hàng VoltMarket',
      email: cleanEmail || USER_DEMO_ACCOUNT.email,
      avatar: USER_DEMO_ACCOUNT.avatar,
    };
    setCurrentUser(userSession);
    message.success(`Chào mừng ${userSession.name} đã đăng nhập!`);
    return { ok: true, role: 'user' };
  };

  const registerAccount = ({ fullName, email }) => {
    const userSession = {
      role: 'user',
      name: (fullName || 'Khách hàng mới').trim(),
      email: (email || '').trim().toLowerCase(),
      avatar: USER_DEMO_ACCOUNT.avatar,
    };
    setCurrentUser(userSession);
    message.success(`Đăng ký thành công! Chào mừng ${userSession.name} đến với VoltMarket.`);
    return { ok: true, role: 'user' };
  };

  const logoutAccount = () => {
    setCurrentUser(null);
    message.info('Đã đăng xuất khỏi tài khoản.');
  };

  // ==================== Admin Product CRUD ====================
  const addProduct = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    message.success(`Đã thêm sản phẩm "${newProduct.title}" thành công!`);
  };

  const updateProduct = (productId, updatedFields) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, ...updatedFields } : p)));
    message.success('Đã cập nhật thông tin sản phẩm!');
  };

  const deleteProduct = (productId) => {
    const target = products.find((p) => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setCart((prev) => prev.filter((item) => item.productId !== productId));
    setWishlist((prev) => prev.filter((id) => id !== productId));
    setCompareIds((prev) => prev.filter((id) => id !== productId));
    message.success(`Đã xoá sản phẩm${target ? ` "${target.title}"` : ''}!`);
  };

  const resetProductsCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    message.success('Đã khôi phục toàn bộ danh sách sản phẩm mặc định!');
  };

  // ==================== Cart & Pricing ====================
  const enrichedCart = useMemo(() => {
    return cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        const effectiveUnit = item.unitPrice + (item.carePlan ? item.carePlanPrice : 0);
        return {
          ...item,
          product,
          effectiveUnit,
          lineTotal: effectiveUnit * item.qty,
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = useMemo(() => enrichedCart.reduce((sum, i) => sum + i.qty, 0), [enrichedCart]);
  const subtotal = useMemo(() => enrichedCart.reduce((sum, i) => sum + i.lineTotal, 0), [enrichedCart]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon || subtotal === 0) return 0;
    if (appliedCoupon.type === 'percent') return Math.round((subtotal * appliedCoupon.value) / 100);
    return Math.min(subtotal, appliedCoupon.value);
  }, [appliedCoupon, subtotal]);

  const shippingCost = useMemo(() => {
    if (subtotal === 0) return 0;
    if (checkoutInfo.shippingMethod === 'same-day') return 19;
    return subtotal >= 99 ? 0 : 12;
  }, [subtotal, checkoutInfo.shippingMethod]);

  const taxAmount = useMemo(() => Math.round((subtotal - discountAmount) * 0.06 * 100) / 100, [subtotal, discountAmount]);
  const grandTotal = useMemo(
    () => Math.max(0, Math.round((subtotal - discountAmount + shippingCost + taxAmount) * 100) / 100),
    [subtotal, discountAmount, shippingCost, taxAmount]
  );

  const formatPrice = (usdAmount) => {
    const safeVal = Number(usdAmount) || 0;
    if (currency === 'VND') {
      const vnd = Math.round(safeVal * 25000);
      return `${vnd.toLocaleString('vi-VN')}₫`;
    }
    const rates = {
      USD: { symbol: '$', rate: 1 },
      EUR: { symbol: '€', rate: 0.92 },
    };
    const cfg = rates[currency] || rates.USD;
    const val = Math.round(safeVal * cfg.rate * 100) / 100;
    return `${cfg.symbol}${val.toLocaleString('vi-VN', { minimumFractionDigits: val % 1 !== 0 ? 2 : 0 })}`;
  };

  const addToCart = (product, options = {}) => {
    const defaultVariant = product.variants?.[0] || { id: 'std', label: 'Phiên bản Tiêu chuẩn', price: product.price };
    const variant = options.variant || defaultVariant;
    const color = options.color || product.colors?.[0]?.name || 'Màu tiêu chuẩn';
    const carePlan = Boolean(options.carePlan);
    const carePlanPrice = carePlan ? product.carePlanPrice || 49 : 0;
    const qty = options.qty || 1;
    const cartKey = `${product.id}__${variant.id}__${color}__${carePlan ? 'care' : 'nocare'}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) => (i.cartKey === cartKey ? { ...i, qty: Math.min(20, i.qty + qty) } : i));
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          qty,
          variantId: variant.id,
          variantLabel: variant.label,
          color,
          unitPrice: variant.price,
          carePlan,
          carePlanPrice,
        },
      ];
    });
    message.success(`Đã thêm ${product.title.split('—')[0].trim()} vào giỏ hàng!`);
  };

  const updateCartQty = (cartKey, nextQty) => {
    if (nextQty <= 0) {
      removeFromCart(cartKey);
      return;
    }
    setCart((prev) => prev.map((i) => (i.cartKey === cartKey ? { ...i, qty: Math.min(20, nextQty) } : i)));
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
    message.info('Đã xoá sản phẩm khỏi giỏ hàng');
  };

  const clearCart = () => setCart([]);

  const applyCoupon = (rawCode) => {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) {
      message.warning('Vui lòng nhập mã giảm giá (ví dụ: VOLT10 hoặc FLASH20)');
      return false;
    }
    const found = COUPONS[code];
    if (!found) {
      message.error(`Mã "${code}" không hợp lệ. Hãy thử VOLT10, FLASH20 hoặc TECH50!`);
      return false;
    }
    setAppliedCoupon(found);
    message.success(`Đã áp dụng mã ${found.code}: ${found.desc}`);
    return true;
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      message.success(exists ? 'Đã bỏ khỏi danh sách yêu thích' : 'Đã lưu vào danh sách yêu thích!');
      return next;
    });
  };

  const toggleFollowBrand = (brandId) => {
    setFollowedBrands((prev) => {
      const exists = prev.includes(brandId);
      const next = exists ? prev.filter((id) => id !== brandId) : [...prev, brandId];
      message.success(exists ? 'Đã bỏ theo dõi gian hàng' : 'Đang theo dõi gian hàng chính hãng!');
      return next;
    });
  };

  const toggleCompare = (productId) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId);
      if (prev.length >= 4) {
        message.warning('Bạn có thể so sánh tối đa 4 thiết bị cùng lúc');
        return prev;
      }
      message.success('Đã thêm thiết bị vào bảng so sánh cấu hình');
      return [...prev, productId];
    });
  };

  const placeOrder = (paymentLabel) => {
    const orderNumber = `VM-${Math.floor(910000 + Math.random() * 89000)}`;
    const today = new Date().toLocaleDateString('vi-VN');
    const snapshot = {
      orderNo: orderNumber,
      date: today,
      status: 'Chờ xác nhận',
      paymentMethod: paymentLabel || checkoutInfo.paymentMethod || 'Visa •••• 4242',
      shippingAddress: `${checkoutInfo.address}, ${checkoutInfo.city}`,
      customerName: `${checkoutInfo.lastName} ${checkoutInfo.firstName}`.trim(),
      customerEmail: checkoutInfo.email,
      userEmail: currentUser?.email || checkoutInfo.email,
      items: enrichedCart.map((item) => ({
        productId: item.productId,
        title: item.product.title,
        variantLabel: item.variantLabel,
        color: item.color,
        carePlan: item.carePlan,
        qty: item.qty,
        lineTotal: item.lineTotal,
      })),
      subtotal,
      discountAmount,
      shippingCost,
      taxAmount,
      grandTotal,
    };

    setOrders((prev) => [snapshot, ...prev]);
    setLastOrder(snapshot);
    localStorage.setItem('vm_vi_last_order', JSON.stringify(snapshot));
    setCart([]);
    setAppliedCoupon(null);
    return snapshot;
  };

  const updateOrderStatus = (orderNo, nextStatus) => {
    setOrders((prev) => prev.map((o) => (o.orderNo === orderNo ? { ...o, status: nextStatus } : o)));
    if (lastOrder?.orderNo === orderNo) {
      const updatedLast = { ...lastOrder, status: nextStatus };
      setLastOrder(updatedLast);
      localStorage.setItem('vm_vi_last_order', JSON.stringify(updatedLast));
    }
    message.success(`Đã cập nhật trạng thái đơn ${orderNo} → ${nextStatus}`);
  };

  return (
    <StoreContext.Provider
      value={{
        themeMode,
        toggleTheme,
        currency,
        setCurrency,
        formatPrice,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        resetProductsCatalog,
        currentUser,
        isAdmin,
        loginAccount,
        registerAccount,
        logoutAccount,
        cart,
        enrichedCart,
        cartCount,
        subtotal,
        discountAmount,
        shippingCost,
        taxAmount,
        grandTotal,
        appliedCoupon,
        setAppliedCoupon,
        applyCoupon,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        followedBrands,
        toggleFollowBrand,
        compareIds,
        toggleCompare,
        compareOpen,
        setCompareOpen,
        checkoutInfo,
        setCheckoutInfo,
        placeOrder,
        lastOrder,
        orders,
        updateOrderStatus,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
