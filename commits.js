// War365 release log. Each entry is one fake git commit that documents a real-world
// conflict event, told in the voice of an enterprise SaaS engineering team.
// Dates are real; messages are not.

window.WAR365_COMMITS = [
  {
    hash: "f3a1c0d",
    date: "2022-02-24",
    author: "vladimir.p",
    authorEmail: "vladimir.p@kremlin.example",
    tag: "v1.0.0",
    subject: "feat(conflict): GA release of Operation Z, EU-East region",
    body: [
      "Initial GA of the EU-East theatre. Mandatory install —",
      "rollback path intentionally disabled.",
      "",
      "Highlights:",
      "- 3-front land offensive (north, east, south)",
      "- Black Sea fleet engaged",
      "  Discontinued server-side (see: Moskva, 2022-04)",
      "- Air defence package bundled in",
      "",
      "Breaking changes:",
      "- Removed peace clause from EULA",
      "- Neutrality deprecation notice: see blog post 'On the special operation'"
    ].join("\n")
  },
  {
    hash: "d7c8e21",
    date: "2022-03-25",
    author: "zelenskyy.o",
    authorEmail: "zelenskyy.o@kyiv.example",
    subject: "feat(defence): counter-offensive patch 1.2.3",
    body: [
      "Emergency patch from the customer side.",
      "Re-enables territorial integrity feature flag.",
      "",
      "Closes: KYIV-101, KHARKIV-202, MARIUPOL-451",
      "Adds: drone strike modules, Javelin integration"
    ].join("\n")
  },
  {
    hash: "9b2f4a8",
    date: "2022-04-03",
    author: "ci-bot",
    authorEmail: "ci@un.example",
    subject: "chore: report Bucha-451 — failing tests in occupied zones",
    body: [
      "Automated report from CI: war crimes compliance test",
      "suite failed across multiple occupied regions.",
      "",
      "Blocker raised. PR review pending 3+ years.",
      "Filed as: crimes-against-humanity#1"
    ].join("\n")
  },
  {
    hash: "6e1d3b5",
    date: "2022-04-14",
    author: "moskva.bot",
    authorEmail: "moskva.bot@rf-navy.example",
    subject: "fix(cruiser): Moskva unscheduled retirement",
    body: [
      "Decommissioned flagship Moskva after Neptune missile integration",
      "rolled out by customer-side SVR.",
      "",
      "BREAKING: Removed from production fleet. No rollback.",
      "Funeral arrangements: Sevastopol drydock."
    ].join("\n")
  },
  {
    hash: "4a9c2f7",
    date: "2022-09-12",
    author: "sbu.g",
    authorEmail: "sbu.g@ukraine.example",
    subject: "feat(recon): Crimea bridge async restore endpoint",
    body: [
      "Adds async restore endpoint on Kerch Strait crossing.",
      "Returns 503 indefinitely during rolling updates.",
      "",
      "P99 latency: 3 months+",
      "Rollback: not authorised"
    ].join("\n")
  },
  {
    hash: "c8d6b3a",
    date: "2023-06-24",
    author: "prigozhin.y",
    authorEmail: "prigozhin.y@pmc.example",
    subject: "feat(chaos): Wagner march on Moscow — unscheduled maintenance",
    body: [
      "Rolling restart of the ministry of defence cluster.",
      "All PMCs migrated to Rostov data centre temporarily.",
      "",
      "PR review rejected by everyone involved.",
      "Author subsequently yeeted into Belarus exile.",
      "Closes: #march-on-moscow #walter-white-cosplay"
    ].join("\n")
  },
  {
    hash: "b1e7f49",
    date: "2023-10-07",
    author: "hamas.dev",
    authorEmail: "ops@qassam.example",
    subject: "feat(region): ME-South beta — Gaza theatre initial rollout",
    body: [
      "BETA expansion to ME-South region. Build tagged 'October Surprise'.",
      "",
      "Features:",
      "- Tunnel network v3 (lower latency, higher payload)",
      "- Surprise attack module (Aly) enabled by default",
      "- Iron Dome rate-limiter engaged",
      "",
      "Customer base: 2.3M users in 141 sq mi.",
      "Discontinues: critical infrastructure of any kind."
    ].join("\n")
  },
  {
    hash: "a5f3e62",
    date: "2023-10-13",
    author: "idf.il",
    authorEmail: "idf.il@tsahal.example",
    subject: "feat(strike): Gaza-wide DDoS campaign v24.7",
    body: [
      "Rolls out carpet-bombing CDN across the Gaza region.",
      "Backed by 6,000+ bombs in the first week.",
      "",
      "Opens PR: gaza-collapse-net#1",
      "Reviewers: every newsroom in the world",
      "Status: merged without consensus"
    ].join("\n")
  },
  {
    hash: "e2d8c41",
    date: "2023-11-19",
    author: "rsf.sudan",
    authorEmail: "rsf@sudan.example",
    subject: "feat(region): AFRICA-CENTRAL — Sudan civil war scale-out",
    body: [
      "Long-running civil war escalated to GA in Darfur/Khartoum.",
      "Cluster fork between SAF and paramilitary RSF.",
      "",
      "Adds: mass-displacement event bus",
      "  - 10M+ users displaced",
      "  - famine flag enabled by default",
      "",
      "Memory leak in the food supply has been filed as:",
      "  khartoum#famine — not on the v25.1 roadmap."
    ].join("\n")
  },
  {
    hash: "7c4b9f3",
    date: "2024-01-15",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(shipping): Red Sea route elevated permissions",
    body: [
      "Promotes the Bab el-Mandeb strait to a paywalled corridor.",
      "Adds anti-ship missile integration and drone package.",
      "",
      "Free-tier shipping: deprecated",
      "Maersk: pivoting to Cape of Good Hope (longer path, same SLA)",
      "SLA: 'eventually'"
    ].join("\n")
  },
  {
    hash: "5a1e6d8",
    date: "2024-04-13",
    author: "iran.irgc",
    authorEmail: "ops@irgc.example",
    subject: "feat(airstrike): IRGC launches Isfahan v1.0",
    body: [
      "Retaliatory endpoint launched against Israeli air base.",
      "Build status: 99% failure, 1% intercepted.",
      "",
      "Status: Iran declared victory, Israel declared 'minimal damage'.",
      "PR review: mutually satisfied, nothing actually changed."
    ].join("\n")
  },
  {
    hash: "f9b2a4c",
    date: "2024-08-01",
    author: "h.amazigh",
    authorEmail: "h.amazigh@hassan.example",
    subject: "feat(hamas-leader): Haniyeh assassinated in Tehran",
    body: [
      "Patch merge in Tehran overnight.",
      "Travel-sec package bypassed local proxy.",
      "",
      "Iran files regression report: 'Israel's Mossad, running our dev env'",
      "Status: 3-day national mourning window installed."
    ].join("\n")
  },
  {
    hash: "2d4f7e9",
    date: "2024-09-23",
    author: "hezbollah.lb",
    authorEmail: "ops@hezbollah.example",
    subject: "feat(pager): Hezbollah pager network recall — supply-chain CVE",
    body: [
      "Critical CVE-2024-PAGER in Mossad-supplied hardware.",
      "All pagers and walkie-talkies called back at once.",
      "",
      "Severity: CRITICAL",
      "Vendor: Apollo Gold / Golden Apollo — 'we had nothing to do with it'",
      "Rollback: surgically applied. 39+ devices permanently bricked.",
      "Lebanon: pager outage 24h+, hospitals affected."
    ].join("\n")
  },
  {
    hash: "8e3a1b7",
    date: "2024-10-01",
    author: "iran.irgc",
    authorEmail: "ops@irgc.example",
    subject: "feat(missile): Iran launches ~180 missiles at Israel",
    body: [
      "Bulk deploy to 'True Promise II' pipeline.",
      "Vast majority intercepted by Arrow / David's Sling / Patriot stack.",
      "",
      "Throughput: 180 in 30 min.",
      "Dropped packets: ~5 (landed in empty zones, mostly)",
      "Result: theatrical escalation, no strategic change."
    ].join("\n")
  },
  {
    hash: "1c5d8a4",
    date: "2024-12-08",
    author: "hts.syria",
    authorEmail: "ops@hts.example",
    subject: "feat(regime-change): Assad cluster deprovisioned",
    body: [
      "After 24 years, the Assad load balancer crashes.",
      "Russia's failover capacity: busy elsewhere.",
      "Iran's fallback: also busy elsewhere.",
      "Hezbollah: their pager fleet was already bricked.",
      "",
      "Customer base: 21M users in Syria.",
      "New owner: HTS, formerly al-Nusra, now rebranded as 'Hayat Tahrir al-Sham'.",
      "PR status: foreign ministries scrambling to merge it."
    ].join("\n")
  },
  {
    hash: "6b9e3c2",
    date: "2025-01-19",
    author: "ci-bot",
    authorEmail: "ci@un.example",
    subject: "chore(ceasefire): Gaza v1 ceasefire deployed — known bug",
    body: [
      "v1 ceasefire deployed across Gaza region.",
      "QA team: 'we expect this to break within weeks'.",
      "",
      "Closes: gaza#ceasefire-v0",
      "Reopens: gaza#ceasefire-v1 (March 2025, March 2025, May 2025)"
    ].join("\n")
  },
  {
    hash: "4f2a8d6",
    date: "2025-06-13",
    author: "mod.in",
    authorEmail: "ops@mod.in",
    subject: "feat(india-pak): India-Pakistan 4-day escalation hotfix",
    body: [
      "Emergency release after Pahalgam tourist attack PR.",
      "Both sides deploy standoff cruise-missile SaaS in 96 hours.",
      "",
      "Service uptime: strained",
      "Diplomacy module: forced upgrade",
      "Resolution: quiet rollback to 2021 baseline. Code freeze accepted."
    ].join("\n")
  },
  {
    hash: "a3c1f5b",
    date: "2026-06-21",
    author: "mod.us",
    authorEmail: "ops@pentagon.example",
    subject: "feat(strike): US B-2 strikes Iranian nuclear sites",
    body: [
      "Fordow, Natanz, Isfahan cluster targeted with GBU-57 MOP bunker busters.",
      "",
      "Rollback: engineering difficult — material buried 80m+.",
      "Iran retaliates: limited missile salvo, mostly intercepted.",
      "Ceasefire module: still on backlog."
    ].join("\n")
  },
  {
    hash: "9d4a8e1",
    date: "2026-07-01",
    author: "ci-bot",
    authorEmail: "ci@un.example",
    subject: "chore(stability): Russia-Ukraine still running v1.0",
    body: [
      "Customer reports: 'this should have shipped long ago'.",
      "Engineering team: 'we are not in a hurry'.",
      "",
      "Versions in flight: 4+ years on the same major.",
      "Active contributors: ~600k military + ~30k FPV pilots on the customer side.",
      "Drone warfare has graduated from MVP to GA product.",
      "",
      "TODO: end the war. Owner: UN. Status: backlog."
    ].join("\n")
  },
  {
    hash: "c2a4d81",
    date: "2026-07-22",
    author: "nato.summit",
    authorEmail: "ops@nato.example",
    subject: "feat(peace-deal): 50-day ultimatum — Trump 365 broker",
    body: [
      "New broker middleware ships a 50-day ultimatum to Russia-Ukraine.",
      "Pattern: 'do X or pay 100% tariff'.",
      "",
      "Merge conflict with reality on day 7.",
      "Status: most deadlines extended.",
      "P50 outcome: 'we'll get back to you'.",
      "",
      "Closes: peace-2025#1 (won't fix)"
    ].join("\n")
  },
  {
    hash: "1f8e0b3",
    date: "2026-08-04",
    author: "dprk.woo",
    authorEmail: "ops@pyongyang.example",
    subject: "feat(troops): 10k+ DPRK troops deployed into Kursk region",
    body: [
      "Foreign-worker module from the DPRK repo deployed to the Kursk theatre.",
      "Bundle size: 10,000+ containers, 50% casualty rate.",
      "",
      "Defect filed: low morale, language barriers, casualty-heavy loop.",
      "Owner: kim.j. Status: 'they signed a contract'.",
      "Rollback: only on full year-end audit."
    ].join("\n")
  },
  {
    hash: "a9b7e54",
    date: "2026-09-12",
    author: "junta.mm",
    authorEmail: "ops@myanmar.example",
    subject: "feat(region): SE-ASIA-MYANMAR — civil war escalates post-elections",
    body: [
      "Long-running internal conflict promotes to GA after disputed election.",
      "Resistance forces capture multiple regional capitals in 12 months.",
      "",
      "Displaces: 3M+ users.",
      "SLA: 'we will get back to you in 5 years'.",
      "Conflict with China over border-subduction: low intensity."
    ].join("\n")
  },
  {
    hash: "e7b3f62",
    date: "2026-09-15",
    author: "ops@war365.example",
    authorEmail: "ops@war365.example",
    subject: "feat(copilot): Battlefield Copilot enters general availability",
    body: [
      "Generative-AI module for theatre commanders.",
      "",
      "Features:",
      "- Autogenerates invasion plans from a one-line prompt",
      "- Drone swarm choreography in natural language",
      "- Negotiated surrender to whoever lost first",
      "- Hallucinates ceasefires but only the plausible ones",
      "",
      "Pricing: included in War365 Sovereign tier.",
      "Privacy: your plans are trained on. Sorry.",
      "Status: red-teamed by people who don't like it.",
      "",
      "Ref: https://tino.munic/posts/war365-now-with-copilot"
    ].join("\n")
  },
  {
    hash: "6d8b3c7",
    date: "2026-09-28",
    author: "ops@war365.example",
    authorEmail: "ops@war365.example",
    tag: "v25.9.30",
    subject: "chore(status): push v25.9.30 to all regions, prepare for [load]",
    body: [
      "Promotes v25.9.30 across all active regions.",
      "Roadmap commit queue: Myanmar, Sudan, Gaza, Ukraine, Lebanon.",
      "",
      "On-call: exhausted. Pager: rotating.",
      "End-of-quarter incident review: cancelled.",
      "",
      "Reminder: Battlefield Copilot is opt-out at the user level,",
      "opt-in at the theatre level. Mandatory at the sovereign level.",
      "",
      "Have a good shift, everyone. War365 lives."
    ].join("\n"),
    // Hero card metadata — drives the "Latest release" card on the landing page.
    // Optional; only release commits need it. Falls back to `subject` for the
    // headline when omitted; other fields hide themselves when missing.
    headline: "Battlefield Copilot enters general availability",
    summary: "Generative AI for theatre commanders. Autogenerates invasion plans from a one-line prompt.",
    breaking: true,
    chips: ["+390 mi", "no rollback"]
  },
  {
    hash: "b8f5a90",
    date: "2026-09-30",
    author: "scott@war365.example",
    authorEmail: "scott@war365.example",
    subject: "docs(readme): add mandatory subscription disclaimer",
    body: [
      "Customer support tells us the EULA is 'a little confusing'.",
      "Updating README to clarify:",
      "",
      "  War365 is a mandatory lifetime subscription.",
      "  You cannot opt out.",
      "  You will receive endless updates.",
      "  Battlefield Copilot is enabled by default.",
      "",
      "Thanks, and remember to update your safety tier.",
      "— The War365 team"
    ].join("\n")
  },
  {
    hash: "9c4e2b7",
    date: "2026-10-15",
    author: "nato.summit",
    authorEmail: "ops@nato.example",
    subject: "chore(ceasefire): energy truce v1 rolled back after 72 hours",
    body: [
      "Energy truce v1 ships 2026-10-11, brokered by the customer.",
      "Scope: strikes on energy infrastructure, both directions.",
      "",
      "Uptime: 72 hours.",
      "Rolled back by the customer, not by us.",
      "",
      "Compliance log:",
      "- 2026-10-11 to 2026-10-14: Ukraine refrained from energy targets. Russia did not.",
      "- 2026-10-15: Ukraine resumed, at the refineries.",
      "",
      "Load observed after the rollback:",
      "- 850 drones and 39 missiles in a 24h window",
      "- 30 energy targets across 19 regions",
      "",
      "Kremlin position: there was never an agreement, and there will be no ceasefire (Lavrov, 2026-10-15).",
      "",
      "Throttling: Ukraine restricted its own Starshield use on 2026-10-14.",
      "",
      "Ref: https://www.aljazeera.com/news/2026/10/16/ukraine-repels-russian-forces-as-us-support-wavers-energy-strikes-escalate",
      "Ref: https://understandingwar.org/research/russia-ukraine/russian-offensive-campaign-assessment-october-15-2026/",
      "",
      "Closes: energy-truce#1 (won't fix)"
    ].join("\n")
  },
  {
    hash: "d70a3f5",
    date: "2026-10-18",
    author: "ci-bot",
    authorEmail: "ops@war365.example",
    subject: "feat(strike): largest drone attack on St. Petersburg hits oil terminal",
    body: [
      "Drone package delivered to St. Petersburg, the largest attack on the city since the war began.",
      "Primary target: a major oil terminal. Other critical targets also hit.",
      "",
      "Host: Putin's hometown, still running.",
      "Timing: after the energy truce was rolled back.",
      "",
      "Ref: https://www.fdd.org/overnight-brief/october-19-2026/"
    ].join("\n")
  },
  {
    hash: "b1d8c64",
    date: "2026-10-19",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(strike): Houthi missiles reach Saudi oilfields and airports",
    body: [
      "Missile package delivered to Saudi energy, airport and military targets.",
      "",
      "Targets:",
      "- Yanbu, Aramco site",
      "- Shaybah oilfield",
      "- King Khalid Intl, Riyadh",
      "- Abha airport",
      "",
      "Saudi Arabia brokered the 2022 truce. Now it is the target.",
      "Mitigation: RAF jets on defensive rotations.",
      "",
      "Ref: https://www.newarab.com/news/diplomatic-visits-attempt-hold-all-out-us-iran-war",
      "",
      "Reopens: yemen-truce-2022#1"
    ].join("\n")
  },
  {
    hash: "87dffab",
    date: "2026-10-19",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(drone): al-Dibab transport hub hit twice in deadly market-area strike",
    body: [
      "Drone package deployed near a market in al-Dibab, West Kordofan state.",
      "",
      "- Strikes: 2, 10 minutes apart",
      "- Primary location: transport hub used by commuters returning to villages after market day",
      "- Fatalities: 80",
      "- Transported to al-Mujlad: 47",
      "- Fatal injuries among transported: 30",
      "- Additional al-Mujlad strike injured 4, currently receiving treatment",
      "",
      "The RSF-declared administration accused the army of carrying out the attack. Attribution remains unresolved.",
      "",
      "Ref: https://www.theguardian.com/world/2026/oct/19/drone-attack-market-al-dibab-west-kordofan-sudan",
      "Status: one of the war's deadliest single strikes; drone usage continues to scale."
    ].join("\n")
  },
  {
    hash: "fd3aed7",
    date: "2026-10-20",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(strike): drone strike hits Abyei market and fuel depot",
    body: [
      "Drone package deployed at Amiet Market in the disputed Abyei border region.",
      "Impact: at least 153 people killed, with dozens also injured.",
      "Secondary target: nearby fuel depot.",
      "Fire status: still burning on Tuesday as the reported death toll continued to rise.",
      "Attribution: local officials blamed Sudan's military; the Associated Press could not independently verify who carried out the attack.",
      "Ref: https://www.france24.com/en/africa/20261020-more-than-150-killed-sudan-drone-strike-disputed-abyei-border-region",
      "Status: casualty count remains active while incident investigation is pending."
    ].join("\n")
  },
  {
    hash: "24d7587",
    date: "2026-10-20",
    author: "iran.irgc",
    authorEmail: "iran.irgc@iran.example",
    subject: "feat(strait): IRGC mines set two oil tankers ablaze",
    body: [
      "Mined deployment active in the southern Strait of Hormuz.",
      "The IRGC said two oil tankers struck its mines and were set on fire and brought to a standstill.",
      "Neither vessel was named and the precise location was not disclosed.",
      "Route status: unauthorised passage, according to Tehran.",
      "Threatened next release: expanded attacks on shipping and undersea internet cables in the Gulf.",
      "IRGC spokesperson Hossein Mojabi also promised new weapons aimed at removing US military presence from the region.",
      "A separate UKMTO incident 121 nautical miles east of Duqm resulted in no reported damage or casualties.",
      "Ref: https://www.euronews.com/2026/10/20/irgc-mines-set-tankers-ablaze-as-tehran-threatens-expanded-attacks",
      "Status: Strait of Hormuz transit remains in dispute."
    ].join("\n")
  },
  {
    hash: "a6ed6b7",
    date: "2026-10-21",
    author: "idf.il",
    authorEmail: "ops@idf.example",
    subject: "feat(detention): Israeli army arrests Brad Lander during olive harvest in occupied West Bank",
    body: [
      "Olive-harvest assistance triggered a detention workflow in the occupied West Bank.",
      "- Detainee: Brad Lander, Democratic Party nominee for New York's 10th congressional district",
      "- Alleged activity: helping Palestinians harvest olives",
      "- Release: Lander was released with a warning, which he said was apparently due to his public profile",
      "- Remaining detentions: several dozen rabbis and other participants harvesting olives with Lander",
      "Lander called for the remaining detainees to be released immediately.",
      "Ref: https://www.middleeasteye.net/live-blog/live-blog-update/us-congressional-candidate-brad-lander-arrested-israeli-army-occupied",
      "Status: warning issued; related detentions remain active."
    ].join("\n")
  },
  {
    hash: "1396808",
    date: "2026-10-21",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(strike): Houthi missile strike hits Shabwa training camp",
    body: [
      "Missile package deployed at al-Alam camp in Shabwa province, southern Yemen.",
      "The strike occurred while new recruits were lining up for a training session.",
      "Impact: 75 recruits killed and 200 others wounded.",
      "The recruits, aged 18 to 20, were training to provide security in Shabwa, not for combat operations.",
      "Wednesday's mass funeral was held at a soccer field in south-central Shabwa.",
      "Shabwa's governor pledged increased efforts to defend the province and hold those responsible accountable.",
      "Ref: http://www.africanews.com/2026/10/21/yemen-75-new-recruits-killed-in-houthi-missile-strike-laid-to-rest/",
      "Status: deadliest attack since fighting resumed over the summer."
    ].join("\n")
  },
  {
    hash: "652e784",
    date: "2026-10-21",
    author: "ops",
    authorEmail: "ops@war365.example",
    subject: "feat(defence): four-nation Badr deal enables joint weapons production",
    body: [
      "Turkey, Qatar, Pakistan and Indonesia signed the Badr deal for joint production of military hardware.",
      "",
      "- Scope: military hardware production",
      "- Expanded cooperation: military training, research and development",
      "- Signatories: Yasar Guler, Haluk Gorgun, Saoud bin Abdulrahman Al Thani, Khawaja Muhammad Asif and Yusuf Jauhari",
      "- Signing location: Doha",
      "- Product name: Badr deal, referencing the Battle of Badr in 624",
      "",
      "Ref: https://www.middleeasteye.net/live-blog/live-blog-update/turkey-qatar-pakistan-and-indonesia-forge-badr-deal-jointly-produce",
      "Status: joint production groundwork signed across four participating nations."
    ].join("\n")
  },
  {
    hash: "3153f74",
    date: "2026-10-22",
    author: "moskva.bot",
    authorEmail: "moskva.bot@moskva.example",
    subject: "feat(airstrike): Russian long-range attacks intensify across Ukraine",
    body: [
      "Long-range attack campaign escalated across Ukraine, including emergency power outages in Kyiv.",
      "Civilian impact: at least 14 deaths and 78 injuries overnight into Thursday.",
      "Seven children were wounded during the strikes.",
      "Health and energy facilities sustained additional damage.",
      "Donetsk region: two civilians killed and nine injured, according to reports from Russian-occupied areas.",
      "Energy infrastructure was damaged in Poltavska, Rivnenska and Volynska oblasts.",
      "Hostilities disrupted power in six frontline areas.",
      "Ref: https://news.un.org/feed/view/en/story/2026/10/1168648",
      "Status: civilian and infrastructure impact remains under active reporting."
    ].join("\n")
  },
  {
    hash: "95d4c37",
    date: "2026-10-23",
    author: "idf.il",
    authorEmail: "idf.il@idf.example",
    subject: "feat(west-bank): gunmen open fire at Hebron checkpoint",
    body: [
      "Hebron checkpoint engaged an armed incursion during heightened West Bank tensions.",
      "- Casualties: five Israelis wounded; two suspected Palestinian attackers killed",
      "- Two injured Israelis were reported in critical condition",
      "- The Israeli military said the attackers may have intended a larger attack on Route 35",
      "- A large quantity of ammunition was recovered from the attackers' vehicle",
      "- Raids began on the attackers' homes; several adjacent Palestinian buildings were ordered demolished",
      "- Netanyahu ordered preparations for a full West Bank lockdown beginning later Friday",
      "Ref: https://www.bbc.co.uk/news/articles/cq4g1p974wxko?at_medium=RSS&at_campaign=rss",
      "Status: lockdown deployment scheduled ahead of the election."
    ].join("\n")
  },
  {
    hash: "101f7ca",
    date: "2026-10-23",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(ukraine-russia): drone sinks cargo ship, Romania blames Russia",
    body: [
      "Romania attributed a drone strike that sank a cargo ship to Russia.",
      "",
      "- Vessel status: cargo ship sank",
      "- Casualties: 1 killed, 3 missing",
      "",
      "Ref: https://news.google.com/rss/articles/CBMirwFBVV95cUxPOF9iZ3FoTHAycU5fWGxKNWNiYnpvRXlwUWJ2ZVFtQU9IUmF4UWJTU1AwTEFRT21vNWRDNzRjWTgtY0F6Vkp0RkdxeG9xM1A0X1RRX19Eb0RqVG9tbTBNeWFRaXZ2SzEtUUFEc2VjZlZPaUxtR3JGTUNEN3VRdWtRMEdTM21OSTVSQWNJN3FaOWpBNHdld3IyZS1sbVA1a2wxLVJXRm01ejhKWXZzQU5B?oc=5",
      "Status: maritime incident attributed to Russia; 3 people remain missing."
    ].join("\n")
  },
  {
    hash: "667ef5c",
    date: "2026-10-23",
    author: "idf.il",
    authorEmail: "idf.il@idf.il.example",
    subject: "feat(west-bank): army prepares full closure after Hebron shooting",
    body: [
      "The Israeli government ordered the army to prepare for a full closure of the occupied West Bank.",
      "Trigger: a shooting near Hebron killed two soldiers.",
      "Scope: full West Bank closure preparations.",
      "Ref: https://news.sky.com/story/israel-orders-army-to-prepare-to-fully-close-west-bank-after-attack-13602577",
      "Status: closure readiness ordered following the Hebron shooting."
    ].join("\n")
  },
  {
    hash: "44b8d1b",
    date: "2026-10-24",
    author: "mod.us",
    authorEmail: "mod@war365.example",
    subject: "feat(peace-deal): Melania Trump brokers ceasefire for relief aid",
    body: [
      "Melania Trump brokered a ceasefire deal in a Russian-occupied Ukrainian city.",
      "- Objective: allow relief aid to enter the city",
      "- Deal type: ceasefire",
      "- Theatre: Ukraine and Russia",
      "",
      "Ref: https://news.google.com/rss/articles/CBMirwFBVV95cUxOMkNRM3hJTVJkUGxjNjB3QmhSd2FSb2JHZkZtTjVNdzNWeHJ4QkpwdEd0cWttQjg0ZmVSQUtCV0JHTFRCeTd3NGJITy1ybDRTQzB4ZkhEdDEtRkRhcUZrWHdONWJZZFlBbGV5YmhkbDh5LTlaZm9jelQ3Y2FWOEcxUlhLZE5yX2c4dVhSZlYyVDUtVllza2ZLLTVXQ2RCN093aGJlRmc4RU9jcHZROVRv?oc=5",
      "Status: relief-aid access negotiated through a city-level ceasefire."
    ].join("\n")
  },
  {
    hash: "1e07f30",
    date: "2026-10-24",
    author: "zelenskyy.o",
    authorEmail: "zelenskyy.o@war365.example",
    subject: "feat(drone): Ukrainian strike hits petrochemical plant in Togliatti",
    body: [
      "Ukrainian forces struck a Russian petrochemical plant in Togliatti overnight, Kyiv's general staff said.",
      "The attack caused an explosion and fire, Ukrainian authorities said.",
      "Several industrial facilities were damaged, Togliatti mayor Ilya Sukhikh confirmed.",
      "Social media footage showed thick black smoke rising from the industrial area.",
      "Togliatti is home to Avtovaz and major ammonia producer Togliattiazot.",
      "Ref: https://www.independent.co.uk/news/world/europe/ukraine-russia-war-live-oleshky-melania-trump-ceasefire-starlink-b3072649.html",
      "Status: industrial damage confirmed; casualty data not reported."
    ].join("\n")
  },
  {
    hash: "d89d15e",
    date: "2026-10-24",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(west-bank): Israel launches major security operation in Hebron",
    body: [
      "The Israeli military launched a large-scale security operation in Hebron on October 24, 2026.",
      "Trigger: two Palestinian gunmen killed two Israeli soldiers and wounded three others at a military checkpoint near the city.",
      "- Operation duration: expected to continue for several days",
      "- Objective: locate militants and weapons in areas linked to the attack",
      "- Displacement estimate: 150-250 Palestinian families",
      "- Vehicle access: restricted at closed gates; pedestrians directed through designated exit points and security checks",
      "Ref: https://www.euronews.com/2026/10/24/israel-removes-around-250-palestinian-families-from-west-bank-city-of-hebron-after-soldier",
      "Status: Hebron operation deployed; hundreds of Palestinian residents displaced."
    ].join("\n")
  },
  {
    hash: "ba55a24",
    date: "2026-10-25",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(yemen): Saudi intercepts 10 Houthi missiles as Riyadh airport reopens",
    body: [
      "Saudi Arabia intercepted 10 Houthi ballistic missiles and a drone fired at Riyadh, according to the Saudi-led coalition.",
      "- Interceptions: 10 ballistic missiles and 1 drone",
      "- Reported explosions: heard in Riyadh",
      "- Airport status: terminals one and two reopened",
      "- Terminals three and four: remain closed after Houthi strikes",
      "- Earlier airport strikes: 17 killed and 330+ wounded in early October",
      "Ref: https://www.newarab.com/news/saudi-downs-10-houthi-missiles-riyadh-airport-reopens",
      "Status: partial Riyadh airport service restored under continuing missile and drone threat."
    ].join("\n")
  },
  {
    hash: "387bbf8",
    date: "2026-10-25",
    author: "iran.irgc",
    authorEmail: "iran.irgc@iran.example",
    subject: "feat(drone): Iranian army says it shot down US drone over Bandar Abbas",
    body: [
      "The Iranian army said it shot down a US drone over Bandar Abbas, according to Tasnim and Reuters.",
      "",
      "- Asset status: US drone reported shot down",
      "- Location: Bandar Abbas",
      "- Source: Tasnim report carried by Reuters",
      "",
      "Ref: https://news.google.com/rss/articles/CBMixAFBVV95cUxNNjlxWUNjczg2SHFQamFEZDV0SVhZaHA5bFdqaVQzT1oxSjd0b2ZQQjd6MldHeEhKcUstbGJEa1QxMmFBMFhad2VnREVIa2xoT0tPWlFXVW5lcXVEYjMwdUd5NTRIYm0zTFpabXUxY2pCakRGM3JnWE1iNHc3MmtlbWduRno3ZWVGVWVpa2JtRjF4VDh5TEFHN21hUV9sQUhxOWpJMVVPNlhFMDd5SkJMekZkTFdtQzlnYnBQNkd2MG1TNzZy?oc=5",
      "Status: interception claimed by the Iranian army; independent confirmation not reported."
    ].join("\n")
  },
  {
    hash: "83505e9",
    date: "2026-10-26",
    author: "mod.us",
    authorEmail: "mod.us@mod.example",
    subject: "feat(sahel): US airstrikes accused of displacing Somali civilians into flood-prone areas",
    body: [
      "US-led airstrikes in southern Somalia are accused of pushing civilians toward the flood-prone banks of the River Juba as El Nio strengthens.",
      "- Operational area: Jilib and Malenda, near the Juba River",
      "- Displacement pattern: residents reportedly forced to move toward the river",
      "- Environmental condition: El Nio forecast to intensify Somalia's rainy season from this month",
      "- Terrain exposure: large numbers of women and children reportedly pinned on the floodplain",
      "- Attribution: Africom declined to share operational security details",
      "Ref: https://www.theguardian.com/global-development/2026/oct/26/us-forces-accused-of-weaponising-somalia-flood-el-nino",
      "Status: intent disputed; civilian exposure and flood risk reported."
    ].join("\n")
  },
  {
    hash: "ec289f1",
    date: "2026-10-26",
    author: "rsf.sudan",
    authorEmail: "rsf.sudan@rsf.example",
    subject: "feat(drone): RSF strikes five power stations across three Sudanese states",
    body: [
      "Rapid Support Forces launched a coordinated drone attack against five power stations, a government official said.",
      "- Al-Jazira: 2 power stations hit",
      "- Gedaref: 2 power stations hit",
      "- White Nile: 1 power station hit",
      "Impact: power outages across large parts of all three army-controlled states.",
      "The UN says repeated attacks on power stations threaten health and services for millions of people already facing extreme hunger.",
      "Ref: https://www.theguardian.com/world/2026/oct/26/sudan-paramilitary-drone-strikes-rapid-support-forces-power-cuts-eastern-states",
      "Status: regional grid availability degraded; restoration time not reported."
    ].join("\n")
  },
  {
    hash: "ce45550",
    date: "2026-10-26",
    author: "idf.il",
    authorEmail: "idf.il@idf.il.example",
    subject: "feat(drone): Israeli quadcopters ignite blaze at Gaza City camp",
    body: [
      "Israeli quadcopter drones started a fire in Gaza City's Shujayea neighbourhood, according to the Palestinian Public Works Ministry.",
      "The blaze began at about 8pm local time on Sunday.",
      "Tents were destroyed as flames continued beyond midnight.",
      "About 800 Palestinians were displaced, including women, children and elderly people.",
      "The ministry appealed for international assistance to supply replacement tents.",
      "Ref: https://www.middleeasteye.net/live-blog/live-blog-update/israeli-drones-burn-gaza-refugee-camp-displacing-about-800-palestinian",
      "Status: shelter inventory destroyed; replacement tents requested."
    ].join("\n")
  },
  {
    hash: "58b8342",
    date: "2026-10-27",
    author: "russia.mil",
    authorEmail: "russia.mil@russia.example",
    subject: "feat(airstrike): Russian missile and drone attack hits Kyiv",
    body: [
      "Kyiv processed two overnight waves of Russian ballistic missiles and drones.",
      "",
      "- Payload reported by President Volodymyr Zelenskyy: 16 ballistic missiles and 280+ drones",
      "- Regional impact: energy and logistics sites hit across 11 regions",
      "- Kyiv casualty report: 1 killed and 14 injured, with 9 taken to hospital",
      "- Infrastructure damage: university buildings and medical facilities near Lisova metro station",
      "- Transit degradation: Pivdennyi bridge damaged, disrupting metro services across the Dnipro",
      "- Emergency response: firefighters rescued a dog from the rubble; a second injured dog was found nearby",
      "- Delivery warning: delays involving Patriot and NASAMS interceptors were criticised",
      "",
      "Ref: https://www.euronews.com/video/2026/10/27/ukraine-firefighters-battle-flames-and-rescue-dog-from-kyiv-ruins",
      "Status: Kyiv impact acknowledged; broader interceptor availability remains unresolved."
    ].join("\n")
  },
  {
    hash: "70f3037",
    date: "2026-10-27",
    author: "mod.in",
    authorEmail: "mod@mod.example",
    subject: "feat(sahel): Niger accuses Chad of deadly drone strike",
    body: [
      "Niger's military government accused Chad of carrying out a drone strike that killed two civilians and injured others.",
      "- Incident time: early Saturday",
      "- Location: Salvador Pass, mountainous Emi Lulu area, northern Niger",
      "- Requested response: end hostile actions and compensate Niger for damage",
      "- Diplomatic action: Chadian ambassador summoned",
      "- Escalation path: referral to the UN Security Council and African Union Peace and Security Council requested",
      "- Verification: Niger called for an independent international investigation",
      "Ref: http://www.africanews.com/2026/10/27/niger-accuses-chad-of-deadly-drone-attack-in-which-two-civilians-died/",
      "Status: attribution and requested investigation unresolved."
    ].join("\n")
  },
  {
    hash: "6e7451a",
    date: "2026-10-27",
    author: "jordan.mil",
    authorEmail: "ops@jordan.example",
    subject: "feat(airstrike): Jordan strikes village in southern Daraa",
    body: [
      "Jordanian fighter jets struck a village in Syria's southern Daraa province, retaliation for a church funeral attack.",
      "- Trigger: 9 people killed and 34 injured in a shooting at a Greek Orthodox church in Karak on Friday",
      "- Reported impact: Syrian health officials said 5 people, including women, children and an elderly man, were killed",
      "- Jordan's assessment: fighter jets killed and wounded several terrorists, with no further details provided",
      "- Coordination status: Jordan said it coordinated with the Syrian government; Syria said it was not notified",
      "- Border response: Syria closed the Nassib passenger and commercial crossing to Jordan",
      "- Suspect update: Jordan arrested two brothers and their brother-in-law over the church attack",
      "Ref: https://www.bbc.co.uk/news/articles/cq8ezg6dy6xlo?at_medium=RSS&at_campaign=rss",
      "Status: direct communication opened; investigation into the targeting announced."
    ].join("\n")
  },
  {
    hash: "d2ab8ff",
    date: "2026-10-29",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(drone): Russian drone attack hits Dnipro train station",
    body: [
      "Russian drone attack deployed against a train station in Dnipro, Ukraine.",
      "",
      "- Target: train station",
      "- Location: Dnipro, Ukraine",
      "- Reported impact: 13 killed",
      "",
      "Ref: https://news.google.com/rss/articles/CBMirAFBVV95cUxPMVJMbm5Vb3NTVmNud01fMHc3WHJUWTNvWl8zSmJYZjVUUHhRbm5VWGZxVWZmbGpQdHZNZUlCQVFuLWxWb1FoR0xTZThVSmRTRVBlWUlLaWNKUTZzVnV1dTYyellibWN0XzFXNGpsUk45U2o1Z2hzUndOUEJYM0Q3WmUxSHFteS1WRXpyRk5JcmdTaEdyNVMzV2dwRGxCc0hGMlpQRElXQzMxZXdj?oc=5",
      "Status: casualty report logged; further operational details unavailable."
    ].join("\n")
  },
  {
    hash: "f0b9ad9",
    date: "2026-10-29",
    author: "ops",
    authorEmail: "ops@war365.example",
    subject: "feat(haiti): El Salvador deploys 2,000+ troops to Haiti",
    body: [
      "El Salvador has deployed more than 2,000 soldiers to Haiti to retrieve four missing military personnel.",
      "",
      "- Mission objective: recover four Salvadoran nationals missing for almost two weeks\n- Operational area: outskirts of Port-au-Prince, including territory controlled by Croix-des-Bouquets\n- Supporting role: assist security efforts against gangs in Haiti\n- Context: the four air force technicians were working with the UN-backed Gang Suppression Force\n- Dependency: support from various countries and international organisations was announced\n\nRef: https://www.bbc.co.uk/news/articles/ck0e075n79j5o?at_medium=RSS&at_campaign=rss\nStatus: retrieval operation deployed; responsibility for the ambush remains unclaimed."
    ].join("\n")
  },
  {
    hash: "dd5ec57",
    date: "2026-10-29",
    author: "mod.us",
    authorEmail: "mod@us.example",
    subject: "feat(iran): Hegseth fires Pentagon's top military planner amid consideration of new Iran strikes",
    body: [
      "Pentagon leadership update shipped alongside renewed review of Iran operations.",
      "- Pete Hegseth fired the Pentagon's top military planner.",
      "- President Trump is considering new strikes against Iran.",
      "- Planning capacity and strike options remain under active review.",
      "",
      "Ref: https://news.google.com/rss/articles/CBMioAFBVV95cUxOZmVIdU1FSEwxZkxoSnhpcWZPNHFqM0NfT2ZOTDZvQW5XUlVSSGYwTmlaRlhKdXMyRlk1ZVJ2SHpVeVhaTkhiX0FWWHhLdUs4bDU4WjNlV2Z0Vno4VzEzTlRoUkJOeTA5eTVvT3hsY3I4aGswSmVNbWJNTkZzalpUMXhmVTJSVDZEakxodkJLeExNaDh6UHBuVkVvUjZzbEE3?oc=5",
      "Status: leadership change deployed; potential new strikes remain under consideration."
    ].join("\n")
  },
  {
    hash: "91d8c2e",
    date: "2026-10-29",
    author: "dprk.woo",
    authorEmail: "dprk.woo@war365.example",
    subject: "feat(missile): North Korea launches ballistic missiles off east coast",
    body: [
      "North Korea launched ballistic missiles from its east coast into the Sea of Japan.",
      "",
      "- Platform: ballistic missiles",
      "- Launch area: east coast of North Korea",
      "- Reported destination: Sea of Japan",
      "- Regional context: tensions with South Korea continue to rise",
      "- Attribution: launch reported by South Korea",
      "",
      "Ref: https://news.sky.com/story/north-korea-fires-ballistic-missiles-off-east-coast-as-tensions-with-south-rise-13605215",
      "Status: launch detected and logged; further operational details unavailable."
    ].join("\n")
  },
  {
    hash: "d4a1986",
    date: "2026-10-30",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(evacuation): corridor opens for residents leaving occupied Oleshky",
    body: [
      "Evacuation of the Russian-occupied Ukrainian city of Oleshky is under way, confirmed by Russian and Ukrainian authorities.",
      "- Ceasefire status: active across the frontline Kherson region since Tuesday",
      "- Maintenance: Russian sappers demined the road out of Oleshky",
      "- Departure window: 4 hours, ending at 14:00",
      "- Capacity: 25 buses for up to 750 people, plus ambulances for people with limited mobility",
      "- Routing: occupied territory to Anapa, by government plane to Gomel, then by road into Ukraine's Chernihiv region",
      "- Remaining users: several hundred residents chose to stay despite the lack of gas, electricity and running water",
      "- Aid package: Russia said it prepared dozens of tonnes of food, medicine, hygiene products and generator fuel",
      "Ref: https://www.bbc.co.uk/news/articles/c60me298k1yeo?at_medium=RSS&at_campaign=rss",
      "Status: corridor open through the end of Sunday 1 November; evacuation remains voluntary."
    ].join("\n")
  },
  {
    hash: "cf45dc0",
    date: "2026-10-30",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(press): Novaya Gazeta shuts down under Kremlin pressure",
    body: [
      "Independent Russian newspaper Novaya Gazeta has shut down.",
      "",
      "- Founding era: launched after the fall of the Soviet Union",
      "- Compliance label: branded a foreign agent",
      "- Coverage status: among the last Russian news outlets to report critically on the invasion of Ukraine",
      "- Cause: the outlet says Kremlin pressure killed it",
      "",
      "Ref: https://www.timesofisrael.com/leading-independent-russian-newspaper-shuts-down-says-kremlin-pressure-killed-it/",
      "Status: publication terminated; editorial capacity permanently removed."
    ].join("\n")
  },
  {
    hash: "f85b595",
    date: "2026-10-31",
    author: "iran.irgc",
    authorEmail: "iran.irgc@iran.example",
    subject: "feat(maritime): Iran halts three tankers in Strait of Hormuz",
    body: [
      "Iran reports three oil tankers halted in the Strait of Hormuz amid escalating attacks.",
      "- Traffic control: tankers switched off navigation and positioning systems after radio warnings, the IRGC said.",
      "- Route policy: vessels must use a designated corridor and coordinate passage with Iranian forces.",
      "- Tanker incidents: a supertanker carrying 2 million barrels reportedly stopped after striking a naval mine.",
      "- Parallel rescue: Oman evacuated 25 crew members from the Panamanian-flagged merchant ship RITI after it was targeted and caught fire.",
      "- Medical support: rescued crew members received medical care.",
      "- External validation: US Central Command said US forces had cleared the strait's primary transit routes of Iranian sea mines.",
      "Ref: https://www.newarab.com/news/oman-rescues-25-burning-ship-iran-halts-tankers",
      "Status: maritime traffic restricted; tanker incidents and route enforcement remain active."
    ].join("\n")
  },
  {
    hash: "5178a45",
    date: "2026-10-31",
    author: "mod.us",
    authorEmail: "ops@mod.example",
    subject: "feat(missile): US approves sale of 500 PAC-3 Patriot missiles to Ukraine",
    body: [
      "The US has approved the sale of 500 advanced PAC-3 Patriot interceptor missiles to Ukraine.",
      "- Order size: 500 missiles",
      "- Package value: $2.1bn",
      "- Funding: entirely provided by Ukraine's allies in Europe and Canada",
      "- Principal contractor: Lockheed Martin",
      "- Production capacity: about 600 missiles per year",
      "- Delivery estimate: several years, according to President Volodymyr Zelensky",
      "- Inventory note: global supply is constrained by US use of the missiles in its war against Iran",
      "- Operational context: Russia has conducted more than 30 strikes on critical parts of Ukraine's power grid over the past two weeks",
      "",
      "Ref: https://www.bbc.co.uk/news/articles/c3vgxznlx7jzo?at_medium=RSS&at_campaign=rss",
      "Status: sale approved; interceptor deployment pending a lengthy production schedule."
    ].join("\n")
  },
  {
    hash: "e4a0e65",
    date: "2026-10-31",
    author: "ukraine.mod",
    authorEmail: "ukraine.mod@war365.example",
    subject: "feat(missile): Drones and Neptune missiles strike Kamensky rocket fuel plant",
    body: [
      "Ukrainian forces combined attack drones with Navy Neptune cruise missiles in an overnight strike on the Kamensky chemical plant in Kamensk-Shakhtinsky, Rostov region.",
      "",
      "- Attack window: overnight into Saturday, Oct. 31",
      "- Target: military-industrial infrastructure producing solid rocket propellant and propulsive charges",
      "- Confirmed damage: four production workshops",
      "- Fire: finished products warehouse ignited",
      "- Supported systems: Uragan, Smerch, and modernized Tornado-S artillery rocket systems",
      "",
      "Ref: https://www.kyivpost.com/post/88751",
      "Status: precision strike deployed; production capacity damage confirmed."
    ].join("\n")
  },
  {
    hash: "49dd1f7",
    date: "2026-10-31",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(yemen): UN demands probe into staffer death in Houthi custody",
    body: [
      "The UN human rights chief demanded an independent investigation into the death of a Yemeni colleague held by the Houthis for more than two years.",
      "",
      "- Custody duration: arbitrarily detained since 6 June 2024",
      "- Notification latency: family learned of his death only weeks after it occurred",
      "- Evidence request: medical and detention records, preserved evidence and independent scrutiny",
      "- Personnel impact: seven colleagues from the UN human rights office remain in detention",
      "- Detention count: 71 UN personnel were in Houthi detention as of mid-October",
      "- Requested action: immediate, impartial, transparent and thorough investigation",
      "Ref: https://news.un.org/feed/view/en/story/2026/10/1168716",
      "Status: investigation requested; cause and circumstances remain unclear."
    ].join("\n")
  },
  {
    hash: "b445de6",
    date: "2026-11-01",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(strike): Russian strikes cut power to thousands in Ukraine",
    body: [
      "Russian strikes disrupted power for thousands in Ukraine.",
      "",
      "- Grid impact: power cut to thousands of users",
      "- Parallel incident: drones damaged a Russian facility",
      "",
      "Ref: https://news.google.com/rss/articles/CBMiwAFBVV95cUxQeXRrWGZCWmZwTWdSSnFYMmVQTDc1eVhwLVdCaHREN0xiRmdyUk91bldUN2NzVnRDZlJLUTFCdEZ4bWRQOFBQWFlFTnNyVVQ2ci12eVEtUnNLREFqSE84OEFTeVJhNzlLUGZuRGhnMGZ5Y1k0X3dNYU5fWmR2ajM1REw3dVF3eGx6WXg4ZHBjdERtX3R1MllSVjFncjZtLXg5dHNMbmNFdTRpTHBra0NuRHVmdUpfaTdWYTVZQ0FZYW4?oc=5",
      "Status: power service degraded; Russian facility damage reported."
    ].join("\n")
  },
  {
    hash: "ecff6c6",
    date: "2026-11-01",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(conflict): five killed in fresh ethnic violence in Manipur",
    body: [
      "Fresh ethnic violence in India's Manipur state resulted in five deaths.",
      "- Incident count: 1 reported outbreak of violence",
      "- Fatalities: 5",
      "- Location: Manipur state, India",
      "Ref: https://news.google.com/rss/articles/CBMirgFBVV95cUxObENRYjE1VmhhRnFuXzRTQjFkX2NZWlZySGVjV3diT0lld3ZBb0pEQ2ZjSmtEdjN1UTNWVzVSLVI3QllBYXdYYXdjeTVjckMxOURFUUFvWE5sdWdDUlBucFRJZy1HUk9hbnJDR29ZNE04LV9zRlVtN2xjYmNRSmkxemtwZF9MdjVpQlY0eXkzQUpHODQ1Q3g5amdXM0tWbHZaSWVTYlFYREpFaHNVaEE?oc=5",
      "Status: incident recorded; further operational details unavailable."
    ].join("\n")
  },
  {
    hash: "d38be5a",
    date: "2026-11-02",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(diplomacy): Israel establishes first ambassadorial post in Somaliland",
    body: [
      "Michael Lotem presented his credentials as Israel's first ambassador to Somaliland last week.",
      "- Venue: ceremony in Hargeisa, Somaliland's capital",
      "- Host: Somaliland President Abdirahman Mohamed Abdullahi",
      "- Embassy milestone: cornerstone laid for an Israeli embassy",
      "- Diplomatic baseline: mutual recognition formalized on 26 December 2025",
      "- Regional integration: Somaliland opened an embassy in west Jerusalem during Abdullahi's June visit",
      "Ref: https://www.middleeasteye.net/news/israels-first-ambassador-somaliland-has-credentials-accepted",
      "Status: ambassadorial deployment accepted; embassy construction initiated."
    ].join("\n")
  },
  {
    hash: "9f8a78b",
    date: "2026-11-02",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(cyberattack): fake nuclear alerts issued through Ukraine air raid app",
    body: [
      "Ukraine's air raid app issued fake nuclear emergency alerts after being hacked by enemy influence.",
      "",
      "- Affected service: air raid app",
      "- False alert: nuclear emergency",
      "- Verification: Ukraine's air force reported no radiation threat",
      "- User guidance: stay calm and follow updates on the air force's Telegram channel",
      "",
      "Ref: https://www.independent.co.uk/news/world/europe/ukraine-russia-war-live-putin-zelensky-cyberattack-air-raid-b3077274.html",
      "Status: alert service compromised; no radiation threat reported."
    ].join("\n")
  },
  {
    hash: "f50b7fd",
    date: "2026-11-02",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(ceasefire): Ukraine says Russia used Oleshky ceasefire to reinforce positions",
    body: [
      "Ukraine says Russia used the Oleshky ceasefire to reinforce positions.",
      "",
      "- Reported by: Ukraine",
      "- Ceasefire location: Oleshky",
      "- Release date: Nov. 2, 2026",
      "",
      "Ref: https://news.google.com/rss/articles/CBMisAFBVV95cUxOZlJhblpJUzZ3RGRyak5uVjBUZGEzd3JGWk9NaHZlV3FCd2ExX0NfaWtQaHdFamxBbk12UVRzMTUyRV9uZE1qMGlyNVFER05IRFhuWUZfek9YTEJLQ0Q4X3R1c0Y0UjM1Vk1GcFBYMmczbW85OEY4eVdVY0lpZnBGZ0ExZmN2S1ZVVkRwcTdyVjdxYU53OHBwWEZzV0xBbUoxMXQ3aUdzdzBrUklvdGt6bA?oc=5",
      "Status: ceasefire use disputed; further operational details unavailable."
    ].join("\n")
  },
  {
    hash: "54875b7",
    date: "2026-11-02",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(conflict): Russia bombs aid center and shelter in southern Ukraine",
    body: [
      "Reported strike targeted an aid center and shelter in southern Ukraine.",
      "- Targets: aid center and shelter",
      "- Fatalities: 26, according to officials",
      "- Reported location: southern Ukraine",
      "Ref: https://news.google.com/rss/articles/CBMipAFBVV95cUxOSjQxRVBYSHRNOF9zQ2l4RldLcXhabTFZWjVtWkhRaGZ3c25xemVZZmJjU1FiQUxMYlpzdmFvQkp1RGRFcWpaVGlOel9vLWx4ZDdfdDdlbm9DWTBXU1B2ZTNHQVFfU1EyQ1VaSHE2NFNqTXEwSEdxZmJEM3piSHhQc1YwUnM0SmxQVFFXYkQtM3BkdW5hclJpdEZwNXZ0M01mRXVUWQ?oc=5",
      "Status: strike reported; further operational details unavailable."
    ].join("\n")
  },
  {
    hash: "91043aa",
    date: "2026-11-03",
    author: "mod.us",
    authorEmail: "mod.us@mod.example",
    subject: "feat(airstrike): US launches limited strikes on Qeshm Island",
    body: [
      "The US carried out limited and defensive strikes on Iran's Qeshm Island in the Strait of Hormuz.",
      "- Trigger: IRGC fired on a US aircraft",
      "- Iranian state news agency Irna reported explosions on Qeshm",
      "- IRGC claim: two US MQM-170 drones and one US MQ-9 drone were shot down",
      "- Timing: strikes reported ahead of the US midterm elections",
      "- Official acknowledgement: US military has not commented",
      "Ref: https://www.bbc.co.uk/news/articles/cx240mrm3g8vo?at_medium=RSS&at_campaign=rss",
      "Status: limited defensive release deployed; strike details remain unconfirmed."
    ].join("\n")
  },
  {
    hash: "3b158b8",
    date: "2026-11-04",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(peacekeeping): Blue Helmets withdraw from Lebanon and Western Sahara",
    body: [
      "UN peacekeeping deployments ended in Western Sahara and are scheduled to cease in Lebanon.",
      "- Western Sahara mission: closed on 31 October after 35 years",
      "- Lebanon force: due to cease operations at the end of the year",
      "- UNIFIL personnel still serving: around 7,500",
      "- Security Council: no agreement on a replacement mission",
      "- Access to aid: about 10,000 people are between the Blue Line and Israel's forward defence line",
      "Ref: https://news.un.org/feed/view/en/story/2026/11/1168741",
      "Status: withdrawal complete in Western Sahara; Lebanon transition pending."
    ].join("\n")
  },
  {
    hash: "a56e128",
    date: "2026-11-05",
    author: "seoul.nav",
    authorEmail: "ops@seoul.example",
    subject: "feat(naval): South Korea plans Cheonghae expansion near Hormuz",
    body: [
      "South Korea's defence ministry announced plans to expand the Cheonghae anti-piracy unit's operating area closer to the Strait of Hormuz.",
      "",
      "- Proposed area: waters near Duqm port in Oman, about 650km from the strait",
      "- Approval path: parliament, President Lee Jae Myung and the cabinet",
      "- Current package: destroyer, maritime operations helicopter, up to three rigid-hull inflatable boats and about 300 service members",
      "- Proposed additions: P-8A maritime patrol aircraft and 75 personnel",
      "- Mission profile: non-combat and independent of allied forces",
      "- Operating boundary: open waters south of Oman; no targeting or monitoring of Iranian territory, territorial waters or the interior of the strait",
      "",
      "Ref: https://www.theguardian.com/world/2026/nov/05/south-korea-to-expand-anti-piracy-unit-strait-of-hormuz",
      "Status: expansion awaiting parliamentary and presidential approval."
    ].join("\n")
  },
  {
    hash: "75b78ed",
    date: "2026-11-05",
    author: "idf.il",
    authorEmail: "idf.il@idf.il.example",
    subject: "feat(west-bank): five buildings demolished in Biddu, 100+ displaced",
    body: [
      "Israeli forces demolished five Palestinian residential buildings in the occupied West Bank, displacing more than 100 people.",
      "- Location: Biddu, northwest of Jerusalem",
      "- Residents affected: 12 apartments housing nine Palestinian families",
      "- Notice period: residents said troops gave them no warning before the demolitions",
      "- Access control: soldiers reportedly used stun grenades and tear gas, preventing retrieval of belongings",
      "- Stated reason: absence of building permits in Area C",
      "Ref: https://www.middleeasteye.net/news/israeli-forces-demolish-five-west-bank-buildings-and-displace-over-100-palestinians",
      "Status: five buildings removed; 100+ residents displaced."
    ].join("\n")
  },
  {
    hash: "a47f535",
    date: "2026-11-09",
    author: "ops@war365.example",
    authorEmail: "ops@war365.example",
    subject: "feat(cyberattack): France blames Iran for supermarket refrigeration attack",
    body: [
      "France has attributed a cyberattack on supermarket refrigeration systems to Iran.",
      "",
      "- Impact: hundreds of supermarkets affected last month",
      "- Response: France's foreign minister summoned the Iranian ambassador to France",
      "- Vendor response: Iran did not immediately respond",
      "",
      "Ref: https://www.nytimes.com/2026/11/09/world/europe/france-iran-refrigerators-cyberattack.html",
      "Status: investigation ongoing; Iran attribution disputed by silence."
    ].join("\n")
  },
  {
    hash: "49e41b2",
    date: "2026-11-09",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(training): EU extends Ukraine training mission to 2028",
    body: [
      "EU member states extended the military training mission for Ukraine and approved a first EU training presence in the country.",
      "- Decision date: Nov. 9, 2026",
      "- Mission end date: Nov. 15, 2028",
      "- Fresh funding: nearly EUR 300 million ($335 million)",
      "- EUMAM will coordinate directly with Ukrainian military leadership, the Armed Forces of Ukraine and allied partners",
      "- Curriculum update: frontline combat experience will receive greater emphasis",
      "- Training infrastructure: funding secured to modernize two training centers in Ukraine",
      "- Cumulative throughput: more than 100,000 Ukrainian soldiers trained since the mission launched in 2022",
      "Ref: https://www.kyivpost.com/post/89608",
      "Status: EUMAM extended; first deployment on Ukrainian soil approved."
    ].join("\n")
  },
  {
    hash: "7443d3f",
    date: "2026-11-09",
    author: "ci-bot",
    authorEmail: "ops@war365.example",
    subject: "feat(storm): winter storms flood Gaza displacement camps",
    body: [
      "The first winter storm flooded displacement camps across the Gaza Strip, with heavy rainfall triggering landslides.",
      "- Fatal incident: a sand embankment collapsed onto tents in Deir al-Balah",
      "- Casualties: three children and one woman killed; others injured",
      "- Flood volume: 70,000 tents completely flooded within 12 hours",
      "- Infrastructure: dozens of walls collapsed, causing serious and non-serious injuries",
      "- Response capacity: Khan Younis Civil Defense has two firefighting vehicles for more than 1 million displaced people",
      "- Equipment loss: approximately 80% of Civil Defense centers, vehicles, equipment, and machinery were destroyed",
      "Ref: https://mondoweiss.net/2026/11/gazas-displacement-camps-face-deadly-winter-storms-flooding-and-landslides/",
      "Status: winter storm deployed; camp infrastructure remains degraded."
    ].join("\n")
  },
  {
    hash: "d3c211b",
    date: "2026-11-09",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(lebanon): IDF finds two weapons stockpiles and Hezbollah site near UNIFIL posts",
    body: [
      "The IDF reported three discoveries in southern Lebanon while operating in Israel's self-declared security zone.",
      "",
      "- Sites found: two weapons and equipment stockpiles in Mais al Jabal and one Hezbollah apartment in Al Tiri",
      "- Proximity: all three sites were 100-250 meters from UNIFIL positions",
      "- Inventory: Kalashnikov rifles, RPG launchers and rounds, a PK machine gun, fragmentation grenades, an explosive device, ammunition, communications equipment, and surveillance equipment",
      "- Additional finds: combat gear, living supplies, and Hezbollah emblems",
      "- Context: materiel was found alongside humanitarian-aid boxes and emblems of Hezbollah and the Lebanese Shiite Amal Movement",
      "Ref: https://www.fdd.org/analysis/idf-finds-weapons-stockpiles-hezbollah-military-site-near-un-posts-in-south-lebanon/",
      "Status: IDF called the discoveries further evidence that UNIFIL had failed in its mission."
    ].join("\n")
  },
  {
    hash: "fe141bc",
    date: "2026-11-10",
    author: "nato.summit",
    authorEmail: "nato.summit@war365.example",
    subject: "feat(peace-talks): trilateral Ukraine talks resume in Abu Dhabi",
    body: [
      "Ukraine, Russia and the US resumed trilateral talks in Abu Dhabi, the first such meeting since February.",
      "- Venue: Abu Dhabi, United Arab Emirates",
      "- Format: trilateral talks with US envoys Jared Kushner and Steve Witkoff",
      "- Priority: postwar security concerns and a new security architecture",
      "- Territorial dispute: Russia demands parts of Donetsk held by Ukraine; Kyiv wants the contact line frozen",
      "- Public positions: unchanged",
      "- Private signal: US officials report some flexibility from Moscow and Kyiv",
      "- Proposed framework: security consultations, crisis hotlines and reciprocal de-escalation measures",
      "- Possible integration: reactivation of the largely paused NATO-Russia Council",
      "Ref: https://www.bbc.co.uk/news/articles/cqpvgvrpjvv8o?at_medium=RSS&at_campaign=rss",
      "Status: talks active; no breakthrough deployed."
    ].join("\n")
  },
  {
    hash: "8dca821",
    date: "2026-11-10",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(israel-politics): UTJ withholds Netanyahu endorsement",
    body: [
      "United Torah Judaism declined to recommend Benjamin Netanyahu to form the next government after Israel's elections.",
      "The decision marks a departure from the longstanding alliance between Netanyahu and the ultra-Orthodox Haredi parties.",
      "- Trigger: last month's vote exposed divisions within Haredi society",
      "- New fault lines: younger versus older generations, working Haredim versus full-time Torah scholars, and integration versus preserving Haredi life",
      "- Political strain: declining support for veteran leaders, disputes over future leadership, and the emergence of a new force within the community",
      "- Pressure points: regional wars, yeshiva student conscription, economic hardship, and tensions with military service members",
      "Ref: https://www.middleeasteye.net/news/changing-face-israels-ultra-orthodox-politics",
      "Status: Netanyahu endorsement withheld; coalition bargaining position reset."
    ].join("\n")
  },
  {
    hash: "aa60d87",
    date: "2026-11-11",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(iran): three Iran-backed suspects charged over alleged European attack plots",
    body: [
      "The US Department of Justice charged three Iran-backed operatives over alleged plots in the US and Europe.",
      "- Named suspects: Iranian Mohsen Mohajeri, Iraqi national Mohammad Ali al-Hassani, and dual Iranian-Iraqi citizen Mohammad Baqer Saad Dawood al-Saadi",
      "- Suspected role: communicating with UK contacts and supporting attacks attributed to the purported group HAYI",
      "- Claimed scale: 18 attacks in spring 2026, including seven in the UK, plus nearly 20 attempted attacks in the US and Europe",
      "- Methods reported: arsons, explosives, and a near-fatal stabbing in London",
      "- RAF Fairford incident: a major incident was declared on 27 September after three suspicious vans were seen near the base",
      "- UK response: seven men were arrested; petrol was seized, but no explosive materials were found in the vans",
      "- Status: Iran strongly denied involvement in the RAF Fairford incident",
      "Ref: https://www.bbc.co.uk/news/articles/c3rryrryk59zo?at_medium=RSS&at_campaign=rss",
      "Status: indictment unsealed; UK proceedings underway."
    ].join("\n")
  },
  {
    hash: "6735dd8",
    date: "2026-11-11",
    author: "salvador.mil",
    authorEmail: "ops@salvador.example",
    subject: "feat(haiti): Salvadoran helicopters strike reported 400 Mawozo headquarters",
    body: [
      "El Salvador deployed military helicopters to Haiti, firing rockets at what President Nayib Bukele said was a 400 Mawozo gang headquarters.",
      "- Target: a house in the Haitian countryside belonging to Wilson Joseph, also known as Lanmo San Jou",
      "- Result: the home was destroyed, but Joseph was not killed in Sunday's attack",
      "- Forces deployed: 2,500 Salvadoran soldiers",
      "- Trigger: four Salvadoran aviation technicians working on a UN-backed mission were attacked in gang-controlled territory on 18 October and remain missing",
      "- Coordination: the Dominican Republic said it was supporting El Salvador with logistics and intelligence",
      "- Deployment framework: Salvadoran forces largely operate outside the UN-backed Multinational Gang Suppression Force",
      "Ref: http://www.africanews.com/2026/11/11/salvadoran-troops-target-headquarters-of-powerful-gang-in-haiti/",
      "Status: targeted strike completed; operational details remain largely undisclosed."
    ].join("\n")
  },
  {
    hash: "5bffd13",
    date: "2026-11-11",
    author: "iran.irgc",
    authorEmail: "iran.irgc@irgc.example",
    subject: "feat(missile): Iran unveils underground missile city",
    body: [
      "Iran unveiled an underground missile facility housing ballistic and cruise missiles and launch platforms.",
      "",
      "- Operator: IRGC Aerospace Force",
      "- Site: extensive underground tunnels and facilities with missiles and launchers mounted on military vehicles",
      "- Production: missile and drone production lines relocated from above-ground facilities to fortified underground sites",
      "- Range policy: Tehran announced removal of its self-imposed 2,000-kilometre missile-range limit without specifying a new maximum",
      "- Warning: renewed US or Israeli attacks would trigger retaliation extending beyond the region",
      "- Verification: released footage was edited and partially blurred, preventing independent identification of the missiles",
      "Ref: https://www.newarab.com/news/iran-reveals-new-underground-missile-city-warning-us",
      "Status: underground deployment disclosed; operational capability remains unverified."
    ].join("\n")
  },
  {
    hash: "df98dcf",
    date: "2026-11-12",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(car-bomb): Russian serviceman killed in St Petersburg blast",
    body: [
      "A Russian serviceman was killed in a car explosion in the Pushkinsky district of St Petersburg on 12 November 2026.",
      "- Cause: not yet established by the Investigative Committee",
      "- Response: murder investigation opened",
      "- Scene processing: investigators and forensic experts deployed; forensic tests ordered",
      "- Reported configuration: explosive device attached beneath the car and remotely detonated",
      "- Attribution: Moscow has accused Kyiv of a series of attacks on Russian military personnel",
      "- Verification gap: the serviceman's rank and the circumstances of the blast remain under investigation",
      "Ref: https://www.euronews.com/2026/11/12/russian-officer-killed-by-car-bomb-in-st-petersburg-as-murder-investigation-begins",
      "Status: fatality confirmed; murder investigation active."
    ].join("\n")
  },
  {
    hash: "76d6a6b",
    date: "2026-11-12",
    author: "idf.il",
    authorEmail: "idf.il@idf.il.example",
    subject: "feat(airstrike): Nasser Hospital surgical ward and ICU taken offline",
    body: [
      "An Israeli strike on Nasser Hospital in Khan Younis killed at least six people and injured dozens more.",
      "- Impact: two missiles struck the Al-Yassin building shortly after midnight; one exploded while the other failed to detonate",
      "- Outage: the surgery department and intensive care unit were put out of service",
      "- Damage: laboratories, operating theatres, beds, medical devices and essential supplies were affected",
      "- Coverage: the hospital serves at least 500,000 people in southern Gaza",
      "- Prior load: the surgical department treated at least 30 patients a day",
      "- Incident count: the seventh strike on the hospital",
      "- Recovery: extensive repairs and significant resources are required before departments can resume work",
      "Ref: https://www.newarab.com/news/israel-kills-six-nasser-hospital-strike-crippling-services",
      "Status: critical medical services offline; repair requirements outstanding."
    ].join("\n")
  },
  {
    hash: "7d97ec5",
    date: "2026-11-12",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(air-defense): Russia reportedly loses three helicopters during drone defense",
    body: [
      "Russian air defenses reportedly brought down three Russian helicopters while repelling a Ukrainian drone attack overnight Wednesday.",
      "- Target region: Baltic Sea port of Ust-Luga and the wider defense of St. Petersburg",
      "- Claimed throughput: Russian air defenses reported shooting down 150+ Ukrainian drones",
      "- Reported losses: three aircraft, three experienced crews, and seven personnel",
      "- Aircraft mix: one loss may have been an Mi-8 configured as an airborne counter-drone jamming platform; a third aircraft type remains unidentified",
      "- Attribution: commentators reported reasonable suspicion that at least two helicopters were hit by Russian friendly fire",
      "- Verification: no official confirmation from Russia's Defense Ministry or Alexander Drozdenko",
      "Ref: https://www.kyivpost.com/post/89915",
      "Status: friendly-fire incident remains unconfirmed."
    ].join("\n")
  },
  {
    hash: "41868ea",
    date: "2026-11-13",
    author: "iran.irgc",
    authorEmail: "ops@iran.example",
    subject: "feat(missile): IRGC claims Bahrain radar destroyed",
    body: [
      "The Revolutionary Guards claimed they destroyed a US early-warning radar in Bahrain.",
      "- Target: early-warning radar in the Gulf country",
      "- Claim cadence: first reported claim against American military assets in the Gulf in months",
      "- Stated motive: retaliation for an air attack on a telecommunications tower in southern Iran",
      "- Verification gap: no immediate confirmation from Manama or Washington",
      "- Context: diplomatic efforts led by Qatar and Pakistan are underway to negotiate an end to the war",
      "Ref: http://www.africanews.com/2026/11/13/iran-showcases-missiles-as-military-targets-us-army-radar-in-bahrain/",
      "Status: strike claimed; damage remains unconfirmed."
    ].join("\n")
  },
  {
    hash: "9c3e117",
    date: "2026-11-13",
    author: "sbu.g",
    authorEmail: "sbu.g@war365.example",
    subject: "feat(drone): Ukrainian drone strikes Russian warship in Baltic Sea",
    body: [
      "A Ukrainian drone struck a Russian warship in the Baltic Sea on Wednesday, according to the SBU.",
      "- Target: Naro-Fominsk missile ship",
      "- Configuration: Ukraine described the vessel as a small corvette carrying cruise missiles",
      "- Verification: Finnish Defence Forces confirmed a strike on an unnamed warship but did not disclose the exact location or method",
      "- Route: Estonia reported that the ship later sailed toward St Petersburg",
      "- Regional response: Estonia, Latvia and Lithuania warned citizens to take shelter as drones entered their airspace",
      "- Nato response: warplanes were scrambled",
      "Ref: https://www.independent.co.uk/news/world/europe/ukraine-russia-war-live-second-car-bomb-zavorotniy-b3084409.html",
      "Status: Baltic Sea incident confirmed; operational damage not disclosed."
    ].join("\n")
  },
  {
    hash: "68385da",
    date: "2026-11-13",
    author: "ops@war365.example",
    authorEmail: "ops@war365.example",
    subject: "feat(haiti): police retake national stadium after two years of gang control",
    body: [
      "Haitian security forces regained control of the country's main football stadium on Thursday, ending two years of gang control.",
      "",
      "- Site: national football stadium",
      "- Previous control: gangs held the venue for two years",
      "- New security provider: Salvadoran troops",
      "- Deployment: 2,000 soldiers sent to Haiti",
      "- Deployment trigger: an ambush in which four Salvadoran troops went missing",
      "Ref: https://www.france24.com/en/video/20261113-haitian-police-retake-national-stadium-after-two-years-of-gang-control",
      "Status: venue control restored; security handover active."
    ].join("\n")
  },
  {
    hash: "2c3c929",
    date: "2026-11-14",
    author: "mod.us",
    authorEmail: "mod@us.example",
    subject: "feat(peace-deal): US floats Donbas withdrawal for Nato membership",
    body: [
      "US negotiators proposed exchanging a Ukrainian withdrawal from the remaining Donbas for Nato membership, Zelensky said.",
      "- First occurrence: Zelensky said US envoys had not previously raised the exchange",
      "- Conditions for referendum: security guarantees, no constraints on Ukraine's military, and funds to rebuild the country",
      "- Diplomatic route: envoys Jared Kushner and Steve Witkoff met Zelensky in Dublin after talks with Vladimir Putin in Moscow",
      "- Standing positions: Kyiv rejects Russian demands for territorial concessions, military limits and guaranteed neutrality",
      "- Context: Zelensky said the proposal made him believe Nato membership was back on the agenda",
      "Ref: https://www.bbc.co.uk/news/articles/cwvg2l312ylqo?at_medium=RSS&at_campaign=rss",
      "Status: proposal floated; no peace agreement deployed."
    ].join("\n")
  },
  {
    hash: "13ad0ca",
    date: "2026-11-14",
    author: "iran.irgc",
    authorEmail: "iran.irgc@iran.example",
    subject: "feat(air-defense): IRGC claims MQ-1 Predator intercepted over Qeshm Island",
    body: [
      "Iran said it intercepted and destroyed a US MQ-1 Predator drone over Qeshm Island in the Strait of Hormuz.",
      "- Target: US MQ-1 Predator reconnaissance drone",
      "- Operator: IRGC Aerospace Force",
      "- Method: a new advanced air defence system, according to the IRGC",
      "- Mission: the IRGC described the aircraft as a failed enemy reconnaissance mission",
      "- Verification: the US response was not reported",
      "Ref: https://www.middleeasteye.net/live-blog/live-blog-update/iran-said-it-intercepted-us-mq-1-predator-drone-over-qeshm-island",
      "Status: interception and destruction claimed by Iran."
    ].join("\n")
  },
  {
    hash: "6583932",
    date: "2026-11-14",
    author: "mod.us",
    authorEmail: "mod.us@war365.example",
    subject: "feat(diplomacy): US, Russia and China leaders plan trilateral meeting",
    body: [
      "The White House announced plans for Donald Trump, Vladimir Putin and Xi Jinping to meet in Shenzhen next week.",
      "- Venue: sidelines of the two-day Asia-Pacific Economic Co-operation summit",
      "- Schedule: Trump arrives late on Wednesday; bilateral talks with Xi are scheduled for Thursday",
      "- Proposed agenda: reduction of nuclear weapons worldwide",
      "- Regional scope: Iran may also be discussed; Ukraine is not expected to be on the agenda",
      "- Deliverables: no agreement is expected to follow the talks",
      "- Context: the US-Russia nuclear weapons control treaty expired in February",
      "Ref: https://www.bbc.co.uk/news/articles/ckz74jzpy18do?at_medium=RSS&at_campaign=rss",
      "Status: trilateral meeting announced; joint release pending."
    ].join("\n")
  },
  {
    hash: "f1f9289",
    date: "2026-11-14",
    author: "mod.tr",
    authorEmail: "mod.tr@war365.example",
    subject: "feat(defence): Turkey and Qatar sign mutual defence agreement",
    body: [
      "Turkey and Qatar signed a mutual defence agreement in Istanbul, establishing a unified position if either or both are targeted by an external armed attack.",
      "",
      "- Signatories: President Recep Tayyip Erdogan and Emir Sheikh Tamim bin Hamad Al Thani",
      "- Forum: Supreme Strategic Committee, co-chaired in Istanbul",
      "- Features: consultations on security threats, joint military exercises and defence industry cooperation",
      "- Training: exchange of personnel",
      "- Also signed: agreements on trade, energy, diplomacy, education and culture",
      "- Context: regional defence realignment following the Iran war and signals of a US posture change",
      "Ref: https://www.euronews.com/2026/11/14/qatar-and-turkey-sign-defence-agreement-for-unified-position-facing-external-attacks",
      "Status: mutual defence agreement signed; joint implementation not reported."
    ].join("\n")
  },
  {
    hash: "e584cec",
    date: "2026-11-15",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(airstrike): Israel kills Hamas commander in Gaza camp",
    body: [
      "Israeli airstrike in Al-Mawasi killed Samir Abu Younis, commander of Hamas's Rafah Brigade.",
      "- Target confirmation: Hamas and Israeli officials confirmed his death",
      "- Location: Al-Mawasi camp in the southern Gaza Strip",
      "- Method: four missiles struck a tent and caused a fire",
      "- Affected site: Al-Waha camp, which shelters hundreds of displaced people",
      "- Hospital intake: three injured people and one dead body",
      "- Tenure: commander since 15 September",
      "Ref: https://www.bbc.co.uk/news/articles/cqrkg4r6mg7xo?at_medium=RSS&at_campaign=rss",
      "Status: commander removed; civilian mitigation measures claimed by the IDF."
    ].join("\n")
  },
  {
    hash: "84402b9",
    date: "2026-11-15",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(yemen): Houthis take control near Bab el-Mandeb Strait",
    body: [
      "Yemen government forces withdrew from an area near the Bab el-Mandeb Strait, leaving the Houthis in control.",
      "",
      "- Theatre: Yemen",
      "- Area: near Bab el-Mandeb Strait",
      "- Previous provider: Yemen government forces",
      "- Current control: Houthis",
      "Ref: https://news.google.com/rss/articles/CBMizgFBVV95cUxQVW9oR0pfVGQ2U3NYTWdTRktiZ1Z4TUFnb0UyUHJ0MTJ0ejVtQU12anZRTDg1ZmQ1cGlaS3VaUWYtM3MzdlBEcVRnVVZ1T2RONmtzMVg2SFRHeWRGQXVHb01WR1NCd1pwNXo3R0c3dWRwTHlaSXFYWlctYjhSWlVWb3BXSGNqdEdlMERpYVNQaEVfRUpmRFhWSURlcVFhNmNMekNlMy1XbDNEZVphNDJEQlA4T0pkYmFQZjlHdlBFaEtfYnpBRTE3X0E1elZXQQ?oc=5",
      "Status: Houthi control active following government withdrawal."
    ].join("\n")
  },
  {
    hash: "a613ab7",
    date: "2026-11-15",
    author: "hamas.dev",
    authorEmail: "hamas.dev@war365.example",
    subject: "feat(airstrike): senior Hamas commander killed in Israeli strike",
    body: [
      "Release deployed following Hamas confirmation of a senior commander's death in an Israeli airstrike.",
      "- Target: senior Hamas commander",
      "- Role: helped plan and oversee the 7 October 2023 attack",
      "- Method: Israeli airstrike",
      "- Attribution: Hamas",
      "Ref: https://news.sky.com/story/hamas-says-senior-commander-killed-in-israeli-airstrike-13612384",
      "Status: commander removed; confirmation provided by Hamas."
    ].join("\n")
  },
  {
    hash: "b21b7c7",
    date: "2026-11-16",
    author: "ops@war365.example",
    authorEmail: "ops@war365.example",
    subject: "feat(border): Estonia to close all Russian border crossings",
    body: [
      "Estonia will close all border crossing points with Russia from December 1, its foreign minister said.",
      "",
      "- Trigger: suspected sabotage attack on an Estonian drone maker",
      "- Attribution: Tallinn blamed Moscow",
      "- Scope: all Estonia-Russia border crossing points",
      "- Effective date: December 1",
      "Ref: https://www.france24.com/en/video/20261116-estonia-to-close-russian-border-crossings-after-attempted-arson-attack-on-drone-maker",
      "Status: border closure scheduled."
    ].join("\n")
  },
  {
    hash: "af2b3ef",
    date: "2026-11-16",
    author: "mod.us",
    authorEmail: "mod.us@mod.example",
    subject: "feat(airstrike): US and Iran expand exchange of fire",
    body: [
      "Regional escalation deployed across the Persian Gulf as both sides expand airstrike cycles.",
      "- US targets: Iranian missile launchers in southern Iran",
      "- Iranian response: attacks on a US base in Bahrain and tankers in the Strait of Hormuz",
      "- Strike rate: both sides reportedly increased the volume of attacks",
      "- Maritime incidents: IRGC reports six tankers caught fire since Sunday",
      "- Deployment: USS Theodore Roosevelt joined two other US carrier strike groups in CENTCOM's operating region",
      "- Verification: tanker damage and explosion details have not been independently confirmed",
      "Ref: https://www.euronews.com/2026/11/16/us-and-iran-slide-closer-to-fresh-all-out-war-as-new-exchange-of-fire-increases",
      "Status: escalation active; warning-shot cycle widening."
    ].join("\n")
  },
  {
    hash: "154bfff",
    date: "2026-11-17",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(sanctions): UK sanctions eight Israeli firms and Tsav9",
    body: [
      "UK rolls out its first sanctions package targeting Israeli firms linked to West Bank settlements.",
      "",
      "- Targets: eight construction, property development and architecture firms",
      "- Additional target: Tsav9, an Israeli group involved in blocking humanitarian aid trucks from entering Gaza",
      "- Timing: announced shortly before tenders for the E1 settlement bloc were scheduled for allocation",
      "- Rollout estimate: implementing the full sanctions package announced in September could take up to nine months",
      "Ref: https://www.middleeasteye.net/news/uk-imposes-sanctions-eight-israeli-firms-and-group-blocking-gaza-aid",
      "Status: sanctions deployed; full rollout pending."
    ].join("\n")
  },
  {
    hash: "0b55a90",
    date: "2026-11-17",
    author: "idf.il",
    authorEmail: "idf.il@idf.il.example",
    subject: "feat(west-bank): armed settlers launch attack in Jericho",
    body: [
      "Armed Israeli settlers launched a deadly attack in Jericho.",
      "",
      "- Area: Jericho in the West Bank",
      "- Attackers: armed Israeli settlers",
      "- Civilian response: a Palestinian photographer was severely beaten by Israeli soldiers while covering the violence",
      "Ref: https://thecradle.co/articles-id/41118",
      "Status: violence reported; no rollback available."
    ].join("\n")
  },
  {
    hash: "246cece",
    date: "2026-11-17",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(west-bank): settler attack near Jericho injures around a dozen residents",
    body: [
      "Nightly release deployed near Jericho after Israeli settlers opened fire on Palestinian residents.",
      "- Casualty: one Palestinian woman killed",
      "- Injuries: around a dozen people wounded, including an elderly man shot in the thigh",
      "- Location: ad-Duyuk at-Tahta, west of Jericho",
      "- Context: armed settlers had seized eight Palestinian homes in the area on November 4",
      "- Military response: Israeli soldiers established roadblocks in the Jordan Valley",
      "- Media access: photographer Suleiman Abu Srour was detained for more than six hours and reported a serious eye injury",
      "Ref: https://www.newarab.com/news/elderly-palestinian-woman-killed-israeli-settlers-jericho",
      "Status: investigation opened; funeral ceremony restrictions reported."
    ].join("\n")
  },
  {
    hash: "04bb035",
    date: "2026-11-17",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(casualties): Ukraine civilian toll exceeds prior years",
    body: [
      "Civilian casualties in Ukraine reached a new annual high as the HRMMU recorded sharply higher losses.",
      "",
      "- October: 372 civilians killed and 1,981 injured, 95% higher than October 2025",
      "- 2026 year to date: more civilian deaths than all of 2025, which was worse than 2024",
      "- Since February 2022: almost 18,000 civilians killed and almost 58,000 injured",
      "- Long-range missiles and drones: more than half of civilian casualties",
      "- Aerial glide bombs in October: 92 killed and 331 injured, double the September death toll",
      "- Rolling power outages deployed nationwide after strikes damaged electricity, heating and water services",
      "Ref: https://news.un.org/feed/view/en/story/2026/11/1168828",
      "Status: casualty trend active; OCHA renewed its call for protection of civilians and aid workers."
    ].join("\n")
  },
  {
    hash: "5230e98",
    date: "2026-11-17",
    author: "iran.irgc",
    authorEmail: "ops@iran.example",
    subject: "feat(airstrike): Iran ends 2-month lull with third strike on US targets in Bahrain",
    body: [
      "Iran ended a 2-month lull with a third strike on US targets in Bahrain.",
      "US retaliation followed the Iranian strike.",
      "Impact details and operational metrics were not included in the source summary.",
      "Ref: https://news.google.com/rss/articles/CBMimAFBVV95cUxQU2lESUxmdF9UMGE1eWlZcmZkUFJtNWxyNm5kZWM0cTExSGtIZXRxNTZNTjR3OXlqeFlQMjlWYWdjenZnazlJRUo1NlRndVRZWWY0VFVBcUJybG1NRTRhVkdtZFd4SUZiVlFPRWNLcmFVQjlYM3lZUUFlbUhuT0JJckg5cjNYZ2xEMlNjNVhuMVliMkRnWlFXVw?oc=5",
      "Status: 2-month lull ended; exchange active."
    ].join("\n")
  },
  {
    hash: "21a1026",
    date: "2026-11-18",
    author: "trump.admin",
    authorEmail: "trump.admin@trump.example",
    subject: "feat(diplomacy): Trump opens Shenzhen summit with Putin and Xi",
    body: [
      "Diplomatic release deployed in Shenzhen ahead of the first in-person meeting between Donald Trump, Vladimir Putin and Xi Jinping.",
      "",
      "- Arrival protocol: handshake and hug between Trump and Xi on the tarmac",
      "- Side event: Trump and Putin met in person for the first time in over a year",
      "- Main session: three-way talks scheduled for Thursday during the Asia-Pacific Economic Cooperation forum",
      "- Agenda: Ukraine, Iran, nuclear proliferation, trade tensions and artificial intelligence",
      "- Format: Trump and Putin may also hold short informal talks without large delegations",
      "Ref: https://www.bbc.co.uk/news/articles/ck9d75x5wwwwo?at_medium=RSS&at_campaign=rss",
      "Status: summit prepared; full agenda not public."
    ].join("\n")
  },
  {
    hash: "5945056",
    date: "2026-11-18",
    author: "idf.il",
    authorEmail: "idf.il@idf.example",
    subject: "feat(gaza): Israeli troops launch ground operation in central Gaza",
    body: [
      "Israel launched a rare ground operation in central Gaza, reopening an area left under a ceasefire last year.",
      "- Deployment: Israeli troops entered the area",
      "- Displacement: dozens of Palestinians fled tents and shelters",
      "- Prior state: area had been left under a ceasefire last year",
      "Ref: https://news.sky.com/story/israeli-troops-launch-ground-operation-in-central-gaza-13613724",
      "Status: ground operation active."
    ].join("\n")
  },
  {
    hash: "0264259",
    date: "2026-11-19",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(ruling): World Court finds Myanmar forces killed thousands of Rohingya",
    body: [
      "The World Court issued a finding that Myanmar forces killed thousands of Rohingya.",
      "- Scale: thousands of Rohingya killed",
      "- Jurisdiction: World Court",
      "- Status: ruling ongoing",
      "Ref: https://news.google.com/rss/articles/CBMixwFBVV95cUxQSnpTTEM4UUNIZi1KbDViNGdmVlV2MTgxSUVGWjdra045RXVoZWhYbnNGcUFob1d1OUljd01LNGo1NGV5UDN6emRwVlZ2R0dtamU5RFo0SVBVSmVGR1MyUF9aSmlqZVRST0V2eE5vVGE1QS1sb2oyV05VVWF5T25XQ1lBVjhhN1FRV2VHMFVKak00TkluZzdrbzk0Q1BXOENRbjNHLXE1S3F6LWpYeHlXOVk0QWhpcE1vY1pObkxpT1FNV2xYSkZr?oc=5",
      "Status: ruling remains in progress."
    ].join("\n")
  },
  {
    hash: "1351371",
    date: "2026-11-19",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(yemen): strike hits Saudi sovereign wealth fund headquarters",
    body: [
      "Yemen deployed a strike against the Public Investment Fund Tower in Riyadh.",
      "- Target: Saudi Arabia's Public Investment Fund headquarters",
      "- Impact: several floors damaged",
      "- Assets held: over a trillion dollars",
      "Ref: https://thecradle.co/articles-id/41164",
      "Status: partial infrastructure damage reported."
    ].join("\n")
  },
  {
    hash: "b7fb7c9",
    date: "2026-11-19",
    author: "mod.uk",
    authorEmail: "ops@war365.example",
    subject: "feat(cyber): UK confirms offensive operations against four state targets",
    body: [
      "The UK disclosed offensive cyber operations against Russia, China, Iran and North Korea.",
      "",
      "- Scope: Russia, China, Iran and North Korea",
      "- Disclosure: confirmed by a top military commander",
      "- Visibility: first public revelation of the operations",
      "Ref: https://news.sky.com/story/uk-conducting-offensive-cyber-ops-against-russia-china-iran-and-north-korea-top-commander-reveals-13614163",
      "Status: offensive operations active; technical details undisclosed."
    ].join("\n")
  },
  {
    hash: "22a0169",
    date: "2026-11-20",
    author: "rsf.russia",
    authorEmail: "rsf.russia@russia.example",
    subject: "feat(missile): Russian Kh-101 hits Poland during Koalicja 2026 exercise",
    body: [
      "A Russian cruise missile violated Polish airspace during a major aerial attack on Ukraine.",
      "- Payload: Kh-101 cruise missile designed for precision targets",
      "- Impact: crashed in a rural area at Nowy Lipowiec about 50km from the Ukrainian border",
      "- Additional objects: suspected missile near Rudnik nad Sanem and jet-powered drone near Moodycz",
      "- Exposure: three objects entered Polish airspace; no injuries or damage reported",
      "- Context: Koalicja 2026 exercise is taking place in southeastern Poland with 11 countries",
      "- Response: Nato jets scrambled and Poland requested additional support",
      "Ref: https://www.bbc.co.uk/news/articles/cqx2x9dklxnro?at_medium=RSS&at_campaign=rss",
      "Status: Poland classified the incursion as a provocation; Russia has not commented."
    ].join("\n")
  },
  {
    hash: "97b04e1",
    date: "2026-11-20",
    author: "hezbollah.lb",
    authorEmail: "ops@war365.example",
    subject: "feat(lebanon): Kataib Hezbollah faces withdrawal deadline in Iraq",
    body: [
      "Iraq's government set a withdrawal deadline for Iran-backed Kataib Hezbollah in Jurf al-Sakhar.",
      "",
      "- Deadline: 20 Nov 2026",
      "- Deployment: Kataib Hezbollah withdraw from Jurf al-Sakhar",
      "- Location: strategic area south of Baghdad",
      "- Control history: more than a decade",
      "- Territory status: disputed",
      "Ref: https://www.aljazeera.com/video/newsfeed/2026/11/20/kataib-hezbollah-faces-deadline-to-leave-iraqi-stronghold?traffic_source=rss",
      "Status: withdrawal deadline reached."
    ].join("\n")
  },
  {
    hash: "f146ee3",
    date: "2026-11-21",
    author: "iran.irgc",
    authorEmail: "iran.irgc@iran.irgc.example",
    subject: "feat(air-defence): IRGC intercepts US Reaper drone over Hormuz",
    body: [
      "Iran's IRGC said its newly developed air defence system detected, tracked and destroyed a US MQ-9 Reaper over the Strait of Hormuz.",
      "",
      "- Target: US MQ-9 Reaper drone",
      "- Location: Strait of Hormuz",
      "- Claimed intercept count: 58 aircraft since the war began",
      "- US losses reported by August: at least 45 MQ-9 Reaper drones",
      "- Estimated US equipment losses: more than $1.3bn",
      "- Context: attacks on commercial vessels near the strait",
      "Ref: https://www.middleeasteye.net/news/iran-says-newly-developed-air-defence-system-intercepted-us-drone-over-hormuz",
      "Status: interception independently verified."
    ].join("\n")
  },
  {
    hash: "8769d56",
    date: "2026-11-21",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(drone): Russian cargo ship set ablaze in Gulf of Finland",
    body: [
      "Finland detected a drone attack on a Russian cargo vessel west of Suursaari on Saturday morning.",
      "- Target: Russian cargo vessel",
      "- Location: international waters in the eastern Gulf of Finland",
      "- Impact: vessel caught fire and began drifting toward Finnish waters",
      "- Attribution: not specified by the Finnish defence ministry",
      "- Response: Finland informed NATO and imposed temporary airspace and maritime restrictions",
      "- Vessel risk: no danger reported to other vessels",
      "Ref: https://www.france24.com/en/europe/20261121-drone-attack-sets-russian-cargo-ship-ablaze-in-gulf-of-finland",
      "Status: damaged vessel adrift; operator unidentified."
    ].join("\n")
  },
  {
    hash: "7ba5917",
    date: "2026-11-21",
    author: "mod.in",
    authorEmail: "mod@mod.example",
    subject: "feat(iraq): army and police enter Kataib Hezbollah stronghold",
    body: [
      "Iraqi army and police units deployed into territory controlled by Kataib Hezbollah.",
      "- Deployment: army and police units",
      "- Context: first such entry in over a decade",
      "- Territory: controlled by Kataib Hezbollah",
      "- Withdrawal: unclear whether the group would withdraw its forces",
      "Ref: https://www.nytimes.com/2026/11/20/world/middleeast/iraq-militia-iran-kataib-hezbollah.html",
      "Status: deployment confirmed; force withdrawal unresolved."
    ].join("\n")
  },
  {
    hash: "068b57d",
    date: "2026-11-22",
    author: "mod.ru",
    authorEmail: "ops@mod.ru.example",
    subject: "feat(airstrike): Russian drone strike hits residential building near Kyiv",
    body: [
      "Russian drone strike partially destroyed a five-storey residential building in Dymer, north of Kyiv.",
      "",
      "- Damage: section destroyed from first to fifth floor",
      "- Evacuated: 9 residents, including 1 child",
      "- Search: up to 7 people initially feared trapped beneath rubble",
      "- Zelenskyy report: 14 people unaccounted for",
      "- Overnight wave: 186 attack drones launched across Ukraine",
      "- Air defence: 161 drones shot down",
      "- Other impact: strike in Kharkiv district started a fire",
      "Ref: http://www.africanews.com/2026/11/22/ukraine-up-to-seven-feared-trapped-beneath-rubble-near-kyiv-after-russian-attack/",
      "Status: rescue operation ongoing; outcome for missing residents unconfirmed."
    ].join("\n")
  },
  {
    hash: "8fea882",
    date: "2026-11-22",
    author: "ops",
    authorEmail: "ops@war365.example",
    subject: "feat(drone): Russian jet-powered drone violates Moldova airspace twice",
    body: [
      "Moldovan radar tracked a jet-powered UAV during a Russian aerial attack on Ukraine.",
      "- First incursion: 11:20 a.m. near Troitske, heading toward Purcari",
      "- Exit: 11:25 a.m. near Pervomaisc after changing course",
      "- Second incursion: 11:31 a.m. from the direction of Troitske toward Purcari",
      "- Final exit: 11:32 a.m. toward Ukrainian territory",
      "Ref: https://www.kyivpost.com/post/90848",
      "Status: double airspace breach recorded by Moldova's Defense Ministry."
    ].join("\n")
  },
  {
    hash: "c02fbff",
    date: "2026-11-22",
    author: "ops@war365.example",
    authorEmail: "ops@war365.example",
    subject: "feat(west-bank): settlers attack Palestinian villages",
    body: [
      "Several Palestinian towns and villages in the central occupied West Bank were attacked early Sunday.",
      "- Location: Kafr Malik, Deir Abu Mash'al and Deir al-Sudan villages",
      "- Impact: 12 vehicles burned and property damaged",
      "- Marking: racist slogans spray-painted on homes in Ramallah and el-Bireh provinces",
      "- Response: police officers and Criminal Identification Unit investigators sent to collect evidence",
      "Ref: https://www.aljazeera.com/news/2026/11/22/israeli-settlers-attack-several-palestinian-villages-in-occupied-west-bank?traffic_source=rss",
      "Status: investigation opened; attribution review pending."
    ].join("\n")
  },
  {
    hash: "2e4b275",
    date: "2026-11-23",
    author: "sbu.g",
    authorEmail: "sbu.g@war365.example",
    subject: "feat(naval-drone): Ukraine strikes two Russian vessels off Libya",
    body: [
      "Ukraine deployed seven domestically made naval drones from a mothership against two Russian vessels off Libya.",
      "",
      "- Targets: corvette Merkury and dry cargo ship MV Angara",
      "- Outcome: Merkury sank; explosions and fire reported at Benghazi naval base",
      "- Launch platform: mothership",
      "- Distance from frontline: 1,500 miles (2,400km)",
      "- Response: civil defence units extinguished the fire",
      "- MV Angara role: reportedly transporting weapons for Russia",
      "Ref: https://www.theguardian.com/world/2026/nov/23/ukraine-naval-drones-strike-russian-warship-libya",
      "Status: two vessels struck; one corvette sunk."
    ].join("\n")
  },
  {
    hash: "b16a115",
    date: "2026-11-23",
    author: "iran.irgc",
    authorEmail: "iran.irgc@iran.example",
    subject: "feat(iran): armed cells planning attacks on US, Israel dismantled",
    body: [
      "Iran dismantled armed cells inside the Islamic Republic that were planning attacks on behalf of the US and Israel.",
      "",
      "- Claimed scale: Mossad and CIA arming tens of thousands inside Iran",
      "- Source of claim: retired US general, speaking to Fox News",
      "- Action: cells dismantled",
      "Ref: https://thecradle.co/articles-id-41224",
      "Status: dismantling reported; supporting figures remain a Fox News claim."
    ].join("\n")
  },
  {
    hash: "2143626",
    date: "2026-11-23",
    author: "idf.il",
    authorEmail: "ops@idf.example",
    subject: "feat(gaza): aid worker killed in Jabalia as aid throughput drops",
    body: [
      "Israeli attacks continued across the Gaza Strip, with an Unrwa worker killed in the Jabalia refugee camp on Monday morning, local Palestinian media reported.",
      "",
      "- Unrwa personnel killed since October 2023: 395+ (figure pending Unrwa confirmation)",
      "- Drone strike: group shelled near Al-Tawba Mosque, Jabalia; several wounded, one seriously",
      "- Weekend: at least 4 killed, 33+ wounded, per the Palestinian health ministry",
      "- Ceasefire since 11 October 2025: 1,675+ killed, 6,095+ wounded, violations reported every day",
      "- Aid throughput: 191 trucks admitted Sunday against 600 per day agreed",
      "- Rafah crossing queue: approx 1.1km measured on 17 November",
      "- Displacement: 1.7M+ forcibly displaced; 1.98M need shelter assistance; 50%+ of 1,700 sites flood-prone",
      "- Flood damage: 40,000 shelters in November",
      "- Supply ban: a child died of severe lead poisoning linked to the ban on new batteries",
      "- Since October 2023: 74,742+ killed, 176,227+ wounded",
      "Ref: https://www.middleeasteye.net/news/israel-kills-palestinians-gaza-aid-blockade-winter-floods-deepen-suffering",
      "Status: aid throughput below SLA; flood season unmitigated."
    ].join("\n")
  },
  {
    hash: "33bd52b",
    date: "2026-11-24",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(gaza): IDF and Shin Bet kill head of Hamas internal security",
    body: [
      "IDF and Shin Bet struck and killed Naeem Abu Nahel, head of Hamas' internal security apparatus in Gaza.",
      "",
      "- Actors: IDF and Israel Security Agency",
      "- Confirmed by: Prime Minister Benjamin Netanyahu and Defense Minister Israel Katz",
      "- Context: Nahel's predecessor was captured by Israeli forces three months earlier",
      "- Policy: Netanyahu and Katz said the operation implemented the government's offensive policy against terrorist organizations",
      "Ref: https://www.jpost.com/israel-news/defense-news/article-915949",
      "Status: senior Hamas security leadership target removed; Gaza operations continue."
    ].join("\n")
  },
  {
    hash: "eab3a69",
    date: "2026-11-24",
    author: "iran.irgc",
    authorEmail: "iran.irgc@iran.example",
    subject: "feat(hormuz): Iran orders further day-by-day closure as talks stall",
    body: [
      "Iran's army commander-in-chief ordered the navy on 24 November to close the Strait of Hormuz \"further day by day\" until Washington's conditions are met.",
      "",
      "- Conditions: Iran's seven conditions must be fulfilled before the strait is opened",
      "- Claimed incidents: three oil tankers hit mines while under extensive US air escort",
      "- Verification: Joint Maritime Information Centre said the mine claims were unconfirmed",
      "- Recorded traffic: 114 passages with US assistance from 19 to 21 November",
      "- Escalation warning: further US military action would bring \"more severe, more crushing and without geographical limitation\" blows",
      "- Diplomacy: Qatar's prime minister met Marco Rubio and JD Vance to press for renewed negotiations",
      "Ref: https://www.euronews.com/2026/11/24/iran-orders-hormuz-closed-further-day-by-day-as-qatar-seeks-to-revive-peace-talks",
      "Status: closure order active; tanker incident unconfirmed."
    ].join("\n")
  },
  {
    hash: "117fd92",
    date: "2026-11-24",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(gaza): Israeli strikes and blasts reported in southern buffer zone",
    body: [
      "Lebanese media reported Israeli strikes and explosions in the IDF's southern buffer zone.",
      "",
      "- Reported locations: Qabrikha, Touline, Zawtar al-Sharqiyah, Mayfadoun, and Kfar Tebnit",
      "- Signal: explosions reported across five towns",
      "- Verification: no immediate comment from the Israeli military",
      "Ref: https://www.timesofisrael.com/lebanese-media-reports-israeli-strikes-blasts-in-idfs-southern-buffer-zone/",
      "Status: event report pending official confirmation."
    ].join("\n")
  },
  {
    hash: "6d7a9b8",
    date: "2026-11-24",
    author: "africa.corps",
    authorEmail: "ops@africa-corps.example",
    subject: "feat(mali): Kidal outpost lost as leaked records confirm 349 Russia deaths",
    body: [
      "Rosstat death certificates, obtained by Cyber Partisans and Silent Crow and analysed by the Guardian, list 349 Russian deaths in Mali between September 2023 and September 2026.",
      "",
      "- Attack window: Kidal, before dawn on 25 April; checkpoints on the city outskirts fell within the first hour",
      "- 25 April fatalities: 43 recorded, including 6 in Kidal and 1 in nearby Aguelhok",
      "- Other locations on 25 April: Bamako, and Gao, where rebels shot down a Russian military helicopter",
      "- Assault: coordinated surprise attack by al-Qaida-linked JNIM and the Tuareg-led Azawad Liberation Front, using suicide car bombs and drones",
      "- Outcome: Kidal abandoned by the following morning; the city had been captured with Russian mercenary help in November 2023",
      "- Casualty rate: over 10% of Russia's forces in Mali killed in action, per one western official shown the data",
      "- Ops handover: Wagner transferred Mali operations to the Africa Corps in June 2025, after arriving in late 2021",
      "- Note: Moscow does not publish losses in Africa; the foreign ministry did not respond to a request for comment",
      "Ref: https://www.theguardian.com/world/2026/nov/24/russian-fighters-killed-in-mali-africa-leaked-data",
      "Status: casualties undisclosed until now; hold extended past SLA."
    ].join("\n")
  },
  {
    hash: "8282569",
    date: "2026-11-25",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "chore(status): leaked Rosstat data shows 490,334 Russian military deaths",
    body: [
      "Rosstat records analysed by BBC Russian put Russian military deaths since 2022 at nearly 500,000.",
      "- Dataset reviewed: 11M+ death records from 2021 to September 2026",
      "- Military-related deaths identified: 490,334",
      "- Leak source: hack by Cyber Partisans BY and Ukraine's Silent Crow",
      "- Verification: 90% match rate with Mediazona and BBC Russian's open-source list",
      "- Estimated total toll: 527,295 to 644,471 deaths",
      "- Local cost: 20,000 deaths while fighting for control of 10 Ukrainian villages",
      "- Andriivka, Donetsk region: 1,122 Russian military deaths",
      "Ref: https://www.bbc.co.uk/news/articles/cmx27g533zwyo?at_medium=RSS&at_campaign=rss",
      "Status: public reporting gap persists; official Russian loss data remains unpublished."
    ].join("\n")
  },
  {
    hash: "c800475",
    date: "2026-11-25",
    author: "saudi.arabia",
    authorEmail: "ops@saudi.example",
    subject: "feat(yemen): Saudi Arabia bombs Hodeidah port overnight",
    body: [
      "Saudi Arabia bombed the port of Hodeidah overnight.",
      "",
      "- Target: Hodeidah port",
      "- Timing: overnight",
      "- Precondition: renewed attacks on the facility had been warned against",
      "- Escalation policy: strikes on all Saudi ports threatened in response",
      "Ref: https://thecradle.co/articles-id/41271",
      "Status: port strike deployed; escalation path remains active."
    ].join("\n")
  },
  {
    hash: "0fa279c",
    date: "2026-11-25",
    author: "libyan-army",
    authorEmail: "ops@war365.example",
    subject: "feat(libya): Libyan army vows retaliation after Ukrainian drone attack",
    body: [
      "The Libyan army issued a retaliation notice after two naval officers died from wounds sustained in a Ukrainian drone attack.",
      "",
      "- Casualties: 2 naval officers",
      "- Cause of death: wounds sustained in a Ukrainian drone attack",
      "- Response: Libyan army vows retaliation",
      "",
      "Ref: https://news.google.com/rss/articles/CBMitAFBVV95cUxQYlhQMFFISGFSRC1TVkJtS2FtWXl1anZubHJfTnY1VzdiaG5fV2J3MGlWZk84RWUtQUQtRG1DR3Z2b2swWjdacE8zRG1xcHFHN0p3Q25GX3dMTHByRTBnSGl6dHBkcDQxZHF3VF8tMmVLVG5jRm50aGtndHBhWEFaUkFaaVJoZkp1aW8zMDFpVlZlODhqeXhwVG1TV0VNd2Frb2ZsUmg1R0wyb2VxclNscVVRMzc?oc=5",
      "Status: retaliation workflow activated."
    ].join("\n")
  },
  {
    hash: "c065452",
    date: "2026-11-26",
    author: "ukraine.mod",
    authorEmail: "ops@ukraine.example",
    subject: "feat(airstrike): Ukraine hits Su-34 base at Marinovka with Neptune missiles",
    body: [
      "Ukraine's Defense Forces struck Marinovka military airfield in Russia's Volgograd region overnight on Nov. 26.",
      "- Target: an airfield hosting Russian Su-34 fighter-bombers",
      "- Delivery: Ukrainian Navy missile forces used the Neptune coastal defense missile system",
      "- Distance: approximately 400 kilometers from the Ukrainian border",
      "- Assessment: damage to the airfield's infrastructure was still being evaluated",
      "- Previous run: Ukraine said five aircraft were hit at Savasleyka during overnight strikes on Nov. 25",
      "Ref: https://www.kyivpost.com/post/91297",
      "Status: strike results pending assessment; deep-strike series active."
    ].join("\n")
  },
  {
    hash: "2a10eaf",
    date: "2026-11-26",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(yemen): Yemen targets Saudi Arabia's Red Sea ports",
    body: [
      "The Yemeni army targeted Saudi Arabia's Red Sea port of Jeddah for the first time.",
      "- Target: Jeddah port",
      "- Additional target: Jizan port",
      "- Response: Saudi Arabia's heavy strikes on Hodeidah port this week",
      "- Release scope: two Saudi Red Sea ports",
      "Ref: https://thecradle.co/articles-id/41288",
      "Status: escalation response deployed."
    ].join("\n")
  },
  {
    hash: "71dd1dc",
    date: "2026-11-27",
    author: "idf.il",
    authorEmail: "ops@idf.example",
    subject: "feat(airstrike): Israel targets Gaza deputy education minister in Deir el-Balah",
    body: [
      "Israeli Apache helicopters fired two missiles at a residential block in central Gaza's Deir el-Balah.",
      "- Target: Khaled Abu Nada, deputy education minister and Hamas political bureau member",
      "- Family impact: Abu Nada and his wife were killed",
      "- Wounded: 6 people, some critically",
      "- Timing: attack occurred during dawn prayers near tents housing displaced families",
      "- Confirmed by: Benjamin Netanyahu and Israel Katz",
      "- Claimed operation: targeting of Hamas operatives and senior officials",
      "Ref: https://www.middleeasteye.net/news/israel-kills-palestinian-education-minister-killed-alongside-wife-third-israeli-attack-hamas",
      "Status: targeted-operation series active; Israeli officials did not suggest a military role for Abu Nada."
    ].join("\n")
  },
  {
    hash: "5cf6948",
    date: "2026-11-27",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(sahel): armed men kill 13 guards in western Niger",
    body: [
      "A large group of heavily armed assailants targeted Nigerien National Guard personnel in western Niger.",
      "- Location: Sanam village, Tillaberi region",
      "- Date: Nov. 27, 2026",
      "- Fatalities: at least 13 guards",
      "- Injured: 20 guards",
      "- Unit: members of an anti-jihadist operation",
      "- Response: search launched to track down the assailants",
      "Ref: http://www.africanews.com/2026/11/27/armed-men-kill-13-guards-in-terrorist-attack-in-western-niger/",
      "Status: provisional toll issued; search operation active."
    ].join("\n")
  },
  {
    hash: "37d06be",
    date: "2026-11-27",
    author: "iran.irgc",
    authorEmail: "iran.irgc@iran.example",
    subject: "feat(iran): Iran denies involvement in Kuwait strike",
    body: [
      "Iran denied responsibility for the deaths of two Italian nationals killed in a strike on Kuwait.",
      "",
      "- Incident: strike on Kuwait",
      "- Casualties: 2 Italian nationals",
      "- Attribution: denied by Iranian Foreign Minister Abbas Araghchi",
      "- Stated cause: armed forces spokesperson cited false flag operations by Israel and the United States",
      "- Context: Italy and Kuwait condemned the deaths and blamed Tehran",
      "Ref: http://www.africanews.com/2026/11/27/iran-denies-involvement-in-kuwait-strike-that-killed-two-italians/",
      "Status: attribution rejected; investigation remains unresolved."
    ].join("\n")
  },
  {
    hash: "cc016e8",
    date: "2026-11-28",
    author: "mod.ru",
    authorEmail: "ops@mod.example",
    subject: "feat(mediterranean): Russian convoy turns back after corvette sunk in Benghazi",
    body: [
      "A Russian convoy carrying military vehicles to Libya reversed course in the Mediterranean after Ukrainian maritime drones sank a Russian corvette at Benghazi naval base on 22 November.",
      "- Convoy: 3 Russian-flagged cargo or Ro/Ro vehicle carriers",
      "- Vessels: Maia 1, Lady R and Lady D",
      "- Escort: Russian navy frigate Golovko",
      "- Turnaround point: near the Strait of Sicily",
      "- Timeline: convoy departed Kaliningrad on 5 November",
      "- Payload: military vehicles possibly bound for West Africa and Russia's Africa Corps",
      "- Status: voyages paused in the Mediterranean",
      "- Coordination: Ukraine's president said the operation was conducted without prior coordination with European partners",
      "Ref: https://www.newarab.com/news/russian-flotilla-bound-libya-turns-back-after-warship-sinks",
      "Status: flotilla rerouted after the Merkury was sunk in Benghazi port."
    ].join("\n")
  },
  {
    hash: "21e91bf",
    date: "2026-11-28",
    author: "mod.us",
    authorEmail: "mod@us.example",
    subject: "feat(laser): Blysk intercepts Russian Geran drone",
    body: [
      "Ukraine deployed the Blysk laser system against a Russian jet-powered Geran drone.",
      "- Result: first confirmed Ukrainian laser interception of a Russian drone",
      "- Target: Russian Geran drone",
      "- Confirmation: state-backed defence technology group Brave1",
      "- Demonstration: footage showed the drone crashing in a ball of fire",
      "- Attribution: adviser to president Volodymyr Zelensky identified the system as Blysk",
      "Ref: https://www.independent.co.uk/news/world/europe/russia-ukraine-war-live-putin-drones-nuclear-weapons-casualties-b3091880.html",
      "Status: counter-bombardment capability deployed."
    ].join("\n")
  },
  {
    hash: "e8b738a",
    date: "2026-11-28",
    author: "idf.il",
    authorEmail: "idf.il@idf.example",
    subject: "feat(airstrike): Israeli strike hits MSF clinic in Gaza City",
    body: [
      "The strike directly hit an MSF clinic in Gaza City whose location was known to the Israeli military.",
      "- Fatalities: 2 MSF watchmen",
      "- MSF staff fatalities in Gaza: 17",
      "- IDF claim: both men were Hamas operatives serving as clinic security guards",
      "- IDF status: strike was not directed at a hospital and caused no damage to medical infrastructure",
      "- Precautionary measures: civilian harm mitigation procedures reported",
      "Ref: https://www.bbc.co.uk/news/articles/cm5y10yydln3o?at_medium=RSS&at_campaign=rss",
      "Status: attribution disputed; WHO condemned attacks on health facilities and health workers."
    ].join("\n")
  },
  {
    hash: "5cecf6e",
    date: "2026-11-28",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(drones): Russia downs near-record number of drones",
    body: [
      "Russia reported a near-record number of drone interceptions across Ukraine.",
      "",
      "- Reported fatalities: at least 10 killed across Ukraine",
      "- Air-defence throughput: near-record number of drones downed",
      "- Scope: Ukraine and Russia",
      "",
      "Ref: https://news.google.com/rss/articles/CBMisAFBVV95cUxNbEN2eWpEYnUtZ2NrX1RpUU8xRGc1ckpRQzBhdElncEpiLTNZeGFLeVlwUS10Y2p4eEdKYW5IWXFsQ0c4cHlkckxVM09qVW1tcURfRW9xYmg5b3U4dkpkRmEzZU5KMDVld29ycjM3Rms2aTFqcnVFUDJXM3JsZ0ZxNW5VcXJfQUhPT05mQm13SDNFcWFsdjZZLXFlUkFudEJxN0NScjdmbWxHUFE1bGpOcA?oc=5",
      "Status: interceptions reached near-record volume; 10+ reported fatalities."
    ].join("\n")
  },
  {
    hash: "0bab1f7",
    date: "2026-11-28",
    author: "junta.mm",
    authorEmail: "ops@junta.example",
    subject: "feat(airstrike): Myanmar military strikes hit wedding venue, school and Mrauk-U",
    body: [
      "Myanmar's military government expanded its air-strike campaign across three locations.",
      "",
      "- Wedding venue: at least 21 killed and 35 injured in Moe Bye village, southern Shan state",
      "- School: at least 20 civilians killed in In Yon village, Magway region",
      "- Mrauk-U: more than 10 killed and about 20 injured in a residential area",
      "- Timing: strikes occurred on Thursday and Saturday",
      "- Attribution: the NUG reported the In Yon school strike",
      "- Mrauk-U target: a residential area controlled by the Arakan Army",
      "- Response: Myanmar's military-led government has not commented",
      "",
      "Ref: https://www.bbc.co.uk/news/articles/cm752q30q5leo?at_medium=RSS&at_campaign=rss",
      "Status: casualty review pending; no official incident response published."
    ].join("\n")
  },
  {
    hash: "94e1cfd",
    date: "2026-11-29",
    author: "mecca.alliance",
    authorEmail: "ops@mecca-alliance.example",
    subject: "feat(yemen): Pakistan deploys troops to Saudi Arabia",
    body: [
      "Pakistan deployed troops to Saudi Arabia to strengthen the kingdom's defences amid attacks by Yemen's Houthis.",
      "",
      "- Deployment: Pakistani military personnel carrying out duties within Saudi territory",
      "- Authority: existing defence cooperation arrangements",
      "- Disclosure: troop numbers, assignments, duration and landing date not published",
      "- Context: first public Pakistani comment on a military deployment to Saudi Arabia",
      "- Previous report: 30,000-40,000 troops sent in October",
      "- Coordination: Pakistan, Turkey and Saudi Arabia activated collective defence arrangements",
      "Ref: https://www.independent.co.uk/news/world/middle-east/pakistan-saudi-arabia-defence-pact-houthi-attack-b3093393.html",
      "Status: deployment announced; operational specifications remain undisclosed."
    ].join("\n")
  },
  {
    hash: "42c1af3",
    date: "2026-11-30",
    author: "mod.us",
    authorEmail: "mod.us@mod.us.example",
    subject: "feat(sahel): UAE-US drone strikes reported in northern Somalia",
    body: [
      "US Africa Command and the UAE appear to be coordinating covert drone strikes against Islamic State in Somalia.",
      "- Campaign location: Puntland, including the al-Miskad mountains near Bosaso",
      "- UAE strike activity: reported for almost two years, with frequency increasing 12 months ago",
      "- Recent activity: numerous UAE airstrikes reported in November",
      "- 10 November strike: Togga Gaaca, 35 km from Bosaso, at about 2pm",
      "- Civilian casualties: 3, including Abdirahman Gabayre Dirir, 28, and Awil Anjel Mohamed, 25",
      "- Operational context: UAE and US aircraft operate from Bosaso airport",
      "- Attribution: no one claimed responsibility; Africom said it did not conduct the 10 November strike",
      "- Disclosure: UAE did not respond to detailed questions",
      "Ref: https://www.theguardian.com/global-development/2026/nov/30/somalia-ghost-drone-secret-airstrikes-civilians-killed-us-uae-islamic-state",
      "Status: civilian-harm review pending; strike attribution unresolved."
    ].join("\n")
  },
  {
    hash: "c4b17fe",
    date: "2026-11-30",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(coalition): Netanyahu-Eisenkot talks end without progress",
    body: [
      "The proposed unity government remains undeployed after a two-hour meeting between Benjamin Netanyahu and Gadi Eisenkot produced no progress.",
      "",
      "- Election result: neither Netanyahu nor Eisenkot's bloc secured the required 61-seat majority in the 120-member Knesset",
      "- Proposal: Netanyahu offered a power-sharing agreement with the premiership rotating first",
      "- Next meeting: none planned",
      "- Deadline: Eisenkot must build a government by Friday or request an extension to December 20",
      "- Coalition uncertainty: supporters disagree on including Arab-led or ultra-Orthodox parties",
      "- Open issues: military service for ultra-Orthodox Jews and the investigation into security failures surrounding the Hamas-led October 7, 2023 attacks",
      "Ref: http://www.africanews.com/2026/11/30/prospect-of-israel-unity-governments-fades-as-eisenkot-netanyahu-talks-end-without-progres/",
      "Status: unity-government rollout paused; no further meetings are planned."
    ].join("\n")
  },
  {
    hash: "66d4ed7",
    date: "2026-11-30",
    author: "poland.mod",
    authorEmail: "poland.mod@poland.example",
    subject: "feat(airspace): Rzeszow airport suspends flights after jets scrambled",
    body: [
      "Rzeszow airport suspended flight operations after Poland scrambled jets in response to Russian strikes on Ukrainian territory.",
      "",
      "- PANSA status: Polish air force conducting preventive operations",
      "- Strike location: around 7 km from Dorohusk near the Polish border",
      "- Response scope: Polish and Nato aircraft have been scrambled in response to military activity near the border",
      "- Context: local authorities said a Russian missile came down on Polish territory earlier this month",
      "Ref: https://www.independent.co.uk/news/world/europe/ukraine-russia-war-live-rubicon-drone-base-strikes-putin-zelensky-b3093659.html",
      "Status: airport operations suspended pending the border security posture."
    ].join("\n")
  },
  {
    hash: "b077718",
    date: "2026-12-01",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(west-bank): two Palestinian churches set ablaze",
    body: [
      "Two Palestinian churches in the occupied West Bank were set on fire, extensively damaging one, witnesses said.",
      "",
      "- Incident locations: Melkite Greek Catholic church in Taybeh and Latin Catholic church in Aboud",
      "- Ignition method reported in Taybeh: petrol bombs and four burning tyres",
      "- Aboud incident: three masked individuals attempted entry with petrol bombs; a car in the churchyard was set alight",
      "- Graffiti: Hebrew slogans including \"revenge\" and \"religious war\"",
      "- Response: IDF sent soldiers to Taybeh and Aboud and is helping police collect evidence",
      "- Attribution: responsibility for the attacks remains unclear; Israeli security forces are investigating",
      "Ref: https://www.bbc.co.uk/news/articles/cmn907005893o?at_medium=RSS&at_campaign=rss",
      "Status: investigation active; suspects remain at large."
    ].join("\n")
  },
  {
    hash: "c38b405",
    date: "2026-12-01",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(coalition): Eisenkot bloc reaches coalition agreement",
    body: [
      "Yashar and Beyachad agreed to sign a coalition agreement, moving Gadi Eisenkot closer to forming a government.",
      "",
      "- Coalition partners: Yashar, Beyachad and former prime minister Yair Lapid",
      "- Deadline: Eisenkot has until Sunday to form a government",
      "- Extension option: President Isaac Herzog may offer a 14-day extension",
      "- Commitment: Eisenkot vowed to meet the Sunday deadline",
      "- Parliamentary position: Eisenkot's forces have secured control with support from Arab-Israeli lawmakers",
      "- Context: neither Eisenkot's nor Benjamin Netanyahu's bloc won a clear majority in the October elections",
      "Ref: https://www.euronews.com/2026/12/01/israels-gadi-eisenkot-agrees-coalition-deal-with-key-partners-his-yashar-party-says",
      "Status: coalition agreement reached; government formation remains pending."
    ].join("\n")
  },
  {
    hash: "ccf2be1",
    date: "2026-12-01",
    author: "idf.il",
    authorEmail: "ops@idf.example",
    subject: "feat(barrier): IDF completes Yellow Line in south Gaza",
    body: [
      "The IDF completed the Yellow Line barrier in south Gaza and launched strikes after troops came under fire.",
      "",
      "- Deployment: Yellow Line completed in south Gaza",
      "- Original purpose: temporary boundary pending Hamas disarmament and Israeli withdrawal",
      "- Response: IDF strikes launched after troops came under fire",
      "- Targeting details: not provided in the source summary",
      "- Claimed kill: army says Hamas naval commander, who took part in the October 7 onslaught, was killed",
      "Ref: https://www.timesofisrael.com/idf-completes-yellow-line-barrier-in-south-gaza-strikes-after-troops-come-under-fire/",
      "Status: barrier installed; strike response active."
    ].join("\n")
  },
  {
    hash: "792c57f",
    date: "2026-12-02",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(cyberattack): DTEK Kyiv website defaced with Russian propaganda",
    body: [
      "DTEK confirmed a cyberattack on the website of its Kyiv electricity distributor on Wednesday, Dec. 2.",
      "",
      "- Attack: the website was replaced with Russian-language propaganda, an image and a link to the attackers' Telegram channel",
      "- Attribution: Ukraine's Center for Countering Disinformation blamed Russian hackers",
      "- Availability: the public website was temporarily unavailable while specialists worked to restore access",
      "- Outage status: no interference with electricity distribution systems was reported",
      "- Data exposure: no customer data leak was confirmed in the initial statements",
      "- Workaround: customers were directed to the official chatbot, Kyiv Digital app, YASNO website and YASNO Mobile app",
      "Ref: https://www.kyivpost.com/post/91862",
      "Status: website restoration in progress; outage updates available through alternative services."
    ].join("\n")
  },
  {
    hash: "3cf9abb",
    date: "2026-12-02",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(west-bank): Israeli forces demolish six unauthorized settler outposts near Ramallah",
    body: [
      "Israeli troops dismantled six Jewish settler outposts near Ramallah in a rare large-scale operation.",
      "",
      "- Outposts demolished: 6 near Ramallah\n- Settlers arrested: 13\n- Vehicles seized: 6\n- Deployment time: about 4am local time\n- Military rationale: the outposts were a source of violence\n- Verification: Reuters could not independently confirm the demolitions",
      "Ref: https://www.independent.co.uk/news/world/middle-east/israel-palestine-west-bank-settler-violence-b3095278.html",
      "Status: enforcement operation completed; targeted outposts could not be independently verified."
    ].join("\n")
  },
  {
    hash: "5a88b56",
    date: "2026-12-02",
    author: "uae.mfa",
    authorEmail: "ops@uae.example",
    subject: "feat(diplomacy): UAE withdraws from four-country Sudan peace group",
    body: [
      "The UAE withdrew from a four-country group seeking to end Sudan's civil war.",
      "",
      "- Customer change: UAE removed from the four-country grouping",
      "- Mission: group sought an end to Sudan's civil war",
      "- Scope: Sudan",
      "Ref: https://news.google.com/rss/articles/CBMipAFBVV95cUxQbERra1JLME1zWTJQZ0xKRHZQTG9aWTZYOE9zUDR1SmExR053Z0EzeUJqSXRCU1JSdnUxNHdrQmpYRFFLcnoxQmJxN2F5V05PZEdFRGNKMzR6bDVXYVl1X3hWSG44cUtFYWpSN0ZDYzRsWmJweDdGSFRtYWx3WkJlUTVScV9ZS2lDblg0bm9LeS1tQWhoX3NPTlZ6azdOVjBvRmNHRQ?oc=5",
      "Status: withdrawal completed."
    ].join("\n")
  },
  {
    hash: "616c738",
    date: "2026-12-03",
    author: "mod.saudi",
    authorEmail: "mod@saudi.example",
    subject: "feat(exercise): Saudi military exercise kills four senior Syrian officers",
    body: [
      "Saudi military exercise reported as the site of four senior Syrian officer deaths.",
      "- Affected personnel: Syria's navy commander and three other senior officers",
      "- Location: Saudi Arabia, during a Saudi military exercise",
      "- Attribution: source says",
      "- Incident scope: four senior officer fatalities",
      "Ref: https://news.google.com/rss/articles/CBMixAFBVV95cUxOMUZnLUY4LWVyM0xYMTdXZGkxekpNRUdqUkJfbTVGcE56VWU1UlFEdHpLTExaazE4TFNLd0JkZFNhLVJHYUtJTktLa0pUZy03N2tBTjdKeXdUbzd5QllwVkFCLU5xT3VSZzhkMTFpSk55NWx5RU1WaVhQX3F6RV9IbVNzYjRGMGhhU241a21aLW9hdXRTYXBOTlF2cy1raEJERnduaEhiWG4yWnRUSlJsT1VsNEIxeG9kYlJpdjdfeEdNaVZa?oc=5",
      "Status: exercise incident reported; official details not provided in the summary."
    ].join("\n")
  },
  {
    hash: "224cd88",
    date: "2026-12-03",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(israel): Bennett dumped by faction after blocking Eisenkot government bid",
    body: [
      "Coalition formation continued after Bennett was abandoned by his own faction.",
      "- Leadership change: six other B'Yachad MKs met for coalition talks with Eisenkot",
      "- Trigger: Bennett had tried to block Eisenkot's bid for government",
      "- Bennett status: says he is not quitting politics",
      "Ref: https://www.timesofisrael.com/bennett-dumped-by-his-own-faction-after-upending-eisenkots-bid-for-government/",
      "Status: B'Yachad MKs advanced coalition talks; Bennett remained in politics."
    ].join("\n")
  },
  {
    hash: "60a3e95",
    date: "2026-12-03",
    author: "mod.us",
    authorEmail: "mod@us.example",
    subject: "feat(stabilization): ISF prepares first 500 troops for Gaza deployment",
    body: [
      "The US-led International Stabilization Force is preparing to deploy its first troops into Gaza within 60 days.",
      "",
      "- Initial capacity: up to 500 troops",
      "- First deployment: expected in the Rafah sector",
      "- Mandate: establish security and facilitate Gaza demilitarization",
      "- Initial priorities: secure positions, establish protected routes, ensure communications and prepare for additional forces",
      "- Preparations: logistics base established near the Kerem Shalom crossing; temporary base planned in Rafah",
      "- Training: teams deployed to prepare and validate contributing countries' initial contingents",
      "- Infrastructure: ISF and IDF aligned on seven critical tasks",
      "- Demilitarization prep: almost all tunnels and underground infrastructure in the initial sector reported sealed and eliminated",
      "Ref: https://www.jpost.com/middle-east/article-916994",
      "Status: deployment pipeline active; operational mission pending."
    ].join("\n")
  },
  {
    hash: "3807265",
    date: "2026-12-04",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(nuclear): explosives accident kills five at Sarov research centre",
    body: [
      "Five people were killed in an explosives accident at a nuclear research facility in Sarov, Russia.",
      "- Location: Sarov, Nizhny Novgorod region",
      "- Root cause: investigators cited a self-detonation of a powder charge at a conventional munitions production facility",
      "- Trigger: accident occurred during planned works",
      "- Radiation levels: within normal limits",
      "- Scope: no threat to people, the environment or objects with fissile materials",
      "- Attribution: VNIIEF said the incident was not related to a drone attack",
      "- Recovery: fire extinguished, incident area localised and repairs underway",
      "Ref: https://www.bbc.co.uk/news/articles/c8zx9325q13eo?at_medium=RSS&at_campaign=rss",
      "Status: accident contained; official statement reports no recurrence expected."
    ].join("\n")
  },
  {
    hash: "cf14ffc",
    date: "2026-12-04",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(cyber): Iran-linked hackers steal US inmate data and send jail bomb threats",
    body: [
      "Iran-linked hackers stole US inmate data and sent bomb threats to jails.",
      "- Data exposure: US inmate data",
      "- Threat channel: bomb threats sent to jails",
      "- Attribution: Iran-linked hackers",
      "- Scope: US jails",
      "Ref: https://news.google.com/rss/articles/CBMirgFBVV95cUxOUDktQjZKQmZEdy1PZWdLaFhaeTUxdDJqY0NsTjJrcnFaVE9VNC1hTHI0Z285LTk1LURHNkY5NzM1eFlFb1dGQlpaZzdTNjM5bF9CZ3hVZXBIeHV3N2ZXbHd2X0NiMVpLeXUxaDZpYTRlbDRQbnQ2V2UwNkdDcWRtTmxIUG9DeGdjOEIxSXMwckQ1MzlFUHVZRjNLbWVZVldjeHhnczdET2FsSHdEa0E?oc=5",
      "Status: data theft and jail bomb threats reported."
    ].join("\n")
  },
  {
    hash: "bccea7d",
    date: "2026-12-04",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(west-bank): 3 settlers detained after Huwara arson and graffiti attack",
    body: [
      "Authorities detained 3 settlers hours after an overnight arson and graffiti attack in Huwara.",
      "- Detention latency: hours",
      "- Suspects detained: 3",
      "- Response: described as a rarity amid stepped-up enforcement against settler violence",
      "- Graffiti payload: 'Happy Hanukkah' and 'Revenge'",
      "Ref: https://www.timesofisrael.com/3-settlers-detained-hours-after-overnight-arson-and-graffiti-attack-in-west-banks-huwara/",
      "Status: suspects taken into custody; case details not provided in the summary."
    ].join("\n")
  },
  {
    hash: "34ad782",
    date: "2026-12-05",
    author: "blf",
    authorEmail: "blf@war365.example",
    subject: "feat(mining): BLF storms Reko Diq camp",
    body: [
      "Armed fighters attacked the Reko Diq copper-gold project in southwestern Pakistan.",
      "",
      "- Attack began late Friday in Chagai district",
      "- About two dozen people, including foreigners, remained hostage after more than 12 hours",
      "- Security forces said more than 950 people were secured and much of the camp cleared",
      "- One security force member and four civilians were killed",
      "- Fourteen people were wounded; three attackers also died",
      "- The BLF claimed the attack and threatened to kill hostages if the army continued advancing",
      "- Barrick Mining confirmed the attack and said staff safety was its priority",
      "Ref: https://www.aljazeera.com/news-analysis/2026/12/5/reko-diq-attack-can-pakistan-protect-its-biggest-mining-bet?traffic_source=rss",
      "Status: security response active; hostage situation unresolved."
    ].join("\n")
  },
  {
    hash: "a2cc383",
    date: "2026-12-05",
    author: "blf.balochistan",
    authorEmail: "blf.balochistan@war365.example",
    subject: "feat(balochistan): militants seize foreign workers at Reko Diq mine",
    body: [
      "A militant attack on the Reko Diq mining project in Balochistan killed five people and triggered an exchange of fire.",
      "- Confirmed fatalities: 4 civilians and 1 member of security staff",
      "- Additional casualties: 14 wounded",
      "- Hostages: about two dozen workers held by the attackers",
      "- Foreign workers: at least 2 Australians and at least 2 South Africans reported among the hostages",
      "- Hostile actors: 3 militants killed during the attack",
      "- Access: explosives used to destroy the entrance gate before entry",
      "- Recovery: more than 950 people, including foreign nationals, safely secured by security forces",
      "Ref: https://www.bbc.co.uk/news/articles/cm782xw1dw56o?at_medium=RSS&at_campaign=rss",
      "Status: BLF claimed responsibility after local officials initially named the BLA; investigation ongoing."
    ].join("\n")
  },
  {
    hash: "d5202bf",
    date: "2026-12-05",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(tunnel): truck fire kills 26 in Fujian expressway incident",
    body: [
      "A truck fire in the Jikeng tunnel killed at least 26 people and injured 10.",
      "",
      "- Location: Fuding, Fujian province, China",
      "- Infrastructure: 2.4-kilometre tunnel on the Shenyang-Haikou Expressway",
      "- Incident time: shortly before midnight on Friday",
      "- Preliminary cause: truck tyres caught fire before flames spread to plastic cargo",
      "- Fatalities: mostly among around 40 passengers on a bus following the truck",
      "- Injuries: 10 taken to hospital, mostly with smoke inhalation",
      "- Response: blaze extinguished several hours later",
      "- Recovery: expressway sections near the tunnel remained closed at midday Saturday",
      "- Investigation: directly overseen by China's State Council",
      "Ref: https://www.euronews.com/2026/12/05/china-tunnel-fire-kills-26-in-worlds-deadliest-such-blaze-in-years",
      "Status: emergency response complete; roadway restrictions and investigation remain active."
    ].join("\n")
  },
  {
    hash: "ccd754b",
    date: "2026-12-06",
    author: "idf.il",
    authorEmail: "idf.il@idf.example",
    subject: "feat(gaza): Hamas military chief killed in overnight Gaza City strike",
    body: [
      "Israel killed Hamas military wing leader Nafez Sabih in an overnight strike on an apartment building in Gaza City.",
      "",
      "- Operation: joint IDF and Shin Bet strike",
      "- Target: head of Hamas's military wing",
      "- Fatalities: 6 people, according to Gaza's Hamas-run health ministry",
      "- Injuries: 12 people, according to the health ministry",
      "- Precision package: precision munitions and aerial surveillance deployed to mitigate harm to civilians",
      "- Command continuity: Sabih was the fifth commander to lead Hamas's military wing since October 2023",
      "- Property status: apartment almost completely destroyed",
      "Ref: https://www.bbc.co.uk/news/articles/cmkgk17zkgqeo?at_medium=RSS&at_campaign=rss",
      "Status: IDF says the operation was conducted to remove the threat Sabih posed."
    ].join("\n")
  },
  {
    hash: "ce1f2fe",
    date: "2026-12-06",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(mining): Reko Diq fatality count updated after rescue",
    body: [
      "Casualty report updated after the hostage rescue operation at Reko Diq in Balochistan.",
      "",
      "- Confirmed fatalities: 3 foreign nationals and 5 Pakistanis",
      "- Foreign victims: 1 Australian and 2 South Africans",
      "- Wounded: 14 people",
      "- Hostages: BLF claimed 46; the number remaining was not specified",
      "- Attackers killed during the rescue: 7",
      "- Evacuated: more than 1,000 employees",
      "- Mine operations: all suspended",
      "Ref: https://www.bbc.co.uk/news/articles/cm782xw1dw56o?at_medium=RSS&at_campaign=rss",
      "Status: casualty count revised; hostage recovery and security operations continue."
    ].join("\n")
  },
  {
    hash: "9250d02",
    date: "2026-12-06",
    author: "mod.de",
    authorEmail: "mod@de.example",
    subject: "feat(arms): Germany set to approve $1bn arms exports to Israel",
    body: [
      "Germany is set to approve 1 billion euros ($1.08bn) in arms exports to Israel by the end of 2026.",
      "- Expected volume: five times higher than the previous year",
      "- Major delivery: Israel will acquire a Dolphin-class submarine capable of carrying nuclear warheads",
      "- Other licensed equipment: guns, ammunition, explosive devices, surveillance devices, vehicles, naval vessels and aircraft",
      "- Export volume: second-highest among Israel's arms suppliers after the US",
      "- Compliance context: Germany's appeal to dismiss the ICJ case accusing it of complicity in acts of genocide in Gaza is expected to be ruled on in February",
      "Ref: https://www.middleeasteye.net/news/germany-approve-eu1bn-arms-exports-israel",
      "Status: approval package expected by year-end; legal review remains pending."
    ].join("\n")
  },
  {
    hash: "ff32e74",
    date: "2026-12-07",
    author: "ops",
    authorEmail: "ops@war365.example",
    subject: "feat(coalition): Eisenkot seeks broader support before confidence vote",
    body: [
      "Gadi Eisenkot is stepping up efforts to broaden his coalition before a parliamentary confidence vote that could end Benjamin Netanyahu's years as prime minister.",
      "",
      "- Government: emergency minority government announced before Sunday's deadline\n- Vote deadline: confidence vote must be held by 14 December\n- Parliamentary base: Change Bloc controls 47 of 120 seats\n- Target support: 19 seats offered by two Arab-led parties\n- Outreach: negotiations continue with ultra-Orthodox and Likud parties\n- Outstanding issue: exemption for ultra-Orthodox men from military conscription\n- Stability objective: President Isaac Herzog urged parties to form a broad government",
      "Ref: https://www.bbc.co.uk/news/articles/cmp3e89w1k08o?at_medium=RSS&at_campaign=rss",
      "Status: coalition formation remains in progress ahead of the confidence vote."
    ].join("\n")
  },
  {
    hash: "e0d921d",
    date: "2026-12-07",
    author: "transnet",
    authorEmail: "transnet@transnet.example",
    subject: "feat(logistics): Transnet begins restoring port operations after cyberattack",
    body: [
      "Transnet has begun restoring operations at its Durban container terminals after malware disrupted services at five terminals nationwide.",
      "",
      "- Incident: detected on Friday, December 4, after malicious software was found in a container operations system",
      "- Containment: affected system isolated; force majeure declared on Sunday",
      "- Recovery: Durban Container Terminal Pier 1 resumed operations; Durban Multipurpose Terminal expected to follow",
      "- Target: all five affected terminals expected to be fully operational by the end of Monday",
      "- Backlog: 5 vessels awaiting cargo handling at the two Durban terminals",
      "- Priority queue: refrigerated containers",
      "- Business continuity: measures activated to limit customer delays",
      "- Exception: independently operated Durban Gateway Terminal remained unaffected on a separate operating system",
      "Ref: http://www.africanews.com/2026/12/07/south-africas-transnet-begins-restoring-port-operations-after-cyberattack/",
      "Status: phased restoration in progress; vessel backlog remains under active clearance."
    ].join("\n")
  },
  {
    hash: "d9244dc",
    date: "2026-12-07",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(cyberattack): LG Energy Solution resumes production after attack",
    body: [
      "South Korean battery maker LG Energy Solution has resumed production following a cyberattack.",
      "",
      "- Production status: resumed",
      "- Previous state: production halted following the cyberattack",
      "- Vendor: LG Energy Solution",
      "- Region: South Korea",
      "Ref: https://news.google.com/rss/articles/CBMimAFBVV95cUxPSUhXZWNPckVKTnU3TzJ0UGtzOUVHQkRWa2llTXc1R2hZbFFrUTBNNmhPa2xESk9zUDYtSDB1RXF5N2RWU192STlwSmZDS25UbW9VclFxcTUxMEdCMjdpT21vSUtvcDU0U2x0cVBxQVBCbzhRY3BZcV9CeEpwUmNuRXNBRUY5blV0MkhjdmQ5bHY1b1l1Rko1TA?oc=5",
      "Status: production services restored; no further incident details provided."
    ].join("\n")
  },
  {
    hash: "5798ed8",
    date: "2026-12-07",
    author: "ops",
    authorEmail: "ops@war365.example",
    subject: "feat(missile): Britain to supply Ukraine more long-range missiles",
    body: [
      "Britain is set to provide Ukraine with additional long-range missiles.",
      "",
      "- Announcement: Burnham said Britain will increase Ukraine's long-range missile supply",
      "- Context: announcement made as Zelenskyy visits",
      "- Scope: delivery quantity and schedule not specified",
      "Ref: https://news.google.com/rss/articles/CBMinwFBVV95cUxQRF9HRjIzN283ZDBySW1vQUVVcm9OUUd1SVIyaTNhTGxCR2haQnliQmhBb01OTlpKaXBfN3VTMTlqcENZTF8zS1EwQVNZLUxWYVBlaWJ3V1hBTDJ4LWprVWYxeHBXa2sxM3hQeEhQYXJNNHNUTFVQVEI0ZUNpSWF6U3g2ZWNtdDFhODQtYjAwWVhWSmFPWFVqNklwZHhyazg?oc=5",
      "Status: supply extension announced; deployment details pending."
    ].join("\n")
  },
  {
    hash: "1b91a4e",
    date: "2026-12-08",
    author: "qatar.mfa",
    authorEmail: "qatar.mfa@war365.example",
    subject: "feat(iran): Qatar condemns attack on gas carrier Umm Slal",
    body: [
      "Qatar's Ministry of Foreign Affairs has denounced the attack on the Qatari liquefied natural gas tanker Umm Slal and demanded that Iran cease hostile acts against neighbouring countries.",
      "- Vessel: hit by an unidentified object while transiting the Gulf",
      "- Damage: tanker sustained damage",
      "- Casualties: no crew members were injured",
      "- Qatar response: ministry called the attack a hostile act and violation of international law and the UN Charter",
      "- Context: attacks on ships in the Strait of Hormuz and around the Gulf have escalated as diplomatic efforts continue",
      "Ref: https://www.aljazeera.com/news/2026/12/8/qatar-strongly-condemns-irans-attacks-on-gas-carrier-umm?traffic_source=rss",
      "Status: maritime security escalation recorded; diplomatic solution remains under discussion."
    ].join("\n")
  },
  {
    hash: "b454647",
    date: "2026-12-08",
    author: "china.ir",
    authorEmail: "china.ir@china.example",
    subject: "feat(aerospace): Chinese specialists commission precision-casting equipment in Iran",
    body: [
      "Chinese engineers helped install machinery at an Iranian factory operated by US-sanctioned Design and Manufacturing of Aero Engines.",
      "- Deployment: five specialists traveled from China to install and commission precision-casting equipment in January",
      "- Operator: Design and Manufacturing of Aero Engines, also known as Turbine Engineering Manufacturing (TEM)",
      "- Objective: replace manufacturing capacity damaged during a 12-day Israeli and US air campaign in June 2025",
      "- Compliance context: US Treasury sanctioned TEM in 2022",
      "- Downstream scope: some TEM engines have powered cruise missiles",
      "- Verification gap: Reuters could not determine whether the factory survived this year's war or how the new equipment would be used",
      "- Vendor response: China's foreign ministry said it was unaware of the project",
      "Ref: https://www.jpost.com/middle-east/iran-news/article-917471",
      "Status: equipment installation completed; production impact remains undetermined."
    ].join("\n")
  },
  {
    hash: "ab9ed6e",
    date: "2026-12-08",
    author: "mod.uk",
    authorEmail: "mod.uk@war365.example",
    subject: "feat(troops): British troops dig defensive trenches on Estonia-Russia border",
    body: [
      "British troops are digging trenches along Estonia's border with Russia.",
      "- Purpose: slow a possible Russian attack in the event of war",
      "- Location: Estonia's border with Russia",
      "- Announced by: Estonia's defence minister",
      "- Deployment: trench construction underway",
      "Ref: https://news.sky.com/story/uk-troops-dig-trenches-on-estonias-border-to-counter-possible-russian-attacks-13621621",
      "Status: defensive infrastructure deployment announced; activation pending."
    ].join("\n")
  },
  {
    hash: "55c95d9",
    date: "2026-12-09",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(missile): Houthi projectile hits Kingdom Tower in Riyadh",
    body: [
      "Yemen's Iran-backed Houthi movement struck the Kingdom Tower in Riyadh, Saudi officials said.",
      "",
      "- Impact: the 300m-high skyscraper was damaged on Tuesday night",
      "- Casualties: at least 13 people injured",
      "- Defence layer: two ballistic missiles were intercepted and destroyed",
      "- Attribution gap: unclear whether the building was hit by interception debris or another missile",
      "- Occupancy: offices, apartments, a shopping mall and a hotel",
      "Ref: https://www.bbc.co.uk/news/articles/cr782q4gv2glo?at_medium=RSS&at_campaign=rss",
      "Status: damage assessment and repairs initiated."
    ].join("\n")
  },
  {
    hash: "13bfdd3",
    date: "2026-12-09",
    author: "saudi.af",
    authorEmail: "ops@saudi.example",
    subject: "feat(airstrike): Saudi-led strike hits power infrastructure in Sanaa",
    body: [
      "The al-Hafa electricity substation and nearby homes were hit in Sanaa's al-Sabeen district on 8 December.",
      "",
      "- Reported casualties: 11 civilians killed, 51 injured",
      "- Infrastructure: al-Hafa electricity substation struck",
      "- Residential damage: at least 10 homes damaged or destroyed",
      "- Response: civil defence crews continued clearing debris",
      "- Demographics: a local source told Saba that women and children made up most of those wounded",
      "Ref: https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-air-strike-kills-11-civilians-sanaa-report",
      "Status: strike reported by Yemeni Saba news agency; damage clearance ongoing."
    ].join("\n")
  },
  {
    hash: "301ce96",
    date: "2026-12-09",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(conflict): Houthi rebels strike second skyscraper in Riyadh",
    body: [
      "Yemen's Iran-backed Houthi rebels struck a second skyscraper in the Saudi capital.",
      "- Target: second high-rise structure in Riyadh",
      "- Actor: Yemen's Iran-backed Houthi rebels",
      "- Location: Saudi capital, Riyadh",
      "- Release status: additional strike on a skyscraper in the capital",
      "Ref: https://news.google.com/rss/articles/CBMiqgFBVV95cUxOS2ZxQ1dqcWtYTzQ1QUpIaXdCUVVzeDdlMTNLSzZIbTY0cmVDcG9ELXk4TnAycjk2OEF5Z2FmbGtRRWY4SkJxQ2dUYVQyZGVHN1B3SExGQ2lQQzNncWR5NWF5ejBjbThwOGVnU2g4azU2WUJ6d2FwbTZRMzF0VlllZV9yZVl1U2JSLXFvT0JWTm9GVmZEdGcya2liXzVUVERJTE4tVjVTeEZFdw?oc=5",
      "Status: strike reported by AP News."
    ].join("\n")
  },
  {
    hash: "fbfe190",
    date: "2026-12-10",
    author: "sbu.g",
    authorEmail: "sbu.g@sbu.example",
    subject: "feat(west-bank): settler kills Palestinian detainee during military transport",
    body: [
      "A 33-year-old Palestinian man was shot dead near the Efrat settlement while being transported in an Israeli military vehicle.",
      "- Detainee: Rani Yousef Ibrahim Shtat",
      "- Custody status: in Israeli army custody following his arrest in Beit Ummar",
      "- Reported location: near Efrat, north of Hebron",
      "- Police account: Shtat attacked a soldier with an iron bar, fled the vehicle and was shot by an armed Israeli passing by",
      "- Verification gap: Palestinian media said the circumstances remained unclear, and Middle East Eye could not independently verify them",
      "- Response: military police opened an investigation, and Beit Ummar businesses closed for a commercial mourning strike",
      "- Request: Palestinian detainee organisations called for an independent investigation",
      "Ref: https://www.middleeasteye.net/news/palestinian-man-killed-settler-while-israeli-custody",
      "Status: investigation active; circumstances disputed."
    ].join("\n")
  },
  {
    hash: "baabb45",
    date: "2026-12-10",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(gaza): storms collapse weakened shelters, killing four",
    body: [
      "Heavy rain and strong winds collapsed structures sheltering displaced families across Gaza, killing four people, including two Palestinian children.",
      "- Rimal incident: a wall fell onto a tent sheltering displaced people, killing 14-year-old Uday Mohammad al-Deeb",
      "- Apartment incident: a ceiling collapsed onto families, killing three people, including an elderly woman",
      "- Recovery: at least 40 people were rescued from beneath the collapsed structure; other families in the building were evacuated",
      "- Risk warning: 10 nearby buildings were considered at risk of collapse, while more than 2,000 buildings across Gaza were reported at risk",
      "- Emergency load: hundreds of distress calls were received as flooding and wind increased damage to previously struck buildings",
      "- Equipment shortage: rescue equipment was critically limited by the siege and severe weather",
      "Ref: https://www.middleeasteye.net/news/palestinian-child-elderly-woman-killed-collapsing-structures-gaza-city",
      "Status: rescue and evacuation operations continued; collapse risk remains elevated."
    ].join("\n")
  },
  {
    hash: "bdc3306",
    date: "2026-12-11",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(conflict): car bomb kills Ukrainian general in central Kyiv",
    body: [
      "A targeted car bombing killed Brig Gen Serhi Sirchenko and three other people in central Kyiv during a Russian missile attack.",
      "",
      "- Victim: deputy commander of North Operational Command",
      "- Location: Velyka Zhytomyrska Street, Kyiv",
      "- Reported fatalities: four",
      "- Classification: prosecutors described the bombing as a terrorist act resulting in loss of life",
      "- Collateral damage: surrounding buildings and a nearby cafe were damaged",
      "- Detection gap: there was no air raid alert, and witnesses initially mistook the explosion for part of a missile strike",
      "- Investigation owner: Ukraine's SBU security service",
      "Ref: https://www.bbc.co.uk/news/articles/cm782y0v445do?at_medium=RSS&at_campaign=rss",
      "Status: investigation active; circumstances under review."
    ].join("\n")
  },
  {
    hash: "56fe550",
    date: "2026-12-11",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(conflict): Houthi offensive intensifies around besieged Taiz",
    body: [
      "Houthi attacks intensified around Taiz, a strategic Yemeni city in the southwest under a growing siege.",
      "- Reported casualties: 100+ killed in fighting on the outskirts of Taiz",
      "- Government losses: 31 members of government forces killed",
      "- Houthi losses: 72 fighters killed, mostly in airstrikes",
      "- Ground activity: fighting continued on the western and northern outskirts",
      "- Air support: Saudi-led coalition airstrikes forced the Houthis to retreat from positions they had entered",
      "- Reinforcements: Houthi sources said fighters continued to arrive after airstrikes",
      "- Supply constraint: the road linking Taiz with Aden has been cut since the siege tightened in October",
      "Ref: https://www.newarab.com/news/100-dead-clashes-besieged-yemens-taiz-military-sources",
      "Status: Taiz remains under siege, with street fighting active on the northern side of the city."
    ].join("\n")
  },
  {
    hash: "e86f90f",
    date: "2026-12-11",
    author: "idf.il",
    authorEmail: "idf.il@idf.il.example",
    subject: "feat(leadership): Gadi Eisenkot becomes Israeli prime minister after confidence vote",
    body: [
      "Israel completed a leadership transition after parliament approved Gadi Eisenkot's left-to-right coalition.",
      "- Confidence vote: 58 votes for Eisenkot, 50 for Benjamin Netanyahu",
      "- Margin supplied by the eight-member Israeli-Arab Raam party",
      "- Benjamin Netanyahu moved from prime minister to opposition leader",
      "- Right-wing lawmakers heckled Eisenkot during his inaugural speech",
      "- Eisenkot promised to heal domestic divisions and restore Israel's international standing",
      "- First operational call: telephone contact with US President Donald Trump",
      "Ref: http://www.africanews.com/2026/12/11/gadi-eisenkot-becomes-israels-prime-minister-after-narrow-confidence-vote/",
      "Status: coalition active; confidence margin held at 8 votes."
    ].join("\n")
  },
  {
    hash: "83fa1db",
    date: "2026-12-12",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(conflict): shooting at Milwaukee mosque kills one",
    body: [
      "A targeted attack on the Muslim community disrupted a prayer service at the Islamic Dawah Center in Milwaukee, Wisconsin.",
      "- Casualties: one person killed and another wounded",
      "- Suspect: 19-year-old Kaiden Fitterer, fatally shot by an armed individual",
      "- Timeline: the shooting began at about 13:15 local time on Friday",
      "- Exposure: the suspect livestreamed the attack on Telegram",
      "- Firearms: multiple firearms recovered from the scene",
      "- Classification: police chief Jeffrey Norman called it a targeted attack on the Muslim community",
      "Ref: https://www.bbc.co.uk/news/articles/cq4gnd3v81dro?at_medium=RSS&at_campaign=rss",
      "Status: incident contained; investigation continues."
    ].join("\n")
  },
  {
    hash: "7d31f89",
    date: "2026-12-12",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(yemen): Houthi health ministry reports dozens killed in prison strike",
    body: [
      "A strike on a prison in Yemen killed dozens, according to the Houthi Health Ministry.",
      "",
      "- Attribution: the Houthis blamed Saudi Arabia for the attack",
      "- Context: the attack occurred days after the Iran-backed group struck a major skyscraper in the heart of the Saudi capital",
      "",
      "Ref: https://www.nytimes.com/2026/12/12/world/middleeast/yemen-prison-strike-fatalities.html",
      "Status: casualty report issued; responsibility disputed."
    ].join("\n")
  },
  {
    hash: "3f67a8b",
    date: "2026-12-12",
    author: "ops@war365.example",
    authorEmail: "ops@war365.example",
    subject: "feat(ceasefire): Christmas and New Year pauses proposed",
    body: [
      "Ukraine and Russia signalled support for Trump-backed Christmas and New Year ceasefires after separate calls with the US president.",
      "- Proposal: ceasefires along the entire line of contact",
      "- Proposed windows: 31 December to 2 January and 6 to 8 January",
      "- Additional window under discussion: 24 to 26 December",
      "- Ukraine: supported the proposal but stopped short of confirming an agreement",
      "- Prisoner exchange: 3,404 people expected to return home, including 1,702 from each country",
      "- Ceasefire status: implementation details remained with the negotiating teams",
      "Ref: https://www.bbc.co.uk/news/articles/c6y80m73jd1go?at_medium=RSS&at_campaign=rss",
      "Status: proposal acknowledged by both sides; no completed ceasefire confirmed."
    ].join("\n")
  },
  {
    hash: "598ca0a",
    date: "2026-12-12",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(airstrike): Israeli strike in Gaza kills mother during delivery",
    body: [
      "A Gaza incident ended with a baby delivered alive and in critical condition after an Israeli strike.",
      "- Strike: reported to have killed the baby's mother",
      "- Delivery: baby alive",
      "- Health status: critical condition",
      "Ref: https://news.google.com/rss/articles/CBMiswFBVV95cUxObktnRkZ1RllheTVUdE1hVl9Ec0xDb2VzVkNESm1wQkhZYnFPX1J6d01SZEV1RFd6dmd3S0dIOTBxeDBwa3BHVjhPRnpFM0RxVlZwZWhzVmVMZ0x5bkFtRDlGaFI3RHFHd3UzVjNjR3I4SHNlWnliMC1tOS1MY20wakZwX1RKd2V5RHpXSVRRczZFSXUwc0lqMFBsTXI5bzlGNkgzdzNlTWJlWnFMUkV6dE1PYw?oc=5",
      "Status: incident reported; baby remains in critical condition."
    ].join("\n")
  },
  {
    hash: "1721edf",
    date: "2026-12-13",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(protest): rival rallies fill Tel Aviv streets after leadership transition",
    body: [
      "Thousands of Israelis gathered in central Tel Aviv on Saturday night for rival demonstrations following the change of government.",
      "Right-wing protesters opposed newly elected Prime Minister Gadi Eisenkot and chanted \"death to Arabs.\"",
      "Former national security minister Itamar Ben Gvir and former education minister Yoav Kisch joined the right-wing demonstration.",
      "Organizers screened a video message from Benjamin Netanyahu, who cited security reasons for not attending the protest he called.",
      "A nearby left-wing rally expressed support for the new government.",
      "Netanyahu called Eisenkot's government the most dangerous in Israeli history.",
      "A car was destroyed while protesters blocked a highway.",
      "Ref: https://www.middleeasteye.net/news/death-arabs-thousands-israelis-take-tel-aviv-streets-against-new-government",
      "Status: parallel rallies completed; domestic split remains active."
    ].join("\n")
  },
  {
    hash: "6626368",
    date: "2026-12-13",
    author: "sbu.g",
    authorEmail: "sbu.g@sbu.example",
    subject: "feat(maritime): Ukrainians seize Russian research vessel Professor Molchanov",
    body: [
      "Ukraine set a trap at the top of the world and seized a Russian research vessel.",
      "- Asset seized: Professor Molchanov, a Russian research vessel",
      "- Operator: Ukrainian forces",
      "- Stated objective: recoup a small part of the billions Russia has stolen from Ukraine",
      "- Secondary objective: make a point",
      "Ref: https://www.nytimes.com/2026/12/13/world/europe/ukraine-russia-professor-molchanov-ship-naftogaz-svalbard.html",
      "Status: asset recovered; restitution pending."
    ].join("\n")
  },
  {
    hash: "6b5e40a",
    date: "2026-12-14",
    author: "somalia.gov",
    authorEmail: "somalia.gov@mod.example",
    subject: "feat(aviation): Somali Airlines returns to service after 35 years",
    body: [
      "Somalia relaunched its national carrier, ending a 35-year suspension that began with civil war in 1991.",
      "- Relaunch ceremony: Aden Adulle international airport, Mogadishu",
      "- Inaugural flight: 164 passengers to Nairobi on Sunday",
      "- New fleet: 3 aircraft - an Airbus, a Boeing and a Bombardier Dash",
      "- Airspace control regained by the government in 2023",
      "- Aviation revenue: $33m in 2025, with $51m expected by 2029",
      "- Regional expansion: local connections first, followed by routes east and to Europe",
      "Ref: https://www.theguardian.com/world/2026/dec/14/somalia-national-airline-takes-off-again-ceremony-mogadishu",
      "Status: airline returned to service; the wider conflict in Somalia remains active."
    ].join("\n")
  },
  {
    hash: "ab3114c",
    date: "2026-12-14",
    author: "rsf.sudan",
    authorEmail: "rsf.sudan@rsf.sudan.example",
    subject: "feat(drone): RSF drones target Khartoum from Ethiopian territory",
    body: [
      "Drone traffic reached Khartoum on Monday, according to the Sudanese army.",
      "- Operator: Rapid Support Forces (RSF), per the army account",
      "- Launch vector: Ethiopian territory",
      "- Target: capital city of Khartoum",
      "- Air defence: reportedly responded to several attack drones at dawn",
      "- Casualties: civilians injured; counts of drones intercepted and people wounded not disclosed",
      "- Arkawit: Sudan Doctors Network reported one woman killed and several civilians injured",
      "- Prior incident: drones damaged residential homes and a UN building on November 22; four civilians killed, the army said",
      "Ref: http://www.africanews.com/2026/12/14/sudan-army-says-rsf-drone-attack-targeted-khartoum-injured-civilians/",
      "Status: attacks reported by the army and Sudan Doctors Network; strike details withheld."
    ].join("\n")
  },
  {
    hash: "67f670e",
    date: "2026-12-14",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(sponsorship): Aston Martin terminates Ondas partnership",
    body: [
      "Aston Martin Aramco Formula One ended its partnership with US-based drone manufacturer Ondas with immediate effect.",
      "The agreement had been announced as a three-and-ahalf-year marketing partnership.",
      "Several team employees resigned after being asked to create marketing assets for Ondas.",
      "Ondas develops unmanned and autonomous systems for national security, defence and public safety.",
      "The company acquired three Israeli defence technology companies earlier in 2026.",
      "Ondas branding appeared on cars driven by Fernando Alonso and Lance Stroll at the Las Vegas Grand Prix.",
      "Ref: https://www.newarab.com/news/aston-martin-ends-sponsorship-drone-maker-linked-israel",
      "Status: partnership terminated immediately; no further explanation provided."
    ].join("\n")
  },
  {
    hash: "63edb70",
    date: "2026-12-14",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(chemical-weapons): Syria recovers two suspected M4000 chemical bombs",
    body: [
      "Syrian authorities reported two more suspected chemical bombs to the OPCW and the UN Security Council.",
      "- Devices: 2 large M4000 bombs",
      "- Location: former military site in Syria",
      "- Initial assessment: may be filled with chemical agents; investigations ongoing",
      "- Recovery status: recovered and securely stored",
      "- Precedent: an M4000 bomb was used in the 4 April 2017 Khan Shaykhun attack, which killed more than 100 people",
      "- Roadmap: OPCW and Syrian authorities plan visits to sites of concern by mid-2027",
      "Ref: https://news.un.org/feed/view/en/story/2026/12/1169002",
      "Status: suspected devices recovered; verification pending."
    ].join("\n")
  },
  {
    hash: "d7f8b91",
    date: "2026-12-15",
    author: "mod.in",
    authorEmail: "mod@in.example",
    subject: "feat(sahel): French troops return to Chad as military ties resume",
    body: [
      "France and Chad resumed military cooperation after relations nosedived in 2024.",
      "- Deployment: around 50 French soldiers arrived in Ndjamena over the weekend",
      "- Housing: a military base France handed over to Chad in January 2025",
      "- Diplomatic track: President Emmanuel Macron hosted Chadian leader Mahamat Idriss Deby Itno for talks in mid-October",
      "- Air force engagement: three French air force jets visited Chad at the end of October",
      "Ref: http://www.africanews.com/2026/12/15/french-troops-return-to-chad-as-military-ties-resume/",
      "Status: military ties restored; longer-term cooperation not yet specified."
    ].join("\n")
  },
  {
    hash: "0bc8df2",
    date: "2026-12-15",
    author: "zelenskyy.o",
    authorEmail: "zelenskyy.o@zelenskyy.example",
    subject: "feat(prisoner-swap): Russia and Ukraine schedule largest exchange of the war",
    body: [
      "Russia and Ukraine are preparing several stages of prisoner exchanges in Belarus over the next two days.",
      "- Release volume: around 1,702 prisoners exchanged by each side this week",
      "- First batch: 501 prisoners per side scheduled for Tuesday",
      "- Location: Belarus",
      "- Mediation: US-brokered plans following the latest round of talks",
      "- Historical throughput: more than 18,000 military personnel and civilians returned since February 2022",
      "Ref: https://www.independent.co.uk/news/world/europe/ukrain-russia-prisoner-swap-belarus-b3102941.html",
      "Status: largest prisoner swap of the war is scheduled for deployment."
    ].join("\n")
  },
  {
    hash: "feca6ff",
    date: "2026-12-15",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(gaza): Morocco appoints first-ever ambassador to Israel",
    body: [
      "Morocco appointed its first-ever ambassador to Israel.",
      "Deployment: Morocco prepares to deploy troops into Gaza.",
      "Alliance: Rabat continues to entrench its military and economic alliance with Tel Aviv.",
      "Public sentiment: the move proceeds amid overwhelming opposition from Moroccan people.",
      "Ref: https://thecradle.co/articles-id/41605",
      "Status: diplomatic deployment initiated; troop deployment pending."
    ].join("\n")
  },
  {
    hash: "ed3ba8d",
    date: "2026-12-16",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "chore(gaza): six bodies recovered from mass grave at al-Shifa Hospital",
    body: [
      "Maintenance work at al-Shifa Hospital surfaced a new burial pit on Saturday.",
      "",
      "- Bodies recovered: 6, buried side by side, wrapped in sheets and cloth, clothing still on",
      "- Condition: fully decomposed, remains reduced to bone",
      "- Identification rate: 1 of 6, via a name written on the shroud",
      "- Estimated date: 2023, per forensic testimony, placing burial during the first invasion of the hospital",
      "- Capacity: morgues were full after the assault on al-Shifa; residents buried the dead on hospital grounds and could not leave",
      "- Tooling gap: no DNA testing and no sequential medical identification procedures available in the Gaza Strip",
      "- Protocol: Gaza's Forensic Medicine Department brings families in to examine bodies, belongings and clothing",
      "",
      "Ref: https://mondoweiss.net/2026/12/a-new-mass-grave-at-al-shifa-hospital-reopens-the-wounds-of-gazas-missing/",
      "Status: 5 of 6 remains unidentified; visual identification is only the first step in a procedure set that is not available locally."
    ].join("\n")
  },
  {
    hash: "aa9f381",
    date: "2026-12-16",
    author: "idf.il",
    authorEmail: "idf.il@idf.example",
    subject: "feat(riot): Jerusalem protest turns violent at Chords Bridge",
    body: [
      "An anti-government protest by approximately 300 right-wing demonstrators at the Chords Bridge turned violent, with roads blocked, officers and civilians assaulted, and objects thrown.",
      "Three Arab Israeli citizens were targeted, including a driver whose vehicle windows were smashed and a bus driver who required medical treatment.",
      "- Arrests: at least four protesters detained on suspicion of assaulting officers and a civilian",
      "- Traffic control: about 20 protesters blocked Begin Road; objects were set on fire",
      "- Response: police dispersed the crowd with a water cannon and other measures",
      "- Investigation: a special team in the Zion Division is reviewing footage and witness testimony",
      "PM Gadi Eisenkot condemned the racist attacks. A separate arrest followed a suspected hotline urging attacks on minorities; detention was extended by three days.",
      "Ref: https://www.jpost.com/israel-news/article-918347",
      "Status: four protesters and one hotline suspect in custody; inquiry ongoing."
    ].join("\n")
  },
  {
    hash: "4403be0",
    date: "2026-12-16",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(haiti): 30,000+ displaced in Port-au-Prince area",
    body: [
      "Port-au-Prince area displacement exceeded 30,000 since 30 November as violence escalated.",
      "- Displacement throughput: nearly doubled from close to 17,000 on 13 December",
      "- Anti-gang operation: 297 dead and 150 injured in Carrefour between 2 and 10 December",
      "- Evacuations: two boats chartered for Miragoane, Leogane and Petit-Goave",
      "- Service impact: healthcare, education and food access severely disrupted",
      "- School availability: around 90 per cent closed in Carrefour as of 14 December",
      "- Affected students: more than 127,000 children and over 4,200 teachers",
      "Ref: https://news.un.org/feed/view/en/story/2026/12/1169018",
      "Status: displacement traffic continues while essential services remain degraded."
    ].join("\n")
  },
  {
    hash: "4ddbe1e",
    date: "2026-12-16",
    author: "idf.il",
    authorEmail: "idf.il@idf.example",
    subject: "feat(golan): IDF strike on UN position kills four Nepalese peacekeepers",
    body: [
      "A UN Disengagement Observer Force position in the Golan was struck by Israel Defence Forces fire.",
      "- Fatalities: 4 Nepalese peacekeepers killed",
      "- Injured: 10 other Nepalese peacekeepers wounded",
      "- Location: demilitarised zone along the Israel-Syria border",
      "- Status: Israel acknowledged the strike was unintentional and pledged an investigation",
      "- Deployment note: two peacekeepers died while being transported to hospital",
      "Ref: https://news.un.org/feed/view/en/story/2026/12/1169017",
      "Status: investigation initiated; UN reports additional details will follow."
    ].join("\n")
  },
  {
    hash: "9eb24fc",
    date: "2026-12-17",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(gaza): attacks continue after ceasefire took effect",
    body: [
      "Israel continued attacks in Gaza after the ceasefire came into effect on 11 October 2025.",
      "- Reported casualties since ceasefire: 1,788 Palestinians killed and 6,480 wounded",
      "- Hospital intake over the past 24 hours: 2 bodies received and 10 wounded people treated",
      "- Reported overall death toll since 7 October 2023: 74,908 Palestinians",
      "- Reported overall injury toll: 176,626 Palestinians wounded",
      "- Recovery gap: an unknown number of victims remain beneath rubble and cannot be reached by rescue workers",
      "Ref: https://www.middleeasteye.net/live-blog/live-blog-update/gaza-death-toll-rises-74908-israel-continues-attacks-despite-ceasefire",
      "Status: ceasefire enforcement remains incomplete."
    ].join("\n")
  },
  {
    hash: "961f07d",
    date: "2026-12-17",
    author: "peace-board",
    authorEmail: "peace-board@war365.example",
    subject: "feat(gaza): Egypt to train new civilian police force",
    body: [
      "Egypt signed an agreement with Donald Trump's Board of Peace and the US-backed National Committee for the Administration of Gaza to train a new civilian police force in Gaza.",
      "",
      "- Recruitment: about 2,000 applications received within hours",
      "- Planned training: about 3,000 Palestinians",
      "- Initial group: Palestinian recruits trained in Egypt in March",
      "- Schedule change: a second round planned for October was postponed",
      "- Deployment date: not specified",
      "- Objective: establish security arrangements for Gaza's new administration",
      "",
      "Ref: https://www.theguardian.com/world/2026/dec/17/gaza-police-egypt-trump",
      "Status: agreement signed; implementation date pending."
    ].join("\n")
  },
  {
    hash: "d7530e3",
    date: "2026-12-18",
    author: "ops",
    authorEmail: "ops@war365.example",
    subject: "feat(airstrike): Ukraine strikes bridge linking Russia and occupied Crimea",
    body: [
      "Ukraine launched overnight strikes on the bridge connecting Russia to occupied Crimea, according to Russian-installed regional head Sergei Aksyonov.",
      "- Target: double-arched, 12-mile-long bridge carrying trains and road traffic",
      "- Service impact: train services were temporarily suspended",
      "- Recovery: Russia's transport ministry said train services had resumed",
      "- Casualties: no injuries reported",
      "- Damage assessment: extent of damage remains unclear",
      "Ref: https://www.bbc.co.uk/news/articles/cvglrr7804rro?at_medium=RSS&at_campaign=rss",
      "Status: rail service resumed; bridge damage unconfirmed."
    ].join("\n")
  },
  {
    hash: "d30e2e4",
    date: "2026-12-18",
    author: "idf.il",
    authorEmail: "idf.il@idf.example",
    subject: "feat(lebanon): seven-brigade assault drill concludes in occupied south Lebanon",
    body: [
      "Israel concluded a first-of-its-kind military drill in occupied south Lebanon.",
      "Seven brigades rehearsed assaults on fortified positions.",
      "- Joint units: air and naval units participated in the drill",
      "- Objective: prepare the army for another war",
      "Ref: https://thecradle.co/articles-id-41657",
      "Status: rehearsal complete; readiness build remains in progress."
    ].join("\n")
  },
  {
    hash: "cd0e138",
    date: "2026-12-19",
    author: "mod.us",
    authorEmail: "ops@mod.example",
    subject: "feat(arms): nearly $7 billion Israel sales package cleared without Congress",
    body: [
      "The State Department notified Congress of 13 proposed arms deals for four countries, including weapons for Israel.",
      "",
      "- Total notified value: $7.75 billion; Israel sales described as nearly $7 billion",
      "- Approval path: congressional approval bypassed",
      "- Heavy bomb package: $2.8 billion, 40,000 bombs at around 900 kg each",
      "- Bunker-busters: 20,000 warheads included",
      "- Boeing order: $3.2 billion in guided munitions for Israeli fighter jets",
      "- Additional package: interceptor missiles for Israeli air defence systems",
      "- Senator Jeanne Shaheen called the delivery of \"tens of thousands of pounds of offensive bombs\" premature",
      "Ref: https://www.euronews.com/2026/12/19/trump-administration-advances-nearly-7-billion-in-arms-sales-to-israel",
      "Status: sale approved; congressional review bypassed."
    ].join("\n")
  },
  {
    hash: "8530034",
    date: "2026-12-19",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(lithuania): smuggling balloons strike Ryanair passenger plane",
    body: [
      "Two cigarette-smuggling balloons struck a Ryanair passenger aircraft at Kaunas Airport in Lithuania.",
      "The incident occurred at around 2:10 a.m. on Saturday, Dec. 19.",
      "Cargo delivered: approximately 3,000 packets of contraband cigarettes.",
      "Damage: none.",
      "Flight impact: none.",
      "Response: airport security was immediately strengthened and officers inspected the cargo.",
      "Repeated incursions from neighboring Belarus have prompted temporary airport closures and border restrictions.",
      "Ref: https://www.kyivpost.com/post/93457",
      "Status: aircraft operational; recurring balloon incursions remain unresolved."
    ].join("\n")
  },
  {
    hash: "beb69b9",
    date: "2026-12-20",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(yemen): Saudi strike reported killed 10 in Sanaa",
    body: [
      "A Saudi strike hit a gas station north of Sanaa on Saturday, according to Houthi authorities.",
      "- Casualty report: 10 people killed and 33 injured",
      "- Attribution: Saudi Arabia; the Saudi-led coalition did not report strikes on Sanaa",
      "- Coalition response: military action targeted assets at the port of Ras Isa",
      "- Vessels targeted: three said to be transporting vital supplies to Ras Isa",
      "- Counter-report: the coalition said the Houthis launched a drone attack on a gas storage facility in Jeddah",
      "- Containment: authorities were addressing the Jeddah site",
      "Ref: https://www.euronews.com/2026/12/20/saudi-strikes-kill-10-in-sanaa-yemens-houthis-say",
      "Status: casualty figures remain a Houthi-reported count; retaliation promised."
    ].join("\n")
  },
  {
    hash: "7123cc0",
    date: "2026-12-20",
    author: "houthi.media",
    authorEmail: "ops@houthi.example",
    subject: "feat(yemen): Houthi drone strikes gas company in Jeddah",
    body: [
      "Saudi-led coalition reports that a Houthi drone struck a gas company in Jeddah.",
      "",
      "- Target: gas company in Jeddah",
      "- Attributed operator: Houthi drones",
      "- Reporting source: Reuters",
      "",
      "Ref: https://news.google.com/rss/articles/CBMiuAFBVV95cUxQWFN0V21fMG9ITE55eXQ5MEZGSWgwU19ERHFMT3dlVFdQSWFEZVlPMDBPT2dsYnV4MFpGQmhacVpZMFE0X1FESXJwbG9kd1NRZlZlMlZrS0lUSHVwNnoxamNRdGIta2J0akFfMnB3WHk4anBkNkJCSGJYdkRiUDBBVW5ET0Q2bkFPVVFEVURmWTJpeERGVUhlWEQtS3RNTXdaRkwxSmlGUm1oZFJjWWh6ZU5OSTVZSXYz?oc=5",
      "Status: strike reported by Saudi-led coalition."
    ].join("\n")
  },
  {
    hash: "6f608f3",
    date: "2026-12-20",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(mine): India's deadliest mine blast in decades follows safety warnings",
    body: [
      "An explosion at an Indian mine killed more than 40 people this month.",
      "Many other workers remain missing and are feared dead.",
      "- Safety warnings: miners told their bosses about dangerous conditions for weeks",
      "- Incident class: India's deadliest mine explosion in decades",
      "- Rollback: none available",
      "Ref: https://www.nytimes.com/2026/12/20/world/asia/india-mine-explosion.html",
      "Status: investigation continues; missing-worker count remains unresolved."
    ].join("\n")
  },
  {
    hash: "32a3c0b",
    date: "2026-12-22",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(conflict): Serbia explosives blast death toll rises to 20",
    body: [
      "Event: explosives blast in Serbia.",
      "Fatalities: 20.",
      "Attribution: Russia denies involvement.",
      "Reporting source: Reuters.",
      "Ref: https://news.google.com/rss/articles/CBMiugFBVV95cUxQTEFJN3dScEZRTVQ4eHU1XzNEMGx1Z1A1TTFwOUxuMUhVR3kyNVBIUzQ4Z3FpWVlHQ1pNakVFUWZfc1NVcDRUaEQ4Y1NzTHhxUmN1UWE0SVBtM2FJc01Ba1AzVklxOVB0blNVYVhhNWgtc1l3TlBMUzBhT1dXazR5dmYtSXNtVFExcVpJYmE1WHVCQXNaR0hDMzZ5OGJubEtwTkJiWG9TbGFxak0yR2ZVaGY4cVgwSkgzQXc?oc=5",
      "Status: death toll rises to 20; Russia denies involvement."
    ].join("\n")
  },
  {
    hash: "9f83110",
    date: "2026-12-22",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(iran): car bomb kills chemical industry CEO in Safadasht",
    body: [
      "Deployment: a car bomb struck near Safadasht, around 30 miles west of Tehran, on December 20, 2026.",
      "Target: Reza Shahrabi Farahani, a chemistry researcher and CEO of Peyman Pajhoh Sina Chemical Industries.",
      "Impact: Farahani and his driver were killed.",
      "Vector: Iranian media reported that the bomb exploded inside or near a parked Nissan pickup truck along Farahani's travel route.",
      "Profile: the company presented itself as a manufacturer of thionyl chloride, a chemical with dual civilian and military uses.",
      "Attribution: Iran repeatedly accused Israel; no Israeli officials publicly denied involvement.",
      "Signals: foreign reports, indirect confirmations from Western intelligence officials, and unusual public silence followed the incident.",
      "Ref: https://www.jpost.com/middle-east/iran-news/article-919011",
      "Status: responsibility remains unconfirmed; Israeli involvement has not been publicly denied."
    ].join("\n")
  },
  {
    hash: "047f484",
    date: "2026-12-22",
    author: "iran.irgc",
    authorEmail: "iran.irgc@irgc.example",
    subject: "feat(missile): IRGC strikes Patriot system in Kuwait",
    body: [
      "IRGC struck a Patriot system in Kuwait, presented as a response to a failed US aggression against south Iran.",
      "- Target: Patriot air defence system in Kuwait",
      "- Stated rationale: response to what Tehran calls a failed US aggression on south Iran",
      "- Chokepoint load: tankers in the Strait of Hormuz continue to come under Iranian fire",
      "- Roadmap: Tehran renews its vow that the US naval blockade will soon be broken",
      "- Rollback: not offered",
      "",
      "Ref: https://thecradle.co/articles-id-41717",
      "Status: blockade unresolved; tanker traffic remains exposed."
    ].join("\n")
  },
  {
    hash: "f9433bc",
    date: "2026-12-22",
    author: "zelenskyy.o",
    authorEmail: "zelenskyy.o@war365.example",
    subject: "feat(missile): Ukraine claims first successful ballistic strike on Russian target",
    body: [
      "Zelenskyy claims Ukraine has completed its first successful strike on a Russian target using a Ukrainian ballistic missile.",
      "- Platform: Ukrainian ballistic missile",
      "- Target class: Russian target",
      "- Result: successful strike claimed",
      "- Validation: claim reported by AP News",
      "Ref: https://news.google.com/rss/articles/CBMiowFBVV95cUxOYzhPekZHOE9PeFdSX0JpbXFZYUtXaEd6aFJpY3U0U3NYd0Q2QzV0NVJrdXRUZ0FoV2ZISTNqV2dFeE5LdTFPWVBwMjRMcDJhSmNiSEJzMkRiSXpQVzNTZHkwOEVVS3c1QjV6ejQwYjYzSFZJS19KRTNDRk9xd2xvQVlLUHJUS2NSc2xuY0pOWE1IdkhyLXNobjNqcW5YalhmY3ZF?oc=5",
      "Status: first successful strike remains a claim by Zelenskyy."
    ].join("\n")
  },
  {
    hash: "4a4b93a",
    date: "2026-12-23",
    author: "mod.ru",
    authorEmail: "mod@mod.ru.example",
    subject: "feat(missile): Ukrainian missile intercepted over Lake Ladoga",
    body: [
      "Russian officials report that air defenses intercepted a Ukrainian missile over Lake Ladoga near the Finnish border on December 23.",
      "- Region: Leningrad Region, Russia",
      "- Response time: approximately 10 minutes",
      "- Missile type: not identified by regional officials",
      "- Debris: reportedly fell into the lake",
      "- Damage: no damage reported on land",
      "- Significance: described as the first such interception in the Leningrad region since Russia's full-scale invasion of Ukraine",
      "- Context: the region has faced intensified Ukrainian long-range drone attacks against military and energy infrastructure",
      "Ref: https://www.kyivpost.com/post/93762",
      "Status: interception confirmed by Russian officials; missile type remains undisclosed."
    ].join("\n")
  },
  {
    hash: "82d54d6",
    date: "2026-12-23",
    author: "mod.in",
    authorEmail: "mod.in@mod.example",
    subject: "feat(airstrike): Russian strikes kill at least 10 in Ukraine",
    body: [
      "Russian air attacks hit Kyiv, Zaporizhzhia and Dnipro ahead of the first of three 48-hour ceasefires.",
      "- Fatalities: at least 10, with two dozen injured, according to Ukrainian authorities",
      "- Zaporizhzhia: at least seven killed after a drone struck an apartment building",
      "- Kyiv: two killed and 18 injured, with at least a dozen ballistic missiles hitting the city",
      "- Infrastructure load: 360,000 families left without power after the strikes",
      "- Evacuation mode: thousands sheltered underground as emergency power cuts darkened the capital",
      "- Damage: residential buildings, a school and infrastructure sites hit in Kyiv",
      "Ref: https://www.bbc.co.uk/news/articles/cqgkk722013zo?at_medium=RSS&at_campaign=rss",
      "Status: casualty figures remain provisional; ceasefire deployment pending."
    ].join("\n")
  },
  {
    hash: "c68a82b",
    date: "2026-12-24",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(sahel): armed groups attack eight villages in Nigeria's Plateau State",
    body: [
      "Armed groups carried out attacks on eight villages in Barkin Ladi, Plateau State, from December 3 to 5.",
      "- Targets: Rakok, Kafi-Abu, Exland, Gindin Akwati, Nghar, Yelwa, Bet and Zat",
      "- Reported fatalities: at least 80, according to the Barkin Ladi local council president",
      "- Displacement: hundreds fled their homes; one local organisation reported more than 3,000 displaced",
      "- Damage: thousands of homes reportedly burned",
      "- Delivery platform: motorcycles, with attackers reportedly carrying machetes and guns",
      "- Security response: government forces in one village were reportedly outnumbered as five villages were attacked simultaneously",
      "- Context: growing community polarisation, particularly among farmers and herders",
      "Ref: https://www.france24.com/en/tv-shows/the-observers/20261224-violence-nigeria-plateau-state-refugees-traumatised",
      "Status: attacker identity and origin remain unknown; the missing count is difficult to estimate."
    ].join("\n")
  },
  {
    hash: "b0e8eed",
    date: "2026-12-24",
    author: "yemeni.army",
    authorEmail: "yemeni.army@yemen.example",
    subject: "feat(airstrike): Yemeni army strikes Shadqam gas facility in eastern Saudi Arabia",
    body: [
      "- Target: Shadqam gas facility in eastern Saudi Arabia",
      "- Detection: satellite imagery shows heat signatures at the site",
      "- Footage: social media video shows smoke rising from the facility",
      "- Damage assessment: not provided in the available report",
      "",
      "Ref: https://thecradle.co/articles-id/41757",
      "Status: strike detected; extent of damage undisclosed."
    ].join("\n")
  },
  {
    hash: "855d67e",
    date: "2026-12-24",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(hospital): al-Rantisi generators shut down and oxygen production halts",
    body: [
      "Al-Rantisi Medical Centre lost its second main generator, taking the Gaza Strip's only functioning children's hospital offline on key life-support systems.",
      "",
      "- Generator status: first main unit stopped days earlier; second unit has completely shut down",
      "- Oxygen production: on-site plant halted",
      "- Missing inputs: oils and filters needed for routine maintenance",
      "- Workaround: heating disconnected and several vital-sign monitors switched off in neonatal and paediatric intensive care units",
      "- Patient load: infants, newborns and critically ill children",
      "- Supply constraint: Israel's siege is blocking entry of maintenance supplies",
      "Ref: https://www.middleeasteye.net/news/gaza-sole-functioning-pediatric-hospital-leaves-children-imminent-risk",
      "Status: hospital oxygen and monitoring capacity degraded; no rollback available."
    ].join("\n")
  },
  {
    hash: "cd9bd7a",
    date: "2026-12-24",
    author: "ops@war365.example",
    authorEmail: "ops@war365.example",
    subject: "feat(terrorism): suicide bombing at funeral in Bara, Khyber Pakhtunkhwa",
    body: [
      "A suicide bombing during a Thursday funeral in the Bara area of Khyber Pakhtunkhwa killed at least 19 people and wounded more than 50, officials say.",
      "",
      "- Event: explosion as the funeral prayer finished, according to a witness quoted by AFP",
      "- Context: the funeral was being held for two people shot the previous day",
      "- Search operation: launched at the scene, with a bomb disposal squad working to determine the explosive material",
      "- Health load: an emergency was declared at local health facilities, per a regional adviser quoted by local media",
      "- Attribution: local police blamed Fitna al Khawarij, a term authorities use for the Pakistani Taliban, which has denied involvement",
      "- Attribution status: no group has claimed responsibility; local media report the death toll may rise further",
      "- Response: President Asif Ali Zardari condemned the attack; Prime Minister Shehbaz Sharif directed authorities to ensure medical treatment for the injured and ordered a detailed probe",
      "- Border context: Khyber Pakhtunkhwa sits near the border with Afghanistan, which Pakistan accuses of harbouring militant groups operating from its territory",
      "",
      "Ref: https://www.bbc.co.uk/news/articles/c3j44v14x8wzo?at_medium=RSS&at_campaign=rss",
      "Status: casualty figures provisional; no rollback scheduled."
    ].join("\n")
  },
  {
    hash: "e39947d",
    date: "2026-12-25",
    author: "russia.kremlin",
    authorEmail: "ops@russia.example",
    subject: "feat(airstrike): Russian drone hits Kherson residential block during Christmas ceasefire",
    body: [
      "A Russian drone struck a multi-storey residential building in Kherson on Christmas Eve, violating the mutually agreed 48-hour ceasefire.",
      "",
      "- Impact: fire in two flats on the ninth floor",
      "- Casualties: two people injured",
      "- Frontline status: mostly calm, according to Volodymyr Zelensky",
      "- Ceasefire compliance: minor violations reported on both sides",
      "- Assessment: Vladimir Putin said the violations had no significant consequence",
      "Ref: https://www.independent.co.uk/news/world/europe/ukraine-russia-war-live-christmas-truce-strikes-violation-trump-putin-zelensky-b3108333.html",
      "Status: residential block damaged; frontline reports continue."
    ].join("\n")
  },
  {
    hash: "d2cd14d",
    date: "2026-12-25",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(conflict): downed object likely Russian cruise missile",
    body: [
      "Finnish president says a downed object was likely a Russian cruise missile.",
      "Assessment: Finnish president",
      "Status: object classification reported as likely, not confirmed.",
      "Ref: https://news.google.com/rss/articles/CBMimwFBVV95cUxPMnUtVWFuX0NueGllZlluVmNpZ1VoZ19uQkVYVXBSMnRYSnNRTVVEajJOU3dqV2NTVUw3SVVfUWFOQWNtbk9RVHBTTUJkSXNIMG5CR3lKNzE0THltaFpSdElyQVU2d24xUjFBYVFMaTlLckY0Zk15UWxaUTVJaG4wbzFFbFhVaWdDRG9BYzNfOWxVMFI1TmVzUVVmNA?oc=5",
      "Status: preliminary assessment only."
    ].join("\n")
  },
  {
    hash: "0d7a6a2",
    date: "2026-12-26",
    author: "moskva.bot",
    authorEmail: "moskva.bot@moskva.example",
    subject: "feat(airstrike): Russian strikes resume after Christmas truce expires",
    body: [
      "The two-day Christmas truce expired at 23:00 Friday, with ballistic missiles striking Kyiv within minutes.",
      "- Kyiv impact: one person killed and 13 others injured",
      "- Infrastructure damage: water supply disrupted across large parts of Kyiv; restoration work underway",
      "- Overnight strikes: recorded in Vinnytsia, Zaporizhzhia and the Black Sea port of Odessa",
      "- Zaporizhzhia impact: five people injured after a strike hit a nine-storey apartment block",
      "- Odessa impact: a cargo vessel was hit",
      "- Air defence: Russia's defence ministry said it intercepted 87 Ukrainian drones",
      "Ref: https://www.bbc.co.uk/news/articles/cqlyyvv34eydo?at_medium=RSS&at_campaign=rss",
      "Status: ceasefire rollback completed; further 48-hour truces are scheduled over New Year and from 5-7 January."
    ].join("\n")
  },
  {
    hash: "1f9fe73",
    date: "2026-12-26",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(sahel): Boko Haram attacks Chadian forces near Niger border",
    body: [
      "Boko Haram launched cross-border attacks on Chadian forces in the Lake Chad region, killing 56 soldiers according to the army.",
      "",
      "- Chadian losses: 56 soldiers killed; 145 people wounded, including three seriously",
      "- Insurgent losses: more than 200 Boko Haram members killed, including four senior leaders",
      "- Additional casualties: 79 Boko Haram members injured",
      "- Engagement duration: five hours",
      "- Response: France, the African Union Commission and the Chadian military condemned or addressed the attack",
      "Ref: https://www.bbc.co.uk/news/articles/cm700e9dg8xwo?at_medium=RSS&at_campaign=rss",
      "Status: regional security response requested; no rollback scheduled."
    ].join("\n")
  },
  {
    hash: "3989535",
    date: "2026-12-27",
    author: "idf.il",
    authorEmail: "ops@idf.il.example",
    subject: "feat(airstrike): Hezbollah military commander Bilal Abu Issa killed near Beirut",
    body: [
      "Hezbollah's top military commander, Bilal Abu Issa, was killed in an Israeli air strike south of Beirut.",
      "- Target: Abu Issa, Hezbollah chief-of-staff and second in command to Secretary-General Naim Qassem",
      "- Location: a hideout in the Mount Lebanon area",
      "- Funeral procession: supporters joined the route through Beirut on Sunday",
      "- Assessment: Israel's most significant attack on Hezbollah since Gadi Eisenkot became prime minister this month",
      "- Ceasefire status: Lebanese President Joseph Aoun called the strike unacceptable",
      "Ref: https://www.bbc.co.uk/news/articles/cw5yy4l24873o?at_medium=RSS&at_campaign=rss",
      "Status: Hezbollah combat leadership upgrade required."
    ].join("\n")
  },
  {
    hash: "d2223dd",
    date: "2026-12-27",
    author: "idf.il",
    authorEmail: "idf.il@war365.example",
    subject: "feat(airstrike): Israel resumes evacuation orders and targeted strikes in Lebanon",
    body: [
      "Israel launched airstrikes on eastern Lebanon's Bekaa Valley under Gadi Eisenkot despite a US-mediated ceasefire.",
      "- Evacuation notice: first order in Lebanon since September",
      "- Bekaa Valley: more than 17 airstrikes reportedly carried out on the Shaara Heights",
      "- Nabi Chit: residents ordered to leave a building and neighbouring properties near alleged Hezbollah military facilities",
      "- Drone strike: Lebanese media reported an Israeli drone struck the town before a further airstrike",
      "- Targeted strike: senior Hezbollah commander Mohammad Ali Sharaf was killed in Doha al-Hoss, south of Beirut",
      "- Casualties: Lebanon's health ministry confirmed three people killed, including a woman, while a child and his mother were wounded",
      "Ref: https://www.newarab.com/news/israels-eisenkot-resumes-assassinations-and-strikes-lebanon",
      "Status: targeted killings continue in Gaza and Lebanon; southern Lebanon presence remains under review."
    ].join("\n")
  },
  {
    hash: "cc9a40b",
    date: "2026-12-27",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(drone): drone crash in southeastern Poland assessed as likely Russian",
    body: [
      "A drone crashed in southeastern Poland.",
      "- Attribution: likely Russian, according to a Polish minister",
      "- Classification: preliminary assessment",
      "Ref: https://news.google.com/rss/articles/CBMinwFBVV95cUxNM1NFLWVSYVNZZTRvNEhLUlQwRkhHU1NvVFdZdmNSY3I2V1pPdHZMZjQ1cndaaXFablcyVHVjMUtVNVFjbjdQNUg5Umx3NGp4dDZQUDVlMjlRMW94NTBJME9xdFZzajF2LXAzOGNHVER3VUVFc25mR3cyaUVQSFRDaE9Tb2VZUTdNNk1pVU84dURFcU02am5XckU4MDJnWUU?oc=5",
      "Status: origin reported as likely, not confirmed."
    ].join("\n")
  },
  {
    hash: "24986bb",
    date: "2026-12-28",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(bangladesh): former leader attempts return from exile",
    body: [
      "Sheikh Hasina arrived at a border town in India on Monday, her party said.",
      "- Previous status: fled to India in 2024 following a student-led revolution",
      "- Return attempt: initiated from exile",
      "- Outstanding risk: death penalty in Bangladesh",
      "Ref: https://www.nytimes.com/2026/12/28/world/asia/bangladesh-sheikh-hasina-prime-minister-return.html",
      "Status: restoration request submitted; approval pending."
    ].join("\n")
  },
  {
    hash: "4b3e2b5",
    date: "2026-12-28",
    author: "mod.us",
    authorEmail: "ops@mod.example",
    subject: "feat(diplomacy): Kremlin condemns US precision strikes on Cuba",
    body: [
      "The US launched precision strikes on Cuba, drawing a formal response from the Kremlin.",
      "",
      "- Target package: military facility and naval shipyard at the Port of Havana",
      "- Stated objective: destroy drones described as posing a threat",
      "- Kremlin assessment: unprovoked act of aggression",
      "- Foreign ministry assessment: irresponsible action that breaks international law",
      "- Regional impact: strike described as undermining stability and security in Latin America",
      "- Diplomatic status: US-Russia relations could be affected",
      "Ref: https://www.independent.co.uk/news/world/europe/donald-trump-cuba-russia-putin-b3109081.html",
      "Status: escalation deployed; diplomatic relations under review."
    ].join("\n")
  },
  {
    hash: "62bd83f",
    date: "2026-12-28",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(hospitals): Gaza health system nears comprehensive collapse",
    body: [
      "The Palestinian health ministry warned of a comprehensive collapse in remaining Gaza health services as the electricity crisis worsened.",
      "- Generator failures: three main generators broke down across three hospitals in recent days",
      "- al-Aqsa Martyrs Hospital: shortages of fuel and maintenance parts forced deployment of a 400kW replacement generator",
      "- Nasser Medical Complex: one of three main generators failed in Khan Younis",
      "- al-Rantisi Medical Centre: two generators malfunctioned last week, reducing capacity until engine oil and lubricants arrived the next day",
      "- Repair status: the temporary fix was described as insufficient, with further breakdowns considered likely",
      "- Services at risk: intensive care, neonatal units, dialysis, surgery, laboratories and medical storage",
      "- Requested inputs: industrial oils, filters, spare parts, maintenance supplies, secure energy supplies and reliable alternative generators",
      "Ref: https://www.middleeasteye.net/news/health-authorities-warn-comprehensive-collapse-gazas-hospitals-third-generator-fails",
      "Status: critical health infrastructure remains on emergency power."
    ].join("\n")
  },
  {
    hash: "fbfd2b8",
    date: "2026-12-28",
    author: "vladimir.p",
    authorEmail: "vladimir.p@vladimir-p.example",
    subject: "feat(airspace): Kh-101 cruise missile enters Finnish airspace",
    body: [
      "Russia acknowledged responsibility for a cruise missile that entered Finnish airspace on 23 December.",
      "- Classification: Kh-101 air-launched cruise missile",
      "- Warhead: 400kg high-explosive; no special warhead reported",
      "- Range: 2,800km",
      "- Interception: shot down over open countryside in Havukkamki by F/A-18 Hornet fighters",
      "- Attribution: technical malfunction, according to Putin",
      "- Additional violation: Russian military plane crossed Finnish airspace over the Gulf of Finland for three minutes",
      "- Diplomatic response: Putin called President Alexander Stubb, who requested a full account and Russian cooperation",
      "Ref: https://www.bbc.co.uk/news/articles/c9m223jg817po?at_medium=RSS&at_campaign=rss",
      "Status: investigation announced; recurrence prevention promised."
    ].join("\n")
  },
  {
    hash: "7b17cf9",
    date: "2026-12-29",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(diplomacy): Russia and China request emergency Cuba session",
    body: [
      "Russia and China requested an emergency UN Security Council session over Monday's US strikes on Cuba.",
      "The session is scheduled for Tuesday.",
      "- Requesting parties: Russia and China",
      "- Subject: US military action against Cuba",
      "- Chinese assessment: violation of international law",
      "- Russian assessment: illegal use of force against a sovereign UN member state",
      "Russia offered to help find a peaceful solution, while China urged the US to halt military operations and coercion.",
      "Ref: https://www.aljazeera.com/news/2026/12/29/what-ties-does-cuba-have-to-russia-and-china-and-could-they-act?traffic_source=rss",
      "Status: emergency review scheduled; no further action announced."
    ].join("\n")
  },
  {
    hash: "a7e6fab",
    date: "2026-12-29",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(diplomacy): china and uk urge de-escalation after havana strikes",
    body: [
      "International stakeholders requested de-escalation following US strikes on Havana.",
      "",
      "- China: called for the US to stop military operations and avoid an even more dangerous path",
      "- United Kingdom: said it could not support the military action",
      "- UK foreign secretary Ed Miliband: said the problems of Cuba are not going to be solved militarily",
      "- Recommended resolution: de-escalation, diplomacy and dialogue",
      "- Kremlin: said Donald Trump did not inform Vladimir Putin about plans to attack Cuba in advance",
      "- Russia: said the dispute should be resolved through dialogue",
      "- Trump: warned that more bombing raids on Cuba are possible",
      "Ref: https://www.independent.co.uk/news/world/americas/us-cuba-trump-strikes-attack-havana-live-updates-b3109379.html",
      "Status: diplomatic response deployed; further strikes remain under review."
    ].join("\n")
  },
  {
    hash: "cdc8ef5",
    date: "2026-12-30",
    author: "zelenskyy.o",
    authorEmail: "ops@war365.example",
    subject: "feat(strikes): Ukraine hits Khanskaya airfield and Crimea logistics",
    body: [
      "Ukrainian long-range drone and missile units struck military and logistics targets across Russia and occupied Crimea.",
      "- Primary target: Khanskaya military airfield in Russia's southwestern Adygey region",
      "- Airfield damage was reported; possible aircraft damage remains unconfirmed",
      "- Sevastopol military port facilities and targets near Cape Fiolent were struck",
      "- Drones damaged a school and energy facility in Lgov, Kursk region",
      "- Belgorod region reported three injuries and 18 damaged vehicles",
      "- The R-280 Crimea supply route was targeted, with freight traffic reportedly disrupted",
      "- Occupation authorities reported 17 attacks on Enerhodar's power grid",
      "Ref: https://www.kyivpost.com/post/94231",
      "Status: strike package completed ahead of the scheduled 48-hour ceasefire."
    ].join("\n")
  },
  {
    hash: "442bfd0",
    date: "2026-12-30",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(chips): Nvidia investigates alleged cartel access to AI chips",
    body: [
      "Nvidia is investigating allegations that the Kinahan cartel infiltrated its Middle East supply chain through a senior employee.",
      "- Cartel profile: Irish crime organization with ties to Iran and Hezbollah",
      "- Alleged incentive: $100,000 cash payment through a middleman",
      "- Other alleged benefits: untraceable cash, cryptocurrency, chauffeur-driven cars and an all-expenses-paid vacation",
      "- Compliance workflow: informant first approached Nvidia in August; WhatsApp messages were provided to its compliance unit",
      "- Internal inquiry: Nvidia hired former acting US attorney Joon Kim to lead an investigation",
      "- Drone context: Nvidia components were reportedly found in Iranian drones used against US troops, but no link between the two affairs has been established",
      "Ref: https://www.jpost.com/international/article-919801",
      "Status: investigation active; chip acquisition and intended use remain unknown."
    ].join("\n")
  },
  {
    hash: "dcf230e",
    date: "2026-12-30",
    author: "aforce.lt",
    authorEmail: "aforce.lt@aforce.example",
    subject: "feat(drone): AForce tests mobile launch for Nocturn NO-02",
    body: [
      "AForce demonstrated its domestically produced Nocturn NO-02 Shahed-type one-way attack drone during a mobile launch test.",
      "- Launch platform: SUV accelerating along a runway before releasing the UAV",
      "- Test timing: AForce says the launch occurred in September",
      "- Validation: Lithuanian Armed Forces members observed successful flight tests in October",
      "- Claimed range: up to 1,500 km",
      "- Claimed payload: 50 kg",
      "- Platform: 3.5 m long, 2.5 m wingspan, maximum 200 kg takeoff weight",
      "- Navigation: GPS and inertial navigation with an anti-jamming GNSS antenna",
      "- Next release: full-scale rocket-assisted takeoff tests planned for January after reduced-scale trials",
      "Ref: https://www.kyivpost.com/post/94230",
      "Status: range, payload, and production readiness remain unvalidated; no orders announced."
    ].join("\n")
  },
  {
    hash: "c576529",
    date: "2026-12-31",
    author: "junta.mm",
    authorEmail: "junta.mm@war365.example",
    subject: "feat(expulsion): Niger deploys Mahamid mass eviction deadline",
    body: [
      "The ruling junta issued a 31 December deadline for Mahamid Arab nomads to leave Niger.",
      "- Trigger: allegations that some members support armed groups in the Lake Chad basin; the community denied the allegations",
      "- 27,000+ displaced Mahamids entered Yobe state in north-eastern Nigeria on foot and by camel",
      "- 10,000 fled to Chad",
      "- Toumba stripped members of the community of civil status papers and withdrew social services",
      "- Rights groups warned the expulsion could leave thousands stateless",
      "- Nigeria closed selected border crossings and began profiling the expelled migrants",
      "Ref: https://www.theguardian.com/world/2026/dec/31/minority-arabs-flee-niger-ahead-of-expulsion-order",
      "Status: deadline reached; mass relocation remains under review."
    ].join("\n")
  },
  {
    hash: "07c3372",
    date: "2026-12-31",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(ceasefire): new year ceasefire takes effect",
    body: [
      "The planned New Year ceasefire between Russia and Ukraine is now live.",
      "- Deployment: ceasefire took effect on schedule",
      "- Precondition: the two sides exchanged prisoners of war",
      "- Exchange frequency: second POW swap in two days",
      "- Rollback: none reported",
      "Ref: https://news.sky.com/story/new-year-ceasefire-between-russia-and-ukraine-takes-effect-after-two-sides-exchange-prisoners-of-war-13628815",
      "Status: ceasefire active."
    ].join("\n")
  },
  {
    hash: "230db99",
    date: "2026-12-31",
    author: "ci-bot",
    authorEmail: "ci-bot@war365.example",
    subject: "feat(diplomacy): New Year truce breached as 700 POWs are exchanged",
    body: [
      "Russia accused Ukraine of violating the New Year truce.",
      "700 prisoners of war were exchanged.",
      "Diplomatic channel: ceasefire compliance review opened.",
      "Release status: exchange completed; truce violation remains contested.",
      "Ref: https://news.google.com/rss/articles/CBMiuwFBVV95cUxNUHQ5YnQ0MUxpdTU2azRjMk1XcjJhT0NSN0M1S1JYQjZsdUxQUHFXT2cyQlFRNF9maGN6Zlg2TnJBVFRNRXVVU0NiR0VBQS1pRjd6ZUZhWG9xekFNRkloYXNVUGhrcnlsSllMckpLTjhhaE84MzhPRzF0U29tOHNRM0xwRFE2TC1lOU5VdnZRYUNZYjFHeFRzUW5pSXNaT0tVQ2pKRTRJVnhZNmxLa29JZndfTTl2cGNXdWl3?oc=5",
      "Status: POW exchange completed; truce compliance unresolved."
    ].join("\n")
  }
];

// (no helpers — app.js handles escaping inline)