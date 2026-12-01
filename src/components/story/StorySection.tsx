"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import type { Stage } from "@/content/site";
import { StageTrigger } from "./StageTrigger";
import { STAGE_COUNT, useStory } from "./StoryProvider";

const pad = (n: number) => String(n).padStart(2, "0");

const reveal = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0 },
};

type StorySectionProps = {
  stage: Stage;
  /** 1..7 */
  index: number;
};

/** Una etapa del relato: numeración, ícono, título, línea corta y detalle. */
export function StorySection({ stage, index }: StorySectionProps) {
  const { active } = useStory();
  const isActive = active === index;
  const titleId = `${stage.id}-title`;

  return (
    <StageTrigger index={index}>
      <section
        id={stage.id}
        aria-labelledby={titleId}
        aria-current={isActive ? "step" : undefined}
        className="story-chapter flex min-h-[85svh] flex-col justify-center py-16 lg:min-h-[95svh] lg:py-24"
      >
        <motion.div
          className="story-step"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.45 }}
          transition={{ staggerChildren: 0.08 }}
        >
          <motion.div variants={reveal} className="story-step-header">
            <p className="flex items-center gap-2 font-mono text-xs text-muted tabular-nums">
              <span className="story-step-number">{pad(index)}</span>
              / {pad(STAGE_COUNT - 1)}
            </p>
            <span className="story-step-icon">
              <Icon name={stage.icon} className="size-5" />
            </span>
          </motion.div>

          <motion.h2 variants={reveal} id={titleId} className="editorial-title story-title">
            {stage.title}
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mt-4 max-w-[30rem] text-lg leading-snug font-semibold text-fg text-balance sm:text-xl"
          >
            {stage.line}
          </motion.p>

          <motion.p
            variants={reveal}
            className="mt-3 max-w-[32rem] text-sm leading-relaxed text-muted sm:text-base"
          >
            {stage.detail}
          </motion.p>

          <motion.ul variants={reveal} className="mt-6 flex flex-wrap gap-2">
            {stage.points.map((point) => (
              <li
                key={point}
                className="rounded-full border border-primary/30 bg-bg/45 px-3 py-1 font-mono text-xs text-fg"
              >
                {point}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </section>
    </StageTrigger>
  );
}
