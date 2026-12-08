import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button, Rate, Tabs, Tag } from 'antd';
import { CheckCircleFilled, SafetyCertificateOutlined } from '@ant-design/icons';
import { BRAND_PARTNERS, TESTIMONIALS } from '../data/electronicsData';
import ProductCard from '../components/ProductCard';
import BrandStrip from '../components/BrandStrip';
import { useStore } from '../context/StoreContext';

export default function BrandProfilePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const brandId = searchParams.get('brand') || 'apple';
  const brand = BRAND_PARTNERS.find((b) => b.id === brandId) || BRAND_PARTNERS[0];
  const { products, followedBrands, toggleFollowBrand } = useStore();

  const isFollowing = followedBrands.includes(brand.id);
  const storeProducts = products.filter((p) => p.brandId === brand.id);

  return (
    <div>
      {/* ==================== Official Brand Header ==================== */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-10 sm:pt-12 pb-8">
        <img
          src="/assets/images/gradients/selling-gradient.png"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-50"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Brand Switcher Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1">Chuyển gian hàng:</span>
            {BRAND_PARTNERS.map((bp) => (
              <button
                key={bp.id}
                type="button"
                onClick={() => setSearchParams({ brand: bp.id })}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  bp.id === brand.id
                    ? 'bg-cyan-400 text-slate-950'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {bp.shortName}
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4 sm:gap-5">
              <img
                src={brand.avatar}
                alt={brand.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl ring-4 ring-white/20 flex-shrink-0"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">{brand.name}</h1>
                  <Tag color="cyan" className="!m-0 !rounded-full font-bold">
                    <CheckCircleFilled /> Đối tác chính thức
                  </Tag>
                </div>
                <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">{brand.headline}</p>
                <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-slate-300 mt-2.5">
                  <span>📍 {brand.country}</span>
                  <span>🗓 Uỷ quyền từ {brand.memberSince}</span>
                  <span>📦 Đã giao {brand.totalSales.toLocaleString('vi-VN')}+ thiết bị</span>
                  <span>👥 {(brand.followers + (isFollowing ? 1 : 0)).toLocaleString('vi-VN')} người theo dõi</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <div className="text-left sm:text-right">
                <Rate disabled allowHalf value={brand.rating} className="!text-xs" />
                <div className="text-xs text-slate-300">
                  {brand.rating} / 5.0 ({brand.reviews.toLocaleString('vi-VN')} đánh giá)
                </div>
              </div>
              <Button
                type="primary"
                size="large"
                shape="round"
                onClick={() => toggleFollowBrand(brand.id)}
                className="vm-btn-primary font-bold px-6 sm:px-7"
              >
                {isFollowing ? '✓ Đang theo dõi' : '+ Theo dõi'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== Storefront Content Tabs ==================== */}
      <section className="py-10 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Tabs
            defaultActiveKey="catalog"
            size="large"
            items={[
              {
                key: 'catalog',
                label: `Sản phẩm chính hãng (${storeProducts.length})`,
                children: (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                    {storeProducts.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                ),
              },
              {
                key: 'about',
                label: 'Chứng nhận uỷ quyền & Chính sách bảo hành',
                children: (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
                    <div className="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-4">
                      <h3 className="font-heading font-bold text-xl sm:text-2xl">
                        Giới thiệu gian hàng {brand.name} tại VoltMarket
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{brand.bio}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                        {brand.badges.map((b) => (
                          <div
                            key={b}
                            className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-3 font-semibold text-sm"
                          >
                            <SafetyCertificateOutlined className="text-indigo-600 text-xl flex-shrink-0" />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="lg:col-span-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3 text-sm">
                      <h4 className="font-heading font-bold text-lg">Chỉ số cam kết dịch vụ (SLA)</h4>
                      <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-800">
                        <span className="text-slate-500">Tốc độ xuất kho</span>
                        <span className="font-bold text-emerald-600">Trong ngày (&lt; 4 giờ)</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-slate-200 dark:border-slate-800">
                        <span className="text-slate-500">Tỷ lệ Serial chính hãng</span>
                        <span className="font-bold">100% Đã xác thực</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-slate-500">Thời hạn đổi mới</span>
                        <span className="font-bold">30 Ngày miễn phí</span>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                key: 'reviews',
                label: `Phản hồi khách mua (${TESTIMONIALS.length})`,
                children: (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                    {TESTIMONIALS.map((t) => (
                      <div
                        key={t.id}
                        className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
                      >
                        <Rate disabled defaultValue={t.rating} className="!text-xs" />
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">“{t.quote}”</p>
                        <div className="text-xs font-bold text-slate-900 dark:text-white pt-2">— {t.displayName}</div>
                      </div>
                    ))}
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      <BrandStrip />
    </div>
  );
}
