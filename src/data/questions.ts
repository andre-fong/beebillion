import { AnswerTierId } from './tiers';

/**
 * Single accepted answer inside a rarity tier.
 * - `label`: Canonical display name shown on reveal and inside "The Catch".
 * - `aliases`: Any alternate phrasings, shorthand, or nicknames accepted immediately.
 */
export interface AnswerEntry {
  label: string;
  aliases: string[];
}

/**
 * Custom relationship prompt schema.
 * To customize Beebillion with your own relationship questions, edit the
 * `QUESTIONS` array below (keep unique `id`s and include at least 1 answer per tier).
 *
 * - `note` (optional): Personal inside joke or memory shown on Round Reveal.
 * - `featuredBestAnswer`: Highlighted on Reveal as the "One in a Beebillion pick".
 * - `answers`: Grouped by the 6 scoring tiers (10 / 15 / 30 / 60 / 85 / 100 pts).
 */
export interface RelationshipQuestion {
  id: string;
  promptText: string;
  note?: string;
  featuredBestAnswer: string;
  answers: Record<AnswerTierId, AnswerEntry[]>;
}

const e = (label: string, ...aliases: string[]): AnswerEntry => ({ label, aliases });

/**
 * 20 realistic placeholder relationship prompts so you can playtest the full
 * 0m -> 8,000m+ gift loop and "Continue Playing" right out of the box.
 * Swap these out anytime with your real memories, inside jokes, and favorites!
 */
export const QUESTIONS: RelationshipQuestion[] = [
  {
    id: 'q-01-cozy-dinner',
    promptText: 'Name a comfort food we always end up ordering when we stay in.',
    note: 'Bonus imaginary points if we share the last bite anyway.',
    featuredBestAnswer: 'Soup Dumplings',
    answers: {
      plankton: [e('Pizza', 'pie', 'pepperoni pizza', 'cheese pizza'), e('Burgers', 'burger', 'cheeseburger'), e('Sushi', 'rolls')],
      tooClever: [e('Pad Thai', 'thai noodles'), e('Ramen', 'noodles')],
      schooler: [e('Tacos', 'taco', 'birria tacos'), e('Thai Curry', 'curry', 'green curry', 'red curry'), e('Pho', 'vietnamese soup')],
      rare: [e('Korean Fried Chicken', 'kfc korean', 'bonchon'), e('Dumplings', 'potstickers', 'gyoza'), e('Poke Bowl', 'poke')],
      deepCut: [e('Tteokbokki', 'rice cakes', 'spicy rice cakes'), e('Butter Chicken', 'tikka masala', 'indian food'), e('Bibimbap', 'stone bowl')],
      beebillion: [e('Soup Dumplings', 'xiao long bao', 'xlb'), e('Dan Dan Noodles', 'dan dan')],
    },
  },
  {
    id: 'q-02-coffee-order',
    promptText: 'Name a drink order we grab on a morning walk together.',
    note: 'Somehow we always take a sip from each other’s cup to compare.',
    featuredBestAnswer: 'Hojicha Latte',
    answers: {
      plankton: [e('Iced Latte', 'latte', 'coffee'), e('Cappuccino', 'cap'), e('Hot Chocolate', 'hot cocoa', 'cocoa')],
      tooClever: [e('Matcha Latte', 'matcha', 'iced matcha'), e('Chai Latte', 'chai')],
      schooler: [e('Americano', 'black coffee'), e('Cold Brew', 'nitro cold brew'), e('Flat White', 'cortado')],
      rare: [e('Lavender Latte', 'honey lavender latte'), e('Brown Sugar Shaken Espresso', 'brown sugar latte'), e('London Fog', 'earl grey latte')],
      deepCut: [e('Einspanner', 'vienna latte', 'cream latte'), e('Ube Latte', 'purple yam latte'), e('Dirty Chai', 'chai espresso')],
      beebillion: [e('Hojicha Latte', 'hojicha', 'roasted green tea latte'), e('Black Sesame Latte', 'sesame latte')],
    },
  },
  {
    id: 'q-03-date-night',
    promptText: 'Name a classic weekend date idea we never get tired of.',
    note: 'The best plans are the ones where we still walk home laughing.',
    featuredBestAnswer: 'Late-Night Bookstore Browse',
    answers: {
      plankton: [e('Dinner and a Movie', 'movies', 'movie night', 'cinema'), e('Picnic', 'park picnic'), e('Brunch', 'breakfast date')],
      tooClever: [e('Museum', 'art museum', 'gallery'), e('Mini Golf', 'putt putt')],
      schooler: [e('Farmers Market', 'market', 'sunday market'), e('Bowling', 'arcade'), e('Baking Together', 'baking', 'cooking class')],
      rare: [e('Pottery Class', 'ceramics', 'clay class'), e('Botanical Garden', 'conservatory'), e('Board Game Cafe', 'board games')],
      deepCut: [e('Thrift Shopping', 'thrifting', 'flea market', 'vintage shopping'), e('Planetarium', 'stargazing'), e('Jazz Bar', 'live jazz', 'listening bar')],
      beebillion: [e('Late-Night Bookstore Browse', 'bookstore', 'indie bookstore', 'book shopping'), e('Botanical Sketch Walk', 'sketch walk')],
    },
  },
  {
    id: 'q-04-roadtrip-snack',
    promptText: 'Name a road-trip snack that disappears in the first 30 minutes.',
    note: 'The passenger seat officially owns snack distribution rights.',
    featuredBestAnswer: 'Sour Patch Watermelon',
    answers: {
      plankton: [e('Chips', 'potato chips', 'lays'), e('Popcorn', 'kettle corn'), e('Gummy Bears', 'gummies', 'haribo')],
      tooClever: [e('Cheez-Its', 'cheezits', 'goldfish'), e('M&Ms', 'peanut m&ms', 'm and ms')],
      schooler: [e('Pretzels', 'pretzel bites'), e('Trail Mix', 'mixed nuts'), e('Beef Jerky', 'jerky')],
      rare: [e('Seaweed Snacks', 'roasted seaweed', 'nori'), e('Pocky', 'chocolate pocky'), e('Kettle Salt and Vinegar', 'salt and vinegar chips')],
      deepCut: [e('Dried Mango', 'spicy dried mango', 'mango slices'), e('Hi-Chew', 'hichew'), e('Wasabi Peas', 'spicy peas')],
      beebillion: [e('Sour Patch Watermelon', 'watermelon gummies', 'sour watermelon'), e('Prawn Crackers', 'shrimp chips')],
    },
  },
  {
    id: 'q-05-winter-activity',
    promptText: 'Name a cozy winter activity perfect for a snowy Sunday.',
    note: 'Blanket forts remain strongly encouraged regardless of age.',
    featuredBestAnswer: 'Making Mulled Cider',
    answers: {
      plankton: [e('Watching Movies', 'movie marathon', 'christmas movies'), e('Hot Chocolate', 'making hot cocoa', 'cocoa'), e('Ice Skating', 'skating')],
      tooClever: [e('Building a Snowman', 'snowman', 'sledding'), e('Puzzles', 'jigsaw puzzle')],
      schooler: [e('Baking Cookies', 'christmas cookies', 'cookies'), e('Reading', 'reading by the fire'), e('Board Games', 'card games')],
      rare: [e('Fireplace Hangout', 'sitting by the fire', 'bonfire'), e('Gingerbread House', 'decorating gingerbread'), e('Christmas Market', 'holiday market')],
      deepCut: [e('Simmer Pot', 'stovetop potpourri', 'orange cloves'), e('Late-Night Drive for Lights', 'christmas lights', 'holiday lights'), e('Knitting', 'crocheting', 'crafts')],
      beebillion: [e('Making Mulled Cider', 'mulled wine', 'spiced cider', 'gluhwein'), e('Snowy Cabin Polaroid Walk', 'polaroid walk')],
    },
  },
  {
    id: 'q-06-movie-comfort',
    promptText: 'Name a movie genre or franchise we always agree to rewatch.',
    note: 'Zero scrolling paralysis when one of these comes up.',
    featuredBestAnswer: 'Studio Ghibli',
    answers: {
      plankton: [e('Rom-Com', 'romantic comedy', 'rom com'), e('Harry Potter', 'hogwarts'), e('Disney', 'pixar')],
      tooClever: [e('Star Wars', 'jedi'), e('Marvel', 'mcu', 'superhero')],
      schooler: [e('Lord of the Rings', 'lotr', 'hobbit'), e('Mystery', 'whodunit', 'knives out'), e('Animated', 'animation')],
      rare: [e('Heist Movies', 'heist', 'oceans eleven'), e('Wes Anderson', 'grand budapest'), e('Sci-Fi', 'interstellar')],
      deepCut: [e('A24', 'indie drama', 'indie film'), e('Nora Ephron', 'youve got mail'), e('Stop Motion', 'claymation', 'coraline')],
      beebillion: [e('Studio Ghibli', 'ghibli', 'spirited away', 'totoro', 'howls moving castle'), e('Before Trilogy', 'before sunrise')],
    },
  },
  {
    id: 'q-07-breakfast-treat',
    promptText: 'Name something we get excited to see on a brunch menu.',
    note: 'Ordering one sweet and one savory to split is mandatory.',
    featuredBestAnswer: 'Shakshuka',
    answers: {
      plankton: [e('Pancakes', 'blueberry pancakes', 'buttermilk pancakes'), e('Waffles', 'belgian waffle'), e('Eggs Benedict', 'benedict')],
      tooClever: [e('French Toast', 'brioche french toast'), e('Avocado Toast', 'avo toast')],
      schooler: [e('Croissant', 'almond croissant', 'pain au chocolat'), e('Breakfast Burrito', 'burrito'), e('Hash Browns', 'home fries')],
      rare: [e('Chilaquiles', 'verde chilaquiles'), e('Chicken and Waffles', 'chicken & waffles'), e('Cinnamon Roll', 'sticky bun')],
      deepCut: [e('Dutch Baby', 'german pancake'), e('Cardamom Bun', 'swedish bun', 'fika bun'), e('Kouign-Amann', 'kouign amann')],
      beebillion: [e('Shakshuka', 'baked eggs'), e('Japanese Souffle Pancakes', 'souffle pancake', 'fluffy pancake')],
    },
  },
  {
    id: 'q-08-travel-dream',
    promptText: 'Name a dream destination sitting high on our travel bucket list.',
    note: 'We definitely already have way too many food pins saved on the map.',
    featuredBestAnswer: 'Hokkaido',
    answers: {
      plankton: [e('Japan', 'tokyo', 'kyoto'), e('Italy', 'rome', 'amalfi', 'florence'), e('Paris', 'france')],
      tooClever: [e('Iceland', 'reykjavik', 'northern lights'), e('Switzerland', 'alps', 'zurich')],
      schooler: [e('Portugal', 'lisbon', 'porto'), e('Greece', 'santorini', 'athens'), e('New Zealand', 'queenstown')],
      rare: [e('Norway', 'tromso', 'fjords'), e('Banff', 'canadian rockies'), e('Taiwan', 'taipei')],
      deepCut: [e('Dolomites', 'italian alps'), e('Azores', 'portuguese islands'), e('Seoul', 'south korea', 'jeju')],
      beebillion: [e('Hokkaido', 'sapporo', 'niseko'), e('Faroe Islands', 'faroes')],
    },
  },
  {
    id: 'q-09-houseplant',
    promptText: 'Name a plant or herb you would love growing in the kitchen or living room.',
    note: 'Foreshadowing? Who, me? Never.',
    featuredBestAnswer: 'Thai Basil',
    answers: {
      plankton: [e('Basil', 'sweet basil'), e('Monstera', 'swiss cheese plant'), e('Succulent', 'cactus')],
      tooClever: [e('Pothos', 'devils ivy'), e('Mint', 'peppermint')],
      schooler: [e('Rosemary', 'thyme'), e('Snake Plant', 'sansevieria'), e('Fiddle Leaf Fig', 'ficus')],
      rare: [e('Cilantro', 'coriander'), e('String of Pearls', 'trailing plant'), e('Orchid', 'moth orchid')],
      deepCut: [e('Pilea', 'chinese money plant', 'pancake plant'), e('Chives', 'scallions', 'green onions'), e('Calathea', 'prayer plant')],
      beebillion: [e('Thai Basil', 'holy basil'), e('Yuzu Tree', 'dwarf citrus', 'calamondin')],
    },
  },
  {
    id: 'q-10-night-routine',
    promptText: 'Name a tiny everyday habit that makes winding down at night feel cozy.',
    note: 'Bonus points for the soft warm lamp rule — no harsh overhead lights.',
    featuredBestAnswer: 'Lighting a Cedar Candle',
    answers: {
      plankton: [e('Brushing Teeth', 'skincare', 'face wash'), e('Reading', 'book'), e('Watching TV', 'youtube', 'show')],
      tooClever: [e('Herbal Tea', 'tea', 'chamomile'), e('Warm Shower', 'bath', 'hot shower')],
      schooler: [e('Dim Lights', 'lamps', 'warm lamp', 'fairy lights'), e('Stretching', 'yoga'), e('Journaling', 'diary')],
      rare: [e('Scented Candle', 'candle', 'lighting a candle'), e('Fuzzy Socks', 'slippers', 'pajamas'), e('Lip Balm', 'hand cream')],
      deepCut: [e('Diffuser', 'essential oil', 'lavender spray', 'pillow spray'), e('Crossword', 'wordle', 'connections'), e('Foot Massage', 'back rub')],
      beebillion: [e('Lighting a Cedar Candle', 'pine candle', 'wood wick candle', 'cedar candle'), e('Listening to Rain Sounds', 'rain sounds', 'white noise')],
    },
  },
  {
    id: 'q-11-dessert',
    promptText: 'Name a dessert we could never say no to splitting after dinner.',
    note: 'There is always a separate pocket for dessert.',
    featuredBestAnswer: 'Burnt Basque Cheesecake',
    answers: {
      plankton: [e('Ice Cream', 'gelato'), e('Chocolate Cake', 'cake', 'lava cake'), e('Cookies', 'chocolate chip cookie')],
      tooClever: [e('Tiramisu', 'espresso cake'), e('Brownie', 'brownie sundae')],
      schooler: [e('Creme Brulee', 'custard'), e('Cheesecake', 'ny cheesecake'), e('Churros', 'churro')],
      rare: [e('Panna Cotta', 'mousse'), e('Affogato', 'espresso ice cream'), e('Fruit Tart', 'lemon tart')],
      deepCut: [e('Mille Crepe', 'crepe cake', 'lady m'), e('Matcha Tiramisu', 'matcha cake'), e('Sticky Toffee Pudding', 'toffee pudding')],
      beebillion: [e('Burnt Basque Cheesecake', 'basque cheesecake', 'san sebastian cheesecake'), e('Hojicha Soft Serve', 'black sesame ice cream')],
    },
  },
  {
    id: 'q-12-sound',
    promptText: 'Name a cozy sound that instantly makes you relax.',
    note: 'Basically the audio version of a warm sweater.',
    featuredBestAnswer: 'Snow Crunch Under Boots',
    answers: {
      plankton: [e('Rain', 'rainfall', 'rain on window'), e('Ocean Waves', 'waves', 'ocean'), e('Fireplace', 'crackling fire', 'fire')],
      tooClever: [e('Lo-Fi Music', 'lofi', 'jazz'), e('Cat Purring', 'purring')],
      schooler: [e('Thunder', 'thunderstorm', 'distant thunder'), e('Wind Chimes', 'birds chirping', 'birds'), e('Coffee Machine', 'espresso', 'kettle')],
      rare: [e('Vinyl Crackle', 'record player', 'turntable'), e('Turning Pages', 'book pages'), e('Forest Wind', 'rustling leaves', 'trees')],
      deepCut: [e('Espresso Steaming', 'milk frothing'), e('Boiling Broth', 'soup bubbling', 'sizzling pan'), e('Piano Lullaby', 'soft piano')],
      beebillion: [e('Snow Crunch Under Boots', 'crunching snow', 'footsteps in snow'), e('Wooden Spoon Stirring', 'ceramic mug clink')],
    },
  },
  {
    id: 'q-13-holiday-smell',
    promptText: 'Name a scent that immediately smells like December and the holidays.',
    note: 'If this could be bottled into a winter breeze, we’d keep it year-round.',
    featuredBestAnswer: 'Simmering Star Anise',
    answers: {
      plankton: [e('Pine', 'christmas tree', 'fir', 'spruce'), e('Cinnamon', 'cinnamon stick'), e('Peppermint', 'candy cane')],
      tooClever: [e('Vanilla', 'sugar cookie'), e('Gingerbread', 'ginger')],
      schooler: [e('Hot Cocoa', 'chocolate'), e('Woodsmoke', 'fireplace', 'campfire'), e('Cranberry', 'mulled wine')],
      rare: [e('Cedarwood', 'cedar', 'balsam'), e('Cloves', 'nutmeg', 'allspice'), e('Roasted Chestnuts', 'chestnuts')],
      deepCut: [e('Dried Orange', 'citrus peel', 'bergamot'), e('Eucalyptus', 'winter mint'), e('Cardamom', 'chai spice')],
      beebillion: [e('Simmering Star Anise', 'star anise', 'anise'), e('Crisp First Snow', 'cold air', 'frost')],
    },
  },
  {
    id: 'q-14-grocery-staple',
    promptText: 'Name an item that mysteriously ends up in our shopping cart every single trip.',
    note: 'We walked in for “just two things.” Every single time.',
    featuredBestAnswer: 'Chili Crisp',
    answers: {
      plankton: [e('Eggs', 'milk'), e('Bread', 'sourdough', 'baguette'), e('Snacks', 'chips', 'crackers')],
      tooClever: [e('Cheese', 'brie', 'cheddar'), e('Berries', 'strawberries', 'blueberries')],
      schooler: [e('Sparkling Water', 'seltzer', 'lacroix'), e('Oat Milk', 'almond milk'), e('Avocados', 'avocado')],
      rare: [e('Dark Chocolate', 'chocolate bar'), e('Flowers', 'bouquet', 'tulips'), e('Fancy Pasta', 'pasta')],
      deepCut: [e('Kewpie Mayo', 'kewpie'), e('Frozen Dumplings', 'trader joes dumplings'), e('Pistachios', 'marcona almonds')],
      beebillion: [e('Chili Crisp', 'lao gan ma', 'chili oil'), e('Yuzu Kosho', 'miso paste')],
    },
  },
  {
    id: 'q-15-cute-animal',
    promptText: 'Name an animal we would instantly stop walking to admire.',
    note: 'Crossing the street solely to say hi to a dog is a valid life choice.',
    featuredBestAnswer: 'Pallas Cat',
    answers: {
      plankton: [e('Golden Retriever', 'dog', 'puppy'), e('Cat', 'kitten'), e('Penguin', 'penguins')],
      tooClever: [e('Red Panda', 'panda'), e('Otter', 'sea otter')],
      schooler: [e('Corgi', 'shiba', 'shiba inu'), e('Owl', 'snowy owl'), e('Seal', 'baby seal')],
      rare: [e('Capybara', 'capy'), e('Fox', 'arctic fox'), e('Hedgehog', 'bunny', 'rabbit')],
      deepCut: [e('Quokka', 'wallaby'), e('Axolotl', 'puffin'), e('Highland Cow', 'fluffy cow')],
      beebillion: [e('Pallas Cat', 'manul', 'grumpy cat'), e('Japanese Snow Monkey', 'snow monkey', 'macaque')],
    },
  },
  {
    id: 'q-16-photo-spot',
    promptText: 'Name a type of spot where we always stop to take a photo together.',
    note: 'One “real” photo, three blurry ones, and one where someone blinks.',
    featuredBestAnswer: 'Steam Over a Winter Pier',
    answers: {
      plankton: [e('Beach Sunset', 'sunset', 'beach'), e('Christmas Tree', 'holiday tree'), e('Mirror', 'elevator mirror', 'mirror selfie')],
      tooClever: [e('Coffee Shop', 'cafe', 'latte art'), e('Bridge', 'skyline')],
      schooler: [e('Rooftop', 'overlook', 'viewpoint'), e('Park', 'blossoms', 'cherry blossoms'), e('Street Mural', 'mural')],
      rare: [e('Lighthouse', 'boardwalk', 'pier'), e('Photo Booth', 'photobooth'), e('Neon Sign', 'diner')],
      deepCut: [e('Snowy Alley', 'lamppost', 'lanterns'), e('Train Window', 'ferry deck'), e('Convex Mirror', 'corner mirror', 'fish eye')],
      beebillion: [e('Steam Over a Winter Pier', 'foggy pier', 'frozen dock'), e('Bookstore Aisle', 'vintage elevator')],
    },
  },
  {
    id: 'q-17-desk-item',
    promptText: 'Name something small that makes a workspace feel way more inviting.',
    note: 'Little comforts turn long workdays into good ones.',
    featuredBestAnswer: 'Warm Monitor Light Bar',
    answers: {
      plankton: [e('Lamp', 'desk lamp', 'light'), e('Plant', 'desk plant', 'succulent'), e('Mug', 'coffee mug')],
      tooClever: [e('Candle', 'scented candle'), e('Coaster', 'desk mat')],
      schooler: [e('Framed Photo', 'polaroid', 'picture'), e('Notebook', 'sticky notes', 'pen'), e('Headphones', 'speaker')],
      rare: [e('Hand Cream', 'lip balm', 'lotion'), e('Wireless Charger', 'charger', 'charging stand'), e('Mechanical Keyboard', 'wrist rest')],
      deepCut: [e('Mug Warmer', 'cup warmer'), e('Keycap Toy', 'fidget', 'hourglass'), e('Diffuser', 'mini humidifier')],
      beebillion: [e('Warm Monitor Light Bar', 'monitor light', 'screen bar'), e('Mini Bonsai', 'moss ball', 'marimo')],
    },
  },
  {
    id: 'q-18-playlist-vibe',
    promptText: 'Name a vibe or genre that belongs on our late-night drive playlist.',
    note: 'Extra sparkle when the highway streetlights drift past the windshield.',
    featuredBestAnswer: 'City Pop',
    answers: {
      plankton: [e('Pop', 'taylor swift', 'throwbacks'), e('R&B', 'rnb', 'soul'), e('Indie', 'indie pop')],
      tooClever: [e('Lo-Fi', 'lofi'), e('Jazz', 'smooth jazz')],
      schooler: [e('Acoustic', 'folk', 'soft rock'), e('Dream Pop', 'chill'), e('Soundtracks', 'movie scores')],
      rare: [e('Synthwave', 'retrowave', 'electronic'), e('Bedroom Pop', 'alt r&b'), e('Bossa Nova', 'bossa')],
      deepCut: [e('Shoegaze', 'ambient'), e('Neo-Soul', 'funk'), e('French Pop', 'cafe jazz')],
      beebillion: [e('City Pop', 'japanese city pop', 'plastic love'), e('Ambient Piano', 'ryuichi sakamoto', 'nils frahm')],
    },
  },
  {
    id: 'q-19-kitchen-upgrade',
    promptText: 'Name a fun kitchen gadget or tool that makes cooking together even better.',
    note: 'Bonus fun when it smells incredible within 5 minutes.',
    featuredBestAnswer: 'Takoyaki Pan',
    answers: {
      plankton: [e('Air Fryer', 'airfryer'), e('Blender', 'vitamix'), e('Coffee Maker', 'espresso machine')],
      tooClever: [e('Rice Cooker', 'zojirushi'), e('Waffle Maker', 'waffle iron')],
      schooler: [e('Cast Iron Skillet', 'cast iron'), e('Stand Mixer', 'kitchenaid'), e('Dutch Oven', 'le creuset')],
      rare: [e('Milk Frother', 'frother', 'matcha whisk'), e('Immersion Blender', 'hand blender'), e('Pasta Maker', 'pasta roller')],
      deepCut: [e('Electric Kettle', 'gooseneck kettle'), e('Mandoline', 'zester', 'microplane'), e('Wok', 'hot pot', 'fondue')],
      beebillion: [e('Takoyaki Pan', 'ebleskiver pan'), e('Ramen Timer', 'moka pot', 'sous vide')],
    },
  },
  {
    id: 'q-20-sweet-compliment',
    promptText: 'Name one tiny thing that makes a relationship feel genuinely special.',
    note: 'Honestly, every single one of these feels like us. Merry Christmas.',
    featuredBestAnswer: 'Remembering the Little Details',
    answers: {
      plankton: [e('Laughing Together', 'laughing', 'laughter', 'humor'), e('Hugs', 'cuddles', 'holding hands'), e('Communication', 'listening', 'trust')],
      tooClever: [e('Inside Jokes', 'jokes'), e('Kindness', 'patience')],
      schooler: [e('Making Coffee', 'cooking together', 'food'), e('Good Morning Texts', 'texts', 'notes'), e('Quality Time', 'support')],
      rare: [e('Sending Memes', 'reels', 'tiktoks'), e('Listening to Stories', 'cheering on'), e('Sharing Fries', 'last bite')],
      deepCut: [e('Checking In', 'asking how day went', 'bringing snacks'), e('Dancing in the Kitchen', 'kitchen dancing'), e('Cozy Silence', 'comfortable silence')],
      beebillion: [e('Remembering the Little Details', 'little details', 'small details', 'thoughtfulness'), e('Always Feeling Like Home', 'feeling like home', 'home')],
    },
  },
];

export function getQuestionById(id: string | null): RelationshipQuestion | undefined {
  if (!id) return undefined;
  return QUESTIONS.find((q) => q.id === id);
}
