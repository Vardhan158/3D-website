import ProgramHero from "./ProgramHero";
import { useEffect, useState, useMemo } from "react";
import { ArrowLeft, ArrowRight, Calendar, Clock, Filter } from "lucide-react";
import { collections } from "../content/articles";
import SitePage from "./SitePage";

function Cover({ post, card = false }) {
  return (
    <img
      src={`/images/${post.image}-corporate.webp`}
      alt=""
      loading="lazy"
      className={`block aspect-video w-full bg-slate-100 object-cover ${card ? "" : "rounded-xl shadow-sm"}`}
    />
  );
}

function Metadata({ post }) {
  if (post.link || (!post.date && !post.readTime)) return null;
  return (
    <span className="flex flex-wrap items-center gap-3 text-[13px] font-normal text-slate-600">
      {post.date && <span className="inline-flex items-center gap-1.5"><Calendar aria-hidden="true" size={15} />{post.date}</span>}
      {post.readTime && <span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" size={15} />{post.readTime}</span>}
    </span>
  );
}

function ArticleCard({ post, onSelect, related = false }) {
  const [href, action] = post.link ?? [`?article=${post.slug}`, "Read article"];
  const Heading = related ? "h4" : "h2";
  return (
    <a
      href={href}
      onClick={event => onSelect(event, post)}
      className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#dbe5f1] bg-white shadow-[0_4px_16px_rgba(8,36,92,0.06)] hover:border-blue-200 hover:shadow-[0_10px_26px_rgba(8,36,92,0.12)] motion-safe:transition-[translate,box-shadow,border-color] motion-safe:duration-200 motion-safe:hover:-translate-y-[4px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#0056b3]"
    >
      <Cover post={post} card />
      <div className="flex flex-1 flex-col p-5 xl:p-6">
        {!related && (
          <span className="mb-3 self-start rounded-full bg-[#eaf3ff] px-3 py-1 text-xs font-semibold leading-5 text-[#064c9a]">
            {post.category}
          </span>
        )}
        <Heading className="text-lg font-semibold leading-[1.35] text-[#08245c] group-hover:text-[#0056b3] md:min-h-[2.7em] xl:text-xl">
          {post.title}
        </Heading>
        {!related && <p className="mt-2 text-[15px]">{post.summary}</p>}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4">
            {!related && <Metadata post={post} />}
            <span className="ml-auto inline-flex items-center gap-2 text-sm font-semibold text-[#0056b3] underline-offset-4 group-hover:underline group-focus-visible:underline">
              {action} <ArrowRight size={17} aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </a>
  );
}

function Article({ post, title, allPosts, onBack, onSelect }) {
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
        <Metadata post={post} />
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
              <ArticleCard key={rel.slug} post={rel} onSelect={onSelect} related />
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

  const showFilters = collection !== "news" && categories.length > 2;
  const filteredPosts = useMemo(() => {
    if (!showFilters) return posts;
    return posts.filter(post => selectedCategory === "All" || post.category === selectedCategory);
  }, [posts, selectedCategory, showFilters]);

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

  const handleSelectArticle = (e, post) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (!selected) sessionStorage.setItem(`kgs_${title}_scroll`, String(window.scrollY));
    if (post.link) return;
    e.preventDefault();
    const articleSlug = post.slug;
    window.history.pushState({ article: articleSlug }, "", `?article=${articleSlug}`);
    setSlug(articleSlug);
    window.scrollTo(0, 0);
  };

  const handleBackToList = () => {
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
        {selected ? <Article post={selected} title={title} allPosts={posts} onBack={handleBackToList} onSelect={handleSelectArticle} /> : (
          <>
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-5xl font-extrabold text-[#0b3470] uppercase tracking-tight">{title}</h1>
              <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 text-base md:text-lg text-balance">{intro}</p>
            </div>

            {/* Category Filter Tabs */}
            {showFilters && (
              <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
                <Filter size={16} className="text-slate-500 shrink-0 ml-1 mr-1" />
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0056b3] ${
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

            <div className="grid gap-6 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map(post => (
                <ArticleCard key={post.slug} post={post} onSelect={handleSelectArticle} />
              ))}
            </div>
          </>
        )}
      </div>
    </SitePage>
  );
}
