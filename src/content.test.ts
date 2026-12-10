import { describe, expect, it } from "vitest";
import {
  changes,
  findings,
  finish,
  hero,
  problem,
  questions,
  references,
  referenceText,
  sides,
} from "./content.ts";
import paper from "./paper.txt?raw";

const prose: readonly string[] = [
  ...hero.lines,
  ...problem.story,
  problem.figure.caption,
  ...problem.goth,
  ...problem.expectation,
  questions.intro,
  ...questions.starting,
  questions.changedIntro,
  ...questions.changed,
  ...questions.changedContext,
  ...findings.bagsText,
  ...findings.interview,
  ...findings.research,
  ...findings.hoursText,
  ...findings.planet,
  findings.figure.caption,
  ...sides.beneficiaries,
  ...sides.limits,
  ...sides.study,
  ...changes.intro,
  ...changes.items.flatMap((item) => item.reason),
  ...changes.rating,
  ...finish.conclusion,
  ...finish.criticalThinking,
  ...finish.why,
  ...finish.callToAction,
  ...references.map((reference) => referenceText(reference)),
];

const sentences: readonly string[] = prose.flatMap((text) =>
  text.split(/(?<=[.?!])\s+/u),
);

const allContent = JSON.stringify({
  hero,
  problem,
  questions,
  findings,
  sides,
  changes,
  finish,
  references,
});

const bannedNames: readonly string[] = [
  "Alison Flores",
  "Alison",
  "Ty Hoskins",
  "ENG 101SB",
  "Section 02",
  "Ensign College",
];

describe("content", () => {
  it.each(sentences)("quotes the paper verbatim: %s", (sentence) => {
    // Arrange
    const source = paper;

    // Act
    const found = source.includes(sentence);

    // Assert
    expect(found).toBe(true);
  });

  it.each(bannedNames)("never mentions %s", (name) => {
    // Arrange
    const published = `${allContent}\n${paper}`;

    // Act
    const found = published.includes(name);

    // Assert
    expect(found).toBe(false);
  });
});
