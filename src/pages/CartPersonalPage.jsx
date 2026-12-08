import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Checkbox, Empty, Form, Input, Select, message } from 'antd';
import { ArrowLeftOutlined, ArrowRightOutlined } from '@ant-design/icons';
import CheckoutStepsBar from '../components/CheckoutStepsBar';
import BrandStrip from '../components/BrandStrip';
import { useStore } from '../context/StoreContext';

export default function CartPersonalPage() {
  const {
    checkoutInfo,
    setCheckoutInfo,
    enrichedCart,
    subtotal,
    discountAmount,
    shippingCost,
    taxAmount,
    grandTotal,
    formatPrice,
  } = useStore();
  const navigate = useNavigate();

  const onFinish = (values) => {
    setCheckoutInfo((prev) => ({ ...prev, ...values }));
    message.success('Đã lưu địa chỉ nhận hàng!');
    navigate('/cart-payment');
  };

  return (
    <div>
      <CheckoutStepsBar
        currentStep={1}
        title="Thông tin Người nhận & Giao hàng"
        subtitle="Vận chuyển hoả tốc có bảo hiểm toàn phần"
      />

      <section className="py-10 lg:py-16">
        {enrichedCart.length === 0 ? (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center py-12 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs space-y-5">
            <Empty description="Giỏ hàng của bạn đang trống. Hãy chọn thiết bị trước khi điền thông tin giao hàng." />
            <Link to="/products" className="inline-block">
              <Button type="primary" size="large" shape="round" className="vm-btn-primary font-semibold">
                Khám phá sản phẩm
              </Button>
            </Link>
          </div>
        ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-xs">
            <h4 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white mb-6">
              Địa chỉ nhận hàng &amp; Liên hệ
            </h4>

            <Form
              layout="vertical"
              initialValues={{ ...checkoutInfo, agreeTerms: true }}
              onValuesChange={(_, allValues) => setCheckoutInfo((prev) => ({ ...prev, ...allValues }))}
              onFinish={onFinish}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Form.Item name="lastName" label="Họ và tên đệm" rules={[{ required: true, message: 'Vui lòng nhập họ' }]}>
                  <Input size="large" placeholder="VD: Nguyễn" />
                </Form.Item>
                <Form.Item name="firstName" label="Tên người nhận" rules={[{ required: true, message: 'Vui lòng nhập tên' }]}>
                  <Input size="large" placeholder="VD: Minh Quân" />
                </Form.Item>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Form.Item
                  name="email"
                  label="Địa chỉ Email (Nhận hoá đơn VAT & chứng nhận Serial)"
                  rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ' }]}
                >
                  <Input size="large" placeholder="ban@congty.vn" />
                </Form.Item>
                <Form.Item
                  name="phone"
                  label="Số điện thoại di động (Nhận SMS hành trình đơn)"
                  rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
                >
                  <Input size="large" placeholder="0909 000 000" />
                </Form.Item>
              </div>

              <Form.Item
                name="address"
                label="Địa chỉ chi tiết (Số nhà, tên đường, toà nhà)"
                rules={[{ required: true, message: 'Vui lòng nhập địa chỉ nhận hàng' }]}
              >
                <Input size="large" placeholder="VD: Tầng 12, Toà nhà Saigon Centre, 65 Lê Lợi" />
              </Form.Item>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Form.Item name="city" label="Tỉnh / Thành phố" rules={[{ required: true, message: 'Nhập Tỉnh/TP' }]}>
                  <Input size="large" placeholder="TP. Hồ Chí Minh" />
                </Form.Item>
                <Form.Item name="state" label="Quận / Huyện" rules={[{ required: true, message: 'Nhập Quận/Huyện' }]}>
                  <Input size="large" placeholder="Quận 1" />
                </Form.Item>
                <Form.Item name="zip" label="Mã bưu chính" rules={[{ required: true, message: 'Nhập mã bưu chính' }]}>
                  <Input size="large" placeholder="700000" />
                </Form.Item>
              </div>

              <Form.Item name="country" label="Quốc gia / Khu vực" rules={[{ required: true }]}>
                <Select
                  size="large"
                  options={[
                    { value: 'Việt Nam', label: 'Việt Nam' },
                    { value: 'Singapore', label: 'Singapore' },
                    { value: 'Nhật Bản', label: 'Nhật Bản' },
                    { value: 'Hàn Quốc', label: 'Hàn Quốc' },
                    { value: 'Úc', label: 'Úc (Australia)' },
                    { value: 'Hoa Kỳ', label: 'Hoa Kỳ (United States)' },
                  ]}
                />
              </Form.Item>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">
                  Chọn phương thức vận chuyển
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      id: 'express',
                      title: 'Chuyển phát nhanh bảo hiểm (1–2 ngày)',
                      sub: `MIỄN PHÍ cho đơn từ ${formatPrice(99)} · Đồng kiểm nguyên seal`,
                      highlight: true,
                    },
                    {
                      id: 'same-day',
                      title: 'Giao hoả tốc nội thành 2 giờ',
                      sub: `+${formatPrice(19)} · Nhận hàng trước 20:00 hôm nay`,
                      highlight: false,
                    },
                  ].map((opt) => {
                    const active = (checkoutInfo.shippingMethod || 'express') === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCheckoutInfo((prev) => ({ ...prev, shippingMethod: opt.id }))}
                        className={`text-left p-4 rounded-2xl border-2 transition cursor-pointer ${
                          active
                            ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30'
                            : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 hover:border-slate-300'
                        }`}
                      >
                        <div className="font-bold text-sm text-slate-900 dark:text-white">{opt.title}</div>
                        <div
                          className={`text-xs mt-1 ${
                            opt.highlight ? 'text-emerald-600 font-semibold' : 'text-slate-500'
                          }`}
                        >
                          {opt.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Form.Item name="notes" label="Ghi chú giao hàng (Không bắt buộc)">
                <Input.TextArea rows={2} placeholder="Mã cổng, hướng dẫn gửi lễ tân, khung giờ nhận hàng..." />
              </Form.Item>

              <Form.Item
                name="agreeTerms"
                valuePropName="checked"
                rules={[
                  {
                    validator: (_, val) =>
                      val
                        ? Promise.resolve()
                        : Promise.reject(new Error('Vui lòng đồng ý với Điều khoản & Chính sách bảo hành')),
                  },
                ]}
              >
                <Checkbox>
                  Tôi đồng ý với Điều khoản mua bán, Chính sách đổi trả 30 ngày và Cam kết xác thực Serial của VoltMarket.
                </Checkbox>
              </Form.Item>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-4">
                <Link to="/cart">
                  <Button size="large" shape="round" icon={<ArrowLeftOutlined />} className="w-full sm:w-auto">
                    Quay lại giỏ hàng
                  </Button>
                </Link>
                <Button
                  htmlType="submit"
                  type="primary"
                  size="large"
                  shape="round"
                  className="vm-btn-primary font-bold px-8 w-full sm:w-auto !h-12"
                >
                  Tiếp tục thanh toán <ArrowRightOutlined />
                </Button>
              </div>
            </Form>
          </div>

          {/* Right Order Summary */}
          <div className="lg:col-span-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-6 space-y-4">
            <h5 className="font-heading font-bold text-lg">Sản phẩm trong kiện hàng ({enrichedCart.length})</h5>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {enrichedCart.map((it) => (
                <div key={it.cartKey} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img src={it.product.image} alt="" className="w-12 h-10 object-cover rounded-lg flex-shrink-0" />
                    <div className="truncate">
                      <div className="font-bold text-slate-800 dark:text-white truncate">{it.product.title}</div>
                      <div className="text-slate-500">SL: {it.qty} · {it.variantLabel}</div>
                    </div>
                  </div>
                  <span className="font-bold flex-shrink-0">{formatPrice(it.lineTotal)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Tạm tính</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between gap-2 text-emerald-600 font-semibold">
                  <span>Giảm giá mã ưu đãi</span>
                  <span>−{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Phí vận chuyển</span>
                <span className="font-semibold">{shippingCost === 0 ? 'MIỄN PHÍ' : formatPrice(shippingCost)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Thuế GTGT</span>
                <span className="font-semibold">{formatPrice(taxAmount)}</span>
              </div>
              <div className="flex justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800 text-lg font-extrabold font-heading">
                <span>Tổng cộng</span>
                <span className="text-indigo-600 dark:text-cyan-400">{formatPrice(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>
        )}
      </section>

      <BrandStrip />
    </div>
  );
}
