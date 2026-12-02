export default function AboutMe() {
  return (
    <div className="flex flex-col md:flex-row w-full min-h-screen px-6 md:px-16 2xl:px-24 bg-background gap-8 2xl:gap-20 2xl:max-w-[2200px] 2xl:mx-auto">

      {/* Left Column */}
      <div className="flex-1 flex flex-col justify-start md:justify-center pt-32 md:pt-0 md:pb-24 text-center md:text-left space-y-6 md:space-y-8">
        {/* Greeting */}
        <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-sans font-medium text-gray-300">
          Hey, I'm Vishal
        </h2>

        {/* Role */}
        <h1
          className="text-5xl md:text-6xl 2xl:text-7xl font-serif font-extrabold leading-tight"
          style={{ color: "#ff4d6d" }}
        >
          A Software Developer & <br /> Data Engineer
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-xl 2xl:text-2xl font-sans text-gray-400 max-w-lg 2xl:max-w-xl">
          Transforming{" "}
          <span className="font-semibold" style={{ color: "#ff4d6d" }}>
            novel ideas
          </span>{" "}
          into applications that captivate, engage, and{" "}
          <span className="font-semibold" style={{ color: "#ff4d6d" }}>
            enhance experiences
          </span>.
        </p>
      </div>


      {/* Center Column: Image */}
      <div className="flex-[0.8] 2xl:flex-[1.5] flex justify-center md:self-end">
        <div className="w-[440px] md:w-[520px] lg:w-[620px] 2xl:w-full 2xl:max-w-[900px] h-auto overflow-hidden">
          <img
            src="/images/about/profile.jpg"
            alt="About Me"
            className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
            style={{
              objectPosition: "center 25%",
              opacity: 0.85,
            }}
          />
        </div>
      </div>


      {/* Right Column */}
      <div className="flex-1 flex flex-col justify-start md:justify-center pt-40 md:pt-0 md:pb-24 max-w-md md:max-w-lg 2xl:max-w-none text-gray-300 leading-relaxed mx-auto md:mx-0 text-base md:text-lg 2xl:text-xl space-y-6 md:space-y-8 2xl:space-y-10 text-justify">

        <p>
          🎓 I'm a <span className="font-semibold text-[#ff4d6d]">PES University</span> graduate and now a working professional with over a year of <span className="font-semibold text-[#ff4d6d]">full-time experience</span> and a year of <span className="font-semibold text-[#ff4d6d]">internship experience</span>. I enjoy building <span className="font-semibold text-[#ff4d6d]">products and applications</span> that solve real problems.
        </p>

        <p>
          🤖 I've worked on several projects across the ever-evolving world of <span className="font-serif font-bold text-[#ff4d6d]">AI</span>, and I'm always exploring where it can <span className="font-semibold text-[#ff4d6d]">speed up and optimize everyday workflows</span>. I also love <span className="font-semibold text-[#ff4d6d]">system design</span>—a skill I find extremely underrated—and creating <span className="font-semibold text-[#ff4d6d]">intuitive user interfaces</span> that users find engaging.
        </p>

        <p>
          💡 Collaboration is key! I'm always eager to <span className="font-semibold text-[#ff4d6d]">learn from peers</span> and work on exciting projects. Hit me up if you're interested in building something together!
        </p>

      </div>


    </div>
  );
}
