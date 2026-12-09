import Image from '../components/Image'

const aboutImages = [
  { src: '/images/about/1.JPG', alt: 'Accepting the Hans Georg Näder Digital O&P Care Award at AOPA 2026' },
  { src: '/images/about/2.JPG', alt: 'Receiving a Team Robocon programming head award' },
]

const leftImages = aboutImages.filter((_, index) => index % 2 === 0)
const rightImages = aboutImages.filter((_, index) => index % 2 === 1)

function ImageColumn({ images, side }) {
  return (
    <div className={`about__images about__images--${side}`}>
      {images.map((image) => (
        <div className="about__image" key={image.src}>
          <Image src={image.src} alt={image.alt} />
        </div>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <article className="about">
      <div className="about__banner">
        <Image src="/images/about/background.JPG" alt="Mujtaba with Team Robocon MJCET" />
        <div className="about__banner-overlay" />
        <h1 className="about__banner-title">About Me</h1>
      </div>

      <div className="about__layout">
        <ImageColumn images={leftImages} side="left" />

        <div className="about__body">
          <p>
            Hi, I'm Mujtaba. I build the systems that let people control prosthetic arms
            with their muscles.
          </p>
          <p>
            I'm a Systems Engineer at Coapt (Hanger), where I work on the EMG pattern
            recognition and calibration systems that people use to control their
            myoelectric prostheses every day. Our team's work recently earned the Hans
            Georg Näder Digital O&P Care Award at AOPA 2026. Before that, I earned my
            master's in Robotics at the University of Michigan, where I worked on
            decoding individual finger movements from implanted nerve interfaces.
          </p>
          <p>
            I got hooked on EMG as an undergrad building exoskeletons from scratch, and
            I've been working on ways to turn muscle signals into movement ever since. I
            also work with 3DP4ME, which brings prosthetics to people in underserved
            communities.
          </p>
          <p>
            The goal: prostheses that feel like your own, and that actually reach the
            people who need them.
          </p>
          <p>
            When I'm not staring at EMG signals, you'll probably find me bouldering or
            snowboarding. Want to collaborate or just talk prosthetics? Get in touch.
          </p>
        </div>

        <ImageColumn images={rightImages} side="right" />
      </div>

      <div className="about__contact">
        <a href="mailto:mujtaba.khan1598@gmail.com">mujtaba.khan1598@gmail.com</a>
        <a href="https://www.linkedin.com/in/mujtaba-khan-271246183/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </article>
  )
}
