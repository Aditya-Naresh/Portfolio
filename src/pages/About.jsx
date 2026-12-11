import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import CTA from "../components/CTA";
import {
  earlierExperience,
  education,
  experiences,
  highlights,
  openSourceContribution,
  skillGroups,
} from "../constants";

const About = () => {
  return (
    <section className="max-container">
      <div className="fade-up">
        <span className="open-pill">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Open to roles in India and the Gulf · Immediate joiner · Willing to relocate
        </span>
        <h1 className="head-text mt-5">
          Software Developer building{" "}
          <span className="blue-gradient_text font-semibold">healthtech backends and real-time apps</span>
        </h1>
        <div className="mt-5 flex flex-col gap-3 text-slate-600">
          <p>
            I build full stack software for high-availability MedTech environments. My work spans Python backends, React interfaces, desktop applications, and real-time systems that communicate with laboratory hardware. I contribute to a global platform serving users across 35+ countries.
          </p>
          <p>
            Outside work I build products end to end, from the Django API and CI pipeline to the React web app and an Android app.
          </p>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {highlights.map((item) => (
          <div key={item.label} className="card-surface p-5">
            <p className="blue-gradient_text font-poppins text-3xl font-bold">{item.value}</p>
            <p className="mt-2 text-sm leading-snug text-slate-600">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="py-12">
        <h2 className="subhead-text">Technical Skills</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="card-surface p-5">
              <h3 className="font-poppins text-sm font-semibold uppercase tracking-wide text-slate-500">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span key={item.name} className="chip">
                    <img src={item.icon} alt="" className="h-5 w-5 object-contain" loading="lazy" />
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="py-6">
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

      <div className="py-10">
        <h2 className="subhead-text">Earlier Experience</h2>
        <p className="mt-3 text-sm text-slate-500">
          Before software I worked in operations, logistics and hospitality, including a stint in Qatar. It taught me accuracy, customer handling and working under pressure.
        </p>
        <ol className="mt-6 space-y-4 border-l-2 border-blue-100 pl-6">
          {earlierExperience.map((item) => (
            <li key={item.title} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-blue-500 bg-white" />
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{item.date}</p>
              <h3 className="font-poppins text-base font-semibold text-slate-900">{item.title}</h3>
              {item.detail && (
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
              )}
            </li>
          ))}
        </ol>
      </div>

      <div className="py-6">
        <h2 className="subhead-text">Education</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <div key={item.title} className="card-surface p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{item.date}</p>
              <h3 className="mt-1 font-poppins text-base font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600">{item.place}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="py-8">
        <h2 className="subhead-text">Open Source</h2>
        <div className="card-surface mt-5 p-6">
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
