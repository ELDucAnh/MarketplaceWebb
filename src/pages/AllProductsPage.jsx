import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Button,
  Checkbox,
  Drawer,
  Empty,
  Input,
  Pagination,
  Radio,
  Slider,
  Tag,
} from 'antd';
import {
  AppstoreOutlined,
  BarsOutlined,
  FilterOutlined,
  SearchOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { CATEGORIES, BRAND_PARTNERS, getCategoryName } from '../data/electronicsData';
import ProductCard from '../components/ProductCard';
import BrandStrip from '../components/BrandStrip';
import { useStore } from '../context/StoreContext';

export default function AllProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, formatPrice } = useStore();

  const maxCatalogPrice = useMemo(
    () => Math.max(2500, Math.ceil(Math.max(...products.map((p) => Number(p.price) || 0), 2500) / 100) * 100),
    [products]
  );

  const [keyword, setKeyword] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState([0, maxCatalogPrice]);
  const [minRating, setMinRating] = useState(0);
  const [onlyFlash, setOnlyFlash] = useState(searchParams.get('filter') === 'flash');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'featured');
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const pageSize = 9;

  useEffect(() => {
    setPriceRange((prev) => [prev[0], Math.max(prev[1], maxCatalogPrice)]);
  }, [maxCatalogPrice]);

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    const fl = searchParams.get('filter');
    const sort = searchParams.get('sort');
    setKeyword(q ?? '');
    setSelectedCategory(cat ?? 'all');
    setOnlyFlash(fl === 'flash');
    if (sort) setSortBy(sort);
    setPage(1);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (keyword.trim()) {
      const q = keyword.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (selectedBrands.length > 0) {
      list = list.filter((p) => selectedBrands.includes(p.brandId));
    }
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating);
    }
    if (onlyFlash) {
      list = list.filter((p) => p.flashDeal);
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    else if (sortBy === 'bestselling') list.sort((a, b) => b.salesCount - a.salesCount);
    else list.sort((a, b) => Number(b.featured) - Number(a.featured));

    return list;
  }, [products, selectedCategory, keyword, selectedBrands, priceRange, minRating, onlyFlash, sortBy]);

  const pagedProducts = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, page]);

  const resetAllFilters = () => {
    setKeyword('');
    setSelectedCategory('all');
    setSelectedBrands([]);
    setPriceRange([0, maxCatalogPrice]);
    setMinRating(0);
    setOnlyFlash(false);
    setSortBy('featured');
    setPage(1);
    setSearchParams({});
  };

  const renderSidebarContent = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
        <h5 className="font-heading font-bold text-base">Bộ lọc thiết bị</h5>
        <button
          type="button"
          onClick={resetAllFilters}
          className="text-xs font-semibold text-indigo-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
        >
          <ReloadOutlined /> Đặt lại
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h6 className="font-heading font-bold text-sm mb-3 text-slate-900 dark:text-white">Danh mục</h6>
        <ul className="space-y-1.5 text-sm">
          <li>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setPage(1);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-indigo-600 text-white font-semibold'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <span>Tất cả thiết bị</span>
              <span className="text-xs opacity-80">{products.length}</span>
            </button>
          </li>
          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setPage(1);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-xs opacity-80">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Official Brand Filter */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
        <h6 className="font-heading font-bold text-sm mb-3 text-slate-900 dark:text-white">Thương hiệu chính hãng</h6>
        <Checkbox.Group
          value={selectedBrands}
          onChange={(vals) => {
            setSelectedBrands(vals);
            setPage(1);
          }}
          className="flex flex-col gap-2"
        >
          {BRAND_PARTNERS.map((b) => (
            <Checkbox key={b.id} value={b.id}>
              <span className="text-sm">{b.shortName}</span>
            </Checkbox>
          ))}
        </Checkbox.Group>
      </div>

      {/* Price Range Slider */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="mb-2">
          <h6 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Khoảng giá</h6>
          <div className="text-xs font-bold text-indigo-600 dark:text-cyan-400 mt-1">
            {formatPrice(priceRange[0])} – {formatPrice(priceRange[1])}
          </div>
        </div>
        <Slider
          range
          min={0}
          max={maxCatalogPrice}
          step={50}
          value={priceRange}
          tooltip={{ formatter: (val) => formatPrice(val) }}
          onChange={(val) => {
            setPriceRange(val);
            setPage(1);
          }}
        />
      </div>

      {/* Flash Deals Toggle */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
        <Checkbox
          checked={onlyFlash}
          onChange={(e) => {
            setOnlyFlash(e.target.checked);
            setPage(1);
          }}
        >
          <span className="text-sm font-semibold">⚡ Chỉ hiện ưu đãi Flash Sale</span>
        </Checkbox>
      </div>

      {/* Rating Filter */}
      <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
        <h6 className="font-heading font-bold text-sm mb-3 text-slate-900 dark:text-white">Đánh giá tối thiểu</h6>
        <Radio.Group
          value={minRating}
          onChange={(e) => {
            setMinRating(e.target.value);
            setPage(1);
          }}
          className="flex flex-col gap-2 text-sm"
        >
          <Radio value={0}>Mọi mức đánh giá</Radio>
          <Radio value={4.9}>Từ 4.9 ★ trở lên (Hàng đầu)</Radio>
          <Radio value={4.8}>Từ 4.8 ★ trở lên</Radio>
        </Radio.Group>
      </div>
    </div>
  );

  return (
    <div>
      {/* ==================== Catalog Hero & Search ==================== */}
      <section className="relative overflow-hidden py-12 sm:py-14 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <img
          src="/assets/images/gradients/breadcrumb-gradient-bg.png"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-70 dark:opacity-25"
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading leading-snug text-slate-900 dark:text-white">
            Danh Mục Thiết Bị Công Nghệ Uỷ Quyền
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Lọc nhanh điện thoại 5G, máy tính bảng OLED, đồng hồ thông minh GPS, laptop, âm thanh và thiết bị sáng tạo —
            tất cả đều sẵn hàng giao ngay có bảo hiểm.
          </p>

          <div className="max-w-xl mx-auto pt-1">
            <Input
              size="large"
              allowClear
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setPage(1);
              }}
              prefix={<SearchOutlined className="text-slate-400" />}
              placeholder="Tìm theo tên máy, chip xử lý, camera hoặc tính năng..."
              className="!rounded-full shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* ==================== Filter & Product Grid Section ==================== */}
      <section className="py-10 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Top Sort & View Mode Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex lg:hidden">
                <Button
                  shape="round"
                  icon={<FilterOutlined />}
                  onClick={() => setMobileFilterOpen(true)}
                >
                  Bộ lọc
                </Button>
              </span>
              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                Hiển thị <strong className="text-slate-900 dark:text-white">{filteredProducts.length}</strong> sản phẩm chính hãng
              </span>
              {selectedCategory !== 'all' && (
                <Tag
                  closable
                  color="purple"
                  onClose={(e) => {
                    e.preventDefault();
                    setSelectedCategory('all');
                    const next = new URLSearchParams(searchParams);
                    next.delete('category');
                    setSearchParams(next);
                  }}
                  className="!m-0 !rounded-full font-semibold"
                >
                  {getCategoryName(selectedCategory)}
                </Tag>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'featured', label: 'Nổi bật nhất' },
                { id: 'bestselling', label: 'Bán chạy' },
                { id: 'rating', label: 'Đánh giá cao' },
                { id: 'price-asc', label: 'Giá: Thấp → Cao' },
                { id: 'price-desc', label: 'Giá: Cao → Thấp' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSortBy(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    sortBy === tab.id
                      ? 'bg-vm-gradient text-white shadow'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              <div className="hidden sm:flex items-center gap-1.5 ml-1 pl-3 border-l border-slate-200 dark:border-slate-700">
                <Button
                  type={viewMode === 'grid' ? 'primary' : 'default'}
                  shape="circle"
                  icon={<AppstoreOutlined />}
                  onClick={() => setViewMode('grid')}
                  aria-label="Chế độ lưới"
                />
                <Button
                  type={viewMode === 'list' ? 'primary' : 'default'}
                  shape="circle"
                  icon={<BarsOutlined />}
                  onClick={() => setViewMode('list')}
                  aria-label="Chế độ danh sách"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Sidebar */}
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
                {renderSidebarContent()}
              </div>
            </aside>

            {/* Product Grid / List */}
            <div className="lg:col-span-9">
              {pagedProducts.length === 0 ? (
                <div className="py-16 bg-slate-50 dark:bg-slate-900 rounded-2xl px-4">
                  <Empty description="Không tìm thấy thiết bị nào khớp với điều kiện lọc hiện tại">
                    <Button type="primary" shape="round" className="vm-btn-primary" onClick={resetAllFilters}>
                      Xoá tất cả bộ lọc
                    </Button>
                  </Empty>
                </div>
              ) : viewMode === 'list' ? (
                <div className="space-y-4">
                  {pagedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} viewMode="list" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {pagedProducts.map((p) => (
                    <ProductCard key={p.id} product={p} viewMode="grid" />
                  ))}
                </div>
              )}

              {filteredProducts.length > pageSize && (
                <div className="mt-10 flex justify-center">
                  <Pagination
                    current={page}
                    pageSize={pageSize}
                    total={filteredProducts.length}
                    onChange={setPage}
                    showSizeChanger={false}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Drawer
        title="Bộ lọc sản phẩm"
        placement="left"
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        width={300}
      >
        {renderSidebarContent()}
      </Drawer>

      <BrandStrip />
    </div>
  );
}
