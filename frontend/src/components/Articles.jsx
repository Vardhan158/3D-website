import ProgramHero from "./ProgramHero";
import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { collections } from "../content/articles";
import SitePage from "./SitePage";

function Cover({ post }) {
  return (
    <img
      src={`/images/${post.image}-corporate.webp`}
      alt=""
      className="aspect-video w-full rounded-xl object-cover"
    />
  );
}

function Article({ post, title }) {
  return (
    <article className="mx-auto max-w-3xl">
      <a href={window.location.pathname} className="inline-flex items-center gap-2 text-sm text-[#0056b3] hover:underline">
        <ArrowLeft size={16} /> All {title}
      </a>
      <div className="mt-10 text-sm uppercase tracking-widest text-[#0056b3]">{post.category}</div>
      <h1 className="mt-3 text-3xl leading-tight text-balance md:text-5xl">{post.title}</h1>
      <p className="my-6 text-lg">{post.summary}</p>
      <Cover post={post} />
      {post.sections.map(([heading, body]) => (
        <section key={heading} className="mt-9">
          <h2 className="mb-3 text-2xl">{heading}</h2>
          <p className="md:text-lg">{body}</p>
        </section>
      ))}
      {post.link && <a className="mt-8 inline-block text-[#0056b3] hover:underline" href={post.link[0]}>{post.link[1]} &rarr;</a>}
    </article>
  );
}

export default function Articles({ collection }) {
  const { title, intro, posts } = collections[collection];
  const slug = new URLSearchParams(window.location.search).get("article");
  const selected = posts.find(post => post.slug === slug);

  useEffect(() => {
    if (!selected) return;
    document.title = selected.title + " | KGS";
    document.querySelector('meta[name="description"]').content = selected.summary;
  }, [selected]);

  return (
    <SitePage activePage={title.toUpperCase()}>
      {!selected && (
        <div className="[&>section]:h-[calc(110svh_-_var(--bar-height))]">
          <ProgramHero theme="cwdp" title={title} endTitle="Kaizentrix Global Solutions" />
        </div>
      )}
      <div id="overview" className="mx-auto scroll-mt-[var(--bar-height)] max-w-[1240px] px-5 py-10 lg:py-14">
        {selected ? <Article post={selected} title={title} /> : (
          <>
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-5xl font-extrabold text-[#0b3470] uppercase tracking-tight">{title}</h1>
              <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 text-base md:text-lg text-balance">{intro}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map(post => (
                <a key={post.slug} href={`?article=${post.slug}`} className="group flex flex-col rounded-2xl border border-slate-200 p-3 text-inherit shadow-sm transition-shadow hover:shadow-lg bg-white">
                  <Cover post={post} />
                  <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
                    <span className="text-xs uppercase tracking-widest text-[#0056b3]">{post.category}</span>
                    <h2 className="my-3 text-xl leading-snug group-hover:text-[#0056b3]">{post.title}</h2>
                    <p className="mb-6 text-sm">{post.summary}</p>
                    <span className="mt-auto flex items-center gap-2 text-sm text-[#0056b3]">Read article <ArrowRight size={16} /></span>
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
