// Britishania — Arc 7: How the Monarchy System Evolved (927–Present)
// Includes interactive systemStages data for the Crown vs. Parliament Power Gauge.
window.BRITISHANIA_DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [] };

window.BRITISHANIA_DATA.systemStages = [
  {
    id: "sys-1",
    year: "927 – 1066",
    label: "Anglo-Saxon Witan",
    crownPower: 80,
    parliamentPower: 20,
    shape: "Warrior Kingship + Advisory Council",
    keyLimit: "The Witan (council of wise men) advised on laws, taxes, and could confirm or even depose a failing king.",
    source: "S46"
  },
  {
    id: "sys-2",
    year: "1066 – 1214",
    label: "Norman Feudal Crown",
    crownPower: 92,
    parliamentPower: 8,
    shape: "Centralized Feudal Monarchy",
    keyLimit: "William I replaced the Witan with a feudal baronial council and mapped the whole realm in the 1086 Domesday Book.",
    source: "S47"
  },
  {
    id: "sys-3",
    year: "1215",
    label: "Magna Carta",
    crownPower: 75,
    parliamentPower: 25,
    shape: "Law Above the King (On Paper)",
    keyLimit: "Rebel barons forced King John at Runnymede (June 15, 1215) to accept that even the king is bound by written law.",
    source: "S48"
  },
  {
    id: "sys-4",
    year: "1265 – 1295",
    label: "Early Parliament & Commons",
    crownPower: 65,
    parliamentPower: 35,
    shape: "Three Estates Bargaining Over Taxes",
    keyLimit: "Simon de Montfort (1265) and Edward I's Model Parliament (1295) brought county knights & town burgesses into tax negotiations.",
    source: "S49"
  },
  {
    id: "sys-5",
    year: "1689 – 1701",
    label: "Bill of Rights & Act of Settlement",
    crownPower: 35,
    parliamentPower: 65,
    shape: "Parliamentary Supremacy Locked In",
    keyLimit: "Monarchs could no longer suspend laws, tax without Parliament, or keep a peacetime standing army—and Parliament chose the royal line.",
    source: "S26"
  },
  {
    id: "sys-6",
    year: "1721 – 1911",
    label: "Prime Minister, Reform & Lords Curb",
    crownPower: 15,
    parliamentPower: 85,
    shape: "Cabinet Government & Elected Commons",
    keyLimit: "Sir Robert Walpole normalized PM-led cabinet rule; Reform Act 1832 widened voting; Parliament Act 1911 stripped the Lords' permanent veto.",
    source: "S50"
  },
  {
    id: "sys-7",
    year: "Today",
    label: "Modern Constitutional Monarchy",
    crownPower: 5,
    parliamentPower: 95,
    shape: "Reigns, Does Not Govern",
    keyLimit: "King Charles III acts strictly on ministerial advice; Royal Assent hasn't been refused since Queen Anne in 1708.",
    source: "S50"
  }
];

window.BRITISHANIA_DATA.arcs.push({
  id: "arc7-system",
  number: 7,
  title: "How the Monarchy System Evolved",
  subtitle: "From medieval warlords to a strictly restrained constitutional monarchy",
  era: "927 – Present",
  status: "playable",
  badgeColor: "orange",
  description: "How did Britain go from kings who owned the whole country to a monarch who can't even veto a bill? Trace every constitutional turning point—and test the interactive Crown vs. Parliament Power Gauge.",
  chapters: [
    {
      id: "a7-ch1-witan",
      year: "927 – 1066",
      house: "Stage 1 • Anglo-Saxon System",
      title: "The Witan: England's First Reality Check on Kings",
      summary: "Before Parliament existed, Anglo-Saxon kings still had to consult a council of heavyweights.",
      body: [
        "Even back under [[char:aethelstan]] and [[char:edward-the-confessor]], English kings weren't total solo dictators. They ruled alongside the **Witan** (*witenagemot*—literally 'meeting of wise men'), an assembly of top nobles and church leaders [[src:S46]].",
        "Kings consulted the Witan on major laws, taxes, land grants, and rebellions [[src:S46]]. Even wilder: the Witan helped approve new kings (like picking [[char:harold-ii]] in January 1066) and could even depose a ruler who badly botched the job [[src:S46]].",
        "Catch? The Witan wasn't elected—and meeting without the king's permission counted as treason [[src:S46]]. Still, it planted the very first seed of 'kings should consult a council.'"
      ],
      dilemma: {
        prompt: "You're an Anglo-Saxon king in the 900s. Why bother calling the Witan instead of ruling solo?",
        options: [
          {
            label: "Without buy-in from regional earls and bishops, your laws and taxes wouldn't get enforced",
            isHistorical: true,
            feedback: "Exactly—medieval kings had no modern police force, so keeping the Witan onside was how you actually ran the realm."
          },
          {
            label: "Because the Witan was elected by universal adult vote",
            isHistorical: false,
            feedback: "Not even close—it was an elite council of nobles and churchmen, centuries before democratic elections."
          }
        ],
        whatActuallyHappened: "Anglo-Saxon monarchs consulted the Witan on laws, taxes, and succession until 1066, when Norman kings replaced it with the feudal *commune concilium* [[src:S46]]."
      },
      sources: ["S46"]
    },
    {
      id: "a7-ch2-feudal-domesday",
      year: "1066 – 1086",
      house: "Stage 2 • Norman Centralization",
      title: "Norman Feudalism & The 1086 Domesday Book",
      summary: "William the Conqueror cranks royal power to maximum and catalogs every farm and cow in England.",
      body: [
        "After winning at Hastings in 1066, [[char:william-i]] cranked royal centralization way up. He replaced the Anglo-Saxon Witan with a feudal baronial council (*commune concilium*) where lords owed personal loyalty and military service directly to the king in exchange for land [[src:S6]] [[src:S46]].",
        "To know exactly what his new kingdom was worth—and how much tax he could squeeze out of it—[[char:william-i]] ordered a massive nationwide land survey in 1086 [[src:S47]].",
        "Locals nicknamed the resulting two-volume record the **Domesday Book** (like 'Doomsday' / Judgment Day) because its rulings on land and taxes were final [[src:S47]]. Kept today at Britain's National Archives, it's the ultimate snapshot of peak medieval royal power [[src:S47]]."
      ],
      dilemma: {
        prompt: "It's 1086. Why did [[char:william-i]] send royal commissioners to count every estate, mill, and landowner in England?",
        options: [
          {
            label: "To lock down feudal land ownership and maximize royal tax revenue",
            isHistorical: true,
            feedback: "Total power move—if the king knows every acre you hold, nobody can dodge taxes or fake a land claim."
          },
          {
            label: "To hand out free land back to Anglo-Saxon rebels",
            isHistorical: false,
            feedback: "The Domesday Book cemented Norman control over England's land."
          }
        ],
        whatActuallyHappened: "[[char:william-i]] commissioned the 1086 Domesday Book (Great and Little Domesday), giving the Norman crown unprecedented administrative and tax control [[src:S47]]."
      },
      sources: ["S6", "S46", "S47"]
    },
    {
      id: "a7-ch3-magna-carta",
      year: "June 15, 1215",
      house: "Stage 3 • Rule of Law",
      title: "Magna Carta (1215): The King Isn't Above the Law",
      summary: "Fed-up barons corner King John in a riverside meadow and force him to put royal limits in writing.",
      body: [
        "By 1215, [[char:king-john]] (reigned 1199–1216) had lost Normandy to France, fought with the Pope, and hammered his barons with sky-high taxes [[src:S48]]. Rebellious nobles captured London and cornered him at **Runnymede**, a meadow by the Thames [[src:S48]].",
        "On **June 15, 1215**, [[char:king-john]] affixed his seal to **Magna Carta** ('Great Charter') [[src:S48]]. Across 63 clauses—including Clause 61 setting up 25 barons to monitor the king—it established the revolutionary principle that even the monarch is subject to the law of the land [[src:S48]].",
        "John immediately tried to wiggle out of it (and the Pope annulled it), sparking civil war—but after John died in 1216, his young son Henry III reissued Magna Carta in 1216, 1217, and 1225, turning it into a permanent cornerstone of due process and constitutional rights [[src:S48]]."
      ],
      dilemma: {
        prompt: "It's June 15, 1215 at Runnymede. You're [[char:king-john]], surrounded by armed barons who hold London. What's the big deal about Magna Carta?",
        options: [
          {
            label: "For the first time, it puts in writing that the king himself has to follow the law",
            isHistorical: true,
            feedback: "Even though it started as a feudal deal for rich barons, that single 'king under the law' principle echoed for the next 800+ years."
          },
          {
            label: "It immediately created modern universal elections in 1215",
            isHistorical: false,
            feedback: "Not yet—it protected 'free men' and baronial rights first, and took centuries to expand into full democracy."
          }
        ],
        whatActuallyHappened: "[[char:king-john]] sealed Magna Carta at Runnymede on June 15, 1215; reissued under Henry III (1216, 1217, 1225), it anchored the rule of law in English governance [[src:S48]]."
      },
      sources: ["S48"]
    },
    {
      id: "a7-ch4-model-parliament",
      year: "1265 – 1295",
      house: "Stage 4 • Birth of Parliament",
      title: "The Model Parliament (1295): No Cash Without Representation",
      summary: "Kings need war money—so they start inviting knights and townspeople to sit alongside lords and bishops.",
      body: [
        "Thirty years after rebel baron [[char:simon-de-montfort]] first invited county knights and town burgesses to his 1265 Parliament [[src:S42]], King [[char:edward-i]] realized a smart trick: if you want people to pay war taxes, invite their reps to agree to them [[src:S49]].",
        "In **1295**, [[char:edward-i]] summoned what historians call the **Model Parliament**—bringing together all three estates: clergy, nobles, and commons (knights from shires and burgesses from boroughs) [[src:S49]].",
        "Each group debated separately and voted its own tax share (the clergy gave a tenth, barons/knights an eleventh, boroughs a seventh) [[src:S49]]. Over time, the nobles and bishops became the **House of Lords**, while elected county and town reps became the **House of Commons** [[src:S49]]."
      ],
      dilemma: {
        prompt: "You're [[char:edward-i]] in 1295 needing money for wars. Why copy your old enemy [[char:simon-de-montfort]]'s idea of inviting townspeople to Parliament?",
        options: [
          {
            label: "Because towns had growing wealth—and getting their reps' consent made collecting taxes way easier",
            isHistorical: true,
            feedback: "Classic 'power of the purse'—once kings needed Commons' permission for taxes, Commons gained massive leverage over royal policy."
          },
          {
            label: "Because you wanted to retire and let townspeople run the army",
            isHistorical: false,
            feedback: "Edward I still ran the show—he just needed cash, and accidentally helped build the institution that would eventually outgrow the crown."
          }
        ],
        whatActuallyHappened: "[[char:edward-i]]'s 1295 Model Parliament assembled clergy, nobles, and commons together, setting the enduring blueprint for the English Parliament [[src:S49]]."
      },
      sources: ["S42", "S49"]
    },
    {
      id: "a7-ch5-bill-of-rights",
      year: "1689 – 1708",
      house: "Stage 5 • Parliament Takes the Crown's Keys",
      title: "Bill of Rights (1689) & The Last Royal Veto (1708)",
      summary: "After a century of Stuart showdowns, Parliament puts hard legal handcuffs on the monarchy.",
      body: [
        "The 1600s settled the big question of who was boss: after [[char:charles-i]]'s execution (1649) and [[char:james-ii]]'s ouster in the Glorious Revolution (1688–89), [[char:william-iii-mary-ii]] accepted the **Bill of Rights (1689)** [[src:S25]] [[src:S26]].",
        "The Bill of Rights drew hard red lines: no monarch could suspend laws, collect taxes, or maintain a peacetime standing army without Parliament's consent, and MPs got free speech and free elections [[src:S26]]. Then the **Act of Settlement (1701)** let Parliament legally pick who could inherit the throne [[src:S14]].",
        "Just how fast did royal veto power fade? On **March 11, 1708**, [[char:queen-anne]] refused Royal Assent to the Scottish Militia Bill—and **no British monarch has ever refused Royal Assent to a parliamentary bill since** [[src:S50]]."
      ],
      dilemma: {
        prompt: "It's March 11, 1708. [[char:queen-anne]] just vetoed the Scottish Militia Bill. How many times has a British monarch vetoed a bill passed by Parliament in the 300+ years since?",
        options: [
          {
            label: "Zero times—Royal Assent became a constitutional formality",
            isHistorical: true,
            feedback: "Wild fact: March 11, 1708 was literally the last time a British sovereign said no to a parliamentary bill."
          },
          {
            label: "Dozens of times every century",
            isHistorical: false,
            feedback: "Never again! As cabinet and Parliament gained full control, refusing Royal Assent became constitutionally unthinkable."
          }
        ],
        whatActuallyHappened: "After the 1689 Bill of Rights locked in parliamentary supremacy [[src:S26]], [[char:queen-anne]] exercised the final refusal of Royal Assent on March 11, 1708 [[src:S50]]."
      },
      sources: ["S14", "S25", "S26", "S50"]
    },
    {
      id: "a7-ch6-pm-reform-1911",
      year: "1721 – 1911",
      house: "Stage 6 • Cabinet & Democracy",
      title: "Prime Ministers, Reform Acts & Taming the Lords",
      summary: "Executive power moves to Downing Street, voting expands, and the elected Commons becomes supreme.",
      body: [
        "Under the Hanoverians ([[char:george-i]] and [[char:george-ii]]), [[char:robert-walpole]] (1721–1742) established the modern **Prime Minister** model—where the leader of Parliament's majority runs daily government and cabinet [[src:S45]].",
        "In **1832**, the landmark **Reform Act** expanded voting and modernized parliamentary seats (King William IV was so grumpy about it he refused to give Royal Assent in person, using a Royal Commission instead) [[src:S50]].",
        "Finally, after a huge showdown over the 1909 'People's Budget,' the **Parliament Act 1911** stripped the unelected House of Lords of its permanent veto over bills passed by the elected House of Commons—making elected MPs the decisive voice of British law [[src:S50]]."
      ],
      dilemma: {
        prompt: "By 1911, who actually held the final say on British laws and budgets?",
        options: [
          {
            label: "The elected House of Commons and the Prime Minister's Cabinet",
            isHistorical: true,
            feedback: "Spot on—the 1832 Reform Act and 1911 Parliament Act finished transferring real governing power to elected representatives."
          },
          {
            label: "The monarch and unelected hereditary lords",
            isHistorical: false,
            feedback: "By 1911, both the monarch's veto and the House of Lords' permanent veto were history."
          }
        ],
        whatActuallyHappened: "Through [[char:robert-walpole]]'s PM precedent, the Reform Act 1832, and the Parliament Act 1911, governing authority shifted decisively to the elected House of Commons [[src:S45]] [[src:S50]]."
      },
      sources: ["S45", "S50"]
    },
    {
      id: "a7-ch7-modern-constitutional",
      year: "Today",
      house: "Stage 7 • Constitutional Monarchy",
      title: "Today's Constitutional Monarchy: Reigns, Doesn't Govern",
      summary: "What King Charles III actually does—and doesn't do—in modern Britain.",
      body: [
        "Today's British monarchy under [[char:charles-iii]] is a strictly **constitutional monarchy**: the King is Head of State, while the elected Prime Minister and Parliament run the government [[src:S13]] [[src:S49]] [[src:S50]].",
        "On paper, laws are still enacted in the King's name, Parliament is opened by the Sovereign, and the PM meets weekly with the King. In practice, every formal royal power (appointing ministers, giving Royal Assent, dissolving Parliament) is exercised strictly on elected ministers' advice [[src:S50]].",
        "The core rule of survival? **Political neutrality.** By staying completely out of party politics—as modeled by [[char:george-vi]], [[char:elizabeth-ii]], and [[char:charles-iii]]—the monarchy evolved from medieval absolute rule into a ceremonial symbol of national continuity [[src:S15]] [[src:S50]]."
      ],
      dilemma: {
        prompt: "Under Britain's current constitutional monarchy, what happens when Parliament passes a controversial new law?",
        options: [
          {
            label: "The King grants Royal Assent by convention—staying strictly above party politics",
            isHistorical: true,
            feedback: "Correct—refusing Royal Assent today would trigger an instant constitutional crisis."
          },
          {
            label: "The King personally rewrites the bill and fires the Prime Minister",
            isHistorical: false,
            feedback: "Nope—those days ended centuries ago."
          }
        ],
        whatActuallyHappened: "In modern Britain, [[char:charles-iii]] serves as a politically neutral constitutional Head of State whose Royal Assent is granted by convention on parliamentary bills [[src:S13]] [[src:S50]]."
      },
      sources: ["S13", "S15", "S49", "S50"]
    }
  ],
  quiz: [
    {
      question: "What was the name of the Anglo-Saxon council of wise men that advised kings on laws and succession?",
      options: ["The Witan", "The Rump", "The House of Commons", "The Cabinet"],
      correctIndex: 0,
      explanation: "The Witan (witenagemot) advised Anglo-Saxon kings on laws, taxes, and succession until 1066.",
      source: "S46"
    },
    {
      question: "Where and when did rebel barons force King John to seal Magna Carta?",
      options: ["Hastings, Oct 14, 1066", "Runnymede, June 15, 1215", "Bosworth, Aug 22, 1485", "Westminster, Jan 30, 1649"],
      correctIndex: 1,
      explanation: "King John sealed Magna Carta at Runnymede on June 15, 1215, establishing that the king is subject to the law.",
      source: "S48"
    },
    {
      question: "Which king summoned the landmark 1295 Model Parliament including clergy, nobles, and commons?",
      options: ["William I", "King John", "Edward I", "Henry VIII"],
      correctIndex: 2,
      explanation: "Edward I's 1295 Model Parliament assembled clergy, nobles, knights, and town burgesses.",
      source: "S49"
    },
    {
      question: "Who was the LAST British monarch to refuse Royal Assent to a bill passed by Parliament (March 11, 1708)?",
      options: ["Charles I", "Queen Anne", "Queen Victoria", "George V"],
      correctIndex: 1,
      explanation: "Queen Anne refused Royal Assent to the Scottish Militia Bill on March 11, 1708—the last time a monarch ever did so.",
      source: "S50"
    },
    {
      question: "What did the Parliament Act 1911 change about how Britain is governed?",
      options: ["It abolished the monarchy", "It restricted the House of Lords' power to permanently veto Commons bills", "It created the Domesday Book", "It moved Parliament to Scotland"],
      correctIndex: 1,
      explanation: "After the 1909 'People's Budget' clash, the Parliament Act 1911 curbed the unelected House of Lords' veto power.",
      source: "S50"
    }
  ]
});
