import { FiGithub } from 'react-icons/fi';

const ProjectCard = ({ details }) => {
  return (
    <article className="flex flex-col h-full rounded-2xl border border-zinc-800 bg-zinc-950 p-6 transition-colors hover:border-zinc-600">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{details.projectName}</h3>
          <p className="text-sm text-zinc-400">{details.tagline}</p>
        </div>
        <a
          href={details.gitHubLink}
          target="_blank"
          rel="noreferrer"
          aria-label={`${details.projectName} on GitHub`}
          className="grid place-items-center h-10 w-10 shrink-0 rounded-lg border border-zinc-800 text-zinc-300 transition-colors hover:text-white hover:border-zinc-500"
        >
          <FiGithub aria-hidden="true" />
        </a>
      </div>
      <ul className="mt-4 flex-1 space-y-2 pl-5 list-disc marker:text-blue-400 text-zinc-300 leading-relaxed">
        {details.description?.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
        {details.tech?.map((t) =>
          <li key={t} className="text-xs font-medium text-blue-200 bg-blue-400/10 border border-blue-400/20 rounded-md px-2 py-1">{t}</li>
        )}
      </ul>
    </article>
  )
}

export default ProjectCard;
