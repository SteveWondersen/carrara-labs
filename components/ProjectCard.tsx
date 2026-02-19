import { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

function StatusBadge({ status }: { status: Project["status"] }) {
  const stageColors = {
    Live: "bg-green-100 text-green-800",
    Beta: "bg-blue-100 text-blue-800",
    Building: "bg-amber-100 text-amber-800",
    Parked: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium ${stageColors[status.stage]}`}
    >
      {status.type}: {status.stage}
    </span>
  );
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="flex flex-col bg-white/50 border border-carrara-dark/5">
      {/* Placeholder Image */}
      <div className="aspect-video bg-carrara-placeholder flex items-center justify-center">
        <span className="text-carrara-muted font-medium text-lg">
          {project.title}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="font-serif text-xl font-semibold">{project.title}</h3>
          <StatusBadge status={project.status} />
        </div>

        <p className="text-carrara-muted leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={project.primaryCTA.href}
            className="inline-flex items-center px-4 py-2 bg-carrara-dark text-carrara-cream text-sm font-medium hover:bg-carrara-dark/90 transition-colors"
          >
            {project.primaryCTA.text}
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          {project.secondaryCTA && (
            <a
              href={project.secondaryCTA.href}
              className="inline-flex items-center px-4 py-2 border border-carrara-dark/20 text-carrara-dark text-sm font-medium hover:bg-carrara-dark/5 transition-colors"
            >
              {project.secondaryCTA.text}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
