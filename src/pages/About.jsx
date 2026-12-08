export default function About() {
  return (
    <article className="about">
      <h1>About Me</h1>

      <div className="about__body">
        <p>
          Hi there! I'm Mujtaba Khan, a curious engineer driven by problem-solving and
          robotics. I'm pursuing a master's degree in Robotics Engineering at the
          University of Michigan, Ann Arbor. My interests lie in robotics, AI, and
          machine learning, and I'm looking to build a career in the field of robotics.
        </p>
        <p>
          I've always been drawn to frugal innovation — finding inventive answers to
          hard problems with limited resources. Working on research projects that
          required independent initiative helped me build the ability to learn new
          concepts on my own and apply them in practice.
        </p>
        <p>
          During my undergraduate studies, I worked on electromyography (EMG) and its
          applications across several different settings. That work led me to my
          current role as a research assistant at the Bio-Machine Intelligence Lab,
          where I study how grip strength relates to muscle activation.
        </p>
        <p>
          I've also contributed to a study on how car crashes affect neck muscles,
          collecting EMG data that informed the research.
        </p>
        <p>
          My core skills are programming and problem-solving, backed by a working
          grasp of machine vision, deep learning, and embedded systems. I'd welcome the
          chance to contribute to a team's research — feel free to reach out if you'd
          like to collaborate.
        </p>
        <p className="about__signoff">
          Sincerely,
          <br />
          Mujtaba Khan
        </p>
      </div>

      <div className="about__contact">
        <a href="mailto:khataba@umich.edu">khataba@umich.edu</a>
        <a href="https://www.linkedin.com/in/mujtaba-khan-271246183/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </article>
  )
}
