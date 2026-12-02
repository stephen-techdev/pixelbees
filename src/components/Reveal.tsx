import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Fragment, useRef, type CSSProperties, type ReactNode } from "react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

export function Reveal({ children, className, delay = 0, y = 34, once = true }: RevealProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

type SplitLinesProps = {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  play?: boolean;
  inView?: boolean;
};

export function SplitLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.11,
  play = true,
  inView = false,
}: SplitLinesProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <span className={className}>
        {lines.map((line, i) => (
          <Fragment key={i}>
            <span className={`line-mask ${lineClassName ?? ""}`}>
              <span className="line-inner-static">{line}</span>
            </span>{" "}
          </Fragment>
        ))}
      </span>
    );
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  const child = {
    hidden: { y: "112%", rotate: 2.2 },
    show: { y: "0%", rotate: 0, transition: { duration: 1.15, ease: EASE } },
  };

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate={!inView && play ? "show" : undefined}
      whileInView={inView ? "show" : undefined}
      viewport={inView ? { once: true, amount: 0.35 } : undefined}
      variants={container}
    >
      {lines.map((line, i) => (
        <Fragment key={i}>
          <span className={`line-mask ${lineClassName ?? ""}`}>
            <motion.span className="line-inner" variants={child}>
              {line}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </motion.span>
  );
}

type MaskImageProps = {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  eager?: boolean;
  style?: CSSProperties;
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
};

export function MaskImage({
  src,
  alt,
  className,
  ratio = "4 / 5",
  eager = false,
  style,
  width,
  height,
  srcSet,
  sizes,
}: MaskImageProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`mask-image ${className ?? ""}`}
      style={{ aspectRatio: ratio, ...style }}
      initial={reduce ? false : { clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.35, ease: EASE }}
    >
      <motion.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        initial={reduce ? false : { scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.6, ease: EASE }}
      />
    </motion.div>
  );
}

type ParallaxProps = {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  strength?: number;
  eager?: boolean;
  children?: ReactNode;
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
};

export function ParallaxImage({
  src,
  alt,
  className,
  ratio = "4 / 5",
  strength = 8,
  eager = false,
  children,
  width,
  height,
  srcSet,
  sizes,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={`parallax ${className ?? ""}`} style={{ aspectRatio: ratio }}>
      <motion.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={reduce ? undefined : { y }}
        className="parallax__img"
      />
      {children}
    </div>
  );
}
