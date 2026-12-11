// Exam bank for PA 103. Essays carry full model answers written from the class
// notes and the site's readings; drills and MCQs are rapid-fire recall.
// `readings` are reading numbers, `orgs` are org slugs, used for links.
export type EssayQA = {
  id: string;
  part: "Theories" | "Organizations" | "Mixed";
  question: string;
  minutes: number;
  thesis: string;
  sections: { heading: string; points: string[] }[];
  conclusion: string;
  pitfalls: string[];
  readings: number[];
  orgs: string[];
};

export const essays: EssayQA[] = [
  {
    id: "mitrany-haas",
    part: "Theories",
    question:
      "Compare Mitrany\u2019s functionalism with Haas\u2019s neo-functionalism: where do they agree, where do they diverge, and which better explains the EU?",
    minutes: 35,
    thesis:
      "Both see cooperation building peace beyond the nation-state, but Mitrany rejects political end-goals while Haas makes spillover-driven political community the point. The EU\u2019s supranational turn favors Haas; its army of technical agencies echoes Mitrany.",
    sections: [
      {
        heading: "Agreement",
        points: [
          "Peace must be built through cooperation, not guarded by promises: both reject the League model of rules without real joint activity.",
          "Sovereignty is the problem to work around: states cling to it, so integration must offer them something better, joint problem-solving.",
          "Both are optimistic and Eurocentric in origin: postwar Europe is the laboratory, and both assume lessons can travel.",
        ],
      },
      {
        heading: "Divergence",
        points: [
          "End-state: Mitrany has none, the work is the point and federations breed rivalry. Haas aims at political community with central institutions.",
          "Engine: Mitrany runs on natural selection, successful agencies grow job by job. Haas runs on spillover plus self-interest pushing into new sectors.",
          "Authority: Mitrany keeps states sovereign and cooperating task by task. Haas expects authority and legitimacy to transfer upward.",
          "Method: Mitrany reasons from tasks and needs. Haas borrows pluralist national politics and wants testable theory.",
        ],
      },
      {
        heading: "Verdict on the EU",
        points: [
          "Haas wins the big story: coal and steel spilled into a common market, a court, a parliament, and a currency, with real authority transfer.",
          "Mitrany wins the footnotes: EU agencies for food safety, aviation, medicines, and borders look exactly like function-first bodies.",
          "Neither explains everything: crises and backlash (euro, Schengen, Brexit mood) need Schimmelfennig and the new regionalists too.",
        ],
      },
    ],
    conclusion:
      "Write Mitrany for how cooperation starts and Haas for where it can end up. The EU is neo-functionalist in structure and functionalist in plumbing.",
    pitfalls: [
      "Do not say Mitrany wants world government; he explicitly rejects federation.",
      "Do not call spillover automatic; even Haas admits it works in Europe and mostly predicts failure elsewhere.",
      "Do not confuse functional agencies with supranational authority; only the second binds states.",
    ],
    readings: [2, 1],
    orgs: ["eu", "nile-basin-initiative"],
  },
  {
    id: "haas-dependent-variable",
    part: "Theories",
    question:
      "\u201CIntegration theory has facts but no theory.\u201D Discuss with reference to Haas (1970).",
    minutes: 30,
    thesis:
      "Haas\u2019s charge is precise: fifteen years of research produced thirteen solid findings at mismatched levels of abstraction, and with no agreed dependent variable they cannot cumulate into theory.",
    sections: [
      {
        heading: "The mixed bag",
        points: [
          "Thirteen verified findings across global, socialist, EEC, developing-world, and external settings (common markets drive most; fairness decides how interdependence feels; African integration is mostly symbolic).",
          "Findings float: each depends on hidden assumptions made before research, and the end-state is indefinite, so nobody knows where integration is supposed to end.",
          "Four gaps: do starters also sustain? Must national and regional styles match? Does the developing world need its own model? How do actors learn?",
        ],
      },
      {
        heading: "Three pretheories, three finish lines",
        points: [
          "Federalists aim at federal union, communications scholars at a security community, neo-functionalists at political community.",
          "Each picked its finish line before collecting data, so findings are nonadditive: they were never measuring the same thing.",
          "Scales and Lindberg-Scheingold outcomes (fulfillment, retraction, extension) help methodologically but do not fix the missing variable.",
        ],
      },
      {
        heading: "Haas\u2019s fix",
        points: [
          "Three heuristic terminal conditions: regional state (one center), regional commune (no center), asymmetrical overlap (uneven centers).",
          "Authority-legitimacy transfer as the measuring stick: did authority move up, and do citizens accept it?",
          "A three-step ladder: judge one sector, add up all sectors, then place the whole region (EEC agriculture high, energy low, hence overlap).",
        ],
      },
    ],
    conclusion:
      "Haas turns the field\u2019s embarrassment into a program: admit the findings do not add up, name the missing variable, and build an imaginary-but-useful ruler while judgment does the rest.",
    pitfalls: [
      "Do not list the thirteen findings from memory; four highlights plus the mixed-bag logic earn full marks.",
      "Do not present the terminal conditions as real places; Haas admits they have no real-life counterparts.",
      "Do not forget the normative sting: the closing speculation about blocs vs fragmentation may be values, not findings.",
    ],
    readings: [1, 4, 17],
    orgs: ["eu"],
  },
  {
    id: "balassa-ladder",
    part: "Theories",
    question:
      "Explain Balassa\u2019s five levels of economic integration and use them to assess whether ASEAN is \u201Cintegrated\u201D.",
    minutes: 35,
    thesis:
      "The ladder is a measuring device, not a race track: ASEAN runs deep on goods, services, and investment but shallow on external tariffs, labor mobility, and policy unity, so the yes-or-no question is malformed.",
    sections: [
      {
        heading: "Definitions first",
        points: [
          "Integration is both a process (abolishing discrimination between national economies) and the resulting state of affairs.",
          "Discrimination here means different tariffs, access, and rules, not the social meaning.",
          "Cooperation lessens discrimination (talking about policy); integration abolishes it (removing barriers). The test is which barrier is actually gone.",
        ],
      },
      {
        heading: "The five levels, one addition each",
        points: [
          "Free trade area: internal barriers gone, separate external tariffs stay, so rules of origin police the back door (USMCA).",
          "Customs union: adds one common external tariff, no origin rules needed, and someone must now decide the tariff (EU customs union).",
          "Common market: adds free movement of labor and capital; the question becomes can I work, invest, and build there (EU Single Market).",
          "Economic union: adds harmonized policies, because one member\u2019s tax now hits the others (EU, imperfectly).",
          "Total integration: adds unified monetary, fiscal, and social policy plus a binding supranational authority; no real case exists.",
        ],
      },
      {
        heading: "ASEAN on the ladder",
        points: [
          "Deep: goods, services, investment, capital, plus managed professional mobility through Mutual Recognition Arrangements.",
          "Shallow or absent: no common external tariff, no full worker mobility, no policy unification.",
          "Verdict: ASEAN sits across several rungs at once. Ask which barriers fell and which did not, not whether it is integrated.",
        ],
      },
      {
        heading: "The governance punchline",
        points: [
          "Every surrendered decision creates a governance problem: who rules, implements, monitors, settles disputes, and answers for it.",
          "So the administration of things (tariffs, money, movement) becomes the governance of people long before the final stage.",
        ],
      },
    ],
    conclusion:
      "Balassa lets you grade ASEAN subject by subject instead of pass-or-fail, and each grade reveals a live governance question about who decides now.",
    pitfalls: [
      "Do not call the EU total integration; even the euro area keeps fiscal policy national.",
      "Do not skip rules of origin; it is the FTA-vs-customs-union tell.",
      "Do not treat a common currency as the automatic next rung; it is a monetary extension with its own trade-off.",
    ],
    readings: [4],
    orgs: ["asean", "eu", "mercosur", "lafta"],
  },
  {
    id: "deutsch-security-community",
    part: "Theories",
    question:
      "What is a security community? Distinguish amalgamated from pluralistic integration and judge whether NATO qualifies.",
    minutes: 30,
    thesis:
      "A security community exists where dependable expectations of peaceful change replace the fear of war; NATO fits the pluralistic form strongly among members, but as an alliance against outsiders it is not the full ideal.",
    sections: [
      {
        heading: "Definition",
        points: [
          "Sense of community plus institutions and practices strong enough to assure dependable expectations of peaceful change.",
          "Community supports institutions, creates stable compliance, and lets institutions reliably enforce the public will.",
          "Built by transactions and communication: trade, travel, messages, migration, and mutual responsiveness over time.",
        ],
      },
      {
        heading: "The 2x2",
        points: [
          "Amalgamated: governments merge under one supreme center (USA today). Pluralistic: governments stay independent but war becomes unthinkable (Norway-Sweden, US-Canada).",
          "Amalgamation without integration is possible (Habsburg Empire 1914); integration without amalgamation is the prize.",
          "Pluralism is easier to achieve and maintain, and it can be pursued without ending sovereignty.",
        ],
      },
      {
        heading: "Rejected beliefs and real drivers",
        points: [
          "Modernization, snowballing size, central coercion, and balance of power are all unnecessary; conquest is the worst method.",
          "What matters: compatible values, responsiveness, predictability, dense balanced transactions, and mobility of persons.",
          "Timing counts: rewards before burdens, consent before compliance.",
        ],
      },
      {
        heading: "Does NATO qualify?",
        points: [
          "Strong fit inside: war among members is unthinkable despite real tensions such as Greece-Turkey, exactly Deutsch\u2019s test.",
          "Partial fit overall: NATO is a defense pact aimed outward, not a community that dissolved the expectation of force in general.",
          "The class report\u2019s verdict stands: Deutsch is the best-fitting theorist for NATO, but fit is about member relations, not the alliance\u2019s purpose.",
        ],
      },
    ],
    conclusion:
      "Use Deutsch to explain why NATO members trust each other, and Clark and Tarzi to explain what NATO is for; the two questions need different theories.",
    pitfalls: [
      "Do not define security community as merely an alliance; the test is unthinkability of internal war.",
      "Do not claim amalgamation equals integration; memorize the Habsburg counterexample.",
      "Do not forget the authors\u2019 modesty: suggestive, not conclusive, and no fixed sequence.",
    ],
    readings: [11],
    orgs: ["nato"],
  },
  {
    id: "nye-disaggregation",
    part: "Theories",
    question:
      "Why does Nye (1968) insist that integration must be disaggregated? Apply EI, SI, and PI to one regional organization.",
    minutes: 30,
    thesis:
      "Because a single integration score hides opposite movements, Nye splits it into economic, social, and political subtypes with separate indicators; applied to the EU, the split shows deep economic ties alongside uneven political ones.",
    sections: [
      {
        heading: "The lumping problem",
        points: [
          "If trade rises while joint decision-making falls, asking whether integration rose is meaningless; the answer depends on the subtype.",
          "More integration is not automatically better: the mix matters more than the total.",
          "Europe\u2019s path is not universal, so Nye compares East Africa and Central America too.",
        ],
      },
      {
        heading: "EI and SI",
        points: [
          "EIt (intraregional export share) measures trade dependence; EIs (joint services over GNP) measures jointly run activity. Balassa\u2019s stages fail here: they skip services and sequence poorly.",
          "SI tracks the transnational society: mass flows (tourists, migrants, SIm) versus elite networks (students, officials, experts, SIe).",
        ],
      },
      {
        heading: "PI, the four splits",
        points: [
          "PI1 institutions: budget, staff, and real legal jurisdiction. PI2 policy: scope, salience, extent, and locus of joint decisions.",
          "PI3 attitudes: do elites and publics identify with the region and accept costs for each other. PI4 security community: reliable nonviolence (Deutsch, fenced off).",
        ],
      },
      {
        heading: "Application: the EU",
        points: [
          "EI high on both trade and joint services; SI strong at the elite level, thinner at the mass level.",
          "PI1 strong (Commission, Court, ECB); PI2 deep but contested; PI3 uneven across crises; PI4 solid among members.",
          "One-line grade: economically fused, institutionally strong, politically and attitudinally unfinished.",
        ],
      },
    ],
    conclusion:
      "Nye turns integration from a slogan into a report card: grade every subject separately, then argue about the pattern, never the average.",
    pitfalls: [
      "Do not mix up EIt and EIs; trade share is not joint administration.",
      "Do not collapse SI into one flow; the mass-vs-elite split is the point.",
      "Do not apply only economics; an answer without PI1-PI4 is half an answer.",
    ],
    readings: [17, 4, 11],
    orgs: ["eu", "asean"],
  },
  {
    id: "mattli-demand-supply",
    part: "Theories",
    question:
      "Why do some blocs succeed while others fail? Answer with Mattli (1999) and two cases.",
    minutes: 35,
    thesis:
      "Blocs succeed only when market actors demand rules loudly enough and politicians supply institutions and leadership decisively; the EU had both, LAFTA had neither, and the gap explains the outcomes.",
    sections: [
      {
        heading: "Why old theories fail",
        points: [
          "Neo-functionalism assumes automatic spillover and ignores governments. Intergovernmentalism snapshots summits and cherry-picks wins.",
          "Classical economics sees only tariff removal and misses post-border regulatory harmonization, where modern integration lives.",
        ],
      },
      {
        heading: "Demand: gains, hazards, safeguards",
        points: [
          "Wider markets promise scale, advantage, and FDI, but specialization raises cheating risks (transaction costs).",
          "Three hazards: macro uncertainty, ex post opportunism (default, delays, shoddy goods), and government opportunism (bans, local-content rules, tax bias).",
          "Private fixes bloat, so firms lobby for external safeguards; the ERT push for the Single European Act is the textbook case.",
        ],
      },
      {
        heading: "Supply: politicians, referees, paymasters",
        points: [
          "Politicians maximize power: prosperity protects lobbies and blocks deals, while crisis threatens survival and forces them through.",
          "Weak condition: commitment institutions with monitoring plus enforcement, best with direct firm access (the ECJ).",
          "Strong condition: an undisputed leader-paymaster that sets the standard and compensates losers for switching costs.",
        ],
      },
      {
        heading: "Two cases and three critiques",
        points: [
          "EU: high demand plus strong supply, court plus Franco-German leadership, hence depth. LAFTA: thin demand plus weak supply, hence drift and replacement.",
          "Critiques: the crisis paradox (crises can destroy as well as build), business bias (only big firms count), leader-or-bully (paymasters can dominate).",
        ],
      },
    ],
    conclusion:
      "Treaties promise; demand plus supply delivers. Grade any bloc on both axes before predicting its fate.",
    pitfalls: [
      "Do not swap demand and supply actors; firms demand, politicians and courts supply.",
      "Do not forget the paymaster; commitment institutions alone are only the weak condition.",
      "Do not skip the critiques; examiners reward the crisis paradox and the bully question.",
    ],
    readings: [18],
    orgs: ["eu", "lafta", "mercosur"],
  },
  {
    id: "league-un",
    part: "Organizations",
    question:
      "Why did the League of Nations fail, and why has the UN survived despite similar flaws?",
    minutes: 35,
    thesis:
      "The League failed for want of enforcement, great-power buy-in, and luck; the UN fixed membership and legal authority but kept the dependence on members, so it survives as a forum and aid machine while still failing at great-power war.",
    sections: [
      {
        heading: "Why the League failed",
        points: [
          "Institutional: no army of its own, unanimity rule let one power paralyze it, and the US never joined.",
          "Political: Britain and France put national interest ahead of the pledge whenever action got costly.",
          "International: the Depression, expansionist Japan and Italy, and failed disarmament supplied crises faster than Geneva could handle.",
          "Two exhibits: Manchuria (1931-33), investigated then kept by Japan; Ethiopia (1935-36), sanctioned weakly then conquered by Italy.",
        ],
      },
      {
        heading: "What the UN fixed",
        points: [
          "Near-universal membership including all great powers, so no rival sits outside the tent.",
          "Binding Security Council authority under Chapter VII, which the League\u2019s resolutions lacked.",
          "A real operational arm: peacekeeping, agencies, humanitarian and development machinery that works even when the Council deadlocks.",
        ],
      },
      {
        heading: "What stayed broken",
        points: [
          "The P5 veto lets a great power shield itself (Ukraine 2022) or its clients (Gaza ceasefire drafts).",
          "No standing army: Article 43 was never fulfilled, so every operation borrows troops.",
          "Money follows members: late and unpaid dues strangle mandates the Assembly already approved.",
        ],
      },
      {
        heading: "Theorist verdicts",
        points: [
          "Mitrany: the League starved for lack of shared activity (inanition); the UN survives partly because its agencies do real joint work.",
          "Etzioni: both gained functions without matching power; the gap is structural, not accidental.",
          "Deutsch: neither created a true security community; institutions alone do not manufacture trust.",
        ],
      },
    ],
    conclusion:
      "Same disease, stronger patient: grade the League F for enforcement, the UN C+ for survival, and neither as proof that collective security works against great powers.",
    pitfalls: [
      "Do not say the UN has an army; it borrows every soldier.",
      "Do not confuse Assembly condemnation (non-binding) with Council action (binding but vetoable).",
      "Do not write the UN off entirely; its aid, peacekeeping, and diplomacy record is the mandatory counter paragraph.",
    ],
    readings: [28, 29, 2, 3],
    orgs: ["league-of-nations", "un"],
  },
  {
    id: "nato-dead",
    part: "Organizations",
    question: "\u201CNATO is dead.\u201D Argue both sides and give a verdict.",
    minutes: 30,
    thesis:
      "The Cold War operating model is finished, but the institution keeps delivering deterrence, coordination, and diplomacy, so the honest verdict is operationally dead and institutionally alive.",
    sections: [
      {
        heading: "The case for death",
        points: [
          "The 1949 model assumed permanent US leadership; Washington is pulling back troops and cutting bilateral deals.",
          "Four dependencies remain American: strategic airlift, intelligence and surveillance, missile defense, and the nuclear umbrella.",
          "Out-of-area friction and divergent threat perceptions strain cohesion, while members like Italy pick defensive-only roles.",
        ],
      },
      {
        heading: "The case for life",
        points: [
          "Eastern-flank deterrence is active and credible, with new forward deployments since 2022.",
          "Ukraine aid coordination and flank fortification run through NATO structures even without membership.",
          "Enlargement is demand-driven: Finland and Sweden joined in 2023-24, the opposite of a dying club.",
          "The diplomatic forum has no replacement; nobody wants to close the room where allies align.",
        ],
      },
      {
        heading: "Integration audit",
        points: [
          "Real security integration: permanent council, integrated command, shared standards, interoperable forces.",
          "Missing pieces: no supranational authority, no economic union, no standing alliance army.",
          "Deutsch fits best (internal war unthinkable); Balassa does not apply at all.",
        ],
      },
      {
        heading: "Two futures",
        points: [
          "Cohesive European pillar: managed autonomy with Europe carrying more weight inside the alliance.",
          "Realist fracturing: a 1930s reversion where each capital fends for itself.",
        ],
      },
    ],
    conclusion:
      "Bury the old model, keep the institution: NATO\u2019s next decade is a race between European pillar-building and slow fragmentation.",
    pitfalls: [
      "Do not say Article 5 triggers automatic war; each member decides its response.",
      "Do not call NATO collective security; it is collective defense, a narrower pact against outsiders.",
      "Do not argue one side only; the question demands both, then a verdict.",
    ],
    readings: [28, 29, 11],
    orgs: ["nato"],
  },
  {
    id: "asean-eu",
    part: "Mixed",
    question: "Compare ASEAN and the EU as models of regional integration.",
    minutes: 35,
    thesis:
      "The EU integrates through law and supranational authority while ASEAN integrates through consensus and sovereign equality; each fits its history, and neither model travels without translation.",
    sections: [
      {
        heading: "The EU model",
        points: [
          "Supranational core: Commission proposes, Court binds, Parliament co-decides, ECB runs one monetary policy.",
          "Balassa-deep: customs union plus single market plus coordinated policies, the closest any bloc comes to economic union.",
          "Neo-functionalist story: sectoral spillover plus business demand plus Franco-German supply, per Haas and Mattli.",
        ],
      },
      {
        heading: "The ASEAN model",
        points: [
          "The ASEAN Way: consensus, consultation, non-interference, and sovereign equality; no supranational court or parliament.",
          "Uneven Balassa profile: deep on goods, services, and investment, shallow on external tariffs, labor mobility, and policy unity.",
          "New-regionalist story: loose, intergovernmental, open to plus-partners, built for diversity rather than depth.",
        ],
      },
      {
        heading: "Why they differ",
        points: [
          "History: Europe integrated to prevent another continental war; Southeast Asia integrated to protect new sovereignties from interference.",
          "Heterogeneity: ASEAN spans far wider gaps in regime type and development, ruling out binding majority rule.",
          "Supply side: ASEAN has no paymaster willing to compensate losers the way Franco-German leadership did.",
        ],
      },
      {
        heading: "Which travels?",
        points: [
          "Borzel and Risse warn European theories travel poorly: outside Europe, security interdependence often outweighs economic logic.",
          "Gibb adds the African caution: imported market models misfit state-led, sovereignty-jealous regions.",
          "Exam line: judge each model against its own goals before ranking them.",
        ],
      },
    ],
    conclusion:
      "The EU shows how deep integration can go; ASEAN shows how wide it can stretch. Depth needs law, width needs consensus, and both need a reason states cannot refuse.",
    pitfalls: [
      "Do not call ASEAN a common market; without a common external tariff it fails Balassa\u2019s test.",
      "Do not romanticize either: the EU has democratic and crisis scars, ASEAN has enforcement gaps.",
      "Do not compare without theory; every paragraph should name its lens (Balassa, Mattli, new regionalism).",
    ],
    readings: [4, 7, 26, 19],
    orgs: ["asean", "eu"],
  },
  {
    id: "nbi-functionalism",
    part: "Organizations",
    question:
      "How does the Nile Basin Initiative illustrate functionalism? Assess its record.",
    minutes: 25,
    thesis:
      "The NBI is textbook Mitrany, a shared river managed as a technical task building habits of cooperation, but its record shows what happens when the task itself becomes high politics.",
    sections: [
      {
        heading: "The functional logic",
        points: [
          "Shared need first: eleven riparians depend on one river, so water management is the function that forces cooperation.",
          "Task agency: the NBI (launched 22 February 1999, Dar es Salaam) coordinates the technical work without merging sovereignties.",
          "Habit formation: joint projects and negotiations build the trust and routines Mitrany says precede durable peace.",
        ],
      },
      {
        heading: "The record",
        points: [
          "The Cooperative Framework Agreement (CFA) entered into force on 13 October 2024 after six ratifications, a genuine milestone.",
          "Article 14 on water security stays unresolved: upstream development rights versus downstream historic claims.",
          "Egypt and Sudan froze participation in 2010, so the core downstream powers sit outside the room.",
        ],
      },
      {
        heading: "Mitrany audit",
        points: [
          "Pass: function-first sequencing, flexible scope, cooperation surviving without a constitution.",
          "Fail: water is survival, not plumbing, so the task politicized instantly and great-power-style standoffs followed.",
          "Lesson: functionalism works best where tasks stay technical; where the task is existential, expect Hansen-style instant politicization.",
        ],
      },
    ],
    conclusion:
      "Cite the NBI as functionalism\u2019s best African exhibit and its warning label: cooperation builds peace until the river itself is the prize.",
    pitfalls: [
      "Do not date the CFA vaguely; 13 October 2024 after six ratifications is the mark-earning detail.",
      "Do not ignore the freeze; an NBI answer without Egypt and Sudan is fiction.",
      "Do not force the EU comparison; NBI has no supranational authority and no Balassa depth.",
    ],
    readings: [2],
    orgs: ["nile-basin-initiative"],
  },
  {
    id: "seato-nato",
    part: "Mixed",
    question:
      "Why did SEATO fail while NATO survived? What does this teach about collective defense?",
    minutes: 30,
    thesis:
      "NATO combined a shared, proximate threat with credible American commitment and real military machinery; SEATO had a distant threat, thin commitment, and no machinery, so it dissolved in 1977 while NATO enlarged.",
    sections: [
      {
        heading: "NATO\u2019s edges",
        points: [
          "One clear threat on the border (the USSR, now Russia) keeps threat perceptions aligned across 32 members.",
          "Credible commitment: US troops, nuclear umbrella, and an integrated command under SHAPE make Article 5 believable.",
          "Demand-driven growth: states queue to join, most recently Finland and Sweden.",
        ],
      },
      {
        heading: "SEATO\u2019s deficits",
        points: [
          "Wrong membership: eight signatories in 1954, only two Southeast Asian, so it looked like outside powers leasing a region.",
          "No machinery: no integrated command, no joint forces, no automatic response, just consultation language.",
          "No shared threat picture: members feared different things (China, communism at home, colonialism) and drifted until dissolution in 1977.",
        ],
      },
      {
        heading: "The lesson",
        points: [
          "Collective defense needs three legs: shared threat perception, credible great-power commitment, and standing machinery.",
          "Clark and Tarzi generalize it: without great-power congruence, collective schemes cannot enforce themselves.",
          "Regional ownership matters: pacts imposed from outside the region die first.",
        ],
      },
    ],
    conclusion:
      "Threat plus commitment plus machinery equals survival; remove any leg and the pact becomes a press release with a flag.",
    pitfalls: [
      "Do not confuse SEATO with ASEAN; one was a Cold War pact, the other a consensus community, and ASEAN outlived it by decades.",
      "Do not say SEATO had Article 5; its Manila Pact promised consultation, not collective defense.",
      "Do not moralize; examiners want structural comparison, not heroes and villains.",
    ],
    readings: [28, 29],
    orgs: ["seato", "nato"],
  },
  {
    id: "currency-tradeoff",
    part: "Theories",
    question:
      "What do countries gain and lose by sharing a currency? Use the euro area to test Balassa.",
    minutes: 30,
    thesis:
      "A shared currency buys transaction simplicity at the price of monetary autonomy; the euro area shows the trade biting exactly where Balassa predicts, when asymmetric shocks meet one policy and many budgets.",
    sections: [
      {
        heading: "Gains",
        points: [
          "No conversion costs or exchange-rate uncertainty inside the area, so trade and investment get simpler.",
          "Price transparency: comparison shopping across borders disciplines sellers.",
          "Deeper integration momentum: one money pulls banking, payments, and eventually fiscal rules together.",
        ],
      },
      {
        heading: "Losses",
        points: [
          "Monetary policy is no longer national: one interest rate must fit booms and recessions at once.",
          "Asymmetric shocks are the killer case: Country A needs stimulus while Country B needs restraint, and only one policy exists.",
          "Adjustment must come from elsewhere: labor mobility, fiscal transfers, or painful internal devaluation.",
        ],
      },
      {
        heading: "The euro as a Balassa test",
        points: [
          "Currency is not a Balassa rung but a monetary extension of the deepest level, so the ladder predicts governance strain, and the euro delivers it.",
          "One ECB policy plus national budgets equals institutional tension, because monetary union outran fiscal and political union.",
          "Verdict: the euro tests Balassa without refuting him; dimensions deepen unevenly, exactly as the framework allows.",
        ],
      },
    ],
    conclusion:
      "The right exam question is never is the euro good, but how much autonomy are members willing to trade for depth, and who governs the gap.",
    pitfalls: [
      "Do not list currency as Balassa\u2019s sixth level; it is an extension of total integration\u2019s monetary side.",
      "Do not forget Mundell: one line on optimum currency areas shows range.",
      "Do not ignore fiscal union\u2019s absence; it is the hinge of the whole euro argument.",
    ],
    readings: [4],
    orgs: ["eu"],
  },
];

export type Drill = { q: string; points: string[] };

export const shortDrills: Drill[] = [
  {
    q: "Define integration for Haas and explain his core critique of the field.",
    points: [
      "Integration is a process where states voluntarily give up sovereignty and form a political community.",
      "Core critique: no agreed dependent variable, so findings cannot be added up.",
      "Three pretheories: federalist, communications, neo-functionalist, each with its own finish line.",
      "His fix: three terminal conditions plus authority-legitimacy transfer.",
    ],
  },
  {
    q: "Compare Mitrany\u2019s functionalism with Haas\u2019s neo-functionalism.",
    points: [
      "Agree: cooperation can build peace; both are optimistic about integration.",
      "Diverge: Mitrany rejects end-states and constitutions; Haas adds spillover and political community as goals.",
      "Mitrany distrusts constitutional approaches; Haas centers institutions and supranational bodies.",
    ],
  },
  {
    q: "Explain Balassa\u2019s five levels with one example for at least two levels.",
    points: [
      "FTA (no internal tariffs, e.g. USMCA), customs union (+ common external tariff, e.g. EU).",
      "Common market (+ free labor and capital movement, e.g. EU Single Market).",
      "Economic union (+ harmonized policies); total integration (+ unified policy and binding authority, no real case).",
    ],
  },
  {
    q: "What is a security community (Deutsch)? Distinguish amalgamated from pluralistic.",
    points: [
      "A group with a sense of community and institutions assuring dependable expectations of peaceful change.",
      "Amalgamated: formal merger into one unit (USA). Pluralistic: separate governments, no fear of war (US-Canada).",
    ],
  },
  {
    q: "Why does Hansen (1969) say neo-functionalism does not apply to developing countries?",
    points: [
      "It was built for Europe, where welfare issues count as low politics.",
      "In developing countries, distribution crises cause instant politicization: economics is high politics.",
      "Therefore the spillover mechanism cannot run as the theory expects.",
    ],
  },
  {
    q: "Explain how the Nile Basin Initiative illustrates functionalism, including the CFA.",
    points: [
      "Shared water management as a technical task builds trust and habits of cooperation.",
      "CFA entered into force 13 October 2024 after six ratifications; Article 14 (water security) unresolved.",
      "Egypt and Sudan froze participation in 2010.",
    ],
  },
  {
    q: "Compare ASEAN and the EU as models of regional integration.",
    points: [
      "EU: deep and supranational (single market, euro, Commission, Parliament, Court).",
      "ASEAN: loose, intergovernmental, consensus-based non-interference; no supranational authority.",
      "ASEAN is deeper on goods, services, and investment, shallower on tariffs, mobility, and policy unity.",
    ],
  },
  {
    q: "Why did SEATO fail while NATO succeeded?",
    points: [
      "NATO (1949, 32 members): Article 5, integrated command, shared threat, credible US commitment.",
      "SEATO (1954, 8 members, 2 Southeast Asian): no integrated command, no automatic response; dissolved 1977.",
      "Lesson: defense pacts need shared threat perception plus member commitment plus machinery.",
    ],
  },
  {
    q: "Explain the theory lens for Mercosur, CARICOM, or the EAC.",
    points: [
      "Mercosur: Balassa FTA-to-customs-union path, stalled at the common-market threshold.",
      "CARICOM: CARIFTA to customs union to single market (CSME), plus strong functional cooperation.",
      "EAC: customs union (2005) to common market (2010) toward monetary union and federation.",
    ],
  },
  {
    q: "What is the difference between a free trade area and a customs union? Use LAFTA and Mercosur.",
    points: [
      "FTA: internal tariffs gone, separate external tariffs kept, needs rules of origin (LAFTA).",
      "Customs union: adds a common external tariff, no origin rules needed (Mercosur).",
      "LAFTA struggled partly under an MFN clause spreading benefits without reciprocity.",
    ],
  },
  {
    q: "What is spillover?",
    points: ["Unintended effects of delegated tasks that push integration into new areas (Haas, Schmitter)."],
  },
  {
    q: "What is trade creation vs trade diversion?",
    points: [
      "Creation: buying from a cheaper member instead of a costlier local producer (efficiency gain).",
      "Diversion: buying from a costlier member because the cheaper outsider faces the shared tariff (distortion).",
    ],
  },
  {
    q: "What is new regionalism?",
    points: [
      "Post-Cold War regionalism: looser, intergovernmental, non-state actors involved, not Eurocentric.",
      "Driven by globalization and governance concerns rather than one single cause.",
    ],
  },
  {
    q: "What do Butorina and Borko (2022) argue about economic benefits?",
    points: [
      "Economic gain is important but not the driving force of integration.",
      "Geopolitical motives (global order, international position) matter more.",
    ],
  },
  {
    q: "What are Mattli\u2019s (1999) two conditions for integration success?",
    points: [
      "Demand side: market actors gain enough to lobby for external safeguards.",
      "Supply side: politicians supply commitment institutions plus paymaster leadership.",
      "Both must hold; treaties alone implement nothing.",
    ],
  },
];

export type Mcq = { q: string; options: [string, string, string, string]; answer: number; why: string };

export const mcqs: Mcq[] = [
  { q: "Which author argues that integration starts in one sector and spills over into others?", options: ["Mitrany", "Haas", "Balassa", "Deutsch"], answer: 1, why: "Haas: spillover is the neo-functionalist engine." },
  { q: "Which is NOT one of Balassa\u2019s five levels?", options: ["Free Trade Area", "Customs Union", "Political Union", "Common Market"], answer: 2, why: "The five are FTA, customs union, common market, economic union, total integration." },
  { q: "According to Deutsch, what is the key to building a security community?", options: ["Shared currency", "Extensive communication and transactions", "Supranational institutions", "Common external tariff"], answer: 1, why: "Transactions build trust, trust builds community." },
  { q: "Amalgamated vs pluralistic security community?", options: ["Amalgamated has more members", "Amalgamated merges formally; pluralistic keeps separate governments", "Amalgamated is economic; pluralistic is political", "There is no difference"], answer: 1, why: "Merger (USA) vs independence plus peace (Norway-Sweden)." },
  { q: "Who argues economic integration does NOT automatically produce political unity?", options: ["Haas", "Nye (1965)", "Schmitter", "Balassa"], answer: 1, why: "Nye 1965: integration is conditional, not automatic." },
  { q: "What core problem does Haas identify in integration theory?", options: ["Too many theories", "No agreed dependent variable", "Lack of data", "Over-reliance on economics"], answer: 1, why: "No shared finish line, so findings cannot cumulate." },
  { q: "Who defines integration as a process where two or more actors form one new actor?", options: ["Galtung", "Etzioni", "Mitrany", "Haas"], answer: 0, why: "Galtung\u2019s structural definition." },
  { q: "What are Galtung\u2019s three types of integration?", options: ["Territorial, organizational, associational", "Economic, political, social", "Federal, confederal, unitary", "Hard, soft, mixed"], answer: 0, why: "Territory merged, institutions shared, bonds and identity." },
  { q: "Who says integration theory must account for external actors and superpowers?", options: ["Hansen", "Mattli", "Nye", "Galtung"], answer: 0, why: "Hansen 1969 stresses exogenous forces." },
  { q: "What do Butorina and Borko (2022) argue about economic benefits?", options: ["They are the main driver", "They matter but are not the driving force", "They never occur", "They are irrelevant"], answer: 1, why: "Geopolitics drives; economics follows." },
  { q: "Who proposes demand-side and supply-side conditions for integration success?", options: ["Mattli", "Caporaso", "Gehring", "Schimmelfennig"], answer: 0, why: "Mattli 1999: both non-negotiables must hold." },
  { q: "What does Schimmelfennig (2018) compare?", options: ["EU vs ASEAN", "Euro crisis vs Schengen crisis", "NATO vs Warsaw Pact", "Haas vs Deutsch"], answer: 1, why: "Euro deepened integration; Schengen did not." },
  { q: "Cooperation vs integration (Balassa)?", options: ["Cooperation is faster", "Cooperation lessens discrimination; integration abolishes it", "Cooperation is political; integration is economic", "There is no difference"], answer: 1, why: "The test is which barrier is actually gone." },
  { q: "Who argues African integration is state-led and elitist?", options: ["Gibb", "Borzel and Risse", "Warleigh-Lack", "Rosamond"], answer: 0, why: "Gibb 2009 on Africa\u2019s trajectory." },
  { q: "What do Borzel and Risse (2019) argue about European theories?", options: ["Universally applicable", "They travel poorly beyond Europe", "They are outdated", "They are too simple"], answer: 1, why: "Outside Europe, security logic often dominates." },
  { q: "Launched 22 February 1999 in Dar es Salaam?", options: ["ASEAN", "Nile Basin Initiative", "AU", "EAC"], answer: 1, why: "The NBI\u2019s founding date and place." },
  { q: "Whose CFA entered into force on 13 October 2024?", options: ["EU", "Mercosur", "Nile Basin Initiative", "EAC"], answer: 2, why: "The Nile CFA, after six ratifications." },
  { q: "Founded 8 August 1967 in Bangkok?", options: ["ASEAN", "SEATO", "Maphilindo", "APEC"], answer: 0, why: "The Bangkok Declaration." },
  { q: "Founded 4 April 1949?", options: ["League of Nations", "NATO", "UN", "Warsaw Pact"], answer: 1, why: "The Washington Treaty." },
  { q: "Dissolved in 1977?", options: ["COMECON", "SEATO", "League of Nations", "Maphilindo"], answer: 1, why: "SEATO folded after Vietnam-era drift." },
  { q: "Which organization succeeded the OAU?", options: ["EAC", "AU", "ECOWAS", "SADC"], answer: 1, why: "The AU launched in 2002." },
  { q: "Headquartered in Montevideo?", options: ["Mercosur", "LAFTA", "CARICOM", "GCC"], answer: 0, why: "Mercosur\u2019s seat." },
  { q: "A commodity cartel for oil?", options: ["GCC", "OPEC", "OPEC+", "Arab League"], answer: 1, why: "OPEC coordinates petroleum policy." },
  { q: "Often called the NATO of Southeast Asia?", options: ["ASEAN", "SEATO", "APEC", "SCO"], answer: 1, why: "SEATO was the Cold War SE Asian pact." },
  { q: "Which names are unconfirmed placeholders?", options: ["MECA", "WAICO", "Both MECA and WAICO", "Neither"], answer: 2, why: "Both sit in the unverified group." },
];
