import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import { CaseStudyView } from "@/components/CaseStudyView";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      type: "article",
      url: `/work/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.tagline,
    },
  };
}

async function CaseStudyContent({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const previousProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <CaseStudyView
      project={project}
      previousProject={previousProject}
      nextProject={nextProject}
    />
  );
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <Suspense
      fallback={
        <div className="site-container py-24">
          <div className="h-8 w-44 rounded-[12px] bg-surface" />
          <div className="mt-8 h-14 max-w-2xl rounded-[14px] bg-surface" />
          <div className="mt-12 aspect-[16/10] w-full rounded-[22px] bg-image-placeholder" />
        </div>
      }
    >
      <CaseStudyContent params={params} />
    </Suspense>
  );
}
