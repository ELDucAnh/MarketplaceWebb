import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Avatar,
  Badge,
  Button,
  Drawer,
  Dropdown,
  FloatButton,
  Input,
  Select,
  Tooltip,
  Empty,
  Tag,
  message,
} from 'antd';
import {
  ShoppingCartOutlined,
  HeartOutlined,
  SwapOutlined,
  UserOutlined,
  MenuOutlined,
  CloseOutlined,
  DownOutlined,
  SunOutlined,
  MoonOutlined,
  SearchOutlined,
  DeleteOutlined,
  ThunderboltFilled,
  SettingOutlined,
  LogoutOutlined,
  FileTextOutlined,
} from '@ant-design/icons';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/electronicsData';
import CompareDrawer from '../components/CompareDrawer';

export default function StoreLayout() {
  const {
    themeMode,
    toggleTheme,
    currency,
    setCurrency,
    formatPrice,
    products,
    currentUser,
    isAdmin,
    logoutAccount,
    cartCount,
    enrichedCart,
    subtotal,
    removeFromCart,
    updateCartQty,
    wishlist,
    toggleWishlist,
    addToCart,
    compareIds,
    setCompareOpen,
    orders,
  } = useStore();

  const [showPromo, setShowPromo] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [wishDrawerOpen, setWishDrawerOpen] = useState(false);
  const [ordersDrawerOpen, setOrdersDrawerOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [mobileSearch, setMobileSearch] = useState('');
  const [countdown, setCountdown] = useState({ d: 14, h: 9, m: 42, s: 18 });

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileNavOpen(false);
    setCartDrawerOpen(false);
    setWishDrawerOpen(false);
    setOrdersDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.s > 0) return { ...prev, s: prev.s - 1 };
        if (prev.m > 0) return { ...prev, m: prev.m - 1, s: 59 };
        if (prev.h > 0) return { ...prev, h: prev.h - 1, m: 59, s: 59 };
        return { d: 14, h: 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const shopMenu = {
    items: [
      { key: 'all', label: <Link to="/products" className="font-semibold">Tất cả sản phẩm công nghệ ({products.length})</Link> },
      { type: 'divider' },
      ...CATEGORIES.map((c) => ({
        key: c.id,
        label: (
          <Link to={`/products?category=${c.id}`} className="flex items-center justify-between gap-6">
            <span>{c.name}</span>
            <span className="text-xs text-slate-400">{c.badge}</span>
          </Link>
        ),
      })),
      { type: 'divider' },
      { key: 'detail', label: <Link to="/product/iphone-16-pro-max">Chi tiết Siêu phẩm Flagship</Link> },
    ],
  };

  const pagesMenu = {
    items: [
      { key: '/profile', label: <Link to="/profile">Gian hàng Thương hiệu Chính hãng</Link> },
      { key: '/cart', label: <Link to="/cart">Giỏ hàng của bạn</Link> },
      { key: '/cart-personal', label: <Link to="/cart-personal">Thông tin Giao hàng</Link> },
      { key: '/cart-payment', label: <Link to="/cart-payment">Phương thức Thanh toán</Link> },
      { key: '/cart-thank-you', label: <Link to="/cart-thank-you">Xác nhận Đơn hàng</Link> },
      { type: 'divider' },
      { key: '/admin', label: <Link to="/admin">Quản trị Sản phẩm (Admin)</Link> },
      { key: '/login', label: <Link to="/login">Đăng nhập / Đăng ký</Link> },
    ],
  };

  const blogMenu = {
    items: [
      { key: '/blog', label: <Link to="/blog">Đánh giá Công nghệ &amp; Đo kiểm Lab</Link> },
      { key: '/blog-details', label: <Link to="/blog-details">Chi tiết Bài viết (Toàn khung)</Link> },
      { key: '/blog-details-sidebar', label: <Link to="/blog-details-sidebar">Chi tiết Bài viết (Có thanh bên)</Link> },
    ],
  };

  const userOrders = !currentUser
    ? []
    : isAdmin
      ? orders
      : orders.filter(
          (o) =>
            o.userEmail?.toLowerCase() === currentUser.email?.toLowerCase() ||
            o.customerEmail?.toLowerCase() === currentUser.email?.toLowerCase()
        );

  const ORDER_STATUS_COLOR = {
    'Chờ xác nhận': 'gold',
    'Đang đóng gói': 'blue',
    'Đang giao hàng': 'cyan',
    'Hoàn thành': 'green',
    'Đã hủy': 'red',
  };

  const handleVoltCareClick = () => {
    const scrollTarget = () => {
      document.getElementById('voltcare')?.scrollIntoView({ behavior: 'smooth' });
    };
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollTarget, 120);
    } else {
      scrollTarget();
    }
  };

  const accountDropdownMenu = {
    items: [
      ...(isAdmin
        ? [
            {
              key: 'admin',
              icon: <SettingOutlined />,
              label: <Link to="/admin">Quản trị Sản phẩm &amp; Đơn hàng</Link>,
            },
            { type: 'divider' },
          ]
        : []),
      {
        key: 'cart',
        icon: <ShoppingCartOutlined />,
        label: <Link to="/cart">Giỏ hàng của tôi ({cartCount})</Link>,
      },
      {
        key: 'orders',
        icon: <FileTextOutlined />,
        label: (
          <button type="button" onClick={() => setOrdersDrawerOpen(true)} className="w-full text-left cursor-pointer">
            Đơn hàng của tôi ({userOrders.length})
          </button>
        ),
      },
      {
        key: 'wish',
        icon: <HeartOutlined />,
        label: (
          <button type="button" onClick={() => setWishDrawerOpen(true)} className="w-full text-left cursor-pointer">
            Sản phẩm yêu thích ({wishlist.length})
          </button>
        ),
      },
      {
        key: 'compare',
        icon: <SwapOutlined />,
        label: (
          <button type="button" onClick={() => setCompareOpen(true)} className="w-full text-left cursor-pointer">
            So sánh cấu hình ({compareIds.length}/4)
          </button>
        ),
      },
      { type: 'divider' },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        danger: true,
        label: (
          <button
            type="button"
            onClick={() => {
              logoutAccount();
              if (location.pathname === '/admin') navigate('/');
            }}
            className="w-full text-left cursor-pointer"
          >
            Đăng xuất
          </button>
        ),
      },
    ],
  };

  const wishlistProducts = wishlist.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      message.warning('Vui lòng nhập địa chỉ email hợp lệ');
      return;
    }
    message.success('Đăng ký thành công! Kiểm tra hộp thư để nhận voucher giảm 10% (mã: VOLT10).');
    setNewsletterEmail('');
  };

  const currencyOptions = [
    { value: 'VND', label: 'VND ₫' },
    { value: 'USD', label: 'USD $' },
    { value: 'EUR', label: 'EUR €' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      {/* ==================== Top Flash Sale Countdown Bar ==================== */}
      {showPromo && (
        <div className="relative z-40 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 text-white py-2 px-3 sm:px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-xs sm:text-sm">
            <div className="hidden md:flex items-center gap-1.5 font-bold flex-shrink-0">
              <span className="px-2 py-0.5 rounded bg-white/20">{countdown.d}n</span>:
              <span className="px-2 py-0.5 rounded bg-white/20">{String(countdown.h).padStart(2, '0')}g</span>:
              <span className="px-2 py-0.5 rounded bg-white/20">{String(countdown.m).padStart(2, '0')}p</span>:
              <span className="px-2 py-0.5 rounded bg-white/20">{String(countdown.s).padStart(2, '0')}s</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 flex-1 min-w-0 text-center">
              <ThunderboltFilled className="text-amber-300 flex-shrink-0" />
              <span className="font-medium">Đại Tiệc Công Nghệ:</span>
              <strong className="font-bold tracking-wide">Giảm đến 35% Điện thoại, Tablet OLED &amp; Đồng hồ</strong>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText('FLASH20');
                  message.success('Đã sao chép mã giảm giá FLASH20 (Giảm 20%)!');
                }}
                className="px-2.5 py-0.5 rounded-full bg-white text-indigo-700 font-bold text-[11px] sm:text-xs hover:bg-amber-200 transition cursor-pointer flex-shrink-0"
              >
                Mã: FLASH20
              </button>
              <Link
                to="/products?filter=flash"
                className="underline font-semibold hover:text-amber-200 hidden sm:inline flex-shrink-0"
              >
                Săn Deal →
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setShowPromo(false)}
              className="w-6 h-6 inline-flex items-center justify-center rounded-full text-white/85 hover:text-white hover:bg-white/15 cursor-pointer flex-shrink-0"
              aria-label="Đóng thanh khuyến mãi"
            >
              <CloseOutlined className="text-xs" />
            </button>
          </div>
        </div>
      )}

      {/* ==================== Sticky Main Header ==================== */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-white/92 dark:bg-slate-950/92 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <img
              src={themeMode === 'dark' ? '/assets/images/logo/white-logo.svg' : '/assets/images/logo/logo.svg'}
              alt="Logo VoltMarket"
              className="h-8 sm:h-9 w-auto"
            />
          </Link>

          {/* Desktop Navigation — Clean single-line layout across 1024px–1920px+ */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-7 text-[13px] xl:text-[15px] font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
            <Link
              to="/"
              className={`hover:text-indigo-600 dark:hover:text-cyan-400 transition ${
                location.pathname === '/' ? 'text-indigo-600 dark:text-cyan-400 font-bold' : ''
              }`}
            >
              Trang chủ
            </Link>

            <Dropdown menu={shopMenu} placement="bottomLeft">
              <button type="button" className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-cyan-400 cursor-pointer py-2">
                Sản phẩm <DownOutlined className="text-[10px]" />
              </button>
            </Dropdown>

            <Link
              to="/profile"
              className={`hover:text-indigo-600 dark:hover:text-cyan-400 transition ${
                location.pathname === '/profile' ? 'text-indigo-600 dark:text-cyan-400 font-bold' : ''
              }`}
            >
              Thương hiệu
            </Link>

            <Dropdown menu={pagesMenu} placement="bottomLeft">
              <button type="button" className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-cyan-400 cursor-pointer py-2">
                Tiện ích <DownOutlined className="text-[10px]" />
              </button>
            </Dropdown>

            <Dropdown menu={blogMenu} placement="bottomLeft">
              <button type="button" className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-cyan-400 cursor-pointer py-2">
                Góc công nghệ <DownOutlined className="text-[10px]" />
              </button>
            </Dropdown>

            <Link
              to="/contact"
              className={`hover:text-indigo-600 dark:hover:text-cyan-400 transition ${
                location.pathname === '/contact' ? 'text-indigo-600 dark:text-cyan-400 font-bold' : ''
              }`}
            >
              Hỗ trợ
            </Link>
          </nav>

          {/* Header Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <span className="hidden xl:inline-flex">
              <Tooltip title="Tìm kiếm sản phẩm">
                <Button
                  shape="circle"
                  icon={<SearchOutlined />}
                  onClick={() => navigate('/products')}
                  aria-label="Tìm kiếm"
                />
              </Tooltip>
            </span>

            <span className="hidden sm:inline-flex">
              <Tooltip title="So sánh cấu hình">
                <Badge count={compareIds.length} size="small" color="#06b6d4">
                  <Button
                    shape="circle"
                    icon={<SwapOutlined />}
                    onClick={() => setCompareOpen(true)}
                    aria-label="So sánh cấu hình"
                  />
                </Badge>
              </Tooltip>
            </span>

            <Tooltip title="Sản phẩm yêu thích">
              <Badge count={wishlist.length} size="small" color="#ec4899">
                <Button
                  shape="circle"
                  icon={<HeartOutlined />}
                  onClick={() => setWishDrawerOpen(true)}
                  aria-label="Danh sách yêu thích"
                />
              </Badge>
            </Tooltip>

            <Tooltip title="Giỏ hàng">
              <Badge count={cartCount} size="small" color="#5e35f5">
                <Button
                  shape="circle"
                  icon={<ShoppingCartOutlined />}
                  onClick={() => setCartDrawerOpen(true)}
                  aria-label="Giỏ hàng"
                />
              </Badge>
            </Tooltip>

            <Tooltip title={themeMode === 'dark' ? 'Chuyển sang Giao diện Sáng' : 'Chuyển sang Giao diện Tối'}>
              <Button
                shape="circle"
                icon={themeMode === 'dark' ? <SunOutlined className="!text-amber-400" /> : <MoonOutlined />}
                onClick={toggleTheme}
                aria-label="Đổi giao diện sáng tối"
              />
            </Tooltip>

            <div className="hidden xl:block">
              <Select
                size="small"
                value={currency}
                onChange={setCurrency}
                variant="borderless"
                className="w-20 font-semibold"
                options={currencyOptions}
              />
            </div>

            {/* Unified Auth / Admin Area */}
            {currentUser ? (
              <div className="hidden md:flex items-center gap-1.5">
                {isAdmin && (
                  <Link to="/admin">
                    <Button
                      type="primary"
                      shape="round"
                      icon={<SettingOutlined />}
                      className="vm-btn-primary font-semibold !px-3.5"
                    >
                      Quản trị SP
                    </Button>
                  </Link>
                )}
                <Dropdown menu={accountDropdownMenu} placement="bottomRight">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700 hover:border-indigo-500 transition cursor-pointer bg-slate-50/70 dark:bg-slate-900"
                  >
                    <Avatar src={currentUser.avatar} size={28} />
                    {!isAdmin && (
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 max-w-[96px] truncate">
                        {currentUser.name}
                      </span>
                    )}
                    <DownOutlined className="text-[10px] text-slate-400" />
                  </button>
                </Dropdown>
              </div>
            ) : (
              <Link to="/login" className="hidden md:inline-flex">
                <Button type="primary" shape="round" icon={<UserOutlined />} className="vm-btn-primary font-semibold !px-4">
                  Đăng nhập
                </Button>
              </Link>
            )}

            <span className="inline-flex lg:hidden">
              <Button
                shape="circle"
                icon={<MenuOutlined />}
                onClick={() => setMobileNavOpen(true)}
                aria-label="Mở menu điều hướng"
              />
            </span>
          </div>
        </div>
      </header>

      {/* ==================== Main Route Content ==================== */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ==================== Dark Patterned Footer ==================== */}
      <footer className="relative overflow-hidden bg-[#080B1F] text-slate-300 pt-14 sm:pt-16 pb-10">
        <img
          src="/assets/images/shapes/pattern.png"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <img
          src="/assets/images/gradients/footer-gradient.png"
          alt=""
          className="pointer-events-none absolute bottom-0 right-0 opacity-45"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
            <div className="lg:col-span-4">
              <Link to="/" className="inline-block mb-4">
                <img src="/assets/images/logo/white-logo.svg" alt="VoltMarket" className="h-9 sm:h-10 w-auto" />
              </Link>
              <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
                Hệ thống phân phối uỷ quyền điện thoại flagship nguyên seal, máy tính bảng Tandem OLED, đồng hồ thông
                minh GPS, laptop đồ hoạ và tai nghe Hi-Res — bảo vệ toàn diện bởi VoltCare+ cùng dịch vụ thu cũ lên đời
                tức thì.
              </p>
              <div className="flex flex-wrap gap-2">
                {['visa', 'mastercard', 'applepay', 'paypal', 'googlepay', 'klarna'].map((pm) => (
                  <img
                    key={pm}
                    src={`/assets/images/payments/${pm}.svg`}
                    alt={pm}
                    className="h-7 w-auto rounded bg-slate-900"
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-2">
              <h5 className="text-white font-heading font-bold text-base sm:text-lg mb-4">Danh mục nổi bật</h5>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {CATEGORIES.slice(0, 6).map((c) => (
                  <li key={c.id}>
                    <Link to={`/products?category=${c.id}`} className="hover:text-cyan-400 transition">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h5 className="text-white font-heading font-bold text-base sm:text-lg mb-4">Khám phá &amp; Hỗ trợ</h5>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li><Link to="/products" className="hover:text-cyan-400 transition">Tất cả sản phẩm</Link></li>
                <li><Link to="/profile" className="hover:text-cyan-400 transition">Gian hàng Chính hãng</Link></li>
                <li><Link to="/cart" className="hover:text-cyan-400 transition">Giỏ hàng &amp; Thanh toán</Link></li>
                <li><Link to="/blog" className="hover:text-cyan-400 transition">Cẩm nang Chọn mua</Link></li>
                <li><Link to="/contact?topic=warranty" className="hover:text-cyan-400 transition">Bảo hành &amp; Đổi trả</Link></li>
                <li><Link to="/admin" className="hover:text-cyan-400 transition">Quản trị Sản phẩm (Admin)</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h5 className="text-white font-heading font-bold text-base sm:text-lg mb-2">Đăng ký Nhận Tin Ưu Đãi</h5>
              <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                Nhận thông báo mở bán siêu phẩm sớm nhất, tin báo về hàng và mã ưu đãi giảm ngay 10% cho đơn đầu tiên.
              </p>
              <form onSubmit={handleNewsletter} className="space-y-3">
                <Input
                  size="large"
                  placeholder="Nhập địa chỉ email của bạn..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="vm-dark-input !rounded-full"
                />
                <Button
                  htmlType="submit"
                  type="primary"
                  size="large"
                  shape="round"
                  block
                  className="vm-btn-primary font-semibold !h-11"
                >
                  Đăng ký &amp; Nhận mã ưu đãi 10%
                </Button>
              </form>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
            <p>© 2026 VoltMarket Việt Nam. Bảo lưu mọi quyền. Hệ thống bán lẻ thiết bị công nghệ chính hãng nguyên seal.</p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <button type="button" onClick={handleVoltCareClick} className="hover:text-slate-300 cursor-pointer">
                Điều khoản VoltCare+
              </button>
              <Link to="/contact?topic=warranty" className="hover:text-slate-300">Đổi mới 30 ngày</Link>
              <Link to="/contact" className="hover:text-slate-300">Hệ thống Showroom</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================== Mini Cart Drawer ==================== */}
      <Drawer
        title={`Giỏ hàng của bạn (${cartCount} sản phẩm)`}
        open={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        width={410}
        footer={
          enrichedCart.length > 0 && (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-base font-bold">
                <span>Tạm tính</span>
                <span className="text-lg text-indigo-600 dark:text-cyan-400">{formatPrice(subtotal)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Button
                  size="large"
                  shape="round"
                  onClick={() => {
                    setCartDrawerOpen(false);
                    navigate('/cart');
                  }}
                >
                  Xem giỏ hàng
                </Button>
                <Button
                  type="primary"
                  size="large"
                  shape="round"
                  className="vm-btn-primary font-semibold"
                  onClick={() => {
                    setCartDrawerOpen(false);
                    navigate('/cart-personal');
                  }}
                >
                  Thanh toán →
                </Button>
              </div>
            </div>
          )
        }
      >
        {enrichedCart.length === 0 ? (
          <Empty description="Giỏ hàng của bạn đang trống">
            <Button
              type="primary"
              shape="round"
              className="vm-btn-primary"
              onClick={() => {
                setCartDrawerOpen(false);
                navigate('/products');
              }}
            >
              Khám phá sản phẩm
            </Button>
          </Empty>
        ) : (
          <div className="space-y-4">
            {enrichedCart.map((item) => (
              <div
                key={item.cartKey}
                className="flex gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900"
              >
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="w-20 h-16 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.productId}`}
                    onClick={() => setCartDrawerOpen(false)}
                    className="font-heading font-bold text-sm leading-snug text-slate-900 dark:text-white line-clamp-1 hover:text-indigo-600"
                  >
                    {item.product.title}
                  </Link>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    {item.variantLabel} · {item.color}
                  </div>
                  {item.carePlan && (
                    <div className="text-[11px] text-indigo-600 dark:text-cyan-400 font-semibold">
                      + Gói bảo vệ VoltCare+ 2 năm
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 mt-2">
                    <div className="inline-flex items-center border border-slate-200 dark:border-slate-700 rounded-full bg-white dark:bg-slate-950">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartKey, item.qty - 1)}
                        className="w-7 h-7 inline-flex items-center justify-center text-xs font-bold cursor-pointer hover:text-indigo-600"
                      >
                        −
                      </button>
                      <span className="px-2 text-xs font-semibold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartKey, item.qty + 1)}
                        className="w-7 h-7 inline-flex items-center justify-center text-xs font-bold cursor-pointer hover:text-indigo-600"
                      >
                        +
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs sm:text-sm">{formatPrice(item.lineTotal)}</span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartKey)}
                        className="text-slate-400 hover:text-rose-500 cursor-pointer"
                        aria-label="Xoá sản phẩm"
                      >
                        <DeleteOutlined />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Drawer>

      {/* ==================== Saved Wishlist Drawer ==================== */}
      <Drawer
        title={`Danh sách yêu thích (${wishlistProducts.length})`}
        open={wishDrawerOpen}
        onClose={() => setWishDrawerOpen(false)}
        width={390}
      >
        {wishlistProducts.length === 0 ? (
          <Empty description="Chưa có thiết bị yêu thích nào. Hãy nhấn biểu tượng trái tim trên sản phẩm để lưu!" />
        ) : (
          <div className="space-y-3">
            {wishlistProducts.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800"
              >
                <img src={p.image} alt={p.title} className="w-16 h-14 object-cover rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${p.id}`}
                    onClick={() => setWishDrawerOpen(false)}
                    className="font-heading font-bold text-sm leading-snug line-clamp-1 hover:text-indigo-600"
                  >
                    {p.title}
                  </Link>
                  <div className="text-sm font-extrabold text-indigo-600 dark:text-cyan-400 mt-0.5">
                    {formatPrice(p.price)}
                  </div>
                </div>
                <div className="flex flex-col gap-1 flex-shrink-0">
                  <Button
                    size="small"
                    type="primary"
                    shape="round"
                    className="vm-btn-primary"
                    onClick={() => addToCart(p)}
                  >
                    Thêm giỏ
                  </Button>
                  <Button size="small" type="text" danger onClick={() => toggleWishlist(p.id)}>
                    Xoá
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Drawer>

      {/* ==================== User Orders History Drawer ==================== */}
      <Drawer
        title={`Đơn hàng của tôi (${userOrders.length})`}
        open={ordersDrawerOpen}
        onClose={() => setOrdersDrawerOpen(false)}
        width={440}
      >
        {userOrders.length === 0 ? (
          <Empty description="Bạn chưa có đơn hàng nào">
            <Link to="/products" onClick={() => setOrdersDrawerOpen(false)}>
              <Button type="primary" shape="round" className="vm-btn-primary">
                Khám phá thiết bị ngay
              </Button>
            </Link>
          </Empty>
        ) : (
          <div className="space-y-4">
            {userOrders.map((order) => (
              <div
                key={order.orderNo}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/80 dark:border-slate-800">
                  <div>
                    <div className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
                      {order.orderNo}
                    </div>
                    <div className="text-[11px] text-slate-400">Ngày đặt: {order.date}</div>
                  </div>
                  <Tag color={ORDER_STATUS_COLOR[order.status] || 'default'} className="!m-0 !rounded-full font-semibold">
                    {order.status}
                  </Tag>
                </div>

                <div className="space-y-2">
                  {order.items?.map((item, idx) => (
                    <div key={`${order.orderNo}-${idx}`} className="flex items-start justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-800 dark:text-slate-100 line-clamp-1">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {item.variantLabel} · {item.color} × {item.qty}
                          {item.carePlan ? ' · +VoltCare+' : ''}
                        </div>
                      </div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 flex-shrink-0">
                        {formatPrice(item.lineTotal)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 text-xs space-y-1">
                  <div className="text-slate-500 line-clamp-1">Giao tới: {order.shippingAddress}</div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-slate-500">{order.paymentMethod}</span>
                    <span className="text-sm font-extrabold font-heading text-indigo-600 dark:text-cyan-400">
                      {formatPrice(order.grandTotal)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Drawer>

      {/* ==================== Mobile Menu Drawer ==================== */}
      <Drawer
        title={
          <img
            src={themeMode === 'dark' ? '/assets/images/logo/white-logo.svg' : '/assets/images/logo/logo.svg'}
            alt="VoltMarket"
            className="h-7"
          />
        }
        placement="left"
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        width={310}
      >
        <div className="flex flex-col gap-2 text-sm font-semibold">
          {/* Quick Search inside Mobile Drawer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMobileNavOpen(false);
              navigate(mobileSearch.trim() ? `/products?q=${encodeURIComponent(mobileSearch.trim())}` : '/products');
              setMobileSearch('');
            }}
            className="mb-2"
          >
            <Input
              prefix={<SearchOutlined className="text-slate-400" />}
              placeholder="Tìm điện thoại, laptop, tai nghe..."
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              allowClear
              className="!rounded-full"
            />
          </form>

          {/* Mobile Quick Utility Row (Compare & Currency) */}
          <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 mb-1">
            <button
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                setCompareOpen(true);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-cyan-400 cursor-pointer"
            >
              <SwapOutlined /> So sánh ({compareIds.length}/4)
            </button>
            <Select
              size="small"
              value={currency}
              onChange={setCurrency}
              variant="borderless"
              className="w-24 font-semibold"
              options={currencyOptions}
            />
          </div>

          {currentUser && (
            <div className="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200/70 dark:border-indigo-900 flex items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2 min-w-0">
                <Avatar src={currentUser.avatar} size={32} className="flex-shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{currentUser.name}</div>
                  <Tag color={isAdmin ? 'purple' : 'cyan'} className="!m-0 !rounded-full text-[10px]">
                    {isAdmin ? 'Quản trị viên' : 'Khách hàng'}
                  </Tag>
                </div>
              </div>
              <Button size="small" type="text" danger onClick={logoutAccount}>
                Thoát
              </Button>
            </div>
          )}

          <Link to="/" className="py-1.5 hover:text-indigo-600">Trang chủ</Link>

          <div className="text-xs uppercase tracking-wider text-slate-400 mt-2">Danh mục Sản phẩm</div>
          <Link to="/products" className="py-1.5 hover:text-indigo-600">Tất cả Thiết bị Công nghệ ({products.length})</Link>
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={`/products?category=${c.id}`} className="py-1.5 hover:text-indigo-600 flex items-center justify-between">
              <span>{c.name}</span>
              <span className="text-[11px] text-slate-400 font-normal">
                {products.filter((p) => p.category === c.id).length} sản phẩm
              </span>
            </Link>
          ))}

          <div className="text-xs uppercase tracking-wider text-slate-400 mt-3">Tiện ích &amp; Hỗ trợ</div>
          <Link to="/cart" className="py-1.5 hover:text-indigo-600">Giỏ hàng ({cartCount})</Link>
          {currentUser && (
            <button
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                setOrdersDrawerOpen(true);
              }}
              className="py-1.5 text-left hover:text-indigo-600 cursor-pointer"
            >
              Đơn hàng của tôi ({userOrders.length})
            </button>
          )}
          <Link to="/profile" className="py-1.5 hover:text-indigo-600">Gian hàng Chính hãng</Link>
          <Link to="/blog" className="py-1.5 hover:text-indigo-600">Góc Công nghệ &amp; Đánh giá</Link>
          <Link to="/contact" className="py-1.5 hover:text-indigo-600">Liên hệ &amp; Hỗ trợ Bảo hành</Link>
          <Link to="/admin" className="py-1.5 text-indigo-600 dark:text-cyan-400">Quản trị Sản phẩm (Admin)</Link>

          {!currentUser && (
            <div className="pt-4 grid grid-cols-2 gap-2">
              <Link to="/login">
                <Button block shape="round">Đăng nhập</Button>
              </Link>
              <Link to="/register">
                <Button block type="primary" shape="round" className="vm-btn-primary">Đăng ký</Button>
              </Link>
            </div>
          )}
        </div>
      </Drawer>

      <CompareDrawer />
      <FloatButton.BackTop tooltip="Lên đầu trang" />
    </div>
  );
}
