import Image from 'next/image';
import type { Project } from '@/data/projects';

/** A real job shown as photos + video. Server component: no JS shipped beyond the <video> tag. */
export function ProjectGallery({ project, eyebrow = 'Recent job' }: { project: Project; eyebrow?: string }) {
  return (
    <section aria-labelledby={`project-${project.id}`} className="w-full">
      <p className="text-sm font-semibold uppercase tracking-wide text-purple">{eyebrow}</p>
      <h2 id={`project-${project.id}`} className="mt-1 font-display text-2xl font-semibold leading-tight text-charcoal md:text-3xl">
        {project.title} · {project.city}
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-charcoal/80 md:text-base">{project.summary}</p>
      <ul className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3">
        {project.media.map((m) => (
          <li key={m.src} className="overflow-hidden rounded-xl bg-white ring-1 ring-charcoal/10">
            <div className="relative aspect-[3/4] bg-charcoal/5">
              {m.kind === 'video' ? (
                <video
                  src={m.src}
                  poster={m.poster}
                  aria-label={m.alt}
                  className="h-full w-full object-cover"
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="none"
                  controls
                />
              ) : (
                <Image src={m.src} alt={m.alt} fill sizes="(max-width: 768px) 50vw, 300px" className="object-cover" />
              )}
            </div>
            <p className="px-3 py-2 text-xs font-medium text-charcoal/80 md:text-sm">{m.caption}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
