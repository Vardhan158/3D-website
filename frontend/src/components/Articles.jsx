import ProgramHero from "./ProgramHero";
import { useEffect, useState, useMemo } from "react";
import { ArrowLeft, ArrowRight, Calendar, Clock, Filter } from "lucide-react";
import { collections } from "../content/articles";
import SitePage from "./SitePage";

function Cover({ post }) {
  return (
    <img
      src={`/images/${post.image}-corporate.webp`}
      alt=""
      loading="lazy"
      className="aspect-video w-full rounded-xl object-cover shadow-sm"
    />
  );
}

function Article({ post, title, allPosts, onBack }) {
  const relatedPosts = allPosts.filter(p => p.slug !== post.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-[800px] px-4 sm:px-0">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0056b3] hover:underline mb-4 bg-transparent border-0 cursor-pointer p-0"
      >
        <ArrowLeft size={16} /> All {title}
      </button>
      <div className="mt-4 flex items-center gap-3 text-xs font-semibold text-slate-500">
        <span className="uppercase tracking-wider text-[#0056b3] bg-blue-50 px-2.5 py-1 rounded-md">{post.category}</span>
        <span>•</span>
        <span className="flex items-center gap-1.5"><Calendar size={14} className="text-[#0056b3]" /> {post.date}</span>
        <span>•</span>
        <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#0056b3]" /> {post.readTime}</span>
      </div>
      <h1 className="mt-4 text-3xl leading-tight text-balance md:text-5xl font-bold text-[#08245c]">{post.title}</h1>
      <p className="my-6 text-lg text-slate-700 leading-relaxed">{post.summary}</p>
      <div className="mb-10">
        <Cover post={post} />
      </div>
      {post.sections.map(([heading, body]) => (
        <section key={heading} className="mt-10">
          <h2 className="mb-3 text-2xl font-bold text-[#08245c]">{heading}</h2>
          <p className="md:text-lg text-slate-700 leading-relaxed">{body}</p>
        </section>
      ))}
      {post.link && <a className="mt-8 inline-block text-[#0056b3] font-semibold hover:underline" href={post.link[0]}>{post.link[1]} &rarr;</a>}

      {/* Related Articles Section */}
      {relatedPosts.length > 0 && (
        <div className="mt-16 pt-10 border-t border-slate-200">
          <h3 className="text-xl font-bold text-[#0b3470] mb-6">Related {title}</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {relatedPosts.map(rel => (
              <a
                key={rel.slug}
                href={`?article=${rel.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  sessionStorage.setItem(`kgs_${title}_scroll`, String(window.scrollY));
                  window.history.pushState({ article: rel.slug }, "", `?article=${rel.slug}`);
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }}
                className="group flex flex-col rounded-2xl border border-slate-200 p-3 bg-white shadow-sm hover:shadow-md transition-all"
              >
                <div className="relative bg-slate-100 aspect-video rounded-xl overflow-hidden mb-3">
                  <Cover post={rel} />
                </div>
                <h4 className="text-base font-bold text-[#0b3470] group-hover:text-[#0056b3] transition-colors line-clamp-2">{rel.title}</h4>
                <span className="mt-3 text-xs font-semibold text-[#0056b3] flex items-center gap-1">Read article <ArrowRight size={14} /></span>
              </a>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

export default function Articles({ collection }) {
  const { title, intro, posts } = collections[collection];
  const [slug, setSlug] = useState(() => new URLSearchParams(window.location.search).get("article"));
  const selected = posts.find(post => post.slug === slug);
  const [selectedCategory, setSelectedCategory] = useState(() => {
    return sessionStorage.getItem(`kgs_${title}_category`) || "All";
  });

  useEffect(() => {
    const onPopState = () => {
      const currentSlug = new URLSearchParams(window.location.search).get("article");
      setSlug(currentSlug);
      if (!currentSlug) {
        const savedScroll = sessionStorage.getItem(`kgs_${title}_scroll`);
        if (savedScroll) {
          setTimeout(() => {
            window.scrollTo({ top: Number(savedScroll), behavior: "instant" });
          }, 50);
        }
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [title]);

  const categories = useMemo(() => {
    return ["All", ...new Set(posts.map(p => p.category))];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => selectedCategory === "All" || post.category === selectedCategory);
  }, [posts, selectedCategory]);

  useEffect(() => {
    sessionStorage.setItem(`kgs_${title}_category`, selectedCategory);
  }, [selectedCategory, title]);

  useEffect(() => {
    if (selected) {
      document.title = selected.title + " | KGS";
      document.querySelector('meta[name="description"]').content = selected.summary;
      window.scrollTo(0, 0);
    } else {
      const savedScroll = sessionStorage.getItem(`kgs_${title}_scroll`);
      if (savedScroll) {
        window.scrollTo({ top: Number(savedScroll), behavior: "instant" });
      }
    }
  }, [selected, title]);

  const handleSelectArticle = (e, articleSlug) => {
    e.preventDefault();
    sessionStorage.setItem(`kgs_${title}_scroll`, String(window.scrollY));
    window.history.pushState({ article: articleSlug }, "", `?article=${articleSlug}`);
    setSlug(articleSlug);
    window.scrollTo(0, 0);
  };

  const handleBackToList = () => {
    sessionStorage.setItem(`kgs_${title}_scroll`, String(window.scrollY));
    window.history.pushState({}, "", window.location.pathname);
    setSlug(null);
    setTimeout(() => {
      const savedScroll = sessionStorage.getItem(`kgs_${title}_scroll`);
      if (savedScroll) {
        window.scrollTo({ top: Number(savedScroll), behavior: "instant" });
      }
    }, 50);
  };

  return (
    <SitePage activePage={title.toUpperCase()}>
      {!selected && (
        <div className="[&>section]:h-[calc(110svh_-_var(--bar-height))]">
          <ProgramHero theme="cwdp" title={title} endTitle="Kaizentrix Global Solutions" />
        </div>
      )}
      <div id="overview" className="mx-auto scroll-mt-[var(--bar-height)] max-w-[1240px] px-5 py-10 lg:py-14">
        {selected ? <Article post={selected} title={title} allPosts={posts} onBack={handleBackToList} /> : (
          <>
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-5xl font-extrabold text-[#0b3470] uppercase tracking-tight">{title}</h1>
              <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 text-base md:text-lg text-balance">{intro}</p>
            </div>

            {/* Category Filter Tabs */}
            {categories.length > 2 && (
              <div className="mb-10 flex items-center justify-center gap-2 overflow-x-auto pb-2">
                <Filter size={16} className="text-slate-500 shrink-0 ml-1 mr-1" />
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                      selectedCategory === cat
                        ? "bg-[#0b3470] text-white border-[#0b3470] shadow-sm"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map(post => (
                <a
                  key={post.slug}
                  href={`?article=${post.slug}`}
                  onClick={(e) => handleSelectArticle(e, post.slug)}
                  className="group flex flex-col rounded-2xl border border-slate-200 p-3 text-inherit shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white"
                >
                  <div className="relative bg-slate-100 aspect-video rounded-xl overflow-hidden">
                    <Cover post={post} />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="uppercase tracking-widest text-[#0056b3] font-semibold">{post.category}</span>
                      <span className="flex items-center gap-1 text-[11px]"><Clock size={12} className="text-[#0056b3]" /> {post.readTime}</span>
                    </div>
                    <h2 className="my-2 text-xl font-bold text-[#0b3470] leading-snug group-hover:text-[#0056b3] transition-colors line-clamp-2">{post.title}</h2>
                    <p className="mb-4 text-sm text-slate-600 line-clamp-2 leading-relaxed">{post.summary}</p>
                    <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1.5"><Calendar size={13} className="text-[#0056b3]" /> {post.date}</span>
                      <span className="flex items-center gap-1 font-semibold text-[#0056b3] group-hover:translate-x-1 transition-transform">Read article <ArrowRight size={14} /></span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </SitePage>
  );
}
