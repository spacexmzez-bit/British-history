// Britishania — Arc 5: Royal Lineage & Ancestors (Interactive Bloodline Chain + Story Chapters)
window.BRITISHANIA_DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [] };

// Verified interactive ancestor chain powering the Lineage Explorer view
window.BRITISHANIA_DATA.lineageChain = [
  { charId: "alfred-the-great", era: "871–899", house: "Wessex", bridgeType: "Founder", bridgeNote: "Saved Wessex at Edington (878) and laid the foundation for a united kingdom.", source: "S1" },
  { charId: "edward-the-elder", era: "899–924", house: "Wessex", bridgeType: "Son", bridgeNote: "Alfred's son; reconquered the Midlands & East Anglia with his sister Æthelflæd.", source: "S1" },
  { charId: "aethelstan", era: "924–939", house: "Wessex", bridgeType: "Son", bridgeNote: "Edward's son; first King of the English (927).", source: "S3" },
  { charId: "william-i", era: "1066–1087", house: "Normandy", bridgeType: "Conquest", bridgeNote: "Distant cousin of Edward the Confessor; took the crown by conquest at Hastings (1066).", source: "S6" },
  { charId: "henry-i", era: "1100–1135", house: "Normandy", bridgeType: "Son", bridgeNote: "William the Conqueror's youngest son; named daughter Empress Matilda heir.", source: "S6" },
  { charId: "empress-matilda", era: "1135–1153", house: "Normandy → Plantagenet", bridgeType: "Daughter", bridgeNote: "Married Geoffrey, Count of Anjou—bridging Normandy into the Plantagenet line.", source: "S7" },
  { charId: "henry-ii", era: "1154–1189", house: "Plantagenet", bridgeType: "Son (Treaty)", bridgeNote: "Matilda's son; took the throne via the 1153 Treaty of Wallingford.", source: "S5" },
  { charId: "edward-iii", era: "1327–1377", house: "Plantagenet", bridgeType: "Descendant", bridgeNote: "Great-great-great-grandson of Henry II; his many sons spawned both Lancaster and York.", source: "S7" },
  { charId: "henry-iv", era: "1399–1413", house: "Lancaster", bridgeType: "Coup (Grandson)", bridgeNote: "Edward III's grandson via John of Gaunt; deposed cousin Richard II in 1399.", source: "S7" },
  { charId: "edward-iv", era: "1461–1483", house: "York", bridgeType: "Civil War", bridgeNote: "Descended from Edward III's sons Lionel and Edmund; took the crown from Henry VI.", source: "S8" },
  { charId: "henry-vii", era: "1485–1509", house: "Tudor", bridgeType: "Conquest + Marriage", bridgeNote: "Beat Richard III at Bosworth (1485) and married Edward IV's daughter Elizabeth of York.", source: "S10" },
  { charId: "margaret-tudor", era: "1489–1541", house: "Tudor → Stuart", bridgeType: "Daughter (Bridge)", bridgeNote: "Henry VII's eldest daughter; married Scotland's King James IV in 1503—creating the Stuart claim.", source: "S40" },
  { charId: "mary-queen-of-scots", era: "1542–1587", house: "Stuart", bridgeType: "Granddaughter", bridgeNote: "Margaret Tudor's granddaughter and mother of James VI/I.", source: "S12" },
  { charId: "james-i", era: "1603–1625", house: "Stuart", bridgeType: "Great-Grandson", bridgeNote: "Margaret Tudor's great-grandson; inherited England from childless Elizabeth I in 1603.", source: "S40" },
  { charId: "george-i", era: "1714–1727", house: "Hanover", bridgeType: "Act of Parliament", bridgeNote: "Great-grandson of James I via Sophia of Hanover; chosen under the Protestant Act of Settlement (1701).", source: "S14" },
  { charId: "queen-victoria", era: "1837–1901", house: "Hanover", bridgeType: "Descendant", bridgeNote: "Last Hanoverian monarch; married Prince Albert of Saxe-Coburg-Gotha in 1840.", source: "S14" },
  { charId: "edward-vii", era: "1901–1910", house: "Saxe-Coburg-Gotha", bridgeType: "Son (New Name)", bridgeNote: "Victoria's son; carried his father Albert's dynasty name onto the throne.", source: "S15" },
  { charId: "george-v", era: "1910–1936", house: "Windsor", bridgeType: "Son (1917 Rebrand)", bridgeNote: "Edward VII's son; renamed the royal house to Windsor on July 17, 1917.", source: "S15" },
  { charId: "george-vi", era: "1936–1952", house: "Windsor", bridgeType: "Son (Abdication)", bridgeNote: "Stepped up after his older brother Edward VIII abdicated on Dec 11, 1936.", source: "S17" },
  { charId: "elizabeth-ii", era: "1952–2022", house: "Windsor", bridgeType: "Daughter", bridgeNote: "George VI's eldest daughter; reigned for 70 years.", source: "S17" },
  { charId: "charles-iii", era: "2022–Present", house: "Windsor", bridgeType: "Son", bridgeNote: "Elizabeth II's eldest son; ascended September 8, 2022.", source: "S13" }
];

window.BRITISHANIA_DATA.arcs.push({
  id: "arc5-lineage",
  number: 5,
  title: "Royal Lineage & Ancestors",
  subtitle: "How the crown jumped between 10 different houses without losing the thread",
  era: "871 – Present",
  status: "playable",
  badgeColor: "violet",
  description: "Ever wondered how a German duke or a Scottish king legally inherited an English throne? Follow the key royal marriages, treaties, and laws—and explore the full interactive Lineage Chain tab.",
  chapters: [
    {
      id: "a5-ch1-normandy-plantagenet",
      year: "1120 – 1154",
      house: "Bloodline Bridge #1",
      title: "How Normandy Turned Into Plantagenet",
      summary: "One royal marriage to a French count creates England's longest-running medieval dynasty.",
      body: [
        "When [[char:henry-i]]'s legitimate son died in 1120, he named his daughter [[char:empress-matilda]] his heir—an unprecedented move in England and Normandy [[src:S5]] [[src:S7]].",
        "[[char:empress-matilda]] married Geoffrey, Count of Anjou (nicknamed 'Plantagenet' after the broom sprig *genista*) [[src:S7]].",
        "Even though Henry's nephew Stephen grabbed the throne in 1135, the 1153 Treaty of Wallingford guaranteed Matilda and Geoffrey's son [[char:henry-ii]] would inherit England in 1154—fusing Norman blood with massive French lands [[src:S5]] [[src:S7]]."
      ],
      dilemma: {
        prompt: "Why did the House name switch from 'Normandy' to 'Plantagenet' in 1154 even though [[char:henry-ii]] was [[char:henry-i]]'s grandson?",
        options: [
          {
            label: "Royal house names traditionally followed the father's line (Geoffrey of Anjou)",
            isHistorical: true,
            feedback: "Exactly—every time a queen or heiress passed the crown to her son, the house name flipped to her husband's family (just like Victoria → Saxe-Coburg-Gotha in 1901)."
          },
          {
            label: "Because Henry II had zero blood connection to William the Conqueror",
            isHistorical: false,
            feedback: "He was literally William the Conqueror's great-grandson through Henry I and Empress Matilda!"
          }
        ],
        whatActuallyHappened: "Through [[char:empress-matilda]]'s marriage to Geoffrey of Anjou and the 1153 Treaty of Wallingford, [[char:henry-ii]] inherited the throne in 1154 and founded the Plantagenet dynasty [[src:S5]] [[src:S7]]."
      },
      sources: ["S5", "S7"]
    },
    {
      id: "a5-ch2-tudor-stuart-bridge",
      year: "1503 – 1603",
      house: "Bloodline Bridge #2",
      title: "Margaret Tudor: The 1503 Wedding That Made Britain Possible",
      summary: "Henry VII marries his daughter to Scotland's king—and 100 years later her great-grandson inherits England.",
      body: [
        "How did a Scottish king end up ruling England in 1603? It all goes back to one wedding a full century earlier: in August 1503, [[char:henry-vii]] married his eldest daughter [[char:margaret-tudor]] to Scotland's King James IV [[src:S40]].",
        "Even though England and Scotland still fought wars (James IV was killed fighting the English at Flodden in 1513), [[char:margaret-tudor]]'s bloodline kept rolling: her son was James V, her granddaughter was [[char:mary-queen-of-scots]], and her great-grandson was [[char:james-i|James VI of Scotland]] [[src:S12]] [[src:S40]].",
        "So when [[char:henry-viii]]'s three kids (Edward VI, [[char:mary-i]], and [[char:elizabeth-i]]) all died with zero children, the crown hopped straight across the border to [[char:margaret-tudor]]'s great-grandson [[char:james-i]] in 1603 [[src:S10]] [[src:S40]]."
      ],
      dilemma: {
        prompt: "It's 1503. [[char:henry-vii]] is arranging [[char:margaret-tudor]]'s marriage to Scotland's James IV. Could he have guessed the 100-year domino effect?",
        options: [
          {
            label: "He actually joked that if the crowns ever merged, the larger kingdom (England) would absorb the smaller",
            isHistorical: true,
            feedback: "A century later, that 1503 match peacefully united the Scottish and English crowns under James VI/I in 1603."
          },
          {
            label: "It had zero effect on English succession",
            isHistorical: false,
            feedback: "Without that 1503 marriage, the Stuarts wouldn't have been next in line in 1603!"
          }
        ],
        whatActuallyHappened: "[[char:margaret-tudor]]'s 1503 marriage to James IV of Scotland made her the great-grandmother of [[char:james-i]], who inherited England when [[char:elizabeth-i]] died childless in 1603 [[src:S10]] [[src:S40]]."
      },
      sources: ["S10", "S12", "S40"]
    },
    {
      id: "a5-ch3-stuart-hanover-bridge",
      year: "1701 – 1714",
      house: "Bloodline Bridge #3",
      title: "Skipping 50+ Relatives: How Hanover Got the Crown",
      summary: "When bloodline collided with religion, Parliament literally rewrote the family tree.",
      body: [
        "By 1701, [[char:queen-anne]] had no surviving children, and Parliament was dead-set against letting deposed Catholic King [[char:james-ii]]'s son take the throne [[src:S12]] [[src:S14]].",
        "So Parliament passed the **Act of Settlement (1701)**: only a Protestant could be monarch [[src:S14]].",
        "That law bypassed dozens of closer Roman Catholic relatives and jumped straight to Sophia, Electress of Hanover (a Protestant granddaughter of [[char:james-i]]). Sophia died in June 1714—just weeks before [[char:queen-anne]]—so her son [[char:george-i]] became king in August 1714 [[src:S14]]."
      ],
      dilemma: {
        prompt: "What did the 1714 arrival of [[char:george-i]] prove about how the British monarchy worked?",
        options: [
          {
            label: "Parliament—not pure bloodline alone—now controlled who was legally allowed to wear the crown",
            isHistorical: true,
            feedback: "100%. The Act of Settlement proved the crown was now a legal job governed by parliamentary statute."
          },
          {
            label: "Whoever had the closest blood tie always won no matter what Parliament said",
            isHistorical: false,
            feedback: "Dozens of closer Catholic claimants were legally skipped over in 1714."
          }
        ],
        whatActuallyHappened: "Under the Act of Settlement (1701), Protestant [[char:george-i]] (son of Sophia of Hanover, granddaughter of [[char:james-i]]) inherited the British crown in 1714 when [[char:queen-anne]] died [[src:S14]]."
      },
      sources: ["S12", "S14"]
    },
    {
      id: "a5-ch4-victoria-to-charles",
      year: "1840 – Present",
      house: "Bloodline Bridge #4",
      title: "Victoria to Charles III: Why the Same Family Changed Names Twice",
      summary: "One marriage changed Hanover to Saxe-Coburg-Gotha—and one world war changed it to Windsor.",
      body: [
        "When [[char:queen-victoria]] married Prince Albert of Saxe-Coburg-Gotha in 1840, her children inherited his German house name—so when Victoria died in 1901, the House of Hanover ended and her son [[char:edward-vii]] began the House of Saxe-Coburg-Gotha [[src:S14]] [[src:S15]].",
        "Sixteen years later, during World War I, [[char:george-v]] ditched the German surname and proclaimed the **House of Windsor** on July 17, 1917 [[src:S15]] [[src:S16]].",
        "From [[char:george-v]] the direct line went through [[char:edward-viii]] (abdicated 1936), [[char:george-vi]], [[char:elizabeth-ii]], and today's [[char:charles-iii]]—all tracing their ancestry right back through Victoria, James I, Henry VII, William I, and Alfred the Great [[src:S15]] [[src:S17]] [[src:S18]]."
      ],
      dilemma: {
        prompt: "If [[char:edward-viii]] hadn't abdicated in December 1936, who would NOT have become queen in 1952?",
        options: [
          {
            label: "[[char:elizabeth-ii]] (assuming Edward VIII had heirs—she was only second in line because her dad was the younger brother)",
            isHistorical: true,
            feedback: "Wild butterfly effect: George VI was never supposed to be king, and Elizabeth II's 70-year reign only happened because her uncle walked away in 1936."
          },
          {
            label: "[[char:queen-victoria]]",
            isHistorical: false,
            feedback: "Victoria had already died in 1901—35 years before Edward VIII's abdication!"
          }
        ],
        whatActuallyHappened: "[[char:edward-viii]]'s December 11, 1936 abdication put his brother [[char:george-vi]] on the throne, leading directly to [[char:elizabeth-ii]] (1952–2022) and [[char:charles-iii]] (2022–present) [[src:S15]] [[src:S17]] [[src:S18]]."
      },
      sources: ["S14", "S15", "S16", "S17", "S18"]
    }
  ],
  quiz: [
    {
      question: "Which 1503 marriage created the bloodline link that let Scottish King James VI inherit England in 1603?",
      options: ["Empress Matilda & Geoffrey of Anjou", "Margaret Tudor & James IV of Scotland", "Victoria & Prince Albert", "Isabella of France & Edward II"],
      correctIndex: 1,
      explanation: "Henry VII's daughter Margaret Tudor married James IV of Scotland in 1503, making her the great-grandmother of James VI/I.",
      source: "S40"
    },
    {
      question: "How was King George I (House of Hanover) related to the Stuart dynasty?",
      options: ["He was Queen Anne's brother", "He was the son of Sophia of Hanover, a granddaughter of James I", "He was William the Conqueror's son", "He had no blood relation at all"],
      correctIndex: 1,
      explanation: "George I was the son of Sophia of Hanover (granddaughter of James I), qualifying as the closest Protestant heir under the 1701 Act of Settlement.",
      source: "S14"
    },
    {
      question: "Why did the royal house name switch from Hanover to Saxe-Coburg-Gotha in 1901?",
      options: ["A civil war", "Edward VII inherited his father Prince Albert's house name", "An Act of Parliament", "The Treaty of Wallingford"],
      correctIndex: 1,
      explanation: "Queen Victoria married Prince Albert of Saxe-Coburg-Gotha in 1840, so their son Edward VII brought his father's house name onto the throne in 1901.",
      source: "S14"
    },
    {
      question: "Which daughter of Henry I bridged the House of Normandy into the House of Plantagenet?",
      options: ["Lady Jane Grey", "Empress Matilda", "Mary I", "Queen Anne"],
      correctIndex: 1,
      explanation: "Empress Matilda married Geoffrey of Anjou, and her son Henry II became the first Plantagenet king in 1154.",
      source: "S7"
    }
  ]
});
