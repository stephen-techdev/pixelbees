import { motion, useReducedMotion } from "framer-motion";
import { process } from "../data";
import { scrollToSection } from "../lib/scroll";
import { ArrowRight } from "./Icons";
import { ParallaxImage, Reveal, SplitLines } from "./Reveal";
import { imageKitUrl } from "../config";
import { SectionMeta } from "./SectionMeta";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <section id="experience" className="experience section section--dark" aria-labelledby="experience-title">
      <div className="shell">
        <div className="experience__grid">
          <div className="experience__visual">
            <ParallaxImage
              src={imageKitUrl("experience.webp")}
              srcSet={imageKitUrl("experience-640.webp") + " 640w, " + imageKitUrl("experience-960.webp") + " 960w, " + imageKitUrl("experience-1440.webp") + " 1440w"}
              sizes="(min-width: 1024px) 46vw, 88vw"
              alt="Candid wedding documentary moment captured by Pixel Bees"
              ratio="4 / 5"
              strength={7}
              width={1440}
              height={810}
            />
            <div className="experience__stamp">
              <span>Directed</span>
              <em>not posed.</em>
            </div>
            <span className="experience__index" aria-hidden="true">
              03
            </span>
          </div>

          <div className="experience__content">
            <Reveal>
              <SectionMeta index="03" label="The Experience" light />
            </Reveal>

            <h2 id="experience-title" className="display experience__title">
              <SplitLines
                inView
                lines={[<>An unhurried</>, <>approach to</>, <em>image-making.</em>]}
              />
            </h2>

            <Reveal delay={0.1}>
              <p className="experience__lead">
                A commission with us is a collaboration — part direction, part
                observation. We create the conditions for real moments, then disappear
                into the room.
              </p>
            </Reveal>

            <ol className="process">
              {process.map((step, i) => (
                <motion.li
                  key={step.index}
                  className="process__item"
                  initial={reduce ? false : { opacity: 0, y: 34 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1, delay: 0.08 * i, ease: EASE }}
                >
                  <span className="process__index">{step.index}</span>
                  <div>
                    <h3 className="process__title">{step.title}</h3>
                    <p className="process__copy">{step.copy}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <Reveal delay={0.2}>
              <button
                type="button"
                className="text-link text-link--light"
                onClick={() => scrollToSection("packages")}
              >
                Explore the experience tiers
                <ArrowRight className="text-link__icon" />
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
