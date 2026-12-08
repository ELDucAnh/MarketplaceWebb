import React from 'react';
import { Link } from 'react-router-dom';
import { Drawer, Button, Empty, Rate, Tag } from 'antd';
import { DeleteOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useStore } from '../context/StoreContext';

export default function CompareDrawer() {
  const { products, compareIds, toggleCompare, compareOpen, setCompareOpen, formatPrice, addToCart } = useStore();
  const items = compareIds.map((id) => products.find((p) => p.id === id)).filter(Boolean);

  const specKeys = Array.from(new Set(items.flatMap((it) => Object.keys(it.specs || {})))).slice(0, 8);

  return (
    <Drawer
      title={
        <div className="flex items-center justify-between pr-4">
          <span className="font-heading font-bold text-base sm:text-lg">
            So sánh thông số kỹ thuật ({items.length}/4)
          </span>
        </div>
      }
      placement="bottom"
      height="80vh"
      open={compareOpen}
      onClose={() => setCompareOpen(false)}
    >
      {items.length === 0 ? (
        <Empty description="Chưa có thiết bị nào trong khay so sánh. Hãy nhấn biểu tượng So sánh trên thẻ sản phẩm!" />
      ) : (
        <div className="overflow-x-auto pb-2">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="w-40 sm:w-44 p-3 font-semibold text-slate-500">Mẫu thiết bị</th>
                {items.map((p) => (
                  <th key={p.id} className="p-3 align-top w-60 sm:w-64">
                    <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 p-3 bg-slate-50 dark:bg-slate-900">
                      <button
                        type="button"
                        onClick={() => toggleCompare(p.id)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-rose-500 cursor-pointer shadow-xs"
                        title="Xoá khỏi so sánh"
                      >
                        <DeleteOutlined />
                      </button>
                      <img src={p.image} alt={p.title} className="w-full h-32 object-cover rounded-lg mb-2.5" />
                      <Tag color="purple" className="!mb-1.5 !rounded-full text-[10px] uppercase font-semibold">
                        {p.brand}
                      </Tag>
                      <Link
                        to={`/product/${p.id}`}
                        onClick={() => setCompareOpen(false)}
                        className="block font-heading font-bold text-slate-900 dark:text-white hover:text-indigo-600 line-clamp-2 leading-snug mb-1.5"
                      >
                        {p.title}
                      </Link>
                      <div className="text-base sm:text-lg font-extrabold text-indigo-600 dark:text-cyan-400 mb-2.5">
                        {formatPrice(p.price)}
                      </div>
                      <Button
                        size="small"
                        type="primary"
                        shape="round"
                        block
                        icon={<ShoppingCartOutlined />}
                        className="vm-btn-primary"
                        onClick={() => addToCart(p)}
                      >
                        Thêm vào giỏ
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              <tr>
                <td className="p-3 font-semibold text-slate-500">Đánh giá thực tế</td>
                {items.map((p) => (
                  <td key={p.id} className="p-3">
                    <Rate disabled allowHalf value={p.rating} className="!text-xs mr-2" />
                    <span className="text-xs font-semibold">
                      {p.rating} ({p.reviewsCount})
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 font-semibold text-slate-500">Tuỳ chọn cấu hình</td>
                {items.map((p) => (
                  <td key={p.id} className="p-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {p.variants?.map((v) => v.label).join(' • ')}
                  </td>
                ))}
              </tr>
              {specKeys.map((key) => (
                <tr key={key}>
                  <td className="p-3 font-semibold text-slate-500">{key}</td>
                  {items.map((p) => (
                    <td key={p.id} className="p-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {p.specs?.[key] || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Drawer>
  );
}
