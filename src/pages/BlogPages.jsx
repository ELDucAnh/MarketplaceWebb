import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Avatar, Button, Empty, Form, Input, Tag, message } from 'antd';
import { ArrowRightOutlined, SearchOutlined } from '@ant-design/icons';
import { BLOG_POSTS, CATEGORIES } from '../data/electronicsData';
import BrandStrip from '../components/BrandStrip';
import { useStore } from '../context/StoreContext';

export function BlogGridPage() {
  const [selectedTag, setSelectedTag] = useState('Tất cả');
  const [query, setQuery] = useState('');

  const categories = ['Tất cả', ...Array.from(new Set(BLOG_POSTS.map((b) => b.category)))];
  const filtered = BLOG_POSTS.filter((p) => {
    const matchCat = selectedTag === 'Tất cả' || p.category === selectedTag;
    const matchQ =
      !query.trim() ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div>
      <section className="relative overflow-hidden py-12 sm:py-14 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <img
          src="/assets/images/gradients/breadcrumb-gradient-bg.png"
          alt=""
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-70 dark:opacity-25"
        />
        <div className="relative max-w-3xl mx-auto px-4 text-center space-y-4">
          <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white leading-snug">
            Phòng Lab Đánh Giá Phần Cứng &amp; Cẩm Nang Chọn Mua
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Các bài đọ sức camera độc lập, đo kiểm độ sáng tấm nền OLED và kiểm chứng thời lượng pin vi xử lý thực tế.
          </p>
          <div className="max-w-md mx-auto pt-1">
            <Input
              size="large"
              allowClear
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              prefix={<SearchOutlined className="text-slate-400" />}
              placeholder="Tìm bài test camera, tư vấn OLED, laptop..."
              className="!rounded-full !h-12 shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedTag(c)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                  selectedTag === c
                    ? 'bg-vm-gradient text-white shadow'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="py-14 px-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <Empty description="Không tìm thấy bài viết nào khớp với từ khoá tìm kiếm">
                <Button
                  type="primary"
                  shape="round"
                  className="vm-btn-primary"
                  onClick={() => {
                    setSelectedTag('Tất cả');
                    setQuery('');
                  }}
                >
                  Xem tất cả bài viết
                </Button>
              </Empty>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  className="group rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs hover:shadow-xl transition flex flex-col"
                >
                  <Link to={`/blog-details-sidebar?id=${post.id}`} className="h-52 overflow-hidden block">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                        <Tag color="purple" className="!m-0 !rounded-full font-semibold">
                          {post.category}
                        </Tag>
                        <span>{post.date} · {post.readTime}</span>
                      </div>
                      <h4 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2 leading-snug">
                        <Link to={`/blog-details-sidebar?id=${post.id}`} className="hover:text-indigo-600">
                          {post.title}
                        </Link>
                      </h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <Avatar src={post.authorAvatar} size={28} />
                        <span className="text-xs font-semibold">{post.author}</span>
                      </div>
                      <Link
                        to={`/blog-details-sidebar?id=${post.id}`}
                        className="text-xs font-bold text-indigo-600 dark:text-cyan-400 hover:underline"
                      >
                        Đọc bài viết <ArrowRightOutlined />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <BrandStrip />
    </div>
  );
}

export function BlogDetailsPage({ withSidebar = false }) {
  const [searchParams] = useSearchParams();
  const { products } = useStore();
  const postId = searchParams.get('id');
  const post = BLOG_POSTS.find((p) => p.id === postId) || BLOG_POSTS[0];
  const [commentForm] = Form.useForm();

  const [comments, setComments] = useState([
    {
      id: 1,
      author: 'Phan Tuấn Kiệt',
      date: '2 ngày trước',
      text: 'Bài phân tích dải tương phản động cực kỳ chi tiết — giúp mình chốt ngay bản 512GB nhân dịp đang có mã giảm giá Flash Sale.',
    },
  ]);

  const onComment = (vals) => {
    setComments((prev) => [...prev, { id: Date.now(), author: vals.name, date: 'Vừa xong', text: vals.text }]);
    commentForm.resetFields();
    message.success('Đã đăng bình luận của bạn!');
  };

  return (
    <div>
      <section className="py-10 lg:py-16">
        <div
          className={`mx-auto px-4 sm:px-6 grid grid-cols-1 ${
            withSidebar ? 'max-w-7xl lg:grid-cols-12 gap-10' : 'max-w-4xl'
          }`}
        >
          <article className={`${withSidebar ? 'lg:col-span-8' : ''} space-y-6 min-w-0`}>
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <Tag color="purple" className="!m-0 !rounded-full font-bold">
                  {post.category}
                </Tag>
                <span className="text-slate-500">{post.date} · {post.readTime}</span>
                {withSidebar ? (
                  <Link
                    to={`/blog-details?id=${post.id}`}
                    className="text-indigo-600 dark:text-cyan-400 font-semibold sm:ml-auto"
                  >
                    Chuyển sang chế độ Toàn khung →
                  </Link>
                ) : (
                  <Link
                    to={`/blog-details-sidebar?id=${post.id}`}
                    className="text-indigo-600 dark:text-cyan-400 font-semibold sm:ml-auto"
                  >
                    Chuyển sang chế độ Có thanh bên →
                  </Link>
                )}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white leading-snug">
                {post.title}
              </h1>
              <div className="flex items-center gap-3 pt-1">
                <Avatar src={post.authorAvatar} size={42} />
                <div>
                  <div className="font-bold text-sm">{post.author}</div>
                  <div className="text-xs text-slate-500">{post.authorRole}</div>
                </div>
              </div>
            </div>

            <img
              src={post.image}
              alt={post.title}
              className="w-full h-60 sm:h-96 object-cover rounded-3xl shadow-md"
            />

            <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              <p className="font-semibold text-base sm:text-lg text-slate-900 dark:text-white leading-relaxed">
                {post.excerpt}
              </p>
              {post.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold uppercase text-slate-400 mr-1">Chủ đề bài viết:</span>
              {post.tags.map((t) => (
                <Link
                  key={t}
                  to={`/products?q=${encodeURIComponent(t)}`}
                  className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:text-indigo-600"
                >
                  #{t}
                </Link>
              ))}
            </div>

            {/* Reader Comments */}
            <div className="pt-8 space-y-5">
              <h4 className="font-heading font-bold text-xl">Thảo luận độc giả ({comments.length})</h4>
              {comments.map((c) => (
                <div key={c.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-sm">
                    {c.author} <span className="text-xs font-normal text-slate-400">· {c.date}</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{c.text}</p>
                </div>
              ))}

              <Form
                form={commentForm}
                layout="vertical"
                onFinish={onComment}
                className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <h5 className="font-heading font-bold text-base mb-3">Để lại bình luận của bạn</h5>
                <Form.Item name="name" label="Tên của bạn" rules={[{ required: true, message: 'Vui lòng nhập tên' }]}>
                  <Input size="large" placeholder="Nhập họ tên của bạn" />
                </Form.Item>
                <Form.Item name="text" label="Nội dung bình luận" rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}>
                  <Input.TextArea rows={3} placeholder="Chia sẻ góc nhìn hoặc câu hỏi của bạn về bài đánh giá..." />
                </Form.Item>
                <Button htmlType="submit" type="primary" size="large" shape="round" className="vm-btn-primary font-semibold">
                  Đăng bình luận
                </Button>
              </Form>
            </div>
          </article>

          {withSidebar && (
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 p-6 space-y-4">
                <h5 className="font-heading font-bold text-lg">Bài đánh giá liên quan</h5>
                {BLOG_POSTS.filter((b) => b.id !== post.id)
                  .slice(0, 4)
                  .map((b) => (
                    <Link key={b.id} to={`/blog-details-sidebar?id=${b.id}`} className="flex items-center gap-3 group">
                      <img src={b.image} alt="" className="w-20 h-14 object-cover rounded-xl flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-heading font-bold text-xs sm:text-sm group-hover:text-indigo-600 line-clamp-2 leading-snug">
                          {b.title}
                        </div>
                        <span className="text-[11px] text-slate-400">{b.date}</span>
                      </div>
                    </Link>
                  ))}
              </div>

              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 p-6 space-y-2">
                <h5 className="font-heading font-bold text-lg mb-2">Danh mục sản phẩm</h5>
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    to={`/products?category=${c.id}`}
                    className="flex items-center justify-between py-1.5 text-sm hover:text-indigo-600"
                  >
                    <span>{c.name}</span>
                    <span className="text-xs text-slate-400">
                      ({products.filter((p) => p.category === c.id).length})
                    </span>
                  </Link>
                ))}
              </div>
            </aside>
          )}
        </div>
      </section>

      <BrandStrip />
    </div>
  );
}
