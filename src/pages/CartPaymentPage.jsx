import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Checkbox, Form, Input, message } from 'antd';
import { ArrowLeftOutlined, LockOutlined, CheckCircleFilled } from '@ant-design/icons';
import CheckoutStepsBar from '../components/CheckoutStepsBar';
import BrandStrip from '../components/BrandStrip';
import { useStore } from '../context/StoreContext';

const PAYMENT_OPTIONS = [
  { id: 'visa', label: 'Thẻ Tín dụng / Ghi nợ (Visa / MC)', badge: '/assets/images/payments/visa.svg' },
  { id: 'applepay', label: 'Apple Pay Một chạm', badge: '/assets/images/payments/applepay.svg' },
  { id: 'paypal', label: 'Ví bảo vệ người mua PayPal', badge: '/assets/images/payments/paypal.svg' },
  { id: 'googlepay', label: 'Google Pay', badge: '/assets/images/payments/googlepay.svg' },
  { id: 'klarna', label: 'Trả góp 0% lãi suất (4 kỳ)', badge: '/assets/images/payments/klarna.svg' },
  { id: 'mastercard', label: 'Thẻ Doanh nghiệp Mastercard', badge: '/assets/images/payments/mastercard.svg' },
];

export default function CartPaymentPage() {
  const { checkoutInfo, grandTotal, formatPrice, placeOrder, enrichedCart } = useStore();
  const [selectedGateway, setSelectedGateway] = useState('visa');
  const [cardHolder, setCardHolder] = useState(
    `${checkoutInfo.lastName || 'NGUYỄN'} ${checkoutInfo.firstName || 'MINH QUÂN'}`.toUpperCase()
  );
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 4242');
  const [expiry, setExpiry] = useState('09/29');
  const [cvc, setCvc] = useState('842');
  const navigate = useNavigate();

  useEffect(() => {
    const nextName = `${checkoutInfo.lastName || ''} ${checkoutInfo.firstName || ''}`.trim();
    if (nextName) {
      setCardHolder(nextName.toUpperCase());
    }
  }, [checkoutInfo.firstName, checkoutInfo.lastName]);

  const handlePayNow = () => {
    if (enrichedCart.length === 0) {
      message.warning('Giỏ hàng của bạn đang trống! Vui lòng chọn sản phẩm trước khi thanh toán.');
      navigate('/products');
      return;
    }
    if (!cardHolder.trim() || !cardNumber.trim() || !expiry.trim()) {
      message.error('Vui lòng điền đầy đủ thông tin thẻ để xác thực giao dịch.');
      return;
    }
    if (cvc.trim().length < 3) {
      message.error('Vui lòng nhập mã bảo mật CVC hợp lệ (3-4 chữ số).');
      return;
    }
    const gatewayObj = PAYMENT_OPTIONS.find((p) => p.id === selectedGateway);
    placeOrder(gatewayObj?.label || 'Visa •••• 4242');
    message.success('Thanh toán thành công! Đang khởi tạo biên lai điện tử & chứng nhận bảo hành...');
    navigate('/cart-thank-you');
  };

  return (
    <div>
      <CheckoutStepsBar
        currentStep={2}
        title="Phương thức Thanh toán Bảo mật"
        subtitle="Cổng thanh toán mã hoá 256-Bit chuẩn quốc tế"
      />

      <section className="py-10 lg:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Payment Selector Grid */}
          <div>
            <h4 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-4">
              Chọn cổng thanh toán
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {PAYMENT_OPTIONS.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setSelectedGateway(pm.id)}
                  className={`relative p-3.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition cursor-pointer ${
                    selectedGateway === pm.id
                      ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300'
                  }`}
                >
                  {selectedGateway === pm.id && (
                    <CheckCircleFilled className="absolute top-2 right-2 !text-indigo-600 text-xs" />
                  )}
                  <img src={pm.badge} alt={pm.label} className="h-8 w-auto rounded" />
                  <span className="text-[11px] font-semibold text-center line-clamp-1 leading-snug">{pm.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Card Form + Visual Card Mock */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <h5 className="font-heading font-bold text-xl mb-5">Chi tiết thẻ thanh toán</h5>
              <Form layout="vertical" onFinish={handlePayNow}>
                <Form.Item label="Họ tên chủ thẻ (In trên mặt thẻ)" required>
                  <Input
                    size="large"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="NGUYEN MINH QUAN"
                  />
                </Form.Item>

                <Form.Item label="Số thẻ thanh toán" required>
                  <Input
                    size="large"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4532 0000 0000 4242"
                  />
                </Form.Item>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Form.Item label="Ngày hết hạn (MM/YY)" required>
                    <Input size="large" value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="09/29" />
                  </Form.Item>
                  <Form.Item label="Mã bảo mật CVC / CVV" required>
                    <Input.Password
                      size="large"
                      value={cvc}
                      onChange={(e) => setCvc(e.target.value.replace(/[^\d]/g, '').slice(0, 4))}
                      placeholder="3 chữ số mặt sau thẻ"
                    />
                  </Form.Item>
                </div>

                <Form.Item>
                  <Checkbox defaultChecked>
                    Lưu mã hoá phương thức thanh toán cho các lần nâng cấp thiết bị tiếp theo
                  </Checkbox>
                </Form.Item>

                <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <Link to="/cart-personal">
                    <Button size="large" shape="round" icon={<ArrowLeftOutlined />} className="w-full sm:w-auto">
                      Địa chỉ nhận hàng
                    </Button>
                  </Link>
                  <Button
                    htmlType="submit"
                    type="primary"
                    size="large"
                    shape="round"
                    icon={<LockOutlined />}
                    disabled={enrichedCart.length === 0}
                    className="vm-btn-primary font-bold px-8 !h-12 w-full sm:w-auto"
                  >
                    Xác nhận &amp; Thanh toán {formatPrice(grandTotal)}
                  </Button>
                </div>
              </Form>
            </div>

            {/* Visual Encrypted Hardware Card Preview */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-indigo-950 to-cyan-900 text-white shadow-2xl space-y-8 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">Két Bảo Mật VoltMarket</span>
                  <img src="/assets/images/logo/white-logo.svg" alt="" className="h-6" />
                </div>
                <div className="text-lg sm:text-2xl font-bold tracking-widest">
                  {cardNumber || '•••• •••• •••• 4242'}
                </div>
                <div className="flex items-end justify-between gap-4 text-xs">
                  <div className="min-w-0">
                    <div className="text-slate-400 uppercase text-[10px]">Chủ thẻ</div>
                    <div className="font-bold text-sm uppercase truncate">{cardHolder || 'NGUYỄN MINH QUÂN'}</div>
                  </div>
                  <div className="flex-shrink-0">
                    <div className="text-slate-400 uppercase text-[10px]">Hết hạn</div>
                    <div className="font-bold text-sm">{expiry || '09/29'}</div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
                <div className="font-bold text-slate-900 dark:text-white">Giao hàng đến:</div>
                <div>
                  {checkoutInfo.lastName} {checkoutInfo.firstName} · {checkoutInfo.phone}
                </div>
                <div className="leading-relaxed">
                  {checkoutInfo.address}, {checkoutInfo.state}, {checkoutInfo.city}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BrandStrip />
    </div>
  );
}
