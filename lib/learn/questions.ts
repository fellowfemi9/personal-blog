// Prepared question bank for /learn. Static content only: no AI generation or scoring.
// Every factual answer must be supported by the linked page. Questions whose answers can't be
// supported are left out. Bump CONTENT_VERSION whenever a question, choice, or answer changes;
// saved quiz progress from an older version is discarded automatically.

export const CONTENT_VERSION = "2026-12-01.1";

export interface Question {
  id: string; // stable, never reused
  prompt: string;
  choices: string[];
  correct: number; // index into choices
  explanation: string;
  sourceUrl: string; // on-site page that supports the answer
  sourceLabel: string;
}

export interface QuizBank {
  id: "one-minute" | "source-detective";
  title: string;
  contentVersion: string;
  questions: Question[];
}

const TRAVEL = "/posts/traveling-with-a-newborn";

export const ONE_MINUTE_QUIZ: QuizBank = {
  id: "one-minute",
  title: "One-Minute Quiz",
  contentVersion: CONTENT_VERSION,
  questions: [
    {
      id: "omq-feedings-plus-two",
      prompt: "When packing feeds for a flight, how much does the travel guide suggest bringing?",
      choices: [
        "Exactly enough for the scheduled flight time",
        "Enough for the trip plus two extra feedings",
        "One feeding, then buy more at the airport",
        "Nothing extra, because airlines provide supplies",
      ],
      correct: 1,
      explanation: "The guide's “Feedings + 2” tip covers the trip plus two extra feedings, in case of tarmac delays.",
      sourceUrl: `${TRAVEL}#flight`,
      sourceLabel: "Traveling with a Newborn: Flight Checklist",
    },
    {
      id: "omq-gate-check-bags",
      prompt: "What are gate-check bags for?",
      choices: [
        "Carrying snacks through security",
        "Protecting the stroller and car seat from grease and damage in the cargo hold",
        "Storing used diapers until you land",
        "Holding travel documents",
      ],
      correct: 1,
      explanation: "They protect the stroller and car seat while checked. The guide adds: remove the bag before baby rides in the seat.",
      sourceUrl: `${TRAVEL}#flight`,
      sourceLabel: "Traveling with a Newborn: Flight Checklist",
    },
    {
      id: "omq-birth-certificate",
      prompt: "Why does the guide list a birth certificate as a travel essential?",
      choices: [
        "Some airlines require proof of age for lap children",
        "Hotels ask for it at check-in",
        "It replaces a passport on international trips",
        "It's needed to rent a car seat",
      ],
      correct: 0,
      explanation: "Some airlines ask for proof of age for lap children. The guide suggests keeping a digital photo and a physical copy.",
      sourceUrl: `${TRAVEL}#baby`,
      sourceLabel: "Traveling with a Newborn: Baby Essentials",
    },
    {
      id: "omq-carry-on-clothes",
      prompt: "What should go in your carry-on in case of a diaper blowout mid-flight?",
      choices: [
        "Nothing; checked luggage is enough",
        "A full change of clothes for baby, plus a clean shirt for yourself",
        "Only extra diapers",
        "A blanket to cover the mess",
      ],
      correct: 1,
      explanation: "Cabin pressure changes can trigger blowouts, so the guide says to keep a full change for baby and a clean shirt for you in the carry-on.",
      sourceUrl: `${TRAVEL}#warnings`,
      sourceLabel: "Traveling with a Newborn: Safety Warnings",
    },
    {
      id: "omq-lap-infant-rules",
      prompt: "Planning to fly with a lap infant. What does the guide say to do before booking?",
      choices: [
        "Nothing; the rules are the same on every airline",
        "Confirm the airline's lap-infant rules, because they vary",
        "Book two adult tickets to be safe",
        "Ask at the gate on the day of travel",
      ],
      correct: 1,
      explanation: "Lap-infant rules vary by airline, so the guide says to confirm before booking.",
      sourceUrl: `${TRAVEL}#warnings`,
      sourceLabel: "Traveling with a Newborn: Booking Logistics",
    },
  ],
};

export const SOURCE_DETECTIVE: QuizBank = {
  id: "source-detective",
  title: "Source Detective",
  contentVersion: CONTENT_VERSION,
  questions: [
    {
      id: "sd-link-is-not-proof",
      prompt:
        "A chatbot tells you (fictional example): “Every airline lets lap infants fly free on every route,” and adds a link to a travel guide. What's the best next step?",
      choices: [
        "Trust it. It has a source link, so it must be right",
        "Open the link and check whether the page actually says that",
        "Ask the same chatbot again until it agrees",
        "Ignore all travel advice online",
      ],
      correct: 1,
      explanation:
        "A link only helps if the page supports the claim. Here it doesn't: the Femi9 travel guide says lap-infant rules vary by airline. Including a link does not make an answer correct.",
      sourceUrl: `${TRAVEL}#warnings`,
      sourceLabel: "Traveling with a Newborn: Booking Logistics",
    },
    {
      id: "sd-experience-vs-general",
      prompt:
        "In a fictional story, “Maya” writes: “My baby slept through every flight with ear protectors on.” What kind of information is this?",
      choices: [
        "A guarantee that ear protectors make every baby sleep",
        "One person's experience. It may be useful, but it may not match your family's",
        "Official airline policy",
        "A research finding",
      ],
      correct: 1,
      explanation:
        "Personal stories are valuable, but one family's experience doesn't make a general rule. Read them alongside guides and your own circumstances.",
      sourceUrl: "/stories",
      sourceLabel: "Femi9 Power: Stories",
    },
    {
      id: "sd-hedged-wording",
      prompt: "Which fictional sentence describes a food tradition most carefully?",
      choices: [
        "“This spice cures colds.”",
        "“This spice is traditionally used and may help some people feel comforted.”",
        "“Doctors agree this spice prevents illness.”",
        "“This spice works for everyone.”",
      ],
      correct: 1,
      explanation:
        "Words like “traditionally used” and “may help” signal honest uncertainty. “Cures,” “prevents,” and “works for everyone” claim more than tradition can show.",
      sourceUrl: "/posts/the-sattvik-way-of-eating",
      sourceLabel: "The Sattvik Way of Eating",
    },
    {
      id: "sd-protect-personal-info",
      prompt: "You want to ask an online assistant about packing for a trip. What should you leave out of your question?",
      choices: [
        "The type of trip (car or flight)",
        "Your baby's age range, such as “a few months”",
        "Full names, contact details, and medical records",
        "The season you're traveling in",
      ],
      correct: 2,
      explanation:
        "Keep identifying and sensitive details out. General details like trip type or season are enough to get useful packing ideas.",
      sourceUrl: "/security",
      sourceLabel: "Femi9 Power: Security & AI",
    },
    {
      id: "sd-check-current-policy",
      prompt:
        "A fictional forum post from years ago says an airline lets you bring any stroller on board. What should you do before your trip?",
      choices: [
        "Rely on it; policies never change",
        "Check the airline's current policy, because rules vary and change",
        "Assume the opposite is true",
        "Share it in a group chat as a fact",
      ],
      correct: 1,
      explanation:
        "Older posts may be outdated. Check the date and confirm with the airline directly. The travel guide also says to confirm airline rules before booking.",
      sourceUrl: `${TRAVEL}#warnings`,
      sourceLabel: "Traveling with a Newborn: Booking Logistics",
    },
  ],
};

export const QUIZ_BANKS = [ONE_MINUTE_QUIZ, SOURCE_DETECTIVE];
