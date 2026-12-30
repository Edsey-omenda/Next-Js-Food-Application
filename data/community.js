// Sample community content. None of these people, events or conversations are real.
import { meals } from "./meals";

export const slugOf = (text) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const about = {
  "John Doe": ["Burgers and grills", "Weekend griller who believes a good burger needs only salt, heat and patience."],
  "Max Schwarz": ["Curries and one-pot dinners", "Cooks big pots of something spicy and always has leftovers to share."],
  "Emily Chen": ["Dumplings and noodles", "Learned to fold dumplings at the family table and still races to fold the most."],
  "Laura Smith": ["Comfort food", "Collects the kind of recipes people ask for twice."],
  "Mario Rossi": ["Pizza and bread", "Happiest with flour on the counter and dough rising by the window."],
  "Franz Huber": ["Austrian classics", "Keeps traditional recipes simple, crisp and properly golden."],
  "Sophia Green": ["Salads and vegetables", "Shops first, plans later, and lets the freshest vegetables decide dinner."],
  "James Edsey": ["Quick bites", "Builds websites by day and quick snacks between commits."],
  "Amina Yusuf": ["Swahili coast cooking", "Cooks the dishes of the coast: coconut, cardamom and very brown onions."],
  "Wanjiru Kamau": ["Kenyan home cooking", "Everyday Kenyan food, from morning mandazi to a proper ugali."],
  "Peter Mwangi": ["Beans, maize and grills", "Makes filling, low-cost meals for a full table."],
};

export const cooks = Object.entries(about).map(([name, [speciality, bio]]) => ({
  slug: slugOf(name),
  name,
  speciality,
  bio,
  meals: meals.filter((meal) => meal.creator === name),
}));
export const findCook = (slug) => cooks.find((cook) => cook.slug === slug);

// weekday: 0 is Sunday. week: which one in the month. Dates work themselves out.
export const events = [
  { id: "chapati-night", title: "Chapati Night", weekday: 5, week: 1, time: "18:30", place: "Online", text: "Mix, coil and roll together. Have your dough rested before we start.", meal: "soft-layered-chapati" },
  { id: "market-walk", title: "Market Walk and Cook", weekday: 6, week: 2, time: "09:00", place: "Nairobi", text: "Choose vegetables at the market, then cook a simple lunch from the basket.", meal: "sukuma-wiki" },
  { id: "dumpling-club", title: "Dumpling Folding Club", weekday: 3, week: 3, time: "19:00", place: "Online", text: "Three folds, one filling. Good for complete beginners.", meal: "homemade-dumplings" },
  { id: "pizza-sunday", title: "Slow Pizza Sunday", weekday: 0, week: 4, time: "15:00", place: "Online", text: "Dough in the afternoon, pizza by evening, with time for questions.", meal: "authentic-pizza" },
];

export const threads = [
  {
    slug: "ugali-without-lumps",
    title: "How do you keep ugali free of lumps?",
    topic: "Techniques",
    author: "John Doe",
    text: "Mine tastes fine but I always find dry pockets of flour. What am I doing wrong?",
    replies: [
      ["Wanjiru Kamau", "Make sure the water is really boiling, and add the flour in small amounts. Press the lumps against the side of the pot as you go."],
      ["Peter Mwangi", "A heavy pot and a flat wooden spoon help more than you would think."],
    ],
  },
  {
    slug: "cheap-weeknight-dinners",
    title: "Your best low-cost weeknight dinner?",
    topic: "Ideas",
    author: "Laura Smith",
    text: "Looking for something filling that uses what is already in the cupboard.",
    replies: [
      ["Peter Mwangi", "Githeri. Cook a big batch of beans at the weekend and it takes half an hour."],
      ["Amina Yusuf", "Coconut beans with rice. It tastes even better the next day."],
      ["Max Schwarz", "Any vegetables, one jar of curry paste. Done."],
    ],
  },
  {
    slug: "crisp-pizza-base",
    title: "Crisp pizza base without a pizza stone",
    topic: "Techniques",
    author: "Sophia Green",
    text: "My base is always pale and soft in the middle. Do I need a stone?",
    replies: [
      ["Mario Rossi", "No. Heat an upside-down baking tray in the oven, then slide the pizza onto it. Use less sauce than you think, too."],
    ],
  },
  {
    slug: "leftover-chapati",
    title: "What do you do with leftover chapati?",
    topic: "Leftovers",
    author: "Emily Chen",
    text: "I made far too many. Any ideas beyond reheating them?",
    replies: [
      ["Wanjiru Kamau", "Cut them into strips and fry with egg, onion and tomato."],
      ["James Edsey", "Roll one around beans and kachumbari. Best desk lunch there is."],
    ],
  },
];
export const findThread = (slug) => threads.find((thread) => thread.slug === slug);
