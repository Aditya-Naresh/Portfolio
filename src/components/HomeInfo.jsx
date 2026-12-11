import { Link } from "react-router-dom";
import { arrow } from "../assets/icons";

const InfoBox = ({ text, link, btnText }) => (
  <div className="info-box">
    <p className="font-medium sm:text-xl text-center">{text}</p>
    <Link to={link} className="neo-brutalism-white neo-btn">
      {btnText}
      <img src={arrow} className="w-4 h-4 object-contain" />
    </Link>
  </div>
);

const renderContent = {
  1: (
    <div className="mx-5 flex flex-col items-center gap-3">
      <h1 className="sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white">
        Hi, I am <span className="font-semibold">Aditya</span> 👋
        <br />A Software Developer building Python, Django and React products.
        <br />
        <span className="text-sm sm:text-base opacity-90">
          Healthtech backends, real-time apps, web and Android.
        </span>
      </h1>
      <span className="open-pill">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        Open to roles worldwide · Willing to relocate · Immediate joiner
      </span>
    </div>
  ),
  2: (
    <InfoBox
      text="Production healthtech experience, plus products I built end to end"
      link={"/about"}
      btnText={"Learn More"}
    />
  ),
  3: (
    <InfoBox
      text="Real-time chat and video, an e-commerce platform, and an Android app. Want to see them?"
      link={"/projects"}
      btnText={"See My Work"}
    />
  ),
  4: (
    <InfoBox
      text="Hiring a Python or full-stack developer? I'm just a message away"
      link={"/contact"}
      btnText={"Let's Talk"}
    />
  ),
};

const HomeInfo = ({ currentStage }) => {
  return renderContent[currentStage] || null;
};

export default HomeInfo;
