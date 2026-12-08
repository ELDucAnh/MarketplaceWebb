import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Steps } from 'antd';
import {
  ShoppingCartOutlined,
  EnvironmentOutlined,
  CreditCardOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';

const STEP_ROUTES = ['/cart', '/cart-personal', '/cart-payment', '/cart-thank-you'];

export default function CheckoutStepsBar({
  currentStep = 0,
  title = 'Giỏ hàng của bạn',
  subtitle = 'Kiểm tra thiết bị đã chọn',
}) {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden py-10 sm:py-14 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <img
        src="/assets/images/gradients/breadcrumb-gradient-bg.png"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-70 dark:opacity-25"
      />
      <img
        src="/assets/images/shapes/element-moon3.png"
        alt=""
        className="pointer-events-none hidden md:block absolute left-10 top-8 w-10 opacity-70 animate-float-slow"
      />
      <img
        src="/assets/images/shapes/element-moon1.png"
        alt=""
        className="pointer-events-none hidden md:block absolute right-12 bottom-8 w-12 opacity-70 animate-float-slow"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mb-2 leading-tight">
            {title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-indigo-600 transition">
              Trang chủ
            </Link>
            <span>›</span>
            <span className="font-medium text-slate-700 dark:text-slate-200">{subtitle}</span>
          </div>
        </div>

        <div className="bg-white/90 dark:bg-slate-950/80 backdrop-blur rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <Steps
            current={currentStep}
            responsive
            onChange={(idx) => {
              if (idx <= currentStep || idx < 3) navigate(STEP_ROUTES[idx]);
            }}
            items={[
              { title: 'Giỏ hàng', description: 'Kiểm tra sản phẩm', icon: <ShoppingCartOutlined /> },
              { title: 'Địa chỉ nhận', description: 'Vận chuyển bảo hiểm', icon: <EnvironmentOutlined /> },
              { title: 'Thanh toán', description: 'Bảo mật 256-bit', icon: <CreditCardOutlined /> },
              { title: 'Hoàn tất', description: 'Biên lai & Bảo hành', icon: <CheckCircleOutlined /> },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
