import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';

export function BlogPage() {
  const [category, setCategory] = useState<'all' | BlogPost['category']>('all');

  const posts =
    category === 'all' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <>
      <PageMeta
        title="Home Tips Blog & Maintenance Guides"
        description="Practical plumbing, electrical, storm preparation, and energy-saving advice written by Austin licensed master technicians."
      />

      <section className="bg-[#EEF1F4] py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: 'Blog & Home Tips' }]} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#1F2937]">
                Homeowner Tips &amp; Maintenance Blog
              </h1>
              <p className="text-base text-[#6B7280] mt-2">
                Field-tested advice from our licensed plumbers, electricians, and roofers.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1 p-1 bg-white rounded-[10px] border border-gray-200 self-start">
              {(
                ['all', 'Maintenance Tips', 'Warning Signs', 'Storm Prep', 'Energy Saving'] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-2 rounded-[8px] text-xs font-semibold cursor-pointer ${
                    category === cat
                      ? 'bg-[#D62828] text-white'
                      : 'text-[#262B33] hover:bg-[#EEF1F4]'
                  }`}
                >
                  {cat === 'all' ? 'All Guides' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group bg-white rounded-[10px] border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="aspect-[16/9] bg-[#EEF1F4] overflow-hidden">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-xs text-[#6B7280] mb-1.5">
                    <span className="font-semibold text-[#D62828]">{post.category}</span> ·{' '}
                    {post.tradeLabel} · {post.date} · {post.readTime}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#1F2937] group-hover:text-[#D62828] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#6B7280] mt-2 leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#1F2937]">
                  <span>
                    By {post.author}, {post.authorRole}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#D62828]">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
