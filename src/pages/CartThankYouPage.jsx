import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Rate, Tag, message } from 'antd';
import {
  CheckCircleFilled,
  DownloadOutlined,
  ArrowRightOutlined,
  FileProtectOutlined,
} from '@ant-design/icons';
import CheckoutStepsBar from '../components/CheckoutStepsBar';
import BrandStrip from '../components/BrandStrip';
import { useStore } from '../context/StoreContext';

export default function CartThankYouPage() {
  const { lastOrder, formatPrice } = useStore();

  const receipt = lastOrder || {
    orderNo: 'VM-904821',
    date: '27/11/2026',
    status: 'Đã xác nhận — Đang đóng gói bảo hiểm vận chuyển',
    paymentMethod: 'Thẻ Tín dụng / Ghi nợ (Visa •••• 4242)',
    shippingAddress: 'Tầng 12, Toà nhà Saigon Centre, 65 Lê Lợi, Quận 1, TP. Hồ Chí Minh',
    customerName: 'Nguyễn Minh Quân',
    items: [
      {
        title: 'iPhone 16 Pro Max — Chính hãng VN/A 5G',
        variantLabel: '256GB · Bản Quốc tế tiêu chuẩn',
        color: 'Titan Tự Nhiên',
        carePlan: true,
        qty: 1,
        lineTotal: 1168,
      },
      {
        title: 'Tai nghe Chống ồn Không dây Sony WH-1000XM5',
        variantLabel: 'WH-1000XM5 + Hộp đựng du lịch gấp gọn',
        color: 'Đen Midnight',
        carePlan: false,
        qty: 1,
        lineTotal: 328,
      },
    ],
    subtotal: 1496,
    discountAmount: 0,
    shippingCost: 0,
    taxAmount: 89.76,
    grandTotal: 1585.76,
  };

  return (
    <div>
      <CheckoutStepsBar currentStep={3} title="Đặt hàng thành công!" subtitle={`Mã biên lai #${receipt.orderNo}`} />

      <section className="py-10 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Top Celebration Card */}
          <div className="text-center p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-indigo-500/10 to-cyan-500/10 border border-emerald-500/30 space-y-3">
            <CheckCircleFilled className="!text-emerald-500 text-5xl" />
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white leading-snug">
              Cảm ơn bạn đã đặt hàng, {receipt.customerName}!
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
              Các thiết bị nguyên seal của bạn đang được đối chiếu xác thực mã Serial tự động và đóng gói niêm phong có
              bảo hiểm. Mã vận đơn theo dõi trực tuyến đã được gửi tới email của bạn.
            </p>
          </div>

          {/* Two-Column Receipt Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
              <h4 className="font-heading font-bold text-xl text-slate-900 dark:text-white">Chi tiết đơn hàng</h4>
              <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500 font-medium">Mã đơn hàng</dt>
                  <dd className="font-extrabold text-indigo-600 dark:text-cyan-400">#{receipt.orderNo}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500 font-medium">Trạng thái</dt>
                  <dd>
                    <Tag color="success" className="!m-0 !rounded-full font-semibold">
                      Đã xác nhận &amp; Bảo hiểm
                    </Tag>
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500 font-medium">Ngày đặt hàng</dt>
                  <dd className="font-semibold">{receipt.date}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500 font-medium flex-shrink-0">Thanh toán</dt>
                  <dd className="font-semibold text-right">{receipt.paymentMethod}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500 font-medium flex-shrink-0">Địa chỉ nhận</dt>
                  <dd className="text-right text-xs max-w-[240px] leading-relaxed">{receipt.shippingAddress}</dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-slate-500 font-medium">Tạm tính / Thuế</dt>
                  <dd className="font-semibold text-right">
                    {formatPrice(receipt.subtotal)} + {formatPrice(receipt.taxAmount)} VAT
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4 text-lg font-extrabold font-heading">
                  <dt>Tổng đã thanh toán</dt>
                  <dd className="text-indigo-600 dark:text-cyan-400">{formatPrice(receipt.grandTotal)}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <h4 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-4">
                  Sản phẩm đã đặt ({receipt.items.length})
                </h4>
                <ul className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                  {receipt.items.map((it, idx) => (
                    <li key={idx} className="py-3 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 dark:text-white leading-snug">{it.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          SL: {it.qty} · {it.variantLabel} · {it.color}
                        </div>
                        {it.carePlan && (
                          <span className="text-[11px] font-semibold text-indigo-600 dark:text-cyan-400">
                            ✓ Đã kích hoạt VoltCare+ 24 tháng
                          </span>
                        )}
                      </div>
                      <span className="font-extrabold flex-shrink-0">{formatPrice(it.lineTotal)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-500">Đánh giá trải nghiệm mua sắm của bạn:</span>
                  <Rate defaultValue={5} onChange={() => message.success('Cảm ơn bạn đã đánh giá VoltMarket!')} />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <Button
                    shape="round"
                    icon={<DownloadOutlined />}
                    onClick={() => message.success(`Đã tải Hoá đơn VAT #${receipt.orderNo}.pdf`)}
                  >
                    Tải Hoá đơn VAT
                  </Button>
                  <Link to="/contact?topic=warranty">
                    <Button shape="round" icon={<FileProtectOutlined />}>
                      Hỗ trợ bảo hành
                    </Button>
                  </Link>
                  <Link to="/" className="sm:ml-auto">
                    <Button type="primary" shape="round" className="vm-btn-primary font-semibold">
                      Về trang chủ <ArrowRightOutlined />
                    </Button>
                  </Link>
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
