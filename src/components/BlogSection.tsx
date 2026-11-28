import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BLOG_POSTS, type BlogPost } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { BlogThumbnail } from './VisualPreview';

export function BlogSection() {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (!activePost) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activePost]);

  return (
    <section
      id="blog"
      className="border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-100/60 dark:bg-[#070B17] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Blog</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl text-balance">
              Notes on frontend craft, learning, and product builds
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <Reveal key={post.id} delayMs={idx * 70}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] hover:border-blue-500/50 transition-colors duration-200">
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  aria-label={`Read article: ${post.title}`}
                  className="block w-full overflow-hidden text-left focus-visible:outline-none"
                >
                  <BlogThumbnail post={post} />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-blue-600 dark:text-blue-400">
                        {post.topic}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{post.readTime}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                      {post.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActivePost(null)}
        >
          <article
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              aria-label="Close article reader"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-100 hover:border-blue-500 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <BlogThumbnail post={activePost} />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-blue-600 dark:text-blue-400">
                  {activePost.topic}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePost.date}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">{activePost.readTime}</span>
              </div>

              <h3
                id="blog-modal-title"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
              >
                {activePost.title}
              </h3>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {activePost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
