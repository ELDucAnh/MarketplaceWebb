import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  Form,
  Input,
  InputNumber,
  Modal,
  Popconfirm,
  Select,
  Switch,
  Table,
  Tabs,
  Tag,
  Tooltip,
  Empty,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  ReloadOutlined,
  LockOutlined,
  LogoutOutlined,
  SafetyCertificateOutlined,
  AppstoreOutlined,
  ThunderboltOutlined,
  StarOutlined,
  EyeOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  DollarOutlined,
} from '@ant-design/icons';
import { useStore, ADMIN_DEMO_ACCOUNT, ORDER_STATUSES } from '../context/StoreContext';
import {
  PRODUCTS as INITIAL_PRODUCTS,
  CATEGORIES,
  BRAND_PARTNERS,
  getCategoryName,
} from '../data/electronicsData';

const ORDER_STATUS_TAG_COLOR = {
  'Chờ xác nhận': 'gold',
  'Đang đóng gói': 'blue',
  'Đang giao hàng': 'cyan',
  'Hoàn thành': 'green',
  'Đã hủy': 'red',
};

const PRESET_IMAGES = [
  { label: 'iPhone 16 Pro Max (Ảnh studio)', value: '/assets/images/showcase/prod-smartphone-pro.jpg' },
  { label: 'Galaxy S25 Ultra', value: '/assets/images/products/galaxy-s25-ultra.svg' },
  { label: 'Pixel 9 Pro XL', value: '/assets/images/products/pixel-9-pro-xl.svg' },
  { label: 'OnePlus 13 5G', value: '/assets/images/products/oneplus-13-5g.svg' },
  { label: 'Xiaomi 15 Ultra', value: '/assets/images/products/xiaomi-15-ultra.svg' },
  { label: 'iPad Pro 13" M4', value: '/assets/images/products/ipad-pro-m4-13.svg' },
  { label: 'Galaxy Tab S10 Ultra', value: '/assets/images/products/galaxy-tab-s10-ultra.svg' },
  { label: 'Apple Watch Ultra 2', value: '/assets/images/products/apple-watch-ultra-2.svg' },
  { label: 'Garmin fēnix 8', value: '/assets/images/products/garmin-fenix-8-amoled.svg' },
  { label: 'MacBook Pro 14" M4 Pro', value: '/assets/images/products/macbook-pro-14-m4.svg' },
  { label: 'ASUS ROG Zephyrus G16', value: '/assets/images/products/rog-zephyrus-g16-oled.svg' },
  { label: 'Sony WH-1000XM5', value: '/assets/images/products/sony-wh-1000xm5.svg' },
  { label: 'AirPods Pro 2 USB-C', value: '/assets/images/products/airpods-pro-2-usbc.svg' },
  { label: 'ASUS ROG Ally X', value: '/assets/images/products/asus-rog-ally-x.svg' },
  { label: 'DJI Air 3S Combo', value: '/assets/images/products/dji-air-3s-combo.svg' },
  { label: 'Anker Prime 250W', value: '/assets/images/products/anker-prime-250w.svg' },
];

export default function AdminProductsPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProductsCatalog,
    isAdmin,
    currentUser,
    loginAccount,
    logoutAccount,
    formatPrice,
    orders,
    updateOrderStatus,
  } = useStore();

  const [loginForm] = Form.useForm();
  const [productForm] = Form.useForm();
  const watchedImage = Form.useWatch('image', productForm);

  const [activeTab, setActiveTab] = useState('products');
  const [searchTerm, setSearchTerm] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [brandFilter, setBrandFilter] = useState('all');
  const [orderQuery, setOrderQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [previewImg, setPreviewImg] = useState(PRESET_IMAGES[0].value);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = catFilter === 'all' || p.category === catFilter;
      const matchBrand = brandFilter === 'all' || p.brandId === brandFilter;
      const q = searchTerm.trim().toLowerCase();
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q);
      return matchCat && matchBrand && matchQ;
    });
  }, [products, catFilter, brandFilter, searchTerm]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
      const q = orderQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        o.orderNo?.toLowerCase().includes(q) ||
        o.customerName?.toLowerCase().includes(q) ||
        o.customerEmail?.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [orders, orderQuery, orderStatusFilter]);

  const handleAdminLogin = (vals) => {
    loginAccount({ email: vals.email, password: vals.password, mode: 'admin' });
  };

  const openCreateModal = () => {
    setEditingProduct(null);
    setPreviewImg(PRESET_IMAGES[0].value);
    productForm.resetFields();
    productForm.setFieldsValue({
      category: 'smartphones',
      brandId: 'apple',
      priceVnd: 24990000,
      prevPriceVnd: 27990000,
      discountBadge: 'MỚI RA MẮT',
      stockStatus: 'Sẵn hàng — Giao ngay hôm nay',
      image: PRESET_IMAGES[0].value,
      colorsText: 'Titan Tự Nhiên, Titan Đen',
      tagsText: 'Chính hãng, 5G, Nguyên Seal',
      highlightsText: 'Thiết kế cao cấp nguyên seal chính hãng\nBảo hành điện tử 12–24 tháng toàn quốc\nHỗ trợ trả góp 0% & thu cũ lên đời',
      featured: true,
      weeklyBestSeller: false,
      flashDeal: false,
    });
    setModalOpen(true);
  };

  const openEditModal = (prod) => {
    setEditingProduct(prod);
    setPreviewImg(prod.image || PRESET_IMAGES[0].value);
    productForm.setFieldsValue({
      title: prod.title,
      sku: prod.sku,
      subtitle: prod.subtitle,
      category: prod.category,
      brandId: prod.brandId,
      priceVnd: Math.round((prod.price || 0) * 25000),
      prevPriceVnd: Math.round((prod.prevPrice || prod.price || 0) * 25000),
      discountBadge: prod.discountBadge || '',
      stockStatus: prod.stockStatus || 'Sẵn hàng — Giao ngay hôm nay',
      image: prod.image || PRESET_IMAGES[0].value,
      colorsText: (prod.colors || []).map((c) => c.name).join(', '),
      tagsText: (prod.tags || []).join(', '),
      highlightsText: (prod.highlights || []).join('\n'),
      featured: Boolean(prod.featured),
      weeklyBestSeller: Boolean(prod.weeklyBestSeller),
      flashDeal: Boolean(prod.flashDeal),
    });
    setModalOpen(true);
  };

  const handleSaveProduct = (vals) => {
    const brandObj = BRAND_PARTNERS.find((b) => b.id === vals.brandId) || BRAND_PARTNERS[0];
    const basePrice = Math.max(1, Math.round((Number(vals.priceVnd) / 25000) * 100) / 100);
    const basePrevPrice = Math.max(basePrice, Math.round((Number(vals.prevPriceVnd || vals.priceVnd) / 25000) * 100) / 100);

    const parsedColors = (vals.colorsText || 'Tiêu chuẩn')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((name, idx) => ({
        name,
        hex: ['#27272A', '#94A3B8', '#D6B89C', '#2563EB'][idx % 4],
      }));

    const parsedTags = (vals.tagsText || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const parsedHighlights = (vals.highlightsText || '')
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const imgUrl = (vals.image || PRESET_IMAGES[0].value).trim();

    if (editingProduct) {
      const priceDelta = basePrice - (editingProduct.price || 0);
      const nextVariants =
        editingProduct.variants?.length > 0
          ? editingProduct.variants.map((v, i) =>
              i === 0
                ? { ...v, price: basePrice }
                : { ...v, price: Math.max(basePrice, Math.round((v.price + priceDelta) * 100) / 100) }
            )
          : [{ id: 'std', label: 'Phiên bản Tiêu chuẩn', desc: 'Bảo hành chính hãng 12 tháng', price: basePrice }];

      updateProduct(editingProduct.id, {
        title: vals.title.trim(),
        sku: (vals.sku || editingProduct.sku).trim().toUpperCase(),
        subtitle: (vals.subtitle || '').trim(),
        category: vals.category,
        brand: brandObj.shortName,
        brandId: brandObj.id,
        price: basePrice,
        prevPrice: basePrevPrice,
        discountBadge: (vals.discountBadge || '').trim(),
        stockStatus: (vals.stockStatus || 'Sẵn hàng — Giao ngay hôm nay').trim(),
        image: imgUrl,
        gallery: [imgUrl, ...(editingProduct.gallery || []).filter((g) => g !== imgUrl)].slice(0, 3),
        colors: parsedColors.length > 0 ? parsedColors : editingProduct.colors,
        variants: nextVariants,
        tags: parsedTags,
        highlights: parsedHighlights.length > 0 ? parsedHighlights : editingProduct.highlights,
        featured: Boolean(vals.featured),
        weeklyBestSeller: Boolean(vals.weeklyBestSeller),
        flashDeal: Boolean(vals.flashDeal),
      });
    } else {
      const slugBase = vals.title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const uniqueId = `${slugBase || 'san-pham'}-${Date.now().toString().slice(-4)}`;

      addProduct({
        id: uniqueId,
        sku: (vals.sku || `VM-${Date.now().toString().slice(-6)}`).trim().toUpperCase(),
        title: vals.title.trim(),
        subtitle: (vals.subtitle || 'Sản phẩm chính hãng nguyên seal tại VoltMarket').trim(),
        category: vals.category,
        brand: brandObj.shortName,
        brandId: brandObj.id,
        price: basePrice,
        prevPrice: basePrevPrice,
        discountBadge: (vals.discountBadge || '').trim(),
        rating: 5.0,
        reviewsCount: 1,
        salesCount: 0,
        stockStatus: (vals.stockStatus || 'Sẵn hàng — Giao ngay hôm nay').trim(),
        image: imgUrl,
        gallery: [imgUrl],
        colors: parsedColors.length > 0 ? parsedColors : [{ name: 'Màu tiêu chuẩn', hex: '#27272A' }],
        variants: [
          {
            id: 'standard',
            label: 'Phiên bản Chính hãng Tiêu chuẩn',
            desc: 'Nguyên seal nhà máy · Bảo hành 12 tháng chính hãng',
            price: basePrice,
          },
        ],
        carePlanPrice: 49,
        featured: Boolean(vals.featured),
        weeklyBestSeller: Boolean(vals.weeklyBestSeller),
        flashDeal: Boolean(vals.flashDeal),
        highlights:
          parsedHighlights.length > 0
            ? parsedHighlights
            : ['Sản phẩm chính hãng nguyên seal 100%', 'Hỗ trợ bảo hành điện tử toàn quốc'],
        boxContents: [vals.title.trim(), 'Cáp sạc & phụ kiện tiêu chuẩn', 'Phiếu bảo hành chính hãng'],
        specs: {
          'Thương hiệu': brandObj.shortName,
          'Danh mục': getCategoryName(vals.category),
          'Tình trạng': 'Mới 100% nguyên seal',
          'Bảo hành': '12 tháng chính hãng + Đổi mới 30 ngày',
        },
        tags: parsedTags.length > 0 ? parsedTags : ['Chính hãng', 'Mới về'],
      });
    }

    setModalOpen(false);
    setEditingProduct(null);
  };

  // ==================== Admin Guard / Login Gate ====================
  if (!isAdmin) {
    return (
      <section className="py-14 sm:py-20 bg-slate-50/70 dark:bg-slate-950">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-lg space-y-6">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-vm-gradient text-white flex items-center justify-center text-2xl shadow-md">
                <LockOutlined />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white">
                Đăng Nhập Quản Trị Sản Phẩm
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Khu vực dành riêng cho <strong>Quản trị viên (Admin)</strong> để thêm, chỉnh sửa và xoá sản phẩm trên
                toàn hệ thống. Khách hàng mua sắm vẫn sử dụng giao diện cửa hàng chung.
              </p>
            </div>

            {currentUser && currentUser.role !== 'admin' && (
              <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Bạn đang đăng nhập với tài khoản khách hàng (<strong>{currentUser.name}</strong>).
                </span>
                <Button size="small" shape="round" onClick={logoutAccount}>
                  Đăng xuất
                </Button>
              </div>
            )}

            <div className="p-3.5 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/80 dark:border-indigo-900 text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-indigo-700 dark:text-cyan-300">Tài khoản Admin thử nghiệm:</span>
                <button
                  type="button"
                  onClick={() =>
                    loginForm.setFieldsValue({
                      email: ADMIN_DEMO_ACCOUNT.email,
                      password: ADMIN_DEMO_ACCOUNT.password,
                    })
                  }
                  className="text-indigo-600 dark:text-cyan-400 font-bold underline cursor-pointer"
                >
                  Điền tự động
                </button>
              </div>
              <div className="text-slate-600 dark:text-slate-300">
                Email: <strong>{ADMIN_DEMO_ACCOUNT.email}</strong> · Mật khẩu:{' '}
                <strong>{ADMIN_DEMO_ACCOUNT.password}</strong>
              </div>
            </div>

            <Form
              form={loginForm}
              layout="vertical"
              initialValues={{
                email: ADMIN_DEMO_ACCOUNT.email,
                password: ADMIN_DEMO_ACCOUNT.password,
              }}
              onFinish={handleAdminLogin}
            >
              <Form.Item
                name="email"
                label="Email Quản trị viên"
                rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email quản trị hợp lệ' }]}
              >
                <Input size="large" placeholder="admin@voltmarket.vn" />
              </Form.Item>
              <Form.Item
                name="password"
                label="Mật khẩu Quản trị"
                rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
              >
                <Input.Password size="large" placeholder="Nhập mật khẩu Admin" />
              </Form.Item>
              <Button
                htmlType="submit"
                type="primary"
                size="large"
                shape="round"
                block
                className="vm-btn-primary font-bold !h-12 mt-1"
              >
                Đăng nhập trang Quản trị
              </Button>
            </Form>

            <div className="text-center pt-2 border-t border-slate-100 dark:border-slate-800">
              <Link to="/" className="text-sm font-semibold text-indigo-600 dark:text-cyan-400 hover:underline">
                ← Quay lại trang chủ mua sắm
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ==================== Admin Product Management Table ====================
  const columns = [
    {
      title: 'Sản phẩm',
      key: 'product',
      width: 340,
      render: (_, record) => (
        <div className="flex items-center gap-3 min-w-0">
          <img
            src={record.image}
            alt={record.title}
            className="w-16 h-14 rounded-xl object-cover bg-slate-100 dark:bg-slate-800 flex-shrink-0"
          />
          <div className="min-w-0">
            <Link
              to={`/product/${record.id}`}
              className="font-heading font-bold text-sm text-slate-900 dark:text-white hover:text-indigo-600 line-clamp-1 block"
            >
              {record.title}
            </Link>
            <div className="text-xs text-slate-500 mt-0.5 truncate">
              SKU: <span className="font-semibold">{record.sku}</span> · {record.brand}
            </div>
            <div className="flex flex-wrap gap-1 mt-1">
              {record.featured && (
                <Tag color="purple" className="!m-0 !rounded-full text-[10px] font-semibold">
                  Nổi bật
                </Tag>
              )}
              {record.flashDeal && (
                <Tag color="volcano" className="!m-0 !rounded-full text-[10px] font-semibold">
                  Flash Sale
                </Tag>
              )}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      key: 'category',
      width: 140,
      render: (cat) => (
        <Tag color="geekblue" className="!rounded-full font-semibold">
          {getCategoryName(cat)}
        </Tag>
      ),
    },
    {
      title: 'Giá bán',
      key: 'price',
      width: 165,
      render: (_, record) => (
        <div>
          <div className="font-heading font-extrabold text-sm text-indigo-600 dark:text-cyan-400 whitespace-nowrap">
            {formatPrice(record.price)}
          </div>
          {record.prevPrice > record.price && (
            <div className="text-xs text-slate-400 line-through whitespace-nowrap">
              {formatPrice(record.prevPrice)}
            </div>
          )}
        </div>
      ),
    },
    {
      title: 'Trạng thái kho',
      dataIndex: 'stockStatus',
      key: 'stockStatus',
      width: 185,
      render: (status) => (
        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{status}</span>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      align: 'right',
      width: 150,
      render: (_, record) => (
        <div className="inline-flex items-center gap-1.5">
          <Tooltip title="Xem trang chi tiết">
            <Link to={`/product/${record.id}`}>
              <Button size="small" shape="circle" icon={<EyeOutlined />} />
            </Link>
          </Tooltip>
          <Tooltip title="Chỉnh sửa sản phẩm">
            <Button size="small" shape="circle" icon={<EditOutlined />} onClick={() => openEditModal(record)} />
          </Tooltip>
          <Popconfirm
            title="Xoá sản phẩm này?"
            description="Sản phẩm sẽ bị xoá khỏi toàn bộ cửa hàng ngay lập tức."
            okText="Xoá ngay"
            cancelText="Huỷ"
            okButtonProps={{ danger: true }}
            onConfirm={() => deleteProduct(record.id)}
          >
            <Tooltip title="Xoá sản phẩm">
              <Button size="small" shape="circle" danger icon={<DeleteOutlined />} />
            </Tooltip>
          </Popconfirm>
        </div>
      ),
    },
  ];

  const featuredCount = products.filter((p) => p.featured).length;
  const flashCount = products.filter((p) => p.flashDeal).length;

  const pendingOrdersCount = orders.filter((o) => o.status === 'Chờ xác nhận').length;
  const activeOrDoneOrdersCount = orders.filter((o) => o.status === 'Đang giao hàng' || o.status === 'Hoàn thành').length;
  const estimatedRevenue = orders
    .filter((o) => o.status !== 'Đã hủy')
    .reduce((sum, o) => sum + (Number(o.grandTotal) || 0), 0);

  const orderColumns = [
    {
      title: 'Mã đơn & Ngày đặt',
      key: 'orderNo',
      width: 170,
      render: (_, record) => (
        <div>
          <div className="font-heading font-extrabold text-sm text-indigo-600 dark:text-cyan-400">
            {record.orderNo}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">{record.date}</div>
        </div>
      ),
    },
    {
      title: 'Khách hàng & Giao nhận',
      key: 'customer',
      width: 260,
      render: (_, record) => (
        <div className="min-w-0">
          <div className="font-bold text-sm text-slate-900 dark:text-white truncate">{record.customerName}</div>
          <div className="text-xs text-slate-500 truncate">{record.customerEmail}</div>
          <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{record.shippingAddress}</div>
        </div>
      ),
    },
    {
      title: 'Sản phẩm đã mua',
      key: 'items',
      width: 260,
      render: (_, record) => {
        const first = record.items?.[0];
        const totalQty = (record.items || []).reduce((s, it) => s + (it.qty || 1), 0);
        return (
          <div className="min-w-0 text-xs">
            <div className="font-semibold text-slate-800 dark:text-slate-100 line-clamp-1">
              {first ? first.title : 'Không có sản phẩm'}
            </div>
            <div className="text-slate-500 mt-0.5">
              Tổng {totalQty} thiết bị
              {record.items?.length > 1 ? ` (+${record.items.length - 1} sản phẩm khác)` : ''}
            </div>
          </div>
        );
      },
    },
    {
      title: 'Thanh toán & Tổng tiền',
      key: 'total',
      width: 190,
      render: (_, record) => (
        <div>
          <div className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
            {formatPrice(record.grandTotal)}
          </div>
          <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{record.paymentMethod}</div>
        </div>
      ),
    },
    {
      title: 'Trạng thái xử lý',
      key: 'status',
      align: 'right',
      width: 210,
      render: (_, record) => (
        <Select
          size="middle"
          value={record.status}
          onChange={(val) => updateOrderStatus(record.orderNo, val)}
          className="w-44 text-left"
          options={ORDER_STATUSES.map((st) => ({
            value: st,
            label: (
              <Tag color={ORDER_STATUS_TAG_COLOR[st] || 'default'} className="!m-0 !rounded-full font-semibold">
                {st}
              </Tag>
            ),
          }))}
        />
      ),
    },
  ];

  return (
    <div className="bg-slate-50/60 dark:bg-slate-950 min-h-[70vh]">
      {/* Top Admin Hero Strip */}
      <section className="relative overflow-hidden py-10 sm:py-12 bg-slate-950 text-white">
        <img
          src="/assets/images/gradients/selling-gradient.png"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <Tag color="cyan" className="!m-0 !rounded-full font-bold">
              <SafetyCertificateOutlined /> QUẢN TRỊ VIÊN HỆ THỐNG (ADMIN)
            </Tag>
            <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">
              Trung Tâm Quản Trị VoltMarket
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Quản lý toàn diện kho sản phẩm và theo dõi xử lý đơn hàng khách hàng. Mọi thay đổi được đồng bộ tức thì
              lên Trang chủ, Danh mục, Giỏ hàng và Lịch sử đơn của người dùng.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="primary"
              size="large"
              shape="round"
              icon={<PlusOutlined />}
              className="vm-btn-primary font-bold px-6"
              onClick={openCreateModal}
            >
              Thêm sản phẩm mới
            </Button>
            <Popconfirm
              title="Khôi phục danh mục gốc?"
              description={`Đặt lại toàn bộ ${INITIAL_PRODUCTS.length} sản phẩm mẫu mặc định của hệ thống.`}
              okText="Khôi phục"
              cancelText="Huỷ"
              onConfirm={resetProductsCatalog}
            >
              <Button size="large" shape="round" icon={<ReloadOutlined />} className="!bg-white/10 !text-white !border-white/25 hover:!bg-white/20">
                Khôi phục mẫu
              </Button>
            </Popconfirm>
            <Button
              size="large"
              shape="round"
              danger
              icon={<LogoutOutlined />}
              onClick={logoutAccount}
            >
              Đăng xuất
            </Button>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            size="large"
            items={[
              {
                key: 'products',
                label: (
                  <span className="inline-flex items-center gap-2 font-bold">
                    <AppstoreOutlined /> Quản lý Sản phẩm ({products.length})
                  </span>
                ),
                children: (
                  <div className="space-y-6 pt-2">
                    {/* Quick KPI Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-xs">
                        <div className="w-12 h-12 rounded-xl bg-indigo-600/10 text-indigo-600 dark:text-cyan-400 flex items-center justify-center text-xl">
                          <AppstoreOutlined />
                        </div>
                        <div>
                          <div className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                            {products.length}
                          </div>
                          <div className="text-xs font-semibold text-slate-500">Tổng số sản phẩm đang kinh doanh</div>
                        </div>
                      </div>
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-xs">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center text-xl">
                          <StarOutlined />
                        </div>
                        <div>
                          <div className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                            {featuredCount}
                          </div>
                          <div className="text-xs font-semibold text-slate-500">Sản phẩm tiêu điểm trang chủ</div>
                        </div>
                      </div>
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-xs">
                        <div className="w-12 h-12 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center text-xl">
                          <ThunderboltOutlined />
                        </div>
                        <div>
                          <div className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                            {flashCount}
                          </div>
                          <div className="text-xs font-semibold text-slate-500">Sản phẩm đang chạy Flash Sale</div>
                        </div>
                      </div>
                    </div>

                    {/* Filter & Search Bar */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-stretch md:items-center gap-3 shadow-xs">
                      <Input
                        size="large"
                        allowClear
                        prefix={<SearchOutlined className="text-slate-400" />}
                        placeholder="Tìm theo tên sản phẩm, mã SKU hoặc thương hiệu..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="flex-1 !rounded-full"
                      />
                      <div className="grid grid-cols-2 md:flex items-center gap-3">
                        <Select
                          size="large"
                          value={catFilter}
                          onChange={setCatFilter}
                          className="w-full md:w-48"
                          options={[
                            { value: 'all', label: 'Tất cả danh mục' },
                            ...CATEGORIES.map((c) => ({ value: c.id, label: c.shortName })),
                          ]}
                        />
                        <Select
                          size="large"
                          value={brandFilter}
                          onChange={setBrandFilter}
                          className="w-full md:w-44"
                          options={[
                            { value: 'all', label: 'Tất cả hãng' },
                            ...BRAND_PARTNERS.map((b) => ({ value: b.id, label: b.shortName })),
                          ]}
                        />
                      </div>
                    </div>

                    {/* Mobile Responsive Product List (< md) */}
                    <div className="md:hidden space-y-3">
                      {filteredProducts.length === 0 ? (
                        <div className="py-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                          <Empty description="Không có sản phẩm nào phù hợp" />
                        </div>
                      ) : (
                        filteredProducts.map((p) => (
                          <div
                            key={p.id}
                            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs"
                          >
                            <div className="flex gap-3">
                              <img src={p.image} alt={p.title} className="w-20 h-16 rounded-xl object-cover flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <Link
                                  to={`/product/${p.id}`}
                                  className="font-heading font-bold text-sm text-slate-900 dark:text-white line-clamp-2 leading-snug"
                                >
                                  {p.title}
                                </Link>
                                <div className="text-xs text-slate-500 mt-0.5">
                                  {p.brand} · {getCategoryName(p.category)}
                                </div>
                                <div className="font-heading font-extrabold text-sm text-indigo-600 dark:text-cyan-400 mt-1">
                                  {formatPrice(p.price)}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                              <Button size="small" shape="round" icon={<EditOutlined />} onClick={() => openEditModal(p)}>
                                Sửa
                              </Button>
                              <Popconfirm
                                title="Xoá sản phẩm này?"
                                okText="Xoá"
                                cancelText="Huỷ"
                                okButtonProps={{ danger: true }}
                                onConfirm={() => deleteProduct(p.id)}
                              >
                                <Button size="small" shape="round" danger icon={<DeleteOutlined />}>
                                  Xoá
                                </Button>
                              </Popconfirm>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Desktop Admin Table (md+) */}
                    <div className="hidden md:block rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
                      <Table
                        dataSource={filteredProducts}
                        columns={columns}
                        rowKey="id"
                        pagination={{ pageSize: 10, showSizeChanger: false }}
                        scroll={{ x: 860 }}
                      />
                    </div>
                  </div>
                ),
              },
              {
                key: 'orders',
                label: (
                  <span className="inline-flex items-center gap-2 font-bold">
                    <FileTextOutlined /> Quản lý Đơn hàng ({orders.length})
                  </span>
                ),
                children: (
                  <div className="space-y-6 pt-2">
                    {/* Orders KPI Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-xs">
                        <div className="w-12 h-12 rounded-xl bg-indigo-600/10 text-indigo-600 dark:text-cyan-400 flex items-center justify-center text-xl">
                          <FileTextOutlined />
                        </div>
                        <div>
                          <div className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                            {orders.length}
                          </div>
                          <div className="text-xs font-semibold text-slate-500">Tổng đơn hàng</div>
                        </div>
                      </div>
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-xs">
                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center text-xl">
                          <ClockCircleOutlined />
                        </div>
                        <div>
                          <div className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                            {pendingOrdersCount}
                          </div>
                          <div className="text-xs font-semibold text-slate-500">Chờ xác nhận</div>
                        </div>
                      </div>
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-xs">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-xl">
                          <CheckCircleOutlined />
                        </div>
                        <div>
                          <div className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                            {activeOrDoneOrdersCount}
                          </div>
                          <div className="text-xs font-semibold text-slate-500">Đang giao / Hoàn thành</div>
                        </div>
                      </div>
                      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center gap-4 shadow-xs">
                        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-xl">
                          <DollarOutlined />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xl font-extrabold font-heading text-slate-900 dark:text-white truncate">
                            {formatPrice(estimatedRevenue)}
                          </div>
                          <div className="text-xs font-semibold text-slate-500">Doanh thu ước tính</div>
                        </div>
                      </div>
                    </div>

                    {/* Order Filter Bar */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shadow-xs">
                      <Input
                        size="large"
                        allowClear
                        prefix={<SearchOutlined className="text-slate-400" />}
                        placeholder="Tìm theo mã đơn (VM-...), tên khách hàng hoặc email..."
                        value={orderQuery}
                        onChange={(e) => setOrderQuery(e.target.value)}
                        className="flex-1 !rounded-full"
                      />
                      <Select
                        size="large"
                        value={orderStatusFilter}
                        onChange={setOrderStatusFilter}
                        className="w-full sm:w-52"
                        options={[
                          { value: 'all', label: 'Tất cả trạng thái' },
                          ...ORDER_STATUSES.map((st) => ({ value: st, label: st })),
                        ]}
                      />
                    </div>

                    {/* Mobile Orders List (< lg) */}
                    <div className="lg:hidden space-y-3">
                      {filteredOrders.length === 0 ? (
                        <div className="py-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                          <Empty description="Không có đơn hàng nào phù hợp" />
                        </div>
                      ) : (
                        filteredOrders.map((o) => (
                          <div
                            key={o.orderNo}
                            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div>
                                <div className="font-heading font-extrabold text-sm text-indigo-600 dark:text-cyan-400">
                                  {o.orderNo}
                                </div>
                                <div className="text-xs text-slate-400">{o.date}</div>
                              </div>
                              <div className="font-heading font-extrabold text-sm text-slate-900 dark:text-white">
                                {formatPrice(o.grandTotal)}
                              </div>
                            </div>
                            <div className="text-xs space-y-1">
                              <div className="font-bold text-slate-800 dark:text-slate-100">
                                {o.customerName} · {o.customerEmail}
                              </div>
                              <div className="text-slate-500 line-clamp-1">{o.shippingAddress}</div>
                              <div className="text-slate-600 dark:text-slate-300">
                                {o.items?.[0]?.title} ({(o.items || []).reduce((s, it) => s + (it.qty || 1), 0)} SP)
                              </div>
                            </div>
                            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                              <span className="text-xs text-slate-500">Trạng thái:</span>
                              <Select
                                size="small"
                                value={o.status}
                                onChange={(val) => updateOrderStatus(o.orderNo, val)}
                                className="w-44"
                                options={ORDER_STATUSES.map((st) => ({
                                  value: st,
                                  label: (
                                    <Tag color={ORDER_STATUS_TAG_COLOR[st] || 'default'} className="!m-0 !rounded-full font-semibold">
                                      {st}
                                    </Tag>
                                  ),
                                }))}
                              />
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Desktop Orders Table (lg+) */}
                    <div className="hidden lg:block rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
                      <Table
                        dataSource={filteredOrders}
                        columns={orderColumns}
                        rowKey="orderNo"
                        pagination={{ pageSize: 10, showSizeChanger: false }}
                        scroll={{ x: 960 }}
                      />
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      {/* ==================== Add / Edit Product Modal ==================== */}
      <Modal
        title={
          <span className="font-heading font-bold text-lg">
            {editingProduct ? 'Chỉnh sửa thông tin sản phẩm' : 'Thêm sản phẩm công nghệ mới'}
          </span>
        }
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        footer={null}
        width={760}
        destroyOnHidden
      >
        <Form form={productForm} layout="vertical" onFinish={handleSaveProduct} className="pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <Form.Item
              name="title"
              label="Tên sản phẩm"
              className="sm:col-span-8"
              rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
            >
              <Input size="large" placeholder="VD: iPhone 16 Pro Max — Chính hãng VN/A 5G" />
            </Form.Item>
            <Form.Item name="sku" label="Mã SKU" className="sm:col-span-4">
              <Input size="large" placeholder="VD: VM-APL-16PM" />
            </Form.Item>
          </div>

          <Form.Item
            name="subtitle"
            label="Mô tả ngắn / Cấu hình tóm tắt"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả tóm tắt' }]}
          >
            <Input size="large" placeholder="VD: Màn hình 6.9 OLED 120Hz · Chip A18 Pro · Camera Tele 5x" />
          </Form.Item>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Form.Item name="category" label="Danh mục sản phẩm" rules={[{ required: true }]}>
              <Select
                size="large"
                options={CATEGORIES.map((c) => ({ value: c.id, label: c.name }))}
              />
            </Form.Item>
            <Form.Item name="brandId" label="Thương hiệu phân phối" rules={[{ required: true }]}>
              <Select
                size="large"
                options={BRAND_PARTNERS.map((b) => ({ value: b.id, label: b.name }))}
              />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Form.Item
              name="priceVnd"
              label="Giá bán thực tế (VNĐ)"
              rules={[{ required: true, message: 'Nhập giá bán' }]}
            >
              <InputNumber
                size="large"
                min={100000}
                step={500000}
                className="!w-full"
                formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
                parser={(v) => String(v || '').replace(/[^\d]/g, '')}
              />
            </Form.Item>
            <Form.Item name="prevPriceVnd" label="Giá niêm yết cũ (VNĐ)">
              <InputNumber
                size="large"
                min={0}
                step={500000}
                className="!w-full"
                formatter={(v) => `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
                parser={(v) => String(v || '').replace(/[^\d]/g, '')}
              />
            </Form.Item>
            <Form.Item name="discountBadge" label="Nhãn khuyến mãi">
              <Input size="large" placeholder="VD: -15%, GIẢM 2TR, MỚI" />
            </Form.Item>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-9 space-y-3">
              <Form.Item label="Chọn nhanh ảnh mẫu có sẵn" className="!mb-1">
                <Select
                  size="large"
                  placeholder="Chọn từ kho hình ảnh sản phẩm..."
                  options={PRESET_IMAGES}
                  value={PRESET_IMAGES.some((p) => p.value === watchedImage) ? watchedImage : undefined}
                  onChange={(val) => {
                    productForm.setFieldValue('image', val);
                    setPreviewImg(val);
                  }}
                />
              </Form.Item>
              <Form.Item
                name="image"
                label="Hoặc nhập đường dẫn hình ảnh"
                rules={[{ required: true, message: 'Vui lòng cung cấp ảnh sản phẩm' }]}
                className="!mb-0"
              >
                <Input
                  size="large"
                  placeholder="/assets/images/products/..."
                  onChange={(e) => setPreviewImg(e.target.value)}
                />
              </Form.Item>
            </div>
            <div className="sm:col-span-3 flex justify-center">
              <img
                src={previewImg || PRESET_IMAGES[0].value}
                alt="Xem trước"
                className="w-32 h-28 object-cover rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <Form.Item name="stockStatus" label="Trạng thái tồn kho">
              <Select
                size="large"
                options={[
                  { value: 'Sẵn hàng — Giao ngay hôm nay', label: 'Sẵn hàng — Giao ngay hôm nay' },
                  { value: 'Sắp hết — Chỉ còn vài máy', label: 'Sắp hết — Chỉ còn vài máy' },
                  { value: 'Đặt trước — Giao sau 2 ngày', label: 'Đặt trước — Giao sau 2 ngày' },
                ]}
              />
            </Form.Item>
            <Form.Item name="colorsText" label="Màu sắc (cách nhau dấu phẩy)">
              <Input size="large" placeholder="Titan Tự Nhiên, Titan Đen" />
            </Form.Item>
          </div>

          <Form.Item name="tagsText" label="Thẻ đặc điểm nổi bật (cách nhau dấu phẩy)">
            <Input size="large" placeholder="5G, OLED 120Hz, Chống ồn ANC" />
          </Form.Item>

          <Form.Item name="highlightsText" label="Điểm nổi bật chi tiết (mỗi dòng 1 ý)">
            <Input.TextArea rows={3} placeholder="Mỗi dòng nhập một điểm mạnh của thiết bị..." />
          </Form.Item>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 mb-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold">Hiển thị Nổi bật</span>
              <Form.Item name="featured" valuePropName="checked" noStyle>
                <Switch />
              </Form.Item>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold">Top Bán chạy tuần</span>
              <Form.Item name="weeklyBestSeller" valuePropName="checked" noStyle>
                <Switch />
              </Form.Item>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold">Đưa vào Flash Sale</span>
              <Form.Item name="flashDeal" valuePropName="checked" noStyle>
                <Switch />
              </Form.Item>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button size="large" shape="round" onClick={() => setModalOpen(false)}>
              Huỷ bỏ
            </Button>
            <Button htmlType="submit" type="primary" size="large" shape="round" className="vm-btn-primary font-bold px-8">
              {editingProduct ? 'Lưu cập nhật' : 'Tạo sản phẩm mới'}
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}
