/**
 * Curated lowercase English word pools and structured drill templates
 * supporting Courses 2–4 (Word Fluency, Capitals & Punctuation, Numbers & Symbols).
 */

function parseWords(raw: string): string[] {
  const seen = new Set<string>();
  const words: string[] = [];
  for (const token of raw.split(/\s+/)) {
    const clean = token.trim().toLowerCase();
    if (clean.length > 0 && /^[a-z]+$/.test(clean) && !seen.has(clean)) {
      seen.add(clean);
      words.push(clean);
    }
  }
  return words;
}

/** Unit 2.1 Lesson 1: Short, comfortable, home-row-heavy words (2–4 letters) */
export const SHORT_HOME_WORDS: readonly string[] = parseWords(`
as at an all add ask dad sad lad had has gas ash fall hall half glad flag
dash flash fast last land hand sand dark hard half talk walk tall hall
call fall ball small shall hold gold good food look took book hook cook
kind find mind wind wild hold sold fold told bold cold make take wake
lake sake bake cake like side hide ride wide said laid paid maid
stay play gray clay flat flag glad plan scan span snap slap flap
`);

/** Unit 2.1 Lesson 2: Ultra-common 2–3 letter words */
export const SHORT_COMMON_2_3_WORDS: readonly string[] = parseWords(`
the and for are but not you all can her was one our out day get has him
his how man new now old see two way who boy did its let put say she too
use big run top end far own set try ask off yes yet air car cut eat eye
few got hot job key low may pay red sit six sun ten win add age ago arm
art bad bag bar bed bit box bus buy cup dog dry ear fit fly fun hat hit
ice law lay leg lie lot map mix oil pan pen pet pie pot raw row sea sky
son tax tea tie tip toy van wet act aim any app bet bow cap cat cow cry
dam dig dim dip dot due dug era fan fat fed fig fin fix fog fox fry gap
gas gum gun guy gym ham hay hen hid hip hug hum hut ill ink inn jam jar
jaw jet jog joy jug kid kit lab lap lid lip log mad mat men met mob mod
mom mop mud mug nap net nod nor nut oak oar oat odd opt orb ore owl pad
pal pat paw pea peg per pig pin pit ply pod pop pro pub pug pun pup rag
ram ran rap rat ray rib rid rig rim rip rob rod rot rub rug rum rut rye
sag sap sat saw sax sob sod spa spy sub sum sup tab tag tan tap tar tat
ugh urn vat vet vex via vie vow wad wag wan wax web wed wee wig wit woe
wok won woo yak yam yap yaw yea yew yin yon zap zen zip zoo
`);

/** Unit 2.1 Lesson 3: Common 4-letter words */
export const SHORT_COMMON_4_WORDS: readonly string[] = parseWords(`
that with have this will your from they know want been good much some
time very when come here just like long make many more only over such
take than them well were work back call came down each even find five
four give hand head help high home keep kind last left life line live
look made mind most move must name near need next open part play read
real room same seem show side soon stay stop sure talk tell turn used
walk week went what wide word year also area away best blue body book
both care case city cold dark data days deal deep door done draw drop
east easy edge else ever face fact fall fast feel feet felt fill film
fine fire fish flat flow food foot form free full game girl glad goal
gold gone grew grow hair half hall hard hear heat held hill hold hope
hour huge idea into iron item join jump kept king knew lack lady lake
land late lead less list load lock loss lost loud love luck main mark
mass meal mean meat meet mile milk miss mode moon neck news nice nine
none noon note once pack page paid pain pair park pass past path peak
pick plan plus poem pool poor port post pull pure push race rain rank
rare rate rest rich ride ring rise risk road rock role roll roof root
rope rose rule rush safe said sail sale salt sand save seat seed seek
self sell send sent ship shoe shop shot shut sick sign sing sink site
size skin slip slow snow soft soil sold song sort soul spot star step
suit tail tall tape task team tear term test text thin thus tiny told
tone took tool tour town tree trip true tube type unit upon vast view
vote wait wake wall warm warn wash wave weak wear west wild wind wine
wing wire wise wish wood yard zero zone
`);

/** Unit 2.2 Lesson 5: Everyday 4–6 letter words with smooth hand alternation */
export const MEDIUM_BALANCED_WORDS: readonly string[] = parseWords(`
about world their would there could other which think right light night
sight might fight point sound round found south north month panel ivory
angle flame shake shape share shore short signs since sixth sixty skill
sleep slide small smart smile smoke solid solve sorry space spare speak
speed spend spent split spoke sport staff stage stake stand start state
steam steel stick still stock stone stood store storm story strip stuck
study stuff style sugar suite super sweet table taken taste teach thank
theme thick thing third those three threw throw tight times tired title
today topic total touch tough tower track trade train treat trend trial
tried truck truly trust truth twice under union unity until upper upset
urban usage usual valid value video visit vital voice waste watch water
wheel where while white whole whose woman women write wrong wrote yield
young youth actor adult agent agree ahead alarm album alert alike alive
allow alone along alter among ample angel anger angle apple apply arena
argue arise armor array aside asset audio audit avoid award aware badly
baker basis beach began begin begun being below bench berry birth black
blade blame blank blast blend bless blind block blood board boost booth
bound brain brand brave bread break breed brick bride brief bring broad
broke brown brush build built bunch burst buyer cabin cable camel canal
candy cargo carry catch cause chain chair chalk charm chart chase cheap
check cheek cheer chest chief child chill china choir chose civic civil
claim class clean clear clerk click cliff climb clock close cloth cloud
coach coast color couch cough count court cover crack craft crane crash
crawl crazy cream creek crisp cross crowd crown crude cruel crush crust
curve cycle daily dance dealt death debut delay delta dense depot depth
diary digit diner dirty disco ditch diver dizzy doubt dough dozen draft
drain drama drank drape drawn dread dream dress dried drift drill drink
drive drone drove drown drunk dryer eager eagle early earth easel eaten
elder elect elite ember empty enemy enjoy enter entry equal equip error
essay ethic evade event every exact exalt excel exist extra fable facet
faith false fancy fatal fault favor feast fence ferry fetch fever fiber
field fiery fifth fifty final fined first fixed fizzy flake flame flank
flash flask fleet flesh flick fling flint float flock flood floor flora
flour fluid fluke flush flute focal focus foggy force forge forth forum
fossil found frame frank fraud fresh fried front frost fruit fudge fully
fungi funny fuzzy
`);

/** Unit 2.2 Lesson 6: Everyday 5–6 letter words with common endings (-ing, -er, -ed, -ly, -al) */
export const MEDIUM_ENDING_WORDS: readonly string[] = parseWords(`
being doing going using maker water paper later never every after under
other inner outer order enter offer power river cover lower owner layer
early daily truly fully badly sadly newly wider safer sober super finer
likely lively lonely lovely slowly softly deeply highly nearly really
surely barely rarely purely merely openly evenly firmly warmly calmly
kindly mildly wildly boldly coldly gladly widely safely calmly called
played worked looked helped walked talked wanted needed turned opened
closed passed stayed placed formed joined picked pushed pulled living
giving taking making coming moving having saying paying laying buying
trying flying drying crying asking acting adding ending eating baking
waking hiking biking typing coding voting noting hoping racing facing
pacing saving waving paving ruling timing naming gaming taming aiming
arming normal formal social global mental dental rental portal mortal
manual annual visual casual actual mutual signal final local total
vital moral royal loyal equal legal metal petal medal pedal canal panel
action nation motion option notion lotion potion ration fusion vision
lesson season reason person prison poison pardon carbon garden hidden
sudden wooden golden broken spoken chosen frozen stolen woven driven
worker driver writer reader leader player singer dancer runner winner
helper keeper seller teller caller walker talker baker maker taker
buffer copper dinner hammer ladder letter manner matter member number
pepper pillar proper rubber runner silver sister summer supper timber
winter wonder yonder
`);

/** Unit 2.3 Lesson 8: Common 6–7 letter everyday words */
export const LONG_6_7_WORDS: readonly string[] = parseWords(`
another because between country example general however million morning
nothing outside picture problem program project quality quarter quickly
reading reality receive reflect regular related release remains removed
replace request require resolve respect respond results returns running
science section segment selling sending serious service session setting
several showing silence similar sitting society somehow someone speaker
special station storage strange stretch student subject success suggest
summary support suppose surface teacher telling testing theater therapy
thought through tonight totally touched towards traffic trouble turning
typical uniform unknown unusual updated upgrade usually utility variety
various vehicle venture version veteran victory viewing village visible
waiting walking wanting warning weather website wedding weekend welcome
welfare western whereas whether willing winning without witness working
writing written ability absence academy account achieve acquire address
advance adverse advised adviser against airline airport alcohol alleged
already analyst ancient another anxiety anybody applied arrange arrival
article assault assumed assured attempt attract auction average backing
balance banking barrier battery bearing beating believe beneath benefit
besides biology blanket brother brought burning cabinet caliber calling
capable capital captain caption capture careful carrier caution ceiling
central century certain chamber channel chapter charity charlie charter
checked chicken chronic circuit classes classic climate closing closure
clothes collect college combine comfort command comment compact company
compare compete complex concept concern concert conduct confirm connect
consent consist contact contain content contest context control convert
correct council counsel counter country courage covered creator cricket
crystal culture current cutting dealing decided decline default defense
deficit deliver density deposit desktop despite destroy develop devoted
diamond digital discuss disease display dispute distant diverse divided
drawing dressed driving dynamic eastern economy edition elderly element
engaged enhance essence evening evident exactly examine example excited
exclude exhibit expense explain explore express extreme factory faculty
failing failure fashion feature federal feeling fiction fifteen filling
finance finding fishing fitness foreign forever formula fortune forward
founder freedom further gallery gateway general genetic genuine gigantic
greater hanging heading healthy hearing heavily helpful heritage highway
himself history holding holiday horizon housing however hundred husband
illegal illness imagine imaging improve include initial inquiry insight
install instant instead intense interim involve iterate
`);

/** Unit 2.3 Lesson 9: Sustained 7–9 letter common words */
export const LONG_7_9_WORDS: readonly string[] = parseWords(`
actually addition adjusted advanced affected although analysis anything
approach approval argument arranged assembly assuming athletic attached
attempts attitude audience balanced baseball bathroom becoming behavior
believed benefits birthday boundary breaking breeding bringing broadest
brothers building bulletin business calendar campaign capacity category
ceremony chairman champion changing channels chapters charging checking
chemical children choosing circular civilian clearing clinical clothing
collapse colonial colorful combined commands comments commerce commonly
compared competed compiled complete composed compound computer concepts
concerns conclude concrete conflict confused congress consider constant
consumer contacts contains contents continue contract contrary contrast
controls convince corridor coverage creating creative creature criminal
critical crossing cultural currency customer database daughter daylight
deadline deciding decision declared decrease deferred definite delicate
delivery demanded departed depended describe designed designer detailed
detected dialogue diameter directly director disabled disaster disclose
discount discover disorder dispatch displays disputes distance distinct
district dividend division doctrine document domestic dominant dominate
doubtful dramatic dressing dropping duration dynamics earnings economic
educated efficacy eighteen election electric eligible emerging emphasis
employee employer enabling enclosed encoding enormous entirely entrance
envelope equality equation equipped estimate evaluate eventual everyday
everyone evidence exchange exciting excluded executed exercise exhibits
existing expanded expected expenses explicit explored exported exposure
extended external extracts facility familiar featured feedback festival
finished firewall flagship flexible floating followed football forecast
formerly fourteen fraction fragment frequent friendly frontier function
generate generous goodwill governor graduate graphics grateful greatest
guidance handling hardware heritage highland historic homeless homepage
hospital humanity identify identity ideology imperial incident included
increase indicate indirect industry informal informed inherent initiate
innocent inspired instance integral intended interact interest interior
internal interval intimate intranet invasion involved isolated judgment
judicial junction keyboard landlord language laughter learning leverage
lifetime lighting likewise limiting literary location magazine magnetic
maintain majority marginal marriage material maturity maximize meantime
measured medicine medieval memorial merchant midnight military minimize
minister ministry minority mobility modeling moderate momentum monetary
moreover mortgage mountain mounting movement multiple national negative
neighbor nineteen northern notebook numerous observer occasion offering
official offshore operator opponent opposite optimism optional ordinary
organize original overcome overhead overseas overview painting parallel
parental patented patience peaceful periodic personal persuade petition
physical pipeline platform pleasant pleasure politics portable portrait
position positive possible powerful practice precious presence preserve
pressing pressure previous princess printing priority probable probably
producer profound progress property proposal prospect protocol provided
provider province publicly purchase pursuant quantity question rational
reaction received receiver recovery regional register relation relative
relevant reliable reliance religion remember renowned repeated reporter
republic required research reserved resident resigned resource response
restrict revision rigorous romantic sampling scenario schedule scrutiny
seasonal secondly security sensible sentence separate sequence sergeant
shipping shortage shoulder simplify situated slightly software solution
somebody somewhat southern speaking specific spectrum sporting standard
standing standout starting steering straight stranger strategy strength
striking strongly struggle stunning suburban suitable superior supposed
surgical surprise survival sweeping swimming symbolic sympathy syndrome
tactical tailored takeover tangible taxation taxpayer teaching tendency
terminal terrible thinking thirteen thorough thousand together tomorrow
touching tracking training transfer traveled treasury triangle tropical
turnover ultimate umbrella universe unlawful unlikely valuable variable
vertical violence volatile warranty weakness weighted whatever whenever
wherever wildlife wireless withdraw woodland workshop yourself
`);

/** Unit 2.4 Lesson 11: Same-finger sequences & double-letter common words */
export const TRICKY_SAME_FINGER_WORDS: readonly string[] = parseWords(`
necessary different committee community recommend accommodate successful
occurrence excellence especially accelerate accessible acceptable
accountant collection connection correction difference difficulty
efficiency experience expression government impression incredible
management middleware millennium newsletter occupation opposition
permission possession preference processing production profession
protection recreation reflection regression repetition resolution
restaurant screenshot settlement suggestion supplement technology
tomorrow tournament transition tremendous understand unforeseen
university watercolor wilderness withdrawal bookkeeper butterflies
challenging coefficient communicate competition concentrate consequence
consistency constituted coordinated correspond counterpart credibility
curriculum definitely department depression development dictionary
discipline discussion distribute electrical electronic elementary
eliminated employment encouraged engagement enterprise enthusiasm
environment equivalent essential established evaluation eventually
everything everywhere exaggerate excitement executable exhibition
experiment address balloon barrier battery session mission passion
passage message village college proceed succeed account million
billion traffic trigger flicker wrapper gripper stepper slipper
scanner planner spinner thinner cleaner greener sweeter greater
brighter stronger stranger december november september remember
center recent decent accent accept except expect decade decide
service surface science silence balance advance finance enhance
produce reduced noticed brushed crushed trusted frosted roasted
`);

/** Unit 2.4 Lesson 12: One-hand heavy & outer-finger (pinky/ring/z/q/x) common words */
export const TRICKY_ONE_HAND_WORDS: readonly string[] = parseWords(`
stewardess watercraft afterwards extraordinary sweater greater created
started average garbage address dessert express quarter request require
retrace scatter steward surface textbook traffic warrant welfare western
wrapped million opinion minimum monitor pumpkin polygon olympic
monopoly journal highway holiday illness inquire journey jumping kingdom
knuckle morning phoenix physics pioneer plummet polymer popular portion
quality quantum quickly quieted zoology zephyrs zipping puzzled drizzle
squeeze buzzing jazzing maximum complex context example execute exhaust
exhibit explain explore exports extreme texture mixture fixture anxiety
oxygen symptom mystery rhythm bicycle typical crystal dynamic pyramid
abstract cascade terrace veteran reserve deserve reverse observe
preserve barefoot waterfall wasteland spacecraft database feedback
steadfast steadily rewarded recorded degraded defeated greatest
deferred referred inferred transfer carefree carefree wardrobe hardware
software monopoly lollipop homonym minimum opinion union onion pupil
pumpkin opinion nylon lymph hymn glyph kiosk koala kayak khaki khaki
quizzical sequence eloquent frequent banquet conquer bouquet marquee
puzzling sizzling dazzling frizzling nuzzling guzzling
`);

/** Unit 2.4 Lesson 13: Long everyday 9–12 letter vocabulary */
export const TRICKY_LONG_VOCAB_WORDS: readonly string[] = parseWords(`
information development environment performance application opportunity
organization perspective temperature comfortable independent interesting
maintenance photography possibility publication recognition requirement
responsible significant traditional transaction understanding
achievement advertising alternative anniversary appointment appropriate
arrangement association atmospheric celebration certificate challenging
collections combination comfortable commentator commercials commissions
commitments communicate communities comparative competition competitive
compilation complicated composition concentrate conclusions conditional
conferences connections consequence considering consistency constitutes
constructed consumption continental continuously contrasting contributed
contributor controlling controversy convenience conventions convergence
cooperation coordinator corporation correlation corresponds counterpart
countryside credentials declaration definitions delegations demonstrate
departments description designation destination destruction determining
diagnostics differences dimensional directories disappeared disciplines
discoveries discussions distributed documentary downloading educational
effectively electronics eligibility elimination emergencies emphasizing
encouraging engineering enhancement enrollments enterprises entertainer
equilibrium essentially established evaluations examination exceedingly
exceptional exclusively expectation expeditions experienced experiments
explanation exploration expressions extensively facilitated fascinating
flexibility foundations frustration fundamental generations governments
grandmother grandfather headquarter highlighted hospitality imagination
immediately immigration implemented implication importantly impressions
improvement incorporate independent indications individuals inevitably
influential ingredients initiatives innovations inspections inspiration
installment institution instruction instruments integration intelligent
interaction interactive interesting interpreted interrupted interviews
introducing investigate investments invitations involvement journalists
legislation limitations maintenance managements manufacture marketplace
mathematics measurement medications memberships merchandise methodology
microscopes millimeters motivations motorcycles nationality negotiation
neighborhood newsletters nominations nonetheless obligations observation
occupations occurrences operational opportunity orientations originating
outstanding overarching overwhelmed participate partnership percentages
performance permissions personality perspective philosopher photography
placeholder playgrounds populations possibility potentially practically
precautions predictions preferences preliminary preparation
presentations presidency prestigious probability proceedings productions
professions programming progression prohibition projections prominently
proportions proposition prosecution prospective protections psychiatric
publication punctuation purchasing qualitative quarterback questioning
radioactive readability realization rearranging recognition recommended
reconciling recreations recruitment referencing reflections refreshment
regulations reinforce reliability reluctantly remembering replacement
replication represented reproducing reputations requirement researchers
reservation residential resolutions respectable respondents responsible
restaurants restoration restriction retirements revelations revolutions
safeguards scholarship screenshots secretaries settlements shareholder
shortcoming significant simulations smartphones snowboarding solidarity
specialized spectacular speculation sponsorship spreadsheet stabilizing
stakeholder standardize statistical storyteller straightforward
streamlined subscribers subsequently substantial substituted subtraction
suggestions summarizing supermarket supervision supplements surrounding
sustainable sympathetic synchronize systematically technicians
technological telecommute temperature terminology testimonial
thanksgiving theoretical therapeutic thermometer thoughtfully
thunderstorm tournaments traditional transaction transformed transitions
translation transparent transporter tremendous trustworthy unbelievable
uncomfortable underground underneath understanding undertaking
unfortunate unification unnecessary unpleasant unpredictable unsupported
vaccinations validations variability vegetables versatility viewpoints
volunteered warehousing waterfalls weatherproof weightlifting widespread
wilderness wonderfully workstations worldwide worthwhile
`);

/** Course 3 Unit 1: Left-hand capitalized words (require Right Shift) */
export const LEFT_CAP_WORDS: readonly string[] = [
  "Fast", "Safe", "Desk", "Read", "Team", "Game", "Work", "Best", "Care", "Time",
  "Free", "Good", "Dark", "Star", "Tree", "West", "East", "Blue", "Cold", "Warm",
  "Calm", "Draw", "Drop", "Fact", "Fall", "Feel", "Fire", "Fish", "Flat", "Flow",
  "Food", "Form", "Full", "Gift", "Glad", "Goal", "Gold", "Grow", "Quick", "Quiet",
  "Rain", "Rest", "Rich", "Ride", "Ring", "Rise", "Road", "Rock", "Room", "Rose",
  "Rule", "Sand", "Save", "Seat", "Seed", "Send", "Ship", "Shop", "Show", "Side",
  "Sign", "Site", "Size", "Snow", "Soft", "Song", "Spot", "Stay", "Step", "Stop",
  "Sure", "Take", "Talk", "Task", "Tell", "Test", "Text", "That", "Then", "This",
  "Town", "Trip", "True", "Turn", "Vast", "View", "Vote", "Wait", "Wake", "Walk",
  "Wall", "Wave", "Week", "Well", "What", "When", "Wide", "Wild", "Wind", "Wing",
  "Wire", "Wise", "Wish", "Wood", "Zero", "Zone", "April", "August", "Berlin",
  "Boston", "Brazil", "Canada", "Coffee", "Design", "Dinner", "Dragon", "Driver",
  "Energy", "Engine", "Family", "Father", "Flower", "Forest", "Friday", "Friend",
  "Garden", "Global", "Guitar", "Quarter", "Rocket", "River", "Screen", "Season",
  "Second", "Shadow", "Silver", "Simple", "Spring", "Street", "Summer", "Sunday",
  "System", "Table", "Target", "Ticket", "Travel", "Tuesday", "Valley", "Vector",
  "Velvet", "Vessel", "Vision", "Volume", "Walter", "Water", "Wealth", "Window",
  "Winter", "Wizard", "Wonder", "Writer", "Zebra",
];

/** Course 3 Unit 1: Right-hand capitalized words (require Left Shift) */
export const RIGHT_CAP_WORDS: readonly string[] = [
  "Just", "Kind", "Look", "Home", "Plan", "Note", "Make", "Open", "Mind", "Year",
  "Hand", "Head", "Help", "High", "Hill", "Hold", "Hope", "Hour", "Huge", "Idea",
  "Into", "Iron", "Item", "Join", "Jump", "Keep", "King", "Knew", "Lake", "Land",
  "Last", "Late", "Lead", "Left", "Less", "Life", "Like", "Line", "Link", "List",
  "Live", "Load", "Lock", "Long", "Loud", "Love", "Luck", "Main", "Many", "Mark",
  "Meal", "Mean", "Meet", "Mile", "Milk", "Miss", "Mode", "Moon", "More", "Most",
  "Move", "Much", "Must", "Name", "Near", "Neck", "Need", "News", "Next", "Nice",
  "Nine", "None", "Noon", "Only", "Over", "Pack", "Page", "Paid", "Pair", "Park",
  "Part", "Pass", "Past", "Path", "Peak", "Pick", "Play", "Plus", "Poem", "Pool",
  "Port", "Post", "Pull", "Pure", "Push", "Yard", "Young", "Youth", "Harbor",
  "Health", "Height", "Helper", "Hidden", "Hockey", "Honest", "Horizon", "Humble",
  "Island", "Jacket", "January", "Journal", "Journey", "July", "June", "Jungle",
  "Keeper", "Kernel", "Kettle", "Keynote", "Kitchen", "Knight", "Ladder", "Laptop",
  "Launch", "Leader", "League", "Legend", "Lesson", "Letter", "Library", "Linear",
  "Liquid", "Listen", "London", "Magnet", "Manual", "March", "Market", "Master",
  "Matrix", "May", "Meadow", "Melody", "Member", "Memory", "Mentor", "Method",
  "Middle", "Mirror", "Modern", "Moment", "Monday", "Motion", "Mount", "Museum",
  "Nation", "Nature", "Nearby", "Needle", "Network", "Normal", "North", "Notion",
  "Novel", "Number", "Object", "Ocean", "October", "Office", "Online", "Option",
  "Orange", "Orbit", "Order", "Origin", "Output", "Owner", "Palace", "Panel",
  "Paper", "Parade", "Parent", "Paris", "Partner", "Pattern", "Pencil", "People",
  "Period", "Person", "Phone", "Photo", "Piano", "Pilot", "Planet", "Player",
  "Pocket", "Poetry", "Point", "Policy", "Polish", "Portal", "Poster", "Powder",
  "Power", "Praise", "Prefix", "Prince", "Print", "Prism", "Prize", "Profit",
  "Prompt", "Proper", "Public", "Pulse", "Purple", "Puzzle", "Yellow", "Yogurt",
];

/** Course 3 Unit 1 Lesson 5: Mixed-case phrases (no punctuation yet) */
export const MIXED_CASE_PHRASES: readonly string[] = [
  "The morning train left London on Monday and arrived in Paris before noon",
  "Sam and Maya met at Harbor Park to review the Spring launch plan",
  "Good habits build steady speed across Home Top and Bottom rows",
  "Claire packed her Laptop Notebook and Coffee before walking to Central Station",
  "Every Friday afternoon David and Nina practice Piano and Guitar together",
  "In April and May the Valley Garden turns bright Green and Gold",
  "Alex drove North along River Road toward Pine Ridge and Silver Lake",
  "Focus on Opposite Shift rhythm while typing Names Places and Months",
  "Olivia wrote a clear Summary for the October Product Design review",
  "Both Teams finished the Winter Project ahead of the Friday schedule",
  "Marcus sent Elena the updated Map for the Tokyo and Kyoto trip",
  "Steady Finger control makes Capital Letters feel Smooth and Natural",
];

/** Course 3 Unit 2 Lesson 6: Comma & Period sentences */
export const COMMA_PERIOD_SENTENCES: readonly string[] = [
  "red, blue, green, gold.",
  "fast, calm, steady, clear.",
  "first, check your posture, then begin.",
  "The sun rose early, and the air felt cool.",
  "Keep your wrists relaxed, your eyes ahead, and your rhythm even.",
  "We packed bread, cheese, apples, and warm tea.",
  "After the rain stopped, the street dried quickly.",
  "Sam opened the door, smiled, and stepped outside.",
  "Small habits matter, especially when building real speed.",
  "On Monday, Maya visited the market, bought fresh fruit, and walked home.",
  "Slow down for tricky words, then build speed again.",
  "The train slowed, reached the platform, and came to a gentle stop.",
  "Clean accuracy comes first, and smooth speed follows naturally.",
  "In winter, the days grow short, crisp, and quiet.",
];

/** Course 3 Unit 2 Lesson 7: Apostrophe & Double Quote sentences */
export const QUOTE_APOSTROPHE_SENTENCES: readonly string[] = [
  "it's don't we're you'll can't won't that's here's",
  "\"keep going\" \"stay calm\" \"good work\" \"nice pace\"",
  "It's easier when you don't rush the keys.",
  "Sam's notebook says \"focus on clean rhythm\" at the top.",
  "We're ready, and we'll start as soon as everyone's here.",
  "She called it \"the quietest morning of the year\" with a grin.",
  "Don't look down if you're unsure of a reach.",
  "Maya's coach reminded her, \"accuracy always beats haste.\"",
  "That's why they've kept the same simple rule, \"steady wins.\"",
  "You'll notice it's much smoother once your hands stay anchored.",
  "He whispered \"watch this\" and typed the whole line cleanly.",
  "I'm sure today's drill isn't as tough as yesterday's.",
];

/** Course 3 Unit 2 Lesson 8: Colon & Question Mark sentences */
export const COLON_QUESTION_SENTENCES: readonly string[] = [
  "Note: ready? Goal: accuracy? Plan: start now.",
  "Tip: hold Left Shift for both colons and question marks.",
  "Where did we leave the map? Check the table.",
  "Next step: breathe, relax, and type smoothly.",
  "Can you feel the difference? Notice how steady your right hand stays.",
  "Agenda: warm up, review weak keys, and finish strong.",
  "Why rush a line when clean flow feels better?",
  "Reminder: use Left Shift for right hand punctuation.",
  "Which path should we take? The shorter trail or the ridge?",
  "Status: complete. Ready for the next round?",
  "Rule: keep your left pinky ready for Left Shift.",
  "Did Sam bring the keys? Check the front pocket.",
];

/** Course 3 Unit 2 Lesson 9: Dialogue, lists & mixed punctuation */
export const DIALOGUE_PUNCTUATION_SENTENCES: readonly string[] = [
  "She asked, \"Are we ready to begin?\"",
  "Pack three items: water, fruit, and a warm jacket.",
  "\"It's simple,\" Sam said, \"keep your pace steady.\"",
  "Wait: didn't Maya mention the trail? Yes, she's been there.",
  "Menu: soup, salad, fresh bread, and herbal tea.",
  "\"Where's the station?\" he asked. \"Just past the bridge.\"",
  "Note: don't skip the warm up, even when you're in a hurry.",
  "\"Can we try one more round?\" \"Of course, let's go.\"",
  "Today's focus: smooth shifts, clean commas, and crisp endings.",
  "\"What's next?\" Elena asked, glancing at the board.",
];

/** Course 3 Unit 2 Lesson 10: Full Capitals & Punctuation Review */
export const FULL_PUNCTUATION_REVIEW_SENTENCES: readonly string[] = [
  "Maya asked, \"Did you finish today's notes?\" Sam smiled: \"Almost done.\"",
  "Here's the plan: start slow, stay accurate, and let speed grow.",
  "\"Where's the nearest cafe?\" asked David. \"Right past Oak Street, near the park.\"",
  "Remember this rule: clean form isn't slow, it's reliable.",
  "We brought everything: maps, snacks, extra water, and Sam's camera.",
  "\"Can you hear the rain?\" she asked. \"Yes, it's pouring outside.\"",
  "Coach's tip: don't tense your shoulders, and keep both pinkies light.",
  "At noon, Claire wrote: \"Phase one is complete. Ready for phase two?\"",
  "\"Why did the train stop?\" \"Just a quick signal check, we'll move soon.\"",
  "Good typing has three parts: posture, rhythm, and calm focus.",
];

/** Course 4 Unit 1 Lesson 6: Realistic unshifted number & word phrases */
export const REAL_WORLD_NUMBER_ITEMS: readonly string[] = [
  "room 14",
  "page 285",
  "year 2026",
  "gate 19",
  "unit 307",
  "450 miles",
  "1280 steps",
  "box 64",
  "floor 12",
  "905 points",
  "line 48",
  "code 7391",
  "port 8080",
  "route 66",
  "24 hours",
  "365 days",
  "100 meters",
  "512 bytes",
  "742 oak",
  "seat 23",
  "lot 908",
  "track 5",
  "1998",
  "2040",
  "6025",
  "3817",
  "4902",
  "1530",
];

/** Course 4 Unit 2 Lesson 11: Real-world mixed number & symbol expressions */
export const REAL_WORLD_SYMBOL_EXPRESSIONS: readonly string[] = [
  "$49",
  "85%",
  "#12",
  "(2026)",
  "alex@mail.com",
  "5 * 8",
  "2^10",
  "Q & A",
  "Save 25%!",
  "Total: $120",
  "Item #408",
  "(90%)",
  "100% ready!",
  "team@work.org",
  "$15.50",
  "(4 * 7)",
  "3^4",
  "R & D",
  "Order #73",
  "Wait!",
  "Done!",
  "50% off!",
  "$3,250",
  "(net 30)",
  "info@site.net",
  "8 * 9",
  "10^6",
  "Art & Design",
  "Ticket #905",
  "Goal: 98%",
  "($64)",
  "Check #1!",
];

/** Course 4 Unit 2 Lesson 12: Comprehensive sentences with all digits & number-row symbols */
export const FULL_NUMBERS_SYMBOLS_SENTENCES: readonly string[] = [
  "Save 25% on Order #408 ($79 total) before 10:30!",
  "Email support@keycoach.org with Ticket #912 (Priority 1).",
  "Check (5 * 8) and 2^6 in Q & A #3: ready?",
  "Room 307 holds 45 guests (90% full) at $12 each.",
  "Send #5 & #6 to sam@mail.com: 100% done!",
  "Note: 3^4 is 81, and (9 * 7) is 63!",
  "Budget (2026): $4,850 for R & D, up 15% from 2025.",
  "Flight #720 leaves Gate 19 at 6:45 (Seat 14).",
  "Score: 98% accuracy & 62 WPM on Drill #10!",
  "Use 1! 2@ 3# 4$ 5% with Right Shift, and 6^ 7& 8* 9( 0) with Left Shift.",
];
