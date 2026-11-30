// Britishania — Prologue (878–927) & Arc 1: The Ruling Houses (927–Present)
window.BRITISHANIA_DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [] };

window.BRITISHANIA_DATA.arcs.push({
  id: "arc1-houses",
  number: 1,
  title: "Prologue & The Ruling Houses",
  subtitle: "From Viking chaos in 878–927 to the House of Windsor today",
  era: "878 – Present",
  status: "playable",
  badgeColor: "amber",
  description: "Before you dive into executions, civil wars, and weird royal trivia, meet the 10 dynasties that passed—or stole—the crown across 1,100+ years.",
  chapters: [
    {
      id: "ch0-prologue",
      year: "878 – 927",
      house: "Prologue (Wessex)",
      title: "Prologue: How 'England' Even Became a Thing",
      summary: "Before 927 there wasn't one English king—just rival kingdoms getting hammered by Vikings.",
      body: [
        "Quick rewind before our 914 kickoff: in the late 800s, England wasn't one country. Viking armies had swallowed Northumbria, East Anglia, and half of Mercia. Only Wessex held out, thanks to [[char:alfred-the-great]] clutching a huge win at the Battle of Edington in 878 [[src:S1]].",
        "When Alfred died in 899, his son [[char:edward-the-elder]] (reigned 899–924) teamed up with his badass sister [[char:aethelflaed]], ruler of Mercia. After smashing the Northumbrian Danes at Tettenhall in 910 [[src:S2]], they didn't just wing it—between 910 and 916 (right around our 914 mark) they built a whole grid of fortified towns to box the Vikings in, then launched a massive 917 offensive that overwhelmed Danish East Anglia [[src:S1]].",
        "That set the table for Edward's son [[char:aethelstan]]. After taking over Wessex and Mercia in 924, he rolled north, claimed York in 927, and became the first ruler recognized as King of the English—locking it down for good at the Battle of Brunanburh in 937 [[src:S3]]."
      ],
      dilemma: {
        prompt: "It's 914. You're [[char:edward-the-elder]], and the Danes still hold the eastern Midlands and East Anglia. What's your play?",
        options: [
          {
            label: "Build a network of fortified towns first with [[char:aethelflaed]], then strike hard",
            isHistorical: true,
            feedback: "Spot on. Locking down territory with fortified burhs (910–916) meant the Vikings couldn't just raid behind your lines when you pushed into East Anglia in 917."
          },
          {
            label: "Pay the Danes silver to leave and hope they stay chill",
            isHistorical: false,
            feedback: "Paying off Vikings later became a disaster under Æthelred the Unready—it just told them England had cash to burn."
          }
        ],
        whatActuallyHappened: "Between 910 and 916, [[char:edward-the-elder]] and [[char:aethelflaed]] built complementary chains of fortified enclosures across Wessex and the northwest Midlands, then crushed the Danish army of East Anglia in 917—paving the way for [[char:aethelstan]] to unite England in 927 [[src:S1]] [[src:S3]]."
      },
      sources: ["S1", "S2", "S3"]
    },
    {
      id: "ch1-wessex",
      year: "927 – 1066",
      house: "House of Wessex",
      title: "House of Wessex: The OG English Dynasty",
      summary: "The West Saxon line that built the kingdom, lost it to Vikings, won it back, and fumbled the endgame.",
      body: [
        "[[char:aethelstan]] kicked off unified English kingship in 927 [[src:S3]], and the House of Wessex ran the show for most of the next century. The crown wasn't automatically 'oldest son wins' yet—the royal council (the Witan) picked from eligible royals.",
        "Things fell apart in the early 1000s when Danish invasions ramped back up, knocking Wessex off the throne from 1016 to 1042 [[src:S4]]. They got a second wind when [[char:edward-the-confessor]] returned in 1042 and ruled until January 1066 [[src:S6]].",
        "The catch? [[char:edward-the-confessor]] had zero kids. He'd allegedly dangled the succession in front of his Norman cousin [[char:william-i]] [[src:S6]], while English nobles backed [[char:harold-ii]] (House of Godwin) instead [[src:S5]]. Spoiler: that ended violently."
      ],
      dilemma: {
        prompt: "You're [[char:edward-the-confessor]] in the 1050s with no kids. How do you handle your succession?",
        options: [
          {
            label: "Keep things vague and use the 'no heir yet' card as diplomatic leverage",
            isHistorical: true,
            feedback: "That's pretty much what Edward did—it kept Normandy friendly while he lived, but guaranteed a massive succession war the second he died."
          },
          {
            label: "Pick one clear English heir early and have every lord swear on it",
            isHistorical: false,
            feedback: "Would've saved a lot of blood in 1066, though Norman ambitions were already sky-high."
          }
        ],
        whatActuallyHappened: "[[char:edward-the-confessor]] died childless in January 1066. [[char:harold-ii]] was crowned king immediately, and [[char:william-i]] claimed Edward had promised him the throne—setting up the Norman Conquest [[src:S5]] [[src:S6]]."
      },
      sources: ["S3", "S4", "S5", "S6"]
    },
    {
      id: "ch2-denmark",
      year: "1013 – 1042",
      house: "House of Denmark",
      title: "House of Denmark: The Viking Plot Twist",
      summary: "Before the Normans, Danish kings actually conquered England and turned it into a North Sea empire.",
      body: [
        "People forget England had Danish kings! In 1013, Danish King Sweyn Forkbeard invaded England with his young son [[char:cnut]] [[src:S4]]. After a brutal tug-of-war with Edmund Ironside in 1016, Edmund died and [[char:cnut]] took the entire kingdom [[src:S4]].",
        "Instead of trashing the place, [[char:cnut]] turned out to be a shockingly effective king (reigned 1016–1035). He also inherited Denmark in 1019 and took Norway in 1028, making England part of a giant North Sea empire while keeping trade humming and the Church happy [[src:S4]].",
        "Once [[char:cnut]] died on November 12, 1035, his sons Harold I (1035–1040) and Harthacnut (1040–1042) couldn't hold it together—so the crown bounced right back to [[char:edward-the-confessor]] and Wessex [[src:S4]]."
      ],
      dilemma: {
        prompt: "You're [[char:cnut]] in 1016—a foreign Viking who just won England. How do you keep the locals from rebelling?",
        options: [
          {
            label: "Rule like an English king, support the Church, and keep local laws intact",
            isHistorical: true,
            feedback: "Smart move. After clearing out immediate rivals, Cnut won genuine respect across Europe by bringing peace and steady trade."
          },
          {
            label: "Tax England into the ground and ship everything back to Denmark",
            isHistorical: false,
            feedback: "He took heavy tribute early on, sure, but ruling purely as a raider would've triggered endless uprisings."
          }
        ],
        whatActuallyHappened: "[[char:cnut]] ruled England from 1016 to 1035 alongside Denmark and Norway, earning respect from both the pope and the Holy Roman Emperor before his dynasty faded under his sons in 1042 [[src:S4]]."
      },
      sources: ["S4"]
    },
    {
      id: "ch3-normandy",
      year: "1066 – 1154",
      house: "House of Normandy",
      title: "House of Normandy: 1066 Changes Everything",
      summary: "French-speaking Normans conquer England, build castles everywhere, and then fight a civil war over a female heir.",
      body: [
        "On October 14, 1066, [[char:william-i]] defeated [[char:harold-ii]] at the Battle of Hastings and got crowned at Westminster Abbey on Christmas Day [[src:S5]] [[src:S6]]. Overnight, England's Anglo-Saxon elite was swapped out for Norman barons, and French vocabulary flooded the English language [[src:S6]].",
        "William's sons William II and [[char:henry-i]] kept the Norman grip tight. [[char:henry-i]] was sharp, but his male heir died, so he named his daughter [[char:empress-matilda]] next in line [[src:S5]] [[src:S7]].",
        "The barons weren't having a female monarch yet. When [[char:henry-i]] died in 1135, his nephew Stephen grabbed the throne, kicking off years of chaos until the Treaty of Wallingford (1153) agreed Stephen could stay king for life, but Matilda's son [[char:henry-ii]] would take over next [[src:S5]]."
      ],
      dilemma: {
        prompt: "It's 1153. You're King Stephen, exhausted from years of civil war against [[char:empress-matilda]]'s forces. What do you do?",
        options: [
          {
            label: "Sign the Treaty of Wallingford: keep the crown for life, pass it to [[char:henry-ii]]",
            isHistorical: true,
            feedback: "The pragmatic exit. You stay king until you die, the country stops burning, and the Plantagenets step onto the stage in 1154."
          },
          {
            label: "Fight to the bitter end even though your own lords are tired of war",
            isHistorical: false,
            feedback: "Both sides' barons were sick of fighting—pushing on risked getting abandoned on the battlefield."
          }
        ],
        whatActuallyHappened: "Under the Treaty of Wallingford (1153), Stephen kept the throne for life and named [[char:empress-matilda]]'s son [[char:henry-ii]] his heir—launching the House of Plantagenet in 1154 [[src:S5]]."
      },
      sources: ["S5", "S6", "S7"]
    },
    {
      id: "ch4-plantagenet",
      year: "1154 – 1399",
      house: "House of Plantagenet",
      title: "House of Plantagenet: 300 Years of Pure Drama",
      summary: "Huge French territories, Magna Carta, the Hundred Years' War, and way too many royal cousins.",
      body: [
        "[[char:henry-ii]] kicked off the Plantagenet dynasty in 1154 (originally nicknamed after his dad Geoffrey of Anjou's habit of planting/wearing broom sprigs—Latin *genista*—though nobody officially used 'Plantagenet' as a surname until 1460) [[src:S7]].",
        "Counting the later Lancaster and York branches, the Plantagenets gave England 14 kings from 1154 to 1485 [[src:S7]]. The main line included heavy hitters like Henry II, Richard I, John, Henry III, and Edwards I–III [[src:S7]].",
        "[[char:edward-iii]] started the Hundred Years' War with France in 1337 and had a huge squad of sons [[src:S7]]. When his grandson [[char:richard-ii]] got deposed in 1399, the main line ended—and Edward III's descendants split into two bitter rival camps [[src:S7]]."
      ],
      dilemma: {
        prompt: "You're [[char:richard-ii]] in 1399, facing your exiled cousin [[char:henry-iv]] who just landed with an army. How did it get this bad?",
        options: [
          {
            label: "Alienating powerful nobles like John of Gaunt's family backfired hard",
            isHistorical: true,
            feedback: "Yep—messing with the richest noble house in England united the lords against you and handed Henry IV the opening."
          },
          {
            label: "England had no other royal claimants anyway",
            isHistorical: false,
            feedback: "Edward III's huge family tree meant there were plenty of ambitious cousins waiting in line."
          }
        ],
        whatActuallyHappened: "[[char:richard-ii]] was deposed in 1399, ending the senior Plantagenet line and putting his cousin [[char:henry-iv]] (son of John of Gaunt) on the throne as the first Lancastrian king [[src:S7]] [[src:S8]]."
      },
      sources: ["S7", "S8"]
    },
    {
      id: "ch5-lancaster",
      year: "1399 – 1471",
      house: "House of Lancaster",
      title: "House of Lancaster: Red Rose Rising (and Crashing)",
      summary: "Three Henrys, huge wins in France, and a breakdown that sparked the Wars of the Roses.",
      body: [
        "The House of Lancaster was a cadet branch of the Plantagenets, descending from [[char:edward-iii]]'s son John of Gaunt [[src:S7]]. It produced three kings: [[char:henry-iv]], Henry V, and [[char:henry-vi]] [[src:S8]].",
        "Things went sideways under [[char:henry-vi]]. He was a weak ruler who suffered from bouts of mental illness, leaving rival noble factions with private armies fighting over control of his council while England's position in France crumbled [[src:S8]] [[src:S10]].",
        "When Richard, 3rd Duke of York pushed his own hereditary claim, the rivalry exploded into the Wars of the Roses (1455–1485), starting at the Battle of St. Albans on May 22, 1455 [[src:S8]] [[src:S10]]."
      ],
      dilemma: {
        prompt: "It's 1455 and you're advising [[char:henry-vi]]'s court while the Duke of York is marching with troops. What's the risk?",
        options: [
          {
            label: "Sideline York completely—pushing him into open rebellion to protect himself",
            isHistorical: true,
            feedback: "Exactly what happened. Once Queen Margaret's faction froze York out, he took up arms and won the first clash at St. Albans."
          },
          {
            label: "Peacefully retire the monarchy in 1455",
            isHistorical: false,
            feedback: "No medieval faction was giving up the crown voluntarily—this turned into a 30-year dynastic slugfest."
          }
        ],
        whatActuallyHappened: "After [[char:henry-vi]] recovered in 1455 and restored Margaret of Anjou's faction, York took up arms, won at St. Albans (May 22, 1455), and kicked off the 30-year Wars of the Roses [[src:S10]]."
      },
      sources: ["S7", "S8", "S10"]
    },
    {
      id: "ch6-york",
      year: "1461 – 1485",
      house: "House of York",
      title: "House of York: White Rose, Short Run",
      summary: "Three Yorkist kings in 24 years, a shady uncle takeover, and a final stand at Bosworth Field.",
      body: [
        "Another Plantagenet cadet branch, the House of York produced three kings: [[char:edward-iv]], young Edward V, and [[char:richard-iii]] [[src:S9]].",
        "[[char:edward-iv]] rallied an army in Wales, beat [[char:henry-vi]]'s Lancastrians, and held the crown (minus a brief 1470–71 Lancastrian comeback) until he died in 1483 [[src:S8]] [[src:S9]].",
        "Then came the ultimate family betrayal: Edward's brother [[char:richard-iii]] set aside young Edward V to take the crown himself [[src:S9]]. Two years later, in 1485, [[char:henry-vii]] defeated [[char:richard-iii]] at the Battle of Bosworth Field—ending both the House of York and 331 years of Plantagenet rule [[src:S7]] [[src:S9]]."
      ],
      dilemma: {
        prompt: "You're [[char:richard-iii]] in 1483 after your brother [[char:edward-iv]] dies, leaving young Edward V as heir. What's your move?",
        options: [
          {
            label: "Set aside your nephew Edward V and take the crown for yourself",
            isHistorical: true,
            feedback: "High risk, short reward—taking the throne fractured Yorkist loyalty and opened the door for Henry Tudor in 1485."
          },
          {
            label: "Act purely as loyal protector until Edward V grows up",
            isHistorical: false,
            feedback: "Historically, Richard took the throne instead—and lost it at Bosworth Field just two years later."
          }
        ],
        whatActuallyHappened: "[[char:richard-iii]] sidelined Edward V to become king, only to be defeated by [[char:henry-vii]] at the Battle of Bosworth Field in 1485, ending the House of York [[src:S7]] [[src:S9]]."
      },
      sources: ["S7", "S8", "S9"]
    },
    {
      id: "ch7-tudor",
      year: "1485 – 1603",
      house: "House of Tudor",
      title: "House of Tudor: The Most Famous Dynasty",
      summary: "Tudor Rose PR, Henry VIII's upheaval, and Elizabeth I's golden-era mic drop.",
      body: [
        "[[char:henry-vii]] didn't just win at Bosworth in 1485—he married Elizabeth of York (daughter of [[char:edward-iv]]) to unite the red rose of Lancaster and white rose of York into the iconic Tudor Rose, finally ending the Wars of the Roses [[src:S10]].",
        "His son [[char:henry-viii]] (reigned 1509–1547) became one of history's most recognizable monarchs, followed by all three of his children: Edward VI, Mary I, and [[char:elizabeth-i]] [[src:S10]].",
        "Under [[char:elizabeth-i]], England defeated the Spanish Armada (1588) and cemented national unity [[src:S10]]. Because she never married or had kids, she named Scotland's King James VI (son of Mary, Queen of Scots) as her successor on her deathbed in 1603 [[src:S10]] [[src:S12]]."
      ],
      dilemma: {
        prompt: "You're [[char:henry-vii]] in 1485. You just won the crown by sword, and half the country is still loyal to York. How do you lock down peace?",
        options: [
          {
            label: "Marry Elizabeth of York and blend both house badges into the Tudor Rose",
            isHistorical: true,
            feedback: "Masterclass in medieval PR—it neutralized the Yorkist claim and stabilized England for over a century."
          },
          {
            label: "Ban the York family completely and keep fighting",
            isHistorical: false,
            feedback: "Another 30 years of civil war was the last thing England could survive."
          }
        ],
        whatActuallyHappened: "[[char:henry-vii]] married Elizabeth of York and adopted the Tudor Rose, stabilizing England and launching a 118-year dynasty that ended with [[char:elizabeth-i]] in 1603 [[src:S9]] [[src:S10]]."
      },
      sources: ["S9", "S10", "S12"]
    },
    {
      id: "ch8-stuart",
      year: "1603 – 1714",
      house: "House of Stuart",
      title: "House of Stuart: Civil War, Regicide & Great Britain",
      summary: "Scottish kings inherit England, lose a civil war and a king's head, come back, get ousted again, and unite Britain.",
      body: [
        "The Stuarts had ruled Scotland since 1371 (originally spelled Stewart) [[src:S11]]. In 1603, [[char:james-i]] (James VI of Scotland) inherited England too, surviving the 1605 Gunpowder Plot [[src:S11]] [[src:S12]].",
        "His son [[char:charles-i]] collided head-on with Parliament. The English Civil War erupted in 1642, ending with [[char:charles-i]]'s execution in 1649 and an 11-year kingless republic—the Commonwealth (1649–1660) [[src:S11]].",
        "[[char:charles-ii]] brought the monarchy back in 1660, but his brother [[char:james-ii]]'s overt Catholicism triggered the Glorious Revolution (1688–89), handing the throne to William and Mary and making Parliament permanently top dog [[src:S11]] [[src:S12]]. Finally, [[char:queen-anne]] oversaw the Acts of Union on May 1, 1707—uniting England and Scotland into the Kingdom of Great Britain—before dying without surviving kids in 1714 [[src:S11]] [[src:S13]]."
      ],
      dilemma: {
        prompt: "It's 1701. Parliament sees [[char:queen-anne]] has no surviving heirs and doesn't want [[char:james-ii]]'s Catholic son taking over. What do they pass?",
        options: [
          {
            label: "Pass the Act of Settlement (1701) to legally require a Protestant monarch",
            isHistorical: true,
            feedback: "Boom—Parliament literally rewrote the succession rules, skipping Catholic claimants and lining up the Hanoverians."
          },
          {
            label: "Let the French king pick Britain's next monarch",
            isHistorical: false,
            feedback: "Zero chance—Parliament had just fought the Glorious Revolution to keep control."
          }
        ],
        whatActuallyHappened: "Parliament passed the Act of Settlement (1701), locking the throne to Protestant descendants of [[char:james-i]]—so when [[char:queen-anne]] died in 1714, the crown went to [[char:george-i]] of Hanover [[src:S12]] [[src:S14]]."
      },
      sources: ["S11", "S12", "S13", "S14"]
    },
    {
      id: "ch9-hanover",
      year: "1714 – 1901",
      house: "House of Hanover",
      title: "House of Hanover: The Four Georges & Victoria",
      summary: "German cousins get the crown, Parliament runs the government, and Queen Victoria defines an entire era.",
      body: [
        "Because of the 1701 Act of Settlement, [[char:george-i]] (Elector of Hanover in Germany) became British king in 1714, bypassing dozens of closer Catholic relatives [[src:S14]].",
        "The dynasty delivered six monarchs: [[char:george-i]] (1714–27), George II (1727–60), [[char:george-iii]] (1760–1820—the first Hanoverian born in England who spoke English as his first language), George IV (1820–30), William IV (1830–37), and [[char:queen-victoria]] (1837–1901) [[src:S14]].",
        "Fun quirk: Hanover stayed linked to the British crown until 1837, when continental Salic Law barred [[char:queen-victoria]] (as a woman) from inheriting Hanover, splitting the two realms [[src:S14]]. Victoria restored huge respect to the crown—and when she died on January 22, 1901, her husband Prince Albert's family name took over [[src:S15]]."
      ],
      dilemma: {
        prompt: "It's 1714 and you're [[char:george-i]], arriving in Britain from Hanover with Whig politicians backing you while Jacobites plot rebellions. How do you govern?",
        options: [
          {
            label: "Work closely with a Whig ministry in Parliament and crush the 1715 & 1719 Jacobite risings",
            isHistorical: true,
            feedback: "That kept the Hanoverians secure—and accelerated the shift toward ministers (and soon a Prime Minister) running daily government."
          },
          {
            label: "Shut down Parliament and try to rule solo like a medieval king",
            isHistorical: false,
            feedback: "After 1649 and 1688, trying to shut down Parliament would've been instant political suicide."
          }
        ],
        whatActuallyHappened: "[[char:george-i]] formed a predominantly Whig ministry and suppressed the Jacobite rebellions of 1715 and 1719, setting the Hanoverians up for nearly two centuries on the throne [[src:S14]]."
      },
      sources: ["S14", "S15"]
    },
    {
      id: "ch10-windsor",
      year: "1901 – Present",
      house: "Saxe-Coburg-Gotha → Windsor",
      title: "House of Windsor: The 1917 Rebrand to Today",
      summary: "A WWI name swap, a shock 1936 abdication, a 70-year reign, and King Charles III.",
      body: [
        "When [[char:queen-victoria]] died in 1901, her son [[char:edward-vii]] (1901–10) brought his dad Prince Albert's surname onto the throne: the House of Saxe-Coburg and Gotha [[src:S15]].",
        "Then World War I hit. Fighting Germany while your royal family had a super-German name was rough optics—so on July 17, 1917, [[char:george-v]] officially changed the royal house name to the **House of Windsor** [[src:S15]] [[src:S16]].",
        "The dynasty survived a shock crisis when [[char:edward-viii]] abdicated on December 11, 1936 [[src:S17]], passing the crown to his brother [[char:george-vi]] (1936–52). Then [[char:elizabeth-ii]] reigned for a record 70 years (1952–2022) before [[char:charles-iii]] ascended on September 8, 2022 as today's constitutional monarch [[src:S13]] [[src:S15]] [[src:S18]]."
      ],
      dilemma: {
        prompt: "It's July 1917, mid-World War I. You're [[char:george-v]], and anti-German feeling in Britain is through the roof. What do you do about 'Saxe-Coburg-Gotha'?",
        options: [
          {
            label: "Rebrand the entire royal house to a unmistakably British name: Windsor",
            isHistorical: true,
            feedback: "Smartest PR pivot in modern royal history—named after Windsor Castle, and it's still the house name today."
          },
          {
            label: "Keep Saxe-Coburg-Gotha and hope nobody notices during wartime",
            isHistorical: false,
            feedback: "People definitely noticed—especially with German bombers literally named 'Gotha' flying over Britain."
          }
        ],
        whatActuallyHappened: "On July 17, 1917, [[char:george-v]] officially renamed the dynasty from Saxe-Coburg-Gotha to the House of Windsor—which continues today under [[char:charles-iii]] [[src:S15]] [[src:S16]] [[src:S18]]."
      },
      sources: ["S13", "S15", "S16", "S17", "S18"]
    }
  ],
  quiz: [
    {
      question: "Who officially united England as the first 'King of the English' in 927?",
      options: ["Alfred the Great", "Æthelstan", "William the Conqueror", "Cnut the Great"],
      correctIndex: 1,
      explanation: "Æthelstan took York in 927 after his dad Edward the Elder and aunt Æthelflæd cleared the Danelaw.",
      source: "S3"
    },
    {
      question: "Which treaty in 1153 ended the Norman civil war and handed the throne to Plantagenet founder Henry II?",
      options: ["Treaty of Versailles", "Treaty of Wallingford", "Magna Carta", "Acts of Union"],
      correctIndex: 1,
      explanation: "The Treaty of Wallingford (1153) let Stephen keep the crown for life while naming Empress Matilda's son Henry II as heir.",
      source: "S5"
    },
    {
      question: "Which monarch was on the throne when the Acts of Union (May 1, 1707) united England and Scotland into Great Britain?",
      options: ["Elizabeth I", "Charles II", "Queen Anne", "George I"],
      correctIndex: 2,
      explanation: "Queen Anne—the last Stuart monarch—oversaw the 1707 Acts of Union before dying without surviving children in 1714.",
      source: "S13"
    },
    {
      question: "Why did George V rename the royal house from Saxe-Coburg-Gotha to Windsor on July 17, 1917?",
      options: ["He lost a bet with Parliament", "To drop a German-sounding name during World War I", "Because Queen Victoria asked him to", "To merge with the Stuarts"],
      correctIndex: 1,
      explanation: "George V adopted the House of Windsor name on July 17, 1917 to distance the British royal family from its German surname during WWI.",
      source: "S15"
    },
    {
      question: "Which law from 1701 barred Catholics from inheriting the British throne and brought in the House of Hanover?",
      options: ["Act of Settlement", "Treaty of Wallingford", "Bill of Rights", "Danelaw Pact"],
      correctIndex: 0,
      explanation: "The Act of Settlement (1701) restricted succession to Protestants, passing the crown to Hanover in 1714.",
      source: "S14"
    }
  ]
});

// Roadmap placeholders for Phases 2–4 (visible in Arc Hub so players see the full game plan)
window.BRITISHANIA_DATA.roadmap = [
  { number: 2, title: "Overthrows, Executions & Revolutions", phase: "Phase 2", era: "1327 – 1689", desc: "Edward II, Richard II, Princes in the Tower, Lady Jane Grey, Mary Queen of Scots, Charles I, Peasants' Revolt & Glorious Revolution." },
  { number: 3, title: "The 1649–1660 Commonwealth", phase: "Phase 2", era: "1649 – 1660", desc: "Britain's 11-year kingless republic: Rump Parliament, Oliver Cromwell's Protectorate, Richard Cromwell, and the Restoration." },
  { number: 4, title: "Famous Battles & Wars", phase: "Phase 3", era: "937 – 1945", desc: "Brunanburh, Hastings, Agincourt, Bosworth, Spanish Armada, Naseby, Waterloo, and the Blitz." },
  { number: 5, title: "Royal Lineage & Ancestors", phase: "Phase 3", era: "871 – Present", desc: "Interactive bloodline explorer tracing how the crown jumped houses from Alfred to Charles III." },
  { number: 6, title: "Non-Royal Power Players", phase: "Phase 3", era: "1162 – 1965", desc: "Thomas Becket, Simon de Montfort, Thomas Cromwell, Guy Fawkes, Sir Robert Walpole, Winston Churchill & more." },
  { number: 7, title: "How the Monarchy System Evolved", phase: "Phase 4", era: "927 – Present", desc: "From Witan & Norman feudalism to Magna Carta, Bill of Rights, and today's constitutional monarchy—with a live Power Gauge." },
  { number: 8, title: "Weird Royal Facts & Succession Rules", phase: "Phase 4", era: "Verified Oddities", desc: "Strictly fact-checked bizarre royal trivia plus how succession, regencies, and abdications actually work." }
];
