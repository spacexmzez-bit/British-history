// Britishania — Arc 4: Famous Battles & Wars (937–1941)
window.BRITISHANIA_DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [] };

window.BRITISHANIA_DATA.arcs.push({
  id: "arc4-battles",
  number: 4,
  title: "Famous Battles & Wars",
  subtitle: "Seven clashes that made, broke, or saved the British crown",
  era: "937 – 1941",
  status: "playable",
  badgeColor: "sky",
  description: "From Anglo-Saxon shield walls and medieval mud at Agincourt to flaming ships against the Spanish Armada, Waterloo, and the Blitz—play the fights that decided who wore the crown.",
  chapters: [
    {
      id: "a4-ch1-brunanburh",
      year: "937",
      house: "Battle • Wessex",
      title: "Battle of Brunanburh: Proving England Was Here to Stay",
      summary: "A mega-alliance of Scots, Vikings, and northern rulers tries to break up England ten years after 927.",
      body: [
        "Ten years after [[char:aethelstan]] united England in 927, his neighbors had enough of his growing power [[src:S3]]. In 937, a massive coalition of Scots, Vikings, and Celts marched against him [[src:S3]].",
        "[[char:aethelstan]] met them at the **Battle of Brunanburh** (937) and crushed the alliance so thoroughly that Anglo-Saxon poets literally wrote an epic poem bragging about it [[src:S3]].",
        "If [[char:aethelstan]] had lost here, England could easily have split right back into rival mini-kingdoms. Winning locked in the idea of one unified kingdom [[src:S3]]."
      ],
      dilemma: {
        prompt: "It's 937 and you're [[char:aethelstan]]. Scotland and Viking York just teamed up to undo your 927 unification. What's at stake?",
        options: [
          {
            label: "Win big at Brunanburh to prove a united England can survive a multi-front invasion",
            isHistorical: true,
            feedback: "Nailed it—Brunanburh became the signature win that proved England wasn't a one-year fluke."
          },
          {
            label: "Hand York back peacefully to avoid a fight",
            isHistorical: false,
            feedback: "Giving up Northumbria would've instantly rolled back the 927 unification."
          }
        ],
        whatActuallyHappened: "[[char:aethelstan]] defeated the combined Scottish-Viking coalition at the Battle of Brunanburh in 937, cementing the Kingdom of England [[src:S3]]."
      },
      sources: ["S3"]
    },
    {
      id: "a4-ch2-hastings",
      year: "Oct 14, 1066",
      house: "Battle • Norman Conquest",
      title: "Battle of Hastings: The Day Anglo-Saxon England Ended",
      summary: "Fake retreats, Norman cavalry, and one October afternoon that rewrote Britain's language and ruling class.",
      body: [
        "After [[char:edward-the-confessor]] died childless in January 1066, [[char:harold-ii]] grabbed the crown—and [[char:william-i]] sailed across the Channel from Normandy to take it by force [[src:S5]] [[src:S6]].",
        "On **October 14, 1066**, the two armies collided at the **Battle of Hastings** [[src:S6]]. Harold's English infantry held a brutal shield wall on high ground, but William used feigned retreats to lure English troops off the ridge and break their line [[src:S6]].",
        "[[char:harold-ii]] was killed, [[char:william-i]] marched on London to be crowned on Christmas Day 1066, and the Bayeux Tapestry immortalized the whole invasion in 224 feet of embroidered linen [[src:S5]] [[src:S6]]."
      ],
      dilemma: {
        prompt: "You're [[char:william-i]] at Hastings. Harold's shield wall won't budge uphill. How do you crack it?",
        options: [
          {
            label: "Fake a retreat with your cavalry so English soldiers break formation chasing you",
            isHistorical: true,
            feedback: "Textbook William—ruthless, calculated, and it shattered the English shield wall."
          },
          {
            label: "Pack up the boats and sail back to Normandy",
            isHistorical: false,
            feedback: "William had already bet his entire duchy on this crossing—there was no turning back."
          }
        ],
        whatActuallyHappened: "[[char:william-i]] defeated and killed [[char:harold-ii]] at the Battle of Hastings on October 14, 1066, launching Norman rule in England [[src:S5]] [[src:S6]]."
      },
      sources: ["S5", "S6"]
    },
    {
      id: "a4-ch3-agincourt",
      year: "Oct 25, 1415",
      house: "Hundred Years' War • Lancaster",
      title: "Battle of Agincourt: Outnumbered in the French Mud",
      summary: "Henry V's exhausted English army pulls off a legendary St. Crispin's Day upset in France.",
      body: [
        "During the Hundred Years' War (1337–1453)—the marathon fight over English lands in France and the French throne—Lancastrian King [[char:henry-v]] invaded France, took Harfleur, and marched toward Calais with a tired, shrinking army [[src:S33]].",
        "On **October 25, 1415** (St. Crispin's Day), a much larger French force blocked his path at the **Battle of Agincourt** [[src:S33]].",
        "Despite the odds, [[char:henry-v]]'s troops delivered a decisive English victory that eventually got him married to French princess Catherine of Valois—and inspired Shakespeare's famous 'band of brothers' speech [[src:S33]]."
      ],
      dilemma: {
        prompt: "It's October 25, 1415. You're [[char:henry-v]], outnumbered in France with Calais still ahead. What's the play?",
        options: [
          {
            label: "Hold a tight defensive funnel and let the heavy French charge bog down",
            isHistorical: true,
            feedback: "Huge upset—Agincourt turned Henry V into a medieval rockstar and forced France to the negotiating table."
          },
          {
            label: "Surrender your army before the battle even starts",
            isHistorical: false,
            feedback: "Henry V gambled on fighting—and walked away with England's most famous medieval victory."
          }
        ],
        whatActuallyHappened: "On October 25, 1415, [[char:henry-v]] defeated a much larger French force at the Battle of Agincourt, a defining English win of the Hundred Years' War [[src:S33]]."
      },
      sources: ["S33"]
    },
    {
      id: "a4-ch4-bosworth",
      year: "Aug 22, 1485",
      house: "Wars of the Roses • York vs. Tudor",
      title: "Battle of Bosworth Field: One Flank Charge Ends 331 Years",
      summary: "A fence-sitting noble picks a side mid-battle, Richard III dies in a bog, and the Tudors take over.",
      body: [
        "After landing in Wales on August 7, 1485, exiled Lancastrian claimant [[char:henry-vii|Henry Tudor]] marched to meet Yorkist King [[char:richard-iii]] near Leicester on **August 22, 1485** [[src:S34]].",
        "[[char:richard-iii]] grabbed the high ground on Ambion Hill—but the real wildcard was the powerful Stanley family sitting on the sidelines waiting to see which way the wind blew [[src:S34]].",
        "When Richard charged directly at Henry Tudor, Sir William Stanley slammed into Richard's flank [[src:S34]]. Richard's army crumbled, the last Plantagenet king was unhorsed and killed in a bog, and [[char:henry-vii]] launched the House of Tudor right on the field [[src:S34]]."
      ],
      dilemma: {
        prompt: "It's August 22, 1485. You're [[char:richard-iii]], and the Stanley brothers are refusing to commit their troops. You spot [[char:henry-vii]] across the field. What do you do?",
        options: [
          {
            label: "Launch an all-or-nothing cavalry charge straight at [[char:henry-vii]] to end it fast",
            isHistorical: true,
            feedback: "Bold gamble—it almost worked, until Sir William Stanley hit your flank and ended the Plantagenet dynasty."
          },
          {
            label: "Assume the Stanleys are 100% loyal and ignore your flank",
            isHistorical: false,
            feedback: "In the Wars of the Roses, trusting fence-sitting lords was always fatal."
          }
        ],
        whatActuallyHappened: "At Bosworth Field on August 22, 1485, Sir William Stanley attacked [[char:richard-iii]]'s flank, Richard was killed in action, and [[char:henry-vii]] became the first Tudor king [[src:S34]]."
      },
      sources: ["S34"]
    },
    {
      id: "a4-ch5-armada",
      year: "July 1588",
      house: "Naval War • Tudor",
      title: "The Spanish Armada: Fireships & Storms Save England",
      summary: "Philip II sends ~130 ships to invade England—and faster English gunships plus brutal storms wreck his fleet.",
      body: [
        "In 1588, Spain's King Philip II dispatched the **Spanish Armada**—around 130 ships carrying roughly 8,000 sailors and 19,000 soldiers—to clear the Channel, pick up Spanish troops in Flanders, and overthrow Protestant Queen [[char:elizabeth-i]] [[src:S36]].",
        "Sighted off Cornwall on July 19, 1588, the Armada ran into faster, heavier-gunned English ships under Lord Howard of Effingham and Vice-Admiral [[char:francis-drake]]—the first major naval battles fought entirely with heavy cannons instead of boarding [[src:S35]] [[src:S36]].",
        "On the night of July 28 off Calais, the English sent **eight fireships** drifting into the anchored Spanish fleet, panicking them into cutting their cables before the fierce Battle of Gravelines [[src:S35]]. Forced to sail home around Scotland and Ireland, brutal storms wrecked dozens of ships—less than half the Armada ever made it back to Spain [[src:S35]]."
      ],
      dilemma: {
        prompt: "Night of July 28, 1588. The Spanish Armada is anchored tightly off Calais waiting for invasion troops. How do you break their formation?",
        options: [
          {
            label: "Pack eight old ships with explosives, light them up, and drift them straight into the fleet",
            isHistorical: true,
            feedback: "Pure chaos—even without burning a single Spanish ship, the panic shattered their crescent formation for good."
          },
          {
            label: "Sail close and try to board Spanish galleons packed with veteran infantry",
            isHistorical: false,
            feedback: "That's exactly what Spain wanted—their infantry were lethal up close, whereas England's edge was speed and long-range cannons."
          }
        ],
        whatActuallyHappened: "English fireships scattered the Armada off Calais on July 28, 1588, followed by the Battle of Gravelines and devastating Atlantic storms—leaving less than half the Spanish fleet to return home [[src:S35]] [[src:S36]]."
      },
      sources: ["S35", "S36"]
    },
    {
      id: "a4-ch6-naseby",
      year: "June 14, 1645",
      house: "English Civil War • Stuart",
      title: "Battle of Naseby: The New Model Army Breaks the King",
      summary: "Parliament's newly professionalized army crushes Charles I's main force and flips the Civil War for good.",
      body: [
        "For the first three years of the English Civil War (begun in 1642), neither side could land a knockout blow. Then Parliament built a disciplined, full-time professional force: the **New Model Army** [[src:S29]].",
        "On **June 14, 1645**, Sir Thomas Fairfax and [[char:oliver-cromwell]] led the New Model Army against [[char:charles-i]] and Prince Rupert at the **Battle of Naseby** [[src:S29]].",
        "It was a total turning point: Cromwell's disciplined cavalry crushed the Royalist flank, [[char:charles-i]]'s main field army was wrecked, and the king never truly recovered—leading straight toward his 1649 trial and execution [[src:S27]] [[src:S29]]."
      ],
      dilemma: {
        prompt: "It's June 14, 1645 at Naseby. You're commanding Parliament's cavalry under [[char:oliver-cromwell]]. You've just driven off the Royalist horsemen opposite you. What next?",
        options: [
          {
            label: "Keep strict discipline, wheel around, and smash the exposed Royalist infantry in the center",
            isHistorical: true,
            feedback: "That discipline won the war—unlike Prince Rupert's cavalry who rode off chasing loot, Cromwell's troopers stayed focused and ended the battle."
          },
          {
            label: "Chase fleeing troops miles away to raid their baggage train",
            isHistorical: false,
            feedback: "That's the exact mistake Royalist cavalry made—and it cost Charles I the battle."
          }
        ],
        whatActuallyHappened: "On June 14, 1645, the New Model Army under Fairfax and [[char:oliver-cromwell]] crushed the Royalists at Naseby, marking the decisive turning point of the English Civil War [[src:S29]]."
      },
      sources: ["S27", "S29"]
    },
    {
      id: "a4-ch7-waterloo-blitz",
      year: "1815 & 1940–1941",
      house: "Modern Wars • Hanover & Windsor",
      title: "Waterloo & The Blitz: From Imperial Triumph to Home-Front Survival",
      summary: "Wellington finishes Napoleon in 1815, and 125 years later George VI and Churchill stare down the Blitz.",
      body: [
        "Two modern wars defined Britain's survival. First, on **June 18, 1815**, during [[char:george-iii]]'s reign, the Duke of Wellington's 68,000-strong allied army teamed up with Gebhard von Blücher's 45,000 Prussians to defeat Napoleon's 72,000 French troops at the **Battle of Waterloo** in Belgium [[src:S37]]. Napoleon abdicated four days later (June 22) and went to St. Helena for good, ending 23 years of European warfare [[src:S37]].",
        "Fast-forward to World War II. In May 1940, [[char:george-vi]] appointed [[char:winston-churchill]] to head Britain's War Cabinet [[src:S39]].",
        "From **September 7, 1940 to May 16, 1941**, Nazi Germany hammered London and British industrial cities with the **Blitz**—relentless bombing raids meant to break British morale and industry [[src:S38]]. Britain didn't fold, and [[char:george-vi]]'s decision to stay in London with his people cemented the modern monarchy's bond with the public [[src:S38]] [[src:S39]]."
      ],
      dilemma: {
        prompt: "June 18, 1815 at Waterloo. You're the Duke of Wellington holding a ridge south of Mont-Saint-Jean against four massive French assaults. What's the plan?",
        options: [
          {
            label: "Hold the defensive ridge with iron grit until Blücher's Prussians hit Napoleon's flank",
            isHistorical: true,
            feedback: "Nerves of steel—once the Prussians arrived and the final French charge broke, Wellington ordered the general advance and ended Napoleon's career."
          },
          {
            label: "Charge downhill into Napoleon's artillery right at noon",
            isHistorical: false,
            feedback: "Giving up the ridge would've handed Napoleon the exact open-field slugfest he wanted."
          }
        ],
        whatActuallyHappened: "Wellington and Blücher defeated Napoleon at Waterloo on June 18, 1815 [[src:S37]], and in WWII [[char:george-vi]] and [[char:winston-churchill]] led Britain through the 1940–41 Blitz [[src:S38]] [[src:S39]]."
      },
      sources: ["S37", "S38", "S39"]
    }
  ],
  quiz: [
    {
      question: "Which 937 battle saw Æthelstan crush a Scottish-Viking coalition to lock in England's unification?",
      options: ["Battle of Hastings", "Battle of Brunanburh", "Battle of Naseby", "Battle of Waterloo"],
      correctIndex: 1,
      explanation: "Æthelstan defeated an alliance of Scots, Celts, and Vikings at the Battle of Brunanburh in 937.",
      source: "S3"
    },
    {
      question: "Which family's mid-battle flank attack doomed Richard III at Bosworth Field on August 22, 1485?",
      options: ["The Tudors", "The Stanleys (Sir William Stanley)", "The Mortimers", "The Stuarts"],
      correctIndex: 1,
      explanation: "Sir William Stanley attacked Richard III's flank when Richard charged Henry Tudor, ending the House of York.",
      source: "S34"
    },
    {
      question: "What tactic did the English fleet use off Calais on the night of July 28, 1588 to scatter the Spanish Armada?",
      options: ["Submarines", "Eight fireships drifted into the anchored fleet", "Longbowmen on shore", "A peace treaty"],
      correctIndex: 1,
      explanation: "The English sent eight fireships into the anchored Armada, forcing the Spanish to cut their anchor cables and scatter.",
      source: "S35"
    },
    {
      question: "Which June 14, 1645 battle was the decisive turning point for Parliament's New Model Army in the English Civil War?",
      options: ["Battle of Agincourt", "Battle of Naseby", "Battle of Dunbar", "Battle of Lewes"],
      correctIndex: 1,
      explanation: "Fairfax and Oliver Cromwell defeated the Royalists at the Battle of Naseby on June 14, 1645.",
      source: "S29"
    },
    {
      question: "Whose Prussian army arrived to help Wellington finish off Napoleon at Waterloo on June 18, 1815?",
      options: ["Gebhard von Blücher", "Prince Rupert", "George Monck", "Francis Drake"],
      correctIndex: 0,
      explanation: "45,000 Prussians under Blücher joined Wellington's 68,000 allied troops to defeat Napoleon at Waterloo.",
      source: "S37"
    }
  ]
});
