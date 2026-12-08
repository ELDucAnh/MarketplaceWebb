import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AutoComplete, Button, Select, Segmented, Tabs, Tooltip, Tag, message } from 'antd';
import {
  SearchOutlined,
  ArrowRightOutlined,
  CheckCircleFilled,
  CustomerServiceOutlined,
  SyncOutlined,
  SafetyCertificateOutlined,
  LeftOutlined,
  RightOutlined,
  PauseCircleOutlined,
  PlayCircleOutlined,
  ThunderboltFilled,
  CheckOutlined,
} from '@ant-design/icons';
import {
  CATEGORIES,
  TECH_ECOSYSTEM_TAGS,
  BRAND_PARTNERS,
  BLOG_POSTS,
  VOLTCARE_PLANS,
} from '../data/electronicsData';
import ProductCard from '../components/ProductCard';
import BrandStrip from '../components/BrandStrip';
import { useStore } from '../context/StoreContext';

const SLIDE_META = [
  { index: 0, code: '01', title: 'Cửa hàng Flagship 2026' },
  { index: 1, code: '02', title: 'Siêu thị Đa thương hiệu' },
  { index: 2, code: '03', title: 'Hệ sinh thái & VoltCare+' },
];

const SLIDE_INTERVAL_MS = 5500;

export default function HomeOnePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInputActive, setIsInputActive] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  const [searchVal, setSearchVal] = useState('');
  const [slide2Cat, setSlide2Cat] = useState('all');
  const [slide2Query, setSlide2Query] = useState('');

  const [activeCatTab, setActiveCatTab] = useState('all');
  const [billingCycle, setBillingCycle] = useState('yearly');

  const navigate = useNavigate();
  const { products, followedBrands, toggleFollowBrand, formatPrice } = useStore();

  const isPaused = isHovered || isInputActive || manualPaused;

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDE_META.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, activeSlide]);

  const goPrevSlide = () => setActiveSlide((prev) => (prev - 1 + SLIDE_META.length) % SLIDE_META.length);
  const goNextSlide = () => setActiveSlide((prev) => (prev + 1) % SLIDE_META.length);

  const autoOptions = products
    .filter((p) => {
      if (!searchVal.trim()) return true;
      const q = searchVal.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    })
    .slice(0, 8)
    .map((p) => ({
      value: p.title,
      productId: p.id,
      label: (
        <div className="flex items-center justify-between gap-3 py-1">
          <span className="font-medium truncate">{p.title}</span>
          <span className="text-xs font-bold text-indigo-600 flex-shrink-0">{formatPrice(p.price)}</span>
        </div>
      ),
    }));

  const arrivalItems =
    activeCatTab === 'all'
      ? products.slice(0, 8)
      : products.filter((p) => p.category === activeCatTab).slice(0, 8);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const weeklyBest = products.filter((p) => p.weeklyBestSeller).slice(0, 4);
  const featuredBrand = BRAND_PARTNERS[0];
  const brandSpotlightProducts = products.filter((p) => p.brandId === featuredBrand.id).slice(0, 4);
  const isFollowingFeatured = followedBrands.includes(featuredBrand.id);

  return (
    <div>
      {/* ==================== 1. Unified Auto-Sliding Hero Showcase (3 Slides) ==================== */}
      <section
        className="relative overflow-hidden pt-10 sm:pt-14 pb-8 sm:pb-12 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200/60 dark:border-slate-800/70"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={
            activeSlide === 1
              ? '/assets/images/gradients/banner-two-gradient.png'
              : activeSlide === 2
              ? '/assets/images/gradients/banner-gradient-two.png'
              : '/assets/images/gradients/banner-gradient.png'
          }
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80 dark:opacity-25 transition-opacity duration-500"
        />
        <img
          src="/assets/images/shapes/element-moon1.png"
          alt=""
          className="pointer-events-none hidden 2xl:block absolute top-10 left-6 w-11 opacity-70 animate-float-slow"
        />
        <img
          src="/assets/images/shapes/element-moon2.png"
          alt=""
          className="pointer-events-none hidden 2xl:block absolute bottom-20 left-1/2 w-10 opacity-70 animate-float-slow"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          {/* Slide Viewport */}
          <div className="min-h-[520px] lg:min-h-[500px] flex items-center">
            {/* -------- SLIDE 0: Flagship Storefront -------- */}
            {activeSlide === 0 && (
              <div
                key="hero-slide-0"
                className="vm-hero-slide-enter w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                  <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-600/10 dark:bg-cyan-400/10 border border-indigo-500/20 text-indigo-700 dark:text-cyan-300 text-xs font-bold tracking-wide">
                    <span>⚡ Siêu phẩm Flagship 2026 Sẵn Hàng</span>
                    <span className="hidden sm:inline">·</span>
                    <span className="hidden sm:inline">Bảo Hành Chính Hãng Toàn Quốc</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl xl:text-[52px] font-extrabold font-heading leading-[1.24] text-slate-900 dark:text-white">
                    Thế Hệ Mới <span className="text-vm-gradient">Điện Thoại, Tablet OLED</span> &amp; Thiết Bị Pro
                  </h1>

                  <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                    Mua sắm điện thoại 5G nguyên seal, máy tính bảng đồ hoạ Tandem OLED, đồng hồ thông minh Titan GPS,
                    laptop chip M4 và tai nghe chống ồn Hi-Res — giao nhanh bảo hiểm trong ngày.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      navigate(searchVal.trim() ? `/products?q=${encodeURIComponent(searchVal.trim())}` : '/products');
                    }}
                    onFocus={() => setIsInputActive(true)}
                    onBlur={() => setIsInputActive(false)}
                    className="flex items-center max-w-xl bg-white dark:bg-slate-900 rounded-full p-1.5 shadow-lg border border-slate-200/80 dark:border-slate-700 focus-within:border-indigo-500 transition"
                  >
                    <AutoComplete
                      value={searchVal}
                      onChange={setSearchVal}
                      onSelect={(_, option) => {
                        if (option?.productId) navigate(`/product/${option.productId}`);
                      }}
                      options={autoOptions}
                      variant="borderless"
                      placeholder="Tìm iPhone 16 Pro, Galaxy Tab S10, Watch Ultra 2, XM5..."
                      className="vm-hero-autocomplete flex-1 min-w-0 text-slate-800 dark:text-white"
                    />
                    <button
                      type="submit"
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full vm-btn-primary flex items-center justify-center cursor-pointer flex-shrink-0"
                      aria-label="Tìm kiếm"
                    >
                      <SearchOutlined className="text-base sm:text-lg text-white" />
                    </button>
                  </form>

                  <div className="pt-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-2.5">
                      Khám phá nhanh theo hệ sinh thái &amp; công nghệ:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TECH_ECOSYSTEM_TAGS.map((t) => (
                        <Tooltip key={t.label} title={`Khám phá ${t.label}`}>
                          <Link
                            to={t.category === 'all' ? '/products' : `/products?category=${t.category}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-xs transition"
                          >
                            <i className={`${t.icon} text-indigo-600 dark:text-cyan-400 text-base`} />
                            <span>{t.label}</span>
                          </Link>
                        </Tooltip>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 relative">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/80 dark:border-slate-800">
                    <img
                      src="/assets/images/showcase/hero-banner-devices.jpg"
                      alt="Bộ sưu tập Điện thoại Flagship, Máy tính bảng OLED, Đồng hồ thông minh & Tai nghe"
                      className="w-full h-[300px] sm:h-[420px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
                    <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 flex flex-wrap items-center justify-between gap-3 text-white">
                      <div>
                        <span className="text-xs uppercase tracking-wider text-cyan-300 font-bold">Bộ sưu tập tiêu điểm</span>
                        <h4 className="text-base sm:text-lg font-heading font-bold">Hệ Sinh Thái Titanium Pro 2026</h4>
                      </div>
                      <Link
                        to="/products"
                        className="px-4 py-2 rounded-full bg-white/95 text-slate-900 text-xs font-bold hover:bg-cyan-300 transition"
                      >
                        Xem tất cả →
                      </Link>
                    </div>
                  </div>

                  <div className="hidden sm:flex flex-col items-center justify-center w-26 h-26 rounded-full bg-vm-gradient text-white shadow-xl absolute -top-4 sm:left-2 lg:-left-4 z-10 animate-float-slow text-center px-2">
                    <span className="text-xl font-extrabold font-heading">500K+</span>
                    <span className="text-[11px] opacity-95 leading-tight">Khách tin dùng</span>
                  </div>

                  <div className="hidden sm:flex flex-col items-center justify-center px-4 py-2.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border border-slate-200 dark:border-slate-700 shadow-xl absolute top-4 right-4 z-10">
                    <span className="text-sm sm:text-base font-extrabold font-heading text-indigo-600 dark:text-cyan-400">
                      100% Nguyên Seal
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Bảo hành chính hãng tới 24T</span>
                  </div>
                </div>
              </div>
            )}

            {/* -------- SLIDE 1: Multi-Brand Hub & Flash Sale -------- */}
            {activeSlide === 1 && (
              <div
                key="hero-slide-1"
                className="vm-hero-slide-enter w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                  <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-xs font-bold tracking-wide">
                    <ThunderboltFilled className="text-amber-500" />
                    <span>Sàn Công Nghệ Đa Thương Hiệu Uỷ Quyền · Flash Sale Giảm Tới 35%</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl xl:text-[52px] font-extrabold font-heading leading-[1.24] text-slate-900 dark:text-white">
                    So Sánh &amp; Sở Hữu <span className="text-vm-gradient">12.500+ Thiết Bị</span> Chính Hãng
                  </h1>

                  <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                    Kho hàng uỷ quyền trực tiếp từ Apple, Samsung, Sony, Garmin, ASUS ROG, Bose và Anker — tra cứu thông
                    số song song, xuất hoá đơn VAT tự động trong một luồng thanh toán duy nhất.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const params = new URLSearchParams();
                      if (slide2Cat !== 'all') params.set('category', slide2Cat);
                      if (slide2Query.trim()) params.set('q', slide2Query.trim());
                      navigate(`/products?${params.toString()}`);
                    }}
                    onFocus={() => setIsInputActive(true)}
                    onBlur={() => setIsInputActive(false)}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white dark:bg-slate-950 p-2 rounded-3xl sm:rounded-full shadow-xl border border-slate-200 dark:border-slate-800 focus-within:border-indigo-500 transition max-w-2xl"
                  >
                    <div className="border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-800 pb-1 sm:pb-0 sm:pr-1 flex items-center">
                      <Select
                        size="large"
                        value={slide2Cat}
                        onChange={setSlide2Cat}
                        onOpenChange={(open) => setIsInputActive(open)}
                        variant="borderless"
                        className="w-full sm:!w-44 font-semibold text-left"
                        options={[
                          { value: 'all', label: 'Tất cả danh mục' },
                          ...CATEGORIES.map((c) => ({ value: c.id, label: c.shortName })),
                        ]}
                      />
                    </div>
                    <input
                      type="text"
                      value={slide2Query}
                      onChange={(e) => setSlide2Query(e.target.value)}
                      placeholder="Tìm tên máy, chip xử lý hoặc hãng (VD: M4, 200MP, OLED)..."
                      className="flex-1 min-w-0 h-11 px-4 bg-transparent outline-none text-sm text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                    />
                    <Button
                      htmlType="submit"
                      type="primary"
                      shape="round"
                      size="large"
                      icon={<SearchOutlined />}
                      className="vm-btn-primary font-semibold px-6 !h-11 flex-shrink-0"
                    >
                      Tìm kiếm
                    </Button>
                  </form>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-200">Từ khoá xu hướng:</span>
                    {['iPhone 16 Pro', 'Tandem OLED', 'Watch Ultra', 'WH-1000XM5', 'ROG Ally X', '250W'].map((kw) => (
                      <Link
                        key={kw}
                        to={`/products?q=${encodeURIComponent(kw)}`}
                        className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-slate-600 dark:text-slate-300 font-medium transition"
                      >
                        {kw}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                  {[
                    { num: '85.000+', sub: 'Hội viên VoltCare+ đang bảo vệ', accent: 'text-indigo-600 dark:text-cyan-400' },
                    { num: '500K+', sub: 'Thiết bị giao an toàn tận tay', accent: 'text-violet-600 dark:text-violet-400' },
                    { num: '7 Ông Lớn', sub: 'Gian hàng chính hãng trực tiếp', accent: 'text-cyan-600 dark:text-cyan-400' },
                    { num: '24/7 Live', sub: 'Kỹ sư phần cứng tư vấn trực tuyến', accent: 'text-emerald-600 dark:text-emerald-400' },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="p-5 sm:p-6 rounded-3xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 shadow-md flex flex-col justify-center"
                    >
                      <div className={`text-2xl sm:text-3xl font-extrabold font-heading ${item.accent}`}>{item.num}</div>
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1.5 leading-snug">
                        {item.sub}
                      </div>
                    </div>
                  ))}
                  <div className="col-span-2 p-5 rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 text-white flex flex-wrap items-center justify-between gap-3 shadow-lg">
                    <div>
                      <div className="text-xs font-bold uppercase text-cyan-200">Ưu đãi giới hạn hôm nay</div>
                      <div className="font-heading font-bold text-base sm:text-lg">
                        Nhập mã FLASH20 giảm ngay 20% phụ kiện &amp; âm thanh
                      </div>
                    </div>
                    <Link to="/products?filter=flash">
                      <Button shape="round" className="!bg-white !text-indigo-700 !border-none font-bold">
                        Săn Flash Sale →
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* -------- SLIDE 2: Smart Ecosystem & VoltCare+ -------- */}
            {activeSlide === 2 && (
              <div
                key="hero-slide-2"
                className="vm-hero-slide-enter w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold tracking-wide">
                    <SafetyCertificateOutlined />
                    <span>Hệ Sinh Thái Kết Nối &amp; Bảo Vệ Toàn Diện VoltCare+</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl xl:text-[52px] font-extrabold font-heading leading-[1.24] text-slate-900 dark:text-white">
                    Thiết Bị Đồng Bộ, <span className="text-vm-gradient">Thu Cũ Lên Đời</span> &amp; Đổi Máy 24 Giờ
                  </h1>

                  <p className="text-sm sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
                    Kiến tạo góc làm việc liền mạch chuẩn Apple, Galaxy hoặc Creator Studio với đặc quyền thu cũ trợ giá
                    tức thì, trả góp 0% lãi suất và bảo hiểm rơi vỡ ứng máy thay thế ngay trong ngày.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link to="/products">
                      <Button type="primary" size="large" shape="round" className="vm-btn-primary px-7 sm:px-8 font-semibold">
                        Khám phá hệ sinh thái <ArrowRightOutlined />
                      </Button>
                    </Link>
                    <a href="#voltcare">
                      <Button size="large" shape="round" className="px-6 sm:px-7 font-semibold">
                        Xem gói bảo vệ VoltCare+
                      </Button>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-8 pt-2">
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
                        94.200+
                      </div>
                      <div className="text-xs font-semibold text-slate-500">Đơn thu cũ lên đời hoàn tất</div>
                    </div>
                    <div>
                      <div className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
                        4.94 / 5
                      </div>
                      <div className="text-xs font-semibold text-slate-500">Điểm hài lòng dịch vụ bảo hành</div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 relative">
                  <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
                    <img
                      src="/assets/images/showcase/hero-ecosystem-setup.jpg"
                      alt="Góc làm việc hệ sinh thái thông minh"
                      className="w-full h-[300px] sm:h-[420px] object-cover"
                    />
                  </div>
                  <div className="mt-4 sm:mt-0 sm:absolute bottom-3 left-4 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
                    <div className="flex -space-x-2 flex-shrink-0">
                      {['alex', 'sarah', 'marcus', 'elena'].map((av) => (
                        <img
                          key={av}
                          src={`/assets/images/avatars/${av}.svg`}
                          alt=""
                          className="w-8 h-8 rounded-full ring-2 ring-white dark:ring-slate-900"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      85.000+ Hội viên VoltCare+ được bảo vệ
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ==================== Hero Auto-Slider Controls & Progress Indicators ==================== */}
          <div className="mt-8 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 flex-1 min-w-0">
              {SLIDE_META.map((sl) => {
                const isActive = activeSlide === sl.index;
                return (
                  <button
                    key={sl.index}
                    type="button"
                    onClick={() => setActiveSlide(sl.index)}
                    className={`relative overflow-hidden px-3.5 sm:px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm'
                        : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-500'
                    }`}
                  >
                    <span className="opacity-70">{sl.code}</span>
                    <span className="hidden sm:inline">{sl.title}</span>
                    {isActive && (
                      <span
                        key={`prog-${activeSlide}-${manualPaused}`}
                        className={`absolute bottom-0 left-0 h-[3px] bg-cyan-400 dark:bg-indigo-600 vm-slide-progress-bar ${
                          isPaused ? 'vm-slide-progress-paused' : ''
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <Tooltip title={manualPaused ? 'Tiếp tục tự chuyển slide' : 'Tạm dừng tự chuyển slide'}>
                <Button
                  shape="circle"
                  size="small"
                  icon={manualPaused ? <PlayCircleOutlined /> : <PauseCircleOutlined />}
                  onClick={() => setManualPaused((p) => !p)}
                  aria-label="Tạm dừng hoặc phát tự động chuyển slide"
                />
              </Tooltip>
              <Button
                shape="circle"
                size="small"
                icon={<LeftOutlined />}
                onClick={goPrevSlide}
                aria-label="Slide trước"
              />
              <Button
                shape="circle"
                size="small"
                icon={<RightOutlined />}
                onClick={goNextSlide}
                aria-label="Slide tiếp theo"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. Popular Categories Section ==================== */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
                Mua sắm theo ngành hàng
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white mt-1">
                Danh Mục Thiết Bị Nổi Bật
              </h2>
            </div>
            <Link
              to="/products"
              className="text-sm font-bold text-indigo-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              Xem toàn bộ danh mục <ArrowRightOutlined />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="group rounded-2xl p-4 text-center border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg hover:-translate-y-1 transition-all flex flex-col items-center justify-between"
              >
                <div
                  className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3 text-2xl transition group-hover:scale-110"
                  style={{ backgroundColor: `${cat.color}18`, color: cat.color }}
                >
                  <i className={cat.icon} />
                </div>
                <div>
                  <h6 className="font-heading font-bold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-400">
                    {cat.shortName}
                  </h6>
                  <span className="text-xs text-slate-400">
                    {products.filter((p) => p.category === cat.id).length} sản phẩm
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. New Arrival Products (With Category Tabs) ==================== */}
      <section className="relative py-14 sm:py-16 lg:py-24 bg-slate-50/90 dark:bg-slate-900/50 overflow-hidden">
        <img
          src="/assets/images/gradients/product-gradient.png"
          alt=""
          className="pointer-events-none absolute top-0 left-0 opacity-60 dark:opacity-20"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              Vừa cập bến
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mt-1">
              Thiết Bị &amp; Phụ Kiện Thế Hệ Mới
            </h2>
          </div>

          <div className="mb-6 sm:mb-8 overflow-x-auto">
            <Tabs
              activeKey={activeCatTab}
              onChange={setActiveCatTab}
              centered
              items={[
                { key: 'all', label: 'Tất cả' },
                ...CATEGORIES.slice(0, 6).map((c) => ({ key: c.id, label: c.shortName })),
              ]}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {arrivalItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/products">
              <Button size="large" shape="round" className="px-8 font-semibold">
                Xem toàn bộ {products.length} siêu phẩm công nghệ →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== 4. Featured Products Split Section ==================== */}
      <section className="py-14 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 xl:grid-cols-12 gap-10 items-center">
          <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="xl:col-span-5 xl:pl-8 space-y-5">
            <Tag color="purple" className="!rounded-full !px-3.5 !py-0.5 font-bold uppercase">
              Tuyển chọn từ Phòng Lab
            </Tag>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white leading-snug">
              Siêu Phẩm Đáng Mua Nhất Tháng Do Kỹ Sư Bình Chọn
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              Mỗi tháng, đội ngũ kỹ sư phần cứng của VoltMarket đo kiểm độ sáng màn hình, độ bền pin thực tế, khả năng
              duy trì hiệu năng tản nhiệt và chất lượng quang học camera để chọn ra những thiết bị xuất sắc nhất từng
              phân khúc.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircleFilled className="!text-emerald-500 mt-1 flex-shrink-0" />
                <span>Hộp nguyên seal niêm phong nhà máy, tra cứu bảo hành chính hãng bằng Serial/IMEI</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircleFilled className="!text-emerald-500 mt-1 flex-shrink-0" />
                <span>Trả góp 0% lãi suất kỳ hạn 12 tháng &amp; trợ giá thu cũ đổi mới ngay tại quầy</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircleFilled className="!text-emerald-500 mt-1 flex-shrink-0" />
                <span>Miễn phí vận chuyển nhanh có bảo hiểm 100% giá trị cho đơn từ {formatPrice(99)}</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link to="/products">
                <Button type="primary" size="large" shape="round" className="vm-btn-primary px-8 font-semibold">
                  Khám phá bộ sưu tập Flagship
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. Weekly Best Selling Dark Gradient Section ==================== */}
      <section className="relative py-14 sm:py-16 lg:py-24 bg-[#0B0F29] text-white overflow-hidden">
        <img
          src="/assets/images/gradients/selling-gradient.png"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <img
          src="/assets/images/shapes/curve-pattern1.png"
          alt=""
          className="pointer-events-none absolute left-0 top-0 opacity-35"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Top doanh số tuần qua</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white mt-1">
                Top Sản Phẩm Bán Chạy Nhất Tuần
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mt-1 max-w-xl">
                Những thiết bị được giới sáng tạo nội dung, sinh viên và chuyên gia công nghệ đặt mua nhiều nhất tuần
                qua.
              </p>
            </div>
            <Link to="/products?sort=bestselling">
              <Button type="primary" size="large" shape="round" className="vm-btn-primary font-semibold">
                Xem bảng xếp hạng bán chạy
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {weeklyBest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. Official Brand Partner Spotlight ==================== */}
      <section className="relative py-14 sm:py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/50 overflow-hidden">
        <img
          src="/assets/images/shapes/spider-net.png"
          alt=""
          className="pointer-events-none absolute top-0 left-0 opacity-20 dark:opacity-10"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 xl:grid-cols-12 gap-10 items-center">
          <div className="xl:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              Gian hàng thương hiệu tiêu điểm
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading leading-snug text-slate-900 dark:text-white">
              Đối Tác Hệ Sinh Thái Uỷ Quyền Chính Thức
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              {featuredBrand.bio}
            </p>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <img src={featuredBrand.avatar} alt={featuredBrand.name} className="w-14 h-14 rounded-full flex-shrink-0" />
              <div className="min-w-0">
                <h4 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate">
                  {featuredBrand.name}
                </h4>
                <p className="text-xs text-slate-500">
                  Đối tác uỷ quyền từ {featuredBrand.memberSince} · {featuredBrand.totalSales.toLocaleString('vi-VN')}+ máy đã bàn giao
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link to={`/profile?brand=${featuredBrand.id}`}>
                <Button type="primary" size="large" shape="round" className="vm-btn-primary px-7 font-semibold">
                  Vào gian hàng chính hãng
                </Button>
              </Link>
              <Button
                size="large"
                shape="round"
                onClick={() => toggleFollowBrand(featuredBrand.id)}
                className="font-semibold"
              >
                {isFollowingFeatured ? '✓ Đang theo dõi' : '+ Theo dõi gian hàng'}
              </Button>
            </div>
          </div>

          <div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {brandSpotlightProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 7. Top Performance Metrics Section ==================== */}
      <section className="py-14 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {[
              { label: 'Khách hàng xác thực', count: '480.000+', sub: 'Trên toàn quốc & 42 quốc gia' },
              { label: 'Mã hàng chính hãng', count: '12.500+', sub: '100% xuất hoá đơn VAT đầy đủ' },
              { label: 'Giao đúng hẹn trong ngày', count: '99,4%', sub: 'Đóng gói chống sốc có bảo hiểm' },
              { label: 'Tổng tiền trợ giá thu cũ', count: '465 Tỷ+', sub: 'Hoàn tiền & Lên đời siêu tốc' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900 hover:border-indigo-500 transition"
              >
                <div className="text-3xl sm:text-4xl font-extrabold font-heading text-vm-gradient mb-2">
                  {stat.count}
                </div>
                <div className="font-bold text-slate-900 dark:text-white text-base">{stat.label}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.sub}</div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
              Vì sao chọn VoltMarket
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading leading-snug text-slate-900 dark:text-white">
              Chuẩn Mực Giao Nhận Phần Cứng &amp; Bảo Hành Tốc Độ Cao
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              Mỗi chiếc điện thoại, máy tính bảng và đồng hồ thông minh đều được kiểm tra đối chiếu mã IMEI/Serial tự
              động trước khi xuất kho kiểm soát nhiệt ẩm tiêu chuẩn của chúng tôi.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 text-sm font-semibold">
                <SafetyCertificateOutlined className="text-indigo-600 text-lg" /> Gói bảo vệ Care+ 24 tháng
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold">
                <SyncOutlined className="text-cyan-500 text-lg" /> Đổi trả dễ dàng 30 ngày
              </div>
            </div>
            <Link to="/register" className="inline-block pt-2">
              <Button type="primary" size="large" shape="round" className="vm-btn-primary px-8 font-semibold">
                Đăng ký tài khoản mua sắm
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== 8. VoltCare+ Protection Plans Section ==================== */}
      <section id="voltcare" className="py-14 sm:py-16 lg:py-24 bg-slate-950 text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Bảo hiểm thiết bị</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading mt-1">
                Các Gói Bảo Vệ VoltCare+ &amp; Đặc Quyền VIP
              </h2>
            </div>
            <div className="max-w-full overflow-x-auto">
              <Segmented
                options={[
                  { label: 'Trả theo tháng', value: 'monthly' },
                  { label: 'Trả theo năm (Tiết kiệm 25%)', value: 'yearly' },
                ]}
                value={billingCycle}
                onChange={setBillingCycle}
                size="large"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VOLTCARE_PLANS.map((plan) => {
              const isYearly = billingCycle === 'yearly';
              const priceVal = isYearly ? plan.yearlyPrice : plan.monthlyPrice;

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between border ${
                    plan.popular
                      ? 'bg-gradient-to-b from-indigo-950 to-slate-900 border-cyan-400 shadow-2xl'
                      : 'bg-slate-900/90 border-slate-800'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h4 className="font-heading font-bold text-lg sm:text-xl text-white">{plan.name}</h4>
                      {plan.popular && (
                        <span className="px-3 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[11px] font-extrabold flex-shrink-0">
                          KHUYÊN DÙNG
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mb-6">{plan.tagline}</p>

                    <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-slate-800">
                      <span className="text-3xl sm:text-4xl font-extrabold font-heading text-white">
                        {priceVal === 0 ? 'Miễn phí' : formatPrice(priceVal)}
                      </span>
                      {priceVal > 0 && (
                        <span className="text-xs text-slate-400">/{isYearly ? 'năm' : 'tháng'}</span>
                      )}
                    </div>

                    <ul className="space-y-3 text-sm text-slate-300 mb-8">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 leading-relaxed">
                          <CheckOutlined className="text-cyan-400 mt-1 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    size="large"
                    shape="round"
                    type={plan.popular ? 'primary' : 'default'}
                    className={plan.popular ? 'vm-btn-primary font-bold' : 'font-semibold'}
                    onClick={() =>
                      message.success(`Đã chọn ${plan.name}! Quyền lợi bảo vệ sẽ tự động áp dụng khi thanh toán.`)
                    }
                  >
                    {priceVal === 0 ? 'Đã bao gồm mặc định' : 'Kích hoạt gói bảo vệ'}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 9. Blog & Buying Guides Section ==================== */}
      <section className="py-14 sm:py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
                Chuyên trang VoltMarket Lab
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mt-1">
                Đánh Giá Thực Tế &amp; Cẩm Nang Chọn Mua
              </h2>
            </div>
            <Link to="/blog">
              <Button type="primary" shape="round" size="large" className="vm-btn-primary font-semibold">
                Xem tất cả bài viết
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <article
                key={post.id}
                className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:shadow-xl transition flex flex-col"
              >
                <Link to={`/blog-details?id=${post.id}`} className="overflow-hidden h-52 block">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-cyan-400 font-semibold">
                        {post.category}
                      </span>
                      <span>{post.date} · {post.readTime}</span>
                    </div>
                    <h5 className="font-heading font-bold text-lg leading-snug text-slate-900 dark:text-white mb-2 line-clamp-2">
                      <Link to={`/blog-details?id=${post.id}`} className="hover:text-indigo-600 transition">
                        {post.title}
                      </Link>
                    </h5>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 mb-4">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/blog-details?id=${post.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-cyan-400 hover:underline"
                  >
                    Đọc bài phân tích <ArrowRightOutlined />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 10. Trade-In, B2B & 24/7 Support ==================== */}
      <section className="py-14 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="relative overflow-hidden rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-lg">
              <img
                src="/assets/images/shapes/seller-bg.png"
                alt=""
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-25"
              />
              <div className="relative space-y-4 max-w-lg">
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase">
                  Trợ giá lên đời siêu tốc
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading leading-snug">
                  Thu Cũ Điện Thoại, Tablet, Đồng Hồ — Trợ Giá Tới {formatPrice(650)}
                </h3>
                <p className="text-white/85 text-sm leading-relaxed">
                  Gửi thông tin dòng máy hiện tại để nhận báo giá thu mua cố định trong 14 ngày, miễn phí nhân viên đến
                  thu máy tận nhà và trừ thẳng vào đơn nâng cấp thiết bị mới.
                </p>
                <Link to="/contact?topic=tradein" className="inline-block pt-2">
                  <Button size="large" shape="round" className="!bg-white !text-indigo-700 !border-none font-bold px-7">
                    Yêu cầu định giá thu cũ
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-cyan-600 to-teal-700 text-white shadow-lg">
              <img
                src="/assets/images/shapes/seller-bg-two.png"
                alt=""
                className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-25"
              />
              <div className="relative space-y-4 max-w-lg">
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase">
                  Giải pháp Doanh nghiệp &amp; Giáo dục
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-heading leading-snug">
                  Chiết Khấu Tới 18% Đơn Hàng B2B Laptop, iPad &amp; Quản Trị MDM
                </h3>
                <p className="text-white/85 text-sm leading-relaxed">
                  Trang bị cho đội ngũ kỹ sư, studio thiết kế hoặc trường học với dịch vụ cấu hình sẵn Apple Business
                  Manager, Windows Autopilot cùng hoá đơn VAT công nợ linh hoạt 30 ngày.
                </p>
                <Link to="/contact?topic=b2b" className="inline-block pt-2">
                  <Button size="large" shape="round" className="!bg-slate-950 !text-white !border-none font-bold px-7">
                    Yêu cầu báo giá B2B
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 sm:px-12 border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-vm-gradient text-white flex items-center justify-center text-2xl sm:text-3xl flex-shrink-0 shadow-md">
                <CustomerServiceOutlined />
              </div>
              <div>
                <h4 className="text-xl sm:text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                  Tổng Đài Kỹ Sư Phần Cứng &amp; Bảo Hành 24/7
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  Phân vân giữa chip M4 Pro hay Snapdragon X Elite cho công việc của bạn? Trò chuyện ngay với kỹ sư thực
                  chiến.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 w-full md:w-auto">
              <a href="mailto:hotro@voltmarket.vn">
                <Button size="large" shape="round" className="font-semibold">
                  hotro@voltmarket.vn
                </Button>
              </a>
              <Link to="/contact">
                <Button type="primary" size="large" shape="round" className="vm-btn-primary font-semibold">
                  Gửi yêu cầu tư vấn
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BrandStrip />
    </div>
  );
}
