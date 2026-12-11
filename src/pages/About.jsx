import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import CTA from "../components/CTA";
import { experiences, openSourceContribution, skills } from "../constants";

const About = () => {
  return (
    <section className="max-container">
      <h1 className="head-text">
        Systems-focused <span className="blue-gradient_text font-semibold">Full Stack Engineer</span>
      </h1>
      <div className="mt-5 flex flex-col gap-3 text-slate-600">
        <p>
          I build full stack software for high-availability MedTech environments. My work spans Python backends, React interfaces, desktop applications, and real-time systems that communicate with laboratory hardware. I contribute to a global platform serving users across 35+ countries.
        </p>
      </div>

      <div className="py-10">
        <h2 className="subhead-text">Technical Skills</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm"
              title={skill.type}
            >
              <img src={skill.imageUrl} alt="" className="h-5 w-5 object-contain" />
              <span className="text-sm font-medium text-slate-700">{skill.name}</span>
            </div>
          ))}
          {[
            "FastAPI", "Django REST Framework", "Django Channels", "Electron",
            "WebSockets", "PostgreSQL", "MySQL", "Nginx", "Gunicorn", "CI/CD",
            "Python 2-to-3 modernization", "Hardware interfacing", "API caching",
          ].map((skill) => (
            <span key={skill} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="py-10">
        <h2 className="subhead-text">Professional Experience</h2>
        <div className="mt-10">
          <VerticalTimeline>
            {experiences.map((experience) => (
              <VerticalTimelineElement
                key={experience.company_name}
                date={experience.date}
                icon={
                  <div className="flex h-full w-full items-center justify-center">
                    <img src={experience.icon} alt="" className="h-[60%] w-[60%] object-contain" />
                  </div>
                }
                iconStyle={{ background: experience.iconBg }}
                contentStyle={{
                  borderBottom: "8px solid #dbeafe",
                  boxShadow: "none",
                }}
              >
                <h3 className="font-poppins text-xl font-semibold text-black">
                  {experience.title}
                </h3>
                <p className="!m-0 font-medium text-slate-600">{experience.company_name}</p>
                <ul className="my-5 ml-5 list-disc space-y-2">
                  {experience.points.map((point) => (
                    <li key={point} className="pl-1 text-sm leading-relaxed text-slate-600">
                      {point}
                    </li>
                  ))}
                </ul>
              </VerticalTimelineElement>
            ))}
          </VerticalTimeline>
        </div>
      </div>

      <div className="py-8">
        <h2 className="subhead-text">Open Source</h2>
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">{openSourceContribution.name}</h3>
          <ul className="mt-4 ml-5 list-disc space-y-2 text-sm leading-relaxed text-slate-600">
            {openSourceContribution.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>

      <hr className="border-slate-200" />
      <CTA />
    </section>
  );
};

export default About;
