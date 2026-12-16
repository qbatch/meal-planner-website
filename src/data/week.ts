/**
 * Sample week for the hero. Amounts are for 4 people.
 * The grocery list is calculated from these lines so a swap stays consistent.
 *
 * Department order matches the app, including Frozen, Beverages and Other,
 * which this sample does not use.
 */

export const departments = [
  "Produce",
  "Meat & Seafood",
  "Dairy & Eggs",
  "Bakery",
  "Pantry",
  "Spices & Seasonings",
  "Frozen",
  "Beverages",
  "Other",
] as const;

export type Department = (typeof departments)[number];

export const units = ["lb", "oz", "tbsp", "tsp", "cup", "clove", "can", "bunch", "count"] as const;
export type Unit = (typeof units)[number];

export interface IngredientLine {
  name: string;
  department: Department;
  quantity: number;
  unit: Unit;
}

export interface Dinner {
  id: string;
  name: string;
  minutes: number;
  lines: IngredientLine[];
}

export interface Day {
  id: string;
  label: string;
  short: string;
}

export const days: readonly Day[] = [
  { id: "mon", label: "Monday", short: "Mon" },
  { id: "tue", label: "Tuesday", short: "Tue" },
  { id: "wed", label: "Wednesday", short: "Wed" },
  { id: "thu", label: "Thursday", short: "Thu" },
  { id: "fri", label: "Friday", short: "Fri" },
  { id: "sat", label: "Saturday", short: "Sat" },
  { id: "sun", label: "Sunday", short: "Sun" },
];

const line = (name: string, quantity: number, unit: Unit, department: Department): IngredientLine => ({
  name,
  quantity,
  unit,
  department,
});

export const dinners: Record<string, Dinner> = {
  chicken: {
    id: "chicken",
    name: "Lemon herb chicken with potatoes",
    minutes: 45,
    lines: [
      line("Chicken thighs", 2, "lb", "Meat & Seafood"),
      line("Potatoes", 1.5, "lb", "Produce"),
      line("Lemons", 2, "count", "Produce"),
      line("Olive oil", 2, "tbsp", "Pantry"),
      line("Garlic", 3, "clove", "Produce"),
      line("Dried thyme", 1, "tsp", "Spices & Seasonings"),
    ],
  },
  tacos: {
    id: "tacos",
    name: "Black bean tacos",
    minutes: 25,
    lines: [
      line("Black beans", 2, "can", "Pantry"),
      line("Corn tortillas", 12, "count", "Bakery"),
      line("Onions", 1, "count", "Produce"),
      line("Cheddar", 4, "oz", "Dairy & Eggs"),
      line("Limes", 2, "count", "Produce"),
      line("Ground cumin", 1, "tsp", "Spices & Seasonings"),
    ],
  },
  pasta: {
    id: "pasta",
    name: "Tomato basil pasta",
    minutes: 30,
    lines: [
      line("Spaghetti", 12, "oz", "Pantry"),
      line("Tomatoes", 1.5, "lb", "Produce"),
      line("Garlic", 3, "clove", "Produce"),
      line("Fresh basil", 1, "bunch", "Produce"),
      line("Parmesan", 2, "oz", "Dairy & Eggs"),
      line("Olive oil", 2, "tbsp", "Pantry"),
    ],
  },
  stirfry: {
    id: "stirfry",
    name: "Ginger beef stir-fry",
    minutes: 25,
    lines: [
      line("Beef sirloin", 1, "lb", "Meat & Seafood"),
      line("Broccoli", 12, "oz", "Produce"),
      line("Fresh ginger", 1, "tbsp", "Produce"),
      line("Soy sauce", 3, "tbsp", "Pantry"),
      line("Long-grain rice", 1.5, "cup", "Pantry"),
      line("Garlic", 2, "clove", "Produce"),
    ],
  },
  salmon: {
    id: "salmon",
    name: "Baked salmon with green beans",
    minutes: 30,
    lines: [
      line("Salmon fillets", 1.5, "lb", "Meat & Seafood"),
      line("Green beans", 1, "lb", "Produce"),
      line("Lemons", 1, "count", "Produce"),
      line("Olive oil", 1, "tbsp", "Pantry"),
      line("Garlic", 2, "clove", "Produce"),
    ],
  },
  curry: {
    id: "curry",
    name: "Vegetable curry",
    minutes: 40,
    lines: [
      line("Chickpeas", 2, "can", "Pantry"),
      line("Coconut milk", 1, "can", "Pantry"),
      line("Tomatoes", 1, "lb", "Produce"),
      line("Onions", 1, "count", "Produce"),
      line("Curry powder", 2, "tsp", "Spices & Seasonings"),
      line("Long-grain rice", 1.5, "cup", "Pantry"),
      line("Fresh ginger", 1, "tbsp", "Produce"),
      line("Spinach", 5, "oz", "Produce"),
    ],
  },
  soup: {
    id: "soup",
    name: "Chicken and rice soup",
    minutes: 45,
    lines: [
      line("Chicken thighs", 1, "lb", "Meat & Seafood"),
      line("Chicken broth", 6, "cup", "Pantry"),
      line("Long-grain rice", 1, "cup", "Pantry"),
      line("Carrots", 4, "count", "Produce"),
      line("Onions", 1, "count", "Produce"),
      line("Dried thyme", 1, "tsp", "Spices & Seasonings"),
    ],
  },
  mushroom: {
    id: "mushroom",
    name: "Mushroom spinach pasta",
    minutes: 25,
    lines: [
      line("Spaghetti", 12, "oz", "Pantry"),
      line("Mushrooms", 10, "oz", "Produce"),
      line("Spinach", 5, "oz", "Produce"),
      line("Garlic", 2, "clove", "Produce"),
      line("Parmesan", 2, "oz", "Dairy & Eggs"),
      line("Olive oil", 1, "tbsp", "Pantry"),
    ],
  },
  shrimp: {
    id: "shrimp",
    name: "Lemon garlic shrimp with rice",
    minutes: 20,
    lines: [
      line("Shrimp", 1.5, "lb", "Meat & Seafood"),
      line("Long-grain rice", 1.5, "cup", "Pantry"),
      line("Lemons", 1, "count", "Produce"),
      line("Garlic", 3, "clove", "Produce"),
      line("Butter", 2, "tbsp", "Dairy & Eggs"),
      line("Fresh parsley", 1, "bunch", "Produce"),
    ],
  },
};

/** Wednesday can be the planned pasta or either alternative. */
export const wednesdayChoices = ["pasta", "mushroom", "shrimp"] as const;
export type WednesdayChoice = (typeof wednesdayChoices)[number];

export const baseMenu = ["chicken", "tacos", "pasta", "stirfry", "salmon", "curry", "soup"] as const;

export function menuWithWednesday(choice: WednesdayChoice): string[] {
  const menu: string[] = [...baseMenu];
  menu[2] = choice;
  return menu;
}

export interface GroceryItem {
  name: string;
  department: Department;
  quantity: number;
  unit: Unit;
  amount: string;
  /** Day ids, in week order. */
  dayIds: string[];
  /** Dinner names, in week order. */
  dinners: string[];
}

export interface GrocerySection {
  department: Department;
  items: GroceryItem[];
}

export interface GroceryList {
  sections: GrocerySection[];
  items: GroceryItem[];
}

function formatQuantity(quantity: number): string {
  if (Number.isInteger(quantity)) return String(quantity);
  return String(Math.round(quantity * 100) / 100);
}

export function formatAmount(quantity: number, unit: Unit): string {
  const n = formatQuantity(quantity);
  switch (unit) {
    case "count":
      return n;
    case "clove":
      return `${n} ${quantity === 1 ? "clove" : "cloves"}`;
    case "can":
      return `${n} ${quantity === 1 ? "can" : "cans"}`;
    case "bunch":
      return `${n} ${quantity === 1 ? "bunch" : "bunches"}`;
    case "cup":
      return `${n} ${quantity === 1 ? "cup" : "cups"}`;
    case "tbsp":
      return `${n} tbsp`;
    case "tsp":
      return `${n} tsp`;
    case "lb":
      return `${n} lb`;
    case "oz":
      return `${n} oz`;
  }
}

/**
 * Combine lines that share a name and a unit. Different units stay separate,
 * which is the same rule the app uses when amounts cannot be added.
 */
export function groceryList(menuIds: readonly string[]): GroceryList {
  type Bucket = {
    name: string;
    department: Department;
    unit: Unit;
    quantity: number;
    dayIds: string[];
    dinners: string[];
  };

  const buckets = new Map<string, Bucket>();

  menuIds.forEach((dinnerId, index) => {
    const dinner = dinners[dinnerId];
    const day = days[index];
    if (!dinner || !day) throw new Error(`Missing dinner or day for ${dinnerId}`);
    for (const item of dinner.lines) {
      const key = `${item.department}\u0000${item.name}\u0000${item.unit}`;
      const existing = buckets.get(key);
      if (existing) {
        existing.quantity += item.quantity;
        existing.dayIds.push(day.id);
        existing.dinners.push(dinner.name);
      } else {
        buckets.set(key, {
          name: item.name,
          department: item.department,
          unit: item.unit,
          quantity: item.quantity,
          dayIds: [day.id],
          dinners: [dinner.name],
        });
      }
    }
  });

  const items: GroceryItem[] = [...buckets.values()]
    .map((bucket) => ({
      name: bucket.name,
      department: bucket.department,
      quantity: Math.round(bucket.quantity * 100) / 100,
      unit: bucket.unit,
      amount: formatAmount(Math.round(bucket.quantity * 100) / 100, bucket.unit),
      dayIds: bucket.dayIds,
      dinners: bucket.dinners,
    }))
    .sort((a, b) => {
      const departmentOrder = departments.indexOf(a.department) - departments.indexOf(b.department);
      if (departmentOrder !== 0) return departmentOrder;
      return a.name.localeCompare(b.name);
    });

  const sections: GrocerySection[] = departments
    .map((department) => ({
      department,
      items: items.filter((item) => item.department === department),
    }))
    .filter((section) => section.items.length > 0);

  return { sections, items };
}

export function forDinners(names: readonly string[]): string {
  return `For ${names.join(", ")}`;
}

function expectItem(list: GroceryList, name: string, amount: string, dayIds: string): void {
  const item = list.items.find((candidate) => candidate.name === name);
  if (!item) throw new Error(`Missing grocery item ${name}`);
  if (item.amount !== amount) throw new Error(`${name}: expected ${amount}, got ${item.amount}`);
  if (item.dayIds.join(" ") !== dayIds) {
    throw new Error(`${name}: expected days ${dayIds}, got ${item.dayIds.join(" ")}`);
  }
}

function checkList(choice: WednesdayChoice, count: number, checks: Array<[string, string, string]>): void {
  const list = groceryList(menuWithWednesday(choice));
  if (list.items.length !== count) {
    throw new Error(`${choice}: expected ${count} items, got ${list.items.length}`);
  }
  for (const [name, amount, dayIds] of checks) expectItem(list, name, amount, dayIds);
}

checkList("pasta", 29, [
  ["Garlic", "10 cloves", "mon wed thu fri"],
  ["Lemons", "3", "mon fri"],
  ["Tomatoes", "2.5 lb", "wed sat"],
  ["Onions", "3", "tue sat sun"],
  ["Chicken thighs", "3 lb", "mon sun"],
  ["Olive oil", "5 tbsp", "mon wed fri"],
  ["Long-grain rice", "4 cups", "thu sat sun"],
  ["Dried thyme", "2 tsp", "mon sun"],
  ["Fresh ginger", "2 tbsp", "thu sat"],
]);

checkList("mushroom", 29, [
  ["Garlic", "9 cloves", "mon wed thu fri"],
  ["Tomatoes", "1 lb", "sat"],
  ["Mushrooms", "10 oz", "wed"],
  ["Spinach", "10 oz", "wed sat"],
  ["Olive oil", "4 tbsp", "mon wed fri"],
  ["Parmesan", "2 oz", "wed"],
]);

checkList("shrimp", 29, [
  ["Garlic", "10 cloves", "mon wed thu fri"],
  ["Lemons", "4", "mon wed fri"],
  ["Shrimp", "1.5 lb", "wed"],
  ["Butter", "2 tbsp", "wed"],
  ["Long-grain rice", "5.5 cups", "wed thu sat sun"],
  ["Olive oil", "3 tbsp", "mon fri"],
  ["Tomatoes", "1 lb", "sat"],
]);

const basilAfterMushroom = groceryList(menuWithWednesday("mushroom")).items.find((item) => item.name === "Fresh basil");
if (basilAfterMushroom) throw new Error("Fresh basil should leave the list when Wednesday is no longer tomato pasta");
