import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  Button,
  Checkbox,
  Dropdown,
  Empty,
  Form,
  Image,
  Input,
  Rate,
  Tabs,
  Tag,
  Tooltip,
  message,
} from 'antd';
import {
  ShoppingCartOutlined,
  ThunderboltOutlined,
  CheckCircleFilled,
  ShareAltOutlined,
  HeartOutlined,
  HeartFilled,
  SwapOutlined,
  SafetyCertificateOutlined,
  DownOutlined,
  PictureOutlined,
} from '@ant-design/icons';
import { BRAND_PARTNERS, getCategoryName } from '../data/electronicsData';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import BrandStrip from '../components/BrandStrip';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    products,
    formatPrice,
    addToCart,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
    setCompareOpen,
  } = useStore();

  const product = products.find((p) => p.id === id) || products[0] || null;
  const brandPartner = BRAND_PARTNERS.find((b) => b.id === product?.brandId) || BRAND_PARTNERS[0];
  const categoryName = product ? getCategoryName(product.category) : '';

  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]?.name || 'Tiêu chuẩn');
  const [addCare, setAddCare] = useState(false);
  const [activeImage, setActiveImage] = useState(product?.image || '');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [reviewForm] = Form.useForm();
  const [qaForm] = Form.useForm();

  const buildDefaultReviews = (prod) =>
    prod
      ? [
          {
            id: 1,
            author: 'Đặng Quốc Huy',
            date: '2 tuần trước',
            rating: 5,
            subject: 'Màn hình xuất sắc & Giao bảo hiểm siêu nhanh',
            body: `Nhận hộp ${prod.title.split('—')[0].trim()} nguyên seal chỉ sau chưa đầy 24 giờ. Pin trâu và độ hoàn thiện vượt kỳ vọng, kích hoạt bảo hành điện tử theo số serial lên ngay lập tức.`,
          },
          {
            id: 2,
            author: 'Vũ Thu Trang',
            date: '1 tháng trước',
            rating: 5,
            subject: 'Hàng chính hãng chuẩn chỉnh & Thu cũ rất tiện',
            body: 'Đổi từ máy cũ 3 năm tuổi qua chương trình trợ giá thu cũ của VoltMarket. Giá tốt nhất trong các đại lý ủy quyền và nhân viên hỗ trợ cực nhiệt tình.',
          },
        ]
      : [];

  const [reviews, setReviews] = useState(() => buildDefaultReviews(product));

  const [comments, setComments] = useState([
    {
      id: 1,
      name: 'Hoàng Mai Linh',
      avatar: '/assets/images/avatars/sarah.svg',
      date: '19 Th11, 2026',
      question: 'Máy này có phải bản quốc tế mở khoá hoàn toàn để lắp eSIM du lịch Châu Âu và Nhật Bản không shop?',
      reply:
        'Chào bạn! Toàn bộ điện thoại và máy tính bảng 5G tại VoltMarket đều là bản quốc tế mở mạng 100% vĩnh viễn, hỗ trợ đầy đủ eSIM toàn cầu bạn nhé.',
    },
  ]);

  useEffect(() => {
    if (!product) return;
    setSelectedVariant(product.variants?.[0]);
    setSelectedColor(product.colors?.[0]?.name || 'Tiêu chuẩn');
    setAddCare(false);
    setActiveImage(product.image);
    setReviews(buildDefaultReviews(product));
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <Empty description="Không tìm thấy sản phẩm trong kho hàng" />
        <Link to="/products" className="inline-block">
          <Button type="primary" shape="round" className="vm-btn-primary font-semibold">
            Quay lại danh mục sản phẩm
          </Button>
        </Link>
      </div>
    );
  }

  const totalConfiguredPrice = (selectedVariant?.price || product.price) + (addCare ? product.carePlanPrice : 0);
  const isLiked = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const relatedItems = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const variantMenu = {
    items: (product.variants || []).map((v) => ({
      key: v.id,
      onClick: () => setSelectedVariant(v),
      label: (
        <div className="py-1 max-w-xs">
          <div className="flex items-center justify-between gap-3 font-bold text-sm">
            <span>{v.label}</span>
            <span className="text-indigo-600 flex-shrink-0">{formatPrice(v.price)}</span>
          </div>
          <div className="text-xs text-slate-500 whitespace-normal mt-0.5">{v.desc}</div>
        </div>
      ),
    })),
  };

  const handleAddReview = (vals) => {
    setReviews((prev) => [
      {
        id: Date.now(),
        author: vals.name,
        date: 'Vừa xong',
        rating: vals.rating || 5,
        subject: vals.subject,
        body: vals.body,
      },
      ...prev,
    ]);
    reviewForm.resetFields();
    message.success('Cảm ơn bạn! Đánh giá sản phẩm đã được đăng tải.');
  };

  const handleAddQuestion = (vals) => {
    setComments((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: vals.name,
        avatar: '/assets/images/avatars/alex.svg',
        date: 'Vừa xong',
        question: vals.question,
        reply: 'Kỹ sư chuyên trách của VoltMarket đã nhận được câu hỏi và thường phản hồi trong vòng 30 phút.',
      },
    ]);
    qaForm.resetFields();
    message.success('Đã gửi câu hỏi tới đội ngũ Kỹ sư tư vấn!');
  };

  return (
    <div>
      {/* ==================== Breadcrumb Header ==================== */}
      <section className="relative overflow-hidden pt-8 sm:pt-10 pb-6 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <img
          src="/assets/images/gradients/breadcrumb-gradient-bg.png"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-70 dark:opacity-25"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 mb-3">
            <Link to="/" className="hover:text-indigo-600">Trang chủ</Link>
            <span>›</span>
            <Link to="/products" className="hover:text-indigo-600">Sản phẩm</Link>
            <span>›</span>
            <Link to={`/products?category=${product.category}`} className="hover:text-indigo-600">
              {categoryName}
            </Link>
            <span>›</span>
            <span className="text-slate-800 dark:text-slate-200 font-semibold">{product.sku}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white mb-4 leading-snug">
            {product.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm font-semibold">
              <span>
                Phân phối bởi{' '}
                <Link to={`/profile?brand=${brandPartner.id}`} className="text-indigo-600 dark:text-cyan-400 underline">
                  {brandPartner.name}
                </Link>
              </span>
              <span className="text-slate-600 dark:text-slate-300">
                📦 Đã bán {product.salesCount.toLocaleString('vi-VN')}
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircleFilled /> {product.stockStatus}
              </span>
              <span className="flex items-center gap-1">
                <Rate disabled allowHalf value={product.rating} className="!text-xs" />
                <span>{product.rating} ({product.reviewsCount} đánh giá)</span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Tooltip title={isLiked ? 'Đã lưu trong Yêu thích' : 'Lưu vào Yêu thích'}>
                <Button
                  shape="round"
                  icon={isLiked ? <HeartFilled className="!text-rose-500" /> : <HeartOutlined />}
                  onClick={() => toggleWishlist(product.id)}
                >
                  Yêu thích
                </Button>
              </Tooltip>
              <Button
                shape="round"
                icon={<ShareAltOutlined />}
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  message.success('Đã sao chép đường dẫn sản phẩm!');
                }}
              >
                Chia sẻ
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== Main Two-Column Product Details ==================== */}
      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column (8 cols): Studio Gallery + Tabs */}
          <div className="lg:col-span-8 space-y-8 min-w-0">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 sm:p-6">
              <div className="rounded-2xl overflow-hidden bg-white dark:bg-slate-950 mb-4 flex items-center justify-center">
                <img
                  src={activeImage}
                  alt={product.title}
                  onClick={() => setPreviewOpen(true)}
                  className="w-full h-[260px] sm:h-[420px] object-cover cursor-zoom-in"
                />
              </div>

              {/* Thumbnail Strip + Lightbox / Compare Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                  {(product.gallery || [product.image]).map((imgUrl, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      className={`w-20 h-14 flex-shrink-0 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                        activeImage === imgUrl
                          ? 'border-indigo-600 scale-105'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <Button
                    shape="round"
                    icon={<PictureOutlined />}
                    onClick={() => setPreviewOpen(true)}
                  >
                    Phóng to ảnh ({product.gallery?.length || 1})
                  </Button>
                  <Button
                    shape="round"
                    type={isCompared ? 'primary' : 'default'}
                    icon={<SwapOutlined />}
                    onClick={() => {
                      if (!isCompared) toggleCompare(product.id);
                      setCompareOpen(true);
                    }}
                  >
                    So sánh cấu hình
                  </Button>
                </div>
              </div>

              <Image.PreviewGroup
                items={product.gallery || [product.image]}
                preview={{
                  open: previewOpen,
                  onOpenChange: (vis) => setPreviewOpen(vis),
                }}
              />
            </div>

            {/* Details / Ratings / Comments Tabs */}
            <Tabs
              defaultActiveKey="overview"
              size="large"
              items={[
                {
                  key: 'overview',
                  label: 'Tổng quan & Phụ kiện trong hộp',
                  children: (
                    <div className="space-y-8 pt-2">
                      <div>
                        <h4 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">
                          Chế tác cho Hiệu năng Đỉnh cao Hằng ngày
                        </h4>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{product.subtitle}</p>
                      </div>

                      <div>
                        <h5 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-3">
                          Điểm nổi bật về phần cứng
                        </h5>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {product.highlights?.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 text-sm leading-relaxed"
                            >
                              <CheckCircleFilled className="!text-indigo-600 mt-1 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h5 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-3">
                          Phụ kiện đi kèm trong hộp nguyên seal
                        </h5>
                        <div className="flex flex-wrap gap-2.5">
                          {product.boxContents?.map((boxItem) => (
                            <Tag
                              key={boxItem}
                              className="!px-3.5 !py-1.5 !rounded-xl !text-xs font-semibold !bg-slate-100 dark:!bg-slate-800 !border-0"
                            >
                              📦 {boxItem}
                            </Tag>
                          ))}
                        </div>
                      </div>

                      <div className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900">
                        <h5 className="font-heading font-bold text-base text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                          <SafetyCertificateOutlined className="text-indigo-600" /> Bảo hành chính hãng &amp; Cam kết
                          VoltMarket
                        </h5>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          Bao gồm bảo hành phần cứng chính hãng nhà sản xuất, 30 ngày đổi trả miễn phí và tuỳ chọn gói
                          bảo hiểm rơi vỡ &amp; vào nước VoltCare+ đổi máy mới ngay ngày hôm sau.
                        </p>
                      </div>
                    </div>
                  ),
                },
                {
                  key: 'reviews',
                  label: `Đánh giá thực tế (${reviews.length})`,
                  children: (
                    <div className="space-y-6 pt-2">
                      {reviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <Rate disabled value={rev.rating} className="!text-xs" />
                              <span className="font-bold text-sm">{rev.subject}</span>
                            </div>
                            <span className="text-xs text-slate-400">
                              bởi <strong className="text-slate-700 dark:text-slate-200">{rev.author}</strong> · {rev.date}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{rev.body}</p>
                        </div>
                      ))}

                      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <h5 className="font-heading font-bold text-base mb-4">Viết đánh giá sản phẩm</h5>
                        <Form form={reviewForm} layout="vertical" onFinish={handleAddReview}>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Form.Item name="name" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
                              <Input size="large" placeholder="VD: Trần Minh Khôi" />
                            </Form.Item>
                            <Form.Item name="subject" label="Tiêu đề nổi bật" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}>
                              <Input size="large" placeholder="VD: Camera zoom 5x & Thời lượng pin" />
                            </Form.Item>
                          </div>
                          <Form.Item name="rating" label="Mức độ hài lòng" initialValue={5}>
                            <Rate />
                          </Form.Item>
                          <Form.Item name="body" label="Trải nghiệm thực tế của bạn" rules={[{ required: true, message: 'Vui lòng chia sẻ cảm nhận' }]}>
                            <Input.TextArea rows={3} placeholder="Chia sẻ cảm nhận về pin, độ hoàn thiện, hiệu năng..." />
                          </Form.Item>
                          <Button htmlType="submit" type="primary" size="large" shape="round" className="vm-btn-primary font-semibold">
                            Gửi đánh giá
                          </Button>
                        </Form>
                      </div>
                    </div>
                  ),
                },
                {
                  key: 'qa',
                  label: `Hỏi đáp Kỹ thuật viên (${comments.length})`,
                  children: (
                    <div className="space-y-6 pt-2">
                      {comments.map((c) => (
                        <div
                          key={c.id}
                          className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3"
                        >
                          <div className="flex items-start gap-3">
                            <img src={c.avatar} alt={c.name} className="w-10 h-10 rounded-full flex-shrink-0" />
                            <div>
                              <div className="font-bold text-sm">
                                {c.name} <span className="text-xs font-normal text-slate-400">· {c.date}</span>
                              </div>
                              <p className="text-sm text-slate-700 dark:text-slate-200 mt-1 leading-relaxed">{c.question}</p>
                            </div>
                          </div>
                          <div className="ml-0 sm:ml-12 p-3.5 rounded-xl bg-indigo-50/70 dark:bg-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                            <strong className="text-indigo-600 dark:text-cyan-400">Kỹ sư VoltMarket: </strong>
                            {c.reply}
                          </div>
                        </div>
                      ))}

                      <Form
                        form={qaForm}
                        layout="vertical"
                        onFinish={handleAddQuestion}
                        className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                      >
                        <h5 className="font-heading font-bold text-base mb-3">Đặt câu hỏi về khả năng tương thích phần cứng</h5>
                        <Form.Item name="name" label="Tên của bạn" rules={[{ required: true, message: 'Vui lòng nhập tên' }]}>
                          <Input size="large" placeholder="Nhập họ và tên của bạn" />
                        </Form.Item>
                        <Form.Item name="question" label="Nội dung câu hỏi" rules={[{ required: true, message: 'Vui lòng nhập câu hỏi' }]}>
                          <Input.TextArea rows={2} placeholder="Hỏi về băng tần nhà mạng, nguồn sạc, phụ kiện đi kèm..." />
                        </Form.Item>
                        <Button htmlType="submit" size="large" shape="round" type="primary" className="vm-btn-primary font-semibold">
                          Gửi câu hỏi
                        </Button>
                      </Form>
                    </div>
                  ),
                },
              ]}
            />
          </div>

          {/* Right Column (4 cols): Edition Selector + Care + Specs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-5">
              {/* Edition / Storage Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                <Dropdown menu={variantMenu} trigger={['click']}>
                  <button
                    type="button"
                    className="flex items-center gap-2 text-left font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white hover:text-indigo-600 cursor-pointer"
                  >
                    <span>{selectedVariant?.label || 'Phiên bản Tiêu chuẩn'}</span>
                    <DownOutlined className="text-xs text-indigo-600 flex-shrink-0" />
                  </button>
                </Dropdown>
                <div className="text-xl sm:text-2xl font-extrabold font-heading text-indigo-600 dark:text-cyan-400">
                  {formatPrice(totalConfiguredPrice)}
                </div>
              </div>

              {/* Color Finish Swatches */}
              {product.colors?.length > 0 && (
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Màu sắc: <span className="text-slate-900 dark:text-white">{selectedColor}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                          selectedColor === c.name
                            ? 'border-indigo-600 bg-white dark:bg-slate-800 shadow-xs'
                            : 'border-slate-200 dark:border-slate-700 opacity-80'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-slate-300 flex-shrink-0"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Guarantee Checklist */}
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircleFilled className="!text-emerald-500 flex-shrink-0" /> Cam kết 100% hộp nguyên seal chính hãng
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleFilled className="!text-emerald-500 flex-shrink-0" /> Miễn phí giao nhanh có bảo hiểm hàng hoá
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleFilled className="!text-emerald-500 flex-shrink-0" /> Đổi trả 30 ngày &amp; Hoàn tiền chênh lệch giá
                </li>
              </ul>

              {/* VoltCare+ 24-Month Protection */}
              <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                <Checkbox checked={addCare} onChange={(e) => setAddCare(e.target.checked)}>
                  <span className="text-xs font-semibold">Thêm gói bảo hiểm rơi vỡ VoltCare+ 2 năm</span>
                </Checkbox>
                <span className="text-xs font-extrabold text-indigo-600 dark:text-cyan-400 flex-shrink-0">
                  +{formatPrice(product.carePlanPrice || 49)}
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                <Button
                  type="primary"
                  size="large"
                  shape="round"
                  block
                  icon={<ShoppingCartOutlined />}
                  className="vm-btn-primary font-bold !h-12"
                  onClick={() =>
                    addToCart(product, {
                      variant: selectedVariant,
                      color: selectedColor,
                      carePlan: addCare,
                    })
                  }
                >
                  Thêm vào giỏ — {formatPrice(totalConfiguredPrice)}
                </Button>

                <Button
                  size="large"
                  shape="round"
                  block
                  icon={<ThunderboltOutlined />}
                  className="font-bold !h-11"
                  onClick={() => {
                    addToCart(product, {
                      variant: selectedVariant,
                      color: selectedColor,
                      carePlan: addCare,
                    });
                    navigate('/cart-personal');
                  }}
                >
                  Mua ngay · Thanh toán nhanh
                </Button>
              </div>

              {/* Authorized Brand Partner Box */}
              <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-3">
                  <img src={brandPartner.avatar} alt={brandPartner.name} className="w-12 h-12 rounded-full flex-shrink-0" />
                  <div>
                    <Link
                      to={`/profile?brand=${brandPartner.id}`}
                      className="font-heading font-bold text-base text-slate-900 dark:text-white hover:text-indigo-600"
                    >
                      {brandPartner.name}
                    </Link>
                    <div className="text-xs text-slate-500">★ {brandPartner.rating} Đối tác Ủy quyền Chính thức</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {brandPartner.badges.map((bg) => (
                    <span
                      key={bg}
                      className="px-2.5 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold"
                    >
                      ✓ {bg}
                    </span>
                  ))}
                </div>
                <Link to={`/profile?brand=${brandPartner.id}`} className="block">
                  <Button block shape="round">
                    Xem gian hàng chính hãng
                  </Button>
                </Link>
              </div>

              {/* Technical Specifications Table */}
              <div className="pt-5 border-t border-slate-200 dark:border-slate-800">
                <h5 className="font-heading font-bold text-base mb-3">Thông số kỹ thuật chi tiết</h5>
                <dl className="divide-y divide-slate-200/80 dark:divide-slate-800 text-xs">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="font-semibold text-slate-500">Mã SKU</dt>
                    <dd className="text-right font-semibold">{product.sku}</dd>
                  </div>
                  {Object.entries(product.specs || {}).map(([specName, specVal]) => (
                    <div key={specName} className="py-2.5 flex justify-between gap-4">
                      <dt className="font-semibold text-slate-500 flex-shrink-0">{specName}</dt>
                      <dd className="text-right text-slate-800 dark:text-slate-200 leading-relaxed">{specVal}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Related Devices */}
        {relatedItems.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 mt-14 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between gap-4 mb-8">
              <h3 className="text-xl sm:text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                Sản phẩm cùng danh mục {categoryName}
              </h3>
              <Link
                to={`/products?category=${product.category}`}
                className="text-sm font-bold text-indigo-600 dark:text-cyan-400 flex-shrink-0"
              >
                Xem tất cả →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedItems.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </section>

      <BrandStrip />
    </div>
  );
}
