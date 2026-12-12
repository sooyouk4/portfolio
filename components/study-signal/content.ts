/**
 * The words and facts of the StudySignal case study.
 *
 * The facts here are taken from the team's own material: the course workbook
 * ("Group 2: Student Life") and the three-page design journey poster
 * ("Team 2 Student Life"). Quotes and morals are verbatim. The interview
 * notes, the "learned" lines under testing and the open questions are my
 * plainer restatements, kept to what the material supports.
 */

export const ASSETS = "/projects/study-signal";

export const TEAM = [
  "Adam Hacker",
  "Holly Liu",
  "Liana Kong",
  "Sarah Liang",
  "Sooyoung Kim",
];

export const OBSERVATIONS = [
  "Students were generally focused, but many of them checked their phones while studying.",
  "Noise, nearby conversations, and people walking through the space seemed to create small distractions.",
  "Some students used headphones to block noise and stay focused.",
  "Limited table space made it harder for some students to find a good place to study.",
  "Even after getting distracted, most of them returned to their work fairly quickly.",
];

export const SORT_CARDS = [
  "Phone / notifications",
  "Social media",
  "Music",
  "Noise / conversations",
  "Friends / other people nearby",
  "Studying alone",
  "Hunger",
  "Tiredness",
  "Stress",
  "Deadlines / time pressure",
  "Task difficulty",
  "Interest in the task",
  "Study plan / to-do list",
  "Breaks",
  "Timers / focus tools",
  "Physical comfort",
  "Study location / environment",
  "Other",
];

export type Interview = {
  title: string;
  by: string;
  who: string;
  quote: string;
  moral: string;
  /** Shown in place of the moral where the moral goes past what the quote says. */
  note?: string;
  sketch?: { src: string; width: number; height: number; alt: string };
};

export const INTERVIEWS: Interview[] = [
  {
    title: "Different Places, Different Study Habits",
    by: "Sooyoung Kim",
    who: "A junior studying psychology, after keeping the three-day study journal",
    quote: "I think studying together works better for reviewing than for writing essays.",
    moral:
      "Where you study and who you study with can make a difference depending on what kind of work you’re doing.",
  },
  {
    title: "Adding a 4th Wall",
    by: "Sarah Liang",
    who: "Ben, a sophomore studying integrative biology",
    quote: "The walls help me focus.",
    moral:
      "Students want spaces that let them enjoy company and choose when to shut out distractions.",
    sketch: {
      src: `${ASSETS}/sketch-ben.webp`,
      width: 828,
      height: 396,
      alt: "Hand sketch of a three-walled booth on the second floor of Moffitt Library, and the desk set up inside it.",
    },
  },
  {
    title: "Power of Caffeine and Noise Cancelling",
    by: "Sarah Liang",
    who: "Allison, a sophomore studying physics and philosophy",
    quote:
      "When I’m with other people who are also doing their work, it makes it a lot easier.",
    moral: "Focus depends on managing energy and knowing when to take a break.",
    note: "Allison found it easier to work when the people around her were studying too.",
    sketch: {
      src: `${ASSETS}/sketch-allison.webp`,
      width: 840,
      height: 348,
      alt: "Hand sketch of an open corner table on the first floor of Moffitt Library, with headphones, a laptop, caffeine and food.",
    },
  },
  {
    title: "Out of Sight, (Not!) Out of Mind",
    by: "Adam Hacker",
    who: "Susie, a junior studying molecular and cell biology",
    quote: "Out of sight, out of mind!",
    moral:
      "Students will design their environment to get rid of distractions, yet unknowingly invite them back in through different methods.",
    sketch: {
      src: `${ASSETS}/sketch-susie.webp`,
      width: 888,
      height: 492,
      alt: "Hand sketch of a bedroom floor plan, with the bed and the desk in close proximity.",
    },
  },
  {
    title: "“It’s a Trap!” (Bedroom Edition)",
    by: "Adam Hacker",
    who: "Albie, a junior studying computer science, on a tour of his room",
    quote: "Basically a trap.",
    moral:
      "Students already know what distracts them, so the solution should focus on making the “right” choice the easiest to choose.",
    sketch: {
      src: `${ASSETS}/sketch-albie.webp`,
      width: 924,
      height: 396,
      alt: "Hand sketch of two people at a booth, and a laptop with Instagram and Messages open.",
    },
  },
  {
    title: "A Quiet Room, a Wandering Mind",
    by: "Liana Kong",
    who: "Carly, a fourth-year studying data science and computer science",
    quote:
      "Seeing other people studying helps so I feel like I can focus and mirror them.",
    moral:
      "A space that feels comfortable does not always support focus. The right environment offers motivation while keeping temptations out of reach.",
    note: "Carly said seeing others study helped her settle into her own work.",
  },
  {
    title: "Leaving Home to Focus, Only to Get Pulled Back by a Phone",
    by: "Holly Liu",
    who: "A student at Sodoi Café, after the card sort",
    quote:
      "I come here to get away from my bed, but one notification can pull me out of studying completely.",
    moral:
      "A productive environment helps students begin focusing, but persistent fatigue and small digital interruptions can quickly undo it.",
  },
];

export type Theme = { theme: string; notes: string[]; key?: boolean };

/** The affinity diagram: seven clusters, with the notes that formed them. */
export const THEMES: Theme[] = [
  {
    theme: "Interactions with friends can be both positive and counter-productive.",
    key: true,
    notes: [
      "friends keep her on track but also distract",
      "studies bc her friends are there",
      "friends help understanding, review topics",
      "tell friends to go away when reading",
      "roommate walking around and talking",
      "studying alone is good for writing",
      "invites friends",
    ],
  },
  {
    theme: "Phones are people’s main distraction, and they actively try to combat that.",
    key: true,
    notes: [
      "checks phone when stuck on work",
      "phone in backpack",
      "Do not disturb but it doesn’t work some times",
      "phone on couch",
      "notifications, doomscrolling",
    ],
  },
  {
    theme: "Study locations are carefully chosen, based on where people focus best.",
    notes: ["moffitt booths", "quiet floor moffitt", "Sodoi (cafe)", "apt study room, talk to friends"],
  },
  {
    theme: "Background noise is uncontrollable.",
    notes: [
      "enjoys background noise",
      "noise interrupts concentration",
      "caffeine + noise cancelling headphones",
      "turns up music to block noise",
    ],
  },
  {
    theme: "Additional distractions only surfaced in the ethnographic interviews.",
    notes: ["instagram / imessage on laptop", "hunger, tiredness", "bed = trap, study → fall asleep"],
  },
  {
    theme: "Work looks different to different students.",
    notes: [
      "studies in large time increments",
      "computer based assignments",
      "reading assignments & research paper",
    ],
  },
  {
    theme: "Study spaces are a trade between comfort and productivity.",
    notes: ["separate desk / bed", "accessible charging", "comfortable & convenient"],
  },
];

export const HMWS = [
  "How might we help students overcome the frustration of losing momentum and struggling to return to focused work after distractions?",
  "How might we help students avoid feeling frustrated and unproductive when their usual study methods don’t work for certain assignments?",
  "How might we help students stay focused when their study environment doesn’t provide the structure or motivation they need?",
  "How might we help students maintain productive study habits when different assignments require them to constantly adjust their routines?",
];

export const HMW_CHOSEN =
  "How might we help students connect while studying with friends without losing focus and motivation?";

export const FIRST_CONCEPT: [string, string][] = [
  [
    "Smart conversation tracker",
    "In our first sketch, a sound sensor would trigger a light if the room stayed noisy during a focus session.",
  ],
  [
    "Individual focus signals",
    "Each student selects a status (Focus, Open to Questions, or Break) so others know when interruptions are welcome.",
  ],
  [
    "Shared goals and progress",
    "Students set individual study goals and choose between Focus, Collaboration, and Break modes. The device signals when it’s time for a shared break.",
  ],
  [
    "Study Session Wrapped",
    "At the end, a connected app displays stats such as session duration, quiet periods and goals completed, with optional superlatives such as “Locked-In Legend” or “Certified Yapper”.",
  ],
];

export const PITCH_NOTES: { kind: string; notes: string[] }[] = [
  {
    kind: "I like",
    notes: [
      "how they gave a real example that everyone can relate to for the problem statement",
      "“visual reminder that does not harm social harmony”",
      "the different modes (cool idea) but the usability and execution seems like a lot of work",
    ],
  },
  {
    kind: "I wish",
    notes: [
      "does it have to be physical, would it be better to have it online?",
      "portability? cost? is it a public device or students need to carry it around?",
    ],
  },
  {
    kind: "I wonder",
    notes: [
      "how to prevent yappers to close the physical device",
      "if personal self-reported level of focus is accurate or not",
    ],
  },
];

/** Pitch feedback, in the order the team ranked it, and what each one changed. */
export const EVOLUTION: [string, string][] = [
  [
    "Different modes seem complicated to execute",
    "Simplify the device and experience to two main modes: Focus and Break.",
  ],
  [
    "Does it need to be physical?",
    "Keep the physical device as a shared, visible reminder, with the companion app for session setup and summaries. Test whether the physical signal adds value over app-only notifications.",
  ],
  [
    "Concerns about portability, cost and ownership",
    "Design for portability and potentially shared use. Explore whether groups can borrow it from study spaces or libraries.",
  ],
  [
    "What if someone turns off the device?",
    "Give students control over reminder sensitivity, and allow the group to pause signals during intentional conversations.",
  ],
  [
    "Is self-reported focus accurate?",
    "Avoid treating noise levels or self-reported focus as objective measures of productivity. Focus on measurable session activity.",
  ],
  [
    "More features in Study Wrapped",
    "Expand the recap to include completed goals and optional study notes, rather than just time and playful superlatives.",
  ],
];

export const TESTING: { who: string; said: string; learned: string; change: string }[] = [
  {
    who: "Lucy",
    said: "Prefers physical over digital reminders, which are easy to dismiss.",
    learned: "A shared, visible reminder may be harder to dismiss than a notification.",
    change: "Green, yellow and red status cues, paired with a shared Refocus button.",
  },
  {
    who: "Carly",
    said: "Noise is not an accurate measure of group focus levels.",
    learned: "A group working through a problem together can be just as loud as a group chatting during a break.",
    change: "Separate Focus, Collaborate and Break modes.",
  },
  {
    who: "Maanya",
    said: "Some indicators and buttons were confusing on the product.",
    learned: "We needed to make it clearer what each button did and how much time was left.",
    change: "Clearer progress display and interactions, and a customizable timer.",
  },
];

export const JOURNEY: [string, string][] = [
  ["Meet up with friends", "Ready to start the study session"],
  ["Start working", "Everyone focuses, heads down"],
  ["Get distracted", "Conversation takes over"],
  ["Refocus", "Someone decides to lock in"],
];

export const OPEN_QUESTIONS: [string, string][] = [
  ["Reminders", "Will students notice the light without losing focus?"],
  ["Modes", "When do groups switch between Focus and Collaborate, and who makes that call?"],
  ["Behavior", "Will groups refocus when the light changes during a real study session?"],
];
