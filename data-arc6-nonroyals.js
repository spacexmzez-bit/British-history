// Britishania — Arc 6: Non-Royal Power Players (1162–1955)
window.BRITISHANIA_DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [] };

window.BRITISHANIA_DATA.arcs.push({
  id: "arc6-nonroyals",
  number: 6,
  title: "Non-Royal Power Players",
  subtitle: "The archbishops, rebels, fixers, plotters & Prime Ministers who shook the crown",
  era: "1162 – 1955",
  status: "playable",
  badgeColor: "cyan",
  description: "Kings and queens didn't make history alone. Meet six legendary non-royals—from a murdered archbishop and a rebel parliament-maker to Guy Fawkes, Britain's first Prime Minister, and Winston Churchill.",
  chapters: [
    {
      id: "a6-ch1-thomas-becket",
      year: "1162 – 1170",
      house: "Church vs. Crown • Non-Royal",
      title: "Thomas Becket: Best Friend Turned Royal Nightmare",
      summary: "Henry II makes his loyal drinking buddy Archbishop of Canterbury—and instantly regrets it.",
      body: [
        "[[char:thomas-becket]] (born c. 1118), son of a Norman merchant, started out as [[char:henry-ii]]'s ultra-loyal Chancellor (1155–1162) [[src:S41]]. Thinking Becket would keep the Church on a short leash, Henry pushed him into becoming Archbishop of Canterbury in 1162 [[src:S41]].",
        "Plot twist: the second [[char:thomas-becket]] got the job, he flipped completely—living an austere, devout life and fiercely defending Church independence against Henry's Constitutions of Clarendon (1164) [[src:S41]].",
        "After years of bitter feuding, four knights rode to Canterbury Cathedral on **December 29, 1170** and cut Becket down with swords inside the church [[src:S41]]. Europe was horrified: Becket was made a saint in 1173, and in 1174 [[char:henry-ii]] had to perform public penance at Canterbury [[src:S41]]."
      ],
      dilemma: {
        prompt: "You're [[char:henry-ii]] in 1170. Four of your knights just murdered Archbishop [[char:thomas-becket]] inside Canterbury Cathedral. How do you survive the PR disaster?",
        options: [
          {
            label: "Walk barefoot to Canterbury for public penance in 1174 to make peace with the Church",
            isHistorical: true,
            feedback: "Humiliating, yes—but it saved Henry from excommunication and kept his empire intact."
          },
          {
            label: "Brag about the murder and dare the Pope to do something",
            isHistorical: false,
            feedback: "In medieval Europe, getting excommunicated gave every rival king and rebel baron an excuse to invade you."
          }
        ],
        whatActuallyHappened: "Four knights murdered [[char:thomas-becket]] in Canterbury Cathedral on December 29, 1170; he was canonized in 1173, and [[char:henry-ii]] did public penance in 1174 [[src:S41]]."
      },
      sources: ["S41"]
    },
    {
      id: "a6-ch2-simon-de-montfort",
      year: "1264 – 1265",
      house: "Birth of Commons • Non-Royal",
      title: "Simon de Montfort: The Rebel Baron Who Invited Commoners to Parliament",
      summary: "He captured King Henry III, ran England for a year, and called the 1265 Parliament that sparked the House of Commons.",
      body: [
        "French-born nobleman [[char:simon-de-montfort]], Earl of Leicester (married to King Henry III's sister), got fed up when Henry III kept breaking his reform promises [[src:S42]].",
        "On **May 14, 1264**, Simon beat and captured King Henry III (and his son Edward) at the Battle of Lewes, briefly becoming England's de facto ruler [[src:S42]].",
        "Needing wider backing, [[char:simon-de-montfort]] summoned a landmark **Parliament in 1265**—for the first time inviting not just big lords, but knights from counties *and* elected representatives (burgesses) from towns and boroughs [[src:S42]]. Prince Edward escaped and killed Simon at the Battle of Evesham on August 4, 1265, but the seed of the House of Commons had been planted forever [[src:S42]]."
      ],
      dilemma: {
        prompt: "It's 1265. You're [[char:simon-de-montfort]], holding King Henry III prisoner, and rival barons are starting to turn on you. Who do you invite to your new Parliament?",
        options: [
          {
            label: "Summon knights from the shires AND ordinary townspeople (burgesses) from boroughs",
            isHistorical: true,
            feedback: "History-making move—bringing townspeople into Parliament in 1265 laid the groundwork for the House of Commons."
          },
          {
            label: "Only invite your three closest buddies and skip Parliament completely",
            isHistorical: false,
            feedback: "Without broader support, you'd just look like a regular tyrant—and you'd never reshape English government."
          }
        ],
        whatActuallyHappened: "After capturing Henry III at Lewes (1264), [[char:simon-de-montfort]] summoned shire knights and borough representatives to the 1265 Parliament before being killed at Evesham (Aug 4, 1265) [[src:S42]]."
      },
      sources: ["S42"]
    },
    {
      id: "a6-ch3-thomas-cromwell",
      year: "1532 – 1540",
      house: "Tudor Fixer • Non-Royal",
      title: "Thomas Cromwell: Henry VIII's Ultimate Fixer",
      summary: "A blacksmith's-level commoner rises to run England, breaks with Rome, and loses his head over a bad matchmaking job.",
      body: [
        "[[char:thomas-cromwell]] (born c. 1485) had zero royal blood, yet from 1532 to 1540 he was basically the chief executive running England for [[char:henry-viii]] [[src:S43]].",
        "He engineered the English Reformation—pushing through the **Act of Supremacy (1534)** that replaced the Pope's authority with royal supremacy, dissolving the monasteries to fill the king's treasury, and modernizing royal administration around statute law in Parliament [[src:S43]].",
        "His fatal slip? Pushing [[char:henry-viii]] into a political marriage with Anne of Cleves in 1539–40. Henry hated the match, court rivals pounced, and [[char:thomas-cromwell]] was arrested on June 10, 1540, condemned without a hearing, and beheaded on **July 28, 1540** [[src:S43]]."
      ],
      dilemma: {
        prompt: "It's 1539. You're [[char:thomas-cromwell]] trying to build a Protestant alliance with German princes for [[char:henry-viii]]. What's the danger of arranging Henry's fourth marriage?",
        options: [
          {
            label: "If Henry dislikes the bride and the alliance goes stale, your court enemies will destroy you",
            isHistorical: true,
            feedback: "Brutally true—working for Henry VIII meant one bad political call could take you from Earl of Essex to the chopping block in six weeks."
          },
          {
            label: "Henry VIII never turned on loyal advisers",
            isHistorical: false,
            feedback: "Ask Cardinal Wolsey, Thomas More, or Thomas Cromwell—Henry burned through advisers fast."
          }
        ],
        whatActuallyHappened: "After engineering the 1534 Act of Supremacy and dissolving the monasteries, [[char:thomas-cromwell]] fell out of favor after the Anne of Cleves marriage and was executed on July 28, 1540 [[src:S43]]."
      },
      sources: ["S43"]
    },
    {
      id: "a6-ch4-guy-fawkes",
      year: "Nov 5, 1605",
      house: "Gunpowder Plot • Non-Royal",
      title: "Guy Fawkes: Remember, Remember the Fifth of November",
      summary: "36 barrels of gunpowder under the House of Lords, one leaked warning letter, and a bonfire holiday that still runs 400+ years later.",
      body: [
        "When [[char:james-i]] refused to ease harsh anti-Catholic laws, a group of English Catholic conspirators led by Robert Catesby recruited soldier [[char:guy-fawkes]] (a veteran of the Spanish army in the Netherlands) for his explosives expertise [[src:S44]].",
        "Their plan: pack a cellar directly underneath the House of Lords with gunpowder and blow up [[char:james-i]], his family, and Parliament at the State Opening on **November 5, 1605** [[src:S44]].",
        "An anonymous warning letter sent to Lord Monteagle tipped off the government. On the night of November 4–5, guards searched the cellar and caught [[char:guy-fawkes]] red-handed guarding the gunpowder [[src:S44]]. Fawkes was arrested, tried, and died in January 1606—and Parliament made November 5 a permanent day of bonfires and fireworks (**Guy Fawkes Day**) [[src:S44]]."
      ],
      dilemma: {
        prompt: "Late October 1605. You're [[char:james-i]]'s ministers and Lord Monteagle just handed you a mysterious letter warning him to stay away from Parliament. What do you do?",
        options: [
          {
            label: "Wait until the night of November 4–5, search the cellars, and catch the plotter red-handed",
            isHistorical: true,
            feedback: "Catching Guy Fawkes standing right next to the gunpowder gave the crown ironclad proof—and turned November 5 into an annual loyalty celebration."
          },
          {
            label: "Ignore the letter as a prank",
            isHistorical: false,
            feedback: "Ignoring it would've blown the king, his heir, and both houses of Parliament sky-high."
          }
        ],
        whatActuallyHappened: "Following the Monteagle letter, guards arrested [[char:guy-fawkes]] beneath the House of Lords on the night of November 4–5, 1605; Parliament established November 5 as Guy Fawkes Day in 1606 [[src:S44]]."
      },
      sources: ["S44"]
    },
    {
      id: "a6-ch5-robert-walpole",
      year: "1721 – 1742",
      house: "First Prime Minister • Non-Royal",
      title: "Sir Robert Walpole: The Man Who Invented 'Prime Minister'",
      summary: "When German-speaking George I stepped back from cabinet meetings, one sharp Whig MP quietly took the wheel.",
      body: [
        "When [[char:george-i]] arrived from Germany in 1714, he leaned heavily on Whig politicians in Parliament to run day-to-day British government [[src:S14]].",
        "Enter [[char:robert-walpole]]—who rose to dominate the Treasury, the cabinet, and the House of Commons from **1721 to 1742** under both [[char:george-i]] and George II [[src:S45]].",
        "Although 'Prime Minister' wasn't an official job title back then (his rivals actually used it as an insult!), [[char:robert-walpole]] is widely recognized as **Britain's first Prime Minister**, locking in the modern rule that real executive power runs through the PM and Parliament rather than the monarch alone [[src:S45]]."
      ],
      dilemma: {
        prompt: "Why was [[char:robert-walpole]]'s 21-year run (1721–1742) such a huge shift for the British monarchy?",
        options: [
          {
            label: "It proved a parliamentary leader—not the king—could run daily government as long as he held Commons support",
            isHistorical: true,
            feedback: "Spot on—Walpole basically wrote the playbook for every British Prime Minister since."
          },
          {
            label: "He abolished the monarchy and crowned himself king",
            isHistorical: false,
            feedback: "Not at all—Walpole stayed fiercely loyal to the Hanoverian kings while quietly shifting real governing power to cabinet and Parliament."
          }
        ],
        whatActuallyHappened: "[[char:robert-walpole]] led government from 1721 to 1742 under [[char:george-i]] and George II and is widely considered Britain's first Prime Minister [[src:S45]]."
      },
      sources: ["S14", "S45"]
    },
    {
      id: "a6-ch6-winston-churchill",
      year: "1940 – 1955",
      house: "Wartime PM • Non-Royal",
      title: "Winston Churchill: The PM Who Partnered with Two Monarchs",
      summary: "Picked by George VI in Britain's darkest hour of 1940—and still in office to mentor a 25-year-old Elizabeth II in 1952.",
      body: [
        "In May 1940, after Allied setbacks in Scandinavia cost Neville Chamberlain the confidence of Parliament, [[char:george-vi]] appointed [[char:winston-churchill]] to head Britain's War Cabinet [[src:S39]].",
        "Together, [[char:winston-churchill]] and [[char:george-vi]] formed one of the most iconic constitutional partnerships in British history—Churchill rallying the nation and directing the war effort while the king symbolized steady national unity through the Blitz (1940–41) [[src:S38]] [[src:S39]].",
        "Years later, Churchill returned as Prime Minister (1951–1955) and became the very first PM to serve under young Queen [[char:elizabeth-ii]] when she ascended in 1952—bridging the Victorian era all the way into the modern constitutional monarchy [[src:S17]] [[src:S39]]."
      ],
      dilemma: {
        prompt: "How did the partnership between [[char:george-vi]] and [[char:winston-churchill]] show how modern British monarchy works?",
        options: [
          {
            label: "The elected Prime Minister runs government and war policy, while the monarch stays above politics as a symbol of unity",
            isHistorical: true,
            feedback: "Exact blueprint of Britain's modern constitutional monarchy—zero royal meddling in party politics, maximum national morale."
          },
          {
            label: "George VI overruled Churchill and ran the War Cabinet solo",
            isHistorical: false,
            feedback: "By 1940 the monarch's role was strictly constitutional—Churchill and Parliament directed the war."
          }
        ],
        whatActuallyHappened: "[[char:george-vi]] selected [[char:winston-churchill]] to lead the War Cabinet in 1940, forging a model constitutional partnership through WWII and the Blitz [[src:S38]] [[src:S39]]."
      },
      sources: ["S17", "S38", "S39"]
    }
  ],
  quiz: [
    {
      question: "Where was Archbishop Thomas Becket murdered by four knights on December 29, 1170?",
      options: ["Westminster Abbey", "Canterbury Cathedral", "Tower of London", "Windsor Castle"],
      correctIndex: 1,
      explanation: "Thomas Becket was cut down inside Canterbury Cathedral on December 29, 1170 after his long feud with Henry II.",
      source: "S41"
    },
    {
      question: "What made Simon de Montfort's 1265 Parliament a milestone in British history?",
      options: ["It abolished the monarchy", "It summoned knights and ordinary borough/town representatives alongside lords", "It crowned William the Conqueror", "It passed the 1917 Windsor rename"],
      correctIndex: 1,
      explanation: "Montfort's 1265 Parliament was the first to summon both shire knights and borough representatives, laying the roots of the House of Commons.",
      source: "S42"
    },
    {
      question: "Which 1534 law did Thomas Cromwell push through to replace the Pope's authority with Henry VIII's?",
      options: ["Act of Settlement", "Act of Supremacy", "Bill of Rights", "Acts of Union"],
      correctIndex: 1,
      explanation: "Thomas Cromwell engineered the Act of Supremacy (1534), establishing royal supremacy over the Church of England.",
      source: "S43"
    },
    {
      question: "Who is widely considered Britain's first Prime Minister (serving 1721–1742 under George I and George II)?",
      options: ["Winston Churchill", "Sir Robert Walpole", "Thomas Cromwell", "George Monck"],
      correctIndex: 1,
      explanation: "Sir Robert Walpole (1721–1742) is widely recognized as Britain's first Prime Minister.",
      source: "S45"
    },
    {
      question: "What tipped off James I's ministers to the November 5, 1605 Gunpowder Plot?",
      options: ["A leaked anonymous letter sent to Lord Monteagle", "A confession from Guy Fawkes in France", "A fire in the cellar", "A speech in Parliament"],
      correctIndex: 0,
      explanation: "An anonymous warning letter to Lord Monteagle alerted James I's ministers, leading to Guy Fawkes's arrest on the night of November 4–5, 1605.",
      source: "S44"
    }
  ]
});
