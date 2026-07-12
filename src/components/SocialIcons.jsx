import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa";

function SocialIcons() {
  return (
    <div className="flex items-center gap-5 mt-8">

      <a
        href="https://github.com/"
        target="_blank"
        rel="noreferrer"
        className="text-3xl text-slate-700 hover:text-blue-600 transition duration-300"
      >
        <FaGithub />
      </a>

      <a
        href="https://linkedin.com/"
        target="_blank"
        rel="noreferrer"
        className="text-3xl text-slate-700 hover:text-blue-600 transition duration-300"
      >
        <FaLinkedin />
      </a>

      <a
        href="https://facebook.com/"
        target="_blank"
        rel="noreferrer"
        className="text-3xl text-slate-700 hover:text-blue-600 transition duration-300"
      >
        <FaFacebook />
      </a>

    </div>
  );
}

export default SocialIcons;