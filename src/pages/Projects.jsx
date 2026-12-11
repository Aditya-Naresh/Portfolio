import React from "react";
import { miniProjects, projects } from "../constants";
import CTA from "../components/CTA";

const LinkButton = ({ href, label, primary }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={primary ? "btn !w-auto" : "btn-outline"}
  >
    {label}
  </a>
);

const Projects = () => {
  return (
    <section className="max-container">
      <h1 className="head-text fade-up">
        My {""}
        <span className="blue-gradient_text font-semibold">Projects</span>
      </h1>
      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          Products I built end to end: real-time communication, e-commerce, and a web plus Android app, each with automated tests and CI.
        </p>
      </div>

      <div className="my-14 grid gap-10">
        {projects.map((project) => (
          <article key={project.name} className="card-surface p-6 sm:p-8">
            <div className="flex items-start gap-5">
              <div className="block-container h-14 w-14 shrink-0">
                <div className={`btn-back rounded-xl ${project.theme}`} />
                <div className="btn-front rounded-xl flex items-center justify-center">
                  <img
                    src={project.iconUrl}
                    alt=""
                    className="h-1/2 w-1/2 object-contain"
                  />
                </div>
              </div>
              <div>
                <h2 className="font-poppins text-2xl font-semibold">{project.name}</h2>
                <p className="mt-1 text-sm font-medium text-blue-600">{project.tagline}</p>
              </div>
            </div>

            <p className="mt-5 text-slate-600">{project.description}</p>

            <ul className="mt-4 ml-5 list-disc space-y-2 text-sm leading-relaxed text-slate-600">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.links.map((link) => (
                <LinkButton key={link.label} {...link} />
              ))}
            </div>
          </article>
        ))}
      </div>

      <h2 className="subhead-text">Also built</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {miniProjects.map((project) => (
          <div key={project.name} className="card-surface p-5">
            <h3 className="font-poppins text-lg font-semibold">{project.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <LinkButton key={link.label} {...link} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <hr className="mt-14 border-slate-200" />
      <CTA />
    </section>
  );
};

export default Projects;
