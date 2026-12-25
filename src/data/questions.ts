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
 * - `note` (optional): Personal inside joke or memory shown on Round Reveal.
 * - `featuredBestAnswer`: Highlighted as the "One in a Beebillion pick" (left empty for you to assign).
 * - `answers`: Grouped by the 6 scoring tiers (10 / 15 / 30 / 60 / 85 / 100 pts).
 *   `beebillion` arrays are intentionally left empty (`[]`) with TODO comments so you can assign them yourself.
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
 * 37 custom relationship prompts for Beebillion.
 * - Q1 keeps the exact 48 provided answers with expanded aliases and assigned tiers.
 * - Q2–Q6 keep every provided answer with expanded aliases plus additional answers.
 * - Q7–Q37 contain large generated answer banks across plankton, tooClever, schooler, rare, and deepCut.
 * - Search for `TODO: Assign One in a Beebillion` to pick your `beebillion` answer(s) and `featuredBestAnswer`.
 */
export const QUESTIONS: RelationshipQuestion[] = [
  {
    id: "q-01-active-outdoorsy-date",
    promptText: "Name a date location we've been to that was more active or outdoorsy.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Scarborough Bluffs", "scarb bluffs", "scarborough bluffs park", "bluffs", "bluffs park", "scarborough cliff", "scarborough cliffs", "bluffs lookout", "bluffs trail", "bluffers", "bluffers park", "east end bluffs", "cathedral bluffs", "lake ontario cliffs", "scarb bluffs park"),
        e("Niagara Falls", "niagara", "falls", "horseshoe falls", "american falls", "niagara trip", "niagaraontario", "niagara canada", "clifton hill", "fallsview", "table rock", "journey behind the falls", "niagara fireworks", "niagara boardwalk"),
        e("Canada’s Wonderland", "wonderland", "rollercoaster", "rollercoasters", "amusement park", "theme park", "vaughan theme park", "leviathan", "behemoth", "yukon striker", "splash works", "halloween haunt", "winterfest", "cw", "canadas wonderland park"),
        e("Center Island", "centre island", "toronto center island", "toronto centre island", "snake island", "ward’s island", "ward island", "hanlan’s island", "hanlan island", "hanlans point", "toronto island", "toronto islands", "island ferry", "ferry island", "centreville", "olympic island", "gibraltar point", "algar island"),
        e("Toronto Zoo", "zoo", "scarborough zoo", "metro toronto zoo", "meadowvale zoo", "zoo walk", "panda zoo", "savanna zoo", "tundra trek", "wildlife park"),
        e("High Park", "toronto high park", "high park cherry blossoms", "high park sakura", "high park zoo", "bloor high park", "grenadier pond", "high park trails", "west end park", "high park picnic"),
        e("Downtown Toronto", "downtown", "dt toronto", "dt", "core", "downtown core", "city core", "toronto downtown", "dt walk", "city walk", "exploring downtown", "walking downtown", "yonge dundas", "dundas square", "sankofa square", "financial district", "entertainment district", "king west", "queen west"),
        e("CNE", "ex", "canadian national exhibition", "exhibition place", "exhibition", "fair", "summer fair", "carnival", "toronto fair", "exhibition grounds", "cne midway", "midway", "food building", "cne rides"),
      ],
      tooClever: [
        e("Rouge Park", "rouge national park", "rouge national urban park", "rouge urban park", "rouge", "rouge valley", "rouge trail", "rouge hike", "rnup", "urban park", "national urban park", "rouge river trail", "mast trail", "vista trail", "glen rouge"),
        e("Morningside Park", "morningside forest", "morningside trail", "morningside", "morningside creek", "morningside woods", "morningside ravine", "utsc nearby park", "morningside hike", "morningside path"),
        e("Riverdale Park", "riverdale", "riverdale park east", "riverdale park west", "riverdale hill", "riverdale sunset", "riverdale skyline", "skyline hill", "broadview hill", "riverdale farm", "don valley sunset", "toronto skyline park"),
        e("Panam", "gym", "utsc gym", "utsc pan am", "toronto pan am center", "toronto pan am centre", "toronto pan am sports centre", "toronto pan am sports center", "panam gym", "tpasc", "pan am center", "pan am centre", "pan am pool", "pan am track", "pan am sports centre", "school gym", "campus gym"),
      ],
      schooler: [
        e("Harbourfront", "harbourfront boardwalk", "boardwalk", "harbourfront centre", "harbourfront center", "waterfront", "toronto waterfront", "queens quay", "sugar beach walk", "htO park", "lakefront", "toronto lakefront", "lakefront walk", "harbourfront walk"),
        e("Blue Mountain", "blue mountain resort", "blue mountains", "collingwood", "blue mountain village", "blue ski", "blue mountain ski", "ridge runner", "scenic caves", "blue mountain gondola", "mountain village"),
        e("UTSC Cherry Blossoms", "cherry blossoms", "sakura", "utsc sakura", "campus cherry blossoms", "utsc blossoms", "scarborough cherry blossoms", "utsc pink trees", "blossom trees", "cherry blossom walk", "utsc spring blossoms", "humanities wing blossoms"),
        e("Union Park", "love park", "union station park", "york street park", "love park toronto", "heart pond park", "heart shaped pond", "union love park", "front street park", "queens quay love park", "waterfront love park"),
        e("Union Rollerblading", "roller blading", "union blading", "blading", "rollerblade", "rollerblades", "inline skating", "inline skate", "roller skating", "skating at union", "union skating", "union station rollerblading", "union rink", "union summer roller"),
        e("Hub Climbing Markham", "rock climbing", "bouldering", "hub climbing", "hub markham", "the hub", "climbing gym", "bouldering gym", "markham climbing", "indoor climbing", "top rope", "hub rock climbing", "climbing", "boulder gym"),
        e("Pickleball", "cornell park", "cornell", "cornell court", "cornell courts", "cornell pickleball", "pickleball court", "pickleball courts", "markham pickleball", "playing pickleball", "play pickleball", "outdoor pickleball", "park pickleball"),
        e("Tobermory", "bruce peninsula", "flowerpot island", "the grotto", "fathom five", "bruce trail", "georgian bay", "tobermory harbour", "tobermory ferry", "chi cheemaun", "little tub harbour", "big tub lighthouse", "cypress lake", "blue water ontario"),
        e("Algonquin", "gravenhurst", "muskoka", "algonquin park", "algonquin provincial park", "muskoka lakes", "cottage country", "lake muskoka", "muskoka wharf", "algonquin hike", "algonquin lookout", "huntsville", "bracebridge", "fall colours trip", "fall colors trip", "up north"),
        e("Virgin Voyages Cruise", "virgin", "virgin voyages", "virgin cruise", "virgin ship", "cruise", "cruise ship", "valiant lady", "scarlet lady", "resilient lady", "brilliant lady", "caribbean cruise", "adults only cruise", "sea cruise", "voyage", "boat trip", "cruise vacation", "ocean cruise"),
        e("Bluffs Beach", "scarborough bluffs beach", "scarborough beach", "bluffers beach", "bluffers park beach", "bluffer beach", "bluffers sand", "bluffs waterfront", "bluffs sandy beach", "east end beach"),
        e("Rouge Beach", "rouge park beach", "rouge shore", "rouge lakefront", "rouge boardwalk beach", "rouge marsh beach", "rouge river mouth", "rouge waterfront", "east scarborough beach"),
        e("The Well", "well toronto", "spadina front", "front and spadina", "the well mall", "the well courtyard", "the well outdoor mall", "wellington market", "king west well"),
        e("Elora", "elora mill", "elora gorge", "elora quarry", "elora ontario", "elora village", "elora waterfall", "elora town", "tooth of time", "grand river elora", "elora bridge", "elora spa", "centre wellington"),
      ],
      rare: [
        e("Niagara-on-the-Lake", "notl", "old town niagara", "niagara old town", "niagara village", "queen street niagara", "shaw festival town", "lake niagara town", "niagara heritage town"),
        e("Valley", "valley stargazing", "utsc valley", "utsc valley trail", "valley trail", "valley path", "valley hike", "stargazing", "stargazing valley", "utsc stargazing", "scarborough valley", "highland creek valley", "highland creek trail", "campus valley", "night sky valley"),
        e("Treetop Trekking Ganaraska", "treetop trekking utsc", "utsc treetop trekking", "outdoor rec treetop", "outdoor rec treetop trekking", "ganaraska", "treetop trekking", "treetop", "zipline", "ziplining", "ropes course", "aerial course", "aerial park", "obstacle course trees", "ganaraska forest", "utsc outdoor rec", "outdoor rec", "climbing trees"),
        e("Niagara Parks Botanical Gardens", "niagara park", "niagara flowers", "niagara botanical garden", "niagara garden", "niagara botanical gardens", "botanical gardens", "niagara gardens", "flower garden", "butterfly conservatory gardens", "rose garden niagara", "niagara parkway gardens", "flora clock", "floral clock"),
        e("Milliken Park", "milliken", "milliken pond", "milliken park trail", "milliken scarborough", "steeles mccowan park", "milliken loop", "milliken playground", "milliken bridge", "milliken ducks", "milliken lake"),
        e("Black Creek Village", "village at black creek", "outdoor escape room", "outdoor escape", "black creek", "black creek pioneer village", "pioneer village", "bcpv", "historic village", "jane and steeles village", "pioneer village escape", "secret city adventures", "village escape room"),
        e("Wilmot Orchards", "wilmot", "blueberry picking", "blueberry farm", "pick blueberries", "picking blueberries", "blueberries", "orchard", "wilmot blueberry", "wilmot blueberry farm", "newcastle orchard", "applebees blueberries", "u pick blueberries", "you pick blueberries", "berry picking"),
        e("Brooks Farms", "strawberry picking", "brooks", "strawberry farm", "pick strawberries", "picking strawberries", "strawberries", "mount albert farm", "uxbridge farm", "fall fun fest", "farm market", "u pick strawberries", "you pick strawberries", "barnyard farm"),
        e("Stardust Movie Theatre", "stardust", "drive-in theatre", "drive-thru theatre", "drive-through theatre", "drive in theater", "drive-thru theater", "drive-through theater", "car theatre", "car theater", "drive theatre", "drive theater", "stardust drive in", "stardust theater", "premier drive in", "newmarket drive in", "outdoor movie", "car movie", "drive in movie"),
        e("Water Lantern Festival", "water lantern", "downsview park", "downsview", "lantern festival", "floating lanterns", "paper lanterns", "lanterns", "downsview lanterns", "water lanterns", "night lantern festival", "glowing lanterns", "lantern release", "festival of lanterns"),
        e("Dagmar Ski Resort", "dagmar", "dagmar resort", "dagmar ski", "skiing", "snowboarding", "ski resort", "ski hill", "dagmar snowboarding", "dagmar skiing", "uxbridge ski", "ashburn ski", "ski trip", "snowboard trip", "winter ski", "chairlift"),
        e("Bimini Beach", "bimini", "bimini bahamas", "bahamas", "bahamas beach", "virgin bimini", "beach club bimini", "bimini beach club", "resort world bimini", "resorts world bimini", "bimini cruise stop", "alice town", "bimini ocean", "turquoise beach"),
      ],
      deepCut: [
        e("Puerto Plata", "dominican republic", "dr", "puerto plata dr", "dominican", "amber cove", "taino bay", "puerto plata port", "puerto plata beach", "puerto plata cruise", "dr cruise stop", "caribbean dr", "san felipe", "mount isabel de torres"),
        e("Trent Lakes", "north kawartha", "kawartha", "kawartha lakes", "lower buckthorn lake", "buckthorn lake", "lower buckhorn", "buckhorn lake", "buckhorn", "trent", "cottage lake", "peterborough lake", "lake cottage", "kawartha cottage", "trent severn", "north kawarthas"),
        e("South Shell Park", "south shell park beach", "south shell beach", "shell park", "oakville beach", "oakville shell park", "south shell", "shell park oakville", "bronte lakefront", "lake ontario oakville", "oakville park"),
        e("CF Sherway Gardens", "sherway garden", "sherway gardens", "sherway", "night of lights", "nights of lights", "halloween lights", "pumpkinville", "cf sherway", "etobicoke mall", "sherway lights", "halloween walk", "pumpkin patch mall", "light show", "autumn light show", "pumpkin walk"),
        e("St. James Park", "saint james park", "st james", "saint james", "king east park", "st james cathedral park", "cathedral park", "old town park", "st lawrence park", "gazebo park", "victorian garden park"),
        e("Ravine Winery", "ravine estate", "ravine wine", "ravine vineyard estate winery", "ravine vineyard", "ravine vineyards", "ravine", "st davids winery", "niagara ravine", "ravine winery notl", "ravine tasting", "ravine vineyard winery"),
        e("Chateau des Charmes Wines", "chateau des charmes", "chateau des charmes winery", "chateau des charmes estates", "chateau des charmes vineyard", "des charmes", "french castle winery", "notl chateau", "chateau winery", "bosc family winery"),
        e("Barrie Park", "downtown barrie", "barrie", "heritage park", "barrie waterfront", "kempenfelt bay", "barrie boardwalk", "barrie bay", "heritage park barrie", "centennial park barrie", "lake simcoe barrie", "barrie lakefront", "spirit catcher"),
        e("Brimley Woods Park", "brimley woods", "brimley forest", "brimley park", "brimley ravine", "brimley trail", "brimley woods scarborough", "scarborough woods", "bendale woods", "brimley path"),
      ],
      beebillion: [
        e("Cozumel", "cenote", "cozumel mexico", "mexico cenote", "cenotes", "mexico", "cozumel beach", "cozumel island", "isla cozumel", "snorkeling cozumel", "cozumel port", "cruise cozumel", "mexico cruise stop", "cave swimming", "underground pool"),
      ], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-02-indoor-date-activity",
    promptText: "Name an indoors date activity we’ve done (like shopping, bowling).",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Eat food", "restaurant", "eat at restaurant", "eating", "eat", "try new food", "dinner", "lunch", "brunch", "dining", "go out to eat", "grab food", "get food", "food date", "dinner date", "lunch date", "eating out", "dine in", "new restaurant"),
        e("Shopping", "shop", "mall", "shop at mall", "mall shopping", "pacific mall", "first markham place", "niagara outlet mall", "niagara outlet", "walk around at mall", "walk around in mall", "pmall", "fmp", "markville", "eaton centre", "eaton center", "yorkdale", "scarborough town centre", "stc", "fairview mall", "outlet mall", "window shopping", "retail therapy", "shopping mall", "shop together"),
        e("Movies", "movie", "watch movie", "see movie", "cineplex", "scotiabank movie", "scotiabank theatre", "cinema", "movie theatre", "movie theater", "watch a movie", "see a movie", "go to the movies", "film", "theatre", "theater", "vip cineplex", "imax", "movie date", "watch films"),
        e("Bowling", "bowl", "go bowling", "bowling alley", "ten pin", "strike", "bowling date", "play bowling", "lanes", "splitsville", "ballroom bowl", "kingpins", "five pin"),
        e("Eat dessert", "dessert", "matcha", "drink matcha", "bingsu", "eat bingsu", "sweet treat", "get dessert", "grab dessert", "dessert date", "ice cream", "gelato", "cake", "crepe", "crepes", "waffles", "pastry", "bakery", "get matcha", "matcha latte", "shaved ice", "korean dessert", "sulbing", "d spot", "demetres", "cacao 70", "tsuijiri", "tsujiri"),
        e("Arcade", "arcade machine", "rec room", "dave and busters", "dave & busters", "play arcade", "arcade games", "video arcade", "timezone", "freeplay", "tilt", "tokens", "arcade date", "racing games", "air hockey", "skeeball"),
        e("Karaoke", "sing", "sing songs", "ktv", "go karaoke", "sing karaoke", "karaoke room", "private karaoke", "noraebang", "echo karaoke", "bar+ karaoke", "karaoke night", "karaoke date", "singing", "duet", "sing together"),
        e("Play games", "online games", "video games", "discord games", "discord golf", "golf game", "switch games", "nintendo games", "nintendo switch games", "gaming", "play video games", "gaming together", "co op games", "mario kart", "smash bros", "overcooked", "it takes two", "golf with your friends", "computer games", "pc games", "console games"),
        e("Binge shows", "watch shows", "tv shows", "anime", "binge anime", "watch anime", "watch shows together", "watch anime together", "watch tv together", "binge tv", "netflix", "crunchyroll", "binge watch", "watch netflix", "tv marathon", "anime marathon", "series", "watch a show", "binge a show", "netflix and chill"),
      ],
      tooClever: [
        e("Claw machine", "claw", "claw and kitty", "claw & kitty", "claw machines", "crane game", "crane machine", "plushie machine", "claw arcade", "win plushies", "stuffed animal machine", "ufo catcher", "claw machine arcade", "toy claw", "gachapon", "claw game"),
        e("Museum", "ago", "rom", "art gallery", "look at art", "see art", "art gallery of ontario", "royal ontario museum", "art museum", "history museum", "museum date", "go to museum", "gallery", "exhibits", "bata shoe museum", "aga khan museum", "gardiner museum", "moca", "art paintings", "sculptures"),
        e("Aquarium", "see fish", "look at fish", "ripleys", "ripleys aquarium", "ripley aquarium", "fish", "jellyfish", "shark tunnel", "underwater tunnel", "aquarium date", "toronto aquarium", "marine life", "sea creatures", "touch tank", "stingrays"),
        e("Escape room", "escape", "roundabout", "trapped", "omventure", "omescape", "escape rooms", "escape game", "puzzle room", "mystery room", "escape room date", "breakout", "room escape", "escape room markham", "daydream adventures", "captive"),
        e("Photobooth", "photos", "photo reel", "korean photobooth", "life4cuts", "selfie booth", "photo strip", "take photobooth", "photo studio", "self portrait studio", "haru film", "dont lxxk up", "monobooth", "photo strips", "booth photos", "instant photos"),
        e("Cat cafe", "see cats", "visit cats", "visit cat cafe", "cats", "kitty cafe", "kitten cafe", "pet cats", "play with cats", "cat lounge", "cat cafe toronto", "lazy cat cafe", "meow cafe", "feline cafe"),
        e("Doomscroll together", "doomscroll", "watch instagram", "instagram", "watch tiktok", "tiktok", "watch reels", "reels", "instagram reels", "ig reels", "scroll together", "scroll phone", "scroll reels", "tiktok together", "watch videos", "bed rotting", "scrolling"),
        e("Concert", "fly by midnight", "ado", "fly by midnight concert", "ado concert", "live music", "live concert", "music concert", "go to concert", "scotiabank arena concert", "history toronto", "danforth music hall", "budweiser stage", "gig", "live show", "see a band", "see a singer"),
        e("Thrifting", "thrift", "thrift shopping", "thrift store", "vintage shopping", "vintage store", "value village", "kensington thrift", "second hand shopping", "secondhand", "flea market", "consignment", "plato’s closet", "goodwill", "curated vintage"),
        e("Mini golf", "indoor mini golf", "putt putt", "putting", "glow in the dark mini golf", "glow mini golf", "par tee pong", "putting edge", "mini putt", "crazy golf"),
      ],
      schooler: [
        e("Board game cafe", "board game", "board games", "snakes and lattes", "snakes & lattes", "tabletop games", "card games", "play board games", "board game night", "board game date", "twilight cafe", "meeplemart", "play cards", "tabletop", "catan", "codenames", "uno"),

        e("Drink boba", "drink bubble tea", "bubble tea", "boba", "drink tea", "boba tea", "bbt", "milk tea", "get boba", "grab boba", "boba date", "bubble tea date", "tapioca", "brown sugar boba", "chatime", "gong cha", "coco", "the alley", "tiger sugar", "heytea", "yi fang", "machi machi"),
        e("Cafe date", "study cafe", "homework cafe", "cafe and work", "cafe and homework", "work together at cafe", "cafe", "coffee shop", "coffee date", "study date", "cafe hopping", "work at cafe", "homework at cafe", "grab coffee", "drink coffee", "latte", "iced coffee", "bakery cafe", "sip coffee", "study together"),
        e("Pottery", "clay sculpture", "making pottery", "pottery class", "ceramics", "ceramic class", "clay class", "wheel throwing", "clay", "sculpting", "pottery painting", "paint pottery", "crock a doodle", "clay date", "ceramic studio", "make mugs", "make clay"),
        e("Spa", "couple spa", "couple’s spa", "massage", "couples massage", "couple massage", "sauna", "steam room", "thermea", "go place", "body blitz", "facial", "foot massage", "head spa", "japanese head spa", "korean spa", "spa day", "wellness spa", "pamper day"),
        e("Swimming", "swim", "swim together", "indoor pool", "pool", "go swimming", "pool date", "hot tub", "jacuzzi", "splash", "swimming pool", "lap pool", "pan am pool", "hotel pool", "swim indoors"),
        e("Walk around school", "walk around utsc", "school walk", "utsc walk", "campus walk", "walk campus", "utsc", "wander campus", "hallway walk", "utsc hallways", "utsc indoors", "library walk", "student centre", "student center", "campus date", "walk around campus"),
        e("Cooking together", "cook together", "cook", "cooking", "bake together", "baking", "bake", "make dinner", "make food", "home cooking", "kitchen date", "recipe together", "make pasta", "make cookies"),
        e("Dog cafe", "see dogs", "visit dogs", "visit dog cafe", "dogs", "puppy cafe", "puppies", "pet dogs", "play with dogs", "dog lounge", "puppy yoga", "cuddle puppies", "doggie cafe", "pupper cafe"),
        e("Musical", "lion king", "theatre show", "theater show", "broadway", "mirvish", "princess of wales", "ed mirvish", "royal alexandra", "play", "stage musical", "see a musical", "live musical", "musical theatre", "hamilton", "wicked", "phantom"),
        e("Bookstore browse", "bookstore", "indigo", "chapters", "coles", "browse books", "book shopping", "read books together", "comic shop", "manga store", "bmv books", "book date", "used bookstore", "browse manga"),
        e("Ice skating indoors", "indoor skating", "indoor ice skating", "arena skating", "skate indoors", "canlan", "community rink", "indoor rink", "figure skating", "skating"),
        e("Grocery shopping", "groceries", "costco", "costco date", "t&t", "tnt", "h mart", "galleria", "no frills", "supermarket", "grocery run", "asian grocery", "food basics", "shop groceries", "sample run"),
      ],
      rare: [
        e("Discord call", "call on discord", "discord", "voice call", "video call", "vc", "discord vc", "online date", "virtual date", "screen share", "discord stream", "watch party", "long distance call", "voice chat", "facetime", "call together"),
        e("Wine tasting", "wine", "wine drinking", "tasting wine", "drinking wine", "wine sampling", "sample wine", "try wine", "wine flight", "wine bar", "winery tasting", "cellar tasting", "sip wine", "sommelier", "wine pairing", "flight of wine", "tasting flight"),
        e("Jigsaw puzzle", "puzzle", "puzzles", "do a puzzle", "build puzzle", "1000 piece puzzle", "puzzle night", "solve puzzle", "brain teaser"),
        e("Optical illusion museum", "optical illusion", "museum of illusions", "illusion museum", "illusions", "trippy museum", "optical illusions", "illusion gallery", "3d museum", "vortex tunnel", "upside down room", "infinity room", "front street illusions", "mind tricks museum"),
        e("Candlelight concert", "candlelight", "candlelight music", "candlelight string quartet", "candlelight fever", "fever candlelight", "candlelit concert", "string quartet", "classical candlelight", "candles concert", "metropolitan united candlelight", "candlelight piano"),
        e("Heads up", "charades", "play heads up", "play charades", "guessing game", "phone charades", "forehead game", "act it out", "party game", "word guessing", "ellen heads up"),
        e("Planetarium", "science centre", "ontario science centre", "science museum", "observatory", "star show", "dome theatre", "dome theater", "astronomy show"),
        e("Indoor climbing", "top rope climbing", "lead climbing", "basecamp", "joe rockheads", "boulderz", "auto belay", "climbing wall", "rock wall"),
      ],
      deepCut: [
        e("IKEA date", "ikea", "furniture shopping", "ikea meatballs", "ikea walk", "browse ikea", "home goods", "homesense", "winners", "muji", "miniso", "oomomo", "daiso"),
        e("Butterfly Conservatory", "butterfly", "butterflies", "see butterflies", "niagara butterfly conservatory", "niagara butterflies", "butterfly house", "butterfly garden", "cambridge butterfly", "indoor butterflies", "tropical conservatory"),
        e("Bird Kingdom", "birds", "see birds", "feed birds", "niagara bird kingdom", "aviary", "indoor aviary", "tropical birds", "parrot", "parrots", "lorikeets", "feed lorikeets", "bird sanctuary", "niagara birds", "bird house"),
        e("VR arcade", "virtual reality", "vr", "vr games", "beat saber", "vr cafe", "sandbox vr", "levelup vr", "zero latency", "vr experience", "vr headset", "vr date"),
        e("Archery", "shoot arrow", "arrows", "shoot arrows", "archery range", "archery tag", "bow and arrow", "bow", "indoor archery", "target archery", "archery lesson", "archery date", "recurve bow"),
        e("Axe throwing", "throw axes", "axe", "axes", "bad axe", "bad axe throwing", "hatchet throwing", "batl", "batl grounds", "throw hatchets", "axe lane", "axe throwing date"),
        e("Knife throwing", "throw knives", "knife", "knives", "throwing knives", "knife range", "blade throwing", "throwing stars", "ninja stars", "knife throwing date", "indoor knife throwing"),
        e("AYCE", "all you can eat", "buffet", "kbbq", "korean barbeque", "korean barbecue", "ayce restaurant", "all you can eat restaurant", "ayce sushi", "all you can eat sushi", "all you can eat kbbq", "gyubee", "daldongnae", "japanese bbq", "jbbq", "hotpot", "ayce hot pot", "mandarin", "dragon legend", "shabu", "shabu shabu", "grill"),
        e("Opera", "watch opera", "listen to opera", "canadian opera company", "coc", "four seasons centre", "four seasons center", "la traviata", "carmen", "madama butterfly", "magic flute", "opera house", "live opera", "aria", "soprano", "classical opera"),
        e("Symphony", "orchestra", "tso", "toronto symphony", "roy thomson hall", "classical concert", "philharmonic", "live orchestra", "symphony orchestra"),
      ],
      beebillion: [
        e("Perfume making", "make perfume", "cologne making", "make cologne", "perfume", "scent making", "custom perfume", "fragrance workshop", "fragrance class", "perfume workshop", "scent bar", "diy perfume", "blend perfume", "make scent", "scent lab"),
      ], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-03-bored-together",
    promptText: "Name an activity we do together when we’re bored.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Sleep", "take a nap", "sleep together", "nap together", "nap", "napping", "power nap", "snooze", "doze off", "pass out", "fall asleep", "afternoon nap", "take a sleep", "go to sleep", "rest", "catnap", "bedtime", "sleepy"),
        e("Doomscroll", "doomscroll together", "watch instagram", "instagram", "watch tiktok", "tiktok", "watch reels", "reels", "instagram reels", "ig reels", "scroll reels", "scroll tiktok", "scroll instagram", "scroll phone", "scroll", "scrolling", "doom scrolling", "brainrot", "watch shorts", "youtube shorts", "swipe"),
        e("Eat food", "eat", "eating", "grab food", "order food", "order takeout", "ubereats", "doordash", "food run", "get dinner", "get lunch", "find food", "go eat", "have a meal", "munch"),
        e("Eat snacks", "eat chips", "snacks", "snack on food", "eat shrimp chips", "shrimp chips", "snacking", "chips", "ramen", "candy", "chocolate", "pocky", "cookies", "crackers", "raid fridge", "raid pantry", "open snacks", "munchies", "late night snack", "prawn crackers", "calbee"),
        e("Anime", "watch anime", "watch shows together", "binge shows", "binge anime", "watch shows", "watch anime together", "watch tv", "watch tv together", "binge", "binge watch", "crunchyroll", "netflix", "watch cartoons", "put on a show", "episode", "new episode", "rewatch anime", "watch netflix", "tv show"),
        e("Play music", "blast music", "music", "listen to music", "listen to music together", "play songs", "listen to song", "listen to playlist", "play playlist", "playlist", "spotify", "karaoke", "jam out", "jam session", "aux", "play aux", "take turns picking songs", "music video", "put on music", "sing along", "dj"),
      ],
      tooClever: [
        e("Start singing", "sing", "sing together", "random singing", "singing", "break out into song", "duet", "hum", "humming", "belt songs", "sing lyrics", "bad singing", "car singing", "bathroom singing", "impromptu karaoke", "harmonize"),
        e("Take photos", "photograph each other", "photograph", "photos", "take pics", "take pictures", "selfie", "selfies", "take selfies", "photoshoot", "pose", "strike a pose", "candid photos", "silly photos", "ugly photos", "0.5 photos", "wide angle selfie", "snap pics", "camera"),
        e("Cook", "make food", "cook together", "make food together", "cooking", "bake", "baking", "bake together", "make instant noodles", "make ramen", "make pasta", "experiment in kitchen", "try a recipe", "cook dinner", "chef it up", "kitchen"),
        e("Watch YouTube", "youtube", "yt", "watch yt", "youtube rabbit hole", "video essays", "watch vlogs", "watch streamers", "twitch", "mukbang", "watch mukbang", "watch food videos", "watch comedy", "put on youtube", "watch clips"),
        e("Watch a movie", "movie", "movies", "put on a movie", "rewatch movie", "pick a movie", "movie night", "cinema", "scroll netflix", "netflix movie", "disney plus", "watch film", "watch films"),
      ],
      schooler: [
        e("Kiss", "smooch", "kiss each other", "lock lips", "kissing", "make out", "peck", "pecks", "kisses", "french kiss", "forehead kiss", "cheek kiss", "give kisses", "attack with kisses", "smack"),
        e("Cuddle", "cuddle each other", "hug", "hugging", "snuggle", "snuggling", "spoon", "spooning", "hold each other", "cuddles", "hugs", "cuddling", "be clingy", "cling", "lay on each other", "squish", "bear hug"),
        e("Gossip", "spill the tea", "spill tea", "gossip together", "talk about tea", "gossiping", "tea", "drama", "talk drama", "yapping", "yap", "talk smack", "talk shit", "roast people", "catch up on drama", "spill drama", "hot goss", "whisper tea", "chisme"),
        e("Play video games", "video games", "games", "gaming", "switch", "nintendo switch", "play switch", "steam deck", "co op", "mario kart", "smash", "minecraft", "stardew valley", "roblox", "league", "valorant", "overcooked", "discord golf"),
        e("Online shopping", "browse online", "amazon", "window shop online", "shop online", "add to cart", "browse clothes", "browse deals", "check coupons", "look at flights", "check flights", "browse airbnb", "scroll marketplace", "facebook marketplace", "taobao", "shein", "uniqlo app"),
        e("Vlog", "take video", "videotape", "record each other", "vlogging", "film", "film each other", "record video", "shoot video", "make a vlog", "mini vlog", "home video", "record clips", "film tiktok", "make a tiktok", "film reels"),
        e("Look at photos", "photo album", "look at album", "look at photo album", "old photos", "camera roll", "scroll photos", "memories", "google photos", "apple photos", "shared album", "throwback photos", "reminisce", "look at videos", "old videos", "baby photos"),
        e("Walk around", "go for a walk", "walk", "take a walk", "random walk", "late night walk", "neighbourhood walk", "neighborhood walk", "mall walk", "go outside", "stroll", "wander", "get steps", "stretch legs", "fresh air"),
        e("Drive around", "drive", "random drive", "late night drive", "car ride", "cruise", "joyride", "go for a drive", "music drive", "drive nowhere", "take a drive", "window down drive"),
        e("Talk / Yap", "talk", "chat", "deep talk", "deep conversation", "conversation", "life talk", "future talk", "late night talk", "pillow talk", "ramble", "random questions", "hypotheticals", "would you rather", "quiz each other", "debates", "argue for fun"),
        e("Play fight", "wrestle", "tickle", "tickle fight", "pillow fight", "poke each other", "bother each other", "annoy each other", "bite", "play bite", "pinch cheeks", "squish cheeks", "bite each other", "roughhouse", "slap fight", "playful fight"),
        e("Browse Reddit", "reddit", "scroll reddit", "read reddit", "reddit stories", "aita", "am i the asshole", "two hot takes", "read drama", "reddit drama", "relationship advice reddit", "tifu", "askreddit", "subreddits"),
        e("Plan trips", "plan travel", "plan next date", "plan future", "google maps", "street view", "look at hotels", "look at houses", "zillow", "housesigma", "dream house", "itinerary", "travel planning", "bucket list", "pin restaurants", "yelp"),
        e("Order boba / drinks", "get boba", "drink boba", "bubble tea", "iced coffee", "matcha run", "boba run", "drink run", "tim hortons run", "mcdonalds run", "late night mcdonalds", "drive thru", "drive through", "get dessert", "ice cream run"),
        e("Dance", "random dancing", "dance together", "silly dance", "slow dance", "kitchen dance", "tiktok dances", "learn a dance", "groove", "boogie", "dancing", "twerk", "bust a move"),
        e("Board / Card games", "board games", "card games", "uno", "mahjong", "poker", "blackjack", "crazy eights", "bs", "spit", "speed", "chess", "checkers", "connect 4", "jenga", "monopoly deal", "codenames", "catan"),
      ],
      rare: [
        e("Back rub / Massage", "massage", "give massage", "back rub", "back scratch", "head scratch", "head scratches", "scalp massage", "shoulder rub", "foot rub", "scratches", "tickle back", "back tickles", "play with hair", "pet hair", "brush hair"),
        e("Wordle", "play wordle", "nyt wordle", "daily wordle", "five letter word", "word game", "quordle", "octordle", "dordle", "wordle race"),
        e("Connections", "play connections", "nyt connections", "daily connections", "connect words", "four groups", "word groups", "nyt games", "new york times games"),
        e("Pout", "aegyo", "pout for attention", "start pouting", "pouting", "whine", "baby voice", "act cute", "cute face", "aegyo dance", "do aegyo", "make cute faces", "puppy eyes", "sulking", "fake cry", "pretend cry", "drama queen", "beg for attention"),
        e("Look at each other", "stare", "look", "lock eyes", "staring contest", "stare at each other", "eye contact", "admire each other", "gaze", "blink contest", "smile at each other", "watch each other", "make faces", "funny faces"),
        e("Krillion", "play krillion", "daily krillion", "puffer party", "play puffer party", "noillirk", "krillocity", "krill game", "deep dive game", "beebillion", "rarity game", "krillion daily"),
        e("Clean / Organize", "clean", "tidy", "tidy up", "organize", "fold laundry", "laundry", "do dishes", "declutter", "rearrange room", "clean desk", "make bed", "vacuum"),
        e("Draw / Doodle", "draw", "doodle", "sketch", "draw each other", "skribbl", "skribblio", "gartic phone", "pictionary", "coloring book", "colouring book", "ipad drawing", "procreate"),
        e("Stretch / Workout", "stretch", "yoga", "couples yoga", "acro yoga", "workout", "pushups", "arm wrestle", "flex", "gym", "plank challenge", "balance challenge"),
      ],
      deepCut: [
        e("Make ice cream", "make dessert", "ninja creamy", "ninja creami", "use ninja creami", "ice cream maker"),
        e("Make drinks", "make coffee", "make matcha", "whisk matcha", "mix cocktails", "taste wine", "drink wine", "open wine", "pour wine", "try snacks", "taste test", "rate snacks", "blind taste test"),
        e("Wavelength", "play wavelength", "wavelength game", "psychic game", "mind read game", "dial game", "spectrum game"),
        e("Contexto", "semantle", "play contexto", "word similarity", "hot cold word game", "secret word game"),
        e("Review wine / notes", "write wine notes", "wine notes", "wine tasting notes", "rate wine", "vivino", "check vivino", "research wine", "study wine"),
        e("Pop pimples / Grooming", "pop pimples", "blackheads", "pluck eyebrows", "trim hair", "cut nails", "paint nails", "nail care", "do nails", "lint roll", "skincare routine"),
        e("Stare at the ceiling", "nothing", "lie in bed", "bed rot", "rot in bed", "exist", "do nothing", "vibe", "space out", "zone out", "daydream"),
        e("Check deals / coupons", "coupons", "flipp", "redflagdeals", "rfd", "slickdeals", "check flyers", "price match", "hunt deals", "promo codes", "cashback", "points hacking"),
      ],
      beebillion: [
        e("Anything Grid", "grid game", "play anything grid", "grid trivia", "daily grid", "3x3 grid", "matrix game", "trivia grid", "grid"),
      ], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-04-free-time-hobby",
    promptText: "Name a hobby that I do in my free time.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Video games", "game", "persona", "persona 5", "persona 3", "gaming", "play games", "pc gaming", "steam", "steam deck", "nintendo switch", "play switch", "rpg", "jrpg", "play video games", "gamer", "valorant", "league", "persona 5 royal", "persona 3 reload", "single player games"),
        e("Doomscroll", "instagram reels", "reels", "watch reels", "watch instagram reels", "scroll on instagram", "scroll", "doomscrolling", "scrolling", "instagram", "tiktok", "watch tiktok", "scroll tiktok", "ig", "ig reels", "social media", "brainrot", "shorts"),
        e("Anime", "watch anime", "binge anime", "watch shows", "binge shows", "binge", "tv shows", "netflix", "crunchyroll", "watch tv", "series", "cartoons", "mushoku tensei", "anime series", "new season anime"),
        e("Nap", "take naps", "sleep", "napping", "sleeping", "snooze", "power nap", "rest", "catnap", "doze", "bed", "lie in bed", "chill in bed", "sleep in"),
        e("Watch YouTube", "youtube", "yt", "watch yt", "youtube videos", "video essays", "tech reviews", "car reviews", "watch vlogs", "podcasts on youtube", "streams", "twitch", "watch videos"),
        e("Gym", "workout", "go to the gym", "go to gym", "gymming", "working out", "lift", "lifting", "weights", "weightlifting", "strength training", "exercise", "fitness", "pan am gym", "train"),
        e("Listen to music", "play music", "music", "listening to music", "spotify", "playlists", "discover music", "jpop", "pop", "headphones", "blast music", "jam", "songs", "apple music"),
        e("Singing", "karaoke", "hum songs", "hum", "humming", "sing", "singing along", "belt songs", "shower singing", "car singing", "cover songs", "ktv", "vocal practice", "lyrics"),
      ],
      tooClever: [
        e("Coding", "code", "vibe code", "ai code", "code websites", "make websites", "vibe coding", "programming", "software", "web dev", "web development", "build apps", "side projects", "hack", "scripting", "python", "typescript", "javascript", "ai coding", "coding projects", "dev", "software dev"),
        e("Drive", "drive car", "drive around", "driving", "road trip", "late night drive", "cruise", "cruising", "joyride", "cars", "car spotting", "driving around", "highway drive", "practice driving"),
        e("Read", "kobo", "read on kobo", "ereader", "read on ereader", "reading", "kindle", "books", "novels", "light novels", "web novels", "fiction", "lord of the mysteries", "read books", "audiobooks"),
        e("Cook", "cooking", "make food", "making food", "bake", "baking", "chef", "try recipes", "meal prep", "cook meals", "kitchen", "homemade food", "seasoning", "culinary"),
        e("Scroll Reddit", "reddit", "scrolling reddit", "listen to reddit", "listen to reddit stories", "reddit stories", "two hot takes", "listen to two hot takes", "tht", "aita", "am i the asshole", "reddit threads", "read reddit", "browse reddit", "reddit podcast"),
        e("AYCE", "kbbq", "all you can eat", "buffet", "eating out", "food hunting", "trying restaurants", "try new food", "foodie", "eat", "eating", "korean bbq", "sushi buffet", "restaurant hopping", "food reviews"),
        e("Volleyball", "play volleyball", "vball", "beach volleyball", "indoor volleyball", "spike", "bump set spike", "drop in volleyball", "volleyball league", "court volleyball"),
      ],
      schooler: [
        e("Drink wine", "wine tasting", "write wine notes", "wine notes", "wine", "drink", "study wine", "talk about wine", "review wines", "wine reviews", "sommelier", "vivino", "sip wine", "winery", "wineries", "collect wine", "cellar", "wine hobby", "tasting notes"),
        e("Video editing", "editing", "edit video", "edit", "davinci resolve", "vlog", "edit vlog", "edit clips", "vlogging", "record vlog", "davinci", "montage", "premiere", "capcut", "make videos", "filmmaking", "post production", "cuts", "reels editing"),
        e("Badminton", "play badminton", "birdie", "shuttlecock", "racket", "racquet", "drop in badminton", "smash", "doubles badminton", "badminton court"),
        e("Pickleball", "play pickleball", "dink", "pickleball court", "paddle", "cornell pickleball", "doubles pickleball"),
        e("Table tennis", "ping pong", "play ping pong", "play table tennis", "paddle tennis", "basement ping pong", "spin"),
        e("Rock climbing", "rock climb", "boulder", "bouldering", "climb", "climbing", "hub climbing", "climbing gym", "indoor climbing", "send routes", "chalk up", "top rope"),
        e("Comics/Manhwa", "read comics", "read manhwa", "read webtoon", "webtoon", "webtoons", "manhwa", "manga", "read manga", "comics", "manhua", "graphic novels", "korean comics", "tapas", "shonen"),
        e("Mahjong", "play mahjong", "riichi", "riichi mahjong", "hong kong mahjong", "cantonese mahjong", "tiles", "mahjong tiles", "ma jong", "mj"),
        e("Photography", "take photos", "camera", "mirrorless", "dslr", "street photography", "photo editing", "lightroom", "shoot photos", "lenses", "film photography", "portraits", "landscapes"),
        e("Cycling", "bike", "biking", "bicycle", "bike ride", "road bike", "mountain bike", "trail biking", "cycling trail"),
        e("Travel planning", "plan trips", "itinerary", "flights", "google maps", "points", "travel hacking", "aeroplan", "credit card points", "research destinations", "hotels"),
        e("Tech tinkering", "computers", "build pc", "pc building", "hardware", "keyboards", "mechanical keyboards", "linux", "homelab", "home server", "gadgets", "smart home", "home automation", "tinker"),
        e("AI experimenting", "ai", "test ai", "prompting", "chatgpt", "claude", "gemini", "grok", "llms", "ai tools", "ai news", "benchmarks", "agents", "local llms"),
      ],
      rare: [
        e("Tennis", "play tennis", "lawn tennis", "tennis court", "racket sport", "rally", "serve", "forehand", "tennis match"),
        e("Hiking", "hike", "trails", "nature walk", "walk in nature", "park walk", "rouge trail", "exploring parks", "walking trails"),
        e("Krillion", "play krillion", "daily krillion", "puffer party", "noillirk", "krillocity", "krill game", "trivia game", "daily trivia"),
        e("Connections", "play connections", "nyt connections", "daily connections", "nyt games", "wordle", "strands", "mini crossword", "daily puzzles"),
        e("Stationery", "stationary", "fountain pen", "fountain pens", "collect pens", "collect fountain pen", "mechanical pencil", "mechanical pencils", "collect mechanical pencil", "pens", "pencils", "ink", "bottled ink", "japanese stationery", "notebooks", "paper", "rotring", "kurutoga", "pilot", "lamy", "twsbi", "pen collecting"),
        e("Deal hunting", "coupons", "couponing", "deals", "flipp", "redflagdeals", "rfd", "price matching", "discounts", "bargain hunting", "promo codes", "sales", "clearance", "saving money", "flyers"),
        e("Podcasts", "listen to podcasts", "audio shows", "true crime", "tech podcasts", "comedy podcasts", "story podcasts", "long form audio"),
        e("Board games", "tabletop", "card games", "catan", "codenames", "poker", "chess", "play chess", "online chess", "lichess", "chess.com", "deck building"),
        e("Instrument", "piano", "play piano", "guitar", "play guitar", "ukulele", "music production", "fl studio", "ableton", "beats", "making beats", "mixing", "compose"),
        e("Skiing / Snowboarding", "ski", "skiing", "snowboard", "snowboarding", "winter sports", "slopes", "dagmar", "blue mountain"),
      ],
      deepCut: [
        e("Rollerblading", "rollerblade", "inline skating", "skating", "ice skating", "skateboarding", "longboarding"),
        e("Anything Grid", "play anything grid", "grid game", "trivia grid", "daily grid", "matrix trivia", "3x3 grid"),
        e("Songspot", "play songspot", "guess the song", "music quiz", "bandle", "heardle", "0.1 second song", "intro guessing"),
        e("Watch collecting", "watches", "horology", "seiko", "casio", "gshock", "mechanical watch", "automatic watch", "smartwatch", "fossil", "fossil watch", "collect fossil watch"),
        e("Fragrance / Cologne", "cologne", "perfume", "fragrances", "scents", "decants", "sniffing perfume", "cologne collection"),
        e("Language learning", "japanese", "learn japanese", "duolingo", "anki", "flashcards", "kanji", "mandarin", "cantonese", "korean", "french"),
        e("Tea tasting", "loose leaf tea", "gongfu tea", "oolong", "puerh", "sencha", "matcha ceremony", "tea collecting", "tea ware", "drink boba", "drink bubble tea", "bubble tea", "boba"),
      ],
      beebillion: [
        e("Aegyo", "aegyo dance", "do aegyo", "cute dances", "tiktok dances", "silly dancing", "acting cute", "pouting", "being cute", "goofing around", "performing"),
      ], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-05-sleep-wake-habit",
    promptText: "Name a habit I have right before going to sleep or waking up (like brush teeth).",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Brush teeth", "brush", "brushing teeth", "brushing", "toothbrush", "electric toothbrush", "toothpaste", "clean teeth", "brush my teeth", "oral care", "scrub teeth", "rinse toothbrush"),
        e("Pee", "use washroom", "washroom", "peeing", "tinkle", "piss", "take a piss", "bathroom", "go bathroom", "toilet", "use bathroom", "use toilet", "go pee", "urinate", "restroom", "wc"),
        e("Scroll on phone", "doomscroll", "instagram reels", "reels", "watch reels", "watch instagram reels", "scroll on instagram", "scroll", "doomscrolling", "scrolling", "reddit", "scroll on reddit", "phone", "check phone", "go on phone", "tiktok", "watch tiktok", "instagram", "ig", "phone in bed", "bed phone", "screentime"),
        e("Shower", "take a shower", "showering", "hot shower", "warm shower", "cold shower", "rinse off", "wash up", "bathe", "bath", "take a bath", "wash body", "wash hair", "shampoo", "evening shower", "morning shower"),
        e("Yawn", "yawning", "big yawn", "loud yawn", "sleepy yawn", "morning yawn", "jaw crack yawn", "tired yawn"),
        e("Stretch", "stretching", "big stretch", "morning stretch", "bed stretch", "stretch arms", "stretch back", "stretch legs", "ooh big stretch", "arch back", "crack back", "pop joints", "loosen up"),
        e("Drink water", "water", "drink", "chug water", "sip water", "glass of water", "water bottle", "hydrate", "hydration", "nightstand water", "morning water", "cup of water", "stay hydrated"),
        e("Cuddle", "cuddle each other", "hug", "hugging", "snuggle", "snuggling", "spoon", "spooning", "hold beeb", "squeeze", "pull closer", "wrap arms around", "big hug", "cuddles", "morning cuddles"),
        e("Get dressed", "change", "change clothes", "put on shirt", "put on pants", "put on clothes", "get ready", "put on hoodie", "put on underwear", "put on socks", "dress", "pick outfit", "outfit"),
      ],
      tooClever: [
        e("Cough", "spit", "coughing", "clear throat", "hock loogie", "throat clear", "cough loudly", "morning cough", "phlegm", "sneeze", "sneezing", "sniffle", "blow nose", "nose blow", "tissue"),
        e("Accidentally fall asleep", "fall asleep", "fall asleep by accident", "pass out", "doze off", "nod off", "drift off", "knock out", "konk out", "zonk out", "sleep on accident", "fall asleep mid sentence", "fall asleep on call", "fall asleep scrolling", "fall asleep reading", "black out sleepy"),
        e("Snore", "snoring", "loud snore", "snort", "snorting", "heavy breathing", "mouth breathing", "breathe loud", "sawing logs", "snoring sounds", "sleep talking", "mumble", "mumble in sleep"),
        e("Drink coffee", "drink iced coffee", "drinking coffee", "coffee", "iced coffee", "iced latte", "latte", "espresso", "caffeine", "morning coffee", "make coffee", "brew coffee", "cold brew", "cup of joe", "americano", "cappuccino"),
        e("Take off clothes", "take off shirt", "take off pants", "undress", "strip", "change into pjs", "put on pajamas", "pajamas", "pjs", "take off socks", "throw clothes on floor", "kick off socks", "take off jacket", "de-layer"),
      ],
      schooler: [
        e("Snooze alarm", "snooze", "hit snooze", "turn off alarm", "set alarm", "set alarms", "multiple alarms", "10 alarms", "five alarms", "phone alarm", "dismiss alarm", "check alarm", "reset alarm", "alarm clock", "wake up alarm"),
        e("Poop", "take a dump", "pooping", "number two", "number 2", "no 2", "shit", "take a shit", "drop a deuce", "deuce", "bowel movement", "morning poop", "poop break", "camp on toilet", "scroll on toilet", "toilet time", "bathroom break"),
        e("Kiss", "smooch", "kiss each other", "lock lips", "kissing", "goodnight kiss", "good morning kiss", "forehead kiss", "cheek kiss", "peck", "pecks", "kisses", "give a kiss", "mwah", "smack"),
        e("Floss", "floss teeth", "flossing", "dental floss", "floss pick", "floss picks", "water pik", "water floss", "water flosser", "interdental", "clean between teeth", "string floss"),
        e("Apply lotion", "aveeno", "use lotion", "use aveeno", "apply aveeno", "spread lotion", "lotion", "moisturize", "moisturizer", "moisturiser", "cream", "hand cream", "body lotion", "face cream", "apply cream", "daily moisturizing", "lubricate skin", "put on lotion"),
        e("Make bed", "making bed", "fold clothes", "fold blanket", "make blanket", "tidy bed", "tidy up bed", "straighten sheets", "fluff pillows", "fix pillows", "fix duvet", "smooth blanket", "adjust blanket", "arrange pillows"),
        e("Work", "homework", "study", "exam", "study for exam", "finish homework", "go on computer", "use computer", "use laptop", "go on laptop", "laptop", "computer", "desk", "check slack", "code", "late night work", "pull all nighter", "assignments", "schoolwork", "check canvas", "quercus"),
        e("Wash face", "clean face", "face wash", "cleanser", "skincare routine", "wash up face", "splash water on face", "rinse face", "pat face dry", "skincare", "wash morning face", "night skincare", "morning skincare"),
        e("Plug in phone", "charge phone", "put phone on charger", "wireless charger", "charger", "plug phone in", "check battery", "plug in laptop", "charge airpods", "plug in electronics"),
        e("Turn off lights", "lights off", "flip switch", "lamp off", "dim lights", "close blinds", "open blinds", "curtains", "close curtains", "open curtains", "draw blinds", "dark room", "let sunlight in", "turn on lamp"),
        e("Check notifications", "check texts", "check messages", "check discord", "check email", "check instagram", "check weather", "check calendar", "check time", "look at clock", "check schedule", "read news"),
        e("Put on glasses", "take off glasses", "glasses", "specs", "glasses on", "glasses off", "clean glasses", "wipe glasses", "put on contacts", "take out contacts", "contact lenses"),
        e("Deodorant", "put on deodorant", "antiperspirant", "spray cologne", "cologne", "perfume", "deodorant stick", "roll on", "smell good"),
        e("Comb hair", "brush hair", "fix hair", "style hair", "bedhead", "check hair", "hair product", "water hair", "wet hair", "run fingers through hair", "hair oil"),
        e("Roll over", "toss and turn", "flip pillow", "cold side of pillow", "get comfy", "shift position", "turn around", "flip over", "cocoon", "burrito in blanket", "curl up", "tuck legs"),
      ],
      rare: [
        e("Talk to Beeb", "talk", "talking", "chat", "chatting", "late night talk", "late night chat", "talk to girlfriend", "talk to partner", "pillow talk", "goodnight", "say goodnight", "good morning", "say good morning", "text beeb", "call beeb", "i love you", "say love you", "yap in bed", "check in"),
        e("Use mouthwash", "gargle mouthwash", "mouthwash", "wash mouth", "listerine", "gargle", "rinse mouth", "swish mouthwash", "mouth rinse", "mint rinse", "crest rinse", "spit mouthwash", "freshen breath"),
        e("Complain", "refuse to get up", "complain about getting up", "refuse to wake up", "complain about waking up", "groan", "whine", "say 5 more minutes", "five more minutes", "dont want to get up", "don’t wanna wake up", "grumble", "complain about alarm", "complain about being tired", "dramatic groan", "stay in bed", "refuse to move", "hiss at light"),
        e("Read", "kobo", "read on kobo", "ereader", "read on ereader", "reading", "read book", "read novels", "bedtime reading", "read manga", "read manhwa", "light novel", "chapter before bed", "one more chapter", "kindle"),
        e("Tongue scrape", "scrape tongue", "tongue scraper", "clean tongue", "tongue brush", "copper scraper", "scrape my tongue", "clean mouth tongue", "metal scraper"),
        e("Tuck blanket", "tuck beeb in", "tuck in", "tuck in blanket", "wrap beeb", "blanket burrito", "share blanket", "steal blanket", "pull blanket up", "cover shoulders", "tuck corners", "fix beeb blanket", "wrap up"),
        e("Rub eyes", "wipe eyes", "eye crust", "sleep in eyes", "eye boogers", "blink awake", "squint", "shield eyes", "blinded by sun", "squint at phone", "adjust brightness", "lower screen brightness"),
      ],
      deepCut: [
        e("Use lip mask", "wear lip mask", "lip mask", "lip balm", "laneige", "laneige lip mask", "chapstick", "vaseline", "lip sleeping mask", "apply lip balm", "apply chapstick", "moisturize lips", "aquaphor", "lip care", "sleep mask lips"),
        e("Crack knuckles", "crack neck", "crack fingers", "pop neck", "crack toes", "pop back", "stretch jaw", "flex muscles", "crack joints", "pop knuckles"),
        e("Put on lip gloss / moisturizer", "serum", "toner", "niacinamide", "retinol", "sunscreen", "spf", "apply sunscreen", "sheet mask", "clay mask", "pimple patch", "eye cream", "skincare steps"),
        e("Fart", "pass gas", "toot", "rip one", "morning fart", "gas", "let one rip", "dutch oven", "burp", "belch", "stomach rumble", "tummy grumble"),
        e("Shave", "trim beard", "razor", "electric shaver", "trim mustache", "grooming", "pluck eyebrow", "nose hair", "groom"),
        e("Play daily games", "wordle", "connections", "krillion", "strands", "mini crossword", "daily puzzle", "songspot", "anything grid", "nyt games", "morning puzzle"),
        e("Scratch / Itch", "scratch belly", "scratch legs", "scratch head", "itch back", "scratching", "back scratch", "scratch butt"),
      ],
      beebillion: [
        e("Nose strip / Breathe Right", "nose strip", "nasal strip", "breathe right", "mouth tape", "nasal spray", "flonase", "saline spray", "vicks", "vaporub", "put on nose strip"),
      ], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-06-autistic-topic",
    promptText: "Name a subject or topic that I’m autistic about (very interested in, won’t shut up about).",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Artificial intelligence", "ai", "gemini", "claude", "grok", "gpt", "chatgpt", "ai models", "ai news", "ai rankings", "ai agent", "ai agents", "openai", "anthropic", "google deepmind", "deepmind", "llm", "llms", "large language models", "benchmarks", "arena", "lmarena", "lmsys", "cursor", "copilot", "deepseek", "llama", "agi", "artificial intelligence news", "machine learning", "ml"),
        e("Technology", "tech", "latest tech", "tech news", "technology news", "latest technology", "gadgets", "electronics", "consumer tech", "apple", "google", "new phones", "chips", "semiconductors", "nvidia", "amd", "intel", "silicon valley", "ces", "tech youtube", "mkbhd", "ltt", "linus tech tips", "hardware news"),
        e("Cars", "auto", "autos", "automobiles", "vehicles", "supercars", "sports cars", "jdm", "porsche", "bmw", "mercedes", "audi", "toyota", "honda", "mazda", "lexus", "horsepower", "engine", "engines", "car reviews", "car news", "automotive", "sedan", "suv", "coupe", "car spotting", "driving dynamics"),
        e("Wine", "types of wine", "winery", "wineries", "wine reviews", "wine tasting", "dessert wines", "icewine", "chardonnay", "pinot noir", "cabernet", "riesling", "merlot", "sauvignon blanc", "red wine", "white wine", "rose", "sparkling wine", "champagne", "sommelier", "vivino", "grapes", "terroir", "vintages", "tannins", "wine notes", "wine regions", "niagara wine", "bordeaux wine", "burgundy wine", "napa"),
        e("Japan", "japanese culture", "japanese food", "jpop", "japanese pop", "tokyo", "kyoto", "osaka", "hokkaido", "nippon", "japanese", "japan travel", "japan trip", "anime culture", "shibuya", "akihabara", "shinjuku", "ramen japan", "sushi japan", "onsen", "ryokan", "japan stationery"),
        e("Gaming", "gaming computer", "gaming pc", "video games", "games", "steam", "steam deck", "pc gaming", "console", "consoles", "nintendo", "nintendo switch", "switch 2", "playstation", "ps5", "xbox", "gpu", "graphics card", "fps", "frame rate", "rpg", "jrpg", "indie games", "game reviews", "metacritic", "goty", "game of the year", "handheld", "rog ally", "backlog"),
      ],
      tooClever: [
        e("Trains", "transportation", "transit", "public transit", "subway", "subways", "metro", "ttc", "go train", "go transit", "lrt", "streetcar", "high speed rail", "hsr", "bullet train", "shinkansen", "rail", "rails", "railroads", "locomotive", "train lines", "transit maps", "urban planning", "infrastructure", "tube", "bart", "jr line", "via rail", "brightline", "metro expansion"),
        e("Computers", "mac", "windows", "pc", "laptop", "desktop", "macbook", "macbook pro", "mac mini", "apple silicon", "m4", "m3", "m2", "m1", "linux", "ubuntu", "cpu", "ram", "ssd", "rtx", "build pc", "pc build", "operating systems", "os", "hardware", "monitors", "oled monitor", "thunderbolt", "specs", "laptops", "desktops"),
        e("Coupons", "deal", "deals", "saving", "savings", "discount", "discounts", "promotion", "promo", "promos", "promo code", "promo codes", "voucher", "vouchers", "cashback", "points", "rewards", "credit card points", "churning", "redflagdeals", "rfd", "flipp", "price match", "sales", "clearance", "bargain", "bargains", "cheap", "budget", "frugal", "value", "per dollar", "rakuten"),
        e("Memes", "jokes", "stupid jokes", "brainrot", "internet jokes", "shitposts", "shitposting", "inside jokes", "puns", "dad jokes", "tiktok memes", "instagram memes", "reels memes", "funny videos", "comedy", "humor", "humour", "dank memes", "meme references", "quoting memes", "viral clips", "cringe humour"),
      ],
      schooler: [
        e("Electric vehicles", "ev", "evs", "electric car", "electric cars", "tesla", "byd", "rivian", "cybertruck", "model 3", "model y", "lucid", "polestar", "ioniq", "hyundai ioniq", "kia ev6", "ev9", "charging", "supercharger", "range", "ev battery", "solid state battery", "autonomous driving", "fsd", "self driving", "robotaxi", "waymo", "chinese evs"),
        e("Persona", "persona 5", "persona 3", "persona 5 royal", "persona 3 reload", "p5", "p3", "p5r", "p3r", "p4", "persona 4", "persona 4 golden", "p4g", "p6", "persona 6", "atlus", "metaphor", "metaphor refantazio", "smt", "shin megami tensei", "joker", "phantom thieves", "makoto yuki", "sees", "social links", "velvet room", "persona ost", "lyn", "shoji meguro"),
        e("Food", "eating", "eating food", "restaurants", "food spots", "good food", "best food", "cuisine", "cooking", "recipes", "ayce", "kbbq", "sushi", "ramen", "boba", "michelin", "food reviews", "foodie", "taste", "flavours", "flavors", "dishes", "best restaurants", "toronto food", "scarborough food", "markham food"),
        e("Anime", "animes", "seasonal anime", "shounen", "shonen", "seinen", "isekai", "romance anime", "slice of life", "studio ghibli", "ghibli", "ufotable", "mappa", "kyoto animation", "k-on", "frieren", "attack on titan", "aot", "one piece", "solo leveling anime", "jujutsu kaisen", "jjk", "dandadan", "crunchyroll", "mal", "myanimelist", "anilist", "sub vs dub", "anime lore", "japanese animation"),
        e("Japanese Music / Artists", "jpop music", "jpop artists", "ado", "yoasobi", "kenshi yonezu", "fujii kaze", "aimyon", "eve", "king gnu", "creepy nuts", "vaundy", "city pop", "fly by midnight", "spotify", "music", "songs", "albums", "playlists", "vocals", "utau", "vocaloid", "hatsune miku", "anime openings", "ops", "eds", "ost", "soundtracks", "production", "audio gear"),
        e("Keyboards", "mechanical keyboards", "keebs", "switches", "keycaps", "gmk", "tactile", "linear", "thock", "clack", "lubing", "custom keyboards", "65%", "75%", "tkl", "split keyboard", "ergonomic keyboard", "wooting", "hall effect", "rapid trigger", "keychron", "typing sound"),
        e("Coding / Web Dev", "coding", "programming", "software engineering", "web development", "websites", "apps", "javascript", "typescript", "react", "vite", "python", "rust", "html", "css", "tailwind", "apis", "databases", "git", "github", "open source", "ui ux", "vibe coding", "building things"),
        e("Urban Planning / Cities", "urbanism", "cities", "walkability", "density", "zoning", "missing middle", "bike lanes", "not just bikes", "city design", "architecture", "skyscrapers", "real estate", "condos", "toronto development", "ontario line", "metrolinx", "traffic engineering", "mixed use"),
        e("Smartphones / Mobile Tech", "phones", "iphone", "pixel", "galaxy", "samsung", "foldables", "foldable phones", "oneplus", "xiaomi", "camera comparisons", "ios", "android", "battery life", "120hz promotion", "magsafe", "usb-c", "phone specs", "buds"),
        e("Travel / Points", "travel", "travel hacking", "aeroplan", "air canada", "avios", "amex", "american express", "cobalt", "platinum", "credit cards", "lounges", "hotels", "marriott", "hyatt", "flights", "google flights", "award flights", "redemptions", "cpp", "cents per point", "trip itineraries", "japan trip planning"),
        e("Coffee / Matcha", "coffee", "espresso", "pour over", "v60", "aeropress", "grinder", "beans", "roasts", "specialty coffee", "matcha", "ceremonial matcha", "uji matcha", "ippodo", "marukyu koyamaen", "whisking", "chasen", "oat milk", "latte art", "cafe reviews"),
      ],
      rare: [
        e("Automation", "automating", "workflows", "scripts", "scripting", "bots", "n8n", "zapier", "make.com", "shortcuts", "apple shortcuts", "home assistant", "hotkey macros", "productivity", "optimize", "python scripts", "scrapers", "no code", "low code", "agents", "mcp", "tools"),
        e("Robotics / Humanoids", "robotics", "robots", "humanoid robots", "optimus", "boston dynamics", "figure", "unitree", "drones", "autonomous", "actuators", "lidar", "slam", "sensors", "servo", "ros", "mechatronics"),
        e("Manhwa / Webtoons", "manhwa", "webtoon", "webtoons", "manhua", "solo leveling", "omniscient reader", "orv", "tower of god", "tbate", "beginning after the end", "greatest estate developer", "lloyd", "regression", "murim", "dungeon", "hunter", "light novels", "web novels", "scans"),
        e("Local Hosting / Homelab", "homelab", "self hosting", "self host", "nas", "synology", "truenas", "unraid", "proxmox", "docker", "kubernetes", "raspberry pi", "tailscale", "wireguard", "vpn", "plex", "jellyfin", "pihole", "adguard", "mini pc", "fiber internet"),
        e("Drivers", "bad drivers", "scarborough drivers", "markham drivers", "brampton drivers", "toronto drivers", "highway 401", "401", "dvp", "traffic", "merge", "left lane campers", "turn signals", "roundabouts", "dashcam", "roundabout etiquette", "road rules", "driving habits", "parking"),
        e("Wine Regions / Terroir", "burgundy", "bordeaux", "champagne region", "barolo", "rioja", "mosel", "marlborough", "niagara bench", "twenty mile bench", "prince edward county", "pec", "okanagan", "appellations", "vintner", "winemaking", "fermentation", "malolactic", "oak barrels", "old world vs new world"),
        e("Nutrition / Supplements", "nutrition", "macros", "protein", "calories", "creatine", "sleep optimization", "huberman", "anti aging", "bryan johnson", "supplements", "magnesium", "vitamin d", "omega 3", "gut health", "electrolytes", "caffeine timing", "biohacking"),
        e("Grocery / Supermarkets", "costco", "t&t", "h mart", "asian supermarkets", "kirkland", "kirkland signature", "trader joes", "don quijote", "donki", "prices", "grocery inflation", "shrinkflation", "store brands", "bulk buying", "best snacks"),
      ],
      deepCut: [
        e("Home / Smart Home", "smart home", "home automation", "matter", "thread", "zigbee", "philips hue", "lutron", "apple homekit", "homekit", "google home", "smart lights", "smart sensors", "robot vacuum", "roborock", "thermostat", "ecobee", "mesh wifi", "networking", "ubiquiti", "unifi"),
        e("Stationery / Pens", "stationery", "stationary", "fountain pens", "mechanical pencils", "pens", "pencils", "japanese pens", "paper", "tomoe river", "midori", "hobonichi", "inks", "nibs", "rotring", "pilot", "uni", "kuru toga", "lamy", "twsbi", "notebooks"),
        e("Mushoku Tensei: Jobless Reincarnation", "jobless reincarnation", "six faced world", "mushoku tensei", "rudeus", "rudeus grayrat", "rudeus greyrat", "rudy", "greyrat", "grayrat", "eris", "roxy", "sylphie", "sylphiette", "orsted", "hitogami", "man god", "paul greyrat", "zenith", "norn", "aisha", "nanahoshi", "quagmire", "magic university", "ranoa", "dead end", "rifujin", "mushoku", "mt", "isekai novel", "mushoku light novel"),
        e("Power Systems / Magic Systems", "magic systems", "worldbuilding", "hard magic", "lore", "power scaling", "cosmere", "brandon sanderson", "tarot pathways", "fantasy lore", "fiction wikis", "wiki rabbit holes"),
        e("Fragrance Notes / Perfumery", "top notes", "middle notes", "base notes", "edp", "edt", "parfum", "extrait", "niche fragrance", "oud", "bergamot", "ambroxan", "iso e super", "sillage", "longevity", "projection", "fragrantica"),
        e("Trivia Game Mechanics", "krillion meta", "noillirk", "puffer party", "obscurity scoring", "levenshtein", "fuzzy matching", "game theory", "nash equilibrium", "probability", "statistics", "bell curves", "percentiles"),
      ],
      beebillion: [
        e("Lord of the Mysteries", "lord of mysteries", "lotm", "klein moretti", "klein", "zhou mingrui", "the fool", "tarot club", "cuttlefish", "cuttlefish that loves diving", "beyonder", "beyonder potions", "sequences", "seer", "pathway", "pathways", "gray fog", "grey fog", "sefirah castle", "amon", "monocle", "backlund", "tingen", "evernight", "audrey", "gehman sparrow", "sherlock moriarty", "dwayne dantes", "circle of inevitability", "coi", "lotm webnovel", "chinese webnovel"),
      ], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-07-fanny-pack",
    promptText: "Name something inside my fanny pack.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Credit card", "visa", "mastercard", "amex", "charge card", "rewards card", "tap card", "cobalt card", "td visa", "cibc card"),
        e("Wallet", "billfold", "cardholder", "card wallet", "pocketbook", "slim wallet", "money clip", "ridge wallet", "leather wallet"),
        e("Keys", "house keys", "apartment keys", "keychain", "key ring", "door keys", "key set", "fob", "room keys"),
        e("Cash", "bills", "paper money", "dollar bills", "loonies", "toonies", "folding money", "emergency cash", "banknotes"),
      ],
      tooClever: [
        e("Epi-Pen", "epipen", "epinephrine", "needle", "adrenaline", "allergy needle", "epipen injector", "epipen needle"),
        e("Drivers license", "license", "id card", "photo id", "ontario id", "government id", "license card", "health card", "identification", "driver id"),
        e("Tissues", "kleenex", "tissue pack", "pocket tissues", "travel tissues", "napkins", "paper tissues", "nose tissues"),
      ],
      schooler: [
        e("Restaurant membership cards", "restaurant cards", "loyalty cards", "restaurant loyalty cards", "stamp cards", "restaurant stamp card", "stamp collector", "restaurant stamp collector", "ramen cards", "ramen stamp cards", "ramen membership cards"),
        e("Health card", "ontario health card", "ohip card", "health id"),
        e("TCard", "student id", "uoft card", "t card", "uoft student card", "student card"),
        e("Hand sanitizer", "purell", "sanitizing gel", "germx", "alcohol gel", "sanitizer bottle", "disinfectant gel", "hand gel", "sanitizer"),
        e("Debit card", "debit", "bank card", "interac", "interac card", "checking card", "atm card", "chequing card", "banking card", "chip card"),
        e("Coins", "change", "loose change", "spare change", "quarters", "dimes", "nickels", "pocket change", "coinage", "shrapnel"),
        e("Mints", "altoids", "tic tacs", "breath mints", "mint tin", "ice breakers", "mentos", "peppermint drops", "breath freshener"),
      ],
      rare: [
        e("Costco membership card", "costco card", "costco", "costco membership", "costco id"),
        e("RAV4 car keys", "toyota car keys", "toyota keys", "rav4 keys", "toyota rav4 keys", "toyota rav4 car keys"),
        e("Picture of Beeb", "photo card of us", "relationship photo", "relationship picture", "photo of us", "picture of us"),
        e("Allergy pills", "reactine", "claritin", "benadryl", "zyrtec", "allegra", "antihistamine", "hay fever meds", "allergy meds"),
        e("Band-Aids", "plasters", "adhesive bandages", "bandages", "first aid strips", "cut strips", "nexcare", "adhesive strips", "curad", "fabric bandages"),
        e("Nail clippers", "clippers", "fingernail clipper", "trimmer", "nail cutter", "pocket clippers", "tweezerman clipper", "cuticle trimmer"),
        e("Receipts", "paper slips", "store bills", "proof of purchase", "old receipts", "crumpled slips", "checkout stubs", "sales slips", "till slips"),
      ],
      deepCut: [
        e("Cat charm", "cute cat", "cute charm", "cute car charm", "white cat", "white cat charm", "cat figurine", "white cat figurine"),
        e("UTSC parking pass", "utsc parking", "utsc parking card", "parking card", "parking rfid", "parking tap", "uoft parking card", "utsc parking lot pass"),
        e("Belay certification", "rock climbing certification", "rock climbing license", "belay license", "belay approval", "rock climbing belay certification", "panam belay certification"),
        e("Prescription paper", "doctors note", "doctor prescription", "prescription note", "doctor prescription note", "old prescription"),
        e("Anime photo cards", "jjk photos", "anime photos", "anime cards", "attack on titan photos", "jujutsu kaisen photos", "ado photo", "ado photo card", "jjk photo card"),
        e("Tesla key card", "tesla keys", "car keys", "car card", "key card", "tesla car key", "tesla fob"),
        e("Coupons", "promo slips", "discount vouchers", "paper flyers", "loyalty cards", "punch cards", "deal vouchers", "redeemable slips", "coupon book"),
        e("Cruise keycard", "keycard", "virgin voyages band", "virgin band", "sea pass", "ship wristband", "cabin key", "cruise wearable", "sail card"),
      ],
      beebillion: [
        e("McDonald’s Monopoly game pieces", "monopoly", "monopoly cards", "monopoly pieces", "monopoly game pieces", "mcds game pieces", "mcds monopoly cards", "mcds monopoly game", "mcdonalds monopoly cards", "mcdonalds game pieces"),
      ], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-08-pet-peeve",
    promptText: "Name a pet peeve that instantly annoys me (like Scarborough drivers).",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Scarborough drivers", "markham drivers", "brampton drivers", "bad toronto drivers", "gta drivers", "bad drivers", "horrible drivers", "reckless driving", "terrible drivers", "idiots in cars"),
        e("Slow walkers", "snail walkers", "dragging feet", "strolling too slow", "pedestrian traffic", "dawdling", "turtle pace", "clogging the sidewalk"),
        e("Chewing loudly", "open mouth chewing", "smacking lips", "mouth noises", "noisy eating", "chomping food", "loud crunching", "sloppy eating"),
        e("Tailgating", "riding my bumper", "driving too close", "bumper hugger", "tailgater", "no following distance", "breathing down bumper", "aggressive following"),
        e("No turn signal", "not blinking", "missing blinker", "forgetting indicator", "no signal lane change", "unannounced merge", "zero indicator", "turn light unused"),
        e("Interrupting", "cutting me off mid sentence", "talking over people", "speaking over me", "cutting off conversation", "butt in", "hijacking convo", "not letting me finish"),
      ],
      tooClever: [
        e("Spoilers", "ruining the ending", "plot spoilers", "anime spoilers", "manga leaks", "spoiling shows", "giving away twists", "unmarked spoilers"),
        e("Backseat driving", "unwanted directions", "passenger seat driver", "critiquing driving", "micro managing driving", "shouting brake", "telling me how to drive", "nervous passenger"),
        e("Unskippable ads", "youtube ads", "double ads", "long commercials", "pop up ads", "mid roll ads", "forced commercials", "ad interruptions"),
        e("Slow Wi-Fi", "buffering", "lagging internet", "dropping connection", "high ping", "bad signal", "dead zone", "freezing video"),
        e("Wet socks", "stepping in water", "damp socks", "soggy feet", "kitchen puddle socks", "soaked ankle", "drenched socks", "moist footwear"),
        e("Bad parking", "parking over the line", "taking two spots", "crooked parking", "double parked", "blocking spots", "awful park job", "parking sideways"),
        e("Last-minute cancellations", "flaking", "bailing on plans", "cancelling last second", "raincheck last minute", "ghosting hangouts", "breaking plans", "no-show friends"),
        e("Blocking escalators", "standing at top of stairs", "stopping in doorways", "crowding escalator exit", "not moving aside", "blocking the walkway", "freezing in entrance", "stopping abruptly"),
      ],
      schooler: [
        e("Cutting in line", "queue jumping", "budging", "skipping the queue", "line cutter", "pushing ahead", "stealing my spot", "jumping ahead"),
        e("Unreturned shopping carts", "stray carts", "loose trolleys", "cart in parking spot", "leaving carts out", "abandoned carts", "cart laziness", "blocking spaces with cart"),
        e("Sidewalk human wall", "walking side by side", "taking whole path", "group blocking sidewalk", "horizontal walkers", "four abreast", "hogging walkway", "spread out walkers"),
        e("Blinding high beams", "bright led headlights", "driving with brights", "dazzling lights", "oncoming high beams", "floodlight cars", "unadjusted headlights", "blinding night lights"),
        e("Left lane campers", "hogging passing lane", "cruising in fast lane", "slow in left lane", "blocking overtake lane", "not moving right", "lane hogger", "left lane turtles"),
        e("Highway lane weaving", "cutting across lanes", "no zipper merge", "aggressive weaving", "401 lane hopping", "last second exit", "swerving in traffic", "reckless merging"),
        e("Crumbs in bed", "eating in sheets", "food particles on bed", "gritty mattress", "snack dust in blanket", "scratchy sheets", "chip crumbs in bed", "dirty bedsheets"),
        e("Condescending tone", "talking down to me", "patronizing voice", "mansplaining", "acting superior", "belittling tone", "snobby attitude", "treating me like a kid"),
      ],
      rare: [
        e("Greasy controllers", "chip fingers on screen", "cheeto dust hands", "sticky keyboard", "smudged phone screen", "oily mouse", "dirty handheld", "sticky buttons"),
        e("Website paywalls", "cookie popups", "subscribe blockers", "blocked articles", "gdpr banners", "newsletter popups", "sign in to read", "modal spam"),
        e("Grammar mixups", "their there theyre", "your youre mistake", "could of", "bad spelling", "loose vs lose", "missing apostrophes", "typo overload"),
        e("Talking during movies", "whispering in theater", "phone light in cinema", "narrating the film", "chattering audience", "cinema disruption", "commentary in movie", "spoiling vibe in theater"),
        e("Group project freeloaders", "lazy teammates", "carrying the project", "ghosting group chat", "zero contribution", "last minute slides", "slackers in class", "utsc group pain"),
        e("Seat kickers", "bumping airplane seat", "kneeing chair back", "kicking movie seat", "rattling headrest", "restless row behind", "constant seat thumps", "backrest kicks"),
        e("No door thank you", "not holding door", "dropping door in face", "ignoring held door", "zero courtesy", "slamming door behind", "walking through unthanked", "ungrateful passerby"),
      ],
      deepCut: [
        e("Software crashing", "davinci resolve crash", "losing unsaved edits", "frozen timeline", "corrupted project file", "app crash no autosave", "force quit loss", "spinning beach ball"),
        e("Too many browser tabs", "hundred chrome tabs", "unclosed tabs", "tab hoarding", "tiny favicon tabs", "ram eating browser", "messy desktop icons", "chaotic bookmarks"),
        e("No merge wave", "unthankful merging", "zero hazard blink", "ignoring let in", "rude lane switch", "no courtesy wave", "entitled merger", "unacknowledged kindness"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-09-mobile-app",
    promptText: "Name a mobile app that I spend a lot of screentime on.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Instagram", "ig", "insta", "instagram reels", "reels", "ig stories", "ig dms", "meta gram"),
        e("YouTube", "yt", "youtube shorts", "tube", "yt app", "google video", "video essays", "youtube mobile"),
        e("Messages", "imessage", "apple messages", "texting", "sms", "blue bubbles", "text app", "default messages"),
        e("Discord", "dc", "discord servers", "voice channels", "discord dms", "nitro app", "gamer chat", "discord chat"),
        e("Reddit", "two hot takes", "subreddits", "r slash", "reddit mobile", "karma app", "forum app", "reddit feed"),
        e("Spotify", "spotify music", "spot", "discover weekly", "spotify wrapped", "playlist app", "streaming music", "green music app"),
        e("Chrome", "google chrome", "chrome browser", "web browser", "incognito browser", "chrome tabs", "google browser", "mobile chrome"),
        e("Google Maps", "gmaps", "maps", "navigation", "gps app", "google nav", "directions app", "map app"),
      ],
      tooClever: [
        e("ChatGPT", "openai", "gpt", "gpt app", "chatgpt voice", "openai app", "chatgpt mobile", "ai chatbot"),
        e("Gemini", "google gemini", "bard", "gemini app", "gemini live", "google ai", "gemini mobile", "deepmind chat"),
        e("Claude", "anthropic", "claude ai", "claude app", "sonnet app", "opus chat", "claude mobile", "anthropic chat"),
        e("X", "twitter", "x app", "tweets", "bird app", "elon app", "tweeting", "timeline app"),
        e("WhatsApp", "wa", "whatsapp chat", "meta messenger green", "group chats green", "voice notes wa", "whatsapp call", "green chat bubble", "wa status"),
        e("Snapchat", "snap", "sc", "snap map", "streaks", "snaps", "yellow ghost app", "snap stories"),
        e("Camera", "iphone camera", "photo app", "video recorder", "selfie cam", "camera lens", "shutter app", "default camera"),
        e("Photos", "apple photos", "google photos", "camera roll", "gallery", "photo library", "album app", "memories app"),
        e("Uber Eats", "food delivery", "takeout app", "uber food", "eating delivery", "late night eats", "eats app"),
      ],
      schooler: [
        e("Gmail", "google mail", "email", "inbox", "mail app", "google email", "work email", "email client", "gmail inbox"),
        e("Twitch", "twitch tv", "livestreams", "streamers", "purple stream app", "twitch chat", "pog app", "live gaming"),
        e("Amazon", "amzn", "prime shopping", "amazon shopping", "package tracker", "online store app", "smile box app", "cart app"),
        e("Notes", "apple notes", "notepad", "memo app", "checklist app", "jot app", "todo notes", "yellow pad app"),
        e("Calendar", "google calendar", "gcal", "apple calendar", "schedule app", "planner app", "ical", "agenda app"),
        e("Clock", "alarms", "timer", "stopwatch", "snooze app", "world clock", "wake up alarm", "countdown app"),
        e("Weather", "weather app", "forecast", "weather network", "rain radar", "temperature app", "apple weather", "uv index app"),
        e("FaceTime", "ft", "video call", "apple video", "audio call", "facetime audio", "video chat", "phone call app"),
      ],
      rare: [
        e("Grok", "xai", "grok ai", "x chatbot", "grok app", "elon ai", "grok mobile", "grok search"),
        e("Kobo", "rakuten kobo", "kobo books", "ebook app", "kobo reading", "epub app", "digital library app", "kobo mobile"),
        e("Fantuan", "fantuan delivery", "asian delivery", "chinese takeout app", "scarborough food app", "markham delivery", "teal delivery app", "boba delivery"),
        e("Too Good To Go", "tgtg", "surprise bags", "leftover food deals", "bakery rescue", "discount food app", "zero waste eats", "food rescue"),
        e("Uber", "uberx", "rideshare", "ride hailing", "cab app", "taxi app", "pickup ride", "uber ride"),
        e("Steam", "steam mobile", "steam guard", "steam chat", "deck companion", "valve app", "steam store", "pc games app"),
        e("LinkedIn", "li", "job app", "career social", "resume app", "networking app", "inmail", "corporate feed"),
      ],
      deepCut: [
        e("Virgin Voyages", "vv app", "sailor app", "cruise app", "ship schedule", "voyage planner", "scarlet lady app", "cruise booking"),
        e("Presto", "presto app", "load presto", "fare reload", "metrolinx app", "tap card app", "ttc balance", "transit wallet"),
        e("Tim Hortons", "tims app", "tims rewards", "roll up the rim", "iced capp app", "coffee rewards", "timmies", "double double app"),
        e("McDonalds", "mcdonalds app", "mcds coupons", "mickeys app", "fast food deals", "dollar drink days", "monopoly mcds", "burger coupons"),
        e("Mihon", "tachiyomi", "manga reader", "cbz reader", "open source manga", "light novel reader", "comic apk", "manhwa reader"),
        e("Vivino", "wine scanner", "label scanner", "wine ratings", "sommelier app", "tasting log", "bottle scanner", "vineyard app"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-10-compliment",
    promptText: "Name a compliment you've heard me give or receive.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("You look pretty", "pretty", "so pretty", "gorgeous", "stunning", "beautiful", "drop dead gorgeous", "breathtaking", "radiant looks"),
        e("You are so cute", "cute", "so cute", "adorable", "cutie", "kawaii", "too cute", "precious", "baby cute"),
        e("You are so smart", "smart", "intelligent", "brilliant", "genius", "brainy", "wicked smart", "clever", "sharp mind"),
        e("You are so funny", "funny", "hilarious", "great sense of humor", "crack me up", "comedy gold", "witty", "super funny", "always makes me laugh"),
        e("You smell good", "smells good", "smell nice", "smells amazing", "great perfume", "nice cologne", "great scent", "love your fragrance", "smells wonderful"),
        e("Nice hair", "great haircut", "hair looks good", "love your hair", "fresh cut", "fluffy hair", "sleek locks", "good hair day"),
        e("Nice outfit", "great fit", "love your style", "well dressed", "fire fit", "drippy", "fashion icon", "cute clothes"),
        e("You are so kind", "kind", "so thoughtful", "kindhearted", "big heart", "compassionate", "gentle soul", "warmhearted", "so generous"),
        e("You are so sweet", "sweet", "sweetheart", "so caring", "adorably sweet", "pure sweetness", "lovely soul", "affectionate", "tenderhearted"),
        e("Nice smile", "pretty smile", "great grin", "bright smile", "lovely teeth", "winning smile", "sunny smile", "charming smile"),
      ],
      tooClever: [
        e("You are hot", "hot", "so attractive", "handsome", "sexy", "super fine", "baddie", "good looking", "total snack"),
        e("You are strong", "strong", "so buff", "jacked", "muscular", "ripped", "gym gains", "big biceps", "super fit"),
        e("Good taste in music", "great playlist", "fire aux", "killer song picks", "amazing jams", "banger recs", "cool tunes", "elite spotify"),
        e("You are reliable", "dependable", "trustworthy", "always show up", "rock solid", "steady", "count on you", "consistent"),
        e("You are talented", "so gifted", "naturally skilled", "multi talented", "amazing skills", "insanely capable", "prodigy", "jack of all trades"),
        e("Nice eyes", "pretty eyes", "gorgeous gaze", "sparkling eyes", "expressive eyes", "mesmerizing eyes", "soulful eyes", "cute eye color"),
        e("Clear skin", "glowing skin", "glass skin", "flawless complexion", "radiant face", "no pores", "skincare goals", "dewy skin"),
        e("Good cook", "amazing chef", "delicious food", "great cooking", "chef kisses", "restaurant quality", "masterchef", "tasty meals"),
        e("Easy to talk to", "great listener", "comforting presence", "safe space", "approachable", "zero judgment", "open ear", "great conversationalist"),
      ],
      schooler: [
        e("Great laugh", "contagious laugh", "cute giggle", "best cackle", "lovely chuckle", "infectious laugh", "happy sound", "joyful laugh"),
        e("Nice voice", "soothing voice", "pleasant tone", "smooth voice", "radio voice", "calming voice", "dreamy voice", "gentle voice"),
        e("Good driver", "smooth driving", "safe driver", "calm behind wheel", "steady steering", "skilled motorist", "trust your driving", "passenger princess safe"),
        e("Great hugger", "best hugs", "warm cuddles", "cozy embraces", "comforting hugs", "snuggle champion", "giant bear hug", "safe arms"),
        e("Hard worker", "great work ethic", "dedicated", "diligent", "driven", "ambitious", "relentless hustle", "productive"),
        e("Creative", "imaginative", "artistic", "innovative", "original thinker", "inventive mind", "visionary", "full of ideas"),
        e("Calm under pressure", "composed", "level headed", "chill in chaos", "cool cucumber", "unbothered", "grounded", "steady nerves"),
        e("Great memory", "remembers details", "never forgets", "sharp recall", "photographic memory", "encyclopedic mind", "tiny detail keeper", "remembers everything"),
        e("Funny texts", "best memes", "hilarious replies", "great reels sent", "elite sticker game", "top tier banter", "texting gold", "witty dms"),
        e("Nice shoes", "fresh kicks", "cool sneakers", "clean drip shoes", "fire footwear", "crisp trainers", "slick loafers", "great boots"),
        e("Good with money", "frugal genius", "smart spender", "budget wizard", "financially savvy", "money smart", "wise shopper", "thrifting pro"),
        e("Great dancer", "smooth moves", "good rhythm", "dance floor king", "killer choreography", "groovy", "sick footwork", "natural mover"),
        e("Athletic", "sporty", "super agile", "coordinated", "natural athlete", "fast reflexes", "springy", "moves like a pro"),
        e("Polite", "well mannered", "respectful", "courteous", "gentleman", "great etiquette", "considerate manners", "classy"),
        e("Honest", "genuine", "authentic", "keeps it real", "sincere", "transparent", "no bs", "straight shooter"),
        e("Supportive", "encouraging", "biggest cheerleader", "always in my corner", "uplifting", "loyal fan", "backs me up", "believes in me"),
      ],
      rare: [
        e("Great handwriting", "neat penmanship", "gorgeous script", "calligraphy skills", "pretty letters", "clean notes", "tidy cursive", "aesthetic writing"),
        e("Best deal hunter", "coupon wizard", "finds every discount", "promo king", "bargain queen", "savings legend", "price match champ", "never pays retail"),
        e("Great food picks", "best restaurant recs", "top tier foodie", "always knows where to eat", "elite palate", "culinary guide", "best boba spots", "kbbq chooser"),
        e("Tech wizard", "good with computers", "fixes every glitch", "it genius", "digital savior", "troubleshooting god", "coding whiz", "gadget whisperer"),
        e("Good planner", "organized itinerary", "trip mastermind", "detail oriented", "logistic genius", "spreadsheet queen", "master scheduler", "great coordinator", "great planner"),
        e("Great posture", "tall stance", "poised carriage", "shoulders back", "elegant walk", "confident stride", "straight spine", "graceful stand"),
        e("Nice hands", "pretty fingers", "veiny hands", "clean nails", "graceful palms", "well kept hands", "piano fingers", "sculpted hands"),
        e("Soft lips", "smooth lips", "kissable lips", "plump lips", "hydrated lips", "velvet lips", "lip balm pays off", "pillow lips"),
        e("Soft skin", "silky arms", "smooth legs", "baby soft touch", "velvety touch", "lotioned up", "buttery smooth", "touchable softness", "clear skin", "nice skin"),
        e("Cool glasses", "nice frames", "suits your eyewear", "stylish specs", "great optical choice", "chic frames", "cute glasses", "sharp lenses"),
        e("Great storyteller", "engaging narrator", "captivating tales", "keeps everyone hooked", "vivid descriptions", "animated speaker", "best gossip teller", "fun stories"),
        e("Fast learner", "picks things up quick", "quick study", "absorbs info", "adapts fast", "sponge brain", "instant grasp", "rapid mastery"),
        e("Great teammate", "clutch partner", "team player", "plays fair", "shares the credit", "great chemistry", "reliable duo", "best co-op"),
        e("Good at trivia", "walking encyclopedia", "quiz champion", "random facts king", "krillion beast", "jeopardy ready", "useless facts master", "quiz whiz"),
      ],
      deepCut: [
        e("Great jawline", "sharp profile", "sculpted chin", "chiseled jaw", "model profile", "clean side profile", "snatched jaw", "angular jaw"),
        e("Cute pout", "adorable sulk", "precious frown", "sulk face", "kitty pout", "tiny grumpy face", "cute whining face", "puffy cheek pout"),
        e("Good wine palate", "great nose for wine", "knows tasting notes", "sommelier energy", "refined palate", "sharp taste buds", "vino expert", "good drinker taste"),
        e("Great video edits", "clean cuts", "sick transitions", "cinematic pacing", "pro editing", "banger reel edits", "smooth color grading", "davinci skills"),
        e("Nice eyebrows", "great brows", "well shaped brows", "thick eyebrows", "brows on fleek", "clean arches", "crisp brow game", "bold brows"),
        e("Long eyelashes", "pretty lashes", "fluttery lashes", "curled lashes", "thick lash line", "doe lashes", "mascara free lashes", "enviable lashes"),
        e("Great comedic timing", "dry humor delivery", "snappy comeback", "deadpan perfection", "razor sharp wit", "sarcasm master", "punchline pro", "flawless roast"),
        e("Cute sneeze", "tiny achoo", "kitten sneeze", "mouse sneeze", "polite sneeze", "squeaky sneeze", "mini sneeze", "quiet achoo"),
        e("Well-read", "literary mind", "huge bookworm", "cultured reader", "big vocabulary", "deep lore knowledge", "thoughtful reader", "avid reader"),
      ],
      beebillion: [
        e("Best gift giver", "thoughtful presents", "nails every birthday", "spot on gifts", "meaningful surprises", "always buys right thing", "present legend", "elite gifting", "gift giver"),
      ], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-11-weird-skill",
    promptText: "Name a skill or talent I'm weirdly good at.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Finding deals and coupons", "coupon hunting", "promo code finder", "discount wizard", "bargain spotting", "stacking rebates", "price matching", "deal sniffing"),
        e("Parallel parking", "tight spot parking", "backing in", "reverse parking", "one shot park", "curb alignment", "parking precision", "squeeze parking"),
        e("Trivia and word games", "trivia", "krillion", "connections", "connections puzzle", "wordle", "wordle streak", "daily puzzles", "jeopardy trivia", "crossword solving"),
        e("Video editing", "davinci resolve", "cutting reels", "timeline edits", "color grading", "montage making", "transition edits", "clip splicing"),
        e("Cooking", "eyeballing seasoning", "winging recipes", "fridge cleanout meals", "flavor balancing", "stir fry mastery", "kitchen improvisation", "sauce making"),
        e("Coding and debugging", "programming", "fixing bugs", "scripting hacks", "software building", "reading stack traces", "tech troubleshooting", "terminal wizardry"),
        e("Remembering song lyrics", "lyric recall", "music memory", "singing along verbatim", "verse memorization", "chorus recall", "karaoke memory", "track lyrics"),
        e("Claw machines", "arcade cranes", "winning plushies", "ufo catcher", "skill crane", "stuffed animal grab", "arcade prizes", "claw grip"),
        e("Sleeping anywhere", "napping on command", "falling asleep instantly", "plane sleeper", "car napper", "five minute sleep", "ko anywhere", "power napping"),
      ],
      tooClever: [
        e("Trip planning", "building itineraries", "vacation logistics", "cruise planning", "hidden gem finder", "travel optimization", "booking hacks", "flight hunting"),
        e("Reading people", "vibe checking", "spotting red flags", "body language reading", "detecting lies", "social radar", "gut instinct", "intuition"),
        e("Picking restaurants", "food radar", "finding best eats", "ayce chooser", "boba spotter", "review filtering", "yelping pro", "menu sniper"),
        e("Rock climbing", "bouldering", "route reading", "beta finding", "crimping", "top rope", "wall scaling", "dyno moves"),
        e("Mahjong", "tile math", "riichi mahjong", "cantonese mahjong", "winning hands", "tile reading", "pon chi kan", "bamboo tiles"),
        e("AI prompting", "prompt engineering", "llm wrangling", "claude crafting", "gemini prompts", "ai workflow building", "gpt hacks", "getting perfect outputs"),
        e("Speed typing", "fast texting", "high wpm", "touch typing", "thumb typing", "blazing keyboard", "quick typer", "no look typing", "keyboard typing", "typing"),
      ],
      schooler: [
        e("Badminton", "shuttlecock smash", "flick serves", "net drops", "birdie rallies", "court footwork", "doubles badminton", "clear shots"),
        e("Pickleball", "dinking", "kitchen shots", "third shot drop", "paddle control", "paddle rallies", "pb spin", "net volleys"),
        e("Volleyball", "bumping", "setting", "spiking", "digs", "jump serve", "receiving serves", "court defense"),
        e("Table tennis", "ping pong", "topspin serve", "paddle spin", "backhand flick", "ping pong rallies", "basement pong", "slice return"),
        e("Speed reading", "devouring novels", "binging manhwa", "kobo marathon", "skimming chapters", "fast book finisher", "rapid comprehension", "page turner"),
        e("Mental math", "head arithmetic", "tip calculating", "quick division", "fast percentages", "discount math", "mental calculator", "instant sums"),
      ],
      rare: [
        e("Wine tasting notes", "blind tasting", "smelling oak notes", "pairing vino", "identifying grapes", "tannin detection", "sommelier nose", "chardonnay spotting"),
        e("Calligraphy", "fountain pen script", "nib control", "cursive flourishing", "fancy lettering", "hand lettering", "brush pen art", "ink flourishing", "chinese writing", "writing in chinese", "writing chinese characters", "chinese characters"),
        e("Karaoke", "jpop singing", "ado high notes", "belting ballads", "hitting falsetto", "mic presence", "duet harmonizing", "pitch accuracy"),
        e("Tetris", "block stacking", "line clears", "spatial puzzles", "t-spins", "falling blocks", "puzzle packing", "tetris 99"),
        e("Rhythm games", "osu", "ddr", "beat saber", "tapping on beat", "project sekai", "timing hits", "arcade drums"),
        e("Remembering random lore", "anime lore", "lord of the mysteries facts", "persona compendium", "fictional timelines", "worldbuilding trivia", "character bios", "wiki brain"),
        e("Skipping stones", "flat rocks", "lake skips", "multiple bounces", "river stones", "wrist flick throw", "tobermory skips", "ripple skipping"),
        e("Opening tight jars", "lid twisting", "pickle jar opener", "sauce lid strength", "stubborn caps", "vacuum seal pop", "jar muscle", "wrist torque", "opening jars"),
        e("Guessing songs in 1 second", "songspot", "songspot master", "intro recognition", "beat sniper", "heardle", "name that tune", "opening chord", "music quiz"),
      ],
      deepCut: [
        e("Rolling Rs", "tongue trill", "spanish r", "clover tongue", "tongue flip", "fast tongue twisters", "articulation tricks", "trilling"),
        e("Raising one eyebrow", "rock eyebrow", "single brow arch", "skeptical brow", "eyebrow wave", "independent brow", "spock brow", "brow control"),
        e("Spotting typos", "proofreading radar", "eagle eyes errors", "catching misspellings", "grammar eagle", "broken kerning sense", "red pen brain", "typo hunter", "reviewing writing", "proofreading"),
        e("Picking things with toes", "monkey feet", "grabbing socks", "floor pickup toes", "foot dexterity", "toe grip", "towel toss foot", "lazy grab"),
        e("Handling spicy food", "spice tolerance", "ghost pepper", "buldak noodles", "sichuan mala", "extra chili oil", "hotpot heat", "no milk needed", "eating spicy", "spice", "eating spicy food"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-12-aegyo-dance",
    promptText: "Name a type of aegyo or dance that I love doing.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Finger hearts", "mini heart", "kpop heart", "thumb index heart", "tiny heart", "pinch heart", "korean finger heart", "snap heart"),
        e("Big arm heart", "overhead heart", "giant heart", "arms above head heart", "full body heart", "two arm heart", "head heart", "big love pose"),
        e("Cheek heart", "half heart cheek", "face heart", "cheek cup heart", "kpop cheek heart", "idol heart", "cute cheek pose", "single cheek heart"),
        e("Pouting", "pouty lips", "duck face", "sulky face", "lower lip out", "puppy pout", "grumpy pout", "dramatic pout"),
        e("Shoulder shimmy", "shoulder shake", "shoulder bounce", "chest shimmy", "playful shrug dance", "shoulder pop", "groove shoulders", "upper body shake"),
        e("The floss", "flossing", "floss dance", "backpack kid", "fortnite floss", "swinging arms hips", "side arm floss", "viral floss", "hips arm swing"),
        e("Dabbing", "the dab", "sneeze arm pose", "elbow tuck", "cam newton dab", "double dab", "meme dab", "diagonal arm pose"),
      ],
      tooClever: [
        e("Gwiyomi", "kiyomi", "one plus one equals cutie", "counting cute fingers", "gwiyomi song", "classic kpop aegyo", "six plus six", "il deohagi il"),
        e("Puffed cheeks", "chipmunk cheeks", "blowfish face", "holding air", "squirrel cheeks", "poofy face", "balloon cheeks", "inflated cheeks", "cheek pouting"),
        e("Peace sign", "v sign", "gyaru peace", "upside down peace", "double peace", "cheek peace", "cute v pose", "anime peace"),
        e("Cat paws", "neko paws", "nyan pose", "kitty hands", "curled fists meow", "paw wave", "cat ear hands", "meow aegyo", "curled cat paw"),
        e("Winking", "playful wink", "single eye blink", "cheeky wink", "idol wink", "slow wink", "double wink", "flirty blink"),
        e("Hip sway", "side to side sway", "tiktok sway", "pendulum hips", "cute swaying", "relaxed hip bounce", "left right sway", "body sway"),
      ],
      schooler: [
        e("Gangnam Style", "horse riding dance", "psy dance", "lasso spin", "crossed wrist bounce", "oppa gangnam", "kpop horse", "gallop arms"),
        e("Twerking", "booty shake", "joking twerk", "pop drop", "silly shake", "squat shake", "comedy twerk", "hip drop shake"),
        e("Body roll", "chest wave", "torso wave", "sensual wave", "roll down", "spine wave", "smooth ripple", "snake body"),
        e("Hair flip", "dramatic toss", "head whip", "sassy flip", "pony whip", "shampoo flip", "diva turn", "over shoulder toss"),
        e("Whip and Nae Nae", "silento", "watch me whip", "stanky leg prep", "bop hands", "nae nae wave", "2015 viral", "arm push whip"),
        e("Cha-Cha Slide", "criss cross", "slide to left", "take it back now", "hands on knees", "reverse reverse", "hop this time", "casper slide"),
        e("Slow dance", "prom sway", "hugging sway", "couples sway", "arms around neck", "romantic spin", "ballroom hug", "living room waltz"),
        e("Disco pointing", "saturday night fever", "diagonal point", "travolta move", "roll finger up", "boogie point", "retro disco", "sky to hip point"),
      ],
      rare: [
        e("Baby voice", "aegyo voice", "whiny cute talk", "high pitched voice", "squeaky talk", "cutesy speech", "spoiled voice", "nasal cute whine"),
        e("Shy shoulder shrug", "turtling shoulders", "hiding behind hands", "bashful curl", "peeking fingers", "blushing shrug", "coy head tilt", "giggle hide"),
        e("Griddy", "hit the griddy", "ok eyes hands", "foot tap bounce", "touchdown celebration", "arm swing bop", "heel kick hop", "ja marr chase"),
        e("YMCA", "letter arms", "village people", "spelling arms", "group letter dance", "stadium arms", "four pose dance", "disco letters"),
        e("APT dance", "rose bruno mars", "apateu", "stacked hands wave", "apartment head bob", "drinking game bop", "rock head tilt", "cross arm bounce"),
      ],
      deepCut: [
        e("Renegade", "tiktok renegade", "jalaiah dance", "fast hand combo", "arm crossing tiktok", "classic tiktok choreo", "clap wave figure", "viral hand dance"),
        e("Puppy eyes", "pleading eyes", "anime sparkle eyes", "begging gaze", "big wet eyes", "wide cute stare", "sad dog eyes", "melting stare"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-13-favorite-scent",
    promptText: "Name a smell or scent that I love.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Vanilla", "vanilla bean", "french vanilla", "warm vanilla", "sweet vanilla", "madagascar vanilla", "vanilla extract", "creamy vanilla"),
        e("Fresh coffee", "coffee", "iced coffee", "espresso", "cold brew", "roasting beans", "cafe aroma", "morning coffee", "latte scent"),
        e("Fresh laundry", "clean linen", "dryer sheets", "fabric softener", "cotton breeze", "line dried sheets", "fresh towels", "gain detergent"),
        e("Rain", "petrichor", "after a storm", "fresh rain", "rainy day", "spring shower", "damp earth", "thunderstorm air"),
        e("Lavender", "french lavender", "spa lavender", "lavender oil", "calming herb", "purple blooms", "pillow spray", "lavender field"),
        e("Ocean breeze", "sea salt", "beach air", "coastal wind", "salty waves", "ocean mist", "marine air", "virgin voyages deck"),
        e("Baking cookies", "chocolate chip cookies", "warm oven", "cookie dough", "freshly baked sweets", "sugar cookies", "bakery oven", "warm butter sugar"),
        e("Cinnamon", "cinnamon rolls", "cinnabon", "snickerdoodle", "warm spice", "cassia bark", "cinnamon broom", "spiced glaze"),
        e("Fresh cut grass", "mowed lawn", "summer lawn", "green clippings", "yard scent", "morning turf", "trimmed grass", "spring meadow"),
        e("Peppermint", "mint", "spearmint", "crisp mint", "mint leaf", "cooling menthol", "candy cane", "wintergreen"),
      ],
      tooClever: [
        e("Freshly baked bread", "sourdough", "croissants", "artisan bakery", "warm baguette", "toast aroma", "yeast dough", "brioche"),
        e("Campfire", "bonfire", "woodsmoke", "crackling logs", "toasted marshmallows", "cabin fireplace", "muskoka fire", "smoky embers"),
        e("Pine trees", "evergreen forest", "christmas tree", "balsam fir", "spruce needles", "algonquin woods", "tobermory pines", "conifer sap"),
        e("Matcha", "green tea powder", "ceremonial matcha", "uji tea", "whisked green tea", "earthy tea", "matcha latte", "sencha"),
        e("New car smell", "brand new interior", "fresh leather seats", "dealership smell", "clean cabin", "showroom car", "unworn vinyl", "ev cabin"),
        e("Fresh shower", "clean soap", "shampoo", "body wash", "steamy bathroom", "bar soap", "dove soap", "just bathed"),
        e("Citrus", "fresh orange", "lemon zest", "grapefruit peel", "lime wedge", "tangerine", "mandarin", "sunny citrus"),
        e("Rose", "fresh roses", "rosewater", "pink petals", "bouquet", "rose garden", "floral stems", "bulgarian rose"),
      ],
      schooler: [
        e("Korean BBQ", "kbbq", "charcoal grill", "sizzling galbi", "grilled pork belly", "samgyeopsal", "marinated beef", "smoky barbecue"),
        e("Coconut", "tropical coconut", "toasted coconut", "pina colada", "coconut water", "palm cream", "caribbean coconut", "island nut"),
        e("Sandalwood", "creamy wood", "incense wood", "mysore wood", "warm woody", "meditation wood", "santal", "earthy timber", "sandalwood incense"),
        e("Cedarwood", "cedar closet", "pencil shavings", "dry wood", "red cedar", "cabin timber", "woodshop", "cedar chest"),
        e("Jasmine", "jasmine tea", "night blooming flower", "sweet white floral", "green jasmine", "floral tea", "sampaguita", "fragrant vine"),
        e("Eucalyptus", "spa steam", "shower bundle", "koala leaf", "camphor green", "sauna leaf", "herbal steam", "crushed eucalyptus"),
        e("Brown sugar", "boba syrup", "caramelized sugar", "molasses", "muscovado", "tiger sugar", "dark caramel", "toffee syrup"),
        e("Peach", "white peach", "fuzzy peach", "ripe peach", "peach nectar", "nectarine", "summer stone fruit", "juicy peach"),
        e("Strawberry", "fresh berries", "lip mask berry", "sweet strawberry", "jammy berry", "strawberry milk", "ripe berry", "berry shortcake"),
        e("Mango", "ripe mango", "mango bingsu", "tropical fruit", "alphonso mango", "mango puree", "juicy mango", "golden mango"),
        e("Apple", "crisp orchard", "green apple", "honeycrisp", "apple cider", "autumn apple", "baked apple", "fresh apple"),
        e("Pumpkin spice", "psl", "nutmeg clove", "fall candle", "autumn latte", "spiced pumpkin", "october baking", "gourd spice"),
        e("Movie popcorn", "buttered popcorn", "cinema lobby", "kettle corn", "salted butter", "theater snack", "popped corn", "warm popcorn"),
        e("Bacon", "sizzling bacon", "morning breakfast", "crispy pork", "breakfast skillet", "smoked bacon", "diner breakfast", "maple bacon"),
        e("Garlic", "sauteed garlic", "garlic butter", "garlic bread", "roasting garlic", "kitchen aromatics", "toasted garlic", "aglio olio"),
        e("Chocolate", "hot cocoa", "dark chocolate", "brownies", "melted chocolate", "fudge", "cocoa powder", "warm mocha"),
      ],
      rare: [
        e("Yuzu", "japanese citrus", "yuzu peel", "asian lemon", "bath citrus", "yuzu zest", "tart citrus", "kosho fruit"),
        e("Cherry blossom", "sakura", "spring japan", "pink blossom", "hanami", "delicate floral", "tokyo spring", "sakura petals"),
        e("Hinoki", "japanese cypress", "onsen wood", "bathhouse timber", "kyoto temple wood", "spa cypress", "soft cedar bath", "wood soaking tub"),
        e("White tea", "luxury hotel lobby", "westin scent", "clean tea", "airy tea", "spa candle", "delicate leaf", "hotel diffuser"),
        e("Bergamot", "earl grey", "london fog", "aromatic peel", "tea citrus", "spicy citrus", "froot loop tea", "italian bergamot"),
        e("Honey", "raw honey", "beeswax", "wildflower nectar", "warm honeycomb", "sweet golden drizzle", "manuka", "clover honey"),
        e("Chamomile", "sleepytime tea", "apple-like herb", "calming flower", "bedtime tea", "dried daisy", "herbal infusion", "soothing tea"),
        e("Honeysuckle", "summer vine", "sweet nectar flower", "backyard bloom", "golden petal", "trailing vine", "southern bloom", "wild blossom"),
        e("Peony", "blush peony", "spring bouquet", "lush floral", "peony petals", "wedding flower", "silky bloom", "garden peony"),
        e("Gardenia", "creamy white flower", "southern jasmine", "tropical petal", "lush corsage", "velvet floral", "rich blossom", "dewy white bloom"),
        e("Lilac", "purple spring bush", "may bloom", "sweet bush flower", "fresh lilac", "cool floral", "nostalgic spring", "violet blossom"),
        e("Fig", "green fig", "diptyque philosykos", "fig leaf", "milky sap", "mediterranean tree", "ripe fig", "earthy fruit"),
        e("Amber", "warm resin", "golden amber", "cozy perfume base", "sweet woody", "balsamic warmth", "ambergris note", "evening scent"),
        e("White musk", "skin scent", "clean musk", "soft cashmere", "second skin", "powdery clean", "warm body smell", "airy musk"),
      ],
      deepCut: [
        e("Aveeno lotion", "aveeno", "oat lotion", "oatmeal cream", "colloidal oat", "mild baby lotion", "unscented clean", "comforting oat", "soothing oat"),
        e("Fountain pen ink", "liquid ink", "writing ink", "calligraphy bottle", "metallic blue ink", "stationery ink", "nib ink", "iron gall"),
        e("Red wine", "oak barrel", "tannins", "dark berries wine", "vineyard cellar", "cork popped", "aged cabernet", "pinot aroma"),
        e("Gasoline", "petrol station", "fuel pump", "gas fumes", "premium unleaded", "filling tank", "octane smell", "pump station"),
        e("Wet pavement", "warm asphalt", "hot concrete", "rain on sidewalk", "summer tarmac", "damp road", "stormy street", "steaming street"),
        e("Freshly printed paper", "warm photocopier", "laser printer", "toner sheet", "warm handouts", "copy room", "fresh magazine", "glossy catalog"),
        e("Roasted sesame oil", "toasted sesame", "korean oil", "nutty kitchen oil", "bibimbap drizzle", "sesame finish", "wok finish", "asian pantry"),
        e("Pandan", "screwpine leaf", "green waffle", "kaya jam", "asian vanilla", "coconut cake leaf", "sweet herbal leaf", "pandan boba"),
        e("Creme brulee", "torched sugar", "burnt caramel", "custard crust", "caramelized top", "dessert torch", "spun sugar", "bruleed cream"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-14-cooked-baked-together",
    promptText: "Name a dish we've cooked or baked together.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Fried Rice", "egg fried rice", "chicken fried rice", "shrimp fried rice", "pork fried rice", "chinese fried rice", "wok fried rice", "leftover fried rice", "homemade fried rice"),
        e("Steak Dinner", "steak", "ribeye steak", "pan seared steak", "butter basted steak", "striploin steak", "filet mignon", "sirloin steak", "steak night"),
        e("Grilled Cheese", "grilled cheese sandwich", "cheese toastie", "melted cheese sandwich", "toasted cheese", "pan fried cheese sandwich", "butter grilled cheese", "cheddar melt"),
        e("Dumplings", "gyoza", "potstickers", "jiaozi", "pork dumplings", "homemade dumplings", "folded dumplings", "pan fried dumplings", "boiled dumplings", "mandus"),
      ],
      tooClever: [
        e("Homemade Ramen", "ramen", "upgraded instant ramen", "diy ramen", "tonkotsu ramen", "shoyu ramen", "miso ramen", "ramen bowls", "noodle soup bowl"),
        e("Garlic Bread", "cheesy garlic bread", "garlic baguette", "garlic toast", "homemade garlic bread", "garlic butter bread", "roasted garlic bread", "italian garlic loaf"),
        e("Stir-Fry", "veggie stir fry", "chicken stir fry", "beef stir fry", "noodle stir fry", "wok stir fry", "soy sauce stir fry", "weeknight stir fry", "pan stir fry"),
        e("Cheesecake", "baked cheesecake", "new york cheesecake", "no bake cheesecake", "homemade cheesecake", "cream cheese cake", "strawberry cheesecake", "mini cheesecake"),
        e("Mashed Potatoes", "garlic mashed potatoes", "whipped potatoes", "creamy mash", "butter mash", "potato puree", "loaded mashed potatoes", "homemade mash"),
      ],
      schooler: [
        e("Pasta Carbonara", "carbonara", "spaghetti carbonara", "guanciale pasta", "bacon carbonara", "egg yolk pasta", "roman carbonara", "pancetta pasta"),
        e("Chicken Alfredo", "alfredo pasta", "fettuccine alfredo", "creamy alfredo", "parmesan cream pasta", "white sauce pasta", "garlic alfredo", "chicken fettuccine"),
        e("Lasagna", "baked lasagna", "meat lasagna", "beef lasagna", "lasagne", "layered pasta bake", "ricotta lasagna", "cheesy lasagna"),
        e("Japanese Curry", "katsu curry", "curry rice", "kare raisu", "golden curry", "vermont curry", "chicken curry rice", "beef curry rice", "curry"),
        e("Homemade Burgers", "burger night", "smash burgers", "cheeseburgers", "diy burgers", "beef burgers", "patty melts", "backyard burgers"),
        e("Roast Chicken", "whole roasted chicken", "herb roast chicken", "oven roasted chicken", "sunday chicken", "garlic lemon chicken", "crispy skin chicken", "baked chicken"),
      ],
      rare: [
        e("Tteokbokki", "spicy rice cakes", "korean rice cakes", "rabokki", "rose tteokbokki", "cheese tteokbokki", "topokki", "dukbokki"),
        e("Bao Buns", "steamed buns", "char siu bao", "gua bao", "fluffy steamed bao", "pork belly buns", "chinese steamed buns", "homemade bao"),
        e("Tiramisu", "homemade tiramisu", "ladyfinger dessert", "espresso tiramisu", "mascarpone cake", "coffee layer cake", "no bake tiramisu", "italian coffee dessert"),
      ],
      deepCut: [
        e("Spam Musubi", "musubi", "hawaiian spam sushi", "grilled spam rice", "nori spam block", "teriyaki spam rice", "spam onigiri", "spam snack wrap"),
        e("Scallion Pancakes", "green onion pancakes", "cong you bing", "flaky chinese pancake", "spring onion flatbread", "layers scallion bread", "pan fried scallion", "crispy onion pancake"),
        e("Shakshuka", "poached eggs in tomato", "spicy tomato eggs", "skillet eggs tomato", "north african eggs", "baked tomato eggs", "pepper tomato skillet", "breakfast shakshuka"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-15-frequent-restaurant",
    promptText: "Name a restaurant that we frequent.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Gyubee Japanese Grill", "gyubee", "gyubee kbbq", "gyubee bbq", "gyubee markham", "gyubee scarborough", "gyubee ayce", "gyubee japanese bbq"),
        e("Daldongnae Korean BBQ", "daldongnae", "daldongnae kbbq", "ddn", "daldongnae markham", "daldongnae north york", "daldongnae downtown", "daldongnae bbq"),
        e("McDonald's", "mcds", "mickey ds", "mcdees", "golden arches", "macdonnalds", "mcdo", "big mac spot"),
        e("Costco Food Court", "costco", "costco pizza", "costco hot dog", "costco cafe", "costco cafeteria", "costco markham", "costco scarborough"),
        e("Tim Hortons", "tims", "timmies", "timmy hos", "double double spot", "tim horts"),
        e("Sansotei Ramen", "sansotei", "sansotei markham", "sansotei downtown", "sansotei scarborough", "sansotei tonkotsu", "sansotei noodle", "sansotei toronto"),
        e("Kinton Ramen", "kinton", "kinton markham", "kinton downtown", "kinton scarborough", "kinton north york", "kinton toronto", "kinton bowl"),
      ],
      tooClever: [
        e("Jollibee", "jollibee scarborough", "jollibee markham", "jollibee kennedy", "chickenjoy", "jollybee", "jollibees", "jollibee toronto"),
        e("Popeyes", "popeyes louisiana kitchen", "popeyes chicken", "popeyes fried chicken", "popeyes sandwich", "popeyes scarborough", "popeyes markham"),
        e("Wendy's", "wendys burgers", "baconator spot", "frosty place", "wendys drive thru", "wendys canada", "square patty burgers"),
      ],
      schooler: [
        e("Korean Grill House", "kgh", "korean grill", "kgh scarborough", "kgh markham", "kgh downtown", "kgh north york", "kgh ayce"),
        e("Hokkaido Ramen Santouka", "santouka", "santouka ramen", "hokkaido santouka", "santouka dundas", "santouka yonge", "santouka markham", "santouka toronto"),
        e("Ramen Isshin", "isshin", "isshin ramen", "ramen isshin college", "ramen isshin queen", "isshin markham", "isshin toronto", "isshin spicy miso"),
        e("Ajisen Ramen", "ajisen", "ajisen markham", "ajisen scarborough", "ajisen pmall", "ajisen downtown", "ajisen pacific mall", "ajisen toronto"),
        e("Perfect Chinese Restaurant", "perfect chinese", "perfect restaurant", "perfect brimley", "perfect scarborough", "perfect dim sum", "perfect late night", "perfect cantonese"),
      ],
      rare: [
        e("Big Way Hot Pot", "big way", "big way malatang", "bigway markham", "big way scarborough", "big way bowl", "build your own hotpot", "malatang weigh bowl"),
        e("Daimaru Shabu Shabu", "daimaru", "daimaru sukiyaki", "daimaru hot pot", "daimaru markham", "daimaru scarborough", "daimaru fmp", "daimaru shabu"),
        e("August 8", "aug 8", "august eight", "august 8 markham", "august 8 sushi", "august 8 dim sum", "august 8 downtown", "august 8 ayce"),
        e("Magic Noodle", "magic noodle markham", "magic noodle scarborough", "magic noodle finch", "magic noodle 24 hour", "hand pulled magic noodle", "magic noodles", "mian bao magic"),
        e("Yunshang Rice Noodle", "yunshang", "yunshang crossing bridge", "yunshang scarborough", "yunshang markham", "yunshang downtown", "crossing bridge noodles", "yunshang claypot"),
        e("Hey Noodles", "hey noodles markham", "hey noodles scarborough", "hey noodles chongqing", "hey noodles fmp", "hey noodles pmall", "xiao mian hey"),
      ],
      deepCut: [
        e("First Markham Place Food Court", "fmp food court", "first markham place", "fmp", "first markham", "fmp plaza", "fmp stalls", "fmp cash only"),
        e("Pacific Mall Food Court", "pmall food court", "pacific mall", "pmall", "pac mall", "pmall upstairs", "tai gu plaza", "pmall snacks"),
        e("Brown Donkatsu", "brown donkatsu markham", "brown donkatsu north york", "brown donkatsu finch", "brown katsu", "donkatsu brown", "brown pork cutlet", "korean donkatsu markham"),
        e("Ramen Raijin", "raijin", "raijin ramen", "ramen raijin gerard", "raijin gerrard", "raijin toronto", "raijin downtown", "raijin tonkotsu"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-16-drink-order",
    promptText: "Name a drink order I get often.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Iced Coffee", "regular iced coffee", "cold coffee", "iced drip coffee", "tims iced coffee", "mcdonalds iced coffee", "iced joe", "chilled coffee"),
        e("Matcha Latte", "iced matcha latte", "hot matcha latte", "matcha milk", "green tea latte", "starbucks matcha", "ceremonial matcha latte", "matcha oat latte"),
        e("Brown Sugar Boba", "brown sugar pearl milk", "tiger sugar milk", "brown sugar fresh milk", "boba fresh milk", "brown sugar bbt", "dirty milk boba", "brown sugar latte"),
        e("Hot Chocolate", "hot cocoa", "cocoa", "steamed chocolate milk", "swiss miss", "iced hot chocolate", "dark hot chocolate", "peppermint hot chocolate"),
        e("Lemonade", "fresh lemonade", "iced lemonade", "pink lemonade", "mint lemonade", "strawberry lemonade", "classic lemonade", "lemon water sweet"),
        e("Ice Water", "water", "tap water", "cold water", "sparkling water", "bottled water", "still water", "hydro homie water"),
      ],
      tooClever: [
        e("Iced Latte", "iced cafe latte", "cold latte", "iced oat latte", "iced vanilla bean latte", "espresso milk iced", "chilled latte", "latte on ice"),
        e("Cold Brew", "cold brew coffee", "nitro cold brew", "vanilla sweet cream cold brew", "cold brew oat", "cb coffee", "steeped cold coffee", "starbucks cold brew"),
        e("Cappuccino", "cap", "dry cappuccino", "wet cappuccino", "foam espresso", "hot cappuccino", "italian cappuccino", "oat cappuccino"),
        e("Green Tea", "hot green tea", "sencha", "iced green tea", "unsweetened green tea", "japanese green tea", "restaurant green tea", "loose leaf green tea"),
        e("Espresso", "double espresso", "espresso shot", "doppio", "single shot", "ristretto", "pull of espresso", "straight espresso"),
        e("Earl Grey Tea", "earl grey", "bergamot tea", "hot earl grey", "iced earl grey", "twinings earl grey", "earl grey bag", "black bergamot tea"),
      ],
      schooler: [
        e("Taro Milk Tea", "taro boba", "taro bubble tea", "purple milk tea", "real taro milk", "taro slush", "taro latte", "taro pearl tea"),
        e("Jasmine Milk Tea", "jasmine green milk tea", "green milk tea", "jasmine boba", "floral milk tea", "jasmine bbt", "jasmine cream tea", "chatime jasmine"),
        e("Roasted Oolong Milk Tea", "oolong milk tea", "da hong pao milk tea", "tie guan yin milk tea", "roasted oolong boba", "oolong bbt", "high mountain milk tea", "toasty oolong"),
        e("Hong Kong Milk Tea", "hk milk tea", "silk stocking milk tea", "pantyhose milk tea", "cha chaan teng milk tea", "evaporated milk tea", "nai cha", "lan fong yuen style"),
        e("Thai Iced Tea", "thai milk tea", "cha yen", "orange thai tea", "thai boba", "condensed milk thai tea", "thai iced milk tea", "sweet thai tea"),
        e("Strawberry Matcha Latte", "strawberry matcha", "berry matcha", "pink and green latte", "strawberry puree matcha", "iced strawberry matcha", "layered matcha", "ichigo matcha"),
        e("Hojicha Latte", "hojicha", "roasted green tea latte", "iced hojicha", "roasted hojicha", "houjicha latte", "toasted green tea milk", "hojicha oat latte"),
        e("Mango Smoothie", "mango slush", "real fruit mango", "mango diamond slush", "mango shake", "mango boba slush", "fresh mango drink", "mango coco"),
        e("Peach Green Tea", "iced peach tea", "peach oolong", "peach fruit tea", "peach boba tea", "peach refresher", "sweet peach tea", "peach green bbt"),
        e("Passionfruit Green Tea", "passionfruit tea", "passionfruit double", "qq passionfruit", "coco passionfruit", "passionfruit jasmine", "passionfruit coconut jelly", "tropical green tea"),
        e("Chardonnay", "glass of chardonnay", "oaked chardonnay", "unoaked chardonnay", "buttery white wine", "niagara chardonnay", "chard", "dry white chardonnay"),
        e("Icewine", "vidal icewine", "cabernet franc icewine", "niagara icewine", "dessert wine", "inniskillin icewine", "sweet frozen grape wine", "canadian icewine"),
        e("Rosé", "rose wine", "glass of rose", "pink wine", "dry rose", "provence rose", "sparkling rose", "summer rose"),
      ],
      rare: [
        e("Yuzu Honey Tea", "yuja cha", "korean citron tea", "citron honey tea", "yuzu tea", "iced yuzu ade", "honey yuzu", "citrus honey tea"),
        e("Honey Lemon Water", "warm lemon honey", "honey lemon tea", "iced lemon honey", "lemongrass honey", "manuka lemon water", "soothing lemon honey", "hot lemon water"),
        e("Pinot Noir", "glass of pinot", "light red wine", "burgundy pinot", "niagara pinot noir", "fruity red wine", "pinot", "chilled pinot noir"),
        e("Riesling", "dry riesling", "off dry riesling", "german riesling", "niagara riesling", "crisp white wine", "sweet riesling", "riesling glass"),
      ],
      deepCut: [
        e("Chai Latte", "iced chai latte", "spiced chai", "masala chai latte", "chai tea latte", "hot chai", "dirty chai", "starbucks chai"),
        e("Genmaicha", "brown rice green tea", "popcorn tea", "toasted rice tea", "japanese genmaicha", "roasted rice green", "genmai tea", "nutty green tea"),
        e("Chrysanthemum Tea", "yeo chrysanthemum", "vita chrysanthemum", "ju hua cha", "floral yellow tea", "dim sum chrysanthemum", "sweet flower tea", "cooled chrysanthemum"),
        e("Moscato", "moscato dasti", "pink moscato", "sweet fizzy wine", "dessert sparkling", "peach moscato", "low abv sweet wine", "italian moscato"),
        e("Prosecco", "glass of prosecco", "brut prosecco", "italian bubbly", "sparkling prosecco", "champagne alternative", "frizzante", "brunch bubbles"),
        e("Soju", "chamisul", "jinro", "flavored soju", "peach soju", "green grape soju", "yogurt soju", "korean rice spirit"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-17-favorite-snack",
    promptText: "Name a snack we love snacking on.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Shrimp Chips", "calbee shrimp chips", "nongshim shrimp crackers", "prawn crackers", "keropok", "saeukkang", "garlic shrimp chips", "spicy shrimp chips", "asian shrimp chips"),
        e("Potato Chips", "lays", "classic chips", "salted chips", "kettle potato chips", "sea salt chips", "regular chips", "crispy potato chips"),
        e("Popcorn", "movie popcorn", "butter popcorn", "smartfood", "white cheddar popcorn", "kettle corn", "caramel corn", "popped corn"),
        e("Pretzels", "mini pretzels", "salty pretzels", "pretzel twists", "pretzel sticks", "snyders pretzels", "soft pretzel", "rold gold"),
        e("Goldfish Crackers", "goldfish", "cheddar goldfish", "flavor blasted goldfish", "fish crackers", "pepperidge farm goldfish", "orange fish snacks", "cheese goldfish"),
        e("Nachos and Salsa", "chips and salsa", "nacho chips", "loaded nachos", "tostitos salsa", "restaurant tortilla salsa", "cheese nachos", "salsa dip"),
        e("Beef Jerky", "jerky", "teriyaki jerky", "jack links", "kirkland steak strips", "pepper jerky", "dried beef", "asian beef jerky"),
        e("Oreos", "oreo cookies", "double stuf oreos", "golden oreos", "chocolate sandwich cookies", "oreo thins", "dunked oreos", "oreo pack"),
      ],
      tooClever: [
        e("Doritos", "nacho cheese doritos", "cool ranch doritos", "sweet chili heat", "zesty cheese doritos", "triangle chips", "dorito bag", "spicy nacho doritos"),
        e("Cheetos", "flaming hot cheetos", "hot cheetos", "cheeto puffs", "crunchy cheetos", "jalapeno cheetos", "cheese puffs", "cheesy puffs"),
        e("Pringles", "sour cream pringles", "pringles can", "original pringles", "stacked chips", "tube chips", "pizza pringles", "cheddar pringles"),
        e("Ketchup Chips", "lays ketchup", "canadian ketchup chips", "red dust chips", "old dutch ketchup", "tomato chips", "tangy ketchup chips", "red chips"),
        e("All Dressed Chips", "ruffles all dressed", "all dressed", "canadian classic chips", "dressed all over", "everything chips", "all season chips", "ridged all dressed"),
        e("Pocky", "chocolate pocky", "strawberry pocky", "matcha pocky", "cookies and cream pocky", "almond crush pocky", "glico pocky", "biscuit sticks"),
        e("Tortilla Chips and Guac", "chips and guac", "guacamole dip", "avocado dip", "tostitos guac", "salty corn chips", "guac snack", "lime tortilla guac"),
        e("Cheese and Crackers", "charcuterie snack", "cheddar crackers", "brie and crackers", "babybel", "cheese cubes", "lunchables style", "cheese board"),
      ],
      schooler: [
        e("Honey Butter Chips", "haitai honey butter", "korean honey butter", "sweet butter chips", "honey potato chips", "hbc", "honey butter crisps", "sweet salty potato"),
        e("Turtle Chips", "orion turtle chips", "corn soup turtle chips", "choco churro turtle", "four layer chips", "kobuk chip", "korean turtle snacks", "crispy layer chips"),
        e("Roasted Seaweed Snacks", "gim", "nori snacks", "kirkland seaweed", "korean seaweed sheets", "crispy seaweed", "teriyaki seaweed", "wasabi seaweed"),
        e("Hi-Chew", "japanese fruit chew", "hi chew candy", "chewy fruit candy", "morinaga hi chew", "mango hi chew", "grape hi chew", "strawberry hi chew"),
        e("Pepero", "lotte pepero", "almond pepero", "korean pocky", "white cookie pepero", "pepero sticks", "choco pepero", "crunchy pepero"),
        e("Takis", "takis fuego", "rolled tortilla chips", "spicy purple bag", "chili lime takis", "blue heat takis", "hot rolled chips", "taki chips"),
        e("Miss Vickie's", "jalapeno kettle chips", "salt and vinegar vickies", "spicy dill vickies", "sea salt malt", "kettle cooked vickies", "vickies bag", "costco kettle chips"),
        e("Cheez-Its", "toasted cheese squares", "white cheddar cheezits", "baked cheese crackers", "square cheese crackers", "extra toasty cheezit", "orange square crackers"),
        e("Pita Chips and Hummus", "hummus and pita", "stacys pita chips", "garlic hummus", "roasted red pepper hummus", "veggies and hummus", "chickpea dip", "crunchy pita"),
        e("Dried Mango", "kirkland dried mango", "philippine mango", "7d dried mango", "chili mango", "chewy mango slices", "sweet dried mango", "mango strips"),
        e("Ritz Crackers", "ritz", "butter crackers", "ritz bits", "cheese ritz", "round buttery crackers", "salted crackers", "crackers stack"),
      ],
      rare: [
        e("White Rabbit Candy", "white rabbit", "milk candy", "edible paper candy", "chinese milk taffy", "da bai tu", "chewy rice paper candy", "creamy white candy"),
        e("Hong Kong Egg Rolls", "egg roll biscuits", "phoenix egg rolls", "flaky egg roll tin", "butter egg rolls", "wafer egg tubes", "lunar new year tin", "crispy crepe rolls"),
        e("Taiwanese Pineapple Cake", "pineapple cake", "feng li su", "pineapple shortcake", "sunnyhills cake", "chiate pineapple", "taiwan pastry box", "pineapple jam cookie"),
        e("Wasabi Peas", "roasted wasabi peas", "spicy green peas", "crunchy green peas", "horseradish peas", "coated peas", "japanese wasabi snack", "hapi peas", "peas"),
        e("Lychee Jelly", "fruit jelly cups", "nata de coco jelly", "cocon jelly", "konjac jelly", "mini jelly cups", "grape jelly pouch", "chilled jelly snack"),
      ],
      deepCut: [
        e("Honey Butter Almonds", "hbaf almonds", "toms farm almonds", "wasabi almonds", "corn almonds", "korean flavored almonds", "tiramisu almonds", "garlic bread almonds"),
        e("Crispy Salmon Skin", "irvins salted egg", "salted egg fish skin", "fish skin chips", "singapore fish skin", "crunchy fish crisps", "golden duck skin", "salted egg crisps"),
        e("Jagabee Potato Sticks", "jagabee", "calbee potato sticks", "box fries snack", "salted potato straws", "soy butter sticks", "crispy stick fries", "japanese fry snack"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-18-expensive-meal",
    promptText: "Name an expensive meal we’ve had together.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Michelin Star Tasting Menu", "michelin star", "michelin dinner", "tasting menu", "multi course tasting", "chef tasting menu", "prix fixe luxury", "starred restaurant", "winterlicious", "summerlicious"),
        e("Seafood Tower", "raw bar tower", "tiered seafood", "oyster crab tower", "chilled seafood platter", "grand seafood tower", "shellfish tower", "luxury raw bar"),
        e("Fine Dining Experience", "fancy restaurant", "upscale dining", "luxury meal", "white tablecloth dinner", "degustation", "splurge restaurant", "bougie dinner"),
      ],
      tooClever: [
        e("Birthday Dinner", "birthday splurge", "birthday feast", "celebratory birthday meal", "birthday restaurant", "bday fancy dinner", "birthday tasting", "big birthday bill"),
      ],
      schooler: [
        e("Miku Toronto", "miku", "miku aburi", "miku harbourfront", "miku bay street", "aburi oshi splurge", "miku sushi", "miku restaurant"),
        e("Peking Duck Feast", "peking duck", "beijing duck", "whole roast duck", "two course duck", "crispy duck pancakes", "duck banquet", "chinese banquet duck"),
        e("Teppanyaki", "hibachi dinner", "benihana", "iron griddle show", "chef table grill", "japanese steakhouse show", "tepanyaki course", "fire onion volcano"),
        e("Afternoon Tea", "high tea", "hotel tea tower", "fairmont tea", "royal york tea", "scones and sandwiches", "three tier tea", "ritz afternoon tea"),
      ],
      rare: [
        e("Peller Estates Winery", "peller estates", "peller winery restaurant", "niagara on the lake dinner", "10below icewine lounge", "peller tasting", "peller dinner", "peller barrel cellar"),
        e("Brazilian Steakhouse", "churrascaria", "rodizio", "copacabana", "fogo de chao", "touro", "sword meat buffet", "all you can eat steak", "brazilian ayce", "brazilian all you can eat"),
        e("Premium KBBQ Course", "hanwoo", "galbi feast", "wagyu kbbq", "takja bbq", "upscale korean bbq", "butcher table kbbq", "charcoal wagyu bbq"),
      ],
      deepCut: [
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-19-refused-food",
    promptText: "Name a food I refuse to eat or always pick off my plate.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Cilantro", "coriander", "coriander leaves", "fresh cilantro", "chinese parsley", "soapy herb", "cilantro garnish", "dhania"),
        e("Mushrooms", "button mushrooms", "cremini mushrooms", "portobello", "mushroom slices", "sauteed mushrooms", "pizza mushrooms", "fungus"),
        e("Tomatoes", "raw tomatoes", "sliced tomatoes", "cherry tomatoes", "diced tomatoes", "tomato wedges", "burger tomatoes", "roma tomatoes"),
        e("Raw Onions", "onions", "red onions", "white onions", "diced onions", "onion slices", "sliced onion", "raw red onion"),
        e("Olives", "black olives", "green olives", "kalamata olives", "olive slices", "pizza olives", "greek olives", "pitted olives"),
        e("Bell Peppers", "green peppers", "red bell pepper", "yellow peppers", "sweet peppers", "capsicum", "sliced bell peppers", "roasted peppers"),
        e("Broccoli", "steamed broccoli", "broccoli florets", "boiled broccoli", "raw broccoli", "green trees", "broccoli stalks", "roasted broccoli"),
        e("Eggplant", "aubergine", "chinese eggplant", "grilled eggplant", "fried eggplant", "brinjal", "japanese eggplant", "mushy eggplant"),
        e("Celery", "celery sticks", "raw celery", "diced celery", "celery stalks", "ants on a log", "stringy celery", "soup celery"),
      ],
      tooClever: [
        e("Cauliflower", "steamed cauliflower", "cauliflower rice", "roasted cauliflower", "white broccoli", "cauli florets", "baked cauliflower", "raw cauliflower"),
        e("Brussels Sprouts", "brussel sprouts", "mini cabbages", "roasted sprouts", "boiled sprouts", "bitter sprouts", "sprout halves", "shaved brussels"),
        e("Asparagus", "grilled asparagus", "asparagus spears", "steamed asparagus", "roasted asparagus", "green spears", "woody asparagus", "garlic asparagus"),
        e("Peas", "green peas", "frozen peas", "sweet peas", "fried rice peas", "canned peas", "mushy peas", "snow peas"),
        e("Anchovies", "pizza anchovies", "salted anchovies", "canned anchovies", "anchovy fillets", "tiny salty fish", "caesar anchovies", "oily anchovies"),
        e("Blue Cheese", "bleu cheese", "gorgonzola", "roquefort", "stilton", "moldy cheese", "stinky cheese", "crumbled blue"),
        e("Pineapple on Pizza", "hawaiian pizza", "warm pineapple", "pizza pineapple", "baked pineapple", "ham and pineapple", "sweet pizza topping", "pineapple chunks"),
      ],
      schooler: [
        e("Beets", "beetroot", "pickled beets", "roasted beets", "red beets", "beet salad", "earthy beets", "sliced beets"),
        e("Artichokes", "artichoke hearts", "marinated artichokes", "pizza artichokes", "canned artichokes", "spinach artichoke", "grilled artichoke", "choke hearts"),
        e("Bitter Melon", "bitter gourd", "ku gua", "ampalaya", "karela", "cantonese bitter melon", "green bumpy gourd", "stir fry bitter melon"),
        e("Durian", "king of fruits", "smelly fruit", "musang king", "stinky durian", "durian flesh", "fresh durian", "durian pastry"),
        e("Liver", "beef liver", "chicken liver", "liver and onions", "pork liver", "liver pate", "organ meat", "irony liver"),
        e("Tripe", "beef tripe", "honeycomb tripe", "dim sum tripe", "pho tripe", "stomach lining", "chewy tripe", "ngau pak yip"),
        e("Chicken Feet", "phoenix claws", "dim sum feet", "braised chicken feet", "fung jau", "spicy chicken feet", "gelatinous feet", "poultry feet"),
      ],
      rare: [
        e("Stinky Tofu", "chou doufu", "fermented tofu", "fried stinky tofu", "night market tofu", "smelly tofu", "taiwanese stinky", "pungent tofu"),
        e("Century Egg", "thousand year egg", "preserved egg", "pidan", "black egg", "congee egg", "hundred year egg", "green yolk egg"),
        e("Beef Tendon", "tendon", "pho tendon", "braised tendon", "ngau gan", "rubbery tendon", "jelly tendon", "chewy tendon"),
        e("Pork Blood", "duck blood", "blood cake", "blood tofu", "coagulated blood", "blood pudding", "hotpot blood", "black pudding"),
        e("Intestines", "pork intestines", "chitterlings", "chitlins", "gopchang", "daechang", "beef intestines", "grilled intestines"),
        e("Gizzards", "chicken gizzards", "fried gizzards", "turkey gizzards", "skewered gizzards", "chewy gizzards", "organ gizzards", "yakitori gizzard"),
        e("Sea Cucumber", "hoi sam", "trepang", "sea slug", "braised sea cucumber", "gelatinous sea", "banquet sea cucumber", "rubber sea cucumber"),
        e("Pickled Ginger", "gari", "pink sushi ginger", "sushi ginger", "sweet pickled ginger", "ginger slices sushi", "thin pink ginger", "beni shoga"),
      ],
      deepCut: [
        e("Bamboo Shoots", "canned bamboo", "ramen bamboo", "menma", "sliced bamboo", "crispy bamboo", "pickled bamboo", "bamboo strips"),
        e("Water Chestnuts", "crunchy chestnuts", "ma tai", "sliced water chestnut", "stir fry chestnut", "white crunchy discs", "cantonese chestnut", "tin water chestnut"),
        e("Lotus Root", "lian ou", "sliced lotus", "holey root", "crispy lotus", "soup lotus root", "pickled lotus", "braised lotus"),
        e("Star Anise", "whole star anise", "licorice spice", "ba jiao", "pho spice", "brown star pod", "anise pod", "braise star spice"),
        e("Kale", "curly kale", "lacinato kale", "dinosaur kale", "tough kale", "raw kale salad", "kale chips", "bitter greens"),
        e("Raw Ginger Slices", "ginger pieces", "ginger chunk", "whole ginger slice", "soup ginger", "julienned ginger", "stir fry ginger", "spicy root piece"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-20-shared-dessert",
    promptText: "Name a dessert or sweet treat we've shared.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Bingsu", "korean shaved ice", "patbingsu", "milk snow", "mango bingsu", "injeolmi bingsu", "the cups bingsu", "snowday bingsu", "shaved milk ice"),
        e("Ice Cream", "scoop ice cream", "cone ice cream", "tub ice cream", "haagen dazs", "ben and jerrys", "pint ice cream", "waffle cone scoop"),
        e("Matcha Ice Cream", "matcha soft serve", "green tea ice cream", "tsujiri soft serve", "matcha parfait", "hojicha swirl", "matcha cone", "green tea gelato"),
        e("Cheesecake", "new york cheesecake", "strawberry cheesecake", "cheesecake factory", "cream cheese slice", "graham crust cake", "blueberry cheesecake", "oreo cheesecake"),
        e("Brownies", "fudge brownie", "chocolate brownie", "walnut brownie", "warm brownie", "brownie a la mode", "double choc brownie", "gooey square"),
        e("Chocolate Chip Cookies", "crumbl cookies", "warm cookie", "choc chip cookie", "fresh baked cookies", "soft cookies", "bakery cookie", "subway cookie"),
        e("Tiramisu", "espresso tiramisu", "italian tiramisu", "matcha tiramisu", "mascarpone dessert", "ladyfinger slice", "coffee cake slice", "cocoa tiramisu"),
        e("Crème Brûlée", "caramelized custard", "torched dessert", "vanilla brulee", "burnt sugar custard", "french ramekin", "cracked sugar top", "burnt cream dessert"),
        e("Gelato", "italian gelato", "pistachio gelato", "stracciatella gelato", "scoop gelato", "gelato cup", "hazelnut gelato", "artisan gelato"),
        e("Donuts", "doughnuts", "krispy kreme", "timbits", "glazed donut", "boston cream", "jelly donut", "bakery donuts"),
      ],
      tooClever: [
        e("Frozen Yogurt", "froyo", "menchies", "pinkberry", "yogurtland", "swirl froyo", "topping cup yogurt", "tart froyo"),
        e("Soft Serve", "dairy queen cone", "dq blizzard", "twisted cone", "vanilla soft serve", "mcdonalds cone", "dipped cone", "swirl cone"),
        e("Milkshake", "oreo shake", "chocolate milkshake", "strawberry shake", "vanilla shake", "malt shake", "diner shake", "thick shake"),
        e("Cupcakes", "frosted cupcake", "red velvet cupcake", "vanilla cupcake", "bakery cupcake", "sprinkle cupcake", "chocolate cupcake", "mini cupcake"),
        e("Cinnamon Roll", "cinnabon", "glazed cinnamon bun", "cream cheese bun", "warm cinnamon roll", "mall cinnamon bun", "swirl pastry", "sticky bun"),
        e("Churros", "cinnamon churros", "chocolate dip churro", "fair churro", "spanish churro", "fried dough stick", "sugar churro", "costco churro"),
      ],
      schooler: [
        e("Taiyaki", "fish waffle", "somisomi", "red bean taiyaki", "custard taiyaki", "ice cream taiyaki", "nutella taiyaki", "japanese fish pastry"),
        e("Japanese Cheesecake", "uncle tetsu", "jiggly cheesecake", "fluffy cheesecake", "cotton cheesecake", "japanese souffle cake", "soft round cheesecake", "wobbly cheesecake"),
        e("Egg Tart", "dan tat", "hk egg tart", "portuguese egg tart", "pastel de nata", "custard tart", "flaky egg tart", "dim sum egg tart"),
        e("Mango Sago", "mango pomelo sago", "yeung ji gam lo", "hong kong mango soup", "mango tapioca", "honeymoon mango sago", "coconut mango bowl", "chilled mango dessert"),
        e("Mochi", "mochi ice cream", "sweet mochi", "red bean mochi", "mango mochi", "matcha mochi", "peanut mochi", "chewy rice treat", "mochi donut"),
        e("Cream Puffs", "beard papas", "choux puff", "vanilla cream puff", "matcha cream puff", "custard filled puff", "crispy puff pastry", "choux bun"),
        e("Basque Burnt Cheesecake", "basque cheesecake", "burnt cheesecake", "san sebastian slice", "caramelized top cake", "crustless cake", "spanish burnt cake", "soft center basque"),
        e("Strawberry Shortcake", "japanese shortcake", "whipped cream cake", "sponge strawberry cake", "fresh berry cake", "asian bakery cake", "birthday shortcake", "light cream slice"),
        e("Crêpes", "nutella crepe", "strawberry banana crepe", "harajuku crepe", "sweet crepe cone", "french thin pancake", "whipped cream crepe", "rolled sweet pancake"),
        e("Hong Kong Egg Waffle", "bubble waffle", "gai daan jai", "eggette", "puff waffle", "puffle", "crispy ball waffle", "street egg waffle"),
        e("Tanghulu", "candied fruit skewer", "sugar coated strawberry", "hawthorn skewer", "glass candy fruit", "crunchy glaze berry", "chinese sugar skewer", "shiny fruit stick"),
        e("Melona Bar", "melona", "honeydew ice bar", "korean melon popsicle", "mango melona", "strawberry melona", "banana melona", "green milk popsicle"),
      ],
      rare: [
        e("Macarons", "french macarons", "laduree macarons", "almond macarons", "box of macarons", "pastel macarons", "pistachio macaron", "daan go macarons"),
        e("Dango", "mitarashi dango", "hanami dango", "sweet soy skewer", "pink white green", "rice dumpling stick", "japanese mochi stick", "grilled dango"),
        e("Panna Cotta", "italian milk pudding", "vanilla panna cotta", "berry coulis pudding", "cooked cream", "silky gelatin cup", "matcha panna cotta", "espresso panna cotta"),
        e("Affogato", "espresso over gelato", "coffee ice cream", "drowned gelato", "italian coffee sweet", "vanilla shot dessert", "cafe affogato", "espresso scoop"),
        e("Roll Cake", "swiss roll", "hokkaido roll cake", "matcha roll", "strawberry cream roll", "sponge jelly roll", "asian bakery roll", "spiral cream cake"),
        e("Chocolate-Covered Strawberries", "dipped strawberries", "tuxedo strawberries", "valentines berries", "choc dipped fruit", "fondue strawberries", "dark choc berries", "romantic berries"),
      ],
      deepCut: [
        e("Strawberry Daifuku", "ichigo daifuku", "mochi berry", "red bean berry mochi", "fresh fruit mochi", "cream daifuku", "whole berry mochi", "japanese berry sweet", "daifuku"),
        e("Tofu Pudding", "douhua", "tofu fa", "tau foo fah", "sweet silky tofu", "ginger syrup tofu", "warm tofu dessert", "cantonese tofu bowl"),
        e("Black Sesame Soup", "ji ma wu", "warm sesame paste", "black sesame tong sui", "sweet nutty soup", "cantonese black soup", "ground sesame bowl", "toasted sesame sweet"),
        e("Red Bean Soup", "hong dou tang", "azuki sweet soup", "warm red bean", "tangerine peel bean", "cantonese bean dessert", "red bean sago", "lotus seed red bean"),
        e("Grass Jelly Dessert", "meet fresh", "xian cao", "herbal jelly bowl", "taro grass jelly", "boba grass jelly", "black jelly creamer", "cooling jelly sweet"),
        e("Pineapple Bun", "bolo bao", "sweet crust bun", "hk bakery bun", "sugar top bread", "crisp top milk bun", "melon pan cousin", "chinese sweet bun"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-21-breakfast-brunch",
    promptText: "Name a breakfast or brunch item we've had together.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Pancakes", "buttermilk pancakes", "stack of pancakes", "blueberry pancakes", "ihop pancakes", "fluffy hotcakes", "maple pancakes", "chocolate chip stack"),
        e("Waffles", "belgian waffle", "crispy waffles", "syrup waffles", "strawberry waffles", "eggo waffles", "classic waffle", "grid breakfast cake"),
        e("Scrambled Eggs", "soft scramble", "fluffy scrambled eggs", "cheesy eggs", "butter scramble", "scrambled egg plate", "diner scramble", "chive scrambled eggs"),
        e("Eggs Benedict", "benny", "classic benedict", "hollandaise eggs", "poached egg muffin", "canadian bacon benny", "brunch benny", "smoked ham benedict"),
        e("Omelette", "omelet", "western omelette", "cheese omelette", "mushroom omelet", "veggie omelette", "denver omelet", "folded egg omelet"),
        e("Bacon", "crispy bacon", "maple bacon", "strips of bacon", "smoked bacon", "thick cut bacon", "turkey bacon", "breakfast bacon"),
        e("Breakfast Sausage", "pork sausage links", "sausage patties", "maple links", "side sausages", "turkey sausage", "breakfast links", "banger links"),
        e("Hash Browns", "golden shredded spuds", "crispy potatoes", "shredded hashbrowns", "mcdonalds hash brown", "tims hash brown", "griddle potatoes", "potato patty"),
        e("Avocado Toast", "avo toast", "sourdough avo", "smashed avocado toast", "egg avo toast", "chili flake avo", "hipster toast", "poached avo toast"),
        e("Croissant", "butter croissant", "almond croissant", "chocolate croissant", "pain au chocolat", "flaky french pastry", "warm croissant", "bakery croissant"),
      ],
      tooClever: [
        e("Breakfast Sandwich", "egg mcmuffin", "sausage mcmuffin", "bec", "bacon egg and cheese", "croissant sandwich", "sausage biscuit", "bagel belt"),
        e("Breakfast Burrito", "egg burrito", "wrap breakfast", "sausage burrito", "chorizo burrito", "brunch wrap", "tims farmers wrap", "morning burrito", "farmers wrap"),
        e("Bagel and Cream Cheese", "toasted bagel", "everything bagel", "sesame bagel", "plain cream cheese", "montreal bagel", "herb cream cheese", "tims bagel"),
        e("Smoked Salmon Bagel", "lox bagel", "lox and cream cheese", "capers salmon bagel", "nova lox", "salmon bagel plate", "red onion lox", "brunch lox"),
        e("Cinnamon Roll", "cinnamon bun", "morning bun", "frosted swirl", "bakery cinnamon roll", "warm sticky roll", "pecan roll", "sweet glaze bun"),
        e("Oatmeal", "porridge", "hot oats", "brown sugar oats", "maple oatmeal", "steel cut oats", "berry oatmeal", "warm cereal bowl"),
        e("Cereal", "bowl of cereal", "frosted flakes", "honey nut cheerios", "fruit loops", "cinnamon toast crunch", "milk and cereal", "cold breakfast box"),
      ],
      schooler: [
        e("Chicken and Waffles", "fried chicken waffle", "hot honey chicken", "southern brunch", "syrup chicken waffle", "buttermilk chicken", "savory sweet waffle", "maple fried chicken"),
        e("Steak and Eggs", "ribeye and eggs", "breakfast steak", "sirloin brunch", "diner steak eggs", "morning steak plate", "seared steak eggs", "protein brunch"),
        e("Acai Bowl", "acai berry bowl", "frozen acai", "superfood bowl", "peanut butter acai", "purple smoothie bowl", "granola acai", "brazilian berry bowl"),
        e("Fresh Fruit Bowl", "cora fruit plate", "melon and berries", "seasonal fruit cup", "fruit salad bowl", "pineapple berry plate", "sliced fruit side", "brunch fruit platter"),
        e("Home Fries", "breakfast potatoes", "cubed potatoes", "seasoned skillet spuds", "diner potatoes", "rosemary home fries", "pan fried potatoes", "onion home fries"),
        e("English Muffin", "toasted english muffin", "butter nook cranny", "jam english muffin", "bays english muffin", "split toasted round", "morning muffin bread", "crispy english round"),
        e("Toast and Jam", "buttered toast", "sourdough toast", "strawberry jam toast", "peanut butter toast", "marmalade toast", "multigrain toast", "classic diner toast"),
        e("Congee", "jook", "rice porridge", "pork century congee", "chicken congee", "fish congee", "morning rice soup", "cantonese porridge"),
        e("Har Gow", "shrimp dumplings", "crystal shrimp", "dim sum shrimp", "translucent dumpling", "steamed prawn pocket", "pleated shrimp", "bamboo shrimp"),
        e("Siu Mai", "shumai", "pork shrimp dumpling", "yellow wrapper dimsum", "open top dumpling", "roe topped dumpling", "steamed pork cup", "dim sum classic"),
        e("Cheong Fun", "rice noodle roll", "shrimp rice roll", "beef rice roll", "steamed silky roll", "sweet soy roll", "dim sum sheet roll", "youtiao rice roll"),
        e("Turnip Cake", "lo bak go", "radish cake", "pan fried turnip", "dim sum radish square", "crispy chinese cake", "xo turnip cake", "savory daikon cake"),
      ],
      rare: [
        e("Huevos Rancheros", "ranchero eggs", "mexican brunch", "tortilla salsa eggs", "black bean eggs", "spicy breakfast plate", "avocado rancheros", "fried tortilla egg"),
        e("Shakshuka", "baked tomato eggs", "skillet pepper eggs", "middle eastern brunch", "feta tomato skillet", "pita shakshuka", "mahas shakshuka", "spiced poached eggs"),
        e("Char Siu Bao", "bbq pork bun", "steamed pork bun", "baked pork bun", "sweet roast pork bao", "fluffy dim sum bun", "cantonese pork bun", "red pork bun"),
      ],
      deepCut: [
        e("Onigiri", "japanese rice ball", "salmon onigiri", "tuna mayo rice ball", "breakfast triangle", "nori rice grab", "konbini breakfast", "plum omusubi"),
        e("Eggs Royale", "salmon benedict", "smoked salmon benny", "fish eggs benedict", "luxury salmon brunch", "atlantic benny", "hollandaise salmon", "hemingway eggs", "smoked salmon eggs benedict", "eggs benedict with smoked salmon", "eggs benedict with salmon"),
        e("Soft-Boiled Eggs", "jammy eggs", "dippy eggs", "runny eggs soldiers", "6 minute egg", "egg cup spoon", "onsen tamago", "molten yolk egg"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-22-dish-made-before",
    promptText: "Name a dish that I’ve made before.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Scrambled Eggs", "eggs and toast", "morning eggs", "butter eggs", "fluffy scramble", "cheesy scramble", "pan scrambled eggs", "breakfast eggs"),
        e("Grilled Cheese", "melted cheese toast", "cheese sandwich", "butter toastie", "cheddar toastie", "crispy cheese bread", "pan fried cheddar", "diner grilled cheese"),
        e("Instant Ramen", "shin ramyun", "buldak noodles", "indomie", "packaged ramen", "upgraded ramen", "late night noodles", "cup noodles"),
        e("Fried Rice", "egg fried rice", "leftover rice fry", "soy fried rice", "chicken fried rice", "shrimp fried rice", "garlic fried rice", "spam fried rice"),
        e("Steak", "pan seared steak", "ribeye steak", "cast iron steak", "butter basted ribeye", "striploin", "garlic thyme steak", "sirloin dinner"),
        e("Chicken Stir-Fry", "teriyaki stir fry", "veggie chicken wok", "soy stir fry", "weeknight stir fry", "garlic chicken fry", "broccoli chicken pan", "asian chicken pan"),
      ],
      tooClever: [
        e("Bacon and Eggs", "sunny side bacon", "classic breakfast", "diner plate home", "crispy bacon eggs", "fried egg bacon", "morning fry up", "ham and eggs"),
        e("Chicken Noodle Soup", "homestyle soup", "sick day soup", "broth noodle soup", "carrot celery soup", "pot chicken soup", "comforting soup", "shredded chicken soup"),
        e("Baked Salmon", "pan seared salmon", "oven salmon", "garlic butter salmon", "lemon dill salmon", "air fryer salmon", "honey garlic salmon", "salmon fillet"),
      ],
      schooler: [
        e("Japanese Curry", "katsu curry", "golden curry blocks", "vermont curry", "carrot potato curry", "kare raisu", "thick brown curry", "curry over rice"),
        e("Kimchi Fried Rice", "kimchi bokkeumbap", "spicy kimchi rice", "spam kimchi fry", "fried egg kimchi", "gochujang rice fry", "korean leftover rice", "cheesy kimchi pan"),
        e("Tteokbokki", "spicy rice cakes", "cheesy rice cakes", "korean street pot", "fish cake stew", "gochujang tubes", "rabokki pot", "chewy spicy cakes"),
      ],
      rare: [
        e("Japchae", "korean glass noodles", "sweet potato noodles", "sesame veggie noodle", "chewy clear noodles", "beef japchae", "soy garlic noodles", "party glass noodles"),
        e("Udon Noodle Soup", "thick chewy noodles", "kake udon", "nabeyaki udon", "beef udon bowl", "dashi udon pot", "curry udon", "tempura udon"),
        e("Braised Pork Belly", "hong shao rou", "red braised pork", "soy caramel pork", "melt in mouth belly", "dongpo pork", "shanghainese pork", "glazed pork cubes"),
      ],
      deepCut: [
        e("Homemade Congee", "from scratch jook", "rice porridge pot", "chicken ginger congee", "preserved egg congee", "slow simmered rice", "sick day rice", "cantonese home jook"),
        e("Spam and Egg Rice", "fried spam bowl", "crispy spam rice", "sunny egg spam", "soy glaze spam", "comfort pantry bowl", "late night spam", "pan seared luncheon"),
        e("Avocado Egg Toast", "smashed avo poached", "runny egg avo toast", "sourdough avo egg", "everything seasoning avo", "chili oil avo toast", "brunch toast home", "crispy toast avo"),
        e("Pan-Fried Dumplings", "homemade potstickers", "frozen gyoza skirt", "crispy lace dumplings", "dumpling skirt pan", "steamed fried gyoza", "chili oil dumplings", "crispy bottom bites"),
        e("Wonton Noodle Soup", "hk wonton soup", "shrimp wonton bowl", "egg noodle wontons", "yellow chive soup", "cantonese wonton", "broth pork wonton", "thin skin dumplings"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-23-favorite-song",
    promptText: "Name a song that I love listening to.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Idol", "yoasobi idol", "oshi no ko op", "oshi no ko opening", "ai hoshino song", "idol yoasobi", "aidoru", "oshinoko op1", "oshi no ko theme", "yoasobi viral hit", "muteki no egao", "idoru yoasobi", "hoshino ai anthem", "anime of the year op", "starry eyes song"),
        e("Usseewa", "ado usseewa", "ussewa", "shut up song", "ado shut up", "ado debut song", "shut up ado", "ado anger song", "syudou ado", "haah usseewa", "usseewa viral", "ado signature song", "schoolgirl rebel song"),
        e("Kick Back", "kenshi yonezu kick back", "chainsaw man op", "chainsaw man opening", "csm op", "doryoku mirai a beautiful star", "yonezu kick back", "csm opening", "denji opening", "daiki tsuneta yonezu", "kickback chainsaw man", "power denji song", "kicking back csm", "happy luck konnichiwa"),
        e("Shinunoga E-Wa", "fujii kaze shinunoga ewa", "i would rather die", "fujii kaze viral song", "shinunoga", "rather die song", "fujii kaze ballad", "i would die for you fujii", "watashi no saigo wa", "kaze viral tiktok", "tiktok jpop ballad", "shinunoga piano"),
        e("Last Surprise", "persona 5 last surprise", "p5 last surprise", "p5r last surprise", "youll never see it coming", "never see it coming", "p5 battle theme", "you will never see it coming", "persona 5 battle song", "lyn last surprise", "phantom thieves battle", "p5 standard battle", "shoji meguro last surprise"),
        e("Beneath the Mask", "persona 5 beneath the mask", "p5 beneath the mask", "p5r beneath the mask", "p5 rainy theme", "leblanc theme", "where have you been", "persona 5 chill theme", "leblanc cafe song", "p5 night theme", "rainy day persona", "lyn beneath the mask", "tokyo rain p5", "where have you been been searching"),
        e("Specialz", "king gnu specialz", "jjk shibuya op", "jujutsu kaisen shibuya opening", "you are my special", "jjk op4", "specialz jjk", "youre my special", "shibuya incident op", "jujutsu kaisen op4", "king gnu jjk", "sukuna theme meme", "specialz opening", "yuji breakdown song"),
      ],
      tooClever: [
        e("Stay With Me", "mayonaka no door", "miki matsubara stay with me", "mayonaka no doa", "stay with me city pop", "matsubara stay with me", "mayonaka no door stay with me", "stay with me matsubara", "mayonaka city pop", "midnight door", "80s japanese ballad", "miki matsubara classic", "city pop tiktok hit", "door to midnight"),
        e("Unravel", "tk unravel", "tokyo ghoul op", "tokyo ghoul opening", "oshiete oshiete yo", "tk from ling tosite sigure unravel", "unravel acoustic", "tokyo ghoul theme", "kaneki song", "oshiete yo", "ling tosite sigure unravel", "sad anime piano", "ghoul opening", "unravel meme song"),
        e("Color Your Night", "persona 3 reload color your night", "p3r color your night", "p3r night theme", "color your night p3r", "midnight walks persona", "p3 reload night song", "p3r night song", "persona 3 evening theme", "i dont wanna be here p3r", "tatsumi port night", "lotus juice color your night", "azumi color your night", "p3 reload evening"),
        e("Rivers in the Desert", "persona 5 rivers in the desert", "p5 rivers in the desert", "p5r rivers in the desert", "shido boss theme", "heart beat for tin man", "rivers p5", "p5 shido theme", "persona 5 boss song", "desert river p5", "lyn rivers in the desert", "cruise ship boss theme", "p5 final boss song"),
        e("Life Will Change", "persona 5 life will change", "p5 life will change", "p5r life will change", "calling card theme", "heist theme p5", "its not a game", "p5 heist song", "persona 5 royal calling card", "steal your heart song", "infiltration theme p5", "lyn life will change", "phantom thief heist"),
        e("Sparkle", "radwimps sparkle", "your name sparkle", "kimi no na wa sparkle", "sparkle movie ver", "radwimps kimi no na wa", "kimi no na wa theme", "comet scene song", "taki mitsuha sparkle", "radwimps piano ballad", "your name climax song", "makoto shinkai sparkle", "unmei da toka"),
        e("Show", "ado show", "show ado", "usj halloween song ado", "ado usj song", "show universal studios japan", "ado show song", "usj zombie dance", "giga show ado", "rat tat tat ado", "universal japan ado", "show halloween ado", "ado banger"),
        e("Bohemian Rhapsody", "queen bohemian rhapsody", "mama just killed a man", "galileo figaro", "bohemian rhapsody karaoke", "queen classic karaoke", "scaramouche", "queen rock opera", "is this the real life", "freddie mercury classic", "wayne world song", "scaramouche fandango", "bismillah queen", "classic rock karaoke"),
      ],
      schooler: [
        e("Lemon", "kenshi yonezu lemon", "unnatural theme", "yonezu lemon", "lemon japanese song", "ano hi no kanashimi", "kenshi lemon", "yonezu ballad", "lemon drama theme", "japanese karaoke #1", "bitter lemon smell", "we will never forget yonezu"),
        e("Matsuri", "fujii kaze matsuri", "festival fujii kaze", "matsuri kaze", "fujii kaze festival", "dance matsuri", "japanese festival song", "kaze matsuri dance", "matsuri tiktok", "fujii kaze dance", "happy festival song"),
        e("It's Going Down Now", "p3r battle theme", "persona 3 reload battle theme", "disturbing the peace", "look into my eyes p3r", "its going down now p3r", "azumi takahashi lotus juice battle", "disturbing the peace song", "look into my eyes", "p3r ambush theme", "now i hold up the sky", "lotus juice p3r", "persona 3 reload battle", "going down now persona"),
        e("Mass Destruction", "p3 mass destruction", "persona 3 mass destruction", "baby baby baby persona", "p3 battle theme", "p3r mass destruction", "lotus juice mass destruction", "baby baby baby p3", "persona 3 classic battle", "ooh yeah dada", "p3 ambush song", "orig mass destruction", "sees battle theme"),
        e("I Believe", "p5r i believe", "persona 5 royal i believe", "royal final palace theme", "maruki calling card theme", "i believe lyn", "p5r climax song", "persona 5 royal climax", "maruki calling card", "third semester theme", "p5r true heist song", "final calling card p5r", "lyn i believe"),
        e("Nandemonaiya", "radwimps nandemonaiya", "your name ending", "kimi no na wa ending", "mitsuha taki song", "it's nothing radwimps", "nandemonaiya movie ver", "your name credits song", "it is nothing", "kamishiraishi nandemonaiya", "mitsuha stairs scene", "kimi no na wa outro", "taki meets mitsuha"),
        e("Suzume", "suzume no tojimari", "radwimps toaka suzume", "toaka suzume", "suzume locking up", "ru ru ru suzume", "suzume anime song", "suzume theme", "door locking movie song", "radwimps suzume", "toaka vocals", "shinkai suzume op", "ru ru ru anime"),
        e("Die With a Smile", "lady gaga bruno mars", "bruno mars lady gaga", "die with a smile duet", "if the world was ending id wanna be next to you", "gaga bruno ballad", "gaga and bruno", "bruno mars ballad", "lady gaga duet", "world ending duet", "slow dance pop hit", "die with a smile karaoke"),
      ],
      rare: [
        e("Aishite Aishite Aishite", "love me love me love me ado", "ado aishite", "kikuo aishite", "aishite x3", "aishite ado cover", "love me x3", "ado live cover", "kikuo vocaloid", "love me love me song", "creepy vocaloid ado", "aishite scream live", "hatsune miku classic ado"),
        e("Gira Gira", "ado gira gira", "giragira ado", "teniwoha ado", "ado glitter song", "gira gira song", "ado mirror song", "teniwoha gira gira", "ado ballad rock", "ugly face gira gira", "kyogen gira gira", "sparkle bright ado"),
        e("Kirari", "fujii kaze kirari", "honda vezel song", "kirari kaze", "fujii kaze sparkle", "kaze car commercial", "kirari pop track", "love all serve all kirari", "sarari to kirari", "dazzling fujii kaze"),
        e("Peace Sign", "kenshi yonezu peace sign", "mha op2", "my hero academia opening 2", "boku no hero op2", "yonezu peace sign", "my hero op2", "deku opening 2", "kenshi yonezu mha", "peace sign anime", "bnha opening 2", "yonezu rock op"),
        e("Night Dancer", "imase night dancer", "doshite mo imase", "night dancer jpop", "imase viral song", "night dancer tiktok", "doshite mo yoru", "jpop dance trend", "city pop revival imase", "night dancer karaoke", "imase debut hit"),
        e("Full Moon Full Life", "p3r opening", "persona 3 reload opening", "full moon full life p3r", "p3 reload op", "azumi takahashi lotus juice op", "persona 3 reload op", "p3r title song", "tatsumi moon song", "p3r opening cinematic", "full moon p3", "reload opening theme"),
        e("Ditto", "newjeans ditto", "stay in the middle newjeans", "ditto kpop", "ban heesoo ditto", "newjeans winter song", "omg single album", "say it ditto", "kpop nostalgic bop", "newjeans camcorder mv", "ra ta ta ta heart"),
      ],
      deepCut: [
        e("The Rumbling", "sim the rumbling", "aot s4 p2 op", "attack on titan rumbling", "rumbling opening", "if i lose it all slip and fall", "aot final season op2", "beware coming for you", "rumbling metal op", "sim attack on titan", "titan march op", "eren rumbling song"),
        e("The Whims of Fate", "p5 casino theme", "sae palace theme", "persona 5 casino palace", "whims of fate lyn", "champagne flutes persona", "sae nijima palace", "persona 5 casino song", "champagne flutes and dinner suits", "whims of fate p5", "lyn casino palace", "give in to temptation p5"),
        e("Kimi no Kioku", "memories of you", "persona 3 ending", "p3 ending theme", "p3r ending", "kimi no kioku yumi kawamura", "persona 3 ending song", "memories of you p3", "aigis rooftop song", "p3 graduation ending", "p3r credits song", "yumi kawamura p3"),
        e("Infinitely Falling", "fly by midnight infinitely falling", "fbm infinitely falling", "infinitely falling fbm", "fly by midnight pop", "fly by midnight single", "fbm indie pop", "justin slavo falling", "infinitely falling track", "retro pop fbm", "fbm concert fave"),
        e("Borrow Your Time", "fly by midnight borrow your time", "fbm borrow your time", "borrow your time fbm", "fly by midnight romantic", "fly by midnight ballad", "fbm love song", "synth pop fbm", "justin bryte borrow", "fbm sweet song", "late night fbm"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-24-artist-band-playlist",
    promptText: "Name an artist, band, or playlist I listen to on repeat.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Ado", "ado utaite", "ado japanese singer", "uta singer", "usseewa singer", "ado live", "ado japan", "ado tour", "kyogen singer", "one piece uta", "chando ado", "ado blue rose", "show singer", "jpop powerhouse"),
        e("YOASOBI", "ayase ikura", "lilas ikuta ayase", "yoasobi duo", "idol duo", "yoasobi japan", "ayase producer", "lilas ikuta", "ikura yoasobi", "the book album", "novel into music duo", "jpop superstar duo", "yusha duo"),
        e("Kenshi Yonezu", "hachi", "yonezu kenshi", "kick back singer", "lemon singer", "kenshi", "yonezu", "vocaloid hachi", "stray sheep album", "lost corner album", "lemon artist", "chainsaw man singer", "japanese songwriter"),
        e("Fujii Kaze", "kaze fujii", "shinunoga ewa singer", "matsuri singer", "fujii", "kaze", "okayama singer", "help ever hurt never", "love all serve all", "kirari artist", "piano jpop artist", "hehn lalsa"),
        e("Fly By Midnight", "fbm", "justin and slavo", "justin bryte slavo", "fbm duo", "fly by midnight band", "indie pop duo fbm", "retro indie pop duo", "justin bryte", "slavo", "infinitely falling duo", "no choice duo", "fbm live", "la pop duo"),
        e("Shoji Meguro", "meguro", "persona composer", "smt composer", "p5 composer", "p3 composer", "meguro shoji", "atlus composer", "persona music guy", "shin megami tensei composer", "metaphor composer", "p4 composer", "japanese game composer"),
        e("Bruno Mars", "silk sonic", "peter gene hernandez", "bruno", "24k magic singer", "uptown funk singer", "hooligans", "24k magic", "doo wops", "unorthodox jukebox", "grenade singer", "just the way you are", "bruno live"),
        e("The Weeknd", "abel tesfaye", "abel", "xo toronto", "scarborough legend abel", "after hours", "starboy", "dawn fm", "blinding lights singer", "toronto rnb icon", "trilogy weeknd", "kiss land"),
        e("RADWIMPS", "yojiro noda", "your name band", "suzume band", "radwimps japan", "kimi no na wa band", "shinkai movie band", "weathering with you band", "zenzenzense band", "sparkle band", "japanese rock band", "your name ost"),
      ],
      tooClever: [
        e("Lyn Inaizumi", "lyn", "persona 5 singer", "p5 vocalist", "last surprise singer", "inaizumi lyn", "p5r singer", "persona royal vocalist", "rivers in the desert singer", "beneath the mask singer", "jazz soul persona"),
        e("King Gnu", "daiki tsuneta", "satoru iguchi", "specialz band", "king gnu japan", "millennium parade band", "ceremony album", "hakujitsu band", "boy king gnu", "jjk band", "japanese alt rock", "tsuneta iguchi"),
        e("LiSA", "risa oribe", "demon slayer singer", "gurenge singer", "sao singer", "lisa anime singer", "crossing field singer", "homura singer", "sword art online singer", "anime rock queen", "gurenge artist", "li sa japan"),
        e("Eve", "eve utaite", "kaikai kitan singer", "dramaturgy singer", "eve jpop", "eve mv", "eve japan", "bunka album", "otogi album", "smile eve", "jujutsu kaisen op1 singer", "animated mv artist"),
        e("Laufey", "laufey lin jonsdottir", "lauvers", "jazz pop singer", "from the start singer", "icelandic jazz pop", "bewitched album", "everything i know about love", "icelandic singer", "modern jazz pop", "valentine singer", "laufey cello"),
        e("BTS", "bangtan", "bangtan sonyeondan", "rm jin suga jhope jimin v jungkook", "army kpop", "bts group", "dynamite group", "butter group", "love yourself kpop", "spring day group", "korean boyband", "bighit bts"),
      ],
      schooler: [
        e("Yorushika", "n buna suis", "haru band", "yorushika duo", "thats why i gave up on music", "say it yorushika", "plagiarism album", "ghost in a flower", "sunny band", "jrock duo", "nbuna"),
        e("milet", "milet japan", "frieren ed singer", "anytime anywhere singer", "milet ranking of kings", "inside you singer", "ordinary days milet", "us milet", "frieren outro singer", "vinland saga singer", "jpop husky voice"),
        e("Lotus Juice", "lj persona", "p3 rapper", "persona 3 rapper", "mass destruction rapper", "lj", "persona rapper", "p3 reload rapper", "color your night rapper", "it's going down now rapper", "english rap persona", "p3r hype man"),
        e("Azumi Takahashi", "takahashi azumi", "p3r vocalist", "p3 reload singer", "its going down now singer", "azumi", "reload vocalist", "full moon full life singer", "persona 3 reload singer", "soulful persona voice", "takahashi p3r"),
        e("Coldplay", "chris martin", "viva la vida band", "yellow band", "music of the spheres", "fix you band", "clocks band", "paradise band", "a sky full of stars", "scientist band", "british stadium rock"),
      ],
      rare: [
        e("Hiroyuki Sawano", "sawano hiroyuki", "aot composer", "attack on titan composer", "sawanohiroyuki nzk", "kill la kill composer", "you see big girl", "vogel im kafig", "sawano drop", "86 composer", "solo leveling composer", "epic anime ost"),
        e("Joe Hisaishi", "ghibli composer", "miyazaki composer", "mamoru fujisawa", "spirited away composer", "merry go round of life", "one summers day", "totoro composer", "howls castle music", "japanese film composer", "hisaishi symphony"),
        e("Gen Hoshino", "hoshino gen", "comedy spy x family", "koi dance singer", "sun gen hoshino", "kigeki singer", "pop virus", "yellow dancer", "doraemon gen", "jpop funk actor", "fushigi gen"),
        e("LE SSERAFIM", "fearnot", "antifragile group", "perfect night group", "sserafim", "smart kpop", "easy crazy hot", "unforgiven group", "fearless kpop", "source music group", "chaewon sakura kazuha"),
        e("Clairo", "claire cottrill", "sofia singer", "sling charm", "bedroom pop clairo", "pretty girl clairo", "juno clairo", "bags clairo", "sexy to someone", "soft indie pop", "immunity album"),
        e("Beabadoobee", "beatrice laus", "bea", "glue song singer", "coffee singer bea", "the perfect pair", "see you soon bea", "take a bite", "filipino british indie", "beatopia", "this is how tomorrow moves"),
      ],
      deepCut: [
        e("Atlus Sound Team", "atlus sound", "persona soundtrack team", "atlus audio team", "metaphor soundtrack", "shin megami ost", "p3 p4 p5 ost", "metaphor refantazio ost", "game jazz soundtrack", "shihoko hirata team", "atlus music"),
        e("Anime OSTs Playlist", "anime soundtrack playlist", "anime ost playlist", "anime openings playlist", "anime op ed playlist", "anime study music", "shonen ost mix", "epic anime music", "anime background music", "anime piano covers", "weeb playlist", "crunchyroll vibes"),
        e("City Pop Classics Playlist", "city pop playlist", "80s japanese city pop playlist", "tokyo night city pop", "japanese funk playlist", "80s japan vibes", "midnight tokyo mix", "japanese disco mix", "retro tokyo playlist", "vaporwave origins", "sunset japan mix"),
        e("Late-Night Drive Playlist", "night drive playlist", "car ride playlist", "driving vibes playlist", "midnight drive mix", "cruising playlist", "after dark playlist", "highway cruise mix", "2am drive songs", "window down music", "nighttime vibes", "neon lights playlist"),
        e("Persona Chill & Study Playlist", "persona rain playlist", "persona lofi", "beneath the mask 10 hours", "persona rainy day playlist", "study beats playlist", "persona homework mix", "leblanc cafe loop", "rainy leblanc", "velvet room chill", "p5 study jazz", "cozy persona beats"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-25-game-played-together",
    promptText: "Name a video game, board game, or card game we've played together.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Connections", "nyt connections", "daily connections", "four categories game", "yellow green blue purple", "nytimes connections", "category puzzle", "word grouping game", "daily nyt puzzle", "purple category game", "connections daily", "4x4 word game"),
        e("Krillion", "krillion game", "krillion trivia", "krillion rarity", "beebillion inspiration", "puffer trivia", "rarity trivia", "obscure answer game", "deep cut trivia", "fish trivia game", "underwater trivia", "daily krillion", "krillion multiplayer"),
        e("Persona 5 Royal", "p5r", "persona 5", "p5", "phantom thieves game", "joker persona game", "royal p5", "persona 5 switch", "atlus p5r", "ren amamiya game", "shibuya rpg", "metaverse jrpg", "p5r ps5"),
        e("Super Smash Bros. Ultimate", "smash bros", "ssbu", "super smash bros", "smash ultimate", "smash switch", "smash ultimate switch", "final destination no items", "nintendo fighter", "platform fighter", "smash night", "captain falcon game", "ssbu tournament"),
        e("Monopoly", "monopoly deal", "monopoly board game", "boardwalk game", "property trading game", "go to jail game", "pass go collect 200", "classic board game", "park place game", "capitalist board game", "real estate board game"),
        e("Uno", "uno cards", "uno flip", "uno no mercy", "draw four game", "wild draw 4", "reverse card game", "skip card game", "mattel cards", "uno attack", "uno party", "stacking plus twos"),
        e("Codenames", "codenames duet", "codenames pictures", "spy word board game", "czech games codenames", "spymaster word game", "assassin card game", "red blue word grid", "two team word game", "one word hint game", "party word board game"),
        e("Overcooked! 2", "overcooked", "overcooked all you can eat", "coop cooking game", "yelling kitchen game", "kitchen chaos game", "team17 cooking", "burn the kitchen game", "onion kingdom", "couch coop classic", "friendship tester game"),
        e("It Takes Two", "itt", "hazelight coop game", "cody and may game", "best couple coop game", "couple coop game", "goty 2021", "ea originals coop", "elephant scene game", "split screen coop", "relationship game", "dr hakim game"),
      ],
      tooClever: [
        e("Discord Golf", "putt party", "discord putt party", "golf discord activity", "mini golf discord", "putt party discord", "discord mini golf", "voice chat golf", "powerup mini golf", "discord activity golf", "golf with friends discord"),
        e("Songspot", "songspot trivia", "music guessing daily", "daily song game", "daily music game", "song guessing app", "album cover trivia", "spot the song", "songspot daily", "music quiz game"),
        e("Wordle", "nyt wordle", "5 letter word game", "five letter daily", "josh wardle game", "green yellow gray tiles", "daily five letter word", "nyt wordle daily", "word guessing daily", "wordle streak"),
        e("Minecraft", "mc", "minecraft survival", "minecraft creative", "blocks game", "mojang game", "creeper game", "ender dragon", "cozy minecraft server", "survival world", "two week minecraft phase", "bedwars"),
      ],
      schooler: [
        e("Puffer Party", "krillion puffer party", "puffer party mode", "krillion party", "puffer mode", "krillion party mode", "fish party trivia", "multiplayer krillion", "pufferfish mode", "party trivia krillion"),
        e("Noillirk", "krillion noillirk", "reverse krillion", "noillirk mode", "krillion backwards", "common answer mode", "reverse rarity trivia", "noillirk trivia", "plankton mode game", "backwards krillion"),
        e("Krillocity", "krillion krillocity", "krillocity mode", "speed krillion", "timed krillion", "fast krillion", "krill city", "blitz krillion", "krillocity daily", "rapid fire krillion"),
        e("Anything Grid", "grid trivia game", "daily grid game", "immaculate grid style", "grid game", "3x3 trivia grid", "custom grid trivia", "category intersection game", "daily anything grid", "grid quiz"),
        e("Heads Up!", "charades", "forehead guessing game", "ellen heads up", "acting guessing game", "phone on forehead", "acting charades", "tilt to pass", "party phone game", "guess the word app", "charades game"),
        e("Mahjong", "hong kong mahjong", "chinese mahjong", "mahjong tiles", "riichi mahjong", "mahjong soul", "mahjong set", "bamboo circle character", "ping hu", "pon chi kan", "four player tiles", "tabletop mahjong", "hk mahjong"),
        e("Scrabble", "crossword board game", "tile word game", "triple word score", "word board game", "seven letter rack", "z q x high score", "bingo word game", "classic spelling game", "scrabble go"),
        e("Exploding Kittens", "ek card game", "defuse kitten cards", "oatmeal card game", "nope card", "defuse card", "see the future card", "cat card game", "party card bomb", "imploding kittens"),
        e("Wavelength", "psychic dial game", "spectrum guessing game", "wavelength board", "hot cold spectrum", "red target wheel", "mind reading party", "team spectrum game", "cmky game", "dial party game"),
        e("Super Mario Party Jamboree", "mario party jamboree", "jamboree switch", "smpj", "jamboree mario party", "switch 2024 party", "koopathlon", "new mario party", "mario boards switch", "showdown minigame", "jamboree"),
      ],
      rare: [
        e("President", "scum card game", "capitalism card game", "daifugo", "tycoon persona cards", "asshole card game", "rich man poor man", "tycoon cards", "deck shedding cards", "vice president cards", "p5r tycoon"),
        e("Pico Park", "pico park 2", "tiny cat coop", "steam party puzzle", "key door coop", "stack cats game", "chaos platformer", "steam friendship ruin", "8 player puzzle", "cute pixel coop"),
      ],
      deepCut: [
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-26-live-event-show",
    promptText: "Name a concert, live event, or theater show we've attended or talked about seeing.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Fly By Midnight Concert", "fly by midnight live", "fbm concert", "fbm tour", "fly by midnight toronto", "fbm show", "fbm live concert", "justin slavo live", "indie pop concert", "fly by midnight show", "fbm setlist", "fbm merch table", "fbm vip"),
        e("Ado Concert", "ado wish tour", "ado hibana tour", "ado world tour", "ado live", "ado scotiabank arena", "ado world tour 2024", "ado hibana", "ado lightstick", "ado cage stage", "ado live toronto", "ado arena show", "ado silhouette"),
        e("The Lion King Musical", "lion king", "lion king mirvish", "princess of wales lion king", "disney lion king show", "circle of life musical", "simba musical", "rafiki opening", "lion king toronto", "disney theatre show", "puppet musical", "broadway lion king", "hakuna matata live"),
        e("Candlelight Concert", "candlelight symphony", "fever candlelight", "candlelight strings", "candlelight tribute", "candlelight toronto", "string quartet candles", "glowing candles concert", "fever live", "coldplay candlelight", "anime candlelight", "taylor candlelight", "intimate string show"),
        e("Opera", "canadian opera company", "coc toronto", "four seasons centre opera", "opera show", "opera house", "opera performance", "live soprano", "classical opera", "la boheme", "carmen opera", "dress up opera", "magic flute"),
        e("Canadian National Exhibition (CNE)", "cne", "ex toronto", "the ex", "exhibition place fair", "cne toronto", "toronto summer fair", "the ex ferris wheel", "cne rides", "cne food building", "air show cne", "late august fair", "exhibition midway"),
        e("Water Lantern Festival", "lantern festival", "floating lanterns", "paper lantern night", "water lanterns", "glowing water lanterns", "lantern release night", "floating paper light", "sunset lantern fest", "romantic lantern event", "wish lantern night"),
      ],
      tooClever: [
        e("Toronto Symphony Orchestra", "tso", "roy thomson hall symphony", "classical symphony", "orchestra concert", "classical night tso", "roy thomson hall", "symphony performance", "beethoven live", "live orchestra", "tso concert"),
        e("Fireworks Show", "canada day fireworks", "new years fireworks", "ashbridges bay fireworks", "harbourfront fireworks", "summer fireworks", "victoria day fireworks", "niagara fireworks", "skyline fireworks", "pyrotechnics show", "boom in the sky", "niagara fireworks", "niagara falls fireworks"),
      ],
      schooler: [
        e("Distillery District Winter Village", "distillery christmas market", "toronto christmas market", "winter village distillery", "holiday market toronto", "giant christmas tree distillery", "mulled wine market", "holiday stalls toronto", "cobblestone holiday market", "winter village lights", "november december market"),
        e("Anime North", "anime north toronto", "toronto congress centre anime", "anime convention toronto", "an toronto", "anime con toronto", "cosplay weekend", "artist alley toronto", "nomad con", "may anime convention", "an cosplay"),
      ],
      rare: [
        e("Coldplay Concert", "music of the spheres tour", "coldplay toronto", "wristband lights concert", "xylobands concert", "rogers stadium coldplay", "fix you singalong", "confetti stadium show", "yellow lights crowd", "coldplay live"),
        e("NewJeans Concert", "newjeans live", "njz concert", "bunnies camp", "binky bong show", "njz live", "kpop arena show", "ditto live", "tokyo dome newjeans", "hype boy live"),
        e("TWICE Concert", "twice world tour", "ready to be tour", "twice scotiabank", "candybong concert", "twice toronto", "kpop girl group live", "cheer up live", "fancy live tour", "jyp live"),
        e("K-Pop Concert", "kpop show", "kpop tour", "kpop world tour", "korean idol concert", "lightstick ocean", "fanchants live", "kpop arena", "soundcheck vip", "korean pop tour", "bias live"),
      ],
      deepCut: [
        e("Toronto Light Festival", "light festival distillery", "winter light art", "january lights distillery", "glowing art sculptures", "cold night light walk", "free winter art fest", "distillery neon", "light installations"),
        e("Toronto Chinatown Festival", "chinatown festival", "spadina festival", "lunar new year parade", "dragon dance spadina", "summer asian fest", "lion dance street", "chinese street fair", "cultural stage show", "spadina avenue fest"),
        e("Drive-In Movie Night", "drive in theatre", "starlite drive in", "car movie night", "fm radio movie", "trunk blankets movie", "retro outdoor cinema", "popcorn in car", "double feature drivein", "5 drive in oakville"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-27-standout-gift",
    promptText: "Name a gift I've given you that stood out.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Flowers / Bouquet", "flowers", "roses", "bouquet", "tulips", "sunflowers", "floral arrangement", "fresh flowers", "rose bouquet", "flower delivery", "peonies", "lilies", "baby breath", "flower wrap"),
        e("Handwritten Letter / Card", "love letter", "handwritten note", "card", "birthday card", "valentines card", "anniversary note", "open when letters", "long letter", "sweet card", "cute note", "handwritten message", "sentimental letter", "written poem"),
        e("Plushie / Stuffed Animal", "plush", "stuffed toy", "teddy bear", "soft toy", "plushy", "squishmallow", "cuddle plush", "sanrio plush", "cute plush", "pillow plush", "oversized plush", "build a bear", "sumikko plush"),
        e("Mug / Tumbler", "coffee mug", "owala", "stanley cup", "water bottle", "travel mug", "thermos", "cute mug", "ceramic mug", "insulated bottle", "hydroflask", "yeti mug", "matcha cup", "glass tumbler"),
        e("Concert Tickets", "show tickets", "event tickets", "musical tickets", "live show pass", "vip tickets", "floor tickets", "presale tickets", "surprise concert", "musical pass", "front row tickets", "arena tickets", "live show gift"),
      ],
      tooClever: [
        e("Scrapbook", "scrapbook", "memory book", "photo book", "polaroid album", "memory binder", "handmade scrapbook", "instax album", "year in review book", "diy album", "memory journal", "printed photos book", "couple scrapbook", "photo album"),
        e("Framed Photo / Print", "framed picture", "photo frame", "framed memory", "canvas print", "wall frame", "desk frame", "couple portrait frame", "aesthetic frame", "polaroid frame", "multi photo frame", "framed shot"),
        e("Scented Candle", "candle", "soy candle", "diptyque candle", "yankee candle", "luxury candle", "wood wick candle", "vanilla candle", "cedar candle", "jar candle", "luxury home scent", "bath body works candle", "aesop vibe candle"),
      ],
      schooler: [
        e("Blind Box / Figurine", "sonny angel", "smiski", "pop mart", "labubu", "blind box toy", "mofusand", "hirono", "molly figure", "skullpanda", "dimoo", "mystery figure", "gashapon"),
        e("Claw Machine Prize", "arcade prize", "round1 plush", "won plushie", "claw game prize", "ufo catcher prize", "arcade plushie", "crane game win", "japanese arcade prize", "taito station prize", "won toy"),
        e("Anime Figure / Merch", "nendoroid", "scale figure", "anime merch", "persona merch", "akihabara merch", "acrylic stand", "ichiban kuji", "anime keychain", "manga merch", "banpresto", "pop up parade", "funko pop"),
        e("Video Game", "switch game", "ps5 game", "steam game", "collector edition game", "physical game copy", "digital game code", "preordered game", "deluxe edition game", "indie game gift", "psn game", "nintendo voucher"),
        e("Tote Bag", "canvas bag", "everyday bag", "shoulder bag", "work tote", "uniqlo round bag", "baggu", "structured tote", "laptop tote", "eco tote", "everyday carry bag"),
        e("Scarf / Winter Accessories", "scarf", "gloves", "mittens", "earmuffs", "winter set", "cashmere scarf", "knit scarf", "beanie", "balaclava", "leather gloves", "wool mittens"),
        e("Keychain / Bag Charm", "keychain", "plush keychain", "matching keychain", "bag charm", "lanyard charm", "car keychain", "sanrio charm", "jellycat charm", "acrylic charm", "custom strap", "cute charm"),
        e("Phone Case", "cute phone case", "casetify", "custom case", "magsafe case", "clear case", "silicon case", "magsafe wallet", "aesthetic case", "protective case", "charm case"),
        e("Custom Playlist / Mixtape", "spotify playlist", "mixtape", "curated songs", "burned cd", "made a playlist", "couple playlist", "song collection", "shared spotify link", "themed playlist", "love songs mix"),
      ],
      rare: [
        e("Matching Couple Outfits", "matching hoodies", "couple shirts", "matching pjs", "his and hers", "couple sweatshirts", "coordinated outfits", "matching jackets", "matching socks", "twin outfits", "his hers pjs"),
        e("Spa / Massage Voucher", "spa day", "couples massage", "facial voucher", "relaxation gift", "head spa", "manicure gift", "pedicure voucher", "wellness pass", "thermea spa", "sauna pass"),
      ],
      deepCut: [
        e("Custom Website / App / Game", "beebillion game", "coded gift", "personal website", "handmade trivia game", "custom puzzle", "homemade app", "birthday website", "anniversary quiz", "coded love note", "personal web app"),
        e("Cute Stationery / Notebook", "journal", "fountain pen", "stickers", "washi tape", "hobonichi", "muji pens", "mildliners", "memo pad", "planner book", "sticker pack", "pencil case"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-30-bucket-list-destination",
    promptText: "Name a bucket-list destination we've talked about visiting together.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Banff / Canadian Rockies", "banff", "lake louise", "jasper", "moraine lake", "alberta rockies", "canmore", "icefields parkway", "peyto lake", "yoho national park", "emerald lake", "johnston canyon", "banff gondola", "rocky mountains"),
        e("Spain", "barcelona", "madrid", "seville", "granada", "mallorca", "san sebastian", "valencia", "ibiza", "alhambra", "sagrada familia", "cordoba", "tapas tour", "costa del sol"),
        e("Maldives", "overwater bungalow", "male maldives", "maldives resort", "atoll island", "honeymoon lagoon", "snorkeling reef", "turquoise water", "seaplane island", "bioluminescent beach", "maldivian resort"),
        e("Singapore", "marina bay sands", "gardens by the bay", "changi jewel", "hawker centres", "sentosa", "supertree grove", "universal studios sg", "chinatown sg", "chicken rice", "changi airport", "merlion", "singapore sling"),
        e("Vietnam", "hanoi", "ho chi minh city", "ha long bay", "hoi an", "da nang", "saigon", "sapa", "ninh binh", "lanterns hoi an", "banh mi trip", "pho tour", "halong cruise", "phu quoc"),
        e("New York City", "nyc", "manhattan", "brooklyn", "times square", "central park", "big apple", "soho", "broadway trip", "high line", "williamsburg", "dumbo", "met museum", "nyc weekend"),
      ],
      tooClever: [
        e("France", "paris", "eiffel tower", "nice", "provence", "french riviera", "mont saint michel", "louvre", "loire valley", "chamonix", "normandy", "annecy", "lyon", "cannes"),
        e("Austria", "vienna", "hallstatt", "salzburg", "austrian alps", "innsbruck", "melk abbey", "tyrol", "alpine lake", "sound of music", "schonbrunn", "grossglockner"),
        e("Mexico", "cancun", "mexico city", "cdmx", "tulum", "oaxaca", "riviera maya", "cabo", "chichen itza", "cenotes", "san miguel de allende", "puerto vallarta", "playa del carmen", "yucatan"),
        e("Vancouver", "vancouver bc", "stanley park", "granville island", "bc coast", "british columbia", "capilano bridge", "gastown", "lynn canyon", "english bay", "west coast canada", "deep cove"),
      ],
      schooler: [
        e("Finland", "lapland", "rovaniemi", "helsinki", "glass igloo", "santa claus village", "arctic circle", "husky sledding", "reindeer ride", "inari", "turku", "finnish sauna"),
        e("Sweden", "stockholm", "kiruna", "ice hotel sweden", "gothenburg", "abisko", "gamla stan", "swedish fika", "gotland", "nordic summer", "aurora sweden", "malmo"),
        e("Denmark", "copenhagen", "nyhavn", "tivoli gardens", "danish design", "little mermaid", "aarhus", "skagen", "lego house", "danish pastries", "kronborg"),
        e("Germany", "munich", "berlin", "neuschwanstein castle", "bavaria", "black forest", "rothenburg", "hamburg", "cologne", "oktoberfest", "romantic road", "dresden"),
        e("Hungary", "budapest", "thermal baths budapest", "danube river", "parliament budapest", "szechenyi baths", "ruin bars", "buda castle", "fishermans bastion", "tokaj", "central europe"),
        e("Poland", "krakow", "warsaw", "gdansk", "zakopane", "wieliczka", "auschwitz memorial", "wroclaw", "poznan", "tatra mountains", "pierogi tour", "baltic coast"),
        e("Turkey", "cappadocia", "istanbul", "hot air balloons turkey", "pamukkale", "turkiye", "fairy chimneys", "hagia sophia", "bosphorus", "ephesus", "antalya", "grand bazaar"),
        e("Brazil", "rio de janeiro", "iguazu falls", "christ the redeemer", "florianopolis", "sugarloaf mountain", "copacabana", "amazon rainforest", "salvador", "lencois maranhenses", "paraty"),
        e("Montreal", "old montreal", "mount royal", "montreal food trip", "quebec weekend", "old port montreal", "poutine trip", "biodome", "bagels mile end", "notre dame basilica", "jazz fest mtl"),
        e("Quebec City", "old quebec", "chateau frontenac", "petit champlain", "winter carnival quebec", "montmorency falls", "old town europe vibe", "french canada", "plains of abraham", "saint lawrence", "winter quebec"),
      ],
      rare: [
        e("Alaska", "alaska cruise", "glacier bay", "denali", "anchorage", "juneau", "mendenhall glacier", "northern lights alaska", "inside passage", "skagway train", "whale watching", "kenai fjords"),
        e("California Coast / Big Sur", "big sur", "highway 1", "pacific coast highway", "carmel", "yosemite", "mcway falls", "monterey", "santa barbara", "bixby bridge", "redwoods", "sequoia"),
        e("San Francisco", "sf", "golden gate bridge", "bay area", "alcatraz", "lombard street", "fishermans wharf", "painted ladies", "cable cars", "napa valley", "muir woods"),
        e("Seattle", "pike place market", "space needle", "mount rainier", "pacific northwest", "chihuly garden", "bainbridge ferry", "olympic national park", "gum wall", "emerald city", "puget sound"),
        e("Chicago", "windy city", "millennium park", "the bean", "deep dish trip", "architecture boat tour", "navy pier", "art institute", "michigan ave", "riverwalk", "cloud gate"),
      ],
      deepCut: [
        e("Jeju Island", "jeju", "hallasan", "seogwipo", "korean island escape", "udo island", "seongsan ilchulbong", "tangerine cafes", "lava tubes", "black pork bbq", "jeju coastal drive"),
        e("Madagascar", "avenue of the baobabs", "lemur island", "nosy be", "chameleon forest", "isalo national park", "red island", "tsingy", "sainte marie", "rare wildlife"),
        e("Prince Edward Island", "pei", "charlottetown", "cavendish beach", "green gables", "red sand beaches", "lobster roll trip", "confederation bridge", "atlantic canada", "anne of green gables", "maritimes road trip"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-31-nickname-pet-name",
    promptText: "Name a nickname or pet name we use for each other.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Beeb", "beebs", "beeby", "my beeb", "lil beeb", "beebster", "beebie", "big beeb", "bebe", "bb", "beb"),
        e("Babe", "babes", "bae", "my babe", "babe face", "bae bae", "main squeeze", "sweet babe", "babe alert"),
      ],
      tooClever: [
        e("Pookie", "pookie bear", "pooks", "my pookie", "pookums", "lil pookie", "pookie wookie", "pooky"),
        e("Angel", "my angel", "angel face", "lil angel", "guardian angel", "heaven sent", "angel cakes", "sweet angel", "halo head"),
        e("Sunshine", "sunny", "my sunshine", "sunbeam", "ray of sunshine", "sunny bun", "morning sun", "lil sunshine", "bright eyes"),
        e("Princess", "my princess", "prin", "royal highness", "your highness", "little princess", "fairy princess", "sleeping beauty", "royal bride"),
      ],
      schooler: [
        e("Kitten", "kitty", "kitty cat", "cat", "kitten caboodle", "lil kitty", "purr baby", "mew mew", "neko"),
        e("Puppy", "pup", "pupper", "puppy dog", "doggo", "lil pup", "good boy", "good girl", "puppy eyes"),
        e("Jagiya", "jagi", "jagiyah", "yeobo", "yeoboya", "aegi", "aegiya", "sarang", "korean babe", "babe in korean"),
      ],
      rare: [
        e("Sleepyhead", "sleepy", "snoozer", "napper", "sleepy bear", "lazy bones", "hibernator", "eepy", "sleepy eyes"),
        e("Peanut", "nut", "lil peanut", "my peanut", "peanut pie", "goober pea", "in a shell", "roasted peanut", "sweet peanut"),
        e("Soulmate", "twin soul", "twin flame", "other half", "better half", "ride or die", "my person", "forever person", "endgame"),
      ],
      deepCut: [
        e("Cinnamon Roll", "cinna", "cinnamoroll", "cinny", "too pure", "sweet roll", "honey roll", "swirl", "baked roll"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-32-holiday-milestone",
    promptText: "Name a holiday, birthday, or anniversary we celebrated together.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Christmas", "xmas", "christmas day", "noel", "yule", "yuletide", "santa day", "dec 25", "december 25", "crimbo"),
        e("Valentine's Day", "valentines", "vday", "love day", "st valentines", "feb 14", "february 14", "day of love", "cupids day"),
        e("New Year's Eve", "nye", "sylvester", "dec 31", "december 31", "countdown night", "ball drop", "midnight kiss", "old years night"),
        e("Your Birthday", "partners birthday", "bday", "their birthday", "her birthday", "his birthday", "born day", "cake day", "your bday"),
        e("My Birthday", "own birthday", "my bday", "me day", "my cake day", "my born day", "my special day", "getting older", "turning older"),
        e("Our Anniversary", "dating anniversary", "yearly anniversary", "anniv", "one year", "two year", "three year", "together anniversary", "relationship anniversary"),
        e("Halloween", "spooky season", "all hallows eve", "oct 31", "october 31", "trick or treat", "costume party", "fright night", "hallows"),
        e("Thanksgiving", "turkey day", "canadian thanksgiving", "american thanksgiving", "thanksgiving dinner", "autumn feast", "october feast", "harvest dinner", "gobble day"),
        e("New Year's Day", "new years", "nyd", "jan 1", "january 1", "first of the year", "fresh start day", "year opener"),
      ],
      tooClever: [
        e("Christmas Eve", "xmas eve", "dec 24", "december 24", "night before christmas", "silent night", "eve of christmas", "holiday eve", "festive eve"),
        e("Six Month Anniversary", "half anniversary", "half year", "six months", "half year mark", "6 month", "180 days", "half a year", "mid year anniv"),
        e("One Month Anniversary", "first month", "monthiversary", "1 month", "one month", "monthly anniversary", "30 days", "first month mark", "mini anniversary"),
        e("Lunar New Year", "chinese new year", "cny", "spring festival", "tet", "seollal", "year of the dragon", "red envelope day", "lny"),
        e("Canada Day", "july 1", "july first", "canada birthday", "fireworks day", "canadian independence", "maple leaf day", "july 1st", "dominion day"),
        e("Boxing Day", "dec 26", "december 26", "shopping day", "after christmas", "boxing week", "post xmas sales", "st stephens day", "deal day"),
        e("Mother's Day", "mom appreciation", "moms day", "mum day", "second sunday of may", "mama day", "thanks mom", "mothers weekend", "moms sunday"),
        e("Father's Day", "dad appreciation", "dads day", "papa day", "third sunday of june", "pops day", "thanks dad", "fathers weekend", "dads sunday"),
      ],
      schooler: [
        e("Victoria Day", "may 24", "may two four", "two four", "long weekend may", "may long", "victoria long", "queen victoria day", "fireworks long weekend"),
        e("Labour Day", "labor day", "september long", "end of summer", "back to school weekend", "workers day", "labour weekend", "labor weekend", "first monday sept"),
        e("Family Day", "february long", "winter long weekend", "ontario family day", "third monday feb", "mid february holiday", "presidents day", "family weekend", "family holiday"),
        e("Graduation", "grad day", "convocation", "cap and gown", "utsc grad", "diploma day", "degree day", "commencement", "grad ceremony"),
      ],
      rare: [
        e("100-Day Anniversary", "hundred days", "100 days", "centennial days", "baekil", "korean 100 days", "triple digits", "one hundred days", "day 100"),
      ],
      deepCut: [
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-33-favorite-body-part",
    promptText: "Name a part of your body that I love.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Eyes", "eyeballs", "peepers", "gaze", "lookers", "iris", "pupils", "sparkly eyes", "window to soul"),
        e("Smile", "grin", "beam", "smirk", "big grin", "happy face", "cute grin", "megawatt smile", "warm smile"),
        e("Lips", "mouth", "pout", "kissers", "upper lip", "lower lip", "cupids bow", "puckers", "soft lips"),
        e("Cheeks", "chubby cheeks", "rosy cheeks", "cheekbones", "apple cheeks", "pinchable cheeks", "mochi cheeks", "soft cheeks", "face sides"),
        e("Hands", "palms", "mitts", "paws", "holding hands", "handshakes", "soft hands", "warm hands", "handy"),
        e("Hair", "locks", "tresses", "mane", "strands", "fluffy hair", "soft hair", "bedhead", "hairline"),
        e("Nose", "snout", "boop button", "button nose", "nose bridge", "nose tip", "schnoz", "snoot", "booper"),
        e("Shoulders", "delts", "deltoids", "broad shoulders", "shoulder line", "head rest", "pillow shoulder", "shoulder caps", "snuggle ledge"),
        e("Arms", "biceps", "guns", "forearms", "cuddle arms", "huggers", "strong arms", "upper arms", "elbow to wrist"),
        e("Ears", "earlobes", "lobes", "auricles", "listeners", "little ears", "cute ears", "ear rims", "elf tips"),
      ],
      tooClever: [
        e("Laugh", "giggle", "chuckle", "cackle", "belly laugh", "snicker", "laugh lines", "sound of joy", "snort laugh"),
        e("Eyelashes", "lashes", "lash line", "butterfly lashes", "long lashes", "curled lashes", "flutterers", "blinkers", "lash fringe"),
        e("Neck", "nape", "throat", "collar line", "neck crook", "kiss spot", "scruff", "back of neck", "neck curve"),
        e("Collarbone", "clavicle", "clavicles", "beauty bone", "collar ridge", "shoulder bone", "neck bone", "swan bone", "hollow bone"),
        e("Eyebrows", "brows", "brow arch", "brow line", "eyebrow arch", "expressive brows", "thick brows", "brow ridge", "face caterpillars"),
        e("Teeth", "pearly whites", "chompers", "smile teeth", "front teeth", "canines", "fangs", "cute teeth", "bunny teeth"),
        e("Forehead", "fivehead", "kiss target", "forehead space", "smooth brow", "head top", "frontal", "big brain zone", "smooch ledge"),
      ],
      schooler: [
        e("Voice", "tone", "vocal cords", "deep voice", "soft voice", "sweet voice", "sleepy voice", "talking voice", "morning voice"),
        e("Chin", "chinny", "jaw tip", "cute chin", "cleft chin", "pointed chin", "under face", "chin dimple", "double chin"),
        e("Jawline", "jaw", "mandible", "sharp jaw", "side profile", "jaw bone", "chiseled jaw", "face angle", "profile line"),
        e("Back", "spine", "upper back", "lower back", "back muscles", "lats", "broad back", "hugging target", "lumbar"),
        e("Tummy", "belly", "stomach", "midsection", "soft tummy", "breadbasket", "food baby", "abs", "core"),
        e("Legs", "quads", "hamstrings", "thighs", "long legs", "strong legs", "walking sticks", "lap pillow", "gams"),
        e("Feet", "tootsies", "soles", "foot arches", "tiny feet", "cold feet", "little feet", "footies", "heels"),
        e("Skin", "complexion", "soft skin", "warm skin", "smooth skin", "glow", "epidermis", "touch", "radiance"),
      ],
      rare: [
        e("Heart", "heartbeat", "pulse", "ticker", "heart sound", "chest beat", "ba dump", "lub dub", "pumping heart"),
        e("Chest", "sternum", "ribcage", "pecs", "pillow chest", "warm chest", "front torso", "heart home", "snuggle spot", "boobs"),
        e("Bangs", "fringe", "curtain bangs", "wispy bangs", "front hair", "forehead hair", "side swoop", "swoopy bangs", "micro bangs"),
        e("Eyelids", "lids", "monolid", "double eyelid", "sleepy lids", "eye folds", "lid crease", "hooded eyes", "upper lids"),
        e("Moles", "beauty spot", "birthmark", "signature dot", "little mole", "cheek mole", "eye mole", "cute mark", "skin mark"),
        e("Fingernails", "nails", "nail beds", "manicure", "cute nails", "painted nails", "shiny nails", "cuticles", "tiny shells"),
        e("Toes", "piggy toes", "little piggies", "pinky toe", "big toe", "toe beans", "tiny digits", "foot digits", "wiggling toes"),
        e("Scent", "smell", "natural scent", "warm smell", "pheromones", "neck smell", "hair smell", "comfort scent", "signature aroma"),
      ],
      deepCut: [
        e("Aegyo Sal", "eye bags", "cute eye puffs", "under eye smile", "smiling eyes", "korean eye puff", "eye pillows", "puffy under eye", "lower eye curve"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-34-appreciated-chore",
    promptText: "Name a household chore I do that you appreciate.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Dishes", "washing dishes", "doing dishes", "dishwashing", "hand washing", "scrubbing pots", "cleaning sink", "soaping plates", "washing pans"),
        e("Laundry", "washing clothes", "doing laundry", "wash cycle", "laundry day", "running washer", "fabric care", "sorting clothes", "stain removal"),
        e("Cooking", "making dinner", "making meals", "meal prep", "chefing", "whipping up food", "making lunch", "making breakfast", "home cooking"),
        e("Vacuuming", "hoovering", "vacuum cleaner", "dyson run", "sucking dust", "carpet cleaning", "floor suction", "vacuuming rugs", "roomba check"),
        e("Taking Out Trash", "garbage", "trash run", "taking out garbage", "bin run", "rubbish", "curbside trash", "emptying bins", "trash bag"),
        e("Grocery Shopping", "groceries", "food run", "supermarket run", "costco run", "buying food", "restocking fridge", "shopping trip", "tnt run"),
        e("Cleaning Bathroom", "scrubbing bathroom", "bathroom reset", "washroom cleaning", "mopping bathroom", "wiping sink", "cleaning vanity", "restroom clean", "washroom wipe"),
        e("Folding Laundry", "folding clothes", "konmari folding", "towel folding", "matching socks", "putting away clothes", "hanging shirts", "closet organizing", "sweater folding"),
        e("Making the Bed", "bed making", "fluffing pillows", "straightening duvet", "tucking sheets", "smoothing blankets", "morning bed", "arranging cushions", "neat bed"),
        e("Mopping", "mopping floors", "swiffer", "wet mop", "steam mop", "floor washing", "scrubbing tile", "spin mop", "mopping kitchen"),
        e("Sweeping", "broom", "sweeping floors", "dustpan", "sweeping crumbs", "kitchen sweep", "floor brushing", "sweeping porch", "sweeping entry"),
      ],
      tooClever: [
        e("Wiping Counters", "countertops", "kitchen counters", "sanitizing surfaces", "wiping island", "cleaning table", "lysol wipe", "crumb wipe", "spray and wipe"),
        e("Changing Bedsheets", "fresh sheets", "stripping bed", "washing sheets", "new pillowcases", "duvet cover battle", "fitted sheet", "linens change", "bedding wash"),
        e("Cleaning Fridge", "fridge purge", "throwing expired food", "wiping shelves", "fridge organization", "tossing leftovers", "freezer clean", "defrosting", "fridge reset"),
      ],
      schooler: [
        e("Cleaning Toilet", "toilet bowl", "scrubbing toilet", "plunger duty", "toilet brush", "bleaching bowl", "rim scrub", "seat wipe", "lavatory scrub"),
        e("Cleaning Mirror", "wiping mirrors", "glass cleaner", "windex", "streak free glass", "vanity mirror", "windows", "washing windows", "bathroom glass"),
        e("Cleaning Microwave", "microwave scrub", "splatter wipe", "steam clean micro", "turntable wash", "heating lemon bowl", "appliance wipe", "toaster crumbs", "microwave door wipe"),
        e("Packing Lunches", "meal packing", "tupperware prep", "packing bento", "making snacks", "cutting fruit", "work lunch", "school lunch", "portioning meals"),
        e("Carrying Groceries", "one trip", "heavy bags", "lifting bags", "bringing bags inside", "unloading trunk", "carrying costco", "water case lift", "hauling totes"),
        e("Putting Away Groceries", "unpacking bags", "stocking pantry", "putting cold away", "washing produce", "berry prep", "shelving cans", "organizing pantry", "fridge stocking"),
        e("Decluttering", "tidying up", "picking up clutter", "straightening up", "putting things back", "surface clearing", "desk tidy", "living room reset", "five minute tidy"),
        e("Scrubbing Shower", "shower tiles", "grout scrub", "tub cleaning", "soap scum", "squeegee", "shower glass", "mildew spray", "shower curtain wash"),
        e("Car Maintenance", "washing car", "car wash", "oil change", "gas refill", "pumping gas", "vacuuming car", "tire pressure", "snow scraping"),
        e("Shoveling Snow", "snow clearing", "salting driveway", "deicing", "clearing walkway", "snow blower", "scraping steps", "winter shovel", "ice melt"),
        e("Mowing Lawn", "cutting grass", "lawn care", "yard work", "weed pulling", "raking leaves", "trimming hedges", "edging lawn", "leaf blower"),
        e("Killing Bugs", "spider patrol", "bug catcher", "swatting flies", "moth rescue", "centipede duty", "fruit fly trap", "spider eviction", "cup and paper"),
      ],
      rare: [
        e("Cleaning Lint Trap", "dryer lint", "emptying lint", "dryer screen", "dryer vent", "lint fuzz", "fire hazard check", "running dryer", "dryer sheet", "cleaning dust", "dryer dust"),
        e("Replacing Toilet Paper", "restocking tp", "new roll", "tissue refill", "paper towels", "soap refill", "hand soap", "refilling dispensers", "restocking bathroom"),
        e("Sanitizing Handles", "doorknobs", "light switches", "disinfecting remotes", "cleaning keyboard", "phone wipe", "high touch wipe", "wiping mouse", "desk sanitize"),
        e("Tech Support", "fixing wifi", "rebooting router", "updating laptops", "backup files", "cabling", "fixing printer", "it help", "troubleshooting"),
      ],
      deepCut: [
        e("Restocking Pantry Jars", "decanting", "refilling olive oil", "labeling spices", "spice rack sort", "flour canisters", "rice bin refill", "tea drawer", "coffee bean jar", "restocking pantry"),
        e("Washing Trash Cans", "hosing bin", "deodorizing bin", "wiping lid", "scrubbing compost bin", "double bagging bin", "spraying bin", "baking soda bin", "garbage pail wash"),
        e("Checking Expiry Dates", "medicine cabinet", "spice expiry", "sunscreen expiry", "pantry audit", "condiment check", "sauce purge", "old tea toss", "vitamin sort"),
        e("Filling Brita", "water filter", "refilling pitcher", "changing water filter", "ice cube trays", "refilling humidifier", "distilled water", "topping up kettle", "water bottle wash"),
        e("Chopping Produce", "washing berries", "peeling garlic", "dicing onions", "chopping veggies", "marinating meat", "defrosting chicken", "sous vide prep", "cutting herbs"),
        e("Setting the Table", "putting out napkins", "grabbing chopsticks", "filling water glasses", "pouring wine", "lighting candles", "clearing table", "bringing sauces", "serving plates"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-35-different-sleep-times",
    promptText: "Name a reason we sleep at different times (like studying).",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Studying", "exam prep", "finals", "midterms", "cramming", "school work", "hitting the books", "reviewing notes", "late night study"),
        e("Work", "late shift", "early shift", "overtime", "working late", "night shift", "early morning job", "on call", "work deadline"),
        e("Gaming", "video games", "one more game", "ranked match", "late night gaming", "raid night", "league", "valorant", "co op lobby"),
        e("Doomscrolling", "tiktok", "reels", "instagram reels", "youtube shorts", "phone scrolling", "scrolling tiktok", "scrolling rabbit hole", "screen addiction"),
        e("Homework", "assignments", "problem sets", "lab report", "essay writing", "due at midnight", "quercus deadline", "project submission", "all nighter paper"),
        e("Watching Anime", "anime binge", "one more episode", "new episode drop", "bingeing anime", "crunchyroll", "subbed anime", "late night anime", "manga adaptation"),
        e("Reading", "one more chapter", "webtoon", "manga", "novel", "kindle", "book binge", "manhwa", "light novel"),
        e("Napping", "took a nap", "afternoon nap", "post class nap", "accidental nap", "power nap", "long nap", "nap ruined schedule", "passed out early"),
      ],
      tooClever: [
        e("Coding", "debugging", "hackathon", "programming", "side project", "git push", "leetcode", "compiling", "bug fixing"),
      ],
      schooler: [
        e("Sick / Unwell", "fever", "headache", "migraine", "coughing", "stomach ache", "cold", "flu", "nausea"),
        e("Stress / Anxiety", "worrying", "overwhelmed", "panic", "deadline anxiety", "life stress", "heart racing", "scary thoughts", "mental spiral"),
        e("Showering Late", "hair drying", "long shower", "skincare routine", "blow drying", "late bath", "wet hair", "night shower", "washing hair"),
        e("Wine / Alcohol", "drunk sleep", "hangover", "tipsy nap", "glass of wine", "nightcap", "party crash", "passed out drunk", "wine sleepy"),
        e("Morning Routine Prep", "waking up for commute", "packing bags", "showering early", "making lunch early", "hair styling", "makeup early", "early transit", "ttc morning"),
        e("Bad Dream / Nightmare", "night terror", "sleep paralysis", "vivid dream", "scary dream", "woke up crying", "weird dream", "jolted awake", "dream recovery"),
      ],
      rare: [
        e("Group Project", "slack messages", "team call", "slacking teammates", "carrying group", "google doc panic", "slide deck edit", "presentation prep", "zoom sync"),
        e("Allergies", "stuffy nose", "sneezing", "blocked sinus", "itchy eyes", "pollen", "dust allergy", "mouth breathing", "hay fever"),
        e("Waiting for Laundry", "dryer cycle", "washer beep", "condo laundry", "last load", "waiting for dry", "forgotten wet clothes", "folding hot sheets", "coin laundry"),
      ],
      deepCut: [
        e("3am Deep Talk", "existential chat", "late night philosophy", "spiral conversation", "wikipedia dive", "researching random", "google rabbit hole", "curiosity spiral", "history dive"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-36-wine-or-alcohol",
    promptText: "Name any type of wine or alcohol I enjoy drinking (like Chardonnay, vodka).",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Chardonnay", "chard", "unoaked chardonnay", "oaked chardonnay", "chablis", "white burgundy", "buttery white", "meursault", "montrachet", "pouilly fuisse"),
        e("Vodka", "grey goose", "absolut", "smirnoff", "titos", "belvedere", "ketel one", "stoli", "russian potato spirit", "ciroc"),
        e("Cabernet Sauvignon", "cab sauv", "cabernet", "cab", "bordeaux cab", "napa cab", "left bank cab", "bold red", "full bodied cab"),
        e("Merlot", "right bank", "st emilion", "pomerol", "soft red", "plummy red", "velvety red", "merlot grape", "classic merlot"),
        e("Pinot Noir", "pinot", "red burgundy", "burgundy red", "bourgogne", "willamette pinot", "light red", "spatburgunder", "oregon pinot"),
        e("Sauvignon Blanc", "sauv blanc", "sancerre", "marlborough sauv", "pouilly fume", "fume blanc", "crisp white", "nz sauv", "sb"),
        e("Pinot Grigio", "pinot gris", "grauburgunder", "pg", "italian pinot", "alsace pinot gris", "gris", "light italian white", "veneto white"),
        e("Riesling", "dry riesling", "kabinett", "spatlese", "mosel riesling", "alsace riesling", "finger lakes riesling", "niagara riesling", "trocken"),
        e("Rosé", "rose wine", "provence rose", "pink wine", "blush", "frose", "rosato", "rosado", "dry rose"),
        e("Champagne", "bubbly", "french sparkling", "dom perignon", "veuve", "moet", "brut", "blanc de blancs", "krug"),
        e("Prosecco", "glera", "italian bubbly", "valdobbiadene", "spumante", "frizzante", "brunch bubbles", "mimosa wine", "aperol bubbles"),
        e("Tequila", "blanco", "reposado", "anejo", "patron", "casamigos", "don julio", "blue agave", "espolon"),
        e("Whiskey", "whisky", "blended whiskey", "jack daniels", "johnnie walker", "amber spirit", "brown liquor", "dram", "neat pour"),
      ],
      tooClever: [
        e("Icewine", "eiswein", "vidal icewine", "cabernet franc icewine", "riesling icewine", "niagara icewine", "frozen grape wine", "inniskillin", "canada dessert wine"),
        e("Moscato", "muscat", "moscato dolce", "moscato d asti", "sweet white", "fizzy moscato", "asti spumante", "asti", "muscat blanc"),
        e("Malbec", "mendoza malbec", "argentinian red", "cahors", "cot", "purple red", "steak red", "black wine", "andes red"),
        e("Syrah", "shiraz", "northern rhone", "barossa shiraz", "hermitage", "cote rotie", "peppery red", "aussie shiraz", "cornas"),
        e("Cabernet Franc", "cab franc", "chinon", "bourgueil", "niagara cab franc", "bell pepper red", "loire red", "franc", "bouchet"),
        e("Soju", "chamisul", "jinro", "korean spirit", "green bottle", "peach soju", "grapefruit soju", "yogurt soju", "chum churum"),
        e("Sake", "nihonshu", "junmai", "daiginjo", "ginjo", "rice wine", "japanese rice wine", "nigori", "honjozo"),
      ],
      schooler: [
        e("Gewürztraminer", "gewurz", "traminer", "lychee white", "aromatic white", "spicy white", "alsace gewurz", "floral white"),
        e("Cava", "spanish sparkling", "freixenet", "codorniu", "macabeo", "xarello", "parellada", "corpinnat", "penedes bubbles"),
        e("Vidal", "vidal blanc", "hybrid grape", "niagara vidal", "canadian white", "crisp vidal", "late harvest vidal", "ontario white", "french hybrid"),
        e("Tempranillo", "rioja", "ribera del duero", "tinto fino", "ull de llebre", "crianza", "reserva", "gran reserva", "spanish red"),
        e("Nebbiolo", "barolo", "barbaresco", "langhe", "piedmont red", "king of wines", "tar and roses", "gattinara", "roero"),
        e("Grenache", "garnacha", "chateauneuf du pape", "cotes du rhone", "gsm", "priorat", "cannonau", "cdp", "southern rhone"),
        e("Margarita", "marg", "frozen marg", "spicy marg", "lime tequila", "cadillac marg", "salt rim", "paloma cousin", "agave sour"),
      ],
      rare: [
        e("Late Harvest Wine", "late harvest", "vendanges tardives", "botrytis", "noble rot", "sweet riesling harvest", "golden dessert", "autumn harvest wine", "sticky wine"),
        e("Sauternes", "chateau d yquem", "yquem", "barsac", "bordeaux dessert", "honey wine bordeaux", "semillon sweet", "french dessert wine", "golden sauternes"),
        e("Tokaji", "tokay", "aszu", "hungarian dessert", "furmint", "puttonyos", "royal wine", "wine of kings", "eszencia", "tokaji aszu"),
        e("Beaujolais", "gamay", "beaujolais nouveau", "morgon", "fleurie", "moulin a vent", "cru beaujolais", "brouilly", "banana red"),
        e("Grüner Veltliner", "gruner", "gv", "gruvee", "austrian white", "wachau", "kamptal", "white pepper white", "kremstal"),
        e("Albariño", "alvarinho", "rias baixas", "galician white", "seafood white", "saline white", "minho white", "salty white"),
        e("Chenin Blanc", "chenin", "vouvray", "savennieres", "steen", "south african white", "loire white", "quincy chenin", "honeysuckle white"),
      ],
      deepCut: [
        e("Bordeaux Blend", "meritage", "left bank", "pauillac", "margaux", "saint julien", "pessac leognan", "medoc", "claret"),
        e("Niagara Sparkling", "trius brut", "hinterland", "13th street", "henry of pelham", "cuvee catharine", "ontario sparkling", "bench bubbly", "pelee island fizz"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
  {
    id: "q-37-ice-cream-flavor",
    promptText: "Name an ice cream flavor we’ve tried.",
    featuredBestAnswer: '', // TODO: Assign One in a Beebillion featuredBestAnswer
    answers: {
      plankton: [
        e("Vanilla", "vanilla bean", "french vanilla", "madagascar vanilla", "old fashioned vanilla", "tahitian vanilla", "cream vanilla", "classic white", "bean scoop"),
        e("Chocolate", "milk chocolate", "fudge chocolate", "dutch chocolate", "cocoa", "triple chocolate", "belgian chocolate", "classic choco", "choco scoop"),
        e("Strawberry", "fresh strawberry", "berry cream", "summer berry", "strawberry swirl", "pink scoop", "real strawberry", "strawb", "berry scoop"),
        e("Cookies & Cream", "oreo", "cookies n cream", "cnc", "cookie crunch", "oreo crumble", "sandwich cookie", "biscuit cream", "black and white cookie"),
        e("Matcha", "green tea", "uji matcha", "japanese green tea", "ceremonial matcha", "matcha latte", "kyoto green", "matcha cream", "earthy green"),
        e("Mango", "alphonso mango", "mango sorbet", "ripe mango", "tropical mango", "yellow mango", "mango cream", "summer mango", "champagne mango"),
        e("Chocolate Chip", "stracciatella", "vanilla chip", "choc chip", "choco flecks", "fudge flakes", "italian chip", "milk chip", "crisp chip"),
        e("Neapolitan", "three stripe", "harlequin", "tri color", "choco van strawb", "trio tub", "classic trio", "striped tub", "italian trio"),
      ],
      tooClever: [
        e("Pistachio", "bronte pistachio", "sicilian pistachio", "roasted pistachio", "green nut", "pistachio gelato", "nutty green", "salted pistachio", "almond pistachio"),
        e("Black Sesame", "kurogoma", "goma", "charcoal sesame", "roasted sesame", "grey scoop", "toasted sesame", "sesame swirl", "black seed"),
        e("Ube", "purple yam", "halaya", "filipino purple", "ube macapuno", "violet yam", "ube swirl", "yam gelato", "purple scoop"),
        e("Coffee", "espresso", "java", "mocha", "cold brew", "cappuccino", "latte", "cafe au lait", "roasted bean"),
        e("Butter Pecan", "toasted pecan", "maple pecan", "southern nut", "buttered nut", "pecan praline", "brown butter pecan", "caramel pecan", "pecan swirl"),
        e("Strawberry Cheesecake", "ny cheesecake", "graham swirl", "berry cheesecake", "cream cheese berry", "cheesecake chunks", "crust crumble", "tangy berry cream", "cheesecake bite"),
      ],
      schooler: [
        e("Taro", "purple root", "taro milk", "boba taro", "sweet taro", "taro paste", "dasheen", "creamy taro", "pacific taro"),
        e("Bingsu / Milk", "hokkaido milk", "sweet milk", "condensed milk", "patbingsu", "korean milk", "snow milk", "fior di latte", "pure milk"),
        e("Lemon Sorbet", "limone", "citrus sorbet", "tart lemon", "italian lemon", "amalfi lemon", "zesty lemon", "lemon ice", "sicilian lemon"),
        e("Peach", "white peach", "fuzzy peach", "georgia peach", "peaches and cream", "summer peach", "yellow peach", "stone fruit", "bellini scoop"),
        e("S'mores", "graham marshmallow", "campfire", "toasted marshmallow", "graham cracker", "firepit", "marshmallow fudge", "hershey camp", "smoke mallow"),
        e("Red Bean", "azuki", "anko", "ogura", "sweet bean", "japanese bean", "hongdou", "taiyaki filling", "red bean paste"),
        e("Yuzu", "japanese citrus", "yuzu sorbet", "yuzu honey", "sour citrus", "bright yuzu", "kochi yuzu", "tangy yuzu", "yuzu peel"),
        e("Thai Tea", "cha yen", "thai milk tea", "orange tea", "spiced orange", "boba tea scoop", "star anise tea", "condensed tea", "thai iced tea"),
        e("Earl Grey", "bergamot", "london fog", "black tea lavender", "tea cream", "british tea", "citrus tea", "lady grey", "afternoon tea"),
      ],
      rare: [
        e("White Chocolate Raspberry", "white choc rasp", "berry truffle", "ivory berry", "raspberry ripple white", "tuxedo berry", "velvet berry", "swirled berry", "haagen berry"),
      ],
      deepCut: [
        e("Melona", "korean melon", "green melon", "honeydew bar", "binggrae", "cantaloupe", "rockmelon", "creamy melon", "summer melon"),
      ],
      beebillion: [], // TODO: Assign One in a Beebillion answer(s)
    },
  },
];

export function getQuestionById(id: string | null): RelationshipQuestion | undefined {
  if (!id) return undefined;
  return QUESTIONS.find((q) => q.id === id);
}
