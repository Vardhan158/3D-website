import ProgramHero from "./ProgramHero";
import SitePage from "./SitePage";
import { DeploymentStoryCards } from "./DeploymentStoriesSection";

export default function SuccessStories() {
  return (
    <SitePage activePage="SUCCESS STORIES">
      <ProgramHero theme="cwdp" title="Success Stories" endTitle="Kaizentrix Global Solutions" />
      <section id="overview" className="mx-auto max-w-[1240px] scroll-mt-[var(--bar-height)] px-5 pt-12 pb-14 lg:pt-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <DeploymentStoryCards />
        </div>
      </section>
    </SitePage>
  );
}
