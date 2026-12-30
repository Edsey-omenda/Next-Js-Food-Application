// Cooking guides. Each section is [heading, text or list].
export const guides = [
  {
    slug: "food-safety",
    title: "Food Safety Basics",
    summary: "Cooking temperatures, cooling and leftovers, in one short page.",
    minutes: 2,
    sections: [
      ["Cook it through", [
        "Ground beef, pork, veal and lamb: 71°C (160°F)",
        "All poultry: 74°C (165°F)",
        "Whole cuts of beef, pork, veal and lamb: 63°C (145°F), then rest for at least 3 minutes",
        "Reheated leftovers: 74°C (165°F)",
      ]],
      ["Use a thermometer", "Color is not a reliable sign. Push the thermometer into the thickest part, away from bone."],
      ["Cool it quickly", "Refrigerate leftovers within 2 hours, or within 1 hour when it is hotter than 32°C. Split large pots into shallow containers so they cool faster."],
      ["Keep it cold", "Keep your fridge at 4°C or colder, and use most cooked leftovers within 3 to 4 days."],
    ],
    source: {
      label: "U.S. Department of Agriculture, Food Safety Basics",
      url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/steps-keep-food-safe",
    },
  },
  {
    slug: "measuring",
    title: "Measuring Without Guessing",
    summary: "Spoons, cups and grams, and when it matters.",
    minutes: 2,
    sections: [
      ["Useful conversions", ["1 teaspoon is 5 ml", "1 tablespoon is 15 ml, or 3 teaspoons", "1 metric cup is 250 ml", "1 liter is 1,000 ml, or 4 metric cups"]],
      ["Weigh your flour", "A cup of flour can weigh very different amounts depending on how tightly it is packed. For bread and baking, a scale gives the same result every time."],
      ["Relax with the rest", "For stews, salads and stir-fries, recipe amounts are a starting point. Taste as you go."],
    ],
  },
  {
    slug: "knife-skills",
    title: "Knife Skills for Beginners",
    summary: "Cut faster and more safely with three simple habits.",
    minutes: 3,
    sections: [
      ["Hold on to your fingertips", "Curl your fingers into a claw and let the flat of the blade rest against your knuckles."],
      ["Stop the board sliding", "Put a damp cloth under your chopping board. A board that moves is how most slips begin."],
      ["Keep it sharp", "A sharp knife needs less force, so it is easier to control. If it squashes a tomato, it is time to sharpen."],
      ["Three cuts to learn first", ["Slice: even, straight cuts", "Dice: slices, then sticks, then cubes", "Shred: roll leaves up tightly and slice finely"]],
    ],
  },
  {
    slug: "spice-cupboard",
    title: "Build a Small Spice Cupboard",
    summary: "Eight jars that cover most of the recipes on this site.",
    minutes: 2,
    sections: [
      ["Start with these", ["Black pepper", "Cumin", "Coriander", "Turmeric", "Cardamom", "Cloves", "Cinnamon", "Chili flakes"]],
      ["Wake them up", "Warm whole spices in a dry pan until they smell strong, then grind. They burn quickly, so keep them moving."],
      ["Store them well", "Keep jars closed, away from light and heat. If a spice no longer smells of much, it won't taste of much either."],
    ],
  },
  {
    slug: "plan-a-week",
    title: "Plan a Week of Meals",
    summary: "A simple routine that saves money and wastes less.",
    minutes: 2,
    sections: [
      ["Look before you shop", "Check the fridge first and plan one or two meals around what needs using."],
      ["Leave gaps", "Plan four or five dinners, not seven. Leftovers and changed plans will fill the rest."],
      ["Share ingredients", "Pick recipes that overlap. Tomatoes and onions can go into sukuma wiki, githeri and kachumbari in the same week."],
      ["Let the site do the list", "Add your meals to the planner, then send all their ingredients to your shopping list in one click."],
    ],
  },
];
export const findGuide = (slug) => guides.find((guide) => guide.slug === slug);
