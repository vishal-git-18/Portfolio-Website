/*
 * Responsive layout
 *  - < lg  : single stacked column (intro, image, bio)
 *  - >= lg : three columns — intro | image | bio. The image scales with the
 *            viewport (vw) so the text columns always keep enough room.
 *  - >= 3xl: large-screen sizing (bigger image and type)
 */
export default function AboutMe() {
  return (
    <div className="flex flex-col lg:flex-row w-full min-h-screen px-6 lg:px-12 2xl:px-16 3xl:px-24 bg-background gap-8 lg:gap-4 2xl:gap-8 3xl:gap-20 3xl:max-w-[2200px] 3xl:mx-auto">

      {/* Left Column */}
      <div className="flex-1 lg:min-w-0 flex flex-col justify-start lg:justify-center pt-32 lg:pt-0 lg:pb-24 text-center lg:text-left space-y-6 lg:space-y-4 2xl:space-y-6">
        {/* Greeting */}
        <h2 className="text-2xl lg:text-2xl 2xl:text-3xl 3xl:text-4xl font-sans font-medium text-foreground/80">
          Hey, I'm Vishal
        </h2>

        {/* Role ("Developer &" is kept together with a non-breaking space) */}
        <h1
          className="text-5xl lg:text-3xl xl:text-4xl min-[1340px]:text-5xl 3xl:text-7xl font-serif font-extrabold leading-tight"
          style={{ color: "hsl(var(--brand))" }}
        >
          A Software Developer&nbsp;&amp; <br /> Data Engineer
        </h1>

        {/* Tagline */}
        <p className="text-xl lg:text-lg 2xl:text-xl 3xl:text-2xl font-sans text-muted-foreground max-w-lg 3xl:max-w-xl mx-auto lg:mx-0">
          Transforming{" "}
          <span className="font-semibold" style={{ color: "hsl(var(--brand))" }}>
            novel ideas
          </span>{" "}
          into applications that captivate, engage, and{" "}
          <span className="font-semibold" style={{ color: "hsl(var(--brand))" }}>
            enhance experiences
          </span>.
        </p>
      </div>


      {/* Center Column: Image */}
      <div className="shrink-0 3xl:shrink 3xl:flex-[1.5] flex justify-center lg:self-end">
        <div className="w-[440px] max-w-full lg:w-[38vw] 3xl:w-full 3xl:max-w-[900px] h-auto overflow-hidden">
          <img
            src="/images/about/profile.png"
            alt="About Me"
            className="w-full h-auto object-cover opacity-100 dark:opacity-85 transform transition-transform duration-700 hover:scale-105"
            style={{ objectPosition: "center 25%" }}
          />
        </div>
      </div>


      {/* Right Column */}
      <div className="flex-1 lg:min-w-0 flex flex-col justify-start lg:justify-center pt-8 lg:pt-0 lg:pb-24 max-w-lg lg:max-w-none 3xl:max-w-none text-foreground/80 leading-relaxed mx-auto lg:mx-0 text-base lg:text-sm xl:text-base 2xl:text-lg 3xl:text-xl space-y-6 lg:space-y-3 2xl:space-y-5 3xl:space-y-10 text-left 3xl:text-justify">

        <p>
          🎓 I'm a <span className="font-semibold text-brand">PES University</span> graduate and now a working professional with over a year of <span className="font-semibold text-brand">full-time experience</span> and a year of <span className="font-semibold text-brand">internship experience</span>. I enjoy building <span className="font-semibold text-brand">products and applications</span> that solve real problems.
        </p>

        <p>
          🤖 I've worked on several projects across the ever-evolving world of <span className="font-serif font-bold text-brand">AI</span>, and I'm always exploring where it can <span className="font-semibold text-brand">speed up and optimize everyday workflows</span>. I also love <span className="font-semibold text-brand">system design</span>—a skill I find extremely underrated—and creating <span className="font-semibold text-brand">intuitive user interfaces</span> that users find engaging.
        </p>

        <p>
          💡 Collaboration is key! I'm always eager to <span className="font-semibold text-brand">learn from peers</span> and work on exciting projects. Hit me up if you're interested in building something together!
        </p>

      </div>

    </div>
  );
}
