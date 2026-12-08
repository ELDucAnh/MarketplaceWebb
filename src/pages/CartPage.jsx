import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Empty, Input, Tag } from 'antd';
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  DeleteOutlined,
  HeartFilled,
  HeartOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import CheckoutStepsBar from '../components/CheckoutStepsBar';
import BrandStrip from '../components/BrandStrip';
import { useStore } from '../context/StoreContext';

export default function CartPage() {
  const {
    enrichedCart,
    formatPrice,
    updateCartQty,
    removeFromCart,
    wishlist,
    toggleWishlist,
    subtotal,
    discountAmount,
    shippingCost,
    taxAmount,
    grandTotal,
    appliedCoupon,
    setAppliedCoupon,
    applyCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const navigate = useNavigate();

  return (
    <div>
      <CheckoutStepsBar currentStep={0} title="Giỏ hàng của bạn" subtitle="Kiểm tra thiết bị & cấu hình đã chọn" />

      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {enrichedCart.length === 0 ? (
            <div className="py-16 px-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <Empty description="Giỏ hàng của bạn hiện đang trống">
                <Link to="/products">
                  <Button type="primary" size="large" shape="round" className="vm-btn-primary font-semibold mt-2">
                    Khám phá danh mục sản phẩm
                  </Button>
                </Link>
              </Empty>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Cart Items (Mobile Stacked Cards + Desktop Table) */}
              <div className="lg:col-span-8 space-y-6">
                {/* Mobile Card Layout (< md) */}
                <div className="md:hidden space-y-4">
                  {enrichedCart.map((item) => {
                    const isLiked = wishlist.includes(item.productId);
                    return (
                      <div
                        key={item.cartKey}
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-xs"
                      >
                        <div className="flex gap-3.5">
                          <Link to={`/product/${item.productId}`} className="flex-shrink-0">
                            <img
                              src={item.product.image}
                              alt={item.product.title}
                              className="w-20 h-20 object-cover rounded-xl bg-slate-100 dark:bg-slate-800"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <Link
                              to={`/product/${item.productId}`}
                              className="font-heading font-bold text-sm text-slate-900 dark:text-white hover:text-indigo-600 line-clamp-2 leading-snug"
                            >
                              {item.product.title}
                            </Link>
                            <div className="text-xs text-slate-500 mt-1">
                              {item.variantLabel} · Màu: <strong>{item.color}</strong>
                            </div>
                            {item.carePlan && (
                              <Tag color="purple" className="!mt-1.5 !rounded-full text-[11px] font-semibold">
                                + VoltCare+ 2 năm ({formatPrice(item.carePlanPrice)})
                              </Tag>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                          <div className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.cartKey, item.qty - 1)}
                              className="w-8 h-8 font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.cartKey, item.qty + 1)}
                              className="w-8 h-8 font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
                            >
                              +
                            </button>
                          </div>

                          <div className="text-right">
                            <div className="font-heading font-extrabold text-base text-indigo-600 dark:text-cyan-400">
                              {formatPrice(item.lineTotal)}
                            </div>
                            <div className="flex items-center justify-end gap-3 mt-1 text-xs">
                              <button
                                type="button"
                                onClick={() => toggleWishlist(item.productId)}
                                className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 cursor-pointer"
                              >
                                {isLiked ? <HeartFilled className="!text-rose-500" /> : <HeartOutlined />}
                                <span>{isLiked ? 'Đã lưu' : 'Lưu'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.cartKey)}
                                className="flex items-center gap-1 text-rose-500 hover:underline cursor-pointer"
                              >
                                <DeleteOutlined /> Xoá
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Table Layout (md+) */}
                <div className="hidden md:block rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950 text-xs font-bold uppercase tracking-wider text-slate-500">
                          <th className="p-4 sm:p-5">Thiết bị &amp; Cấu hình</th>
                          <th className="p-4 sm:p-5">Số lượng</th>
                          <th className="p-4 sm:p-5">Đơn giá</th>
                          <th className="p-4 sm:p-5 text-right">Thành tiền</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {enrichedCart.map((item) => {
                          const isLiked = wishlist.includes(item.productId);
                          return (
                            <tr key={item.cartKey} className="align-middle">
                              <td className="p-4 sm:p-5">
                                <div className="flex items-center gap-4">
                                  <Link to={`/product/${item.productId}`} className="flex-shrink-0">
                                    <img
                                      src={item.product.image}
                                      alt={item.product.title}
                                      className="w-24 h-20 object-cover rounded-xl bg-slate-100 dark:bg-slate-800"
                                    />
                                  </Link>
                                  <div>
                                    <Link
                                      to={`/product/${item.productId}`}
                                      className="font-heading font-bold text-base text-slate-900 dark:text-white hover:text-indigo-600 line-clamp-1 leading-snug"
                                    >
                                      {item.product.title}
                                    </Link>
                                    <div className="text-xs text-slate-500 mt-0.5">
                                      {item.variantLabel} · Màu: <strong>{item.color}</strong>
                                    </div>
                                    {item.carePlan && (
                                      <Tag color="purple" className="!mt-1.5 !rounded-full text-[11px] font-semibold">
                                        + Gói bảo vệ VoltCare+ 2 năm ({formatPrice(item.carePlanPrice)})
                                      </Tag>
                                    )}
                                    <div className="flex items-center gap-4 mt-2.5 text-xs">
                                      <button
                                        type="button"
                                        onClick={() => toggleWishlist(item.productId)}
                                        className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 cursor-pointer"
                                      >
                                        {isLiked ? <HeartFilled className="!text-rose-500" /> : <HeartOutlined />}
                                        <span>{isLiked ? 'Đã yêu thích' : 'Lưu lại'}</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => removeFromCart(item.cartKey)}
                                        className="flex items-center gap-1 text-rose-500 hover:underline cursor-pointer"
                                      >
                                        <DeleteOutlined /> Xoá bỏ
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </td>

                              <td className="p-4 sm:p-5">
                                <div className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(item.cartKey, item.qty - 1)}
                                    className="w-8 h-8 font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
                                  >
                                    −
                                  </button>
                                  <span className="w-8 text-center text-sm font-bold">{item.qty}</span>
                                  <button
                                    type="button"
                                    onClick={() => updateCartQty(item.cartKey, item.qty + 1)}
                                    className="w-8 h-8 font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 cursor-pointer"
                                  >
                                    +
                                  </button>
                                </div>
                              </td>

                              <td className="p-4 sm:p-5 font-semibold text-sm whitespace-nowrap">
                                {formatPrice(item.effectiveUnit)}
                              </td>

                              <td className="p-4 sm:p-5 text-right font-heading font-extrabold text-base text-slate-900 dark:text-white whitespace-nowrap">
                                {formatPrice(item.lineTotal)}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Bottom Action Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Link to="/products">
                    <Button size="large" shape="round" icon={<ArrowLeftOutlined />} className="w-full sm:w-auto">
                      Tiếp tục mua sắm
                    </Button>
                  </Link>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Input
                      size="large"
                      placeholder="Mã giảm giá (VD: VOLT10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      onPressEnter={() => {
                        if (applyCoupon(couponInput)) setCouponInput('');
                      }}
                      className="flex-1 sm:!w-56 !rounded-full"
                    />
                    <Button
                      size="large"
                      shape="round"
                      onClick={() => {
                        if (applyCoupon(couponInput)) setCouponInput('');
                      }}
                    >
                      Áp dụng
                    </Button>
                  </div>
                </div>
              </div>

              {/* Order Summary Card */}
              <div className="lg:col-span-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900 p-6 space-y-4">
                <h4 className="font-heading font-bold text-xl text-slate-900 dark:text-white">Tóm tắt đơn hàng</h4>

                <div className="space-y-2.5 text-sm pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Tạm tính sản phẩm</span>
                    <span className="font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between gap-2 text-emerald-600 font-semibold">
                      <span>
                        Mã ưu đãi ({appliedCoupon?.code}){' '}
                        <button
                          type="button"
                          onClick={() => setAppliedCoupon(null)}
                          className="text-xs underline ml-1 cursor-pointer"
                        >
                          gỡ bỏ
                        </button>
                      </span>
                      <span>−{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Vận chuyển nhanh bảo hiểm</span>
                    <span className="font-semibold text-emerald-600">
                      {shippingCost === 0 ? 'MIỄN PHÍ' : formatPrice(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-slate-500">Thuế GTGT tạm tính (6%)</span>
                    <span className="font-semibold">{formatPrice(taxAmount)}</span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-2 pt-1">
                  <span className="font-heading font-bold text-lg">Tổng thanh toán</span>
                  <span className="font-heading font-extrabold text-xl sm:text-2xl text-indigo-600 dark:text-cyan-400">
                    {formatPrice(grandTotal)}
                  </span>
                </div>

                <Button
                  type="primary"
                  size="large"
                  shape="round"
                  block
                  className="vm-btn-primary font-bold !h-12"
                  onClick={() => navigate('/cart-personal')}
                >
                  Tiến hành nhập địa chỉ giao <ArrowRightOutlined />
                </Button>

                <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5 pt-2 text-center">
                  <SafetyCertificateOutlined className="text-emerald-500 flex-shrink-0" />
                  <span>Mã hoá SSL 256-Bit · Cam kết nguyên seal nhà máy</span>
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <BrandStrip />
    </div>
  );
}
