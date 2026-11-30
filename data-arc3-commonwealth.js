// Britishania — Arc 3: The 1649–1660 British Commonwealth (The Kingless Decade)
window.BRITISHANIA_DATA = window.BRITISHANIA_DATA || { sources: {}, characters: {}, arcs: [] };

window.BRITISHANIA_DATA.arcs.push({
  id: "arc3-commonwealth",
  number: 3,
  title: "The 1649–1660 Commonwealth",
  subtitle: "Britain's 11-year 'no kings allowed' experiment—and why it folded",
  era: "1649 – 1660",
  status: "playable",
  badgeColor: "emerald",
  description: "For 11 wild years between Charles I's execution and Charles II's comeback, Britain was a republic. Meet the Rump Parliament, Oliver Cromwell's Protectorate, Puritan bans, and the general who brought the crown back.",
  chapters: [
    {
      id: "a3-ch1-rump-republic",
      year: "1649 – 1653",
      house: "Commonwealth Republic",
      title: "No King, No Lords: The Rump Parliament Takes Over",
      summary: "England declares itself a republic, crushes royalist comebacks in Ireland & Scotland, and hits political gridlock.",
      body: [
        "Right after [[char:charles-i]]'s execution in January 1649, Parliament passed acts abolishing both the monarchy and the House of Lords, officially declaring the **Commonwealth** in May 1649 [[src:S27]]. Power sat with a Council of State, the **Rump Parliament** (the MPs left after the army expelled 121 dissenters in 1648), and the army itself [[src:S27]] [[src:S28]].",
        "Survival came first. In autumn 1649, [[char:oliver-cromwell]] crossed to Ireland and brutally stormed Drogheda (putting its 3,000-man garrison to the sword) and Wexford (not sparing civilians) to crush Confederate resistance [[src:S27]].",
        "Next, Scotland crowned [[char:charles-ii]] at Scone. Outnumbered, [[char:oliver-cromwell]] smashed the Scots at Dunbar (September 3, 1650) and crushed [[char:charles-ii]]'s invasion army at Worcester exactly a year later (September 3, 1651), sending Charles fleeing to France [[src:S27]]. Meanwhile, back in Westminster, the Rump Parliament dragged its feet on holding new elections—making the army furious [[src:S27]]."
      ],
      dilemma: {
        prompt: "It's April 1653. You're [[char:oliver-cromwell]], and the Rump Parliament still refuses to set fair new elections while trying to pick its own replacements. What do you do?",
        options: [
          {
            label: "March troops into Westminster and shut down the Rump Parliament yourself",
            isHistorical: true,
            feedback: "Power move—it cleared the deadlock, but also proved the army was really calling the shots in the republic."
          },
          {
            label: "Wait politely another decade for the Rump to vote itself out of a job",
            isHistorical: false,
            feedback: "Your soldiers were already losing patience—waiting would've triggered an army mutiny."
          }
        ],
        whatActuallyHappened: "In April 1653, [[char:oliver-cromwell]] marched to Westminster and dissolved the Rump Parliament; a short-lived Nominated ('Barebones') Parliament lasted just five months before handing power back to Cromwell and the army [[src:S27]] [[src:S28]]."
      },
      sources: ["S27", "S28"]
    },
    {
      id: "a3-ch2-protectorate",
      year: "1653 – 1658",
      house: "The Protectorate",
      title: "Oliver Cromwell: King in Everything Except Name",
      summary: "Britain gets its first written constitution—and a 'Lord Protector' who turns down the crown.",
      body: [
        "After both the Rump and Nominated Parliaments flopped in 1653, army officers drafted the **Instrument of Government** (December 1653)—establishing the **Protectorate**, the written constitution that governed Great Britain from December 1653 to May 1657 [[src:S28]] [[src:S29]].",
        "[[char:oliver-cromwell]] was installed as **Lord Protector** in December 1653 [[src:S28]]. On paper, Parliament had to meet every three years, and Cromwell shared power with a council—in reality, he held head-of-state power rivaling the king he'd helped overthrow [[src:S28]] [[src:S29]].",
        "In May 1657, Parliament replaced the Instrument with the *Humble Petition and Advice*, creating a modified constitution that basically let Cromwell name his own successor [[src:S29]] [[src:S30]]. Yet the whole system hinged on one man's authority—and [[char:oliver-cromwell]] died on September 3, 1658 [[src:S28]] [[src:S30]]."
      ],
      dilemma: {
        prompt: "It's 1657. Parliament offers a reworked constitution under the Humble Petition and Advice. What's the irony of the Protectorate?",
        options: [
          {
            label: "You abolished a hereditary king only to end up with a Lord Protector who names his son as heir",
            isHistorical: true,
            feedback: "Exact plot twist—when Cromwell died in 1658, the job passed straight to his eldest surviving son Richard like a crown."
          },
          {
            label: "The Protectorate lasted 200 years without a hitch",
            isHistorical: false,
            feedback: "It barely survived Cromwell by nine months."
          }
        ],
        whatActuallyHappened: "The Protectorate ran under the Instrument of Government (1653–57) and the Humble Petition and Advice (1657) until [[char:oliver-cromwell]] died on September 3, 1658, passing the role to his son [[char:richard-cromwell]] [[src:S28]] [[src:S29]] [[src:S30]]."
      },
      sources: ["S28", "S29", "S30"]
    },
    {
      id: "a3-ch3-puritan-life",
      year: "1649 – 1660",
      house: "Puritan England",
      title: "Life Under Puritan Rule: Godly Discipline & Radical Sects",
      summary: "Strict moral codes, outlawed Christmas celebrations, and a sudden explosion of radical grassroots movements.",
      body: [
        "Puritans wanted to strip every trace of Roman Catholic ritual out of English life and build a strictly moral, 'godly commonwealth' [[src:S32]].",
        "Under Commonwealth rule, religious life opened up to limited Protestant pluralism—sparking radical new groups like the **Levellers** (pushing political equality), the **Diggers**, and the **Quakers** (the group with the longest-lasting impact)—while Roman Catholics and defenders of traditional bishops were shut out of toleration [[src:S29]] [[src:S32]].",
        "Everyday fun took a hit too: Puritan moral enforcement went so far that traditional **Christmas** celebrations were legally banned—meaning public partying wasn't exactly the vibe of the 1650s [[src:S32]]. Plenty of ordinary English people quietly missed the old holidays and stability."
      ],
      dilemma: {
        prompt: "You're an everyday Londoner in the mid-1650s under strict Puritan rule. Why did nostalgia for a traditional monarchy start creeping back?",
        options: [
          {
            label: "Strict moral crackdowns and army rule made people miss familiar traditions and stability",
            isHistorical: true,
            feedback: "Spot on—heavy-handed moral rules plus nonstop political instability turned a huge chunk of the public back toward wanting a king."
          },
          {
            label: "Because the Commonwealth banned all forms of trade and shipping",
            isHistorical: false,
            feedback: "Actually, the Commonwealth fought naval wars (including against the Dutch in 1652) and built a feared military power—the frustration was political and cultural."
          }
        ],
        whatActuallyHappened: "The Commonwealth fostered strict Puritan moral discipline (including outlawing Christmas celebrations) alongside radical sects like Levellers and Quakers, leaving many citizens exhausted by the late 1650s [[src:S27]] [[src:S32]]."
      },
      sources: ["S27", "S29", "S32"]
    },
    {
      id: "a3-ch4-richard-cromwell",
      year: "1658 – 1659",
      house: "Protectorate Collapse",
      title: "Richard Cromwell: Eight Months to Meltdown",
      summary: "Oliver's son inherits the job—without his dad's army street cred.",
      body: [
        "When [[char:oliver-cromwell]] died on September 3, 1658, his eldest surviving son [[char:richard-cromwell]] was immediately proclaimed Lord Protector [[src:S30]].",
        "Problem: unlike his dad, [[char:richard-cromwell]] wasn't a battle-hardened general. He quickly ticked off senior army officers by taking personal charge of the army instead of appointing an experienced commander-in-chief [[src:S30]].",
        "With the army and Parliament clashing again, [[char:richard-cromwell]] resigned on **May 25, 1659**—barely eight months in [[src:S28]] [[src:S30]]. Deep in debt, he slipped off to Paris in 1660 under the fake name 'John Clarke', later moved to Geneva, and eventually returned quietly to England around 1680, living peacefully to age 85 [[src:S30]]."
      ],
      dilemma: {
        prompt: "It's May 1659. You're [[char:richard-cromwell]], the army generals are pushing you out, and you're drowning in debts. Do you fight a civil war to stay in power?",
        options: [
          {
            label: "Resign peacefully, dodge the bloodshed, and live to be 85",
            isHistorical: true,
            feedback: "Honestly, one of the smartest exits in British history—zero execution, zero war, and a quiet retirement."
          },
          {
            label: "Challenge the battle-hardened New Model Army generals to a showdown",
            isHistorical: false,
            feedback: "Without the troops' loyalty, fighting the army would've ended fast and badly."
          }
        ],
        whatActuallyHappened: "[[char:richard-cromwell]] resigned on May 25, 1659, escaped creditors to Paris in 1660 as 'John Clarke', and later returned quietly to England, dying in 1712 at age 85 [[src:S28]] [[src:S30]]."
      },
      sources: ["S28", "S30"]
    },
    {
      id: "a3-ch5-restoration-1660",
      year: "1660",
      house: "The Restoration • Stuart",
      title: "1660: General George Monck Brings the King Back",
      summary: "Chaos in Westminster opens the door for one disciplined general to engineer a peaceful royal comeback.",
      body: [
        "After [[char:richard-cromwell]] stepped down in May 1659, the restored Rump Parliament and rival army factions descended into total political chaos [[src:S28]] [[src:S31]].",
        "Enter [[char:george-monck]]—a veteran general who had fought beside [[char:oliver-cromwell]] at Dunbar (1650) and commanded English forces in Scotland [[src:S31]]. Seeing the republic falling apart, Monck became the chief architect of the **1660 Restoration** [[src:S31]].",
        "[[char:george-monck]] urged exiled [[char:charles-ii]] to issue the **Declaration of Breda**, promising general amnesty and liberty of conscience [[src:S31]]. That smoothed the way for Parliament to invite [[char:charles-ii]] back peacefully in 1660—ending 11 years of republican rule and earning Monck the title Duke of Albemarle [[src:S11]] [[src:S31]]."
      ],
      dilemma: {
        prompt: "It's early 1660. You're [[char:george-monck]], advising [[char:charles-ii]] on how to get invited back without triggering another war. What must Charles promise?",
        options: [
          {
            label: "Issue the Declaration of Breda promising amnesty and religious tolerance",
            isHistorical: true,
            feedback: "Genius move—reassuring former Parliamentarians they wouldn't all be massacred made a peaceful Restoration possible."
          },
          {
            label: "Threaten to execute everyone who ever supported the Commonwealth",
            isHistorical: false,
            feedback: "That would've united the entire army against him immediately and slammed the door on his return."
          }
        ],
        whatActuallyHappened: "Guided by [[char:george-monck]], [[char:charles-ii]] issued the Declaration of Breda and was peacefully restored to the throne in 1660, ending the 11-year Commonwealth [[src:S11]] [[src:S31]]."
      },
      sources: ["S11", "S28", "S31"]
    }
  ],
  quiz: [
    {
      question: "When was the English Commonwealth officially declared after abolishing the monarchy and House of Lords?",
      options: ["May 1649", "October 1660", "April 1689", "July 1707"],
      correctIndex: 0,
      explanation: "The Commonwealth was declared in May 1649 following acts abolishing the monarchy and the House of Lords.",
      source: "S27"
    },
    {
      question: "What was the name of the December 1653 written constitution that made Oliver Cromwell Lord Protector?",
      options: ["Magna Carta", "Instrument of Government", "Declaration of Breda", "Act of Settlement"],
      correctIndex: 1,
      explanation: "The Instrument of Government (December 1653–May 1657) established the Protectorate under Oliver Cromwell.",
      source: "S29"
    },
    {
      question: "What fake name did Richard Cromwell use when he fled to Paris in 1660 to escape his debts?",
      options: ["William Orange", "John Clarke", "Thomas Fairfax", "George Windsor"],
      correctIndex: 1,
      explanation: "After resigning as Lord Protector in May 1659, Richard Cromwell escaped his creditors in 1660 by going to Paris as 'John Clarke'.",
      source: "S30"
    },
    {
      question: "Which English general was the chief architect of the peaceful 1660 Restoration of Charles II?",
      options: ["Roger Mortimer", "Wat Tyler", "George Monck", "John Lambert"],
      correctIndex: 2,
      explanation: "General George Monck urged Charles II to issue the Declaration of Breda and orchestrated the peaceful 1660 Restoration.",
      source: "S31"
    },
    {
      question: "At which two September 3 battles (1650 and 1651) did Oliver Cromwell defeat Scottish and Royalist forces?",
      options: ["Hastings & Bosworth", "Dunbar & Worcester", "Edington & Tettenhall", "St. Albans & Bannockburn"],
      correctIndex: 1,
      explanation: "Cromwell defeated the Scots at Dunbar (Sep 3, 1650) and crushed Charles II's army at Worcester (Sep 3, 1651).",
      source: "S27"
    }
  ]
});
