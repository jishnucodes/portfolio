import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Marquee } from "@/components/Marquee";
import { ProjectCard } from "@/components/ProjectCard";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { About } from "@/components/About";
import { Resume } from "@/components/Resume";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { RevealSection, SlideInLabel } from "@/components/MotionPrimitives";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Marquee />

      <section
        id="work"
        aria-labelledby="work-heading"
        className="py-20 md:py-28"
      >
        <div className="site-container">
          <RevealSection className="max-w-2xl">
            <SlideInLabel>
              <p className="font-mono text-xs font-medium tracking-widest text-accent-ink uppercase">
                Selected Work
              </p>
            </SlideInLabel>
            <h2
              id="work-heading"
              className="mt-3 text-[32px] leading-[1.15] font-bold tracking-[-0.025em] text-text md:text-[44px]"
            >
              [Featured case studies]
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-text-muted md:text-[18px]">
              [Recent full-stack products engineered for speed, reliability, and long-term maintainability.]
            </p>
          </RevealSection>

          <div className="mt-12 flex flex-col gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Services />
      <Process />
      <About />
      <Resume />
      <Faq />
      <Contact />
    </>
  );
}
