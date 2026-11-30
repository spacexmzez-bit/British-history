// Britishania — Arc 2: Overthrows, Executions & Revolutions (1327–1689)
window.BRITISHANIA_DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [] };

window.BRITISHANIA_DATA.arcs.push({
  id: "arc2-overthrows",
  number: 2,
  title: "Overthrows, Executions & Revolutions",
  subtitle: "When kings lost their crowns, their heads, or control of the streets",
  era: "1327 – 1689",
  status: "playable",
  badgeColor: "rose",
  description: "Being born royal never guaranteed a safe retirement. Play through England's biggest royal takedowns, palace coups, public uprisings, and the moment Parliament put a king on trial.",
  chapters: [
    {
      id: "a2-ch1-edward-ii",
      year: "1326 – 1330",
      house: "Deposition • Plantagenet",
      title: "Edward II: Overthrown by His Own Queen",
      summary: "When a king loses Scotland, alienates his barons, and ticks off his French queen.",
      body: [
        "[[char:edward-ii]] (reigned 1307–1327) had a rough run from day one. He got hammered by Robert the Bruce at the Battle of Bannockburn in 1314 and spent years feuding with his own barons over greedy royal favorites [[src:S20]].",
        "His biggest mistake? Alienating his wife, [[char:isabella-of-france]]. She teamed up with exiled rebel lord [[char:roger-mortimer]], became his lover, and in September 1326 they crossed over to Essex with an army and routed Edward's forces [[src:S19]] [[src:S20]].",
        "[[char:edward-ii]] was forced off the throne in 1327 in favor of his teenage son [[char:edward-iii]], then died mysteriously in captivity at Berkeley Castle in September 1327—widely believed murdered on Mortimer's orders [[src:S19]] [[src:S20]]. Plot twist: three years later in 1330, young [[char:edward-iii]] had [[char:roger-mortimer]] arrested and hanged at Tyburn, sending his own mom into quiet retirement [[src:S19]] [[src:S20]]."
      ],
      dilemma: {
        prompt: "It's 1330. You're 17-year-old [[char:edward-iii]], and [[char:roger-mortimer]] is basically running England behind your back after your dad's murder. What's your move?",
        options: [
          {
            label: "Arrest [[char:roger-mortimer]], have him tried and hanged, and take full control",
            isHistorical: true,
            feedback: "Cold and decisive. Taking out Mortimer in 1330 proved you weren't a puppet king and kicked off a 50-year reign."
          },
          {
            label: "Let Mortimer keep running the kingdom while you stay out of politics",
            isHistorical: false,
            feedback: "Waiting around risked ending up sidelined—or worse, sharing your father's fate."
          }
        ],
        whatActuallyHappened: "In 1330, [[char:edward-iii]] asserted his independence, had [[char:roger-mortimer]] condemned by Parliament and hanged at Tyburn on November 29, 1330, and retired [[char:isabella-of-france]] from power [[src:S19]] [[src:S20]]."
      },
      sources: ["S19", "S20"]
    },
    {
      id: "a2-ch2-peasants-revolt",
      year: "1381",
      house: "Public Revolution",
      title: "The Peasants' Revolt: When Working Folks Stormed London",
      summary: "A brutal poll tax pushes regular people to march on the capital and confront a 14-year-old king.",
      body: [
        "After the Black Death wiped out huge chunks of the workforce, lawmakers tried to freeze wages with the Statute of Labourers (1351). Then in 1380, the government slapped everyone with a deeply hated poll tax—sparking England's first huge popular uprising in 1381 [[src:S21]].",
        "Fired up by radical priest John Ball and led by [[char:wat-tyler]], rebels captured Canterbury, burned John of Gaunt's Savoy Palace, and forced the surrender of the Tower of London on June 14—beheading both the Chancellor (Archbishop Simon of Sudbury) and the Treasurer [[src:S21]].",
        "14-year-old King [[char:richard-ii]] rode out to face the crowd and initially agreed to their demands. But at a tense meeting on June 15, 1381, [[char:wat-tyler]] was killed by order of London's Lord Mayor, the rebellion collapsed, and [[char:richard-ii]] walked back his promises almost immediately [[src:S21]]. Still, the government got the message: England didn't dare levy another poll tax on the poor until 1641 [[src:S21]]."
      ],
      dilemma: {
        prompt: "It's June 1381. You're 14-year-old [[char:richard-ii]], your armies are away, and [[char:wat-tyler]]'s rebels just took the Tower of London. What do you do?",
        options: [
          {
            label: "Ride out personally, promise concessions to calm them down, and buy time",
            isHistorical: true,
            feedback: "Risky as hell for a teenager, but meeting the rebels face-to-face kept the crown alive long enough for the revolt to fracture."
          },
          {
            label: "Hide in the palace and refuse to talk to commoners",
            isHistorical: false,
            feedback: "With the Tower of London already breached and top ministers dead, hiding would've let the revolt spiral completely out of control."
          }
        ],
        whatActuallyHappened: "[[char:richard-ii]] met the rebels and agreed to their terms until [[char:wat-tyler]] was killed on June 15, 1381—after which Richard reversed his promises, though the hated poll tax stayed dead for 260 years [[src:S21]]."
      },
      sources: ["S21"]
    },
    {
      id: "a2-ch3-richard-ii-coup",
      year: "1399",
      house: "Palace Coup • Plantagenet",
      title: "1399: Henry IV Steals the Crown from Richard II",
      summary: "The cousin coup that broke straight-line succession and planted the bomb for the Wars of the Roses.",
      body: [
        "Eighteen years after surviving the Peasants' Revolt, [[char:richard-ii]] made enemies of England's biggest nobles—especially the family of his uncle John of Gaunt [[src:S7]].",
        "In 1399, Gaunt's son [[char:henry-iv]] returned from exile, rallied disgruntled lords, deposed [[char:richard-ii]], and took the crown for the House of Lancaster [[src:S7]] [[src:S8]].",
        "There was one giant problem: by strict bloodline, another branch of [[char:edward-iii]]'s descendants (through his son Lionel, later merged into the House of York) actually had a stronger hereditary claim [[src:S7]]. That disputed 1399 takeover haunted England all the way to 1485 [[src:S7]] [[src:S8]]."
      ],
      dilemma: {
        prompt: "You're [[char:henry-iv]] in 1399. You just forced [[char:richard-ii]] off the throne. What's the catch with taking a crown by force?",
        options: [
          {
            label: "You just proved a king can be replaced—so rival cousins will try the exact same move later",
            isHistorical: true,
            feedback: "100%. Once you break the succession line by force, every ambitious cousin with an army starts eyeing the chair."
          },
          {
            label: "Nobody will ever question your bloodline again",
            isHistorical: false,
            feedback: "The Yorkists definitely noticed—and used it to launch the 30-year Wars of the Roses."
          }
        ],
        whatActuallyHappened: "[[char:henry-iv]] deposed [[char:richard-ii]] in 1399, starting the Lancastrian dynasty—whose contested claim later collided with the House of York in the Wars of the Roses [[src:S7]] [[src:S8]]."
      },
      sources: ["S7", "S8"]
    },
    {
      id: "a2-ch4-princes-tower",
      year: "1483",
      house: "Unsolved Mystery • York",
      title: "The Princes in the Tower: Royal History's Coldest Case",
      summary: "A 12-year-old king and his little brother check into the Tower of London—and never walk out.",
      body: [
        "When [[char:edward-iv]] died in April 1483, his 12-year-old son became King [[char:edward-v]], with his uncle [[char:richard-iii]] named Lord Protector [[src:S22]].",
        "Young [[char:edward-v]] and his younger brother were placed in the Tower of London (then both a royal residence and a fortress). Within weeks, [[char:richard-iii]] had the boys declared illegitimate and took the throne himself on June 26, 1483 [[src:S22]].",
        "Soon after, the two princes vanished from public sight forever. [[char:richard-iii]] was widely suspected of having them murdered—possibly around August 1483—and in 1674 workers renovating the Tower found two child-sized skeletons in a wooden chest, thought to be the boys, though historians still debate the exact details [[src:S22]]."
      ],
      dilemma: {
        prompt: "It's late 1483. Rumors are flying that [[char:edward-v]] and his brother disappeared inside the Tower. How does that hit [[char:richard-iii]]'s reign?",
        options: [
          {
            label: "It wrecks his reputation and pushes even Yorkist supporters toward [[char:henry-vii]]",
            isHistorical: true,
            feedback: "Even without DNA proof, the optics were catastrophic—rebellions erupted in southern England the same year, paving the way for Bosworth in 1485."
          },
          {
            label: "Everyone shrugs and forgets about the missing boy-king",
            isHistorical: false,
            feedback: "Five hundred years later people are still arguing about it—it destroyed Richard's legitimacy overnight."
          }
        ],
        whatActuallyHappened: "[[char:richard-iii]] took the throne on June 26, 1483, [[char:edward-v]] and his brother disappeared in the Tower, and mounting backlash helped [[char:henry-vii]] overthrow Richard at Bosworth Field in 1485 [[src:S9]] [[src:S22]]."
      },
      sources: ["S9", "S22"]
    },
    {
      id: "a2-ch5-lady-jane-grey",
      year: "1553 – 1554",
      house: "9-Day Coup • Tudor",
      title: "Lady Jane Grey: The Reluctant Nine-Day Queen",
      summary: "A teenage scholar gets pushed onto the throne by scheming politicians—and pays for it with her head.",
      body: [
        "When 15-year-old Tudor king Edward VI was dying in July 1553, powerful nobleman John Dudley (Duke of Northumberland) talked him into bypassing his Catholic half-sister [[char:mary-i]] and naming Protestant cousin [[char:lady-jane-grey]] as queen [[src:S23]] [[src:S24]].",
        "[[char:lady-jane-grey]] didn't even want the job—she was shocked when told she'd be crowned, and ruled for just nine days (July 10–19, 1553) before the English public rallied massively behind [[char:mary-i]] as Henry VIII's rightful heir [[src:S23]] [[src:S24]].",
        "[[char:mary-i]] initially spared Jane's life in the Tower of London. But when Jane's father joined Sir Thomas Wyatt's Protestant rebellion in February 1554, Mary saw Jane as too dangerous a rallying point—and had 16- or 17-year-old [[char:lady-jane-grey]] beheaded on Tower Green on February 12, 1554 [[src:S23]] [[src:S24]]."
      ],
      dilemma: {
        prompt: "It's July 1553. You're [[char:lady-jane-grey]], and politicians just handed you a crown you never asked for while [[char:mary-i]] is raising supporters. What happens?",
        options: [
          {
            label: "Your backers melt away in nine days and you hand the crown back to [[char:mary-i]]",
            isHistorical: true,
            feedback: "The public saw Mary as the legit heir under Henry VIII's will—Northumberland's coup collapsed almost instantly."
          },
          {
            label: "Your husband gets crowned king right beside you and rules for 30 years",
            isHistorical: false,
            feedback: "Jane actually refused to make her husband Guildford king without an Act of Parliament—and nine days later they were both prisoners in the Tower."
          }
        ],
        whatActuallyHappened: "[[char:lady-jane-grey]] reigned only from July 10 to July 19, 1553 before [[char:mary-i]] took the throne; after her father joined Wyatt's rebellion, Jane was executed on February 12, 1554 [[src:S23]] [[src:S24]]."
      },
      sources: ["S23", "S24"]
    },
    {
      id: "a2-ch6-mary-queen-of-scots",
      year: "1587",
      house: "Royal Execution • Tudor vs. Stuart",
      title: "Mary, Queen of Scots: One Queen Executes Another",
      summary: "Two royal cousins, rival religions, and 19 years of house arrest ending at the chopping block.",
      body: [
        "[[char:mary-queen-of-scots]] (born December 8, 1542) had a wild life—Queen of Scotland, briefly Queen of France, and a Catholic cousin of Protestant Queen [[char:elizabeth-i]] with a strong claim to the English throne [[src:S12]].",
        "After fleeing turmoil in Scotland, Mary ended up in England—where [[char:elizabeth-i]] kept her under guard because Catholic plotters kept trying to replace Elizabeth with Mary [[src:S12]].",
        "On February 8, 1587, at Fotheringhay Castle, [[char:mary-queen-of-scots]] was executed at age 44—a shocking moment because anointed monarchs almost never executed each other [[src:S12]]. Ultimate irony? When [[char:elizabeth-i]] died childless in 1603, it was Mary's own son [[char:james-i]] who inherited the English crown [[src:S10]] [[src:S12]]."
      ],
      dilemma: {
        prompt: "You're [[char:elizabeth-i]] in 1587. Executing [[char:mary-queen-of-scots]] removes a rival—but what's the massive downside?",
        options: [
          {
            label: "Executing an anointed queen shatters the 'untouchable royal' taboo across Europe",
            isHistorical: true,
            feedback: "That's why Elizabeth hesitated for years—and 62 years later, Parliament used that exact precedent to execute Mary's own grandson, Charles I."
          },
          {
            label: "It guarantees the Stuart family will never touch the English throne",
            isHistorical: false,
            feedback: "Total opposite—Mary's son James VI of Scotland became England's King James I in 1603."
          }
        ],
        whatActuallyHappened: "[[char:mary-queen-of-scots]] was executed at Fotheringhay Castle on February 8, 1587—yet her son [[char:james-i]] still united the Scottish and English crowns in 1603 [[src:S10]] [[src:S12]]."
      },
      sources: ["S10", "S12"]
    },
    {
      id: "a2-ch7-charles-i-execution",
      year: "1649",
      house: "Regicide • Stuart",
      title: "January 30, 1649: England Puts Its Own King on Trial",
      summary: "Not a secret castle murder—a public courtroom verdict and a scaffold outside Whitehall.",
      body: [
        "Plenty of medieval kings got quietly bumped off in castles. What happened to [[char:charles-i]] was completely different: after losing the English Civil Wars (which started in 1642), the army purged Parliament down to the 'Rump Parliament' in 1648 and put the king on public trial [[src:S11]] [[src:S27]] [[src:S28]].",
        "The Rump Parliament sentenced [[char:charles-i]] to death, and on **January 30, 1649**, he was publicly beheaded [[src:S11]] [[src:S27]].",
        "Europe lost its collective mind—regicide (killing a king by law) was treated as the ultimate crime, and foreign powers turned hostile against England [[src:S27]]. By May 1649, Parliament abolished both the monarchy and the House of Lords, launching the 11-year Commonwealth [[src:S27]]."
      ],
      dilemma: {
        prompt: "It's January 1649. You're in the Rump Parliament alongside [[char:oliver-cromwell]]. You've beaten [[char:charles-i]] twice in war. What do you do with him?",
        options: [
          {
            label: "Put him on public trial, execute him, and abolish the monarchy",
            isHistorical: true,
            feedback: "History-shattering move—it proved no king was above the law, but horrified Europe and forced England into a military-backed republic."
          },
          {
            label: "Hand him back full power and hope he doesn't start a third civil war",
            isHistorical: false,
            feedback: "Army leaders believed Charles couldn't be trusted after sparking the Second Civil War—that's why they went nuclear."
          }
        ],
        whatActuallyHappened: "[[char:charles-i]] was beheaded on January 30, 1649, and in May 1649 England was officially declared a kingless Commonwealth [[src:S11]] [[src:S27]]."
      },
      sources: ["S11", "S27", "S28"]
    },
    {
      id: "a2-ch8-glorious-revolution",
      year: "1688 – 1689",
      house: "Constitutional Revolution • Stuart",
      title: "The Glorious Revolution: Parliament Fires a King for Good",
      summary: "No guillotine needed—Parliament invites a Dutch prince over, James II bolts to France, and the Bill of Rights locks in.",
      body: [
        "Even after the Stuarts returned in 1660, drama came right back under [[char:james-ii]] (reigned 1685–1688). He was openly Roman Catholic, suspended legal rights, and in June 1688 had a newborn son—suddenly threatening a permanent Catholic dynasty [[src:S25]].",
        "Leading Englishmen sent an invite to Dutch Protestant ruler William of Orange—who happened to be married to James's Protestant daughter Mary. [[char:william-iii-mary-ii|William landed in November 1688]], James's support evaporated, and [[char:james-ii]] fled to France in December [[src:S25]].",
        "In April 1689, [[char:william-iii-mary-ii]] were crowned joint monarchs—but with strings attached. They accepted the **Declaration of Rights**, turned into the **Bill of Rights (1689)**, which banned monarchs from suspending laws, levying taxes, or keeping a peacetime army without Parliament's okay [[src:S25]] [[src:S26]]. Parliament was now permanently the boss [[src:S25]]."
      ],
      dilemma: {
        prompt: "It's February 1689. You're in Parliament offering the crown to [[char:william-iii-mary-ii]]. What's your non-negotiable condition?",
        options: [
          {
            label: "Make them swear to govern under Parliament's laws via the Declaration & Bill of Rights",
            isHistorical: true,
            feedback: "Game over for absolute monarchy—this single deal permanently shifted Britain into a constitutional monarchy."
          },
          {
            label: "Give them unlimited royal power as long as they promise to be nice",
            isHistorical: false,
            feedback: "After a century of Stuart clashes, Parliament wasn't relying on vibes anymore—they put the rules in writing."
          }
        ],
        whatActuallyHappened: "[[char:william-iii-mary-ii]] accepted the Declaration of Rights and were crowned in April 1689, followed by the Bill of Rights (1689), permanently establishing Parliamentary supremacy [[src:S25]] [[src:S26]]."
      },
      sources: ["S25", "S26"]
    }
  ],
  quiz: [
    {
      question: "Who teamed up with exiled rebel Roger Mortimer to depose King Edward II in 1327?",
      options: ["Elizabeth I", "Isabella of France (his own queen)", "Empress Matilda", "Queen Anne"],
      correctIndex: 1,
      explanation: "Edward II's queen, Isabella of France, allied with Roger Mortimer to invade in 1326 and depose Edward II in 1327.",
      source: "S19"
    },
    {
      question: "What was the immediate trigger of the 1381 Peasants' Revolt led by Wat Tyler?",
      options: ["The Spanish Armada", "The unpopular poll tax of 1380", "The execution of Charles I", "The Act of Settlement"],
      correctIndex: 1,
      explanation: "The 1380 poll tax sparked the 1381 Peasants' Revolt—and afterward England avoided taxing the poor with a poll tax until 1641.",
      source: "S21"
    },
    {
      question: "How long did Lady Jane Grey reign as queen in July 1553 before Mary I took the throne?",
      options: ["Nine days (July 10–19)", "Six months", "Two years", "One day"],
      correctIndex: 0,
      explanation: "Lady Jane Grey reigned for just nine days (10–19 July 1553) before Mary I claimed the crown.",
      source: "S24"
    },
    {
      question: "On what exact date was King Charles I publicly beheaded?",
      options: ["October 14, 1066", "June 15, 1381", "January 30, 1649", "July 17, 1917"],
      correctIndex: 2,
      explanation: "The Rump Parliament sentenced Charles I to death, and he was beheaded on January 30, 1649.",
      source: "S27"
    },
    {
      question: "Which 1689 law from the Glorious Revolution banned monarchs from levying taxes or suspending laws without Parliament?",
      options: ["Treaty of Wallingford", "Bill of Rights", "Statute of Labourers", "Instrument of Government"],
      correctIndex: 1,
      explanation: "The Bill of Rights (1689) outlawed royal suspension of laws, taxation without Parliament, and peacetime standing armies without parliamentary consent.",
      source: "S26"
    }
  ]
});
