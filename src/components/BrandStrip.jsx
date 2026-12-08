import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_PARTNERS } from '../data/electronicsData';

export default function BrandStrip() {
  return (
    <section className="py-10 border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
          Đại Lý Bán Lẻ Ủy Quyền &amp; Đối Tác Bảo Hành Chính Thức Của Các Thương Hiệu Hàng Đầu
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 items-center">
          {BRAND_PARTNERS.map((b) => (
            <Link
              key={b.id}
              to={`/profile?brand=${b.id}`}
              className="group flex items-center justify-center p-2.5 rounded-xl hover:scale-105 transition-transform opacity-85 hover:opacity-100"
              title={`Xem gian hàng ${b.name}`}
            >
              <img src={b.logo} alt={b.name} className="h-10 sm:h-11 w-auto object-contain dark:brightness-95" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
