/* CamBright — original study content aligned to the Cambridge Primary (Stages 4–6)
   and Cambridge Lower Secondary (Stages 7–8) curriculum frameworks. */

const SUBJECT_META = {
  english: { name: "English", emoji: "📖", blurb: "Reading, writing, grammar and speaking skills following the Cambridge English framework." },
  maths: { name: "Mathematics", emoji: "🔢", blurb: "Number, geometry, measure, statistics and thinking-and-working-mathematically skills." },
  science: { name: "Science", emoji: "🔬", blurb: "Biology, chemistry, physics and Earth & space, with a focus on scientific enquiry." },
  global: { name: "Global Perspectives", emoji: "🌍", blurb: "Research, analysis, collaboration and communication skills through global topics." }
};

const CURRICULUM = {
  4: {
    tier: "Cambridge Primary — Stage 4",
    subjects: {
      english: {
        topics: [
          { t: "Reading fiction", d: "Explore stories with familiar settings, identify main characters and retell plots in sequence." },
          { t: "Reading non-fiction", d: "Use contents pages, headings and captions to find information in reports and explanations." },
          { t: "Writing narratives", d: "Plan and write short stories with a clear beginning, middle and end using paragraphs." },
          { t: "Grammar & punctuation", d: "Use past and present tenses correctly, plus commas in lists and speech marks for dialogue." },
          { t: "Poetry", d: "Read and perform poems, noticing rhyme, rhythm and simple imagery." },
          { t: "Speaking & listening", d: "Take turns in group discussion and give short spoken presentations." }
        ],
        quiz: [
          { q: "Which sentence uses speech marks correctly?", o: ["\"Let's go home, said Maya.", "\"Let's go home,\" said Maya.", "Let's go home, \"said Maya.\"", "\"Let's go home said Maya\""], a: 1, e: "The spoken words — and the comma after them — sit inside the speech marks." },
          { q: "What is the past tense of the verb 'catch'?", o: ["catched", "catching", "caught", "catches"], a: 2, e: "'Catch' is an irregular verb: its past tense is 'caught'." },
          { q: "In a non-fiction book, where do you look to find which page a topic is on?", o: ["The blurb", "The contents page or index", "The front cover", "The last sentence"], a: 1, e: "The contents page lists sections in order; the index lists topics alphabetically." },
          { q: "Which word is a synonym of 'happy'?", o: ["angry", "joyful", "tired", "hungry"], a: 1, e: "A synonym has a similar meaning — 'joyful' means much the same as 'happy'." }
        ],
        cards: [
          { f: "What is a noun?", b: "A word that names a person, place, animal or thing — e.g. teacher, market, elephant." },
          { f: "What is an adjective?", b: "A word that describes a noun — e.g. the enormous, shiny kite." },
          { f: "What does a paragraph do?", b: "It groups sentences about one idea. Start a new paragraph for a new time, place or idea." },
          { f: "What is a simile?", b: "A comparison using 'like' or 'as' — e.g. as fast as lightning." },
          { f: "What is a synonym?", b: "A word with a similar meaning to another word — big / large / huge." }
        ]
      },
      maths: {
        topics: [
          { t: "Place value to 10 000", d: "Read, write, order and round whole numbers; understand the value of each digit." },
          { t: "Addition & subtraction", d: "Add and subtract 3- and 4-digit numbers using written column methods and mental strategies." },
          { t: "Multiplication & division", d: "Know times tables up to 10 × 10 and multiply 2-digit numbers by 1-digit numbers." },
          { t: "Fractions", d: "Recognise, compare and add fractions with the same denominator; find fractions of amounts." },
          { t: "2D & 3D shape", d: "Classify shapes by sides, angles and symmetry; identify nets of simple 3D shapes." },
          { t: "Time & measure", d: "Read analogue and digital clocks, and measure length, mass and capacity in standard units." },
          { t: "Statistics", d: "Collect data and present it in pictograms, bar charts and Venn diagrams." }
        ],
        quiz: [
          { q: "What is the value of the digit 7 in 4 703?", o: ["7", "70", "700", "7 000"], a: 2, e: "The 7 is in the hundreds place, so it is worth 700." },
          { q: "What is 56 ÷ 8?", o: ["6", "7", "8", "9"], a: 1, e: "8 × 7 = 56, so 56 ÷ 8 = 7." },
          { q: "Which fraction is equivalent to 1/2?", o: ["2/6", "3/6", "1/4", "2/3"], a: 1, e: "3/6 simplifies to 1/2 because 3 is half of 6." },
          { q: "A square has how many lines of symmetry?", o: ["1", "2", "3", "4"], a: 3, e: "Two through the middles of the sides and two through the diagonals — 4 in total." },
          { q: "Round 3 468 to the nearest 100.", o: ["3 400", "3 460", "3 500", "3 000"], a: 2, e: "The tens digit is 6, so we round up: 3 468 → 3 500." }
        ],
        cards: [
          { f: "8 × 7 = ?", b: "56 — a fact worth knowing instantly!" },
          { f: "What is the perimeter of a shape?", b: "The total distance around its edge. Add the lengths of all the sides." },
          { f: "How many minutes in 1½ hours?", b: "90 minutes (60 + 30)." },
          { f: "What is a right angle?", b: "A quarter turn — exactly 90°. Corners of squares are right angles." },
          { f: "What does the denominator of a fraction tell you?", b: "The bottom number: how many equal parts the whole is split into." }
        ]
      },
      science: {
        topics: [
          { t: "Digestion & skeletons", d: "Learn the main organs of the human digestive system and why animals have skeletons and muscles." },
          { t: "States of matter", d: "Compare solids, liquids and gases, and investigate melting and freezing." },
          { t: "Sound", d: "Explore how sounds are made by vibrations and how pitch and volume can change." },
          { t: "Electricity", d: "Build simple circuits with cells, wires, bulbs and switches, and identify conductors and insulators." },
          { t: "Living things & habitats", d: "Group living things using classification keys and explore how habitats change." },
          { t: "Scientific enquiry", d: "Ask questions, make predictions, take measurements and record results in tables and charts." }
        ],
        quiz: [
          { q: "Which organ mixes food with acid to help break it down?", o: ["The lungs", "The stomach", "The heart", "The brain"], a: 1, e: "The stomach churns food and mixes it with digestive juices." },
          { q: "Sound is made when an object…", o: ["gets hot", "vibrates", "melts", "lights up"], a: 1, e: "Vibrations travel through the air to our ears as sound waves." },
          { q: "Which of these is a good electrical conductor?", o: ["Plastic ruler", "Wooden spoon", "Copper wire", "Rubber band"], a: 2, e: "Metals like copper let electricity flow easily; plastic, wood and rubber are insulators." },
          { q: "When water freezes it turns into…", o: ["gas", "steam", "a solid (ice)", "a mixture"], a: 2, e: "Freezing changes a liquid into a solid at 0 °C for water." },
          { q: "Why do animals have skeletons?", o: ["Only for decoration", "For support, protection and movement", "To keep them warm", "To help them digest food"], a: 1, e: "Skeletons support the body, protect organs, and work with muscles to move." }
        ],
        cards: [
          { f: "The three states of matter", b: "Solid (fixed shape), liquid (flows, fills the bottom of a container), gas (spreads to fill all space)." },
          { f: "What is a habitat?", b: "The natural home of a plant or animal that provides food, water and shelter." },
          { f: "What must every complete circuit have?", b: "A power source (cell/battery) and an unbroken loop of conductors." },
          { f: "Pitch vs volume", b: "Pitch = how high or low a sound is. Volume = how loud or quiet it is." },
          { f: "What is a prediction?", b: "A sensible guess about what will happen in an investigation, based on what you already know." }
        ]
      },
      global: {
        topics: [
          { t: "Keeping healthy", d: "Research how food, exercise and sleep keep us healthy, and compare habits around the world." },
          { t: "Moving to a new place", d: "Explore why people move between places and how communities welcome newcomers." },
          { t: "Water for everyone", d: "Investigate where our water comes from and why some places have less of it." },
          { t: "Teamwork skills", d: "Practise sharing tasks fairly, listening to others and presenting what your team found." }
        ],
        quiz: [
          { q: "What is a 'source' in research?", o: ["A type of food", "Where information comes from", "A kind of map", "A team leader"], a: 1, e: "Books, websites and people you interview are all sources of information." },
          { q: "Working well in a team means…", o: ["doing everything yourself", "listening and sharing tasks fairly", "only talking, never listening", "keeping ideas secret"], a: 1, e: "Good teams share the work and value everyone's ideas." },
          { q: "Which question is best for starting an investigation?", o: ["Is water wet?", "Why do some communities have less clean water than others?", "What is my favourite drink?", "Who is the tallest in class?"], a: 1, e: "Good research questions are open and make you compare and explain." }
        ],
        cards: [
          { f: "What is a fact?", b: "Something that can be checked and proved true — e.g. 'Water boils at 100 °C at sea level'." },
          { f: "What is an opinion?", b: "What someone thinks or feels — e.g. 'Mango juice is the best drink'. It can't be proved." },
          { f: "Three things good listeners do", b: "Look at the speaker, wait their turn, and ask questions about what was said." }
        ]
      }
    }
  },

  5: {
    tier: "Cambridge Primary — Stage 5",
    subjects: {
      english: {
        topics: [
          { t: "Stories from other cultures", d: "Compare settings, characters and themes in stories from around the world." },
          { t: "Persuasive writing", d: "Write adverts and letters that use persuasive language, facts and rhetorical questions." },
          { t: "Grammar & punctuation", d: "Use apostrophes for possession, commas for clauses, and expanded noun phrases." },
          { t: "Playscripts", d: "Read and write playscripts with stage directions and character voice." },
          { t: "Reports & explanations", d: "Structure non-fiction with introductions, sub-headings and technical vocabulary." },
          { t: "Performance poetry", d: "Explore figurative language — similes, metaphors and personification." }
        ],
        quiz: [
          { q: "Which sentence uses an apostrophe for possession correctly?", o: ["The dogs' bone was buried. (one dog)", "The dog's bone was buried. (one dog)", "The dogs bone's was buried.", "The dog buried it's bone."], a: 1, e: "One dog owning a bone → apostrophe before the s: dog's." },
          { q: "'The wind whispered through the trees' is an example of…", o: ["a simile", "alliteration", "personification", "a rhyme"], a: 2, e: "The wind is given a human action (whispering) — that's personification." },
          { q: "Which is a rhetorical question?", o: ["What time is it?", "Don't you want the best for your pet?", "Where is the station?", "How much does it cost?"], a: 1, e: "Rhetorical questions persuade — they don't expect an answer." },
          { q: "In a playscript, instructions telling actors how to move are called…", o: ["captions", "stage directions", "verses", "footnotes"], a: 1, e: "Stage directions appear in brackets or italics, e.g. (exits quickly)." }
        ],
        cards: [
          { f: "What is a metaphor?", b: "Saying something IS something else — 'the classroom was a zoo'. No 'like' or 'as'." },
          { f: "What is an expanded noun phrase?", b: "A noun plus describing words — 'the ancient, crumbling castle on the hill'." },
          { f: "Three persuasive techniques", b: "Rhetorical questions, powerful adjectives, and facts or statistics." },
          { f: "its vs it's", b: "it's = it is / it has. its = belonging to it (no apostrophe!)." },
          { f: "What is alliteration?", b: "Repeating the same starting sound — 'seven silver swans swam silently'." }
        ]
      },
      maths: {
        topics: [
          { t: "Numbers to 1 000 000", d: "Read, order and round large numbers; count through zero into negative numbers." },
          { t: "Decimals", d: "Understand tenths and hundredths; add, subtract and order decimal numbers." },
          { t: "Fractions & percentages", d: "Find equivalent fractions, convert between fractions and percentages of shapes and amounts." },
          { t: "Angles", d: "Estimate, measure and draw angles; know angles on a straight line total 180°." },
          { t: "Area & perimeter", d: "Calculate the perimeter of polygons and the area of rectangles in square units." },
          { t: "Line graphs & data", d: "Draw and interpret line graphs and answer questions from timetables." },
          { t: "Probability", d: "Describe events as impossible, unlikely, even chance, likely or certain." }
        ],
        quiz: [
          { q: "What is 3.7 + 2.45?", o: ["5.15", "6.15", "6.05", "5.85"], a: 1, e: "Line up the decimal points: 3.70 + 2.45 = 6.15." },
          { q: "What is 25% of 80?", o: ["15", "20", "25", "40"], a: 1, e: "25% is one quarter, and 80 ÷ 4 = 20." },
          { q: "Two angles on a straight line: one is 65°. What is the other?", o: ["25°", "35°", "115°", "125°"], a: 2, e: "Angles on a straight line add to 180°, so 180 − 65 = 115°." },
          { q: "A rectangle is 7 cm long and 4 cm wide. What is its area?", o: ["11 cm²", "22 cm²", "28 cm²", "14 cm²"], a: 2, e: "Area of a rectangle = length × width = 7 × 4 = 28 cm²." },
          { q: "Which number is greater: −3 or −7?", o: ["−7", "−3", "They are equal", "Cannot tell"], a: 1, e: "On a number line −3 is to the right of −7, so −3 is greater." }
        ],
        cards: [
          { f: "How do you find 10% of a number?", b: "Divide it by 10. Then 5% is half of that, and 20% is double it." },
          { f: "Perimeter vs area", b: "Perimeter = distance around the edge (cm). Area = space inside (cm²)." },
          { f: "What is an obtuse angle?", b: "An angle bigger than 90° but smaller than 180°." },
          { f: "0.25 as a fraction and percentage", b: "0.25 = 1/4 = 25%." },
          { f: "What are equivalent fractions?", b: "Fractions with the same value — 1/2 = 2/4 = 5/10. Multiply top and bottom by the same number." }
        ]
      },
      science: {
        topics: [
          { t: "Life cycles & reproduction", d: "Compare the life cycles of flowering plants, insects, amphibians, birds and mammals." },
          { t: "Materials & separating mixtures", d: "Investigate dissolving, filtering, sieving and evaporating to separate mixtures." },
          { t: "Forces", d: "Explore gravity, friction, air resistance and how levers and pulleys make work easier." },
          { t: "Earth & space", d: "Describe the movement of Earth and the Moon, and explain day, night and the seasons." },
          { t: "Light & shadows", d: "Investigate how light travels in straight lines and how shadows change size." },
          { t: "Fair testing", d: "Plan investigations, control variables, and evaluate whether results answer the question." }
        ],
        quiz: [
          { q: "What force pulls objects towards the centre of the Earth?", o: ["Friction", "Magnetism", "Gravity", "Air resistance"], a: 2, e: "Gravity pulls everything with mass towards Earth's centre — that's why things fall." },
          { q: "Salt dissolved in water can be separated by…", o: ["filtering", "sieving", "evaporation", "using a magnet"], a: 2, e: "Evaporate the water away and the salt crystals are left behind." },
          { q: "Day and night happen because…", o: ["the Sun moves around Earth", "Earth spins on its axis", "the Moon blocks the Sun", "clouds cover the Sun"], a: 1, e: "Earth rotates once every 24 hours, turning each side towards and away from the Sun." },
          { q: "Which change makes a shadow bigger?", o: ["Moving the object closer to the light source", "Moving the object away from the light", "Turning off the light", "Painting the object white"], a: 0, e: "Closer to the light, the object blocks more light rays, so the shadow grows." },
          { q: "In a fair test, how many variables should you change?", o: ["As many as possible", "Exactly one", "Two", "None"], a: 1, e: "Change one variable, measure one, and keep everything else the same." }
        ],
        cards: [
          { f: "What is friction?", b: "A force between two surfaces rubbing together that slows movement down." },
          { f: "The four stages of a butterfly's life cycle", b: "Egg → caterpillar (larva) → chrysalis (pupa) → adult butterfly." },
          { f: "How long does Earth take to orbit the Sun?", b: "About 365¼ days — one year. The spare quarter-days give us a leap year every 4 years." },
          { f: "What is a solution?", b: "A mixture where a solid has dissolved in a liquid — like sugar in tea. It cannot be filtered out." },
          { f: "Why does the Moon seem to change shape?", b: "We see different amounts of its sunlit side as it orbits Earth — these are the phases of the Moon." }
        ]
      },
      global: {
        topics: [
          { t: "Reduce, reuse, recycle", d: "Investigate what happens to our waste and design ways to reduce it in school." },
          { t: "Traditions & celebrations", d: "Compare festivals and traditions across cultures and what they have in common." },
          { t: "Transport & travel", d: "Explore how people travel in different countries and the impact on the environment." },
          { t: "Evaluating sources", d: "Decide whether information is fact or opinion and whether a source can be trusted." }
        ],
        quiz: [
          { q: "Which of these is a fact rather than an opinion?", o: ["Recycling is boring.", "Plastic can take hundreds of years to break down.", "Everyone should cycle to school.", "Trains are nicer than buses."], a: 1, e: "It can be checked with evidence — the others are personal views." },
          { q: "A trustworthy source is most likely to be…", o: ["an anonymous comment online", "a museum or encyclopedia website", "a joke shared by a friend", "an advert"], a: 1, e: "Reliable sources are written by experts and checked before publishing." },
          { q: "Reusing means…", o: ["throwing something away", "using something again instead of binning it", "burning waste", "buying more"], a: 1, e: "Reusing — like refilling a water bottle — keeps items out of the rubbish." }
        ],
        cards: [
          { f: "The 3 Rs", b: "Reduce (use less), Reuse (use again), Recycle (turn into something new) — in that order of impact!" },
          { f: "What is a questionnaire?", b: "A set of questions used to collect information from many people for research." },
          { f: "What does 'bias' mean?", b: "When information leans unfairly to one side — like an advert only telling you the good parts." }
        ]
      }
    }
  },

  6: {
    tier: "Cambridge Primary — Stage 6",
    subjects: {
      english: {
        topics: [
          { t: "Classic & modern fiction", d: "Analyse how writers build character and atmosphere; infer meaning beyond the literal." },
          { t: "Balanced arguments", d: "Write discussion texts presenting both sides of an issue before giving a conclusion." },
          { t: "Advanced grammar", d: "Use relative clauses, modal verbs, and the active and passive voice." },
          { t: "Biography & autobiography", d: "Compare first-person and third-person accounts of real lives." },
          { t: "Summarising & note-taking", d: "Identify key points in a text and summarise them in your own words." },
          { t: "Formal & informal language", d: "Match tone and vocabulary to audience — letters, speeches and messages." }
        ],
        quiz: [
          { q: "Which sentence is written in the passive voice?", o: ["The striker scored a goal.", "A goal was scored by the striker.", "The striker is scoring.", "Score a goal, striker!"], a: 1, e: "In the passive voice, the action is done TO the subject: 'a goal was scored'." },
          { q: "Which is a modal verb?", o: ["jump", "should", "table", "quickly"], a: 1, e: "Modal verbs — can, could, may, might, must, should, will, would — show possibility or obligation." },
          { q: "'The girl, who lived next door, waved.' The underlined part is a…", o: ["main clause", "relative clause", "preposition", "command"], a: 1, e: "'who lived next door' adds extra information about the noun — a relative clause." },
          { q: "Which opening suits a formal letter?", o: ["Hey! What's up?", "Dear Sir or Madam,", "Yo,", "Hiya!"], a: 1, e: "Formal writing uses polite, conventional greetings." }
        ],
        cards: [
          { f: "Active vs passive voice", b: "Active: 'Ali ate the cake.' Passive: 'The cake was eaten by Ali.' Passive hides or delays the doer." },
          { f: "What is inference?", b: "Working out what a text means using clues, even when it isn't stated directly." },
          { f: "What is a relative clause?", b: "Extra information starting with who, which, that, whose, where or when." },
          { f: "Features of a balanced argument", b: "Introduction → arguments for → arguments against → your conclusion. Use connectives like 'however' and 'on the other hand'." },
          { f: "What is a summary?", b: "The key points of a text in your own words — much shorter than the original." }
        ]
      },
      maths: {
        topics: [
          { t: "Order of operations", d: "Use brackets and the correct order of operations in multi-step calculations." },
          { t: "Ratio & proportion", d: "Solve problems involving ratio, scaling recipes and direct proportion." },
          { t: "Fractions, decimals & percentages", d: "Convert fluently between all three and calculate percentages of amounts." },
          { t: "Coordinates & translation", d: "Plot points in all four quadrants; translate and reflect shapes on a grid." },
          { t: "Mean & data", d: "Calculate the mean of a data set and interpret pie charts and line graphs." },
          { t: "Algebraic thinking", d: "Use simple formulae, find unknown values and continue linear sequences." },
          { t: "Circles & 3D shapes", d: "Name the parts of a circle and calculate volumes of cuboids." }
        ],
        quiz: [
          { q: "What is 3 + 4 × 2?", o: ["14", "11", "10", "24"], a: 1, e: "Multiplication comes before addition: 4 × 2 = 8, then 3 + 8 = 11." },
          { q: "Orange squash is mixed 1 : 4 with water. How much water for 2 cups of squash?", o: ["4 cups", "6 cups", "8 cups", "2 cups"], a: 2, e: "Keep the ratio: 1 : 4 = 2 : 8, so 8 cups of water." },
          { q: "The mean of 4, 7, 9 and 12 is…", o: ["7", "8", "9", "32"], a: 1, e: "Add them (32) and divide by how many there are (4): 32 ÷ 4 = 8." },
          { q: "Which point lies in the third quadrant?", o: ["(3, 2)", "(−3, 2)", "(−3, −2)", "(3, −2)"], a: 2, e: "In the third quadrant both x and y are negative." },
          { q: "Convert 3/5 to a percentage.", o: ["35%", "53%", "60%", "65%"], a: 2, e: "3/5 = 6/10 = 60/100 = 60%." }
        ],
        cards: [
          { f: "Order of operations", b: "Brackets → Indices → Division/Multiplication → Addition/Subtraction (BIDMAS)." },
          { f: "How to find the mean", b: "Add all the values, then divide by how many values there are." },
          { f: "Diameter vs radius", b: "The diameter crosses the whole circle through the centre; the radius is half of it." },
          { f: "Volume of a cuboid", b: "Length × width × height, measured in cubic units (cm³)." },
          { f: "What is a ratio?", b: "A comparison of quantities, like 2 : 3. Both parts scale up or down together." }
        ]
      },
      science: {
        topics: [
          { t: "The human body systems", d: "Study the circulatory system — heart, blood vessels — and the effects of diet and exercise." },
          { t: "Classification & adaptation", d: "Classify organisms including micro-organisms; explain how species adapt to habitats." },
          { t: "Electricity & circuits", d: "Use circuit symbols and investigate how voltage and components change brightness." },
          { t: "Light & sight", d: "Explain how we see objects and how light reflects and forms shadows." },
          { t: "Reversible & irreversible changes", d: "Compare dissolving and melting with burning and chemical change." },
          { t: "Evolution & inheritance", d: "Explore how offspring vary and how adaptation can lead to evolution." }
        ],
        quiz: [
          { q: "Which part of the body pumps blood?", o: ["Lungs", "Heart", "Liver", "Kidneys"], a: 1, e: "The heart is a muscle that pumps blood around the circulatory system." },
          { q: "Which of these is an irreversible change?", o: ["Melting ice", "Dissolving sugar", "Burning paper", "Freezing water"], a: 2, e: "Burning creates new substances (ash, smoke) — you can't get the paper back." },
          { q: "We see a book because…", o: ["our eyes send out light", "light reflects off the book into our eyes", "books glow in the dark", "air carries the image"], a: 1, e: "Light from a source bounces off objects and enters our eyes." },
          { q: "Adding more cells (batteries) to a circuit usually makes a bulb…", o: ["dimmer", "brighter", "change colour", "turn off"], a: 1, e: "More cells means more voltage pushing the current, so the bulb glows brighter." },
          { q: "A polar bear's thick fur is an example of…", o: ["camouflage only", "adaptation", "migration", "hibernation"], a: 1, e: "An adaptation is a feature that helps a species survive in its habitat." }
        ],
        cards: [
          { f: "The three types of blood vessel", b: "Arteries (away from the heart), veins (back to the heart), capillaries (tiny connectors)." },
          { f: "What are micro-organisms?", b: "Living things too small to see — bacteria, viruses and fungi. Some are helpful, some harmful." },
          { f: "Reversible vs irreversible change", b: "Reversible: melting, dissolving, freezing. Irreversible: burning, rusting, cooking an egg." },
          { f: "What is inheritance?", b: "Offspring receiving characteristics from their parents — which is why they resemble them." },
          { f: "Circuit symbols to know", b: "Cell (long/short line), bulb (circle with cross), switch (break in the line), buzzer, motor." }
        ]
      },
      global: {
        topics: [
          { t: "Fair trade & global goods", d: "Trace where everyday products come from and who benefits along the way." },
          { t: "Digital world", d: "Debate how the internet changes learning, friendship and privacy." },
          { t: "Protecting habitats", d: "Research endangered species and evaluate conservation projects." },
          { t: "Presenting an argument", d: "Build a claim, support it with evidence, and answer counter-arguments." }
        ],
        quiz: [
          { q: "A counter-argument is…", o: ["repeating your point louder", "the opposing point of view you respond to", "a maths problem", "the conclusion"], a: 1, e: "Strong arguments show you understand the other side — then answer it with evidence." },
          { q: "Which is the best evidence for 'plastic harms sea life'?", o: ["My friend says so", "A scientific study counting affected animals", "A cartoon", "A guess"], a: 1, e: "Research data from a credible study is far stronger than opinion or anecdote." },
          { q: "'Fair trade' aims to make sure…", o: ["products are free", "producers are paid fairly for their work", "shops make more profit", "goods travel further"], a: 1, e: "Fair trade schemes aim to give farmers and makers a fair share of the price." }
        ],
        cards: [
          { f: "Claim → evidence → explanation", b: "State your point, back it with evidence, then explain HOW the evidence supports the point." },
          { f: "What is a global issue?", b: "A challenge that affects people in many countries — like climate change or clean water." },
          { f: "Primary vs secondary sources", b: "Primary: information you gather yourself (interviews, surveys). Secondary: information others published." }
        ]
      }
    }
  },

  7: {
    tier: "Cambridge Lower Secondary — Stage 7",
    subjects: {
      english: {
        topics: [
          { t: "Novel study", d: "Analyse plot structure, characterisation and themes; support ideas with quotations." },
          { t: "Descriptive writing", d: "Craft settings and moods using precise vocabulary, imagery and varied sentence structures." },
          { t: "Language & structure analysis", d: "Comment on writers' choices of words, sentence forms and text structure." },
          { t: "Non-fiction & media", d: "Compare articles, reviews and speeches; identify audience, purpose and viewpoint." },
          { t: "Grammar for effect", d: "Control clauses, punctuation (colons, semi-colons) and paragraph cohesion." },
          { t: "Spoken presentations", d: "Plan and deliver structured talks; respond to questions confidently." }
        ],
        quiz: [
          { q: "A quotation used to support a point should be…", o: ["as long as possible", "short, relevant and explained", "from any book", "invented"], a: 1, e: "Choose the fewest words that prove your point — then analyse them." },
          { q: "Which punctuation correctly joins two related complete sentences?", o: ["A comma alone", "A semi-colon", "No punctuation", "An exclamation mark"], a: 1, e: "A semi-colon links two closely related main clauses; a comma alone creates a splice." },
          { q: "The 'purpose' of a text means…", o: ["its length", "why it was written (to inform, persuade, entertain…)", "its font", "where it was printed"], a: 1, e: "Identifying purpose helps explain the writer's language choices." },
          { q: "'The silence was deafening' is an example of…", o: ["oxymoron", "alliteration", "rhyme", "onomatopoeia"], a: 0, e: "An oxymoron pairs contradictory ideas for effect — silence can't literally deafen." }
        ],
        cards: [
          { f: "P.E.E. paragraphs", b: "Point → Evidence (quotation) → Explanation. The backbone of literature analysis." },
          { f: "What is a theme?", b: "A big idea a text keeps returning to — friendship, power, belonging — not the same as the plot." },
          { f: "Colon vs semi-colon", b: "Colon introduces (a list, an explanation). Semi-colon links two balanced main clauses." },
          { f: "What is connotation?", b: "The feelings a word suggests beyond its meaning — 'snake' connotes danger and deceit." },
          { f: "First vs third person narration", b: "First person ('I') gives intimacy but limited knowledge; third person can see everything." }
        ]
      },
      maths: {
        topics: [
          { t: "Integers & rational numbers", d: "Add, subtract, multiply and divide negative numbers; use factors, multiples and primes." },
          { t: "Expressions & equations", d: "Simplify expressions, expand single brackets and solve one- and two-step equations." },
          { t: "Fractions, decimals & percentages", d: "Calculate with all three, including percentage increase and decrease." },
          { t: "Angles & constructions", d: "Use angle rules for parallel lines and triangles; construct triangles accurately." },
          { t: "Area, perimeter & volume", d: "Find areas of triangles, parallelograms and trapezia; volume of cuboids and prisms." },
          { t: "Probability", d: "Use probability scales from 0 to 1 and calculate probabilities of equally likely outcomes." },
          { t: "Statistics", d: "Compare data sets using the mean, median, mode and range." }
        ],
        quiz: [
          { q: "What is −5 × −4?", o: ["−20", "20", "−9", "9"], a: 1, e: "A negative times a negative gives a positive: −5 × −4 = 20." },
          { q: "Solve: 3x + 5 = 20", o: ["x = 5", "x = 15", "x = 25/3", "x = 3"], a: 0, e: "Subtract 5 from both sides (3x = 15), then divide by 3: x = 5." },
          { q: "The angles of a triangle always add up to…", o: ["90°", "180°", "270°", "360°"], a: 1, e: "The interior angles of any triangle sum to 180°." },
          { q: "A price of $40 increases by 15%. What is the new price?", o: ["$46", "$44", "$55", "$45"], a: 0, e: "15% of 40 is 6, so the new price is 40 + 6 = $46." },
          { q: "Data set: 2, 3, 3, 7, 10. What is the median?", o: ["3", "5", "7", "10"], a: 0, e: "Order the values and take the middle one — the third of five values is 3." }
        ],
        cards: [
          { f: "Area of a triangle", b: "½ × base × height. The height must be perpendicular to the base." },
          { f: "Mean, median, mode, range", b: "Mean = average. Median = middle value. Mode = most common. Range = biggest − smallest." },
          { f: "Rules for negative numbers", b: "Same signs multiply/divide to positive; different signs give negative." },
          { f: "What is a prime number?", b: "A whole number greater than 1 with exactly two factors: 1 and itself. (2, 3, 5, 7, 11…)" },
          { f: "Probability of an event", b: "Number of favourable outcomes ÷ total number of equally likely outcomes. Always between 0 and 1." }
        ]
      },
      science: {
        topics: [
          { t: "Cells & organisms", d: "Study plant and animal cells, specialised cells, and the use of microscopes." },
          { t: "Particle model", d: "Explain solids, liquids and gases, diffusion and gas pressure using particles." },
          { t: "Elements, compounds & mixtures", d: "Meet the periodic table; distinguish elements, compounds and mixtures." },
          { t: "Forces & motion", d: "Measure forces in newtons, calculate speed, and interpret distance–time graphs." },
          { t: "Energy", d: "Track energy transfers between stores and evaluate renewable energy resources." },
          { t: "Ecosystems", d: "Construct food chains and webs; investigate how populations depend on each other." }
        ],
        quiz: [
          { q: "Which structure is found in plant cells but NOT animal cells?", o: ["Nucleus", "Cell membrane", "Cell wall", "Cytoplasm"], a: 2, e: "Plant cells have a rigid cellulose cell wall (plus chloroplasts and a large vacuole)." },
          { q: "In which state are particles arranged in a fixed, regular pattern?", o: ["Gas", "Liquid", "Solid", "Plasma"], a: 2, e: "Solid particles vibrate in fixed positions — giving solids a fixed shape." },
          { q: "A cyclist travels 30 km in 2 hours. Average speed?", o: ["60 km/h", "15 km/h", "28 km/h", "32 km/h"], a: 1, e: "Speed = distance ÷ time = 30 ÷ 2 = 15 km/h." },
          { q: "Water (H₂O) is best described as…", o: ["an element", "a compound", "a mixture", "an alloy"], a: 1, e: "It contains two elements chemically bonded in fixed proportions — a compound." },
          { q: "In a food chain, the arrow means…", o: ["'is bigger than'", "'is eaten by' (energy flows to)", "'lives near'", "'is faster than'"], a: 1, e: "Arrows show the direction energy flows: grass → rabbit → fox." }
        ],
        cards: [
          { f: "Parts of an animal cell", b: "Nucleus (control), cytoplasm (reactions), cell membrane (controls entry/exit), mitochondria (energy release)." },
          { f: "What is diffusion?", b: "Particles spreading from where they are concentrated to where they are not — like perfume across a room." },
          { f: "Speed formula", b: "Speed = distance ÷ time. Rearranged: distance = speed × time." },
          { f: "Element vs compound vs mixture", b: "Element: one type of atom. Compound: atoms chemically bonded. Mixture: substances mingled, not bonded." },
          { f: "What is a producer?", b: "An organism (usually a green plant) that makes its own food by photosynthesis — the start of every food chain." }
        ]
      },
      global: {
        topics: [
          { t: "Climate & environment", d: "Analyse different perspectives — local, national, global — on climate change." },
          { t: "Education for all", d: "Research barriers to schooling worldwide and evaluate possible solutions." },
          { t: "Research skills", d: "Frame research questions, test source reliability and reference your evidence." },
          { t: "Team projects", d: "Plan a group project with roles, deadlines and a reflection on what worked." }
        ],
        quiz: [
          { q: "A 'perspective' in Global Perspectives means…", o: ["a drawing technique", "a viewpoint shaped by someone's situation and values", "a type of graph", "a conclusion"], a: 1, e: "A farmer, a scientist and a politician may all view one issue differently." },
          { q: "Which makes a website MORE reliable?", o: ["No author named", "Recently updated, expert author, citations", "Lots of adverts", "Anonymous comments"], a: 1, e: "Check author expertise, date, evidence and purpose before trusting a source." },
          { q: "Reflection at the end of a project means…", o: ["copying your report again", "considering what went well and what to improve", "deleting your work", "starting over"], a: 1, e: "Reflection turns experience into improvement for next time." }
        ],
        cards: [
          { f: "Local vs national vs global perspectives", b: "The same issue looks different at each level — a flood affects a family, a government, and world climate policy differently." },
          { f: "What is a citation?", b: "A note saying exactly where information came from, so others can check it." },
          { f: "Cause vs consequence", b: "Cause: why something happens. Consequence: what happens as a result. Good analysis links both." }
        ]
      }
    }
  },

  8: {
    tier: "Cambridge Lower Secondary — Stage 8",
    subjects: {
      english: {
        topics: [
          { t: "Comparing texts", d: "Compare two texts on one theme, analysing viewpoint, tone and technique." },
          { t: "Narrative craft", d: "Experiment with structure — flashbacks, dual narratives, cliffhangers — in your own fiction." },
          { t: "Rhetoric & speeches", d: "Study persuasive devices: triads, anaphora, direct address and emotive language." },
          { t: "Poetry analysis", d: "Analyse imagery, form and sound effects, and how they shape meaning." },
          { t: "Writing to argue", d: "Construct essays with counter-arguments, discourse markers and formal register." },
          { t: "Editing & proofreading", d: "Redraft for precision: sentence variety, vocabulary upgrades, flawless punctuation." }
        ],
        quiz: [
          { q: "'Education, education, education' — repeating a word for emphasis is called…", o: ["metaphor", "repetition/anaphora", "onomatopoeia", "irony"], a: 1, e: "Deliberate repetition hammers a point home — a classic rhetorical device." },
          { q: "A 'triad' (rule of three) is used because…", o: ["three items feel rhythmic and memorable", "it saves ink", "it rhymes", "grammar requires it"], a: 0, e: "Groups of three create rhythm and stick in the memory." },
          { q: "Which is the most formal?", o: ["Kids shouldn't have phones in class.", "Phones in lessons? No way!", "Mobile phones should not be permitted during lessons.", "Phones r bad lol"], a: 2, e: "Formal register avoids contractions, slang and chatty tone." },
          { q: "A flashback in a story…", o: ["describes the future", "interrupts the present to show earlier events", "ends the story", "introduces the villain"], a: 1, e: "Flashbacks reveal backstory and change how readers understand the present action." }
        ],
        cards: [
          { f: "Five rhetorical devices", b: "Rule of three, rhetorical questions, direct address ('you'), emotive language, anaphora (repeated openings)." },
          { f: "What is tone?", b: "The writer's attitude to the subject — playful, bitter, urgent — revealed by word choice." },
          { f: "What is juxtaposition?", b: "Placing contrasting ideas side by side so each highlights the other — wealth beside poverty." },
          { f: "Discourse markers for essays", b: "Furthermore, however, in contrast, consequently, ultimately — signposts that guide the reader." },
          { f: "What is irony?", b: "Saying one thing while meaning another, or events turning out opposite to expectation." }
        ]
      },
      maths: {
        topics: [
          { t: "Indices & standard form", d: "Use index laws and write large and small numbers in standard form." },
          { t: "Linear equations & inequalities", d: "Solve equations with brackets and unknowns on both sides; represent inequalities." },
          { t: "Sequences & graphs", d: "Find nth terms of linear sequences and plot straight-line graphs (y = mx + c)." },
          { t: "Ratio, rate & proportion", d: "Divide in a ratio, work with speed and density, and solve best-buy problems." },
          { t: "Geometry & bearings", d: "Calculate interior angles of polygons, use bearings, and enlarge shapes by a scale factor." },
          { t: "Circles", d: "Calculate the circumference and area of circles using π." },
          { t: "Probability & statistics", d: "Use sample space diagrams, mutually exclusive events and frequency tables." }
        ],
        quiz: [
          { q: "Simplify: a³ × a⁴", o: ["a¹²", "a⁷", "2a⁷", "a⁻¹"], a: 1, e: "When multiplying powers of the same base, add the indices: 3 + 4 = 7." },
          { q: "Solve: 2(x − 3) = 10", o: ["x = 2", "x = 8", "x = 6.5", "x = 4"], a: 1, e: "Expand: 2x − 6 = 10 → 2x = 16 → x = 8." },
          { q: "What is the nth term of 5, 8, 11, 14, …?", o: ["n + 3", "3n + 2", "5n", "3n − 2"], a: 1, e: "The sequence goes up in 3s (3n) and the first term is 5, so 3n + 2." },
          { q: "Share $60 in the ratio 2 : 3.", o: ["$20 and $40", "$24 and $36", "$30 and $30", "$25 and $35"], a: 1, e: "5 parts → each part $12, so 2 × 12 = $24 and 3 × 12 = $36." },
          { q: "A circle has radius 5 cm. Its circumference is…", o: ["10π cm", "25π cm", "5π cm", "50π cm"], a: 0, e: "Circumference = 2πr = 2 × π × 5 = 10π ≈ 31.4 cm." }
        ],
        cards: [
          { f: "y = mx + c", b: "m is the gradient (steepness), c is the y-intercept (where the line crosses the y-axis)." },
          { f: "Circumference and area of a circle", b: "C = 2πr (or πd). A = πr². Don't mix them up — area uses r squared." },
          { f: "Standard form", b: "A number written as a × 10ⁿ where 1 ≤ a < 10. E.g. 45 000 = 4.5 × 10⁴." },
          { f: "Sum of interior angles of a polygon", b: "(n − 2) × 180°, where n is the number of sides. Pentagon: 3 × 180 = 540°." },
          { f: "What is a bearing?", b: "A direction measured clockwise from north, always written with three digits — e.g. 065°." }
        ]
      },
      science: {
        topics: [
          { t: "Respiration & circulation", d: "Explain aerobic respiration and how the lungs, heart and blood work together." },
          { t: "Photosynthesis", d: "Investigate how plants make glucose from carbon dioxide and water using light." },
          { t: "Atoms & the periodic table", d: "Explore atomic structure, chemical symbols and patterns in the periodic table." },
          { t: "Chemical reactions", d: "Study combustion, oxidation and acids reacting with metals and carbonates." },
          { t: "Light & sound waves", d: "Investigate reflection, refraction, the spectrum, and how waves carry energy." },
          { t: "Magnetism & electromagnets", d: "Map magnetic fields and build electromagnets, testing what changes their strength." }
        ],
        quiz: [
          { q: "The word equation for photosynthesis is…", o: ["glucose + oxygen → carbon dioxide + water", "carbon dioxide + water → glucose + oxygen (with light)", "water → hydrogen + oxygen", "nitrogen + oxygen → air"], a: 1, e: "Plants use light energy in chloroplasts to build glucose and release oxygen." },
          { q: "Aerobic respiration releases energy from…", o: ["light", "glucose and oxygen", "water only", "carbon dioxide"], a: 1, e: "Glucose + oxygen → carbon dioxide + water, releasing energy in every living cell." },
          { q: "Which particle in an atom carries a negative charge?", o: ["Proton", "Neutron", "Electron", "Nucleus"], a: 2, e: "Electrons (−) orbit the nucleus, which contains protons (+) and neutrons (0)." },
          { q: "Refraction happens when light…", o: ["bounces off a mirror", "changes speed and bends entering a new material", "is absorbed", "disappears"], a: 1, e: "Light bends as it passes between materials of different densities — air to glass, say." },
          { q: "How can you make an electromagnet stronger?", o: ["Fewer coils", "More coils of wire or more current", "Remove the core", "Use plastic wire"], a: 1, e: "More turns, more current, and an iron core all boost the magnetic field." }
        ],
        cards: [
          { f: "Word equation for aerobic respiration", b: "glucose + oxygen → carbon dioxide + water (+ energy). It happens in mitochondria." },
          { f: "The three particles in an atom", b: "Protons (+) and neutrons (0) in the nucleus; electrons (−) in shells around it." },
          { f: "Reflection vs refraction", b: "Reflection: light bounces off a surface. Refraction: light bends as it changes medium and speed." },
          { f: "Acid + metal → ?", b: "Salt + hydrogen. Test for hydrogen: a lit splint gives a squeaky pop." },
          { f: "Why are leaves green?", b: "Chlorophyll absorbs red and blue light for photosynthesis and reflects green light." }
        ]
      },
      global: {
        topics: [
          { t: "Globalisation & trade", d: "Evaluate the winners and losers of global trade using evidence from case studies." },
          { t: "Health & wellbeing", d: "Compare healthcare challenges in different countries and assess interventions." },
          { t: "Analysing arguments", d: "Identify claims, evidence, assumptions and flaws in other people's reasoning." },
          { t: "Independent research report", d: "Plan, research and write a structured report with referenced sources and a conclusion." }
        ],
        quiz: [
          { q: "An 'assumption' in an argument is…", o: ["evidence that is cited", "something taken as true without proof", "the conclusion", "a quotation"], a: 1, e: "Spotting unstated assumptions is key to evaluating whether reasoning holds up." },
          { q: "Which weakens an argument most?", o: ["Strong relevant evidence", "A logical structure", "Evidence that actually contradicts the claim", "A clear conclusion"], a: 2, e: "Contradictory evidence undermines the claim directly." },
          { q: "Globalisation refers to…", o: ["growing connections between countries in trade, culture and communication", "a type of map", "national elections", "space exploration"], a: 0, e: "Goods, ideas, money and people increasingly move across borders." }
        ],
        cards: [
          { f: "Claim vs evidence vs assumption", b: "Claim: what is asserted. Evidence: support offered. Assumption: unstated belief the argument relies on." },
          { f: "What is synthesis?", b: "Combining information from several sources into one coherent answer — not just listing them." },
          { f: "Structure of a research report", b: "Question → context → evidence from multiple perspectives → analysis → conclusion → references." }
        ]
      }
    }
  }
};
