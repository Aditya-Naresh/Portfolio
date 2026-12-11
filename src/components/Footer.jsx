import { contactInfo } from "../constants";

const Footer = () => (
  <footer className="footer">
    <hr className="border-slate-200" />
    <div className="footer-container">
      <p className="text-sm text-slate-500">
        © {new Date().getFullYear()} Aditya Naresh · Software Developer, Pune, India
      </p>
      <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
        <a className="text-slate-600 hover:text-blue-600" href={`mailto:${contactInfo.email}`}>
          Email
        </a>
        <a className="text-slate-600 hover:text-blue-600" href={contactInfo.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a className="text-slate-600 hover:text-blue-600" href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="text-slate-600 hover:text-blue-600" href={contactInfo.leetcode} target="_blank" rel="noopener noreferrer">
          LeetCode
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
