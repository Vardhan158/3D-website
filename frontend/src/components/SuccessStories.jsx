import React, { useState, useMemo, useEffect } from "react";
import ProgramHero from "./ProgramHero";
import SitePage from "./SitePage";
import { successStoriesData } from "../content/successStoriesMeta";
import { Search, Filter, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

export default function SuccessStories() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStream, setSelectedStream] = useState("All");
  const [previewIndex, setPreviewIndex] = useState(null);

  const streams = ["All", "Python Full Stack", "Java Full Stack", "AI & ML", "Data Engineering"];

  const filteredStories = useMemo(() => {
    return successStoriesData.filter((story) => {
      const matchesSearch =
        story.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        story.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
        story.college.toLowerCase().includes(searchQuery.toLowerCase()) ||
        story.stream.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStream = selectedStream === "All" || story.stream === selectedStream;
      return matchesSearch && matchesStream;
    });
  }, [searchQuery, selectedStream]);

  // Keyboard navigation for preview modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (previewIndex === null) return;
      if (e.key === "Escape") setPreviewIndex(null);
      if (e.key === "ArrowRight") {
        setPreviewIndex((prev) => (prev + 1) % filteredStories.length);
      }
      if (e.key === "ArrowLeft") {
        setPreviewIndex((prev) => (prev - 1 + filteredStories.length) % filteredStories.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewIndex, filteredStories.length]);

  return (
    <SitePage activePage="SUCCESS STORIES">
      <div className="[&>section]:h-[calc(130svh_-_var(--bar-height))]">
        <ProgramHero theme="cwdp" title="Success Stories" endTitle="Kaizentrix Global Solutions" summary="Explore verified deployment success stories of our graduate engineers." />
      </div>

      <section id="overview" className="mx-auto max-w-[1240px] scroll-mt-[var(--bar-height)] px-5 py-12 md:py-16">
        {/* Search and Filter Controls */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search by name, role, college..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#08245c] placeholder:text-slate-400 focus:outline-none focus:border-[#0056b3] focus:ring-2 focus:ring-[#0056b3]/20 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            <Filter size={16} className="text-slate-500 shrink-0 ml-1 mr-1" />
            {streams.map((stream) => (
              <button
                key={stream}
                type="button"
                onClick={() => setSelectedStream(stream)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  selectedStream === stream
                    ? "bg-[#0b3470] text-white border-[#0b3470] shadow-sm"
                    : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                }`}
              >
                {stream}
              </button>
            ))}
          </div>
        </div>

        {/* Stories Grid: 3 columns desktop, 2 columns tablet, 1 column mobile */}
        {filteredStories.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            <p className="text-lg font-semibold">No success stories match your search criteria.</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(""); setSelectedStream("All"); }}
              className="mt-4 px-4 py-2 bg-[#0b3470] text-white rounded-xl text-sm font-semibold hover:bg-[#08245c] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStories.map((story) => (
              <div
                key={story.id}
                onClick={() => {
                  const originalIndex = filteredStories.findIndex((s) => s.id === story.id);
                  setPreviewIndex(originalIndex);
                }}
                className="group relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-[0_4px_16px_rgba(8,36,92,0.06)] hover:shadow-[0_12px_28px_rgba(8,36,92,0.12)] transition-all duration-300 cursor-pointer flex flex-col"
              >
                <div className="relative bg-slate-100 aspect-[1/1.12] overflow-hidden flex items-center justify-center p-3">
                  <img
                    src={story.src}
                    alt={`${story.name} - ${story.designation}`}
                    loading="lazy"
                    className="w-full h-full object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#08245c]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <span className="bg-white/95 text-[#08245c] px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-1.5">
                      <ZoomIn size={16} /> View Full Preview
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-white border-t border-slate-100 flex flex-col gap-1">
                  <h3 className="text-base font-bold text-[#0b3470] m-0">{story.name}</h3>
                  <span className="text-xs font-semibold text-[#0056b3]">{story.designation}</span>
                  <span className="text-[11px] text-slate-500 truncate">{story.college}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Full-Resolution Image Preview Modal */}
      {previewIndex !== null && filteredStories[previewIndex] && (
        <div
          className="fixed inset-0 z-[1200] grid place-items-center bg-[#061930]/85 p-4 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewIndex(null)}
        >
          <div className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setPreviewIndex(null)}
              className="absolute -top-12 right-0 sm:right-4 z-10 grid size-10 place-items-center rounded-full bg-white text-[#08245c] shadow-lg hover:bg-slate-100 transition-colors border-0 cursor-pointer"
              aria-label="Close preview"
            >
              <X size={20} />
            </button>

            <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl max-h-[82vh] flex items-center justify-center p-4">
              <img
                src={filteredStories[previewIndex].src}
                alt={filteredStories[previewIndex].name}
                className="max-h-[75vh] max-w-[90vw] object-contain rounded-lg"
              />
            </div>

            <div className="mt-4 flex items-center justify-between w-full px-4 text-white">
              <div>
                <h4 className="text-lg font-bold m-0">{filteredStories[previewIndex].name}</h4>
                <p className="text-xs text-blue-200 m-0">{filteredStories[previewIndex].designation} • {filteredStories[previewIndex].college}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewIndex((prev) => (prev - 1 + filteredStories.length) % filteredStories.length)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors flex items-center gap-1 border-0 cursor-pointer"
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <span className="text-xs text-slate-300">
                  {previewIndex + 1} / {filteredStories.length}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewIndex((prev) => (prev + 1) % filteredStories.length)}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors flex items-center gap-1 border-0 cursor-pointer"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </SitePage>
  );
}
