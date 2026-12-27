// One-off fact-check fixes for src/game/bank (December 2026).
// W = replace wrong answers. N = replace the whole question: [question, correct, wrong x3, explanation].
import fs from "node:fs";
const dir = new URL("../src/game/bank/", import.meta.url);
const W = (match, ...wrong) => ({ match, wrong });
const N = (match, question, correct, a, b, c, note) => ({ match, row: [question, correct, a, b, c, note] });

const fixes = {
  art: [
    W("Guggenheim Museum in New York", "A cube", "A pyramid", "A stepped tower"),
    W("emphasised light and outdoor", "Expressionism", "Pointillism", "Realism"),
    N("wrote and built villas", "Which Renaissance architect designed the Villa Rotonda near Vicenza?", "Andrea Palladio", "Leon Battista Alberti", "Donato Bramante", "Giacomo Vignola", "Palladio's Villa Rotonda has a matching columned front on all four sides."),
    N("The Sorcerer and the Jazz", "Which artist created Jazz, a 1947 book of bold cut-paper designs?", "Henri Matisse", "Pablo Picasso", "Joan Miró", "Marc Chagall", "Matisse turned to cut paper late in life and published Jazz in 1947."),
    N("Guggenheim Museum Bilbao", "Which architect designed the Guggenheim Museum Bilbao?", "Frank Gehry", "Santiago Calatrava", "Norman Foster", "Le Corbusier", "Gehry's titanium-clad museum opened in Bilbao in 1997."),
  ],
  britain: [
    W("Underground railway", "The Metro", "The Subway", "The Shuttle"),
    W("Roman wall stretched across northern", "Antonine Wall", "Offa's Dyke", "Watling Street"),
    W("British seaside staple", "Bangers and mash", "Pie and mash", "Toad in the hole"),
    W("associated with Scottish kilts", "Harris tweed", "Lace", "Seersucker"),
    W("kept at the Tower of London", "Crows", "Magpies", "Pigeons"),
    W("Cornish pasty traditionally filled", "Chicken and leek", "Cheese and onion", "Pork and apple"),
    W("bells on dancers' legs", "Clog dancing", "Maypole dancing", "Flamenco"),
    W("preserved Neolithic village", "Maeshowe", "Ring of Brodgar", "Callanish Stones"),
    N("boat race", "On which river is the Oxford and Cambridge Boat Race usually rowed?", "The Thames", "The Severn", "The Mersey", "The Trent", "The usual course runs from Putney to Mortlake on the Thames."),
    N("hot drink traditionally served", "Which bake is topped with jam and clotted cream in a cream tea?", "Scone", "Crumpet", "Muffin", "Eccles cake", "A cream tea is tea served with scones, jam and clotted cream."),
    N("home to Buckingham Palace", "What is the monarch's official residence in Edinburgh called?", "Palace of Holyroodhouse", "Balmoral Castle", "Edinburgh Castle", "Stirling Castle", "Holyroodhouse sits at the foot of the Royal Mile."),
    N("tunnel links England and France", "Which French port lies across the narrowest part of the Channel from Dover?", "Calais", "Le Havre", "Cherbourg", "Dieppe", "Dover and Calais face each other across the Strait of Dover."),
    N("across the Firth of Forth", "Which bridge, opened in 1890, is famous for its three huge red cantilevers?", "Forth Bridge", "Tay Bridge", "Tower Bridge", "Clifton Suspension Bridge", "The Forth Bridge carries the railway across the Firth of Forth."),
    N("31 December with Hogmanay", "What do Scots call their New Year's Eve celebrations?", "Hogmanay", "Burns Night", "Up Helly Aa", "Samhain", "Hogmanay is celebrated on 31 December."),
    N("flower show is held in Chelsea", "Which London district hosts the Royal Horticultural Society's famous May flower show?", "Chelsea", "Kew", "Kensington", "Greenwich", "The RHS Chelsea Flower Show is held each May."),
    N("Cornish pie traditionally shows fish heads", "Which Cornish pie traditionally has fish heads poking through the crust?", "Stargazy pie", "Saffron cake", "Cornish pasty", "Homity pie", "Stargazy pie is linked with the village of Mousehole."),
    N("is held in August in Notting Hill", "Which London street carnival is held over the August bank holiday weekend?", "Notting Hill Carnival", "Camden Carnival", "Brixton Splash", "Greenwich Festival", "Notting Hill Carnival celebrates Caribbean culture."),
    N("changing guard at eleven", "Which annual parade on Horse Guards marks the sovereign's official birthday?", "Trooping the Colour", "Changing the Guard", "Beating Retreat", "State Opening of Parliament", "Trooping the Colour takes place each June."),
    N("links Stonehenge with Avebury", "Which Wiltshire village sits partly inside a great prehistoric stone circle?", "Avebury", "Lacock", "Castle Combe", "Amesbury", "Avebury's henge and stone circles surround part of the village."),
    N("pancake races on Shrove Tuesday", "Which Buckinghamshire town is famous for its Shrove Tuesday pancake race?", "Olney", "Marlow", "Amersham", "Beaconsfield", "Runners at Olney toss pancakes as they race to the church."),
    N("named after a village near Pilton", "Which famous festival is held on Worthy Farm in Pilton, Somerset?", "Glastonbury Festival", "Reading Festival", "Isle of Wight Festival", "Download Festival", "Michael Eavis first held it at Worthy Farm in 1970."),
  ],
  business: [
    N("flag carrier of the United Arab Emirates", "Which major airline is based in Dubai?", "Emirates", "Qatar Airways", "Etihad Airways", "Saudia", "Emirates has its hub at Dubai International Airport."),
  ],
  food: [
    N("Roquefort caves", "Which French blue cheese is made from sheep's milk and matured in the Combalou caves?", "Roquefort", "Camembert", "Comté", "Morbier", "Roquefort is matured in natural caves in southern France."),
    N("to make Welsh laverbread", "What is the main ingredient of Welsh laverbread?", "Seaweed", "Oats", "Leeks", "Cockles", "Laverbread is made by slow-cooking laver seaweed."),
  ],
  gaming: [
    N("breaking leaves and tree trunks", "In Minecraft, what do you collect by chopping down a tree trunk?", "Wood", "Iron", "Diamond", "Glass", "Wood is one of the first materials most players gather."),
    W("small dots scattered through the maze", "Cherries", "Keys", "Bombs"),
    W("collectable creatures", "Digimon", "Yo-kai", "Temtem"),
    W("creepers that explode", "Terraria", "Roblox", "Fortnite"),
    W("Master Chief", "Destiny", "Call of Duty", "Gears of War"),
    W("shells and banana peels", "Crash Team Racing", "F-Zero", "Gran Turismo"),
    W("control club teams", "PES", "Rocket League", "Football Manager"),
    N("Blinky, Pinky, Inky and Clyde", "Which game features ghosts named Blinky, Pinky, Inky and Clyde?", "Pac-Man", "Luigi's Mansion", "Q*bert", "Dig Dug", "Each of Pac-Man's four ghosts chases in its own way."),
    N("thrown to catch wild creatures", "In Pokémon games, which ball never fails to catch a wild Pokémon?", "Master Ball", "Ultra Ball", "Great Ball", "Premier Ball", "The Master Ball is usually available only once in a game."),
    N("Sega game of 1991", "Which company made the Mega Drive console?", "Sega", "Nintendo", "Atari", "NEC", "The Mega Drive was sold as the Genesis in North America."),
    W("selling his company Mojang", "Jens Bergensten", "Gabe Newell", "Will Wright"),
    W("id Software shooter", "Wolfenstein 3D", "Quake", "Duke Nukem 3D"),
    W("four-block pieces in Tetris", "Pentominoes", "Hexominoes", "Tetracubes"),
    N("main setting of The Elder Scrolls V", "In which Elder Scrolls game does the player discover they are the Dragonborn?", "Skyrim", "Oblivion", "Morrowind", "Daggerfall", "Skyrim was released in 2011."),
    W("Angry Birds", "Supercell", "King", "Remedy"),
    W("released in 1987 for the NES", "Dragon Quest", "Persona", "Suikoden"),
    W("founded Square's role-playing series", "Yoshitaka Amano", "Akitoshi Kawazu", "Tetsuya Takahashi"),
    W("puzzle game Lemmings", "Codemasters", "Guerrilla Games", "Media Molecule"),
    W("set on a mysterious island", "Riven", "The Witness", "The 7th Guest"),
    N("first commercial arcade video game", "Which 1971 game by Nolan Bushnell and Ted Dabney was the first commercially sold arcade video game?", "Computer Space", "Pong", "Tank", "Breakout", "Computer Space came a year before Pong."),
    W("1977 cartridge console", "Nintendo", "Sega", "Magnavox"),
    W("Game Boy hardware", "Masayuki Uemura", "Shigeru Miyamoto", "Genyo Takeda"),
    W("use of vector graphics", "Battlezone", "Tempest", "Space Duel"),
    W("survival horror", "Silent Hill", "Alone in the Dark", "Dino Crisis"),
  ],
  geography: [
    N("Mount Fuji, Japan's highest", "Mount Fuji is the highest mountain in which country?", "Japan", "South Korea", "China", "Nepal", "Fuji is a volcano south-west of Tokyo."),
  ],
  inventions: [
    W("first practical telephone", "Thomas Edison", "Samuel Morse", "Guglielmo Marconi"),
    W("incandescent lamp at Menlo Park", "Nikola Tesla", "Alexander Graham Bell", "George Westinghouse"),
    W("separate-condenser", "Thomas Newcomen", "Richard Trevithick", "George Stephenson"),
    W("voltaic pile", "Michael Faraday", "Benjamin Franklin", "Luigi Galvani"),
    W("safety pin", "William S. Burroughs", "Elias Howe", "King Gillette"),
    W("inventing dynamite", "Ascanio Sobrero", "Fritz Haber", "Thomas Edison"),
    W("Braille", "Valentin Haüy", "Samuel Gridley Howe", "Helen Keller"),
    W("Post-it Note", "Avery", "Bic", "Kimberly-Clark"),
    W("stethoscope", "Joseph Lister", "William Harvey", "Edward Jenner"),
    W("safety razor", "Walter Hunt", "Jacob Schick", "George Eastman"),
    N("zip fastener clasp", "Who patented the 'clasp locker', a forerunner of the zip, in 1893?", "Whitcomb Judson", "Gideon Sundback", "Elias Howe", "Walter Hunt", "Sundback later developed the more reliable modern zip."),
    W("universal gravitation", "Galileo Galilei", "Johannes Kepler", "Albert Einstein"),
    W("rubber band", "Thomas Hancock", "Charles Goodyear", "John Boyd Dunlop"),
    W("Velcro", "Percy Spencer", "Richard Drew", "Joseph McVicker"),
    W("postage stamp", "Henry Cole", "James Chalmers", "Charles Dickens"),
    W("pneumatic tyre", "Édouard Michelin", "Robert William Thomson", "Kirkpatrick Macmillan"),
    W("diesel engine", "Karl Benz", "Gottlieb Daimler", "Nikolaus Otto"),
    W("steam turbine", "James Watt", "Lord Kelvin", "Nikola Tesla"),
    W("electromagnetic induction", "Joseph Henry", "André-Marie Ampère", "Georg Ohm"),
    W("electric telegraph", "Alexander Graham Bell", "Thomas Edison", "Guglielmo Marconi"),
    N("antiseptic surgical", "Who pioneered antiseptic surgery using carbolic acid?", "Joseph Lister", "Ignaz Semmelweis", "Florence Nightingale", "Robert Koch", "Lister published his carbolic acid method in 1867."),
    W("commercially produced from 1874", "Thomas Edison", "Charles Babbage", "James Hammond"),
    W("lockstitch sewing machine", "Isaac Singer", "Walter Hunt", "Barthélemy Thimonnier"),
    W("canned food preservation", "Louis Pasteur", "Peter Durand", "William Underwood"),
    W("radar development", "Edward Appleton", "Frederick Lindemann", "James Clerk Maxwell"),
    W("parachute descent", "Jean-Pierre Blanchard", "Joseph Montgolfier", "Charles Green"),
    W("barbed wire", "John Deere", "Cyrus McCormick", "Eli Whitney"),
    W("sold as the Rover", "James Starley", "Karl Drais", "Thomas Humber"),
    W("tin can food container", "Nicolas Appert", "Bryan Donkin", "Isaac Singer"),
    W("phonograph", "Émile Berliner", "Charles Cros", "Alexander Graham Bell"),
    W("Cinématographe", "Wright brothers", "Montgolfier brothers", "Warner brothers"),
    W("movable-type printing", "Johann Fust", "Peter Schöffer", "Aldus Manutius"),
    W("atmospheric steam engine", "James Watt", "Thomas Savery", "Denis Papin"),
    W("Z3 computer", "Alan Turing", "John von Neumann", "Howard Aiken"),
    W("first working transistor", "Noyce, Moore and Kilby", "Watson, Crick and Wilkins", "Jobs, Wozniak and Wayne"),
    W("first working laser", "Charles Townes", "Arthur Schawlow", "Gordon Gould"),
    W("holography", "Yuri Denisyuk", "Emmett Leith", "Charles Townes"),
    N("optical fibres", "Which physicist won a 2009 Nobel Prize for showing that pure glass fibres could carry signals long distances?", "Charles Kao", "George Hockham", "Narinder Kapany", "John Tyndall", "Kao's work in the 1960s underpins fibre-optic communication."),
    W("Photo 51", "James Watson", "Francis Crick", "Maurice Wilkins"),
    W("micro-organisms", "Robert Hooke", "Zacharias Janssen", "Louis Pasteur"),
    W("barometer", "Blaise Pascal", "Galileo Galilei", "Otto von Guericke"),
    W("pendulum clock", "Robert Hooke", "Galileo Galilei", "John Harrison"),
    W("Pascaline", "Charles Babbage", "Gottfried Leibniz", "Wilhelm Schickard"),
    W("logarithms", "Henry Briggs", "Johannes Kepler", "Jobst Bürgi"),
    W("electron as a particle", "Ernest Rutherford", "Niels Bohr", "Robert Millikan"),
    W("first nuclear reactor", "Robert Oppenheimer", "Leo Szilard", "Arthur Compton"),
    W("cowpox", "Louis Pasteur", "Joseph Lister", "Robert Koch"),
  ],
  literature: [
    N("asks for more gruel", "Which Dickens character famously asks, \"Please, sir, I want some more\"?", "Oliver Twist", "David Copperfield", "Pip", "Nicholas Nickleby", "Oliver asks for more gruel in the workhouse."),
    W("terrorises Heorot", "Grendel's mother", "The dragon", "Cain"),
  ],
  nature: [
    N("named after a lizard", "Which rare British orchid has long, twisted lips that resemble a reptile's tail?", "Lizard orchid", "Bee orchid", "Early purple orchid", "Fly orchid", "The lizard orchid also has a strong goat-like smell."),
  ],
  science: [W("date ancient organic remains", "Carbon-12", "Uranium-235", "Potassium-40")],
  space: [
    N("light travels in one year", "Which unit of distance is about 9.46 trillion kilometres?", "Light-year", "Astronomical unit", "Parsec", "Gigametre", "A light-year is the distance light travels in one year."),
    W("causes ocean tides", "Wind", "Earth's rotation", "The Sun's magnetism"),
    N("fully lit Moon", "What name is often given to a second full Moon in one calendar month?", "Blue Moon", "Harvest Moon", "Blood Moon", "Supermoon", "This is where the phrase 'once in a blue moon' is often applied."),
    W("point of no return around a black hole", "Singularity", "Accretion disc", "Photon sphere"),
    N("belt of asteroids lies between", "What is the largest object in the asteroid belt?", "Ceres", "Vesta", "Pallas", "Hygiea", "Ceres is classed as a dwarf planet."),
    W("massive star at the end of its life", "A nova", "A flare", "A meteor shower"),
  ],
  sport: [
    N("beyond the three-point line", "In basketball, how many points is a successful free throw worth?", "One", "Two", "Three", "Four", "Each free throw scores a single point."),
    N("which mounted sport", "Which discipline replaced horse riding in modern pentathlon after the 2024 Olympics?", "Obstacle course racing", "Cycling", "Rowing", "Sport climbing", "Obstacle racing joins the Olympic pentathlon from Los Angeles 2028."),
  ],
  technology: [
    W("headphones to a phone", "Infrared", "Ethernet", "NFC"),
    W("internally for calculations", "Decimal", "Octal", "Hexadecimal"),
    W("steal passwords or bank details", "Farming", "Trolling", "Spamming"),
    N("songs and audio files uses MP3", "What kind of content does an MP3 file normally hold?", "Audio", "Video", "Spreadsheets", "3D models", "MP3 is a widely used compressed audio format."),
    W("Java programming language", "Microsoft", "IBM", "Apple"),
    W("adopted by the US government in 2001", "Triple DES", "Blowfish", "RC4"),
    N("Grace Hopper was an early compiler", "Which early compiler system did Grace Hopper develop in 1952?", "A-0 System", "Fortran", "ALGOL", "COBOL", "A-0 was one of the first compiler-like systems."),
  ],
  transport: [
    N("London's classic double-decker", "What is the name of London's classic bus with an open rear platform?", "Routemaster", "Bendy bus", "Leyland National", "Optare Solo", "The Routemaster entered service in the 1950s."),
    N("produces lift as air flows", "What is the curved cross-section shape that helps a wing produce lift called?", "Aerofoil", "Fuselage", "Aileron", "Nacelle", "An aerofoil changes the airflow to create lift."),
    W("travel submerged", "Catamaran", "Barque", "Hovercraft"),
    W("turn to steer a car", "Gear stick", "Accelerator pedal", "Handbrake"),
    W("many passengers along set routes", "Taxi", "Van", "Motorcycle"),
    N("most traditional petrol cars", "What colour is the pump handle for unleaded petrol at UK filling stations?", "Green", "Black", "Red", "Blue", "In the UK, green usually means petrol and black means diesel."),
    W("normally board trains", "Airports", "Ports", "Garages"),
    N("propelled mainly by wind", "What kind of fast sailing ship was the Cutty Sark?", "Clipper", "Galleon", "Frigate", "Barge", "The Cutty Sark is preserved at Greenwich."),
    W("typical family car have", "Three", "Five", "Six"),
    N("nicknamed the Tube", "Which London rail line opened in 2022 and is named after a queen?", "Elizabeth line", "Northern line", "Central line", "Bakerloo line", "It honours Queen Elizabeth II."),
    W("Ford car introduced in 1908", "Model A", "Escort", "Mustang"),
    W("first wide-body", "Lockheed TriStar", "Airbus A300", "McDonnell Douglas DC-10"),
    W("Rainhill Trials", "Puffing Billy", "Locomotion No. 1", "Sans Pareil"),
    N("supersonic airliner Concorde", "Which two manufacturers jointly built Concorde?", "Aérospatiale and BAC", "Boeing and Lockheed", "Dassault and Hawker Siddeley", "Airbus and Rolls-Royce", "Concorde was an Anglo-French project."),
    N("Magellan's expedition", "Which was the only ship of Magellan's fleet to sail all the way around the world?", "Victoria", "Trinidad", "San Antonio", "Concepción", "Victoria returned to Spain in 1522 under Elcano."),
    W("three-wheeled automobile", "Gottlieb Daimler", "Wilhelm Maybach", "Ferdinand Porsche"),
    W("flag carrier of the United Kingdom", "Virgin Atlantic", "easyJet", "Jet2"),
    W("DB5", "Bentley", "Lotus", "McLaren"),
    N("two passenger decks and four engines", "Which airliner has two full-length passenger decks?", "Airbus A380", "Boeing 747", "Boeing 777", "Airbus A350", "The 747's upper deck covers only part of its length."),
    N("cars across the English Channel before", "Which class of large hovercraft carried cars across the English Channel from 1968 to 2000?", "SR.N4", "SR.N1", "SR.N6", "BH.7", "The SR.N4 could cross in around half an hour."),
    W("tramroad in 1804", "George Stephenson", "Robert Stephenson", "William Hedley"),
    W("commercial jet airliner", "Boeing 707", "Convair 990", "Sud Aviation Caravelle"),
    W("North Pole in 1958", "USS Triton", "USS Skate", "HMS Dreadnought"),
    N("first iron bridge", "In which English county is the 1779 Iron Bridge over the Severn?", "Shropshire", "Worcestershire", "Gloucestershire", "Staffordshire", "The bridge gave the town of Ironbridge its name."),
    W("fire at Lakehurst", "Graf Zeppelin", "R101", "R100"),
    N("100 miles per hour", "Which locomotive was the first in Britain officially recorded at 100 mph, in 1934?", "Flying Scotsman", "Mallard", "City of Truro", "Evening Star", "It reached the speed on a test run from Leeds to London."),
    N("first motorway section in 1959", "Which bypass, opened in 1958, was Britain's first stretch of motorway?", "Preston Bypass", "Watford Bypass", "Doncaster Bypass", "Newbury Bypass", "The Preston Bypass is now part of the M6."),
    N("world's first motorway", "The 1924 autostrada, often called the world's first motorway, ran from which city towards the lakes?", "Milan", "Rome", "Turin", "Naples", "It linked Milan with Varese."),
    W("turbojet engine", "Hans von Ohain", "Alan Arnold Griffith", "Stanley Hooker"),
    N("transatlantic crossing under steam", "Which steamer narrowly beat Brunel's Great Western to New York in 1838?", "Sirius", "Savannah", "Britannia", "Great Britain", "Sirius arrived only hours before the Great Western."),
    W("Milwaukee", "Indian", "Triumph", "BMW"),
    N("Blue Riband on its maiden", "Which Cunard liner, launched in 1934, is now a hotel in Long Beach, California?", "Queen Mary", "Queen Elizabeth", "Mauretania", "Aquitania", "Queen Mary retired to Long Beach in 1967."),
    W("helicopter that flew in 1939", "Étienne Oehmichen", "Juan de la Cierva", "Heinrich Focke"),
    W("126 miles per hour", "Flying Scotsman", "City of Truro", "Evening Star"),
  ],
  words: [
    W("past tense of go", "Goed", "Gone", "Going"),
    W("discovery of something", "Synchronicity", "Providence", "Chance"),
    N("read text aloud", "What is the word for saying words aloud for someone else to write down?", "Dictation", "Recitation", "Narration", "Elocution", "A writer takes dictation from a speaker."),
    N("swaps initial sounds", "What is it called when the first sounds of words are swapped, as in 'a blushing crow' for 'a crushing blow'?", "Spoonerism", "Malapropism", "Oxymoron", "Litotes", "It is named after Oxford scholar William Spooner."),
    N("apples and pears", "In Cockney rhyming slang, what are 'apples and pears'?", "Stairs", "Chairs", "Shoes", "Stars", "Pears rhymes with stairs."),
    W("three consecutive double letters", "Committee", "Mississippi", "Balloon"),
  ],
};

let changed = 0;
for (const [category, list] of Object.entries(fixes)) {
  const file = new URL(`${category}.json`, dir);
  const rows = JSON.parse(fs.readFileSync(file, "utf8"));
  for (const fix of list) {
    const hits = rows.filter((r) => r[1].includes(fix.match));
    if (hits.length !== 1) throw new Error(`${category}: "${fix.match}" matched ${hits.length}`);
    const row = hits[0];
    if (fix.wrong) row.splice(3, 3, ...fix.wrong);
    else row.splice(1, 6, ...fix.row);
    changed++;
  }
  fs.writeFileSync(file, "[\n" + rows.map((r) => JSON.stringify(r)).join(",\n") + "\n]\n");
}

// Validate the whole bank.
const seen = new Set();
let total = 0;
for (const name of fs.readdirSync(dir).filter((f) => f.endsWith(".json"))) {
  for (const r of JSON.parse(fs.readFileSync(new URL(name, dir), "utf8"))) {
    total++;
    if (r.length !== 7) throw new Error(`${name}: bad row ${r[1]}`);
    if (new Set(r.slice(2, 6).map((x) => String(x).toLowerCase())).size !== 4) throw new Error(`${name}: repeated option ${r[1]}`);
    const key = String(r[1]).toLowerCase();
    if (seen.has(key)) throw new Error(`${name}: duplicate question ${r[1]}`);
    seen.add(key);
  }
}
console.log({ changed, bankRows: total });
