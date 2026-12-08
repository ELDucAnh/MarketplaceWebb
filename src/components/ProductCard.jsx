import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Rate, Tooltip, Modal, Tag, Button } from 'antd';
import {
  HeartOutlined,
  HeartFilled,
  ShoppingCartOutlined,
  EyeOutlined,
  SwapOutlined,
  CheckCircleFilled,
} from '@ant-design/icons';
import { useStore } from '../context/StoreContext';
import { getCategoryShortName } from '../data/electronicsData';

export default function ProductCard({ product, viewMode = 'grid' }) {
  const { formatPrice, addToCart, wishlist, toggleWishlist, compareIds, toggleCompare } = useStore();
  const [quickOpen, setQuickOpen] = useState(false);

  const isLiked = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const categoryLabel = getCategoryShortName(product.category);

  if (viewMode === 'list') {
    return (
      <>
        <div className="vm-product-card group flex flex-col md:flex-row gap-5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-4 shadow-sm hover:shadow-xl transition-all">
          <div className="relative w-full md:w-72 h-52 flex-shrink-0 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
            <Link to={`/product/${product.id}`} className="block w-full h-full">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
            {product.discountBadge && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide text-white bg-vm-gradient shadow">
                {product.discountBadge}
              </span>
            )}
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 dark:bg-slate-900/90 flex items-center justify-center shadow hover:scale-110 transition cursor-pointer"
              aria-label="Lưu vào yêu thích"
            >
              {isLiked ? (
                <HeartFilled className="!text-rose-500 text-base" />
              ) : (
                <HeartOutlined className="text-slate-600 dark:text-slate-300 text-base" />
              )}
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <Tag color="purple" className="!m-0 !rounded-full !px-2.5 !text-xs font-semibold">
                  {categoryLabel}
                </Tag>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                  <CheckCircleFilled /> {product.stockStatus}
                </span>
              </div>

              <Link
                to={`/product/${product.id}`}
                className="block text-lg font-bold font-heading text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-cyan-400 transition line-clamp-1 leading-snug"
              >
                {product.title}
              </Link>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                {product.subtitle}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {product.tags?.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Phân phối:{' '}
                  <Link
                    to={`/profile?brand=${product.brandId}`}
                    className="font-semibold text-slate-800 dark:text-slate-200 hover:underline"
                  >
                    {product.brand} Chính hãng
                  </Link>{' '}
                  · Đã bán {product.salesCount.toLocaleString('vi-VN')}
                </div>
                <div className="flex items-center gap-2">
                  <Rate disabled allowHalf defaultValue={product.rating} className="!text-xs" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {product.rating} ({product.reviewsCount})
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
                <div className="text-left sm:text-right">
                  <div className="text-lg sm:text-xl font-extrabold font-heading text-slate-900 dark:text-white">
                    {formatPrice(product.price)}
                  </div>
                  {product.prevPrice > product.price && (
                    <div className="text-xs text-slate-400 line-through">{formatPrice(product.prevPrice)}</div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <Tooltip title="Xem nhanh thông số">
                    <Button shape="circle" icon={<EyeOutlined />} onClick={() => setQuickOpen(true)} />
                  </Tooltip>
                  <Tooltip title={isCompared ? 'Bỏ khỏi so sánh' : 'So sánh cấu hình'}>
                    <Button
                      shape="circle"
                      type={isCompared ? 'primary' : 'default'}
                      icon={<SwapOutlined />}
                      onClick={() => toggleCompare(product.id)}
                    />
                  </Tooltip>
                  <Button
                    type="primary"
                    shape="round"
                    icon={<ShoppingCartOutlined />}
                    className="vm-btn-primary font-semibold"
                    onClick={() => addToCart(product)}
                  >
                    Thêm vào giỏ
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <QuickViewModal product={product} open={quickOpen} onClose={() => setQuickOpen(false)} />
      </>
    );
  }

  return (
    <>
      <div className="vm-product-card group h-full flex flex-col rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 p-3.5 shadow-sm hover:shadow-xl transition-all">
        {/* Product Thumbnail */}
        <div className="relative h-48 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>

          {product.discountBadge && (
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide text-white bg-vm-gradient shadow">
              {product.discountBadge}
            </span>
          )}

          {/* Wishlist & Quick actions (visible on touch screens, hover reveal on lg+) */}
          <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className="w-8 h-8 rounded-full bg-white/95 dark:bg-slate-900/90 flex items-center justify-center shadow hover:scale-110 transition cursor-pointer"
              aria-label="Thêm vào yêu thích"
            >
              {isLiked ? (
                <HeartFilled className="!text-rose-500 text-sm" />
              ) : (
                <HeartOutlined className="text-slate-600 dark:text-slate-300 text-sm" />
              )}
            </button>
            <Tooltip title="Xem nhanh cấu hình" placement="left">
              <button
                type="button"
                onClick={() => setQuickOpen(true)}
                className="w-8 h-8 rounded-full bg-white/95 dark:bg-slate-900/90 flex items-center justify-center shadow opacity-100 lg:opacity-0 lg:group-hover:opacity-100 hover:scale-110 transition cursor-pointer"
                aria-label="Xem nhanh"
              >
                <EyeOutlined className="text-slate-700 dark:text-slate-200 text-sm" />
              </button>
            </Tooltip>
            <Tooltip title={isCompared ? 'Đang trong khay so sánh' : 'So sánh cấu hình'} placement="left">
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className={`w-8 h-8 rounded-full flex items-center justify-center shadow transition cursor-pointer ${
                  isCompared
                    ? 'bg-indigo-600 text-white opacity-100'
                    : 'bg-white/95 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 opacity-100 lg:opacity-0 lg:group-hover:opacity-100'
                }`}
                aria-label="So sánh thông số"
              >
                <SwapOutlined className="text-sm" />
              </button>
            </Tooltip>
          </div>
        </div>

        {/* Product Content */}
        <div className="flex-1 flex flex-col justify-between pt-3.5 px-1">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                {categoryLabel}
              </span>
              <div className="flex items-center gap-1">
                {product.colors?.slice(0, 3).map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    className="w-3 h-3 rounded-full border border-slate-300 dark:border-slate-600 inline-block"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            <h6 className="font-heading font-bold text-[15.5px] leading-snug text-slate-900 dark:text-white mb-2 line-clamp-2 min-h-[44px]">
              <Link to={`/product/${product.id}`} className="hover:text-indigo-600 dark:hover:text-cyan-400 transition">
                {product.title}
              </Link>
            </h6>

            {/* Brand & Price */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Hãng:{' '}
                <Link
                  to={`/profile?brand=${product.brandId}`}
                  className="font-semibold text-slate-700 dark:text-slate-200 hover:text-indigo-600 hover:underline"
                >
                  {product.brand}
                </Link>
              </span>
              <div className="text-right flex-shrink-0">
                <div className="text-[15px] font-extrabold font-heading text-slate-900 dark:text-white leading-tight">
                  {formatPrice(product.price)}
                </div>
                {product.prevPrice > product.price && (
                  <div className="text-[11px] text-slate-400 line-through">{formatPrice(product.prevPrice)}</div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Sales + Rating + Action Buttons */}
          <div className="flex items-center justify-between gap-2 pt-3">
            <div className="min-w-0">
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5 truncate">
                Đã bán {product.salesCount.toLocaleString('vi-VN')}
              </div>
              <div className="flex items-center gap-1">
                <Rate disabled allowHalf defaultValue={product.rating} className="!text-[11px]" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  ({product.reviewsCount})
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-shrink-0">
              <Tooltip title="Thêm vào giỏ hàng">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="w-9 h-9 rounded-full border border-slate-200 dark:border-slate-700 hover:border-transparent hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 flex items-center justify-center transition cursor-pointer"
                  aria-label="Thêm vào giỏ hàng"
                >
                  <ShoppingCartOutlined />
                </button>
              </Tooltip>
              <Link
                to={`/product/${product.id}`}
                className="inline-flex items-center justify-center px-3.5 h-9 rounded-full text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-cyan-400 transition"
              >
                Chi tiết
              </Link>
            </div>
          </div>
        </div>
      </div>

      <QuickViewModal product={product} open={quickOpen} onClose={() => setQuickOpen(false)} />
    </>
  );
}

function QuickViewModal({ product, open, onClose }) {
  const { formatPrice, addToCart } = useStore();
  if (!open) return null;

  return (
    <Modal open={open} onCancel={onClose} footer={null} width={760} centered title={null}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
          <img src={product.image} alt={product.title} className="w-full h-64 sm:h-72 object-cover" />
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <Tag color="geekblue" className="!rounded-full uppercase font-semibold mb-2">
              {product.brand} · {product.sku}
            </Tag>
            <h4 className="text-lg sm:text-xl font-bold font-heading text-slate-900 dark:text-white leading-snug">
              {product.title}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{product.subtitle}</p>

            <div className="flex flex-wrap items-baseline gap-2.5 my-4">
              <span className="text-xl sm:text-2xl font-extrabold font-heading text-indigo-600 dark:text-cyan-400">
                {formatPrice(product.price)}
              </span>
              {product.prevPrice > product.price && (
                <span className="text-sm text-slate-400 line-through">{formatPrice(product.prevPrice)}</span>
              )}
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                {product.stockStatus}
              </span>
            </div>

            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 mb-5">
              {product.highlights?.slice(0, 4).map((h) => (
                <li key={h} className="flex items-start gap-2 leading-relaxed">
                  <CheckCircleFilled className="!text-indigo-500 mt-1 flex-shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="primary"
              shape="round"
              size="large"
              icon={<ShoppingCartOutlined />}
              className="vm-btn-primary flex-1 font-semibold"
              onClick={() => {
                addToCart(product);
                onClose();
              }}
            >
              Thêm vào giỏ
            </Button>
            <Link to={`/product/${product.id}`} onClick={onClose}>
              <Button shape="round" size="large">
                Cấu hình chi tiết
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Modal>
  );
}
