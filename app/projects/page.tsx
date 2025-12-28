import { SectionHeading } from "@/components/ui";
import { ProjectsClient } from "@/app/projects/ProjectsClient";

export const metadata = {
  title: "Projects"
};

export default function ProjectsPage() {
  return (
    <div className="section-padding">
      <div className="container-base space-y-10">
        <SectionHeading
          eyebrow="Portfolio"
          title="Projects"
          subtitle="Filter by focus area and explore deeper case studies for each build."
        />
        <ProjectsClient />
      </div>
    </div>
  );
}
