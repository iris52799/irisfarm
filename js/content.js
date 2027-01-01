// ═══ All the words in the game live here. Edit freely. ═══════════════════════
window.FARM = {
  // ── MUSIC ──────────────────────────────────────────────────────────────────
  // The game plays a built-in tune for each season and one for the stage.
  // To use your own, put an MP3 or WAV in the music folder and write its path
  // here, e.g. spring: "music/spring.mp3". Season tracks loop.
  music: {
    spring: "", summer: "", autumn: "", winter: "",
    choreo: "", jazz: "", silk: "", swag: "", heels: "", kpop: "", // one for each dance style
    bpm: { choreo: 124, jazz: 106, silk: 76, swag: 74, heels: 92, kpop: 132 }, // tempo of each dance track, so the steps land on the beat
  },

  // ── CROPS = PROJECTS ───────────────────────────────────────────────────────
  crops: [
    { id: "carrot", title: "Metabolites and Macular Degeneration",
      grows: [ // spring, summer, autumn, winter
        { art: "carrot", name: "Bright-Eye Carrots", why: "Carrots, because this one is about eyes." },
        { art: "blueberry", name: "Bright-Eye Blueberries", why: "Blueberries that look back at you, because this one is about eyes." },
        { art: "corn", name: "Bright-Eye Corn", why: "Corn, because the pigment that makes it yellow also sits in the retina." },
        { art: "kale", name: "Bright-Eye Kale", why: "Kale, because it is rich in lutein, a pigment found in the retina." },
      ],
      plain: "Which substances in the blood are linked to a common cause of vision loss?",
      lead: "15 metabolites track with drusen volume, a key marker of age-related macular degeneration, in both Boston and Portugal.",
      facts: [["822", "patients, 2 cohorts"], ["632", "metabolites tested"], ["15", "held up in both"]],
      points: ["Built R pipelines merging retinal imaging, clinical records and blood metabolomics, recovering about 95% of patient-level covariate data.",
               "Used mixed-effects models, cross-cohort meta-analysis and false discovery rate control across 4 research questions.",
               "The 15 stayed robust under 2 ways of adjusting for reticular pseudodrusen."] },
    { id: "sunflower", title: "Vitamin D and IVF Meta-Analysis",
      grows: [ // spring, summer, autumn, winter
        { art: "daffodil", name: "Vitamin D Daffodils", why: "Daffodils, the first sunshine of the year, because sunshine makes vitamin D." },
        { art: "sunflower", name: "Vitamin D Sunflowers", why: "Sunflowers, because sunshine makes vitamin D." },
        { art: "mushroom", name: "Vitamin D Mushrooms", why: "Mushrooms, because they make vitamin D in sunlight too." },
        { art: "aconite", name: "Vitamin D Winter Suns", why: "Little winter suns, for the months when sunshine is hard to find." },
      ],
      plain: "Does taking vitamin D help women with PCOS get pregnant through IVF?",
      lead: "A meta-analysis of clinical pregnancy rates for women with PCOS going through IVF or ICSI.",
      facts: [["5", "randomized trials"], ["1,341", "participants"], ["2", "databases searched"]],
      points: ["Pooled risk ratios in R under a random-effects model, with prediction intervals.",
               "Checked publication bias and ran leave-one-out sensitivity analysis.",
               "Traced remaining heterogeneity to dosing, timing and patient population."] },
    { id: "melon", title: "BMI, Metabolomic Signature and Type 2 Diabetes",
      grows: [ // spring, summer, autumn, winter
        { art: "strawberry", name: "Sugar Strawberries", why: "Strawberries, because this one is about sugar." },
        { art: "melon", name: "Sugar Melons", why: "Melons, because this one is about sugar." },
        { art: "pumpkin", name: "Sugar Pumpkins", why: "Sugar pumpkins, because this one is about sugar." },
        { art: "beet", name: "Sugar Beets", why: "Sugar beets, because this one is about sugar." },
      ],
      plain: "What can genes and blood tell us about body weight and type 2 diabetes?",
      lead: "A metabolomic signature of BMI captures metabolic information that BMI alone does not.",
      facts: [["~800K", "genetic variants"], ["1,368", "participants"], ["3", "significant regions"]],
      points: ["Fit logistic models separately and jointly for BMI and an elastic-net signature.",
               "Ran GWAS of BMI, the signature and type 2 diabetes with REGENIE on a computing cluster, then LD Score Regression for heritability and genetic overlap.",
               "Mendelian randomization supported a causal effect of BMI on type 2 diabetes; the signature lacked power."] },
    { id: "fizz", title: "V121T and Carbonic Anhydrase II",
      grows: [ // spring, summer, autumn, winter
        { art: "tulip", name: "Mutant Tulips", why: "One tulip in the patch is a mutant, like one swapped amino acid in a protein." },
        { art: "fizz", name: "Mutant Fizzberries", why: "Fizzy, because this enzyme works on CO2. Spot the mutant in the patch." },
        { art: "cranberry", name: "Mutant Cranberries", why: "One bush is a mutant, like one swapped amino acid in a protein." },
        { art: "frostberry", name: "Mutant Frostberries", why: "One bush is a mutant, like one swapped amino acid in a protein." },
      ],
      plain: "What happens to an enzyme when one of its building blocks changes?",
      lead: "Swapping one amino acid barely changed how the enzyme works.",
      facts: [["1", "residue changed"], ["V→T", "at position 121"], ["2", "proteins compared"]],
      points: ["Cloned, expressed and purified wild-type and mutant protein, checked by SDS-PAGE.",
               "Unfolding tests hinted at slightly lower stability, not statistically significant.",
               "Kinetics showed no substantial change in catalysis, and DNSA bound a little tighter."] },
    { id: "cherry", title: "Two Public Health Questions, One R Package",
      grows: [ // spring, summer, autumn, winter
        { art: "peas", name: "Twin Peas", why: "Peas that share a vine, because this project answers two questions." },
        { art: "cherry", name: "Twin Cherries", why: "Two cherries on one stem, because this project answers two questions." },
        { art: "pear", name: "Twin Pears", why: "A pair of pears, because this project answers two questions." },
        { art: "holly", name: "Twin Holly", why: "Two berries on every sprig, because this project answers two questions." },
      ],
      plain: "Do waterborne outbreaks peak in summer? Did homicide deaths rise across U.S. states after 2019?",
      lead: "Iris answered both with CDC data, and tested whether each result held up.",
      // parts replaces facts when a project holds more than one analysis
      parts: [
        { name: "Outbreak Seasons", num: "49% vs. 26%", label: "of waterborne and foodborne outbreaks began in summer", text: "Logistic regression on 10,018 outbreaks. The adjusted odds were 2.9 times as high for waterborne ones (95% CI 2.23⁠–⁠3.79)." },
        { name: "Homicide Deaths by State", num: "38 of 45", label: "states, counting DC, had higher rates in 2022–2024 than in 2017–2019", text: "Paired tests within each state. Rates rose by 1.18 deaths per 100,000 people on average (95% CI 0.70⁠–⁠1.67)." } ],
      points: ["Held up without possible duplicate records, without the largest increases, and with population weights.",
               "Shared as an R package with step-by-step reports."],
      link: ["View the Code", "https://github.com/iris52799/finalproject"] },
  ],

  // ── NEIGHBOURS = EXPERIENCE ───────────────────────────
  // The animals are invented characters, and each one works differently:
  //   owl  = stargazing     fox = find the wrong numbers, then shop
  //   badger = knock on doors on a map     tortoise = a rambling story while she knits
  //   frog = finish the rap
  // In a line, "me" is Iris, "npc" is the animal, any other name is a guest speaker.
  // Everything Iris says about work comes from the résumé or the earlier website.
  // Finishing gives Iris a keepsake for the shelf at home. The code is in neighbors.js.
  neighbours: {
    owl: { name: "Professor Hoot", lab: "Liang Lab, Harvard Chan · Multi-omics and genomics · Oct 2025 – present",
      day: { line: "Zzz... too many variants... zzz...", ask: "The professor is asleep. It is daytime.",
        wait: "Sit down and wait for dark", poke: "Rustle a snack bag", poked: ["(The professor opens one eye.)", "I only work at night, Iris. Please come back when the stars are out."] },
      hello: "Good evening, Iris. Please be quiet and look up at the sky.",
      again: "Look at the stars again", chat: { q: "Do you ever sleep?", say: [["npc", "Not often. I like to watch over the computers at night."], ["me", "They can run by themselves, you know."], ["npc", "I know. But they might get lonely."]] },
      seasons: ["It is spring. The birds sing at dawn, exactly when I want to sleep.", "Summer nights are too short. I never finish my work.", "Autumn is my favorite season. The nights are long and clear.", "The snow is quiet and my computers keep me warm. I am very happy, but please don't tell anyone."],
      sky: {
        find: { more: ["Two more to find.", "One more. Take your time."], ask: "Most of these stars flicker. Three of them shine steadily. Can you find them?", miss: ["That one flickers. It is only noise.", "That is noise too, although it is pretty.", "Not that one. Look for a star that never flickers.", "Take your time. Watch first, then choose."],
          hits: [ // said after each star
            [["npc", "Good eyes, Iris. How did you find it so quickly?"], ["me", "It's what I do in the lab. I look for a few real signals in a lot of noise."]],
            [["npc", "And what do you look for there? Stars?"], ["me", "Genetic variants. I scan about 800,000 of them in 1,368 people, to find the ones linked to BMI and type 2 diabetes."]],
            [["npc", "That is the last one. How many real signals did you find in your study?"], ["me", "Three regions, the same as tonight."], ["npc", "Only three, out of so many. That takes patience. What did you do next?"], ["me", "I asked whether BMI really causes diabetes, or only appears next to it. I tested that with a method called Mendelian randomization."]]] },
        twin: { ask: "Here are two skies, Boston and Portugal. One star appears in both. Which one is it?", miss: ["That star is only in one sky. We need one that appears in both.", "Look at the other sky. That star is missing there.", "Look for the same color in the same place."],
          end: [["npc", "Correct. But why did you check both skies? One was enough to find a star."], ["me", "One sky can fool me. In our eye study I compare 822 patients from two places, Boston and Portugal."], ["npc", "And did you find something that appears in both?"], ["me", "Yes. I tested 632 metabolites in their blood. Fifteen were linked to drusen volume in both groups, and that's a key sign of macular degeneration."], ["npc", "That must have been a lot of data to put together."], ["me", "It was. I joined eye scans, clinical records and blood results, and recovered about 95% of the patient-level covariate data."], ["npc", "When we see a result in two places, we can trust it more. Well done."]] },
        flare: { ask: "Iris, look! Every star is shining! Have we discovered everything at once?", tip: "That seems too good to be true. Turn the lens to check the telescope.", label: "Turn the lens",
          end: [["npc", "Oh. The problem was the lens, not the sky. How did you know?"], ["me", "The same thing happened to me. I was studying the choroid, a layer of the eye, in 1,278 eyes, and the results looked too good."], ["npc", "What did you do?"], ["me", "I checked the model before I believed it. It was making weak results look strong, so I refined it, and only then reported anything."], ["npc", "You checked before you celebrated. I am proud of you."]] } },
      gift: { id: "feather", name: "Night Feather", line: "Please take this feather. I give it to people who check their work twice.", about: "From Professor Hoot, for checking the lens before believing the sky." } },

    fox: { name: "Penny Fox", lab: "Analyst Intern, HEOR · Analysis Group · Jun – Aug 2026",
      hello: ["Welcome, Iris! I charge two coins for every sentence I say. Yes, including this one.", "I need your help. My client arrives in an hour, and this bill has mistakes. I'll pay you one coin for each one you find."],
      again: "Check another bill", chat: { q: "Do friends get a discount?", say: [["npc", "Friends pay the full price, but they also get a smile."], ["me", "You smile at everyone."], ["npc", "Yes. It's very good for business."]] },
      seasons: ["Welcome to my spring sale! The prices are the same, but the sign is bigger.", "You did your internship in summer, Iris. I remember, because you bought a lot of lemonade.", "It's autumn, and everyone wants pumpkins. This is my best season.", "The snow is free, Iris. The shovel costs three coins."],
      bill: { note: "Baked this morning: 7 pies, 5 jars of jam, 12 buns, 6 lemonades", ask: "Three numbers on this bill are wrong. Tap them.",
        rows: [["Pies", 8, 3, 24], ["Jars of jam", 5, 4, 25], ["Buns", 12, 1, 12], ["Lemonades", 6, 2, 12]], total: 83,
        fixes: { q0: 7, t1: 20 }, // the third mistake is the total
        right: { q0: "You're right. I baked seven pies, not eight. I may have eaten one.", t1: "Five times four is twenty, not twenty-five. Good catch!", sum: "The total was wrong too? And I sounded so confident!" },
        wrong: ["That number is correct. Try another one.", "That one is fine. Keep looking!", "No, I checked that one myself."], knock: "The sum is right, but the number of pies is wrong. Look at the note.",
        end: [["npc", "You found all three! Where did you learn to read a bill like that?"], ["me", "At my internship. I audited an R pipeline and the Excel files linked to it. They covered 90,000 survey data points."], ["npc", "90,000! Were there any mistakes?"], ["me", "I found workflow issues that affected more than 200 cells. Then I checked seven tables before the client saw them."], ["npc", "Your clients were lucky to have you. Now, come and spend your coins."]] },
      shop: { ask: "Everything costs one coin. What would you like?", broke: "You have no coins left, and there is still one item.", plead: "It's for a friend", glare: "Stare at the last item sadly", free: "All right, you can have it for free. Please don't tell the other customers.",
        goods: [
          { name: "Two-Handled Teapot", icon: "teapot", say: [["npc", "That one has two handles, so two people can pour."], ["me", "I made something like that at work. I designed study forms and physician surveys that work in two languages."], ["npc", "What were they for?"], ["me", "A real-world study of human albumin around surgery. The forms follow patients before, during and after the operation."], ["npc", "Two languages! That would help me sell twice as much."]] },
          { name: "Tower of Papers", icon: "papers", say: [["npc", "Be careful. If you miss one page, the whole tower falls."], ["me", "I know the feeling. I worked on reviews covering up to 127 studies, in cardiology and neurology."], ["npc", "That's a lot of pages. Did you have any help?"], ["me", "Some of the extraction was done with AI. I compared it with the manual version and sorted out the differences."], ["npc", "So you use the machine, but you still check its work. Very wise."]] },
          { name: "Four Little Purses", icon: "purses", say: [["npc", "One purse for each kind of cost. It keeps me honest."], ["me", "We did that too. I worked on budget impact models that covered four areas of healthcare cost."], ["npc", "What does a budget impact model tell you?"], ["me", "How much a new treatment would change what a health plan spends. I wrote and checked the reports that explain it."], ["npc", "I should make one before I buy a bigger stall."]] },
          { name: "Jar of Good Days", icon: "daysjar", say: [["npc", "This jar doesn't hold coins. It holds good days."], ["me", "Some studies count those as well. I worked on one about quality of life, with 600 people in three groups."], ["npc", "What did you want to know?"], ["me", "Whether the results were different from region to region. I wrote the analysis in R, so that another programmer could check every step."], ["npc", "I only count coins. Maybe I should count good days too."]] } ] },
      tab: { talk: "Talking", off: "Discount, because it's you", line: "And here is your bill for our conversation." },
      gift: { id: "coin", name: "Lucky Coin", line: "This coin is a present. You earned it.", about: "From Penny Fox, for finding the mistakes before the client did." } },

    badger: { name: "Atlas", lab: "Quantitative Intern, CARE Lab · Brigham and Women's Hospital · Sep 2026 – present",
      hello: ["Oh, hello Iris.", "I drew this map, but I never met the people who live here. Will you visit them with me?"],
      again: "Walk the map again", chat: { q: "Do you ever get lost?", say: [["npc", "Yes, sometimes on purpose."], ["npc", "I leave my map at home and go for a long walk."], ["me", "Where do you end up?"], ["npc", "Usually back here. I like it here."]] },
      seasons: ["The snow has melted, and the river has moved. I need to draw my map again.", "The light is good in summer. I can draw until late in the evening.", "The leaves have covered all the lines on the ground. I like it that way.", "The snow covers everything. Today, every street looks the same."],
      map: { ask: "Five houses. Knock wherever you like.", note: "An invented town. These grades are not study results.", west: "C", east: "B",
        doors: [ // x and y are percentages of the map; grade is the one at that exact address
          { x: 17, y: 27, grade: "C", who: "A baker", say: [["A baker", "Good morning! Are you the people who draw the maps?"], ["me", "We're checking an old one. In the 1930s, a federal agency called HOLC gave grades to neighborhoods."], ["A baker", "What were the grades for?"], ["me", "They said how risky it was to lend money there. Many Black and immigrant neighborhoods were marked as risky."], ["A baker", "So the people who lived there couldn't get a loan. That isn't a small thing."]] },
          { x: 15, y: 76, grade: "D", who: "A man in his garden", say: [["A man in his garden", "I've lived here for forty years. What does your map say about my house?"], ["me", "Your ZIP code says C, but your address says D."], ["A man in his garden", "Then which one is right?"], ["me", "Your address. That's why I'm testing how often the ZIP code gets it wrong."]] },
          { x: 38, y: 46, grade: "C", who: "A girl on the step", say: [["A girl on the step", "Is my house on your map?"], ["me", "It is now. I place every address one by one."], ["A girl on the step", "Do you do that for real people too?"], ["me", "Not yet. I'm practicing with simulated patients in R, so the method is ready before the real records arrive."]] },
          { x: 57, y: 26, grade: "C", who: "Someone behind a newspaper", say: [["Someone behind a newspaper", "Which map are you using? Every map I see is different."], ["me", "That's part of my job. I check old Census and map data for gaps, and for borders that don't line up."], ["Someone behind a newspaper", "Does one street really matter?"], ["me", "It does for you. Your ZIP code says B, but your house is in the C area."]] },
          { x: 82, y: 62, grade: "B", who: "A nurse, just home", say: [["A nurse, just home", "Hello. What will you use this map for?"], ["me", "A study of abortion timing, using Planned Parenthood medical records. We need a careful way to measure this history."], ["A nurse, just home", "How do you choose one?"], ["me", "I started by reading. I compared eight studies that assigned these grades by ZIP code, census tract or address."]] } ],
        same: "Same grade, both ways.", differ: "The ZIP code got this one wrong.",
        end: ["We visited five houses. The ZIP code gave the wrong grade to two of them.", "I used to think a line on a map was just a line."], quiet: "Stand with him for a moment", speak: "“Now you know who lives there”", last: "Now I will think about the people first, and then draw." },
      gift: { id: "compass", name: "Old Compass", line: "Please take this compass. It will remind you to look for the people a map can miss.", about: "From Atlas, for knocking on every door." } },

    tortoise: { name: "Granny Telomere", lab: "De Vivo Lab, Harvard Chan · Epigenetic epidemiology · Mar 2026 – present",
      hello: "Sit down, dear, and hold this wool. I want to tell you a story while I knit.",
      again: "Hear the story again", chat: { q: "Any gossip?", say: [["npc", "Penny invited Atlas to tea. Then she gave him a bill for it."], ["npc", "And Professor Hoot talks to his computers at night. He thinks nobody knows."], ["me", "I won't tell anyone."], ["npc", "That's what I said too, dear."]] },
      seasons: ["It's spring again, dear. This is my one hundred and fourth.", "It's too hot to hurry today. Luckily, I never hurry.", "I love autumn, dear. It's the perfect weather for knitting.", "I should be asleep all winter, dear, but I would miss the news."],
      story: [ // say, then the visitor picks a reaction, then "then"
        { say: [["npc", "This is a story about growing old. It begins with a cabbage."]], react: [["“A cabbage?”", [["npc", "Yes, a very big one. It isn't important to the story, but I was proud of it."]]], ["Nod politely", [["npc", "You're a good listener, dear. That will help, because it's a long story."]]]] },
        { say: [["npc", "Now look at my wool. My friend Harold taught me this pattern. Each time I copy it, the ball gets a little smaller."]], react: [["“That's what telomeres do!”", [["npc", "Exactly, dear. I just explain it with wool."]]], ["“Wait, who is Harold?”", [["npc", "He is a very old friend. He left to run a race against a hare. He's still running."]]]], then: [["me", "Telomeres are the caps on the ends of our chromosomes. They tend to get shorter as cells divide."], ["npc", "How do you know so much about it?"], ["me", "I read about it for the De Vivo Lab. I review studies on how our cells show their age."]] },
        { say: [["npc", "One day, the doctor asked how old I was. I said that it depends on which clock you use."]], react: [["“Which one did you pick?”", [["npc", "My kitchen clock. It's slow, so I feel younger."]]], ["“A hundred and four?”", [["npc", "That's right! How did you know?"]]]], then: [["npc", "And which clock do you use in your lab?"], ["me", "One inside the cell. There are small chemical marks on our DNA, called methylation, and they change with age too."], ["npc", "So my cells might be younger than my birthday says. I like that clock better."]] },
        { say: [["npc", "And then... the cabbage... zzz..."]], nap: 1, react: [["Cough politely", [["npc", "Oh! I wasn't asleep, dear. I was only resting my eyes."]]], ["Tuck the scarf around her", [["npc", "Oh, thank you, dear. That's very kind."]]], ["Finish the story yourself", [["me", "...and the cabbage lived happily ever after."], ["npc", "Zzz... that's not how it ends, dear."]]]], then: [["npc", "Do people fall asleep when you tell this story?"], ["me", "I hope not! I make lecture slides about telomeres, methylation and aging for graduate students."], ["npc", "And are they still awake at the end?"], ["me", "So far, yes. Longer than you were, Granny!"]] },
        { say: [["npc", "Where was I? Oh yes. Someone has been eating my lettuce. I think it was one of the three chickens."]], react: [["“That's a small sample”", [["npc", "You're right. I'll keep watching them and collect more data."]]], ["“What's the evidence?”", [["npc", "I found beak marks on the leaves. That's good evidence, isn't it?"]]]] },
        { say: [["npc", "There, the scarf is finished, and so is my story. What do you think it was about?"]], react: [["“Growing old”", [["npc", "Yes, dear. And about taking your time."]]], ["“The cabbage”", [["npc", "Ha! You really were listening."]]]] } ],
      gift: { id: "scarf", name: "A Very Slow Scarf", line: "I started this scarf in 1987, and I finished it today with you. It's yours, dear.", about: "From Granny Telomere, for sitting through the whole story." } },

    frog: { name: "Cyan", lab: "Gisriel Lab, UW–Madison · Protein biochemistry · Aug 2024 – Feb 2025",
      hello: "Hey Iris! Let's write a rap about your work. I'll start each rhyme, and you finish it.",
      again: "Rap again", chat: { q: "What rhymes with cyanobacteria?", say: [["npc", "\"Wisconsin cafeteria.\" I thought about it for a long time."], ["me", "That's actually very good."], ["npc", "Thank you! It took me eleven months."]] },
      seasons: ["Spring is busy. I have four hundred new nephews in this pond.", "Summer is the best time to live in a pond. The water is perfect.", "The leaves fall on the water, and I use them as boats.", "The pond is frozen, so I'm learning to ice skate. I fall down a lot."],
      rap: { ask: "Choose the word that rhymes and is also true.", title: "Pond Science", play: "Play the whole track", bow: "Take a bow",
        bars: [ // Cyan's line, Iris's line up to the gap, [right word, two wrong words], what Cyan says to each wrong word
          ["Down in my pond where the green things grow", "I ran their proteins through a gel, nice and", ["slow", "loud", "spicy"], ["A loud gel? I've never heard one!", "Please don't eat the gel!"]],
          ["Cyanobacteria, they're eating light", "SDS-PAGE, HPLC, I gotta read it", ["right", "later", "sideways"], ["That doesn't rhyme with \"light\". Try again!", "Sideways? That would hurt your neck!"]],
          ["My algae went on strike and the tank looked bad", "Changed one thing at a time and kept the notes I", ["had", "lost", "ate"], ["Oh no, not the notes! Try again.", "Scientists shouldn't eat their notes!"]],
          ["So how many flops did you manage to drop", "About a quarter fewer, and I didn't", ["stop", "float", "blink"], ["I love floating, but it doesn't rhyme.", "You never blinked? Your eyes must hurt!"]],
          ["Fifty in the room and they're staring at you", "I put up every band and I walked them", ["through", "home", "twice"], ["You walked all fifty people home? That's kind, but no.", "Close! Listen to the last word in my line."]],
          ["Now you're up in a tree where the big computers glow", "But I still check the sample before I say I", ["know", "guess", "nap"], ["Professor Hoot would not like that answer!", "A nap sounds nice, but it doesn't rhyme."]] ],
        end: [["npc", "That was great! We should record an album. But was it all true?"], ["me", "Every line. When I tuned how the cultures grow, failed runs dropped by about 25%, and we saved 20 to 30% of our lab time."], ["npc", "And the fifty people in the room?"], ["me", "Also true. I presented at more than five meetings, and some had over 50 researchers."], ["npc", "Fifty people! I get nervous in front of three fish."]] },
      gift: { id: "jar", name: "Jar of Glow", line: "Take this jar of glowing pond water. It will light your way home. Please don't drink it!", about: "From Cyan. It lights your way after dark." } },
  },

  // What Iris is looking for: shown on the notice board, the mailbox and the résumé page
  hire: "I graduate in May 2027 and I'm open to full-time roles in HEOR and real-world evidence, biotech, pharma, consulting, and healthcare investing. If my work sounds useful to your team, I'd love\u00a0to\u00a0chat.",

  board: { title: "Hi, I'm Iris", lead: "I'm a Master's student in Epidemiology at Harvard T.H. Chan School of Public Health.",
    points: ["My work bridges experimental biology and quantitative methods: GWAS pipelines, multi-omics and risk prediction.",
             "I also dance. A lot. The stage is up the road to the east."] },

  house: { title: "Two Diplomas on the Wall", schools: [
    { name: "Harvard T.H. Chan School of Public Health", degree: "M.S. Epidemiology, GPA 3.98", dates: "Sep 2025 – May 2027 (expected)", color: "#a51c30" },
    { name: "University of Wisconsin–Madison", degree: "B.S. Biochemistry and Psychology, GPA 4.0, Dean's List", dates: "Sep 2021 – May 2025", color: "#c5050c" } ] },

  // Fishing from the dock. Each fish carries one thing about Iris. Add as many as you like;
  // colors are body and fins; each id has its own drawing in art.js (FISH). extra lines are for when every fish has been caught.
  fishing: { title: "Fun Fact Pond", sign: "Every fish in this pond knows a fun fact about Iris. Cast a line from the dock!", early: "Too early. Wait until the float goes under.", late: "It got away. Try again!", dark: "One more fish lives here, but it only comes out at night.",
    fish: [
      { id: "pixel", name: "Pixel Perch", colors: ["#7a4fc0", "#c9b0f5"], fact: "This website was inspired by Iris's favorite game, Stardew Valley." },
      { id: "home", name: "Island Bream", colors: ["#3f7fc4", "#bfe0ff"], fact: "Iris is from Xiamen, a city by the sea in Fujian, China." },
      { id: "food", name: "Hungry Herring", colors: ["#d9503f", "#ffc9a8"], fact: "Iris loves Asian cuisine. This fish was hoping you wouldn't mention food." },
      { id: "shy", name: "Shy Puffer", colors: ["#6cb45c", "#d8f0b8"], fact: "Iris is an introvert, but becomes outgoing when there is work to do." },
      { id: "night", name: "Midnight Eel", colors: ["#3b2b74", "#8a6fd0"], night: true, fact: "Iris is a night owl. Professor Hoot approves." }, // night: only bites after dark
      { id: "sweet", name: "Cupcake Fish", colors: ["#ff9cc4", "#fff3dc"], fact: "Iris is bad at cooking, but good at making desserts." },
      { id: "double", name: "Double Trout", colors: ["#4faeb0", "#bdf0ea"], fact: "Iris studied two subjects at the same time: biochemistry and psychology." },
      { id: "infj", name: "INFJellyfish", colors: ["#9a74dc", "#e3d3ff"], fact: "Iris's MBTI type is INFJ, and she is 93% J. There is always a plan." },
      { id: "bike", name: "Wobbly Flounder", colors: ["#3fae8f", "#c8f5e2"], fact: "Iris cannot swim or ride a bike. This fish is trying to learn both." },
      { id: "boba", name: "Boba Betta", colors: ["#d9a877", "#f6e3c8"], fact: "Iris loves milk tea so much that she drinks one cup every day." },
      { id: "trip", name: "Flying Fish", colors: ["#4f9fe0", "#d8f0ff"], fact: "Iris loves making plans and traveling. This fish has already packed." },
      { id: "coffee", name: "Coffee Bass", colors: ["#8a5140", "#e8b98a"], fact: "Iris is always up for a coffee chat. You can ask for one at the mailbox." } ],
    extra: ["You caught an old boot. The frog says it's his.", "You caught a very small wave.", "A fish you know came back to say hello."] },

  // The design table inside the wardrobe. The order of each list matters: the drawings in art.js follow it.
  design: { title: "Design an Outfit", invite: "As a child, Iris wanted to be a fashion designer. Today, it's your turn.", open: "Design an Outfit", edit: "Change My Design", mine: "Your Design",
    cuts: ["Day Dress", "Ball Gown", "Hanfu", "Overalls"], hats: ["Straw Hat", "Beret", "Flower Crown", "Hair Bow", "Nothing"], patterns: ["Plain", "Striped", "Dotted", "Checked"],
    colors: ["Lavender", "Pink", "Red", "Orange", "Yellow", "Green", "Teal", "Blue", "Midnight", "Cream"],
    praise: ["Simple and lovely. Iris would wear this every day.", "What a gown! The stage is ready for you.", "Beautiful. It looks ready for a dance.", "Practical and stylish. The crops approve."] },

  // The postcard visitors can take home.
  postcard: { title: "A Postcard for You", lead: "Thank you for visiting. Here is something to take home.", greeting: "Greetings from Iris's Farm", 
    // The letter: hello, then a line about what this visitor did, then a goodbye for the season (spring, summer, autumn, winter).
    hello: "I'm so glad you came!", one: { owl: "Professor Hoot named a star after you", fox: "Penny Fox says you have a good eye", badger: "Atlas is adding you to his map", tortoise: "Granny Telomere is knitting you a scarf", frog: "Cyan is writing a rap about you" },
    two: "{a} and {b} miss you", many: "your new friends here already miss you", all: "the whole farm already misses you", crops: "the garden looks happier", fish: "the fish still talk about you", none: "There is so much more I'd love to show you.",
    bye: ["Come back soon. The flowers miss you!", "Come back soon. I'll save you a seat!", "Come back soon. I'll leave a light on!", "Stay warm, and come back soon!"], sign: "Warmly, Iris" },

  // The window at home, by season: spring, summer, autumn, winter.
  window: {
    day: ["The cherry trees are in bloom. The hens look very pleased about it.", "It's sunny outside. The frog is floating on his back.", "Leaves are falling. Atlas has stopped sweeping his map table.", "It's snowing. The snowman is wearing your hat."],
    night: ["It's a quiet spring night. You can hear the frog practicing.", "The fireflies are out.", "The sky is very clear tonight. Professor Hoot must be happy.", "The snow is glowing under the lamps. Everyone else is asleep, except the owl."] },

  // The skill board at home. Red string joins each skill to the places Iris used it.
  // cards: id is a crop or neighbor. threads: where = card id and what the skill did there.
  // Work cards. A visitor earns one after each neighbor, and the harvest of a crop fills in the projects.
  // about is one plain sentence: what is this work for? facts can be left out.
  work: { title: "My Collection", lead: "Meet the neighbors, grow the crops and go fishing to fill this up. Pick anything here to read more.", jobs: "Experience", crops: "Projects", fish: "Fun Facts", earned: "New Keepsake!", card: "Project Card", stamp: "Collected", did: "What I Did", used: "Skills I Used",
    sum: "In short: I turn messy health data into evidence that people can trust.",
    cards: {
      fox: { org: "Analysis Group", role: "Analyst Intern, Health Economics", when: "Jun – Aug 2026",
        about: "Using real-world data to show how a disease and its treatment affect patients and costs.",
        facts: [["90,000", "survey data points audited"], ["200+", "reporting cells with issues found"], ["600", "participants in a regional analysis"]],
        did: ["Checked an R pipeline and its Excel reports before they went to the client.", "Designed study protocols and physician surveys in two languages.", "Reviewed the evidence in cardiology and neurology."],
        used: ["R", "Real-World Evidence", "Study Design", "Budget Impact"] },
      owl: { org: "Liang Lab, Harvard Chan", role: "Graduate Research Assistant, Multi-Omics", when: "Oct 2025 – Now",
        about: "Looking for genes and blood metabolites linked to body weight, diabetes and eye disease.",
        facts: [["822", "patients in Boston and Portugal"], ["632", "blood metabolites tested"], ["~800K", "genetic variants scanned"]],
        did: ["Merged eye scans, clinical records and blood data into one dataset.", "Found 15 metabolites linked to a key marker of macular degeneration in both cohorts.", "Ran genome-wide studies of BMI and type 2 diabetes."],
        used: ["R", "GWAS", "Metabolomics", "Mixed Models", "Meta-Analysis"] },
      badger: { org: "CARE Lab, Brigham and Women's", role: "Quantitative Intern, Reproductive Health Equity", when: "Sep 2026 – Now",
        about: "Finding a careful way to measure historical redlining for a study of abortion timing.",
        facts: [["8", "studies compared"], ["2", "ways to assign a grade, tested in simulation"]],
        did: ["Reviewed how other studies link patients to old housing maps.", "Checked historical Census and map data for gaps.", "Simulated patients to see how often a ZIP code gives the wrong grade."],
        used: ["R", "Simulation", "Literature Review", "Health Equity"] },
      tortoise: { org: "De Vivo Lab, Harvard Chan", role: "Graduate Research Assistant, Epigenetics", when: "Mar 2026 – Now",
        about: "Understanding how our cells show their age, through telomeres and DNA methylation.",
        did: ["Review studies on epigenetics and biomarkers of aging.", "Turn the research into lecture slides for graduate students."],
        used: ["Literature Review", "Epigenetics", "Teaching Slides"] },
      frog: { org: "Gisriel Lab, UW–Madison", role: "Research in Protein Biochemistry", when: "Aug 2024 – Feb 2025",
        about: "Studying the proteins that cyanobacteria use to turn light into energy.",
        facts: [["~25%", "fewer failed runs"], ["20–30%", "of lab time saved"], ["50+", "researchers in the audience"]],
        did: ["Studied protein complexes with SDS-PAGE, HPLC and UV-Vis.", "Improved how the bacteria were grown.", "Presented at more than five lab and department meetings."],
        used: ["SDS-PAGE", "HPLC", "UV-Vis", "Presenting"] } } },

  // The letter every new visitor opens first. It can be read again at the mailbox.
  letter: { sealed: "You have a letter!", open: "Open the Letter", hello: "Dear visitor,",
    text: ["Welcome to my farm! I'm Iris. I study epidemiology at Harvard, and this is where I grow my research.",
           "Today, you get to be me. Water my projects, visit my neighbors, and look around my house. The neighbors know my work well, so ask them anything."],
    bye: "See you out there,", ps: "P.S. The cat likes to be petted. Once.",
    guide: { walk: ["Arrow keys or WASD to walk", "Tap where you want to go"], use: ["Press E to talk, plant and open things", "Tap a person or a thing to use it"], list: "The Journal keeps a list of things to find", cv: "In a hurry? My résumé is always at the top right" },
    go: "Step Outside", cv: "Read the Résumé", morning: "Good morning! What a nice day on the farm." },

  ideas: { title: "What I Can Do", lead: "Pick a skill to see where I used it. Pick a card to see what it took.", jobs: "Experience", skills: "Skills", crops: "Projects",
    // about is the small line on each card. Only cards named under a skill's "where" get a string.
    cards: { jobs: [
        { id: "fox", name: "Analysis Group", about: "Health economics internship" },
        { id: "owl", name: "Liang Lab", about: "Multi-omics and genomics" },
        { id: "badger", name: "CARE Lab", about: "Reproductive health equity" },
        { id: "tortoise", name: "De Vivo Lab", about: "Epigenetics and aging" },
        { id: "frog", name: "Gisriel Lab", about: "Protein biochemistry" } ],
      crops: [
        { id: "carrot", name: "Metabolites and Macular Degeneration", about: "Eye health in two cohorts" },
        { id: "melon", name: "BMI and Type 2 Diabetes", about: "Genetics and metabolites" },
        { id: "sunflower", name: "Vitamin D and IVF", about: "A review of clinical trials" },
        { id: "fizz", name: "Carbonic Anhydrase Mutant", about: "One changed amino acid" },
        { id: "cherry", name: "Two CDC Data Analyses", about: "Outbreaks and homicide deaths" } ] },
    threads: [
      { skill: "R and Data Pipelines", tools: "R, Python, REDCap, Git, Linux", where: { fox: "Audited a three-script pipeline behind 90,000 survey data points.", owl: "Merged scans, clinical records and metabolites for 822 patients.", badger: "Simulated patients to compare two ways of assigning grades.", carrot: "Recovered about 95% of patient-level covariate data.", sunflower: "Pooled the risk ratios in R.", cherry: "Built an R package around two CDC datasets." } },
      { skill: "Statistical Modeling", tools: "Mixed models, causal inference, FDR", where: { fox: "Built a regional interaction analysis for 600 participants.", owl: "Found and fixed models that inflated significance.", badger: "Testing how often a ZIP code gives the wrong grade.", carrot: "Mixed-effects models across four research questions.", melon: "Logistic models for BMI and its metabolite signature.", cherry: "Logistic regression with clustered errors, and paired tests." } },
      { skill: "Statistical Genetics", tools: "GWAS, LDSC, Mendelian randomization", where: { owl: "Genome-wide studies on a computing cluster.", melon: "About 800,000 variants, with three significant regions." } },
      { skill: "Multi-Omics", tools: "Metabolomics, risk prediction", where: { owl: "Links blood metabolites to eye scans and genetics.", carrot: "Tested 632 metabolites. 15 held up in both cohorts.", melon: "Studied a metabolite-based signature of BMI." } },
      { skill: "Meta-Analysis", tools: "metafor, METAL, random-effects models", where: { owl: "Combined results across cohorts.", carrot: "Combined results from Boston and Portugal.", sunflower: "Five randomized trials with 1,341 participants." } },
      { skill: "HEOR and Real-World Evidence", tools: "Study design, surveys, budget impact", where: { fox: "Designed protocols and surveys, and documented budget impact models.", badger: "Defining the exposure for a study of medical records." } },
      { skill: "Literature Review", tools: "Search, extraction, synthesis", where: { fox: "Targeted reviews in cardiology and neurology.", badger: "Brought together eight studies on historical redlining.", tortoise: "Reviews on epigenetics and biomarkers of aging.", sunflower: "Searched two databases for trials." } },
      { skill: "Lab Techniques", tools: "SDS-PAGE, HPLC, protein purification", where: { frog: "Studied protein complexes with SDS-PAGE, HPLC and UV-Vis.", fizz: "Cloned, expressed and purified two versions of one protein." } },
      { skill: "Communication", tools: "Reports, slides, bilingual materials", where: { fox: "Client-facing tables, reports and presentation materials.", tortoise: "Lecture slides for graduate students.", frog: "Presented at more than five lab and department meetings." } } ] },

  // The photo album at home. Add as many as you like: put the file in the photos folder
  // and add a line here.
  photos: [
    { src: "images/photos/graduation.jpg", alt: "Graduating from the University of Wisconsin–Madison" },
    { src: "images/photos/analysis-group.jpg", alt: "Summer internship at Analysis Group" },
    { src: "images/photos/dance-2486.jpg", alt: "Iris performing Chinese-style choreography on stage" },
    { src: "images/photos/dance-4385.jpg", alt: "The History, a Chinese-style lyrical piece led by Iris" },
    { src: "images/photos/dance-4386.jpg", alt: "Group piece at the 2025 Dancas Showcase, led by Iris and other board members" },
    { src: "images/photos/dance-4392.jpg", alt: "On stage at the 2023 Dancas Showcase" },
    { src: "images/photos/dance-4394.jpg", alt: "On stage at the 2023 Dancas Showcase" } ],

  shed: { title: "What's in the Tool Shed", tools: [
    { icon: "can",  name: "Evidence and Outcomes", items: "Real-world evidence, study design, evidence synthesis, meta-analysis, linear mixed models, budget impact modeling, causal inference" },
    { icon: "hoe",  name: "Code", items: "R, Stata, Python, Git, REDCap, Linux, Bash, Conda, REGENIE, METAL" },
    { icon: "flask", name: "Genetics and Omics", items: "GWAS, LD Score Regression, QTL mapping, Mendelian randomization, metabolome-wide association, FDR correction, risk prediction" } ] },

  // Iris's real dances. Fill in style and title to change what each button says.
  // style is one of choreo, jazz, silk, swag, heels, kpop; leave it empty if it is none of them.
  videos: [
    { url: "https://www.youtube.com/watch?v=Biw95Urci5c", style: "jazz", title: "It's OK I'm OK", year: 2025 },
    { url: "https://www.youtube.com/watch?v=WNQkLmbcO-o", style: "choreo", title: "Indigo", year: 2025 },
    { url: "https://www.youtube.com/watch?v=Q166v3WMm1I", style: "silk", title: "The History", year: 2025 },
    { url: "https://www.youtube.com/watch?v=0K85xYhGfPk", style: "swag", title: "Love Mi Ladies", year: 2024 },
    { url: "https://www.youtube.com/watch?v=oL_aidqm5xw", style: "heels", title: "Buttons", year: 2023 },
    { url: "https://www.youtube.com/watch?v=h_UyQAbX0VI", style: "kpop", title: "WDA", year: 2026 } ],

  dance: { ask: "Which style shall we dance?", styles: { choreo: "Choreography", jazz: "Jazz Funk", silk: "Chinese-Style", swag: "Swag", heels: "Heels", kpop: "K-Pop" }, watch: "Watch the Real Iris", watchTitle: "The Real Stage", watchLead: "This is what it looks like when Iris isn't made of pixels.",
    name: "Iris", lab: "Dancas Dance Crew, UW–Madison", lines: [
      "This is my favorite spot on the farm.",
      "I've led and performed more than 10 pieces: choreography, jazz funk, Chinese-style dance, heels, K-pop and more.",
      "I was a board member of Dancas Dance Crew. I led choreography, ran rehearsals and helped a 40-person team put on annual showcases.",
      "Dance taught me to care about details no one notices when you get them right, and to trust the people next to you." ] },

  mail: { title: "Write to Me", lead: "Always up for a coffee chat.", links: [
    ["Email", "iiiiiris52799@outlook.com", "mailto:iiiiiris52799@outlook.com"],
    ["LinkedIn", "in/yirong-c", "https://www.linkedin.com/in/yirong-c-0282a9270"],
    ["GitHub", "iris52799", "https://github.com/iris52799"],
    ["Résumé", "Read it here", "#resume"] ] },

  // ── TIMELINE ───────────────────────────────────────────────────────────────
  // Months are "YYYY-MM". Leave "to" empty for something still going on.
  // Projects are listed under the timeline without dates.
  // who: the neighbor to visit. planned: true for an end date in the future.
  timeline: { from: "2021-09", to: "2027-05", groups: [
    { name: "Studying", items: [
      { who: "house", title: "University of Wisconsin–Madison", from: "2021-09", to: "2025-05", note: "B.S. in Biochemistry and Psychology. GPA 4.0, Dean's List." },
      { who: "house", title: "Harvard T.H. Chan School of Public Health", from: "2025-09", to: "2027-05", planned: true, note: "M.S. in Epidemiology, expected May 2027. GPA 3.98." } ] },
    { name: "Working", items: [
      { who: "frog", title: "Gisriel Lab, UW–Madison", from: "2024-08", to: "2025-02", note: "Protein biochemistry with light-eating cyanobacteria." },
      { who: "owl", title: "Liang Lab, Harvard Chan", from: "2025-10", to: "", note: "Genome-wide studies and multi-omics, including an eye study across Boston and Portugal." },
      { who: "tortoise", title: "De Vivo Lab, Harvard Chan", from: "2026-03", to: "", note: "Literature reviews and lecture slides on telomeres, DNA methylation and aging." },
      { who: "fox", title: "Analysis Group, Analyst Intern", from: "2026-06", to: "2026-08", note: "Health economics and outcomes research: audits, surveys and budget impact models." },
      { who: "badger", title: "Brigham and Women's Hospital, CARE Lab", from: "2026-09", to: "", note: "Measuring historical redlining for a reproductive health equity study." } ] } ] },

  // ── THE RÉSUMÉ PAGE ────────────────────────────────────────────────────────
  // Wording follows Iris's November 2026 résumé. The phone number is left out on
  // purpose, because a public web page can be read by anyone.
  cv: {
    name: "Iris (Yirong) Chen", place: "Boston, MA", email: "iiiiiris52799@outlook.com", linkedin: "https://www.linkedin.com/in/yirong-c-0282a9270", linkedinText: "linkedin.com/in/yirong-c-0282a9270", github: "https://github.com/iris52799", githubText: "github.com/iris52799",
    summary: "MS candidate in Epidemiology at Harvard T.H. Chan School of Public Health with experience in clinical cohort research, genetic and metabolomic epidemiology, health equity research, and HEOR/RWE consulting. Skilled in building reproducible R analysis pipelines, harmonizing multi-source clinical data (REDCap, imaging, metabolomics), designing real-world studies, and turning literature into clear reports and presentations.",
    jobs: [
      { role: "Analyst Intern, Health Economics and Outcomes Research (HEOR)", org: "Analysis Group", dates: "06/2026 – 08/2026", points: [
        "Audited a 3-script R pipeline and linked Excel deliverables for 90,000 survey data points in a real-world disease-burden study; identified workflow issues affecting 200+ reporting cells and validated 7 reporting tables before client delivery",
        "Independently developed a geographic-region interaction analysis in R for an HRQoL study of 600 participants across 3 study groups, producing audit-ready scripts and outputs for independent programmer review",
        "Designed bilingual clinical research protocols, data collection forms, and physician surveys for a RWE study of perioperative human albumin use, capturing prescribing patterns, outcomes, healthcare resource utilization, and costs across pre-, intra-, and postoperative care",
        "Drafted and quality-controlled technical study reports and budget impact model documentation across 4 healthcare cost domains, developing supporting appendices, model-source files, and reference materials",
        "Conducted targeted literature reviews in cardiology and neurology, synthesizing evidence from reviews with up to 127 unique studies, reconciling AI-assisted and manual extraction, and standardizing findings into client-facing tables, reports, and presentation materials"] },
      { role: "Graduate Research Assistant, Multi-Omics and Genomics", org: "Liang Lab, Harvard T.H. Chan School of Public Health", dates: "10/2025 – Present", points: [
        "Run genome-wide association studies (GWAS) of BMI, a metabolite-based BMI score, and type 2 diabetes (T2D) across ~800K genetic variants in 1,368 participants on a high-performance computing (HPC) cluster, identifying 3 significant genetic regions; estimate heritability, genetic overlap, and the causal effect of BMI on T2D (REGENIE, LD Score Regression, Mendelian randomization)",
        "Build R pipelines merging retinal imaging (OCT), REDCap clinical records, and blood metabolomics for 822 patients in Boston and Portugal into one analysis-ready dataset of 632 metabolites for an age-related macular degeneration (AMD) study, recovering ~95% of patient-level covariate data through systematic missingness audits and multi-source merging",
        "Test 632 metabolites for links to AMD across 4 research questions using mixed-effects models, cross-cohort meta-analysis, and false discovery rate control, identifying 15 metabolites consistently associated with drusen volume (a key AMD marker) in both cohorts and robust to 2 reticular pseudodrusen (RPD) adjustment strategies",
        "Extend the metabolite analysis to 3 choroidal OCT measures (thickness, vessel thickness, vascularity index) in 1,278 eyes; diagnose inflated significance in longitudinal models and refine the model specification before reporting results"] },
      { role: "Quantitative Intern, Reproductive Health Equity", org: "Brigham and Women’s Hospital (CARE Lab / Planned Parenthood)", dates: "09/2026 – Present", points: [
        "Synthesize 8 studies comparing ZIP-code, census-tract, and address-level assignment of historical redlining (HOLC) grades into a literature review guiding exposure definition for a Planned Parenthood EMR study of abortion timing",
        "Review and extend R exploratory analyses of historical Census and HOLC map data for coverage, data quality, and boundary alignment",
        "Simulate patient-level data in R to compare address-level point-in-polygon and ZIP-code HOLC grade assignment, assessing exposure misclassification and running model diagnostics ahead of real EMR data"] },
      { role: "Graduate Research Assistant, Epigenetic Epidemiology", org: "De Vivo Lab, Harvard T.H. Chan School of Public Health", dates: "03/2026 – Present", points: [
        "Conduct literature reviews on epigenetic mechanisms and aging biomarkers, synthesizing primary sources to support ongoing lab research",
        "Prepare graduate-level epigenetics lecture slide decks from primary literature on telomere biology, DNA methylation, and aging"] } ],
    schools: [
      { role: "Master of Science, Epidemiology", org: "Harvard T.H. Chan School of Public Health, Boston, MA", dates: "09/2025 – 05/2027 (Expected)", note: "GPA: 3.98/4.0", points: ["Relevant coursework: Applied Regression Analysis, Study Design in Epidemiologic Research, Research Synthesis & Meta-Analysis, Epidemiologic Methods in Health Services Research, Analysis of Genetic Association Studies, Cancer Prevention"] },
      { role: "Bachelor of Science, Biochemistry and Psychology", org: "University of Wisconsin – Madison, Madison, WI", dates: "09/2021 – 05/2025", note: "GPA: 4.0/4.0, Dean’s List", points: ["Relevant coursework: Biochemical Methods, Fundamentals of Analytical Science, Nutritional Biochemistry and Metabolism"] } ],
    skills: [
      ["HEOR, RWE & Epidemiology", "Real-World Evidence, Study Design, Health Outcomes Research, Evidence Synthesis, Meta-Analysis, Linear Mixed Models, Budget Impact Modeling, Causal Inference, Primary/Secondary Research, Research Methodologies"],
      ["Programming & Computational Tools", "R (lmerTest, metafor), Stata, Python, Git/GitHub, REDCap, Unix/Linux, Bash Scripting, Conda Environment, REGENIE, METAL, Microsoft Office (Word, Excel, PowerPoint, Outlook)"],
      ["Statistical Genetics & Multi-Omics", "GWAS, GWAS Meta-Analysis, LD Score Regression, QTL Mapping, Mendelian Randomization, Multi-Omics Analysis, Metabolome-Wide Association Studies, FDR Correction, Risk Prediction Modeling, Quantitative Analysis"] ],
  },
};
