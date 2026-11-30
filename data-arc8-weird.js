// Britishania — Arc 8: Weird Royal Facts & Bonus Succession Rules (Strictly Verified)
window.BRITISHANIA_DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [] };

window.BRITISHANIA_DATA.arcs.push({
  id: "arc8-weird",
  number: 8,
  title: "Weird Royal Facts & Crown Rules",
  subtitle: "Strictly verified bizarre quirks—plus how succession actually works today",
  era: "12th Century – Present",
  status: "playable",
  badgeColor: "pink",
  description: "No internet urban legends allowed—only 100% fact-checked weirdness about passports, Thames swans, Tower ravens, double birthdays, royal surnames, and the 2013 rulebook rewrite.",
  chapters: [
    {
      id: "a8-ch1-no-passport",
      year: "Modern Rule",
      house: "Weird Fact #1",
      title: "The Monarch Travels the World With Zero Passport",
      summary: "Why King Charles III doesn't carry a UK passport—while every other royal still has to.",
      body: [
        "Every British citizen—and even other senior royals like the Queen and the Prince of Wales—needs a passport to fly overseas [[src:S56]].",
        "The one person exempt? The reigning Sovereign—previously [[char:elizabeth-ii]], and now [[char:charles-iii]] [[src:S56]].",
        "Why? Because every British passport is officially issued *in the name of His Majesty* requesting safe passage. Issuing a passport to himself would literally be the King writing himself a permission slip [[src:S56]]."
      ],
      dilemma: {
        prompt: "Does the Prince of Wales (heir to the throne) get to skip having a passport like [[char:charles-iii]]?",
        options: [
          {
            label: "Nope—only the reigning monarch is exempt; every other royal carries a passport",
            isHistorical: true,
            feedback: "Yep! The moment you become Sovereign, your passport retires—until then, you wait at border control like everyone else."
          },
          {
            label: "Yes—nobody in the entire royal family owns a passport",
            isHistorical: false,
            feedback: "Common myth! Official records confirm all other members of the Royal Family have passports."
          }
        ],
        whatActuallyHappened: "Because British passports are issued in the Sovereign's name, [[char:charles-iii]] (like [[char:elizabeth-ii]]) does not require one, whereas all other royals do [[src:S56]]."
      },
      sources: ["S56"]
    },
    {
      id: "a8-ch2-swans",
      year: "12th Century – Present",
      house: "Weird Fact #2",
      title: "The King's Swan Census: 'All Up!' on the Thames",
      summary: "Since the 1100s, the Crown can claim unmarked mute swans—and a scarlet-shirted crew still counts them every summer.",
      body: [
        "Yes, the swan rumor is actually real! Since the 12th century, the British Crown has held the right (by Royal Prerogative) to claim ownership of any **unmarked mute swan** swimming in open waters—a right still exercised on stretches of the River Thames [[src:S51]].",
        "Back in the Middle Ages, swans were a luxury banquet dish, and stealing swan eggs could land you in prison for a year and a day [[src:S51]]. Today swans are strictly protected and never eaten [[src:S51]].",
        "Every July, **The King's Swan Marker** leads a five-day rowing flotilla up the Thames in a ceremony called **Swan Upping**—shouting *'All up!'* to weigh, measure, and check baby cygnets for fishing-hook injuries alongside two historic London guilds (the Vintners and Dyers) [[src:S51]]."
      ],
      dilemma: {
        prompt: "What is the actual point of the annual Royal Swan Upping ceremony on the River Thames today?",
        options: [
          {
            label: "Wildlife conservation, health-checking cygnets, and teaching schoolkids about river ecology",
            isHistorical: true,
            feedback: "Pretty wholesome glow-up for a 900-year-old medieval banquet law!"
          },
          {
            label: "Supplying Buckingham Palace kitchens for state dinners",
            isHistorical: false,
            feedback: "Definitely not—mute swans are a protected species and haven't been eaten at royal banquets in ages."
          }
        ],
        whatActuallyHappened: "Held since the 12th century, the Crown's ownership of unmarked mute swans lives on through the annual five-day **Swan Upping** conservation census on the Thames [[src:S51]]."
      },
      sources: ["S51"]
    },
    {
      id: "a8-ch3-two-birthdays",
      year: "1748 – Present",
      house: "Weird Fact #3",
      title: "Why British Monarchs Get Two Birthdays a Year",
      summary: "Blame terrible November weather—and King George II refusing to freeze at his own parade.",
      body: [
        "Both [[char:elizabeth-ii]] (born in April) and [[char:charles-iii]] (born in November) celebrated **two birthdays every year**: their real birthday privately, and an 'Official Birthday' in summer marked by the **Trooping the Colour** military parade [[src:S57]].",
        "Who started this perk? Hanoverian King [[char:george-ii]]! Because his real birthday was in November—prime miserable British rain season—he decided to combine his public birthday celebration with the summer Trooping the Colour military parade for better weather [[src:S57]].",
        "Three centuries later, the tradition is still going strong, giving November-born [[char:charles-iii]] a sunny June parade complete with an RAF flypast [[src:S57]]."
      ],
      dilemma: {
        prompt: "Why did [[char:george-ii]] kick off the 'two birthdays' tradition?",
        options: [
          {
            label: "His real birthday was in November and British winter weather was awful for a giant outdoor parade",
            isHistorical: true,
            feedback: "Peak British problem-solving: if November weather ruins your party, just schedule a second birthday in June."
          },
          {
            label: "Because he forgot what month he was born in",
            isHistorical: false,
            feedback: "He knew his birthday—he just didn't want everyone getting drenched in November!"
          }
        ],
        whatActuallyHappened: "November-born [[char:george-ii]] started celebrating an official summer birthday alongside Trooping the Colour for better weather—a tradition continued by [[char:elizabeth-ii]] and [[char:charles-iii]] [[src:S57]]."
      },
      sources: ["S57"]
    },
    {
      id: "a8-ch4-tower-ravens",
      year: "1660s – Present",
      house: "Weird Fact #4",
      title: "The Tower of London's Government-Employed Ravenmaster",
      summary: "Legend says the kingdom falls if the ravens leave—so the Tower keeps six birds plus a backup spare.",
      body: [
        "According to famous legend, if the ravens ever leave the Tower of London, both the Tower and the Crown will fall [[src:S52]].",
        "In the 17th century, Restoration King [[char:charles-ii]] decreed that **at least six ravens** must be kept at the Tower at all times [[src:S52]].",
        "Today, the British government still employs an official **Ravenmaster** at the Tower of London to care for **seven** ravens—the required six, plus one backup spare just in case [[src:S52]]."
      ],
      dilemma: {
        prompt: "Why does the Tower of London keep SEVEN ravens when [[char:charles-ii]]'s rule only called for six?",
        options: [
          {
            label: "They keep a seventh raven as a literal 'spare' so the count never drops below six",
            isHistorical: true,
            feedback: "Even centuries-old superstitions get a backup plan in Britain."
          },
          {
            label: "One raven for each day of the week to deliver royal mail",
            isHistorical: false,
            feedback: "No raven postal service—it's six for the decree plus one spare!"
          }
        ],
        whatActuallyHappened: "Following [[char:charles-ii]]'s 17th-century decree to keep six ravens at the Tower of London, a Ravenmaster today tends seven (including a spare) [[src:S52]]."
      },
      sources: ["S52"]
    },
    {
      id: "a8-ch5-royal-surnames",
      year: "1917 – Present",
      house: "Weird Fact #5",
      title: "Do Royals Even Have a Last Name?",
      summary: "Often they don't use a surname at all—and when they do, it's a mix of Windsor and Mountbatten-Windsor.",
      body: [
        "People always ask what the British royal family's last name is—and the official answer is weirdly complicated: senior royals often **don't use a surname at all** [[src:S53]].",
        "Before 1917, British royals had no family surname—only the name of their royal house or dynasty [[src:S16]] [[src:S53]]. When [[char:george-v]] created the **House of Windsor** on July 17, 1917, he made 'Windsor' both the house name and the family surname [[src:S15]] [[src:S53]].",
        "Later, [[char:elizabeth-ii]] and Prince Philip updated the rule so their descendants who need a surname use **Mountbatten-Windsor**, while the official royal house itself remains the **House of Windsor** under [[char:charles-iii]] [[src:S53]]."
      ],
      dilemma: {
        prompt: "What's the difference between 'House of Windsor' and 'Mountbatten-Windsor'?",
        options: [
          {
            label: "House of Windsor is the dynasty name; Mountbatten-Windsor is the personal surname used by descendants when needed",
            isHistorical: true,
            feedback: "Spot on—dynasty name and personal surname aren't always the same for British royals."
          },
          {
            label: "They are two rival families fighting for the throne",
            isHistorical: false,
            feedback: "Same family! Mountbatten came from Prince Philip's side."
          }
        ],
        whatActuallyHappened: "British royals often use no surname at all; the dynasty remains the House of Windsor, while descendants needing a surname use Mountbatten-Windsor [[src:S53]]."
      },
      sources: ["S15", "S16", "S53"]
    },
    {
      id: "a8-ch6-succession-2013",
      year: "2013 – Present",
      house: "Bonus • Modern Succession Rules",
      title: "Succession Rules Today: How 2013 Rewrote Centuries of Law",
      summary: "Ending 'boys jump ahead of older sisters,' scrapping the Catholic-marriage ban, and how regencies work.",
      body: [
        "For centuries, British succession used **male-preference primogeniture**—meaning a younger brother automatically jumped ahead of his older sister in line for the throne [[src:S55]].",
        "That changed with the **Succession to the Crown Act 2013** (Royal Assent April 25, 2013; active across all 16 Realms in March 2015) [[src:S54]] [[src:S55]]. For everyone born after **October 28, 2011**, birth order alone decides the line of succession—gender no longer bumps an older sister down [[src:S54]] [[src:S55]].",
        "The 2013 Act also ended the 300-year-old ban disqualifying royals who **marry a Roman Catholic** (though the monarch themselves must still be in communion with the Church of England) and trimmed the old rule requiring royal permission to marry down to just the first six people in line [[src:S54]] [[src:S55]]. Meanwhile, if a monarch is underage or incapacitated, the **Regency Acts (1937, 1943, 1953)** automatically step in [[src:S55]]."
      ],
      dilemma: {
        prompt: "Under the Succession to the Crown Act 2013, why does Princess Charlotte stay ahead of her younger brother Prince Louis in the line of succession?",
        options: [
          {
            label: "Because both were born after October 28, 2011, so birth order—not gender—decides their place",
            isHistorical: true,
            feedback: "Huge milestone—she's the first royal princess in British history not to be bumped down by a younger brother."
          },
          {
            label: "Because daughters have always come before sons in British history",
            isHistorical: false,
            feedback: "Before 2013, younger sons always jumped ahead—that's why Princess Anne still sits behind her younger brothers."
          }
        ],
        whatActuallyHappened: "The Succession to the Crown Act 2013 ended male-preference primogeniture for royals born after October 28, 2011 and lifted the ban on marrying Roman Catholics [[src:S54]] [[src:S55]]."
      },
      sources: ["S54", "S55"]
    }
  ],
  quiz: [
    {
      question: "Why doesn't King Charles III need a British passport to travel abroad?",
      options: ["He never leaves the UK", "All British passports are officially issued in his name", "Parliament forgot to print him one", "Only Prime Ministers need passports"],
      correctIndex: 1,
      explanation: "Because British passports are issued in the Sovereign's name, the reigning monarch does not require one (though other royals do).",
      source: "S56"
    },
    {
      question: "What is 'Swan Upping' on the River Thames today?",
      options: ["A medieval jousting match", "An annual five-day census and health check of mute swans", "A royal boat race to France", "A coronation ceremony"],
      correctIndex: 1,
      explanation: "Swan Upping is an annual five-day conservation and education census of mute swans led by The King's Swan Marker.",
      source: "S51"
    },
    {
      question: "Which king started the 'two birthdays' tradition so his public parade could happen in summer instead of November?",
      options: ["Henry VIII", "George II", "William I", "Edward VIII"],
      correctIndex: 1,
      explanation: "November-born George II linked his official birthday celebration to the summer Trooping the Colour parade for better weather.",
      source: "S57"
    },
    {
      question: "How many ravens does the Tower of London's Ravenmaster keep today to satisfy Charles II's six-raven decree?",
      options: ["Three", "Six exactly", "Seven (six plus a spare)", "Twenty"],
      correctIndex: 2,
      explanation: "Charles II decreed six ravens must always stay at the Tower; today a Ravenmaster tends seven (including a spare).",
      source: "S52"
    },
    {
      question: "What major change did the Succession to the Crown Act 2013 introduce for royals born after October 28, 2011?",
      options: ["Ended male-preference primogeniture so birth order alone decides succession", "Abolished the House of Windsor", "Allowed Parliament to vote for a new king every 4 years", "Required monarchs to carry two passports"],
      correctIndex: 0,
      explanation: "The 2013 Act ended male-preference primogeniture (for those born after Oct 28, 2011) and removed the bar on marrying Roman Catholics.",
      source: "S55"
    }
  ]
});
