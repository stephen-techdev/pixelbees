import { site } from "../data";
import { scrollToSection } from "../lib/scroll";
import { ArrowRight, BeeMark } from "./Icons";
import { MaskImage, ParallaxImage, Reveal, SplitLines } from "./Reveal";
import { imageKitUrl } from "../config";
import { SectionMeta } from "./SectionMeta";

const stats = [
  { value: "09", label: "Years behind the lens" },
  { value: "240+", label: "Stories archived" },
  { value: "14", label: "Cities & destinations" },
];

export function About() {
  return (
    <section id="about" className="about section section--light" aria-labelledby="about-title">
      <div className="shell">
        <Reveal>
          <SectionMeta index="01" label="The Studio" />
        </Reveal>

        <div className="about__grid">
          <div className="about__visual">
            <ParallaxImage
              src={imageKitUrl("about-main.webp")}
              srcSet={imageKitUrl("about-main-640.webp") + " 640w, " + imageKitUrl("about-main-960.webp") + " 960w, " + imageKitUrl("about-main.webp") + " 1200w"}
              sizes="(min-width: 1024px) 45vw, 92vw"
              alt="Fine art portrait photographed in the Pixel Bees studio"
              ratio="4 / 5"
              strength={6}
              width={1200}
              height={1500}
            />
            <div className="about__detail">
              <MaskImage
                src={imageKitUrl("about-detail.webp")}
                srcSet={imageKitUrl("about-detail-480.webp") + " 480w, " + imageKitUrl("about-detail.webp") + " 999w"}
                sizes="(min-width: 1024px) 22vw, 43vw"
                alt="Close-up editorial beauty detail with sculpted light"
                ratio="4 / 5"
                width={999}
                height={1248}
              />
            </div>
            <span className="about__vertical" aria-hidden="true">
              Salem · Tamil Nadu
            </span>
            <span className="about__caption">
              <span>Fig. 01</span> — The atelier, after hours
            </span>
          </div>

          <div className="about__copy">
            <h2 id="about-title" className="display about__title">
              <SplitLines
                inView
                lines={[<>Beyond</>, <>photography.</>, <em>Into emotion.</em>]}
              />
            </h2>

            <Reveal delay={0.1}>
              <p className="about__lead">
                We are a small studio with a slow approach — building images that hold
                their silence long after the moment has passed.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="about__body">
                <p>
                  Every commission begins with a conversation, not a shot list. We listen
                  for the texture of your story — the rituals, the people, the light you
                  want to remember — then compose a visual language around it.
                </p>
                <p>
                  Our work moves between fashion editorials, wedding documentaries and
                  fine art portraiture. What ties it together is direction: deliberate
                  framing, sculpted light, and the confidence to leave space for the
                  unplanned.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="about__stats">
                {stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <span className="stat__value">{stat.value}</span>
                    <span className="stat__label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="about__sign">
                <div className="about__sign-mark">
                  <BeeMark className="about__bee" />
                </div>
                <div>
                  <p className="about__signature">Pixelbees Atelier</p>
                  <p className="about__sign-sub">{site.location} · working worldwide</p>
                </div>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => scrollToSection("experience")}
                >
                  Our approach
                  <ArrowRight className="text-link__icon" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
