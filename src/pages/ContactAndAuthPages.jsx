import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Checkbox, Form, Input, Select, Segmented, Tag, message } from 'antd';
import {
  PhoneOutlined,
  MailOutlined,
  EnvironmentOutlined,
  GoogleOutlined,
  AppleFilled,
  LockOutlined,
  UserOutlined,
  CheckCircleFilled,
} from '@ant-design/icons';
import BrandStrip from '../components/BrandStrip';
import { useStore, ADMIN_DEMO_ACCOUNT, USER_DEMO_ACCOUNT } from '../context/StoreContext';

// ==================== /contact ====================
export function ContactPage() {
  const [form] = Form.useForm();
  const [searchParams] = useSearchParams();
  const topicParam = searchParams.get('topic') || 'sales';

  useEffect(() => {
    if (['sales', 'warranty', 'tradein', 'b2b'].includes(topicParam)) {
      form.setFieldValue('topic', topicParam);
    }
  }, [topicParam, form]);

  const handleSubmit = (vals) => {
    message.success(
      `Cảm ơn ${vals.name}! Phiếu hỗ trợ #VT-${Math.floor(1000 + Math.random() * 9000)} đã được tiếp nhận thành công.`
    );
    form.resetFields();
  };

  return (
    <div>
      <section className="relative overflow-hidden py-12 sm:py-14 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <img
          src="/assets/images/gradients/breadcrumb-gradient-bg.png"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-70 dark:opacity-25"
        />
        <div className="relative max-w-3xl mx-auto px-4 text-center space-y-2">
          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading leading-snug text-slate-900 dark:text-white">
            Liên Hệ Showroom, Doanh Nghiệp B2B &amp; Bảo Hành
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Trò chuyện trực tiếp cùng đội ngũ chuyên viên chứng chỉ Apple, Samsung và Máy trạm Đồ hoạ suốt 24/7.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading leading-snug text-slate-900 dark:text-white">
              Kết Nối Ngay Cùng Đội Ngũ Kỹ Sư VoltMarket
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
              Dù bạn cần tư vấn chọn cấu hình điện thoại phù hợp, xin báo giá lô thiết bị laptop cho doanh nghiệp hay
              kích hoạt đổi máy nhanh theo gói VoltCare+, chúng tôi luôn phản hồi trong vòng chưa đầy 15 phút.
            </p>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-600/10 text-indigo-600 flex items-center justify-center text-xl flex-shrink-0">
                  <PhoneOutlined />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Tổng đài Kỹ thuật &amp; Đơn hàng 24/7</div>
                  <a href="tel:18006886" className="font-heading font-bold text-lg hover:text-indigo-600">
                    1800 6886 (Miễn cước)
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-600 flex items-center justify-center text-xl flex-shrink-0">
                  <MailOutlined />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-500">Bộ phận Bảo hành &amp; Dự án Doanh nghiệp</div>
                  <a href="mailto:hotro@voltmarket.vn" className="font-heading font-bold text-base sm:text-lg hover:text-indigo-600 break-all">
                    hotro@voltmarket.vn
                  </a>
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-violet-500/10 text-violet-600 flex items-center justify-center text-xl flex-shrink-0">
                  <EnvironmentOutlined />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Trung tâm Trải nghiệm Flagship</div>
                  <div className="font-heading font-bold text-sm sm:text-base">
                    72 Lê Thánh Tôn, Phường Bến Nghé, Quận 1, TP.HCM
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-sm">
            <h4 className="font-heading font-bold text-xl mb-5">Gửi tin nhắn trực tiếp</h4>
            <Form form={form} layout="vertical" initialValues={{ topic: topicParam }} onFinish={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Form.Item name="name" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}>
                  <Input size="large" placeholder="Nhập họ tên của bạn" />
                </Form.Item>
                <Form.Item
                  name="email"
                  label="Địa chỉ Email"
                  rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ' }]}
                >
                  <Input size="large" placeholder="ban@congty.vn" />
                </Form.Item>
              </div>
              <Form.Item name="topic" label="Bộ phận tiếp nhận">
                <Select
                  size="large"
                  options={[
                    { value: 'sales', label: 'Tư vấn cấu hình sản phẩm & Khuyến mãi mua hàng' },
                    { value: 'warranty', label: 'Tra cứu vận đơn, Đổi trả & Bảo hành VoltCare+' },
                    { value: 'tradein', label: 'Định giá Thu cũ Đổi mới thiết bị' },
                    { value: 'b2b', label: 'Báo giá dự án Doanh nghiệp / Trường học số lượng lớn' },
                  ]}
                />
              </Form.Item>
              <Form.Item name="message" label="Nội dung cần hỗ trợ" rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
                <Input.TextArea rows={4} placeholder="Vui lòng ghi kèm tên thiết bị hoặc mã đơn hàng (nếu có)..." />
              </Form.Item>
              <Button htmlType="submit" type="primary" size="large" shape="round" block className="vm-btn-primary font-bold !h-12">
                Gửi yêu cầu hỗ trợ
              </Button>
            </Form>
          </div>
        </div>
      </section>

      <BrandStrip />
    </div>
  );
}

// ==================== /login & /register (Unified inside StoreLayout) ====================
export function AuthPage({ mode = 'login' }) {
  const { loginAccount, registerAccount, currentUser, isAdmin, logoutAccount } = useStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const isRegister = mode === 'register';
  const defaultRole = searchParams.get('role') === 'user' ? 'user' : 'admin';
  const [loginRole, setLoginRole] = useState(isRegister ? 'user' : defaultRole);

  useEffect(() => {
    if (isRegister) {
      setLoginRole('user');
      form.setFieldsValue({ fullName: '', email: '', password: '' });
    } else if (loginRole === 'admin') {
      form.setFieldsValue({
        email: ADMIN_DEMO_ACCOUNT.email,
        password: ADMIN_DEMO_ACCOUNT.password,
      });
    } else {
      form.setFieldsValue({
        email: USER_DEMO_ACCOUNT.email,
        password: USER_DEMO_ACCOUNT.password,
      });
    }
  }, [isRegister, loginRole, form]);

  const onFinish = (vals) => {
    if (isRegister) {
      const res = registerAccount({ fullName: vals.fullName, email: vals.email });
      if (res.ok) navigate('/');
      return;
    }
    const res = loginAccount({ email: vals.email, password: vals.password, mode: loginRole });
    if (res.ok) {
      navigate(res.role === 'admin' ? '/admin' : '/');
    }
  };

  return (
    <section className="relative overflow-hidden py-12 sm:py-16 bg-slate-50/70 dark:bg-slate-950">
      <img
        src="/assets/images/gradients/breadcrumb-gradient-bg.png"
        alt=""
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-55 dark:opacity-20"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-5">
          <Tag color="purple" className="!m-0 !rounded-full font-bold uppercase px-3 py-0.5">
            {isRegister ? 'Thành viên VoltMarket' : loginRole === 'admin' ? 'Cổng Quản trị Admin' : 'Đăng nhập Mua sắm'}
          </Tag>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-heading leading-snug text-slate-900 dark:text-white">
            {isRegister
              ? 'Mở Tài Khoản Mua Sắm Chung Trên VoltMarket'
              : loginRole === 'admin'
              ? 'Quản Trị Sản Phẩm Dành Cho Admin'
              : 'Đăng Nhập Tài Khoản Khách Hàng'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {loginRole === 'admin' && !isRegister
              ? 'Tài khoản Quản trị viên có quyền thêm mới, chỉnh sửa cấu hình/giá bán và xoá sản phẩm trực tiếp trên toàn hệ thống.'
              : 'Khách hàng sau khi đăng nhập sẽ tiếp tục trải nghiệm mua sắm, lưu yêu thích và đặt hàng trực tiếp trên giao diện cửa hàng chung.'}
          </p>

          <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200 pt-1">
            <li className="flex items-start gap-2.5">
              <CheckCircleFilled className="!text-indigo-600 mt-1 flex-shrink-0" />
              <span>Đồng bộ giỏ hàng, danh sách yêu thích &amp; bảng so sánh cấu hình</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircleFilled className="!text-indigo-600 mt-1 flex-shrink-0" />
              <span>Quản trị viên (Admin) thao tác Thêm / Sửa / Xoá sản phẩm tức thì</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircleFilled className="!text-indigo-600 mt-1 flex-shrink-0" />
              <span>Trải nghiệm liền mạch trên cùng một giao diện chung không rườm rà</span>
            </li>
          </ul>
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-9 shadow-lg space-y-6">
          {currentUser && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                Đang đăng nhập: <strong>{currentUser.name}</strong>{' '}
                <Tag color={isAdmin ? 'purple' : 'cyan'} className="!ml-1 !rounded-full font-bold">
                  {isAdmin ? 'Admin' : 'Khách hàng'}
                </Tag>
              </div>
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Link to="/admin">
                    <Button size="small" type="primary" shape="round" className="vm-btn-primary">
                      Vào Quản trị SP
                    </Button>
                  </Link>
                )}
                <Button size="small" shape="round" onClick={logoutAccount}>
                  Đăng xuất
                </Button>
              </div>
            </div>
          )}

          {!isRegister && (
            <div className="flex justify-center">
              <Segmented
                block
                size="large"
                value={loginRole}
                onChange={setLoginRole}
                options={[
                  {
                    label: (
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <LockOutlined /> Quản trị viên (Admin)
                      </span>
                    ),
                    value: 'admin',
                  },
                  {
                    label: (
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <UserOutlined /> Khách hàng (User)
                      </span>
                    ),
                    value: 'user',
                  },
                ]}
                className="w-full"
              />
            </div>
          )}

          {!isRegister && (
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
              {loginRole === 'admin' ? (
                <span>
                  Tài khoản Admin mẫu: <strong>{ADMIN_DEMO_ACCOUNT.email}</strong> / Mật khẩu:{' '}
                  <strong>{ADMIN_DEMO_ACCOUNT.password}</strong>
                </span>
              ) : (
                <span>
                  Tài khoản Khách hàng mẫu: <strong>{USER_DEMO_ACCOUNT.email}</strong> / Mật khẩu:{' '}
                  <strong>{USER_DEMO_ACCOUNT.password}</strong> (dùng UI cửa hàng chung)
                </span>
              )}
            </div>
          )}

          <Form form={form} layout="vertical" onFinish={onFinish}>
            {isRegister && (
              <Form.Item name="fullName" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
                <Input size="large" placeholder="Nguyễn Minh Hoàng" />
              </Form.Item>
            )}
            <Form.Item
              name="email"
              label="Địa chỉ Email"
              rules={[{ required: true, type: 'email', message: 'Vui lòng nhập email hợp lệ' }]}
            >
              <Input size="large" placeholder="ban@voltmarket.vn" />
            </Form.Item>
            <Form.Item
              name="password"
              label="Mật khẩu"
              rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
            >
              <Input.Password size="large" placeholder="Tối thiểu 6 ký tự" />
            </Form.Item>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 text-xs">
              <Checkbox defaultChecked>
                {isRegister ? 'Đồng ý Điều khoản & Chính sách bảo hành' : 'Duy trì đăng nhập'}
              </Checkbox>
              {!isRegister && (
                <button
                  type="button"
                  onClick={() => message.info('Đã gửi hướng dẫn khôi phục mật khẩu vào email của bạn!')}
                  className="text-indigo-600 font-semibold hover:underline cursor-pointer"
                >
                  Quên mật khẩu?
                </button>
              )}
            </div>

            <Button htmlType="submit" type="primary" size="large" shape="round" block className="vm-btn-primary font-bold !h-12">
              {isRegister
                ? 'Tạo tài khoản & Mua sắm ngay'
                : loginRole === 'admin'
                ? 'Đăng nhập Quản trị sản phẩm'
                : 'Đăng nhập & Mua sắm'}
            </Button>
          </Form>

          {(isRegister || loginRole === 'user') && (
            <div className="grid grid-cols-2 gap-3">
              <Button
                size="large"
                shape="round"
                icon={<GoogleOutlined />}
                onClick={() => {
                  loginAccount({ email: USER_DEMO_ACCOUNT.email, password: USER_DEMO_ACCOUNT.password, mode: 'user' });
                  navigate('/');
                }}
              >
                Google
              </Button>
              <Button
                size="large"
                shape="round"
                icon={<AppleFilled />}
                onClick={() => {
                  loginAccount({ email: USER_DEMO_ACCOUNT.email, password: USER_DEMO_ACCOUNT.password, mode: 'user' });
                  navigate('/');
                }}
              >
                Apple ID
              </Button>
            </div>
          )}

          <p className="text-center text-sm text-slate-500 pt-2">
            {isRegister ? (
              <>
                Đã có tài khoản?{' '}
                <Link to="/login" className="font-bold text-indigo-600 underline">
                  Đăng nhập ngay
                </Link>
              </>
            ) : (
              <>
                Khách hàng mới?{' '}
                <Link to="/register" className="font-bold text-indigo-600 underline">
                  Đăng ký tài khoản miễn phí
                </Link>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
