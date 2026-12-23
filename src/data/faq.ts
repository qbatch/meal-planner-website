import { siteConfig } from "../config/site";

export interface FaqItem {
  id: string;
  question: string;
  /** One sentence used on the home page. */
  summary: string;
  paragraphs: string[];
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

export const allergyNotice =
  "Exclusions match ingredient names and can miss some. If you have an allergy, always read the full recipe and product labels.";

export const faqGroups: FaqGroup[] = [
  {
    id: "getting-started",
    title: "Getting started",
    items: [
      {
        id: "account",
        question: "Do I need an account?",
        summary: `No. ${siteConfig.name} has no accounts.`,
        paragraphs: [
          "No. There is nothing to sign up for, and nothing to sign in to.",
          "Your household, exclusions, plans, favourites and grocery lists stay on the device.",
        ],
      },
      {
        id: "devices",
        question: "Which devices does it run on?",
        summary: "iPhone and iPad, on iOS 18 or iPadOS 18 or later.",
        paragraphs: [
          `${siteConfig.name} runs on iPhone and iPad, and needs iOS 18 or iPadOS 18 or later.`,
          "On iPhone the app uses tabs: Plan, Recipes, Groceries and Settings. On iPad it uses a sidebar, and the week is shown in columns.",
          "It has light and dark mode, and the interface is in English.",
        ],
      },
      {
        id: "offline",
        question: "Does it work offline?",
        summary: "Everything except recipe photos works without a connection.",
        paragraphs: [
          "Planning, recipes, the grocery list and cooking all work offline.",
          "Recipe photos are the exception. They load from a photo host, so they need a connection. Like any web request, that reveals the device’s IP address to the host. No cookies or identifiers are sent with it.",
        ],
      },
    ],
  },
  {
    id: "planning",
    title: "Planning",
    items: [
      {
        id: "plan-my-week",
        question: "What does Plan my week do?",
        summary: "It fills empty days from today on with dinners that fit your household.",
        paragraphs: [
          "Plan my week fills the empty days from today on. It picks dinners that fit the household’s size, cooking-time limit and exclusions.",
          "It favours dinners that share ingredients, and it does not repeat a recipe within a week.",
          "A household is 1 to 20 people. The cooking-time limit is optional: 30, 45 or 60 minutes, or no limit.",
        ],
      },
      {
        id: "empty-days",
        question: "Why are some days still empty?",
        summary: "Only empty days from today on are filled, and only when a recipe fits.",
        paragraphs: [
          "Plan my week does not replace a dinner that is already on a day, and it does not fill days before today.",
          "When too few recipes fit the household’s size, time limit and exclusions, the app says why the remaining days are still empty. You can loosen a rule, or add a dinner yourself.",
        ],
      },
      {
        id: "allergies",
        question: "Can exclusions handle an allergy?",
        summary: "They match ingredient names, and they can miss some.",
        paragraphs: [
          "You can exclude any ingredient you type, or use a quick pick: dairy, eggs, wheat and gluten, peanuts, tree nuts, soy, sesame, fish, shellfish, pork or mushrooms.",
          allergyNotice,
        ],
      },
      {
        id: "choose-recipes",
        question: "Can I choose my own recipes?",
        summary: "Yes. Search the recipes, or swap a day for any recipe you want.",
        paragraphs: [
          "Thousands of recipes are included. You can search and filter them, and save favourites.",
          "Swap a planned dinner for a suggestion, a quicker option, or any recipe.",
        ],
      },
      {
        id: "change-dinner",
        question: "What can I change after the week is planned?",
        summary: "Swap, move, lock, skip or remove a dinner, or change its servings.",
        paragraphs: [
          "A dinner can be swapped, moved, locked, skipped or removed, and its servings can be changed. The grocery list keeps up.",
          "Regenerate keeps dinners that are locked, skipped or cooked.",
          "Undo covers planning, removing a dinner, and marking one cooked. It does not cover every change.",
        ],
      },
    ],
  },
  {
    id: "groceries",
    title: "Groceries",
    items: [
      {
        id: "grocery-list",
        question: "How is the grocery list built?",
        summary: "One list for this week, next week, or dates you choose, up to 28 days.",
        paragraphs: [
          "There is one list for this week, next week, or dates you choose, up to 28 days.",
          "Items are grouped by department, scaled to the servings, and combined where the units allow. Each item shows which dinners need it.",
        ],
      },
      {
        id: "share-list",
        question: "Can I add items or share the list?",
        summary: "Yes. Add your own items, and share the list as text.",
        paragraphs: ["You can add items that are not in the recipes. You can also share the list as text."],
      },
      {
        id: "after-shopping",
        question: "Why did an item come back after I shopped?",
        summary: "Checked items stay bought. Only an extra amount is asked for.",
        paragraphs: [
          "Checking an item counts as bought. If the plan changes after shopping, the list only asks for the extra.",
          "An item is asked for again when a dinner needs more than you already checked off, or when that item was not checked. Cooking another dinner that uses an ingredient you already checked does not bring that item back.",
        ],
      },
    ],
  },
  {
    id: "cooking",
    title: "Cooking and recipes",
    items: [
      {
        id: "cooking-mode",
        question: "What happens in cooking mode?",
        summary: "One large step at a time, with the screen kept on.",
        paragraphs: [
          "Cooking mode shows one large step at a time. The screen stays on, and the ingredients are one tap away.",
          "Finishing a planned dinner marks it cooked.",
        ],
      },
      {
        id: "servings-units",
        question: "How do servings and units work?",
        summary: "Servings follow the household, and you can switch US or metric amounts.",
        paragraphs: [
          "The household size is who you usually cook for, from 1 to 20 people. A single dinner can be given different servings, and the grocery amounts scale with them.",
          "Recipe amounts can be shown in US units or metric units.",
        ],
      },
      {
        id: "recipes",
        question: "How many recipes are included?",
        summary: "Thousands of recipes, with search, filters and favourites.",
        paragraphs: [
          "Thousands of recipes are included in the app. You can search and filter them, save favourites, change the servings, and switch between US and metric amounts.",
        ],
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy and data",
    items: [
      {
        id: "where-data",
        question: "Where is my data stored?",
        summary: "Household, plans, favourites and grocery lists stay on the device.",
        paragraphs: [
          "Your household, exclusions, plans, favourites and grocery lists are stored on the device and are not sent to us. They may be included in your own device backup.",
          "There are no accounts, ads, analytics or tracking.",
          "Data reaches a support server only if you use in-app support. The privacy policy describes exactly what a request can include.",
        ],
      },
      {
        id: "reset",
        question: "How do I reset my data?",
        summary: "Reset all data deletes what is on the device. Sent requests stay on the server.",
        paragraphs: [
          "Reset all data, in Settings, deletes everything stored on the device, including saved photos and unsent reports. Requests already sent stay on the support server.",
          "Reset support identity unlinks this device from past requests, so the app no longer opens them. The requests stay on the server. Unsent reports on the device are deleted too. This needs a connection. Without one, nothing changes.",
        ],
      },
    ],
  },
];

export const homeQuestionIds = ["account", "offline", "allergies", "where-data"] as const;

export function faqItem(id: string): FaqItem {
  for (const group of faqGroups) {
    const item = group.items.find((candidate) => candidate.id === id);
    if (item) return item;
  }
  throw new Error(`Unknown FAQ id ${id}`);
}

export const faqCount = faqGroups.reduce((sum, group) => sum + group.items.length, 0);
