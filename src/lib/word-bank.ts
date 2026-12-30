/**
 * Curated lowercase English word bank (a-z only) for Key Combinations (bigram) drills.
 * Designed to provide strong coverage across common and tricky 2-letter transitions
 * (e.g. ce, th, qu, ch, sh, ck, ph, wh, gh, kn, wr, xt, ct, pt, ie, ei, ou, ea, etc.).
 */
const RAW_WORDS = `
about above abroad absence absent absorb abstract absurd accent accept access
accident account accurate accuse achieve acid acoustic acquire across act action
active actor actual adapt add addition address adjust admire admit adopt adult
advance advice advise affair affect afford afraid after again against age agency
agent agile agree ahead aid aim air aircraft airport aisle alarm album alcohol
alert alien align alike alive all alley allow almost alone along aloud alpha
already also alter always amateur amaze amber ambition amend among amount ample
amuse analyze anchor ancient and angel anger angle angry animal ankle announce
annual another answer ant antenna antique anxiety any apart apology appear apple
apply appoint appraise approach approve april apron arch arctic area arena argue
arise arm armor army around arrange arrest arrive arrow art article artist ascend
ash aside ask asleep aspect aspire assault assemble assert assess asset assign
assist assume assure astonish athlete atlas atom attach attack attain attempt
attend attitude attorney attract auction audience audit august aunt author auto
autumn avail avenue average avoid awake award aware away awesome awful awkward
axis

baby back background backup bacon badge bad baffle bag bagel baggage bail bait
bake balance balcony bald ball ballet balloon ballot bamboo banana band bandage
bank banner banquet bar barber bare bargain bark barn barrel barrier base baseball
basic basin basis basket bass bat batch bath battery battle bay beach beacon bead
beak beam bean bear beard beast beat beauty became because become bed bedroom bee
beef been beer before began begin behalf behave behavior behind being belief
believe bell belong below belt bench bend beneath benefit berry beside best bet
better between beyond bias bicycle bid big bike bill billion bind biology bird
birth biscuit bit bite bitter black blade blame blank blanket blast blaze bleach
bleed blend bless blind blink bliss block blond blood bloom blossom blot blouse
blow blue bluff blunt blur blush board boast boat body boil bold bolt bomb bond
bone bonus book boom boost boot booth border bore born borrow boss both bother
bottle bottom bounce bound bouquet bow bowl box boy brace bracket brag braid
brain brake branch brand brass brave bread break breakfast breast breath breathe
breed breeze brew brick bride bridge brief bright brilliant bring brisk broad
broadcast broccoli broke bronze brook broom brother brought brown browse brush
bubble buck bucket buckle bud budget buffalo buffer buffet bug build bulb bulk
bull bullet bulletin bully bump bunch bundle bunker bunny burden bureau burger
burn burst bury bus bush business busy but butcher butter button buy buzz by

cab cabin cabinet cable cactus cafe cage cake calculate calendar calf call calm
camel camera camp campaign campus can canal cancel cancer candid candle candy
cane cannon canoe canopy canyon cap capable capacity cape capital captain caption
capture car carbon card care career careful cargo carpet carriage carrot carry
cart cartoon carve case cash casino cast castle casual cat catalog catch category
cater cattle caught cause caution cave cease ceiling celebrate celery cell cellar
cement cemetery census cent center central century ceramic cereal certain chain
chair chalk challenge chamber champion chance change channel chaos chap chapel
chapter character charcoal charge charity charm chart charter chase chat cheap
cheat check cheek cheer cheese chef chemical chemistry cherry chess chest chew
chick chicken chief child chili chill chimney chin china chip chirp chocolate
choice choir choke choose chop chord chorus chose chosen chronic chunk church
cider cigar cinema circle circuit circular circus cite citizen city civic civil
claim clam clamp clan clap clarify clarity clash clasp class classic classroom
clause claw clay clean clear clerk clever click client cliff climate climb clinic
clip cloak clock clog clone close closet cloth cloud clove clown club clue clump
clumsy cluster clutch coach coal coast coat coax cobra cock cocoa coconut code
coffee coil coin coincide cold collar collect college collide colony color column
comb combat combine come comedy comet comfort comic comma command commence
comment commerce commercial commit committee common communicate community compact
company compare compass compel compete compile complain complete complex comply
component compose compound comprehend compress comprise compute computer conceal
concede conceive concentrate concept concern concert concise conclude concrete
condemn condense condition conduct cone confer confess confidence confident
confine confirm conflict conform confront confuse congress connect conquer
conscience conscious consensus consent consequence conserve consider consist
console constant construct consult consume contact contain contaminate contemplate
contemporary contend content contest context continent continue contract contrast
contribute control controversy convenient convention converge conversation convert
convey convict convince cook cookie cool cooperate coordinate cop cope copper
copy coral cord core cork corn corner corporate correct correspond corridor
corrupt cost costume cozy cottage cotton couch cough could council counsel count
counter country county couple coupon courage course court cousin cover cow coward
cowboy crab crack cradle craft cram crane crash crate crave crawl crayon crazy
cream create creature credit creek creep crew crib cricket crime criminal crisp
critic critical criticize crop cross crouch crow crowd crown crucial crude cruel
cruise crumb crunch crush crust cry crystal cub cube cucumber cuddle cue cuff
cuisine cultivate culture cup cupboard curb cure curiosity curious curl currency
current curriculum curry curse curtain curve cushion custom customer cut cute
cycle cylinder

dad daffodil dagger daily dairy daisy dam damage damp dance dancer danger
dangerous dare dark darling dart dash data database date daughter dawn day
dazzle dead deaf deal dealer dean dear death debate debris debt debut decade
decay deceit deceive december decent decide decimal decision deck declare
decline decorate decrease dedicate deed deep deer defeat defect defend defense
defer deficiency deficit define definite deflect deform defy degree delay
delegate delete deliberate delicate delicious delight deliver delivery delta
demand democracy democrat demonstrate denial denim dense dental dentist deny
depart department departure depend depict deploy deposit depot depress depth
deputy derive descend describe desert deserve design designer desire desk
despair desperate despite dessert destination destiny destroy destruction detail
detect detective detector determine develop device devil devise devote devour
dew diagram dial dialogue diamond diary dice dictate dictionary did die diesel
diet differ difference different difficult difficulty dig digest digit digital
dignity dilemma diligent dilute dim dime dimension diminish dine diner dining
dinner dinosaur dip diploma diplomat direct direction director dirt dirty
disable disagree disappear disappoint disaster disc discard discern discharge
discipline disclose disco discount discourage discover discovery discreet discuss
discussion disease disgust dish disk dismiss disorder dispatch dispel dispense
disperse displace display dispose dispute disrupt dissolve distance distant
distinct distinguish distort distract distribute district disturb ditch dive
diver diverse diversity divide dividend divine division divorce dizzy do dock
doctor doctrine document dodge doe dog doll dollar dolphin domain dome domestic
dominant dominate donate donkey donor doom door doorway dorm dose dot double
doubt dough dove down downtown dozen drab draft drag dragon drain drama dramatic
drank drape drastic draw drawer drawing dread dream dreary drench dress drew
dried drift drill drink drip drive driver drizzle drop drought drove drown drug
drum drunk dry dual dub duck duct due duel duet dug duke dull dumb dump dune
dunk duplicate durable duration during dusk dust dusty duty dwarf dwell dye
dynamic

each eager eagle ear early earn earnest earth ease easily east eastern easy eat
echo eclipse ecology economic economy edge edible edit edition editor educate
education eel effect effective efficient effort egg ego eight either eject
elaborate elastic elbow elder elect election electric electron elegant element
elephant elevate elevator eleven elf elicit eligible eliminate elite elk elm
else elsewhere embark embarrass embassy embed ember embrace embroider emerge
emergency emit emotion emphasis emphasize empire employ employee employer empty
enable enact enamel encamp enchant enclose encode encounter encourage end
endanger endeavor endless endorse endure enemy energy enforce engage engine
engineer enhance enjoy enormous enough enrich enroll ensure entail enter
enterprise entertain enthusiasm entire entitle entity entrance entry envelope
envy episode equal equation equip equipment equity equivalent era erase erect
erode error erupt escape escort especially essay essence essential establish
estate esteem estimate eternal ethic ethnic evacuate evade evaluate evaporate
eve even evening event eventual ever every everyday everyone everything
everywhere evidence evident evil evoke evolve exact exaggerate exam examine
example exceed excel excellent except exception excess exchange excite exclaim
exclude exclusive excuse execute executive exercise exert exhale exhaust
exhibit exile exist existence exit exotic expand expect expel expend expense
expensive experience experiment expert expire explain explicit explode exploit
explore explosion export expose express extend extension extent exterior external
extra extract extraordinary extreme eye eyebrow

fable fabric face facilitate facility fact factor factory faculty fade fail
failure faint fair fairy faith fake falcon fall false fame familiar family
famine famous fan fancy fang fantastic fantasy far fare farewell farm farmer
farther fascinate fashion fast fasten fat fatal fate father fatigue faucet fault
favor favorite fawn fax fear feast feat feather feature february federal fee
feed feedback feel feet fell fellow felt female fence fend ferment fern ferry
fertile festival fetch fever few fiber fiction fiddle field fierce fiery fifteen
fifth fifty fig fight figure file fill film filter filth final finance financial
find fine finger finish finite fir fire firm first fiscal fish fist fit five fix
fizz fjord fjords flag flake flame flank flap flare flash flask flat flatter
flavor flaw flax flea flee fleet flesh flex flick flight flinch fling flint
flip flirt float flock flood floor flop flora floral florist flour flourish
flow flower flu fluent fluff fluid fluke flush flute flutter flux fly foam
focal focus fog foil fold folk follow fond font food fool foot football
forage forbid force forecast forefather forehead foreign forest forever forge
forget forgive fork form formal format former formula fort forth fortune forty
forum forward fossil foster foul found foundation fountain four fourth fowl fox
fraction fracture fragile fragment fragrance frame framework franchise frank
frantic fraud fray freak free freedom freeze freight french frenzy frequent
fresh fret friction friday fridge friend friendly fright frigid fringe frisk
fritter frog frolic from front frost froth frown froze frozen frugal fruit
frustrate fry fudge fuel fugitive fulfill full fume fun function fund fundamental
funeral fungus funnel funny fur furious furnace furnish furniture further fury
fuse fusion fuss futile future fuzz fuzzy

gadget gag gain galaxy gale gallery gallon gallop gamble game gamma gang gap
garage garbage garden garlic garment garnish gas gash gasp gate gather gauge
gaunt gauze gave gawk gaze gear gecko geezer gel gem gender gene general generate
generous genetic genius gentle genuine geography geology geometry germ gesture
get geyser ghost giant gibbon gift giggle gild gill gilt ginger giraffe girl
gist give glacier glad glade glamor glance gland glare glass glaze gleam glean
glee glen glide glimmer glimpse glint glisten glitter gloat globe gloom glory
gloss glove glow glue glum glut gnat gnaw gnome go goad goal goat gobble goblet
god goddess goggles gold golden golf gondola gone gong good goodbye goods goose
gopher gorge gorgeous gorilla gospel gossip got gouge gourd gourmet govern
government governor gown grab grace graceful gracious grade gradual graduate
graft grain gram grammar grand grandfather grandmother grant grape graph graphic
grapple grasp grass grate grateful gratify gratitude grave gravel gravity gravy
gray graze grease great greed greedy green greet grief grieve grill grim grime
grin grind grip gripe grit grizzly groan grocer grocery groin groom groove
grope gross ground group grouse grove grow growl grown growth grub grudge gruel
gruff grumble grunt guarantee guard guardian guava guess guest guidance guide
guild guilt guilty guitar gulf gull gulp gum gummy gun guru gush gust gut guy
gym gymnast gypsum gypsy

habit habitat hack haddock hag hail hair hairy half hall hallmark halo halt
halve ham hamburger hammer hammock hamper hamster hand handbook handful handicap
handle handsome handy hang hangar happen happy harass harbor hard harden hardly
hardware hardy hare harm harmony harness harp harsh harvest hash haste hasten
hasty hat hatch hate hatred haul haunt have haven havoc hawk hay hazard haze
hazel hazy head headache heal health healthy heap hear heard heart hearth
hearty heat heather heave heaven heavy heckle hectic hedge heed heel heft
hefty height heir held helicopter helium helix hell hello helm helmet help
helper helpful hem hemisphere hemp hen hence herb herd here heritage hermit
hero heroic heron herring hers herself hesitate hexagon hey hibernate hiccup
hickory hid hidden hide hideous high highlight highway hike hilarious hill hilt
him himself hind hinder hinge hint hip hippo hire his hiss historian historic
history hit hitch hive hoard hoarse hoax hobble hobby hockey hoe hog hoist hold
holder hole holiday hollow holly hologram holster holy home homeland homeless
homely homework honest honey honeymoon honor hood hoof hook hoop hoot hop hope
hopeful horizon horn hornet horrible horror horse hose hospice hospital host
hostage hostel hostile hot hotel hound hour house household hover how however
howl hub huddle hue huff hug huge hulk hull hum human humane humble humid humor
hump hunch hundred hung hunger hungry hunk hunt hunter hurdle hurl hurricane
hurry hurt husband hush husk husky hut hybrid hydra hydrant hydrate hydraulic
hygiene hymn hype hyphen hypnosis

ice iceberg icicle icing icon icy idea ideal identical identify identity idiom
idiot idle idol igloo ignite ignore iguana ill illegal illness illuminate
illusion illustrate image imaginary imagine imitate immature immediate immense
immerse immigrant immune impact impair impart impatient impeach impede impel
implement implicate implicit imply import impose impossible impress impression
impressive imprint improve impulse impure in inability inaccessible inaccurate
inactive inadequate incentive inch incident incline include income incoming
incomplete increase incredible incur indeed index indicate indicator indigo
indirect individual indoor induce indulge industry infant infect infer inferior
infinite inflate inflict influence inform informal information infuse ingenious
ingredient inhabit inhale inherit initial initiate inject injure injury ink
inland inlet inn inner innocent innovate input inquire inquiry insect insert
inside insight insist inspect inspector inspire install instance instant instead
instinct institute instruct instrument insult insurance insure intact intake
integer integral integrate integrity intellect intellectual intelligence
intelligent intend intense intensity intent interact interest interfere interior
internal international internet interpret interrupt interval intervene interview
intimate into intricate intrigue intrinsic introduce intuition invade invalid
invaluable invasion invent invention inventory inverse invest investigate
investment investor invisible invite invoke involve inward iodine ion iris iron
irony irradiate irregular irrelevant irresistible irrigate irritable irritate
island isolate issue it item iterate ivory ivy

jab jack jacket jackpot jade jag jagged jaguar jail jalapeno jam jamboree
january jar jargon jasmine jaunt jaw jay jazz jazzy jealous jeans jeep jeer
jelly jellybean jerk jersey jest jester jet jetty jewel jewelry jib jiffy jig
jigsaw jilt jingle jinx job jockey jog join joint joist joke joker jolly jolt
journal journey joust jovial joy joyful joyous jubilant judge judgment judicial
judo jug juggle juice juicy jukebox july jumble jumbo jump jumper junction june
jungle junior juniper junk junta jury just justice justify jut juvenile

kale kangaroo karaoke karate kayak kebab keel keen keep keeper keg kelp kennel
kept kerchief kernel kerosene ketchup kettle key keyboard khaki khakis kick kid
kidnap kidney kill kiln kilo kilogram kilometer kilt kin kind kindle kindly
kindness king kingdom kink kinship kiosk kipper kiss kit kitchen kite kitten
kiwi knack knapsack knead knee kneel knelt knew knickers knife knight knit knob
knock knoll knot know knowledge knuckle koala kookaburra kudos

lab label labor laboratory lace lack lacquer lad ladder lade ladle lady lag
lagoon laid lain lair lake lamb lame lament lamp lance land landfill landing
landlord landmark landscape lane language languish lantern lap lapel lapse
laptop lard large largely lark larva laser lash lass lasso last latch late
lately latent later lateral latest latex lather latin latitude latter lattice
laud laugh laughter launch launder laundry laurel lava lavender lavish law lawn
lawsuit lawyer lax lay layer layman layout lazy lead leader leaf leaflet league
leak lean leap learn lease leash least leather leave lecture led ledge ledger
leech leek leer left leg legacy legal legend legible legion legislate leisure
lemon lend length lengthen lens lent lentil leopard leotard less lessen lesson
lest let lethal letter lettuce level lever levy lewd liars liable liaison liar
libel liberal liberate liberty librarian library license lick lid lie lieu life
lifestyle lifetime lift ligament light lighten lighthouse lightning like likely
liken likewise lilac lilt lily limb limbo lime limit limp linchpin linden line
linear linen liner linger lingo lining link linoleum lint lion lip liquid liquor
lisp list listen lit litany liter literal literary literature lithe litter
little live lively liver livestock livid lizard llama load loaf loan loath loathe
lobby lobe lobster local locate location lock locker locket locomotive locust
lodge loft lofty log logic logical logo loin loiter loll lone lonely long
longitude look loom loop loose loosen loot lop lope lord lore lose loss lost lot
lotion lottery lotus loud lounge louse lousy love lovely lover low lower loyal
lozenge lubricate lucid luck lucky lucrative lug luggage lukewarm lull lullaby
lumber luminous lump lunar lunch lung lunge lure lurid lurk lush lust luster
lute luxury lynx lyric

macaroni macaw mace machine mackerel macro mad madam madden made magazine
magenta maggot magic magical magician magma magnate magnet magnetic magnificent
magnify magnitude magnolia magpie mahogany maid maiden mail maim main mainland
mainly maintain maize majestic majesty major majority make maker makeup male
malice malign mall mallard mallet malt mama mammal mammoth man manage management
manager mandate maneuver mango mangrove mania maniac manicure manifest manifold
manipulate mankind manner manor mansion mantle manual manufacture manure many
map maple mar marathon marble march mare margin marginal marigold marine
marital maritime mark market marmalade maroon marquee marriage marrow marry
marsh marshal marshmallow marsupial mart martial martin martyr marvel marvelous
mascara mascot masculine mash mask mason masquerade mass massacre massage
massive mast master masterpiece mat match mate material maternal math
mathematics matinee matrix matron matter mattress mature maul mauve maverick
maw max maxim maximum may maybe mayhem mayor maze meadow meager meal mean
meander meaning meaningful meant meanwhile measles measure meat mechanic
mechanical mechanism medal meddle media medial median mediate medical medicine
medieval mediocre meditate medium medley meek meet meeting megabyte megaphone
melancholy melee mellow melody melon melt member membrane memento memo memoir
memorable memorial memory men menace mend menial mental mention mentor menu
meow merchandise merchant merciful mercury mercy mere merely merge meridian
merit mermaid merry mesh mess message messenger messy metal metallic metaphor
meteor meter method meticulous metric metro metropolis mezzanine mice micro
microphone microscope microwave mid midday middle midget midnight midst midway
might mighty migrate mild mildew mile mileage milestone military milk mill
millennium millet millimeter million mime mimic mince mind mindful mine mineral
mingle mini miniature minimal minimize minimum mining minion minister minor
minority mint minus minute miracle mirage mire mirror mirth misbehave
miscarriage mischief miserable misery misfire misfortune misgiving mishap
mislead mismatch misplace miss missile missing mission mist mistake mister
mistletoe mistress mistrust misty misunderstand misuse mite miter mitten mix
mixture moan moat mob mobile mobility mobilize mocha mock mode model moderate
modern modest modify modular module mohair moist moisture molar molasses mold
mole molecule molest mollusk molt molten mom moment momentum monarch monastery
monday monetary money mongrel monitor monk monkey monochrome monologue
monopoly monster montage month monthly monument moo mood moody moon moor
moose mop mope moral morale more moreover morgue morning moron morph morsel
mortal mortar mosaic mosque mosquito moss most mostly motel moth mother motif
motion motivate motive motor motto mound mount mountain mourn mouse mousse
mouth move movement movie mow much muck mucus mud muddle muddy muff muffin
muffle mug muggy mulch mule mull mulligan multi multiple multiply multitude
mumble mummy munch mundane municipal mural murder murky murmur muscle muse
museum mush mushroom music musical musician musk musket muslin muss mussel must
mustachioed mustard muster musty mutant mutate mute mutiny mutt mutter mutton
mutual muzzle my myopic myriad myrrh myself mystery mystic myth mythology

nab nag nail naive naked name namely nap nape napkin narcissus narrate
narrative narrow nasal nasty nation national native natural nature naught
naughty nausea nautical naval nave navigate navy near nearby nearly neat nebula
necessary neck necklace nectar need needle needless needy negate negative
neglect negligent negotiate neighbor neighborhood neither neon nephew nerd nerve
nervous nest nestle net network neural neurosis neuter neutral never
nevertheless new newborn newly news newsletter newspaper next nib nibble nice
niche nick nickel nickname niece nifty night nightclub nightmare nil nimble
nine nineteen ninety ninth nip nipple nitrate nitrogen no nobility noble nobody
nod node noise noisy nomad nominal nominate none nonetheless noodle nook noon
noose norm normal north northeast northern northwest nose nostril not notable
notation notch note notebook nothing notice notify notion notorious noun
nourish novel novelty november novice now nowadays nowhere nozzle nuance nub
nuclear nucleus nude nudge nugget nuisance null numb number numeral numeric
numerous nun nurse nursery nurture nut nutmeg nutrient nutrition nutshell
nuzzle nylon nymph

oaf oak oar oasis oat oath oatmeal obedience obedient obey obituary object
objection objective oblige oblique obliterate oblivious oblong obnoxious oboe
obscene obscure observe observer obsess obsession obsolete obstacle obstinate
obstruct obtain obvious occasion occasional occult occupy occur ocean ochre
octagon octave october octopus ocular odd ode odor off offend offense offensive
offer office officer official offset offspring often ogle ogre oh oil oily
ointment ok okay okra old olive olympic omega omelet omen omit omnibus on once
one oneself onion online only onset onto onward onyx ooze opal opaque open
opera operate operation operator opinion opium opponent opportunity oppose
opposite oppress opt optic optical optimal optimism optimist option optional
opulent or oracle oral orange orangutan orate orbit orchard orchestra orchid
ordain ordeal order orderly ordinal ordinary ore organ organic organism
organize orgy orient orientation origin original ornament orphan orthodox
oscillate osprey ostrich other otherwise otter ought ounce our ours ourselves
oust out outbreak outcome outdoor outer outfit outgoing outing outlaw outlet
outline outlook outnumber output outrage outset outside outskirts outstanding
outward outweigh oval ovary ovation oven over overall overcast overcome
overdose overdue overflow overhaul overhead overhear overlap overlook overnight
overpower overrate override overrun oversee overshadow oversight overtake
overthrow overtime overview overwhelm owe owl own owner ox oxide oxygen oyster
ozone

pace pacific pack package packet pact pad paddle paddock padlock pagan page
pageant paid pail pain painful paint painter painting pair pajama palace palate
pale palette pall pallet palm palpable pamper pan pancake panda pane panel pang
panic panorama pansy pant panther pantry pants papa papaya paper paprika parade
paradigm paradise paradox paraffin paragraph parallel paralyze paramedic
parameter paramount paranoid paraphrase parasite parcel parchment pardon pare
parent parenthesis parish park parka parliament parlor parody parole parrot
parse parsley parsnip part partial participate particle particular partly
partner partnership partridge party pass passage passenger passion passive
passport password past pasta paste pastel pastime pastor pastry pasture pat
patch patent paternal path pathetic pathology pathway patience patient patio
patriarch patriot patrol patron patter pattern paunch pauper pause pave
pavilion paw pawn pay payable payment pea peace peaceful peach peacock peak
peal peanut pear pearl peasant peat pebble pecan peck peculiar pedal peddle
pedestal pedestrian pediatric pedigree peek peel peep peer peeve peg pelican
pellet pelt pelvis pen penal penalty penance pencil pendant pending pendulum
penetrate penguin peninsula penitent pennant penny pension pensive pentagon
peony people pep pepper peppermint per perceive percent percentage perception
perch percolate percussion perennial perfect perform performance perfume
perhaps peril period periodic perish perjury perk perm permanent permeate
permission permit perpendicular perpetual perplex persecute persevere persist
person personal personality personnel perspective persuade pertain pertinent
perturb peruse pervade perverse pest pester pesticide pet petal petition
petrify petrol petroleum petty pew pewter phantom pharmacy phase pheasant
phenomenon phial philharmonic philosophy phlegm phobia phoenix phone phonetic
photo photograph phrase physical physician physics piano piazza picador
piccolo pick picket pickle picnic picture pie piece pier pierce pig pigeon
pigment pike pile pilgrim pill pillar pillow pilot pimp pimple pin pinch pine
pineapple ping pink pinnacle pint pinto pioneer pious pip pipe pipeline pique
piracy pirate pirouette pistachio pistol piston pit pitch pitcher pithy pitfall
pity pivot pixel pixie pizza placate place placid plagiarism plague plaid plain
plaintiff plait plan plane planet plank planner plant plantation plaque plasma
plaster plastic plate plateau platform platinum platoon platter plausible play
player playground plaza plea plead pleasant please pleasure pleat pledge plenty
plethora pliable pliers plight plod plop plot plow ploy pluck plug plum plumb
plumber plume plump plunder plunge plural plus plush ply plywood poach pock
pocket pod podium poem poet poetic poetry poignant point poise poison poke
polar pole police policy polio polish polite political politician politics poll
pollen pollute pollution polo polyester polygon polymer polyp pommel pomp
pompous pond ponder pontoon pony poodle pool poop poor pop popcorn pope poplar
poppy popular populate population porcelain porch porcupine pore pork porn
porous porridge port portable portal porter portfolio portion portrait portray
pose posh position positive possess possible post postage postal poster posture
pot potassium potato potent potential pothole potion pottery pouch pounce pound
pour pout poverty powder power powerful practical practice prairie praise
prance prank prawn pray prayer preach preamble precarious precede precedent
precious precipice precise precision preclude precocious predator predecessor
predict predominant preface prefer prefix pregnant prejudice preliminary
prelude premature premier premise premium premonition preoccupy prepare
preposition prerequisite prerogative prescribe presence present presentation
preserve preside president press pressure prestige presume pretend pretext
pretty prevail prevent preview previous prey price prick pride priest primary
primate prime primitive primp prince princess principal principle print printer
prior priority prism prison prisoner privacy private privilege prize pro
probable probe problem procedure proceed process procession proclaim prod
prodigy produce product production profane profess profession professor profile
profit profound profuse program progress prohibit project prologue prolong
prominent promise promote prompt prone prong pronounce proof prop propaganda
propagate propel proper property prophecy prophet proportion proposal propose
proprietor prose prosecute prospect prosper prostate protect protein protest
protocol proton prototype protract protrude proud prove proverb provide
province provision provoke prow prowl proximity proxy prude prudent prune pry
psalm pseudo psyche psychic psychology pub puberty public publication publicity
publish puck pucker pudding puddle puff puffin pug pull pulley pulp pulpit
pulse puma pummel pump pumpkin pun punch punctual puncture pungent punish punk
punt puny pup pupil puppet puppy purchase pure purge purify purity purple
purport purpose purr purse pursue pursuit pus push pussy put putrid putt putty
puzzle pyramid pyre python

quack quad quadruple quaff quagmire quail quaint quake qualify quality qualm
quandary quantify quantity quantum quarantine quarrel quarry quart quarter
quartet quartz quash quasi quaver quay queasy queen queer quell quench query
quest question queue quibble quick quicken quid quiet quill quilt quince
quintet quip quirk quit quite quiver quiz quizzical quota quote quotient

rabbi rabbit rabble rabid race racial rack racket radar radial radiant radiate
radical radio radish radius raffle raft rafter rag rage ragged raid rail
railing railroad rain rainbow raincoat rainy raise raisin rake rally ram
ramble ramp rampage rampart ramshackle ran ranch rancid rancor random rang
range ranger rank ransom rant rap rapid rapier rapport rapt rapture rare rarely
rascal rash rasp raspberry rat rate rather ratify ratio ration rational rattle
raucous ravage rave ravel raven ravenous ravine raw ray rayon raze razor reach
react reaction read reader readily reading ready real realism realistic reality
realize really realm ream reap rear reason reasonable reassure rebel rebellion
rebound rebuff rebuild rebuke rebut recall recant recap recede receipt receive
recent reception recess recipe recipient reciprocal recite reckless reckon
reclaim recline recognize recoil recollect recommend reconcile record recover
recreation recruit rectangle rectify recur recycle red redden redeem redhead
redirect reduce redundant reed reef reek reel refer referee reference refill
refine reflect reform refrain refresh refuge refund refusal refuse refute
regain regal regard regardless regatta regime regiment region register regress
regret regular regulate rehab rehearse reign reimburse rein reindeer reinforce
reject rejoice relapse relate relation relative relax relay release relentless
relevant reliable reliance relic relief relieve religion religious relinquish
relish reluctant rely remain remainder remains remark remarkable remedy
remember remind reminiscent remit remnant remodel remote removal remove renal
render rendezvous renew renounce renovate renown rent repair repay repeal
repeat repel repent repercussion repertoire repetition replace replay replenish
replica reply report repose represent repress reprieve reprimand reprint
reproach reproduce reptile republic repudiate repugnant repulsive reputation
repute request require rescue research resemble resent reservation reserve
reside residence resident residual residue resign resin resist resolute resolve
resonant resort resource respect respective respite respond response
responsible rest restaurant restless restore restrain restrict result resume
resurge retail retain retaliate retard retch retention retina retire retort
retrace retract retreat retrieve retro return reveal revel revenge revenue
revere reverse revert review revile revise revive revoke revolt revolution
revolve revulsion reward rewind rewrite rhapsody rhetoric rhino rhinoceros
rhubarb rhyme rhythm rib ribbon rice rich rickety ricochet rid riddle ride
rider ridge ridicule ridiculous rife riff riffle rifle rift rig right righteous
rigid rigor rile rim rind ring rink rinse riot rip ripe ripen ripple rise risk
risky rite ritual rival river rivet roach road roam roar roast rob robber
robe robin robot robust rock rocket rocky rod rode rodeo rogue role roll
roller roman romance romantic romp roof rook rookie room roomy roost rooster
root rope rosary rose rosemary roster rosy rot rotary rotate rotation rote
rotten rotund rouge rough roulette round rouse rout route routine rove row
rowdy royal rub rubber rubbish rubble ruby ruckus rudder ruddy rude rudiment
rue ruffian ruffle rug rugby rugged ruin rule ruler rum rumble ruminate rummage
rumor rump rumple run runaway rung runner runny runt runway rupture rural ruse
rush rust rustic rustle rusty rut ruthless rye

saber sable sabotage sac saccharin sack sacred sacrifice sad sadden saddle
sadism safari safe safeguard safety saffron sag saga sage said sail sailor
saint sake salad salary sale salient saline saliva sallow salmon salon saloon
salt salty salute salvage salvation same sample sanctify sanction sanctuary
sand sandal sandbag sandbox sandwich sandy sane sang sanity sank sap sapphire
sarcasm sarcastic sardine sari sash sass sat satan satchel satellite satin
satire satisfaction satisfy saturate saturday saturn sauce saucer saucy sauna
saunter sausage savage save savior savor savory saw sawdust saxophone say scab
scaffold scald scale scallop scalp scalpel scam scamper scan scandal scanner
scant scar scarce scare scarecrow scarf scarlet scary scat scatter scenario
scene scenery scent scepter schedule scheme scholar scholarship school science
scientific scientist scimitar scissor scoff scold scoop scoot scooter scope
scorch score scorn scorpion scotch scoundrel scour scourge scout scowl
scramble scrap scrape scratch scrawl scream screech screen screw scribble
scribe scrimmage script scroll scrub scruffy scruple scrutiny scuba scuff
sculpt sculpture scum scurrilous scurry scurvy scythe sea seafood seagull seal
seam seaman seamless sear search season seat seaweed secede seclude second
secondary secrecy secret secretary secrete section sector secular secure
security sedan sedate sediment seduce see seed seek seem seen seep seer seesaw
seethe segment segregate seize seldom select selection self selfish sell seller
seltzer semantic semaphore semblance semester semi semicolon seminar senate
senator send senile senior sensation sense sensible sensitive sensor sentence
sentiment sentinel sentry separate september sequel sequence serene serf surge
serial series serious sermon serpent serum servant serve server service
servile session set setback settle seven seventeen seventy several severe sew
sewage sewer sex shabby shack shackle shade shadow shady shaft shag shah
shake shaky shale shall shallow sham shame shampoo shamrock shank shape
shard share shark sharp sharpen shatter shave shawl she sheaf shear sheath
shed sheen sheep sheer sheet shelf shell shelter shelve shepherd sherbet
sheriff sherry shield shift shimmer shin shine shingle shiny ship shipyard
shirk shirt shiver shoal shock shoddy shoe shone shook shoot shop shore short
shortage shorten shortly shorts shot should shoulder shout shove shovel show
showcase shower shown showy shrank shrapnel shred shrew shrewd shriek shrill
shrimp shrine shrink shrivel shroud shrub shrug shrunk shuck shudder shuffle
shun shunt shut shutter shuttle shy sibling sick sicken sickle side sidewalk
sideways siege sieve sift sigh sight sign signal signature signify silence
silent silhouette silica silicon silk silky sill silly silo silt silver
similar simile simmer simple simplify simply simulate simultaneous sin since
sincere sinew sinful sing singe singer single singular sinister sink sinner
sinus sip siphon sir sire siren sirloin sister sit site situate six sixteen
sixty size sizzle skate skeleton skeptic sketch sketchy skew skewer ski skid
skill skilled skillet skim skimp skin skinny skip skirmish skirt skit skittish
skull skunk sky skylight skyline slab slack slag slain slam slander slang
slant slap slash slate slaughter slave slay sled sledge sleek sleep sleepy
sleet sleeve sleigh slender slept slice slick slid slide slight slim slime slimy
sling slink slip slipper slippery slit slither sliver slob slobber slog slogan
slop slope sloppy slosh slot sloth slouch slough slovenly slow sludge slug
sluggish sluice slum slumber slump slung slunk slur slurp slush sly smack
small smallpox smart smash smatter smear smell smelly smelt smile smirk smite
smith smitten smock smog smoke smoky smolder smooth smother smudge smug smuggle
snack snafu snag snail snake snap snare snarl snatch sneak sneer sneeze snicker
snide sniff sniffle snigger snip snipe sniper snippet snitch snob snoop snooze
snore snorkel snort snout snow snowball snowfall snowman snowy snub snuff snug
snuggle so soak soap soapy soar sob sober soccer sociable social society sock
socket sod soda sodden sodium sofa soft soften soggy soil sojourn solace
solar sold solder soldier sole solemn solicit solid solidarity solitary solitude
solo solstice soluble solution solve solvent somber some somebody somehow
someone something sometime somewhat somewhere son sonar sonata song sonic
sonnet soon soot soothe sop sophomore soprano sorbet sorcerer sordid sore
sorghum sorrow sorry sort sortie sot souffle sough sought soul sound soup sour
source souse south southeast southern southwest souvenir sovereign sow soy soya
spa space spacious spade spaghetti span spandex spangle spaniel spank spar
spare spark sparkle sparrow sparse spasm spat spatchcock spatial spatter
spatula spawn spay speak speaker spear special specialist species specific
specify specimen speck spectacle spectacular spectator specter spectrum
speculate speech speed speedy spell spend spent sperm spew sphere spice spicy
spider spiffy spigot spike spill spin spinach spinal spindle spine spineless
spinneret spiny spiral spire spirit spiritual spit spite spittle splash spleen
splendid splendor splice splint splinter split splotch splurge splutter spoil
spoke spokesman sponge spongy sponsor spontaneous spoof spook spooky spool
spoon spoor sporadic spore sport spot spotlight spouse spout sprain sprang
sprawl spray spread spree sprig sprightly spring sprinkle sprint sprite sprout
spruce sprung spry spud spume spun spunk spur spurn spurt sputter spy squad
squadron squalid squall squalor squander square squash squat squawk squeak
squeal squeamish squeeze squelch squid squint squire squirm squirrel squirt
squish stab stability stable stack stadium staff stag stage stagger stagnant
stagnate staid stain stair stake stale stalk stall stallion stalwart stamen
stamina stammer stamp stampede stance stand standard standby standing
standpoint standstill stank stanza staple star starch stare stark starling
starry start startle starve stash state statement static station stationary
stationery statistics statue stature status statute staunch stave stay stead
steadfast steady steak steal stealth steam steed steel steep steeple steer
stein stellar stem stench stencil step stereo sterile sterling stern sternum
steroid stethoscope stew steward stick sticker sticky stiff stifle stigma stile
stiletto still stilt stimulate sting stingy stink stint stipend stipulate stir
stirrup stitch stock stocking stodgy stoic stoke stole stolen stolid stomach
stomp stone stony stood stool stoop stop stoppage storage store stork storm
stormy story stout stove stow straddle strafe straggle straight straighten
strain strait strand strange stranger strangle strap strata strategy stratify
straw strawberry stray streak stream street strength strengthen strenuous
stress stretch strew stricken strict stride strife strike striking string
stringent strip stripe strive strobe strode stroke stroll strong stronghold
strop strove struck structure struggle strum strung strut stub stubble
stubborn stucco stuck stud student studio study stuff stuffy stultify stumble
stump stun stung stunk stunt stupendous stupid stupor sturdy sturgeon stutter
sty style stylish stylus stymie suave sub subdivide subdue subject subjugate
sublime submarine submerge submit subordinate subpoena subscribe subsequent
subside subsidy subsist substance substantial substitute subtle subtract suburb
subvert subway succeed success successful succinct succor succumb such suck
sucker suction sudden suds sue suet suffer suffice sufficient suffix suffocate
sugar suggest suicide suit suitable suitcase suite suitor sulfur sulk sulky
sullen sully sultan sultry sum summary summer summit summon sumo sump sumptuous
sun sunbeam sunburn sunday sundial sunflower sunglasses sunlight sunny sunrise
sunset sunshine super superb superficial superfluous superhero superior
superlative supermarket supernatural supersede supersonic superstition
supervise supper supple supplement supply support suppose suppress supreme
surcharge sure surely surf surface surfeit surge surgeon surgery surly surmise
surmount surname surpass surplus surprise surrender surreptitious surrogate
surround survey survive susceptible suspect suspend suspense suspicion sustain
swab swaddle swag swagger swain swallow swam swamp swan swank swap swarm
swarthy swashbuckler swat swatch swath sway swear sweat sweater sweep sweet
sweeten swell swelter swept swerve swift swig swill swim swindle swine swing
swipe swirl swish switch swivel swollen swoon swoop swoosh sword swore sworn
swung sycamore sycophant syllable syllabus symbol symmetry sympathetic sympathy
symphony symptom synagogue sync synchronize syndicate syndrome synergy synonym
synopsis syntax synthesis synthetic syphilis syringe syrup system systematic

tab tabby tabernacle table tablet taboo tabular tacit tack tackle tacky taco
tact tactic tactical tactile tad tadpole taffeta tag tail tailor taint take
talc tale talent talisman talk talkative tall tallow tally talon tamale
tambourine tame tamp tamper tampon tan tandem tang tangent tangerine tangible
tangle tango tank tanker tantalize tantrum tap tape taper tapestry tapioca
tapir tar tarantula tardy target tariff tarmac tarnish taro tarp tarpaulin
tarry tart tartan tartar task tassel taste tasty tatter tattle tattoo taught
taunt taupe taut tavern tawdry tawny tax taxi taxonomy tea teach teacher teak
team teapot tear tease teat tech technical technique technology tedious teem
teen teenager teepee teeter teeth teethe teetotaler telegram telegraph
telepathy telephone telescope television tell teller temerity temp temper
temperament temperate temperature tempest temple tempo temporary tempt ten
tenacious tenant tend tendency tender tendon tenet tennis tenor tense tension
tent tentacle tentative tenth tenuous tepee tepid term terminal terminate
terminus termite terrace terrain terrible terrific terrify territory terror
terse test testament testicle testify testimony tetanus tether text textile
texture than thank thankful thanks thanksgiving that thatch thaw the theater
theatrical theft their theirs them theme themselves then thence theology
theorem theory therapy there thereby therefore thermal thermometer thermostat
these thesis they thick thicken thicket thief thigh thimble thin thine thing
think third thirst thirsty thirteen thirty this thistle thither thong thorax
thorn thorny thorough those thou though thought thoughtful thousand thrall
thrash thread threadbare threat threaten three thresh threshold threw thrice
thrift thrifty thrill thrive throat throb throe throne throng throttle through
throughout throw thruway thrush thrust thud thug thumb thump thunder thursday
thus thwart thyme tiara tibia tic tick ticket tickle tidal tide tidings tidy
tie tier tiff tiger tight tighten tilde tile till tilt timber timbre time
timely timid timing tin tincture tinder tine ting tinge tingle tinker tinkle
tinsel tint tiny tip tiptoe tirade tire tired tireless tissue tit titan titanium
tithe title titter to toad toast tobacco toboggan today toddle toddler toe
toffee tofu toga together toggle toil toilet token told tolerable tolerance
tolerant tolerate toll tomato tomb tomboy tome tomorrow ton tonal tone tongs
tongue tonic tonight tonnage tonsil too took tool toot tooth top topaz topic
topple topiary torch tore torment tornado torpedo torpid torque torrent torso
tortilla tortoise torture toss tot total tote totem totter touch touchdown
touchy tough toupee tour tourist tournament tourniquet tousle tout tow toward
towel tower town toxic toxin toy trace track tract traction tractor trade
trademark tradition traditional traffic tragedy tragic trail trailer train
trainer trait traitor trajectory tram trammel tramp trample trance tranquil
transact transcend transcribe transfer transfix transform transgress transient
transit transition translate translucent transmit transparent transpire
transplant transport transpose trap trapeze trash trauma travel traverse trawl
tray treacherous treachery tread treadmill treason treasure treasury treat
treatise treatment treaty treble tree trek trellis tremble tremendous tremor
trench trend trendy trepidation trespass tress trestle triad trial triangle
tribal tribe tribulation tribunal tribute trick trickle tricky trident tried
trifle trigger trigonometry trill trilogy trim trinity trinket trio trip triple
triplet tripod trite triumph trivia trivial trod troll trombone troop trooper
trophy tropic tropical trot trouble trough troupe trouser trout trowel truant
truce truck trudge true truffle truly trump trumpet truncate truncheon trundle
trunk truss trust trustee truth try tryst tsar tub tuba tube tuber tuck tuesday
tuft tug tulip tulle tumble tumbler tummy tumor tumult tuna tundra tune tunic
tunnel turban turbid turbine turbo turf turgid turkey turmoil turn turnip
turnpike turquoise turret turtle tusk tussle tutelage tutor tuxedo twang tweak
tweed tweet tweezers twelve twenty twice twig twilight twill twin twine twinge
twinkle twirl twist twitch twitter two tycoon tyke type typical typify tyrant

udder ugly ukulele ulcer ulterior ultimate ultra umber umbilical umbrage
umbrella umpire unable unaccustomed unaffected unanimous unarmed unassuming
unaware unbearable unbeaten unbelievable unbreakable uncertain uncle unclear
uncomfortable uncommon unconditional unconscious uncover undecided under
undercover undergo undergraduate underground undergrowth underline underlying
undermine underneath understand undertake underwater underwear undo undress
undue undulate unearth uneasy unemployed uneven unexpected unfair unfaithful
unfamiliar unfinished unfit unfold unfortunate unfounded unfriendly unhappy
unhealthy unheard uniform unify union unique unison unit unite unity universal
universe university unjust unkind unknown unlawful unless unlike unlikely
unlimited unload unlock unlucky unnatural unnecessary unnerve unpack unpaid
unpleasant unpopular unpredictable unravel unreal unreasonable unrelated unrest
unruly unsafe unsatisfactory unscrew unseat unseen unselfish unsettle unsightly
unspeakable unstable unsteady unsuccessful unsuitable unsure untangle untouched
untidy untie until untimely unto untold untrue unused unusual unveil unwanted
unwary unwelcome unwell unwind unwise unworthy unwrap unwritten up upbeat
upbringing upcoming update upgrade upheaval uphill uphold upkeep upland uplift
upon upper upright uproar uproot upset upside upstairs upstart upstream uptake
uptown upward uranium urban urchin urge urgent urinal urine urn us usable usage
use useful useless user usher usual usurp utensil uterus utility utilize utmost
utopia utter

vacant vacate vacation vaccinate vaccine vacillate vacuum vagabond vagrant
vague vain vale valentine valet valiant valid validate valley valor valuable
value valve vampire van vandal vane vanguard vanilla vanish vanity vanquish
vantage vapid vapor variable variance variant variation varied variety various
varnish vary vascular vase vassal vast vat vault vaunt veal vector veer vegan
vegetable vegetarian vegetate vehicle veil vein velcro vellum velocity velvet
venal vend vendor veneer venerable venerate vengeance venial venison venom vent
ventilate ventricle venture venue veracious veranda verb verbal verbatim
verbiage verbose verdant verdict verdigris verify verily verisimilitude verity
vermin vernacular versatile verse version versus vertebra vertical vertigo verve
very vessel vest vestibule vestige vet veteran veterinarian veto vex via viable
viaduct vial vibrant vibrate vicar vice vicinity vicious victim victor victory
video vie view vigil vigilant vignette vigor vigorous vile villa village
villain vim vine vinegar vineyard vintage vinyl viola violate violence violent
violet violin viper viral virgin virile virtual virtue virtuous virulent virus
visa visage visceral vise visibility visible vision visit visitor visor vista
visual vital vitamin vitiate vitriol vivacious vivid vixen vizier vocal vocation
vodka vogue voice void volatile volcano volley volt voltage voluble volume
voluntary volunteer voluptuous vomit voodoo voracious vortex vote voter vouch
vow vowel voyage vulgar vulnerable vulture vying

wad waddle wade wafer waffle waft wag wage wager waggle wagon waif wail waist
wait waiter waitress waive wake waken wale walk walker wall wallet wallop
wallow walnut walrus waltz wan wand wander wane want wanton war warble ward
warden wardrobe ware warehouse warfare warm warmth warn warp warrant warranty
warren warrior wart wary was wash washer wasp waste wasteful watch watchman
water waterfall watermelon waterproof watery watt wattle wave waver wavy wax
waxy way wayfarer waylay wayside wayward we weak weaken weakness weal wealth
wealthy wean weapon wear weary weasel weather weave web wed wedding wedge
wedlock wednesday wee weed week weekday weekend weekly weep weevil weigh weight
weird welcome weld welfare well welt welter wench wend went wept were west
western wet whack whale wharf what whatever wheat wheedle wheel wheeze whelp
when whenever where whereas whereby wherein wherever whet whether which whiff
while whim whimper whimsical whine whinny whip whir whirl whirlwind whisk
whisker whiskey whisper whistle whit white whiten whittle whiz who whoever
whole wholesale wholesome whom whoop whoosh whore whorl whose why wick wicked
wicker wicket wide widen widespread widow width wield wife wig wiggle wild
wilderness wildlife wile will willing willow wilt wily wimp win wince winch wind
window windpipe windy wine wing wink winner winnow winsome winter wipe wire wiry
wisdom wise wish wisp wistful wit witch with withdraw wither withhold within
without withstand witness witticism witty wizard wizened wobble woe woeful woke
wolf woman womb won wonder wonderful wont woo wood wooden woodpecker woods
woody woof wool woolen woozy word wordy wore work worker workout workshop world
worldly worm worn worry worse worsen worship worst worth worthless worthwhile
worthy would wound wove wrack wraith wrangle wrap wrapper wrath wreak wreath
wreathe wreck wren wrench wrest wrestle wretch wretched wriggle wring wrinkle
wrist writ write writer writhe wrong wrote wrought wrung wry

xenon xerox xylem xylophone

yacht yak yam yank yap yard yarn yarrow yaw yawn yea yeah year yearly yearn
yeast yell yellow yelp yen yeoman yes yesterday yet yew yield yodel yoga yogi
yogurt yoke yokel yolk yonder you young youngster your yours yourself youth
yowl yucca yule yummy yurt

zany zap zeal zealot zealous zebra zenith zephyr zero zest zigzag zinc zing
zinnia zip zipper zircon zit zodiac zombie zone zoo zoology zoom zucchini
`;

export const WORD_BANK: readonly string[] = (() => {
  const seen = new Set<string>();
  const words: string[] = [];
  for (const raw of RAW_WORDS.split(/\s+/)) {
    const word = raw.trim().toLowerCase();
    if (word.length >= 3 && /^[a-z]+$/.test(word) && !seen.has(word)) {
      seen.add(word);
      words.push(word);
    }
  }
  return words;
})();

export const WORD_BANK_SET: ReadonlySet<string> = new Set(WORD_BANK);

export function isKnownWord(word: string): boolean {
  return WORD_BANK_SET.has(word.trim().toLowerCase());
}

/** Pre-indexed map of bigram -> list of matching English words */
const BIGRAM_WORD_INDEX: Map<string, string[]> = (() => {
  const index = new Map<string, string[]>();
  for (const word of WORD_BANK) {
    const uniqueBigramsInWord = new Set<string>();
    for (let i = 0; i < word.length - 1; i++) {
      uniqueBigramsInWord.add(word.slice(i, i + 2));
    }
    for (const bg of uniqueBigramsInWord) {
      const list = index.get(bg);
      if (list) {
        list.push(word);
      } else {
        index.set(bg, [word]);
      }
    }
  }
  return index;
})();

export function findWordsWithBigram(bigram: string): string[] {
  return BIGRAM_WORD_INDEX.get(bigram.toLowerCase()) ?? [];
}

export function countBigramWords(bigram: string): number {
  return findWordsWithBigram(bigram).length;
}

/**
 * Curated everyday English words spanning diverse, high-value bigrams (ce, th, qu,
 * ch, sh, st, er, in, ou, ea, ng, pr, tr, ck, pl, wh, kn, ex, ve, ze, etc.)
 * for the Key Combinations Baseline Word Drill.
 */
export const BASELINE_WORD_POOL: readonly string[] = [
  "center",
  "practice",
  "recent",
  "place",
  "voice",
  "thought",
  "through",
  "quick",
  "quiet",
  "change",
  "church",
  "branch",
  "bright",
  "flight",
  "strong",
  "spring",
  "string",
  "planet",
  "people",
  "simple",
  "couple",
  "double",
  "number",
  "summer",
  "winter",
  "garden",
  "market",
  "pocket",
  "rocket",
  "bucket",
  "jacket",
  "ticket",
  "basket",
  "silver",
  "river",
  "clever",
  "never",
  "every",
  "before",
  "window",
  "shadow",
  "yellow",
  "follow",
  "bridge",
  "fridge",
  "knowledge",
  "knight",
  "write",
  "wrong",
  "wheel",
  "where",
  "while",
  "which",
  "phrase",
  "phone",
  "exact",
  "extra",
  "puzzle",
  "breeze",
  "freeze",
  "glazed",
  "travel",
  "gravel",
  "marvel",
  "velvet",
  "service",
  "surface",
  "science",
  "silence",
  "balance",
  "chance",
  "glance",
  "office",
  "coffee",
  "different",
  "comfort",
  "mountain",
  "fountain",
  "certain",
  "curtain",
  "captain",
  "journey",
  "country",
  "century",
  "mystery",
  "rhythm",
  "system",
];
