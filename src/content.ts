export interface Figure {
  src: string;
  caption: string;
  width: number;
  height: number;
}

export interface HoursEntry {
  label: string;
  hours: number;
  atLeast: boolean;
}

export interface BagCount {
  total: number;
  usable: number;
}

export interface Change {
  label: string;
  reason: readonly string[];
}

const storageFull: readonly string[] = [
  "The storage was full the last two times GOTH did this. This time it was full again, so we had to use another person's garage.",
];

export interface Hero {
  title: string;
  lines: readonly [string, string, string];
  byline: string;
}

export const hero: Hero = {
  title: "The Slow Part of Giving",
  lines: [
    "Donating is fast.",
    "Donating is easy.",
    "The slow part comes afterwards.",
  ],
  byline: "Miguel Elizalde",
};

export interface Problem {
  story: readonly string[];
  figure: Figure;
  goth: readonly string[];
  expectation: readonly string[];
  flow: readonly string[];
}

export const problem: Problem = {
  story: [
    "I learned this when I loaded 13 big industrial trash bags of donated clothes and toys into my Subaru Forester. It was a lot, and it was really funny too. I could not see anything out the back, and it looked like tinted glass. I was really nervous that I was going to get pulled over.",
  ],
  figure: {
    src: `${import.meta.env.BASE_URL}images/forester.webp`,
    caption:
      "Figure 1. My Subaru Forester packed with donation bags. Photo by the author, 2026.",
    width: 900,
    height: 1200,
  },
  goth: [
    "For my Service Learning Project, I worked with Gifts of the Heart (GOTH). GOTH picks up donations from stores like Kid to Kid, sorts them, stores them, and then holds an event where families in need can take whatever they want. The main problem is that stores donate a lot at once, and the donations come unsorted. It takes time for those items to go back into the community, so sometimes the storage fills up.",
  ],
  expectation: [
    "Going in, I expected it to be easy. I thought I might need two trips to reach 10 hours, but one was more than enough.",
  ],
  flow: ["Stores", "Pickup", "Sort", "Storage", "Families"],
};

export interface Questions {
  intro: string;
  starting: readonly [string, string, string];
  changedIntro: string;
  changed: readonly [string, string];
  changedContext: readonly string[];
}

export const questions: Questions = {
  intro: "I started with three questions.",
  starting: [
    "How much of the clothing is not usable?",
    "What makes clothing good enough to give?",
    "How can sorting go faster?",
  ],
  changedIntro: "As I learned more, my questions changed.",
  changed: [
    "How can storage be simpler?",
    "How can the process work better for everyone?",
  ],
  changedContext: storageFull,
};

export interface Findings {
  bags: BagCount;
  bagsText: readonly string[];
  interview: readonly string[];
  interviewNote: string;
  research: readonly string[];
  hours: readonly HoursEntry[];
  hoursText: readonly string[];
  planet: readonly string[];
  figure: Figure;
}

export const findings: Findings = {
  bags: { total: 13, usable: 10 },
  bagsText: [
    "Out of the 13 bags, about 10 were usable. That means roughly one in four bags was not. I also found children's toys mixed in with the clothes, which I did not expect.",
  ],
  interview: [
    "To answer my second question, I talked to a project coordinator at GOTH. She told me that some things get thrown away no matter what, like underwear, torn clothes, and really dirty clothes (personal communication, November 4, 2026). She also told me that second-hand and thrift stores tend to donate a lot at one time. That is great, but it is also a lot of work for organizations like GOTH.",
  ],
  interviewNote: "Name withheld for privacy.",
  research: [
    "This problem is not unique to GOTH. Researchers have found that donations a charity can’t use cost extra time and money to sort and dispose of (De La Torre Pacheco et al., 2023).",
  ],
  hours: [
    { label: "Loading", hours: 2, atLeast: false },
    { label: "Sorting", hours: 6, atLeast: true },
    { label: "To storage", hours: 2, atLeast: false },
  ],
  hoursText: [
    "Sorting was also the answer to my third question, because sorting was the slow part. Loading took about 2 hours, sorting took more than 6 hours, and taking everything to storage took about 2 hours.",
  ],
  planet: [
    "It is also important for the planet. In 2018, the United States sent around 11.3 million tons of textiles to landfills (U.S. Environmental Protection Agency [EPA], 2026).",
  ],
  figure: {
    src: `${import.meta.env.BASE_URL}images/donations.webp`,
    caption:
      "Figure 2. Donation bags, a car seat, and toys waiting for pickup at the store. Photo by the author, 2026.",
    width: 900,
    height: 1200,
  },
};

export interface Sides {
  beneficiaries: readonly string[];
  limits: readonly string[];
  study: readonly string[];
}

export const sides: Sides = {
  beneficiaries: [
    "The project coordinator said the people who benefit most are the families, then the volunteers, and also the stores.",
  ],
  limits: storageFull,
  study: [
    "A study found that when a charity told donors that most people give items in good condition, the donations it had to throw out dropped by half (Wu, 2024). For GOTH, this means sorting is where the process slows down the most. It takes time from volunteers, who are there to help, and it makes the process longer. But they are still happy to keep working on it.",
  ],
};

export interface Changes {
  intro: readonly string[];
  items: readonly Change[];
  rating: readonly string[];
}

export const changes: Changes = {
  intro: [
    "She recommended arriving a little earlier and using smaller bags, like the plastic bags from Walmart.",
  ],
  items: [
    {
      label: "Arrive earlier",
      reason: [
        "I think arriving early helps because the staff can be more prepared. There are not a lot of customers, so they can help you and reduce the time.",
      ],
    },
    {
      label: "Smaller bags",
      reason: [
        "Smaller bags help because even though I already sorted things by size, by type of clothing, and for men, women, and kids, GOTH still does some sorting during the event. Smaller bags make that easier.",
      ],
    },
    {
      label: "Toys separate",
      reason: [
        "Toys should be separated too, and they should be in good shape. Do not put in anything that should not be there.",
      ],
    },
    {
      label: "Fewer bags per trip",
      reason: ["The main problem she saw with my project was too many bags."],
    },
  ],
  rating: [
    "I would rank my project as Meets Expectations. I found real problems and set rules for what to keep or throw away. Now I have a clear plan: arrive earlier, use smaller bags, and take fewer bags per trip. It does not exceed expectations yet because I have not tested the new plan, and the storage was still full.",
  ],
};

export interface Finish {
  conclusion: readonly string[];
  criticalThinking: readonly string[];
  why: readonly string[];
  callToAction: readonly string[];
}

export const finish: Finish = {
  conclusion: [
    "I was not expecting it, but it was great. I learned a lot, and I gained a deep appreciation for people who do this all the time, like food banks and community soup kitchens. I also learned to be more grateful for what I have.",
  ],
  criticalThinking: [
    "Critical thinking, the College-Wide Capability I focused on, is always important, especially in volunteer service. When you volunteer, you are not just doing something extra for yourself. You have to give your time or sacrifice something. So it is not only about counting the bags. It is also about knowing the quality, what should be kept, and what should not. You need to be really critical about that, and also about the inefficiencies that sometimes happen.",
  ],
  why: [
    "Giving back is important to me for two reasons. First, you never know if you will be in that position one day. Second, as a disciple of Jesus Christ, I am taught to look out for the needy. Research has shown that service-learning builds critical thinking. When you serve, you reflect on what you did and on the actions you took (Eyler & Giles, 1999).",
  ],
  callToAction: [
    "So before you donate, here is what I would say. First, we are grateful for what you do, and we appreciate it. But please do not treat donating like your garbage can. Put some thought into what you give. We also do not want to tell people, “We won’t take this,” because that could make people stop donating, and that would be counterproductive.",
    "Finally, just take a moment before you give. Think about how much you are donating. Check for stains, holes, and missing parts. If you would throw it away, you probably should, because they will throw it away anyway.",
  ],
};

export type ReferencePart =
  | { readonly kind: "text"; readonly text: string }
  | { readonly kind: "italic"; readonly text: string }
  | { readonly kind: "link"; readonly href: string };

export type Reference = readonly ReferencePart[];

function plain(text: string): ReferencePart {
  return { kind: "text", text };
}

function italic(text: string): ReferencePart {
  return { kind: "italic", text };
}

function link(href: string): ReferencePart {
  return { kind: "link", href };
}

export function referenceText(reference: Reference): string {
  return reference
    .map((part) => (part.kind === "link" ? part.href : part.text))
    .join("");
}

export const references: readonly Reference[] = [
  [
    plain(
      "De La Torre Pacheco, S., Eftekhar, M., & Wu, C. (2023). Improving the quality of in-kind donations: A field experiment. ",
    ),
    italic("Manufacturing & Service Operations Management, 25"),
    plain("(5), 1677–1691. "),
    link("https://doi.org/10.1287/msom.2023.1214"),
  ],
  [
    plain("Eyler, J., & Giles, D. E., Jr. (1999). "),
    italic("Where’s the learning in service-learning?"),
    plain(" Jossey-Bass."),
  ],
  [
    plain("U.S. Environmental Protection Agency. (2026, March 19). "),
    italic("Textiles: Material-specific data"),
    plain(". "),
    link(
      "https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/textiles-material-specific-data",
    ),
  ],
  [
    plain(
      "Wu, C. (2024, August 30). How charities with thrift shops can get better quality donations. ",
    ),
    italic("The Chronicle of Philanthropy"),
    plain(". "),
    link(
      "https://www.philanthropy.com/news/how-charities-with-thrift-shops-can-get-better-quality-donations/",
    ),
  ],
];
