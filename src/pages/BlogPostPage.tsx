import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { BLOG_POSTS, BRAND_CONFIG } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export function BlogPostPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="py-20 max-w-3xl mx-auto px-4 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold uppercase text-[#1F2937]">
          Article Not Found
        </h1>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#D62828] text-white text-sm font-semibold"
        >
          Back to Blog
        </Link>
      </section>
    );
  }

  return (
    <>
      <PageMeta title={post.title} description={post.excerpt} />

      <article className="bg-[#FAFAF7] py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <Breadcrumbs items={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />
            <p className="text-xs font-semibold text-[#6B7280] mb-2">
              <span className="text-[#D62828] uppercase">{post.category}</span> · {post.tradeLabel}{' '}
              · {post.date} · {post.readTime}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937] leading-tight">
              {post.title}
            </h1>
            <p className="text-sm text-[#6B7280] mt-3">
              Written by <strong className="text-[#1F2937]">{post.author}</strong>, {post.authorRole}
            </p>
          </div>

          <div className="aspect-[16/9] rounded-[10px] overflow-hidden border border-gray-200">
            <SafeImage src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </div>

          <p className="text-lg text-[#262B33] font-medium leading-relaxed">{post.excerpt}</p>

          <div className="space-y-6">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h2 className="font-display text-2xl font-bold uppercase text-[#1F2937]">
                  {sec.heading}
                </h2>
                <p className="text-base text-[#262B33] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>

          <div className="p-6 rounded-[10px] bg-[#1F2937] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold uppercase">
                Need a Licensed Technician to Inspect This?
              </h2>
              <p className="text-xs text-gray-300 mt-1">
                Book same-day diagnostics or use code SAVE50 for $50 off repairs $250+.
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <a
                href={BRAND_CONFIG.phoneHref}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-[#D62828] text-white text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>{BRAND_CONFIG.phoneDisplay}</span>
              </a>
              <Link
                to="/request-service"
                className="px-4 py-2.5 rounded-[10px] bg-white text-[#1F2937] text-sm font-semibold"
              >
                Book Online
              </Link>
            </div>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F2937] hover:text-[#D62828]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>
      </article>
    </>
  );
}
