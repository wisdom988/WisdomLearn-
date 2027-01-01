import type { ExtraSubjectTopic } from '../../types';

export const GOV_SSS_T3_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'gov-3',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Third Term',
    order: 17,
    title: 'Nigerian Constitutional Development & International Bodies Overview',
    summary:
      'Connecting Nigeria’s constitutional journey with her concentric leadership across ECOWAS, African Union, Commonwealth, OPEC, and the United Nations.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Domestic stability and foreign diplomacy reinforce each other: no sovereign nation lives in isolation. Tracing Nigeria’s path from colonial subordination to Africa’s leading voice across regional and global organizations equips students to answer synthesis essays linking constitutional sovereignty with international diplomacy.',
    definitions: [
      { term: 'Concentric Circles of Foreign Policy', meaning: 'Doctrine (associated with Ibrahim Gambari) placing Nigeria’s national interest at the core, surrounded outward by ECOWAS neighbours, Africa, and global bodies.' },
      { term: 'Regional Integration', meaning: 'Voluntary cooperation among neighbouring states to harmonize customs tariffs, free movement, peacekeeping, and shared infrastructure.' },
      { term: 'Collective Security', meaning: 'Multilateral pact whereby an armed attack on one member triggers united diplomatic or military defence by the alliance (e.g., UN Security Council / ECOWAS ECOMOG).' },
      { term: 'Decolonization', meaning: 'Legal and political process through which colonized territories win sovereign independence from European imperial rule.' },
      { term: 'Multilateral Diplomacy', meaning: 'Foreign-policy negotiation conducted simultaneously among three or more countries inside permanent organizations such as AU or UN.' },
    ],
    formulas: [
      { label: 'Nigeria’s Concentric Rings', expression: 'Nigeria National Security → West Africa (ECOWAS) → Africa (AU) → Global (UN / Commonwealth)', notes: 'Africa remains the declared centrepiece of Nigerian foreign policy since 1960.' },
      { label: 'Constitutional-Diplomatic Bridge', expression: 'Sovereignty (1960) + Republic (1963) + UN Seat (1960) + AU Co-Founder (1963) + ECOWAS Co-Founder (1975)', notes: 'Nigeria joined UN days after Independence in October 1960 as 99th member.' },
    ],
    sections: [
      {
        heading: 'From Colonial Protectorate to Sovereign Diplomatic Actor',
        paragraphs: [
          'Before October 1, 1960, Britain directed Nigeria’s external affairs from London. Independence transferred treaty-making, embassy exchange, and UN membership directly to Lagos, while the 1963 Republican Constitution removed British royal sovereignty completely.',
          'Nigeria immediately stepped onto the world stage—dispatching UN peacekeepers to the Congo (1960), championing sanctions against Apartheid South Africa, spearheading the 1963 OAU Charter and 1975 ECOWAS Treaty, and financing West African stability.',
        ],
      },
      {
        heading: 'Comparing Regional, Post-Colonial & Global Organizations',
        paragraphs: [
          'International organizations differ in scope and legal force: Sub-regional economic/security blocs (ECOWAS) target free trade, common passports, and neighbourhood crisis response; Continental blocs (AU) unify 55 African nations; Historical associations (Commonwealth) link former British territories via shared law and scholarships; and Global bodies (UN) govern universal peace, health, and human rights.',
          'Because treaties under Nigeria’s Constitution (Section 12) require National Assembly domestication before becoming domestic Nigerian law, legislative oversight keeps foreign diplomacy anchored to domestic constitutional democracy.',
        ],
      },
    ],
    typesList: [
      { name: 'Global Universal Organization', description: 'Open to virtually all sovereign states worldwide.', example: 'United Nations (UN).' },
      { name: 'Continental / Sub-Regional Organization', description: 'Geographic membership across Africa or West Africa.', example: 'African Union (AU), ECOWAS.' },
      { name: 'Commodity / Historical Association', description: 'Shared economic resource or historical heritage across continents.', example: 'OPEC (Oil), Commonwealth of Nations.' },
    ],
    characteristics: [
      'Section 12 of Nigeria’s 1999 Constitution requires National Assembly enactment before treaties take domestic legal force',
      'Nigeria co-founded OAU (1963), ECOWAS (1975), and joined OPEC (1971)',
      'Sovereign equality grants each UN General Assembly member one equal vote',
      'Collective peacekeeping replaces unilateral border invasions',
    ],
    advantages: [
      'Amplifies Nigeria’s diplomatic weight against global powers through African solidarity',
      'Provides pooled emergency finance, peacekeepers, vaccines, and disaster relief',
      'Promotes cross-border trade, visa-free regional travel, and educational scholarships',
    ],
    disadvantages: [
      'Heavy peacekeeping spending (e.g., Liberia/Sierra Leone) strained domestic Nigerian budgets',
      'Defaulting member dues cripple African continental secretariats',
      'Veto power by five permanent UN powers often blocks urgent global action',
    ],
    table: {
      title: 'Key International Organizations Featuring Nigeria',
      headers: ['Organization', 'Founded / HQ', 'Primary Scope', 'Nigeria’s Milestone Role'],
      rows: [
        ['United Nations (UN)', '1945 / New York', 'Global peace, law, development', '99th member (Oct 1960); top peacekeeping troop contributor'],
        ['Commonwealth', '1931/1949 / London', 'Ex-British nations & development', 'Emeka Anyaoku served as Secretary-General (1990–2000)'],
        ['African Union (OAU→AU)', '1963 / Addis Ababa', 'Continental unity & Agenda 2063', 'Anti-Apartheid leadership & Nepad co-architect'],
        ['ECOWAS', '1975 / Abuja', 'West African trade & peace', 'Co-founded by Gowon; hosts Abuja HQ & Court'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Concentric Foreign Policy Rings',
      ascii: `  ┌──────────────────────────────────────────┐
  │  Global Arena (UN, Commonwealth, OPEC)   │
  │   ┌──────────────────────────────────┐   │
  │   │   Continent (African Union)      │   │
  │   │   ┌──────────────────────────┐   │   │
  │   │   │  West Africa (ECOWAS)    │   │   │
  │   │   │   ┌──────────────────┐   │   │   │
  │   │   │   │     NIGERIA      │   │   │   │
  │   │   │   └──────────────────┘   │   │   │
  │   │   └──────────────────────────┘   │   │
  │   └──────────────────────────────────┘   │
  └──────────────────────────────────────────┘`,
      description: 'Prioritizes homeland borders and West Africa first, then Africa broadly, before global coalitions.',
    },
    workedExamples: [
      {
        problem: 'Explain Section 12 of Nigeria’s 1999 Constitution regarding international treaties.',
        steps: [
          'The President negotiates and signs international treaties on Nigeria’s behalf.',
          'However, Section 12 stipulates that NO treaty between the Federation and any other country has domestic force of law unless enacted into law by the National Assembly.',
        ],
        answer: 'International treaties signed by the Executive require National Assembly domestication to apply domestically.',
      },
      {
        problem: 'Give three reasons Nigeria values regional and multilateral membership despite high dues.',
        steps: [
          'Collective Security: ECOWAS and AU stabilize border coups, refugees, and Sahel terrorism jointly.',
          'Larger Trade Markets: Regional free movement widens markets for Nigerian banks and manufacturers.',
          'Specialized UN/Commonwealth Aid: WHO vaccines, UNICEF schooling, and diplomatic training bolster domestic budgets.',
        ],
        answer: 'Collective border security, expanded regional trade, and specialized technical/humanitarian support.',
      },
    ],
    keyPoints: [
      'Nigeria joined the UN in October 1960 as its 99th member',
      'Treaties require National Assembly domestication under Section 12 of the 1999 Constitution',
      'Concentric circles prioritize Nigeria → ECOWAS → Africa → World',
      'Nigeria co-founded both OAU (1963) and ECOWAS (1975)',
      'Multilateral memberships balance sovereign equality with collective security',
    ],
    topicSummary:
      'Sovereignty empowers Nigeria to anchor domestic constitutional order while exercising leadership across ECOWAS, the African Union, the Commonwealth, and the United Nations.',
    practiceQuestions: [
      { question: 'As which numbered member did Nigeria join the United Nations in October 1960?', answer: 'The 99th member.', explanation: 'Admitted on October 7, 1960, six days after Independence.' },
      { question: 'Who must domesticate an international treaty before it becomes enforceable inside Nigeria?', answer: 'The National Assembly.', explanation: 'Required under Section 12 of the 1999 Constitution.' },
      { question: 'What is the concentric-circles model of Nigerian foreign policy?', answer: 'Prioritizing national security first, then West Africa (ECOWAS), Africa (AU), and finally the wider world.', explanation: 'Aligns scarce diplomatic resources with immediate interests.' },
      { question: 'Which Nigerian diplomat served two terms as Commonwealth Secretary-General (1990–2000)?', answer: 'Chief Emeka Anyaoku.', explanation: 'First African to head the modern Commonwealth Secretariat.' },
      { question: 'State one major limitation of international organizations in enforcing peace.', answer: 'Member states guard sovereignty fiercely and sometimes refuse funding or troop commitments.', explanation: 'Organizations lack independent tax powers or standing taxes without member consent.' },
      { question: 'Where is the permanent Secretariat/Commission headquarters of ECOWAS located?', answer: 'Abuja, Nigeria.', explanation: 'Relocated from Lagos to Abuja.' },
    ],
  },
  {
    id: 'sss-government-t3-s1',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Third Term',
    order: 18,
    title: 'Nigerian Foreign Policy & Non-Alignment',
    summary:
      'Determinants of foreign policy, Africa as centrepiece, Non-Alignment during the Cold War, Anglo-Nigerian Defence Pact cancellation, and Citizen Diplomacy.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Foreign policy defines how a sovereign nation safeguards security, trade, and diaspora citizens abroad. Since Sir Abubakar Tafawa Balewa’s 1960 address declaring Africa the cornerstone of Nigeria’s diplomacy, Nigeria navigated Cold War superpower rivalry through Non-Alignment while confronting colonialism and Apartheid boldly.',
    definitions: [
      { term: 'Foreign Policy', meaning: 'A state’s strategy and guiding principles regulating political, economic, and security interactions with foreign nations and international bodies.' },
      { term: 'Non-Alignment', meaning: 'Refusal to join permanent Cold War military blocs (US-led NATO vs Soviet Warsaw Pact), judging international issues strictly on merit and national interest.' },
      { term: 'Africa as Centrepiece', meaning: 'Consistent Nigerian policy principle dedicating primary diplomatic, financial, and military support to African unity, liberation, and peace.' },
      { term: 'National Interest', meaning: 'Core survival priorities guiding foreign choices—territorial integrity, economic prosperity, citizen safety, and domestic stability.' },
      { term: 'Citizen Diplomacy', meaning: 'Modern foreign-policy orientation prioritizing the dignity, welfare, and consular protection of Nigerian citizens living or travelling abroad.' },
    ],
    formulas: [
      { label: 'Foreign Policy Determinants', expression: 'Geography + Economy/Oil + Population + Military Strength + Leadership + Domestic Politics', notes: 'Wait: domestic instability shrinks foreign diplomatic credibility immediately!' },
      { label: 'Non-Alignment Principle', expression: 'Non-Aligned ≠ Neutral Isolation: Free to trade/befriend BOTH East & West without military pacts!', notes: 'Proved in 1962 when Nigerian student protests forced Balewa to abrogate the Anglo-Nigerian Defence Pact.' },
    ],
    sections: [
      {
        heading: 'Factors Shaping Foreign Policy & "Africa as Centrepiece"',
        paragraphs: [
          'Every country’s foreign options stem from internal realities: Nigeria’s huge population, strategic West African coastline, and crude-oil revenues gave it leverage in the 1970s (e.g., Murtala/Obasanjo recognizing Angola’s MPLA against US wishes and nationalizing British Petroleum assets in 1979 to hasten Zimbabwe’s independence!).',
          'Under "Africa as Centrepiece" (anchored in Section 19 of the 1999 Constitution), Nigeria led anti-Apartheid boycotts (including the 1976 Montreal & 1986 Edinburgh Games boycotts), poured funds into liberation movements in Southern Africa, established the Technical Aid Corps (TAC, 1987) sending free Nigerian doctors/teachers to Africa/Caribbean, and led ECOMOG peacekeeping.',
        ],
      },
      {
        heading: 'Non-Alignment During the Cold War & Contemporary Shifts',
        paragraphs: [
          'Though Balewa’s 1960–66 administration tilted economically toward Britain and the West—even briefly signing the 1960 Anglo-Nigerian Defence Pact before fierce domestic student outcry forced its cancellation in 1962—the Civil War (1967–70) taught Nigeria to diversify arms and trade toward the USSR while remaining strictly Non-Aligned.',
          'Post-Cold War Nigerian foreign policy evolved through Economic Diplomacy (attracting investment and debt relief under Obasanjo) and Citizen Diplomacy (defending Nigerians against xenophobia and evacuating stranded citizens from Sudan/Libya).',
        ],
      },
    ],
    typesList: [
      { name: 'Pro-Western Balewa Phase (1960–66)', description: 'Cautious pro-Commonwealth trade alongside UN Congo peacekeeping and OAU co-founding.', example: '1962 abrogation of Anglo-Nigerian Defence Pact.' },
      { name: 'Dynamic Radical Phase (1975–79)', description: 'Assertive oil-backed confrontation against colonialism & Apartheid (Murtala/Obasanjo).', example: '1975 Angola MPLA recognition & 1979 BP nationalization.' },
      { name: 'Economic & Citizen Diplomacy (1999–present)', description: 'Paris Club debt cancellation ($18B in 2005), diaspora protection, anti-terror coalitions.', example: 'MNJTF Lake Chad cooperation & TAC volunteers.' },
    ],
    characteristics: [
      'Non-alignment rejects permanent military alliances while actively mediating peace',
      'Nigeria severed ties with France (1961) over Sahara nuclear tests and Israel (1973–1992) per OAU resolution',
      'Technical Aid Corps (TAC) projects soft power by sending skilled Nigerian professionals abroad',
      'Section 19 of the 1999 Constitution commits Nigeria to African integration and international law',
    ],
    advantages: [
      'Non-alignment preserved independence to receive Western trade and Soviet military aid when needed',
      'Assertive anti-colonial support accelerated freedom in Angola, Zimbabwe, and South Africa',
      'Technical Aid Corps and debt diplomacy raised Nigeria’s global prestige',
    ],
    disadvantages: [
      'Over-generous African altruism often yielded little diplomatic reciprocity during Nigerian crises',
      'Abacha-era human rights abuses (1995) triggered Commonwealth suspension and sanctions',
      'Weak domestic industry reduces economic leverage compared to oil-price swings',
    ],
    table: {
      title: 'Evolution of Nigeria’s Foreign Policy Phases',
      headers: ['Period / Leaders', 'Key Hallmarks', 'Iconic Action'],
      rows: [
        ['1960–1966 (Balewa)', 'Conservative Non-Alignment; African unity', 'Co-founded OAU (1963); scrapped UK Defence Pact (1962)'],
        ['1970–1975 (Gowon)', 'Post-war reconciliation & sub-regional unity', 'Co-founded ECOWAS (1975); opened ties with USSR/China'],
        ['1975–1979 (Murtala/Obasanjo)', 'Radical assertive Afrocentrism', 'Backed Angola MPLA; nationalized BP (1979) for Zimbabwe'],
        ['1999–2007 (Obasanjo)', 'Democratic re-entry & Economic Diplomacy', 'Secured $18B Paris Club debt relief; co-launched AU/NEPAD'],
      ],
    },
    diagram: {
      title: 'Non-Alignment Balancing Stance (Cold War)',
      ascii: `  Western Bloc (USA / NATO) ◄──── Independent ────► Eastern Bloc (USSR / Warsaw)
                                   Judging Issues
                                  on National Merit`,
      description: 'Non-aligned states avoided military bloc entanglement while engaging both sides diplomatically.',
    },
    workedExamples: [
      {
        problem: 'Explain four concrete actions proving Africa was the centrepiece of Nigerian foreign policy.',
        steps: [
          'Anti-Apartheid & Liberation Funding: Financed ANC/SWAPO and boycotted 1976 Olympics & 1986 Commonwealth Games over South African links.',
          'Angola & Zimbabwe Breakthroughs: Murtala recognized MPLA (1975) and Obasanjo nationalized BP assets (1979) forcing Lancaster House talks.',
          'Peacekeeping Leadership: Bankrolled ECOMOG troops in Liberia and Sierra Leone to restore elected governments.',
          'Technical Aid Corps (TAC): Dispatched thousands of Nigerian doctors, teachers, and engineers to sister African states at Nigeria’s expense.',
        ],
        answer: 'Anti-Apartheid boycotts/funding, Angola/Zimbabwe interventions, ECOMOG peacekeeping, and Technical Aid Corps.',
      },
      {
        problem: 'Why did Nigerian youths and opposition force cancellation of the Anglo-Nigerian Defence Pact in 1962?',
        steps: [
          'Signed quietly at independence (1960), the pact allowed British military staging/overflight bases inside Nigeria.',
          'Students and opposition feared it compromised sovereignty and pulled Nigeria into Western Cold War bases—contradicting Non-Alignment.',
        ],
        answer: 'Seen as neocolonial military dependence violating Non-Alignment and national sovereignty.',
      },
    ],
    keyPoints: [
      'Non-alignment means avoiding permanent superpower military blocs, NOT passive isolation',
      'Africa has remained the stated centrepiece of Nigeria’s foreign policy since 1960',
      'Domestic economy, oil wealth, geography, and internal stability determine foreign clout',
      '1962 Anglo-Nigerian Defence Pact cancellation protected genuine non-alignment',
      '1979 BP nationalization and ECOMOG peacekeeping remain landmarks of Afrocentric diplomacy',
    ],
    topicSummary:
      'Nigeria’s foreign policy balances National Interest and Non-Alignment with Afrocentric leadership—spanning liberation support, ECOMOG peacekeeping, and Citizen Diplomacy.',
    practiceQuestions: [
      { question: 'Define "Non-Alignment" in international politics.', answer: 'Refusal to join permanent rival superpower military blocs while judging global issues independently.', explanation: 'Adopted by newly independent African/Asian states during the Cold War.' },
      { question: 'Which military pact did Nigeria cancel in 1962 following nationwide student protests?', answer: 'The Anglo-Nigerian Defence Pact.', explanation: 'Criticized as incompatible with sovereign non-alignment.' },
      { question: 'Name the Nigerian program established in 1987 to send skilled volunteer professionals abroad to African and Caribbean states.', answer: 'Technical Aid Corps (TAC).', explanation: 'Key instrument of Nigerian soft-power diplomacy.' },
      { question: 'Why did Nigeria nationalize British Petroleum (BP) assets in August 1979?', answer: 'To pressure Britain into granting genuine majority-rule independence to Zimbabwe.', explanation: 'Precipitated the Lancaster House conference.' },
      { question: 'State three major determinants of a country’s foreign policy.', answer: 'Economic strength/resources, geographical location/population, and domestic political stability (plus military capability).', explanation: 'Internal strength backs external diplomacy.' },
      { question: 'What is "Citizen Diplomacy"?', answer: 'Foreign policy prioritizing the welfare, rights, and consular protection of citizens at home and in the diaspora.', explanation: 'Shifts diplomacy toward direct citizen benefit.' },
    ],
  },
  {
    id: 'sss-government-t3-s2',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Third Term',
    order: 19,
    title: 'ECOWAS: Organs, Aims & Achievements',
    summary:
      '1975 Treaty of Lagos, ECOWAS institutions (Authority, Commission, Parliament, Court), ECOMOG peacekeeping, Free Movement Protocol, and trade integration hurdles.',
    readMinutes: 16,
    notes: [],
    introduction:
      'West Africa’s 15 coastal and Sahelian nations share families, rivers, markets, and security threats across colonial borders drawn by European powers. Co-championed by Nigeria’s Yakubu Gowon and Togo’s Gnassingbé Eyadéma in May 1975, ECOWAS unites Anglophone, Francophone, and Lusophone West Africa into one regional community.',
    definitions: [
      { term: 'ECOWAS', meaning: 'Economic Community of West African States—founded by the Treaty of Lagos on May 28, 1975 (revised in Cotonou, 1993) to foster regional integration.' },
      { term: 'Authority of Heads of State and Government', meaning: 'Supreme decision-making organ of ECOWAS meeting annually to set policy directives and rotate Chairmanship.' },
      { term: 'ECOWAS Commission (Abuja)', meaning: 'Permanent executive secretariat (transformed from Executive Secretariat in 2007) implementing Council directives and treaties.' },
      { term: 'Protocol on Free Movement', meaning: 'Landmark 1979 ECOWAS treaty permitting community citizens visa-free 90-day travel and residence across member states using the ECOWAS passport.' },
      { term: 'ECOMOG', meaning: 'ECOWAS Monitoring Group—West Africa’s pioneering sub-regional ceasefire peacekeeping force deployed first to Liberia (1990) and Sierra Leone (1997).' },
    ],
    formulas: [
      { label: 'Core ECOWAS Pillars', expression: 'Common Market + Free Movement + Infrastructure + Regional Peace (ECOMOG)', notes: 'Original 16 founders: Mauritania withdrew (2000); recent Mali/Niger/Burkina withdrawal challenges regional cohesion.' },
      { label: 'Five Key Organs', expression: 'Authority of Heads | Council of Ministers | ECOWAS Commission | Parliament | Community Court', notes: 'Wait: Commission, Parliament, and Court of Justice ALL sit in Abuja, Nigeria!' },
    ],
    sections: [
      {
        heading: 'Principal Organs, Objectives & Major Achievements',
        paragraphs: [
          'ECOWAS aims to eliminate customs tariffs on regional goods (ETLS), harmonize agricultural/industrial policy, build a single regional currency ("Eco"), enable free movement of citizens and capital, and defend constitutional democracy.',
          'Major achievements include: (1) Visa-free 90-day movement & ECOWAS Brown Card motor insurance; (2) Stopping brutal civil wars in Liberia and Sierra Leone through ECOMOG and restoring democracy in The Gambia (2017); (3) Shared regional infrastructure (West African Gas Pipeline, Abidjan–Lagos highway, regional power pool); and (4) Landmark human-rights judgments by the ECOWAS Community Court of Justice.',
        ],
      },
      {
        heading: 'Persistent Problems Hindering Deep West African Integration',
        paragraphs: [
          'Why has ECOWAS still struggled to reach full European-Union-style common-currency union? First, Linguistic & Monetary Division—Anglophone currencies (Naira, Cedi) vs Francophone CFA Franc tied to Euro/France. Second, Identical Primary Exports (cocoa, oil, gold) create low formal intra-regional trade (~10%). Third, Unpaid member dues leave Nigeria carrying disproportionate funding burdens. Fourth, Resurgent military coups, Sahel terrorism, and unofficial border checkpoints delay smooth trade.',
        ],
      },
    ],
    typesList: [
      { name: 'Executive & Policy Organs', description: 'Authority of Heads of State, Council of Ministers, and Abuja ECOWAS Commission.', example: 'Meets twice yearly in ordinary/extraordinary summits.' },
      { name: 'Democratic & Judicial Organs', description: 'ECOWAS Parliament (advisory/oversight) and Community Court of Justice (binding rights rulings).', example: 'Citizens can sue states directly at the Abuja Court!' },
      { name: 'Security Architecture (ECOMOG / Standby Force)', description: 'Rapid conflict mediation and military deterrence against coups and wars.', example: 'Restored elected President Kabbah in Sierra Leone (1998).' },
    ],
    characteristics: [
      'Founded May 28, 1975 in Lagos via leadership of Gowon (Nigeria) and Eyadéma (Togo)',
      'Revised 1993 Cotonou Treaty introduced Community Levy (0.5% import tax) and peacekeeping mandate',
      'Nigeria serves as political, demographic, and financial powerhouse (~50%+ of regional GDP)',
      'Common ECOWAS Passport allows 90-day visa-free stay across member borders',
    ],
    advantages: [
      'Visa-free regional travel and Brown Card simplify cross-border business and study',
      'ECOMOG pioneered "African solutions to African conflicts" saving thousands of lives',
      'ECOWAS Court protects human rights even when domestic courts stall',
    ],
    disadvantages: [
      'CFA Franc vs independent currencies stalls monetary union ("Eco")',
      'Frequent border extortions and poor cross-border rail choke legal intra-regional trade',
      'Unpaid dues and political coups test unity and enforcement powers',
    ],
    table: {
      title: 'Major ECOWAS Organs & Locations',
      headers: ['Organ', 'Composition / Role', 'Headquarters'],
      rows: [
        ['Authority of Heads of State', 'Supreme policy summit of Presidents', 'Rotating summits'],
        ['Council of Ministers', 'Foreign/Finance Ministers overseeing budget & agenda', 'Rotating / Abuja'],
        ['ECOWAS Commission', 'Permanent administrative executive (President + Commissioners)', 'Abuja, Nigeria'],
        ['ECOWAS Parliament & Court', '115-seat advisory assembly / Human-rights & treaty tribunal', 'Abuja, Nigeria'],
        ['EBID (Investment Bank)', 'Finances regional roads, energy, and private projects', 'Lomé, Togo'],
      ],
    },
    diagram: {
      title: 'ECOWAS Structural Hierarchy',
      ascii: `  Authority of Heads of State & Government (Supreme)
                   │
          Council of Ministers
                   │
    ECOWAS Commission (Execution) ◄─── Parliament / Community Court / EBID Bank`,
      description: 'Summit directives pass down through Ministerial Council to the Abuja Commission for execution.',
    },
    workedExamples: [
      {
        problem: 'Highlight four notable achievements of ECOWAS since 1975.',
        steps: [
          'Free Movement & Passport: Abolished 90-day travel visas across West Africa alongside the ECOWAS passport and Brown Card vehicle insurance.',
          'Peacekeeping (ECOMOG): Ended civil wars in Liberia and Sierra Leone and restored constitutional rule in Guinea-Bissau and The Gambia.',
          'Shared Infrastructure: Built the West African Gas Pipeline (Nigeria→Benin→Togo→Ghana) and regional electricity interconnectors.',
          'Community Court of Justice: Enabled citizens directly to challenge rights violations across member borders.',
        ],
        answer: 'Free movement protocol, ECOMOG peacekeeping, regional energy/road projects, and ECOWAS Court.',
      },
      {
        problem: 'State four obstacles slowing ECOWAS economic integration.',
        steps: [
          'Currency Fragmentation: CFA Franc bloc vs floating Naira/Cedi stalls common currency ("Eco").',
          'Dependence on Former Colonial Powers & Rival Agreements.',
          'Parallel Primary Goods & Smuggling: Neighbours export similar cocoa/crude rather than complementary manufactured goods.',
          'Military Coups, Border Extortion & Unpaid Member Dues.',
        ],
        answer: 'Multiple currencies, colonial ties, similar primary exports, coups, and unpaid financial dues.',
      },
    ],
    keyPoints: [
      'Founded May 28, 1975 via Treaty of Lagos (Gowon & Eyadéma); revised 1993',
      'Secretariat became ECOWAS Commission (Abuja); EBID Investment Bank sits in Lomé',
      'Protocol on Free Movement grants 90-day visa-free entry across member states',
      'ECOMOG led historic peacekeeping in Liberia (1990) and Sierra Leone (1997)',
      'CFA Franc vs Naira/Cedi split and poor road/rail links slow trade union',
    ],
    topicSummary:
      'ECOWAS advances West African integration through visa-free movement, ECOMOG peacekeeping, and Abuja institutions while confronting currency splits and political instability.',
    practiceQuestions: [
      { question: 'When and where was ECOWAS formally established?', answer: 'May 28, 1975, in Lagos, Nigeria.', explanation: 'Via the Treaty of Lagos.' },
      { question: 'Name the two West African heads of state credited with initiating ECOWAS.', answer: 'General Yakubu Gowon (Nigeria) and President Gnassingbé Eyadéma (Togo).', explanation: 'Championed the Lagos Treaty across Anglophone/Francophone divides.' },
      { question: 'Which organ is the highest decision-making authority of ECOWAS?', answer: 'The Authority of Heads of State and Government.', explanation: 'Comprises all member-state Presidents/Heads of State.' },
      { question: 'What does ECOMOG stand for, and where was it first deployed in 1990?', answer: 'ECOWAS Monitoring Group; first deployed to Liberia.', explanation: 'Prevented total collapse during Liberia’s civil war.' },
      { question: 'State two benefits West African citizens enjoy under the ECOWAS Free Movement Protocol.', answer: '90-day visa-free entry and regional travel using the ECOWAS Passport (plus Brown Card motor insurance).', explanation: 'Facilitates regional commerce and study.' },
      { question: 'Why has West Africa struggled to launch its planned single currency ("Eco")?', answer: 'Divergent inflation/fiscal deficits and split loyalty between the CFA Franc bloc and independent currencies like Naira/Cedi.', explanation: 'Economic convergence criteria remain unmet simultaneously.' },
    ],
  },
  {
    id: 'sss-government-t3-s3',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Third Term',
    order: 20,
    title: 'African Union (OAU → AU) Overview',
    summary:
      'From 1963 OAU Casablanca/Monrovia compromise to 2002 African Union (Durban), OAU/AU organs, NEPAD & AfCFTA, anti-colonial triumphs, and non-interference reform.',
    readMinutes: 16,
    notes: [],
    introduction:
      'As African colonies gained freedom around 1960, leaders split between Kwame Nkrumah’s radical "United States of Africa Now" (Casablanca Group) and gradual sovereign cooperation (Monrovia Group). Compromise birthed the OAU in 1963—and its historic 2002 transformation into the stronger, development-driven African Union (AU).',
    definitions: [
      { term: 'OAU (Organization of African Unity, 1963)', meaning: 'Continental body founded May 25, 1963 in Addis Ababa by 32 independent states to eradicate colonialism and defend territorial sovereignty.' },
      { term: 'Casablanca vs Monrovia Blocs', meaning: 'Casablanca (Ghana, Guinea, Egypt) sought instant political union; Monrovia (Nigeria, Liberia, Senegal) favoured gradual functional cooperation and state sovereignty.' },
      { term: 'African Union (AU, 2002)', meaning: 'Successor body launched in Durban (July 2002) following the 1999 Sirte Declaration, replacing strict OAU non-interference with economic integration, democracy, and peacekeeping.' },
      { term: 'Article 4(h) Right to Intervene', meaning: 'Landmark AU rule allowing Union military intervention inside member states during genocide, war crimes, or crimes against humanity (impossible under old OAU!).' },
      { term: 'AfCFTA & NEPAD', meaning: 'African Continental Free Trade Area (single market across 55 AU states) and New Partnership for Africa’s Development.' },
    ],
    formulas: [
      { label: 'OAU 1963 Compromise Formula', expression: 'Casablanca (Radical Union) + Monrovia (Sovereignty)  ──►  OAU Charter (Addis Ababa, 1963)', notes: 'Monrovia’s respect for colonial boundaries & non-interference won in 1963; AU softened it in 2002!' },
      { label: 'Key AU Institutions', expression: 'Assembly of Heads | Executive Council | AU Commission (Addis) | Pan-African Parliament | Peace & Security Council', notes: 'Pan-African Parliament sits in Midrand, South Africa!' },
    ],
    sections: [
      {
        heading: 'From OAU Liberation Triumphs to the 2002 AU Reform',
        paragraphs: [
          'OAU’s finest achievement was liberating the entire continent from European colonialism and White-minority rule—funding liberation movements in Guinea-Bissau, Angola, Mozambique, Zimbabwe, Namibia, and Apartheid South Africa (1994). It also mediated border disputes peacefully (Algeria–Morocco, Kenya–Somalia) and created the African Development Bank (AfDB).',
          'However, OAU’s rigid "Non-Interference in Internal Affairs" clause blinded it while Idi Amin, Bokassa, and the 1994 Rwandan Genocide butchered citizens! Therefore, African leaders launched the African Union (AU) in 2002 with a Peace and Security Council, automatic suspension for unconstitutional coups, NEPAD governance peer reviews (APRM), and Article 4(h) intervention powers.',
        ],
      },
      {
        heading: 'AU Economic Vision (AfCFTA) & Remaining Challenges',
        paragraphs: [
          'Modern AU institutions mirror wider democracy: the AU Commission (Addis Ababa) drives executive programs, the Pan-African Parliament (Midrand) voices citizens, the African Court on Human and Peoples’ Rights sits in Arusha, and AfCFTA (headquartered in Accra) builds the world’s largest free-trade area by participating countries.',
          'Still, AU remains hampered by dependency on EU/US donor funds for security budgets, slow domestic implementation of AU charters, overlapping regional blocs (ECOWAS/SADC/EAC), and frequent military coups testing enforcement consistency.',
        ],
      },
    ],
    typesList: [
      { name: 'OAU Liberation Committee', description: 'Coordinated weapons, funds, and diplomacy freeing Southern Africa.', example: 'Namibia (1990) & South Africa majority rule (1994).' },
      { name: 'AU Peace & Security Council (PSC)', description: '15-member standing organ authorizing peacekeepers (e.g., AMISOM/ATMIS) and suspending coup regimes.', example: 'Zero-tolerance policy for military coups.' },
      { name: 'Pan-African Parliament & AfCFTA', description: 'Continental legislative forum (Midrand) and continental trade pact (Accra HQ).', example: 'Cuts tariffs across 54–55 AU members.' },
    ],
    characteristics: [
      'May 25 is celebrated annually across Africa as Africa Day (OAU founding, 1963)',
      'AU headquarters remains Addis Ababa, Ethiopia; Pan-African Parliament sits in Midrand, South Africa',
      'AU rejects strict silence on genocide via Article 4(h) intervention mandate',
      'Nigeria’s Olusegun Obasanjo and Thabo Mbeki co-championed NEPAD and the AU launch',
    ],
    advantages: [
      'Completed total political decolonization across Africa by 1994',
      'Replaced "dictators’ club" silence with Peace & Security Council and anti-coup suspensions',
      'AfCFTA promises booming intra-African manufacturing and digital trade',
    ],
    disadvantages: [
      'Heavy reliance on external foreign donors to finance peacekeeping budgets',
      'Slow member-state ratification of continental treaties and free-movement protocols',
      'Repeated military coups and external superpower competition divide common AU positions',
    ],
    table: {
      title: 'Comparing Old OAU (1963) vs Modern AU (2002)',
      headers: ['Dimension', 'OAU (1963–2002)', 'African Union (2002–Present)'],
      rows: [
        ['Primary Priority', 'Anti-colonialism & state sovereignty', 'Economic integration, peace, & democracy'],
        ['Internal Atrocities', 'Strict Non-Interference (Article III)', 'Right to Intervene in genocide/coups (Art. 4h)'],
        ['Security Organ', 'Weak ad-hoc mediation only', 'Standing 15-member Peace & Security Council'],
        ['Economic Vision', 'Minimal trade union progress', 'AfCFTA single continental market + NEPAD'],
      ],
    },
    diagram: {
      title: 'OAU → AU Institutional Evolution',
      ascii: `  1963 (Addis Ababa): Casablanca + Monrovia ──► OAU (Decolonization Triumph)
                                                       │ (1999 Sirte → 2002 Durban)
  Today: African Union (AU) ──► Peace & Security Council + Pan-African Parliament + AfCFTA`,
      description: 'AU expanded OAU’s political liberation mandate into peacekeeping and continental economic integration.',
    },
    workedExamples: [
      {
        problem: 'Explain three structural weaknesses that forced African leaders to replace the OAU with the AU in 2002.',
        steps: [
          'Strict Non-Interference: OAU watched helplessly during Idi Amin’s atrocities and the 1994 Rwandan Genocide.',
          'Absence of Enforcement/Standing Force: OAU lacked a Peace & Security Council or standby force to halt wars.',
          'Post-Liberation Shift Needed: After South Africa’s 1994 liberation, Africa needed economic trade integration (AfCFTA) rather than merely anti-colonial solidarity.',
        ],
        answer: 'Blind non-interference, lack of standing security enforcement, and urgent need for economic integration after 1994.',
      },
      {
        problem: 'Contrast the Casablanca and Monrovia groups prior to the May 1963 OAU summit.',
        steps: [
          'Casablanca Group (Ghana, Guinea, Mali, Egypt, Morocco): Demanded immediate political federation, single African army, and joint Parliament.',
          'Monrovia Group (Nigeria, Liberia, Senegal, Ethiopia): Insisted on preserving colonial borders, sovereign equality, and gradual economic/technical cooperation.',
        ],
        answer: 'Casablanca pushed immediate political federation; Monrovia backed sovereign equality and gradual unity.',
      },
    ],
    keyPoints: [
      'OAU founded May 25, 1963 in Addis Ababa by compromising Casablanca & Monrovia views',
      'Nigeria led the moderate Monrovia bloc favouring sovereign equality',
      'OAU’s greatest triumph was liberating all African territories including Apartheid South Africa (1994)',
      'AU launched July 2002 (Durban) with Peace & Security Council and Article 4(h) intervention against genocide/coups',
      'AU HQ is Addis Ababa; Pan-African Parliament sits in Midrand (SA); AfCFTA Secretariat in Accra',
    ],
    topicSummary:
      'Transforming from the anti-colonial OAU (1963) to the integration-driven African Union (2002) equipped Africa with coup suspensions, peacekeeping, and AfCFTA.',
    practiceQuestions: [
      { question: 'Give the exact founding date and city of the Organization of African Unity (OAU).', answer: 'May 25, 1963, in Addis Ababa, Ethiopia.', explanation: 'Commemorated yearly as Africa Day.' },
      { question: 'Which pre-1963 ideological group did Nigeria belong to—Casablanca or Monrovia?', answer: 'The Monrovia Group.', explanation: 'Advocated gradual functional unity and respect for existing borders.' },
      { question: 'In which city and year was the African Union (AU) formally inaugurated?', answer: 'Durban, South Africa, in July 2002.', explanation: 'Following the 1999 Sirte Declaration and 2000 Lomé Constitutive Act.' },
      { question: 'How did AU’s Article 4(h) alter old OAU policy on internal state crises?', answer: 'It empowered the AU to intervene militarily during war crimes, genocide, or crimes against humanity.', explanation: 'Ended absolute silence behind "non-interference".' },
      { question: 'Where is the Pan-African Parliament located?', answer: 'Midrand, South Africa.', explanation: 'Distinct from the AU Commission in Addis Ababa.' },
      { question: 'What does AfCFTA stand for?', answer: 'African Continental Free Trade Area.', explanation: 'Eliminates tariffs across AU member states to boost intra-African trade.' },
    ],
  },
  {
    id: 'sss-government-t3-s4',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Third Term',
    order: 21,
    title: 'Commonwealth of Nations & Nigeria',
    summary:
      'Origins from British Empire (1931 Statute of Westminster & 1949 London Declaration), shared institutions, Nigeria’s 1995 suspension & 1999 return, and challenges.',
    readMinutes: 15,
    notes: [],
    introduction:
      'How can republics like Nigeria and India sit alongside Canada, Australia, and even non-British Rwanda inside an association symbolized by the British Monarch? Tracing the evolution from British Empire to today’s voluntary 56-member Commonwealth of Nations explains Nigeria’s diplomatic ties, scholarships, and human-rights suspensions.',
    definitions: [
      { term: 'Commonwealth of Nations', meaning: 'Voluntary association of 56 mostly former British colonies and independent nations cooperating in democracy, trade, law, and education.' },
      { term: '1931 Statute of Westminster', meaning: 'British Act recognizing autonomous Dominions (Canada, Australia, etc.) as equal in status with Britain under the Crown.' },
      { term: '1949 London Declaration', meaning: 'Milestone permitting independent REPUBLICS (starting with India) to remain full Commonwealth members acknowledging the Monarch solely as symbolic Head.' },
      { term: 'High Commissioner', meaning: 'Title given to diplomatic ambassadors exchanged BETWEEN two Commonwealth countries instead of "Ambassador".' },
      { term: 'Harare Declaration (1991)', meaning: 'Commonwealth benchmark committing members to democracy, human rights, independent courts, and rule of law—basis for Nigeria’s 1995 suspension.' },
    ],
    formulas: [
      { label: 'Colonial → Modern Evolution', expression: 'British Empire ──► Dominions (1931) ──► Republics Admitted (1949) ──► Modern 56-Member Association', notes: 'Wait: Even non-British former colonies like Mozambique and Rwanda joined voluntarily!' },
      { label: 'Key Principle', expression: 'Voluntary Equality: NO legal constitution/treaty forcing obedience—decisions run by consensus!', notes: 'Secretariat sits in Marlborough House, London (headed 1990–2000 by Nigeria’s Emeka Anyaoku).' },
    ],
    sections: [
      {
        heading: 'From Empire to Voluntary Association & Nigeria’s History',
        paragraphs: [
          'The 1949 London Declaration modernized the Commonwealth so nations becoming republics—like Nigeria in 1963—did NOT lose membership; they simply recognized King Charles III (previously Queen Elizabeth II) as symbolic "Head of the Commonwealth" rather than their domestic Head of State.',
          'Nigeria joined upon Independence in 1960, hosted the historic 1966 Lagos summit on Rhodesia, expelled Apartheid South Africa (1961) alongside allies, and proudly saw Chief Emeka Anyaoku elected Secretary-General (1990–2000). Conversely, after General Abacha executed Ken Saro-Wiwa and eight Ogoni activists during the November 1995 Auckland Summit, the Commonwealth SUSPENDED Nigeria for breaching the 1991 Harare Declaration until democracy returned in May 1999.',
        ],
      },
      {
        heading: 'Benefits & Limitations of Commonwealth Membership',
        paragraphs: [
          'Members benefit hugely from: Commonwealth Scholarships and Fellowships in UK/Canadian/Australian universities, shared English common law and parliamentary practices, preferential technical grants (CFTC), credible Election Observer Missions, and cultural unity showcased every four years at the Commonwealth Games.',
          'Critics point out key limits: Britain’s post-1973 pivot toward Europe diluted trade tariff preferences; members hold NO binding collective army or sanction enforcement; and fierce disputes erupt periodically over visa hurdles and colonial reparations.',
        ],
      },
    ],
    typesList: [
      { name: 'Commonwealth Secretariat', description: 'Marlborough House (London) nerve centre coordinating CHOGM summits and development grants.', example: 'CFTC technical advisers.' },
      { name: 'CHOGM (Heads of Government Meeting)', description: 'Biennial summit rotating across member capitals taking consensus policy stands.', example: 'Suspended Nigeria at 1995 Auckland CHOGM.' },
      { name: 'Commonwealth Ministerial Action Group (CMAG)', description: 'Democracy watchdog penalizing coups and grave Harare-principle breaches.', example: 'Suspends regimes violating democratic norms.' },
    ],
    characteristics: [
      'Voluntary membership with zero rigid charter—no member can be coerced against its will',
      'Exchanges High Commissioners instead of Ambassadors among member capitals',
      'Shares common legal heritage (Common Law), Westminster habits, and English language',
      'Accepts non-British nations committed to its values (Mozambique, Rwanda, Togo, Gabon)',
    ],
    advantages: [
      'Thousands of Nigerian scholars earned funded Commonwealth postgraduate degrees abroad',
      'Democratic pressure (CMAG/Harare rules) helped isolate 1990s military dictatorship and Apartheid',
      'Shared Common Law and English facilitate business, legal exchange, and sports (Commonwealth Games)',
    ],
    disadvantages: [
      'Lacks military or binding trade enforcement unlike EU or ECOWAS customs blocks',
      'Weakened preferential tariff benefits after Britain prioritized European/global trade',
      'Strict immigration barriers between wealthy and developing members fuel resentment',
    ],
    table: {
      title: 'Key Commonwealth Terms & Dates',
      headers: ['Milestone / Term', 'Date / Role', 'Significance to Nigeria'],
      rows: [
        ['Statute of Westminster', '1931', 'Created sovereign equal Dominions under Crown'],
        ['London Declaration', '1949', 'Allowed Republics (like 1963 Nigeria) to remain full members'],
        ['Harare Declaration', '1991', 'Tied membership to democracy & human rights'],
        ['Nigeria Suspension / Return', '1995–1999', 'Suspended over Saro-Wiwa execution; restored upon 1999 democracy'],
      ],
    },
    diagram: {
      title: 'Diplomatic Representation Distinction',
      ascii: `  Nigeria  ◄── High Commissioner ──► Ghana / UK / Canada (Inside Commonwealth)
  Nigeria  ◄── Ambassador        ──► USA / France / China (Non-Commonwealth)`,
      description: 'Commonwealth countries exchange High Commissioners rather than Ambassadors to symbolize shared fellowship.',
    },
    workedExamples: [
      {
        problem: 'Explain three major reasons Nigeria was suspended from the Commonwealth in November 1995 and reinstated in 1999.',
        steps: [
          'Execution of the Ogoni Nine (Ken Saro-Wiwa and activists) after a flawed military tribunal breached the 1991 Harare Declaration on human rights.',
          'Annulment of the June 12, 1993 election and suppression of opposition parties violated democratic norms.',
          'Upon civilian transition and inauguration of President Obasanjo in May 1999, full membership resumed immediately.',
        ],
        answer: 'Violation of Harare human-rights/democracy standards under Abacha (1995); lifted upon 1999 civilian transition.',
      },
      {
        problem: 'State four tangible benefits Nigeria derives from Commonwealth membership.',
        steps: [
          'Commonwealth Scholarships & Fellowships training Nigerian academics abroad.',
          'Commonwealth Fund for Technical Cooperation (CFTC) funding experts and capacity building.',
          'Election Observer Missions supporting credible INEC polls and diplomatic backing.',
          'Sporting, cultural, and Common-Law professional cooperation (Commonwealth Games, Law Association).',
        ],
        answer: 'Scholarships, CFTC technical aid, election monitoring, and shared legal/sporting ties.',
      },
    ],
    keyPoints: [
      'Voluntary 56-member association—NO binding constitution or military pact',
      '1949 London Declaration permitted Republics (1963 Nigeria) to retain full membership',
      'Exchanges High Commissioners (never Ambassadors) among Commonwealth capitals',
      'Nigeria was suspended 1995–1999 under Abacha for breaching the 1991 Harare Declaration',
      'Chief Emeka Anyaoku served as Commonwealth Secretary-General (1990–2000)',
    ],
    topicSummary:
      'Evolving from empire into a voluntary 56-nation fellowship, the Commonwealth delivers scholarships, shared law, and Harare democratic standards.',
    practiceQuestions: [
      { question: 'What title does Nigeria’s top diplomat hold in London, Accra, or Ottawa?', answer: 'High Commissioner.', explanation: 'Commonwealth states exchange High Commissioners instead of Ambassadors.' },
      { question: 'Which 1949 declaration allowed Republics like Nigeria (1963) to remain in the Commonwealth?', answer: 'The 1949 London Declaration.', explanation: 'Made the British Monarch symbolic Head of the Commonwealth.' },
      { question: 'In which year and city was Nigeria suspended from the Commonwealth?', answer: 'November 1995 at the Auckland CHOGM (New Zealand).', explanation: 'Following execution of Ken Saro-Wiwa and eight Ogoni activists.' },
      { question: 'Name the 1991 declaration binding Commonwealth members to democracy and rule of law.', answer: 'The Harare Commonwealth Declaration.', explanation: 'Enforced by CMAG.' },
      { question: 'Where is the Commonwealth Secretariat headquartered?', answer: 'Marlborough House, London.', explanation: 'Coordinates programs and CHOGM summits.' },
      { question: 'Give one weakness of the Commonwealth compared to ECOWAS or the EU.', answer: 'It has no binding common market, currency, or enforceable military sanction arm.', explanation: 'Operates purely by voluntary consensus.' },
    ],
  },
  {
    id: 'sss-government-t3-s5',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Third Term',
    order: 22,
    title: 'United Nations (UN) Organs & Agencies',
    summary:
      '1945 San Francisco Charter, six principal UN organs, Security Council Permanent Five veto power, ICJ in The Hague, specialized agencies (WHO, UNICEF, UNESCO), and UN reforms.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Born from the ashes of World War II in October 1945 to replace the failed League of Nations, the United Nations (UN) today unites 193 sovereign countries—preventing global war, dispatching peacekeepers, eradicating smallpox through WHO, and protecting heritage and children worldwide.',
    definitions: [
      { term: 'United Nations (UN)', meaning: 'Global intergovernmental organization founded October 24, 1945 (HQ: New York) to maintain international peace, human rights, and development.' },
      { term: 'Security Council & Veto Power', meaning: '15-member peace-enforcing organ where any ONE of the 5 Permanent Members (USA, UK, France, Russia, China) can block substantive resolutions via Veto.' },
      { term: 'General Assembly (UNGA)', meaning: 'Universal deliberative parliament of all 193 member states on a "one nation, one vote" basis passing budgets and recommendations.' },
      { term: 'International Court of Justice (ICJ)', meaning: '15-judge World Court sitting in The Hague, Netherlands, settling legal border disputes between states (e.g., Bakassi Peninsula ruling, 2002).' },
      { term: 'Specialized Agencies', meaning: 'Autonomous UN-linked expert bodies tackling specific fields: WHO (Health), UNICEF (Children), UNESCO (Education/Culture), FAO (Food), ILO (Labour).' },
    ],
    formulas: [
      { label: 'Six Principal UN Organs', expression: 'UNGA + Security Council + ECOSOC + Trusteeship (Inactive) + Secretariat (NY) + ICJ (The Hague)', notes: 'Notice 5 sit in New York while ONLY ICJ sits in The Hague, Netherlands!' },
      { label: 'Security Council P5 Veto Quartet/Quintet', expression: 'P5 = USA + United Kingdom + France + Russia + China (5 Permanent + 10 Rotating = 15)', notes: 'Africa currently holds ZERO Permanent Veto seats—driving Ezulwini reform demands!' },
    ],
    sections: [
      {
        heading: 'The Six Principal Organs & P5 Veto Controversy',
        paragraphs: [
          'The General Assembly debates every global issue equally (1 state = 1 vote), admits new members on Security Council recommendation, and elects the Secretary-General (appointed by UNGA upon Security Council recommendation). Only the Security Council issues legally binding military and economic sanctions under Chapter VII!',
          'That is why the Permanent Five (P5: USA, UK, France, Russia, China) Veto Power is heavily criticized: if any single P5 member opposes a ceasefire or sanctions resolution, the Security Council freezes deadlocked! Meanwhile, the Trusteeship Council suspended operations in 1994 after Palau—the final UN Trust Territory—won independence. The Secretariat is headed by the Secretary-General.',
        ],
      },
      {
        heading: 'Nigeria in the UN & Work of Specialized Agencies',
        paragraphs: [
          'Nigeria became the 99th UN member on October 7, 1960, deployed peacekeepers within weeks to the Congo, chaired the UN Special Committee Against Apartheid for decades, contributed Major-Gen. Aguiyi-Ironsi as UN Congo Force Commander, and saw Prof. Tijjani Muhammad-Bande preside over the 74th UNGA (2019). Nigeria abided peacefully by the ICJ’s 2002 Bakassi Peninsula ruling via the 2006 Greentree Agreement.',
          'UN specialized agencies impact daily Nigerian life: WHO fights polio, malaria, and epidemics; UNICEF supplies rural immunization and girls’ schooling; UNESCO protects heritage (Sukur, Osun-Osogbo) and STEM education; FAO aids crop security; IMF/World Bank advise macroeconomic stability.',
        ],
      },
    ],
    typesList: [
      { name: 'Security Council (15 Members)', description: '5 permanent veto powers + 10 rotating 2-year non-permanent members.', example: 'Authorizes blue-helmet peacekeeping missions.' },
      { name: 'ICJ (The Hague)', description: 'Settles state-to-state boundary/treaty disputes.', example: '2002 Nigeria–Cameroon Bakassi boundary verdict.' },
      { name: 'WHO / UNICEF / UNESCO', description: 'Specialized technical UN agencies.', example: 'WHO certified Nigeria wild-polio free in 2020!' },
    ],
    characteristics: [
      'UN Day is celebrated October 24 annually (Charter took effect Oct 24, 1945)',
      'General Assembly resolutions are generally recommendatory; Security Council Chapter VII decisions are binding',
      'ICJ is the ONLY principal organ headquartered outside New York (The Hague, Netherlands)',
      'Five official/working Security Council languages plus Arabic (English, French, Russian, Chinese, Spanish, Arabic)',
    ],
    advantages: [
      'Prevented World War III while coordinating global peacekeeping and refugee aid (UNHCR)',
      'WHO, UNICEF, and WFP save millions of lives in famine and epidemic emergencies',
      'Provides small developing states an equal voice inside the General Assembly',
    ],
    disadvantages: [
      'P5 Veto power blocks urgent intervention whenever US, Russia, or China interests clash',
      'Lacks an independent standing army, relying on voluntary national troops and arrears-prone dues',
      'Africa and Latin America hold zero Permanent Security Council seats despite 1.4B+ Africans',
    ],
    table: {
      title: 'Principal UN Organs & Specialized Agencies',
      headers: ['Body', 'Headquarters', 'Core Mandate'],
      rows: [
        ['General Assembly (UNGA)', 'New York', '193-state parliament debating budgets, treaties & peace'],
        ['Security Council (15)', 'New York', 'Binding peace, sanctions & peacekeeping (P5 hold veto)'],
        ['ICJ (World Court)', 'The Hague', '15 judges settling interstate legal disputes'],
        ['WHO / UNICEF / UNESCO', 'Geneva / NY / Paris', 'Global health / Child welfare / Education & culture'],
      ],
    },
    diagram: {
      title: 'Structure of the 15-Member UN Security Council',
      ascii: `  UN SECURITY COUNCIL (15 Seats)
   ├── 5 Permanent (Veto Power): USA, UK, France, Russia, China
   └── 10 Non-Permanent (2-Yr Terms, No Veto): Elected by UNGA regionally`,
      description: 'Substantive resolutions require ≥9 yes votes AND zero vetoes from any Permanent Five member.',
    },
    workedExamples: [
      {
        problem: 'Explain three criticisms against the UN Security Council’s Veto Power and Africa’s reform demand.',
        steps: [
          'Undemocratic Paralysis: One single P5 country can defeat a 14–1 overwhelming world majority.',
          '1945 Outdated Map: Reflects WWII victors while leaving all 54 African nations, India, Germany, Japan, and Brazil without permanent seats.',
          'Double Standards: Protects allies of P5 members from sanctions while penalizing weaker states.',
        ],
        answer: 'Paralyzes majority decisions, ignores modern global balance (zero African permanent seats), and encourages double standards.',
      },
      {
        problem: 'Match four UN Specialized Agencies to their exact developmental roles in Nigeria.',
        steps: [
          'WHO (World Health Organization): Leads polio eradication, malaria control, and epidemic disease surveillance.',
          'UNICEF (UN Children’s Fund): Promotes child immunization, clean school water, and basic education.',
          'UNESCO: Protects Nigerian World Heritage sites (Osun-Osogbo, Sukur) and boosts literacy/science.',
          'FAO / ILO: Improves agricultural seed yields/food security (FAO) and global fair-labour standards (ILO).',
        ],
        answer: 'WHO (health), UNICEF (children), UNESCO (education/heritage), FAO (food/agriculture).',
      },
    ],
    keyPoints: [
      'UN took effect October 24, 1945 (HQ: New York) replacing the failed League of Nations',
      'Six principal organs: UNGA, Security Council, ECOSOC, Trusteeship (dormant), Secretariat, ICJ (The Hague)',
      'Permanent Five (USA, UK, France, Russia, China) hold Veto Power inside the Security Council',
      'ICJ is the only principal organ outside New York—located in The Hague',
      'Nigeria joined Oct 1960 (99th member) and leads African peacekeeping & WHO/UNICEF partnerships',
    ],
    topicSummary:
      'The United Nations safeguards global peace, international law (ICJ), and human development through six principal organs and specialized agencies despite P5 veto bottlenecks.',
    practiceQuestions: [
      { question: 'Name the five Permanent Members holding Veto Power on the UN Security Council.', answer: 'USA, United Kingdom, France, Russia, and China.', explanation: 'Victorious major Allied powers of 1945.' },
      { question: 'Which principal UN organ sits in The Hague, Netherlands rather than New York?', answer: 'The International Court of Justice (ICJ).', explanation: 'Handled the 2002 Nigeria–Cameroon Bakassi boundary dispute.' },
      { question: 'Which UN specialized agency focuses on child immunization, nutrition, and primary schooling?', answer: 'UNICEF (United Nations Children’s Fund).', explanation: 'Partners closely with state ministries across Nigeria.' },
      { question: 'Why is the UN Trusteeship Council currently inactive?', answer: 'Its final Trust Territory (Palau) gained independence in 1994, completing its decolonization mandate.', explanation: 'Only meets if an extraordinary need arises.' },
      { question: 'State one major reason Africa demands UN Security Council reform (Ezulwini Consensus).', answer: 'Africa (54 UN states) holds zero Permanent Veto seats despite most Council peacekeeping occurring on the continent.', explanation: 'Calls for two permanent African seats with full veto rights.' },
      { question: 'What predecessors failed in 1939, prompting creation of the UN in 1945?', answer: 'The League of Nations.', explanation: 'Failed to prevent WWII aggression due to absent great powers and weak sanctions.' },
    ],
  },
  {
    id: 'sss-government-t3-s6',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Third Term',
    order: 23,
    title: 'Public Finance & Revenue Allocation',
    summary:
      'Government fiscal policy, direct vs indirect taxes, federal budget process (Consolidated Revenue Fund), Nigeria’s FAAC sharing formula, RMAFC, and national debt management.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every bridge, university lecture hall, and military patrol runs on public money collected through taxes, oil royalties, and borrowing—then divided carefully among Abuja, 36 States, and 774 Local Governments. Revenue allocation has ignited more fierce political commissions in Nigeria’s history than almost any other issue!',
    definitions: [
      { term: 'Revenue Allocation', meaning: 'The constitutional sharing of federally collected public income vertically (Federal, States, LGs) and horizontally (among the 36 states).' },
      { term: 'FAAC (Federation Account Allocation Committee)', meaning: 'Monthly statutory committee meeting in Abuja distributing Federation Account revenues among the three tiers of government.' },
      { term: 'RMAFC', meaning: 'Revenue Mobilization, Allocation and Fiscal Commission—constitutional body advising the President on fair sharing formulas and salaries of political officeholders.' },
      { term: 'Consolidated Revenue Fund (CRF)', meaning: 'Nigeria’s main federal treasury account into which direct federal receipts flow and from which National Assembly approves Appropriation budgets.' },
      { term: 'Principle of Derivation', meaning: 'Allocating a dedicated percentage (currently ≥13% under Section 162) of mineral/oil revenues back to the originating producing state.' },
    ],
    formulas: [
      { label: 'Vertical Sharing (Federation Account)', expression: 'Federal (52.68%)  |  36 States (26.72%)  |  774 Local Govts (20.60%)', notes: 'After deducting minimum 13% mineral derivation off the top to producing states!' },
      { label: 'Budget Balance Types', expression: 'Surplus (Revenue > Spending) | Balanced (Rev = Spend) | Deficit (Spend > Rev ⇒ Borrowing)', notes: 'Oversight bodies: Auditor-General + EFCC + ICPC + NASS Public Accounts Committee.' },
    ],
    sections: [
      {
        heading: 'Federal Budget Process & Public Accountability',
        paragraphs: [
          'Every fiscal year follows four constitutional steps: (1) Executive Preparation (Finance Ministry & Budget Office compile MTEF & Appropriation Bill); (2) Legislative Authorization (President presents Budget to joint NASS; Senate/House committees hold public ministry hearings and pass Appropriation Act); (3) Executive Implementation; and (4) Post-Audit Scrutiny by the Auditor-General and National Assembly Public Accounts Committees.',
          'Public funds derive from Direct Taxes (Company Income Tax, Petroleum Profits Tax, PAYE personal income tax), Indirect Taxes (7.5% VAT, Customs Excise/Import duties), Crude Oil royalties, and Domestic/External Loans (managed via Debt Management Office).',
        ],
      },
      {
        heading: 'History & Principles of Nigerian Revenue Allocation',
        paragraphs: [
          'From colonial Phillipson (1946), Hicks-Phillipson (1951), Chick (1953), Raisman (1958), and Binns (1964) Commissions down to post-war Dina (1968), Aboyade (1977), Okigbo (1980), and Danjuma/RMAFC formulas, Nigeria wrestled over competing sharing criteria:',
          'Horizontal criteria among states weigh Equality of States (40%), Population (30%), Social Development Factor (10%), Landmass/Terrain (10%), and Internal Revenue Effort (10%)—on top of 13% Derivation paid first to resource-bearing states. Oil-producing states still push for higher derivation/resource control while northern/non-oil states stress population, landmass, and national solidarity.',
        ],
      },
    ],
    typesList: [
      { name: 'Vertical Allocation', description: 'Splits national pool UP–DOWN among Federal, State, and Local tiers.', example: '52.68% : 26.72% : 20.60%.' },
      { name: 'Horizontal Allocation', description: 'Splits State share ACROSS the 36 states fairly.', example: 'Uses Equality, Population, Landmass, Social Need & IGR Effort.' },
      { name: 'Fiscal Federalism Commissions', description: 'Historical panels adjusting sharing as Nigeria changed from cash-crop regions to oil federation.', example: 'Chick (1953) stressed 100% derivation; military reduced it sharply before 1999 restored 13%.' },
    ],
    characteristics: [
      'Section 162 creates the Federation Account separate from single-government petty fees',
      'Minimum 13% derivation applies strictly to natural resources extracted from a state',
      'VAT (7.5%) operates on a separate pool (15% Federal, 50% States, 35% LGs) factoring consumption/derivation',
      'Auditor-General enjoys constitutional independence from executive removal when auditing spending',
    ],
    advantages: [
      'Guaranteed monthly FAAC transfers enable poorer rural states to pay teachers and clinics',
      '13% derivation compensates Niger Delta states partly for environmental oil-spill damage',
      'Legislative Appropriation forbids arbitrary presidential treasury withdrawals',
    ],
    disadvantages: [
      'Excessive reliance on crude-oil allocations makes states lazy about growing agricultural/tax IGR',
      'Budget padding and late December/May passage delay capital road contracts',
      'JAAC deductions divert Local Government shares inside state ministries',
    ],
    table: {
      title: 'Key Horizontal & Historical Revenue Commissions',
      headers: ['Commission / Formula', 'Year', 'Signature Principle / Change'],
      rows: [
        ['Phillipson Commission', '1946', 'First colonial commission: emphasized Derivation & Even Progress'],
        ['Chick Commission', '1953', 'Tied to Lyttelton federalism: strong regional Derivation (~50–100%)'],
        ['Raisman Commission', '1958', 'Created Distributable Pool Account (DPA) sharing among regions'],
        ['Okigbo Commission', '1980', 'Set early 3-tier vertical structure ahead of 1981 Revenue Act'],
        ['1999 Constitution (Sec. 162)', '1999', 'Restored minimum 13% Derivation & empowered RMAFC'],
      ],
    },
    diagram: {
      title: 'Nigeria’s Federation Account Distribution Pipeline',
      ascii: `  Oil, Customs, CIT & Royalties ──► FEDERATION ACCOUNT
                                         │
             ┌── First deduct ≥13% Derivation to Producing States
             ▼
  Remaining Pool Split Vertically: Federal (52.68%) | States (26.72%) | LGs (20.60%)`,
      description: 'Mineral derivation is deducted first before vertical sharing across all three tiers.',
    },
    workedExamples: [
      {
        problem: 'Distinguish between Vertical and Horizontal Revenue Allocation in Nigeria.',
        steps: [
          'Vertical Allocation divides the Federation Account UP AND DOWN across the three tiers of government: Federal, 36 States, and 774 Local Governments.',
          'Horizontal Allocation distributes the States’ (or LGs’) share SIDEWAYS among individual states using Equality (40%), Population (30%), Landmass (10%), Social Development (10%), and IGR Effort (10%).',
        ],
        answer: 'Vertical divides across the 3 tiers; Horizontal divides sideways among the 36 states.',
      },
      {
        problem: 'State four major principles guiding horizontal revenue allocation among Nigerian states.',
        steps: [
          'Derivation Principle (returning ≥13% of resource wealth to producing states).',
          'Population & Equality of States (balancing resident counts with equal sovereign status).',
          'Landmass & Terrain (compensating vast or difficult road/riverine geography).',
          'Internal Revenue Effort (rewarding states collecting local taxes efficiently) & Social Development Need.',
        ],
        answer: 'Derivation, Population, Equality of States, Landmass/Terrain, and IGR Effort.',
      },
    ],
    keyPoints: [
      'Vertical FAAC split: 52.68% Federal, 26.72% States, 20.60% LGs after ≥13% derivation',
      'RMAFC advises the President on revenue sharing and official salaries',
      'Raisman (1958) created the Distributable Pool Account; Okigbo (1980) shaped modern three-tier sharing',
      'National Assembly Appropriation Act + Auditor-General audits guard public spending',
      'Horizontal sharing balances Equality, Population, Landmass, Social Need, and IGR Effort',
    ],
    topicSummary:
      'Public finance coordinates taxation, legislative Appropriation budgets, and vertical/horizontal Federation Account allocation under RMAFC oversight.',
    practiceQuestions: [
      { question: 'What is the minimum percentage guaranteed by Nigeria’s 1999 Constitution for mineral derivation?', answer: 'Not less than 13%.', explanation: 'Provided in Section 162(2) of the 1999 Constitution.' },
      { question: 'Expand the acronym RMAFC.', answer: 'Revenue Mobilization, Allocation and Fiscal Commission.', explanation: 'Permanent constitutional fiscal advisory body.' },
      { question: 'Which 1958 colonial commission created the Distributable Pool Account (DPA)?', answer: 'The Raisman Commission (1958).', explanation: 'Reduced sharp regional friction prior to 1960 independence.' },
      { question: 'Who approves the Federal Annual Appropriation Bill before money can be withdrawn from the CRF?', answer: 'The National Assembly (followed by Presidential Assent).', explanation: 'Core legislative power of the purse.' },
      { question: 'Name three horizontal criteria used to share funds among Nigeria’s 36 states.', answer: 'Equality of states, population, landmass/terrain, social development, and IGR effort.', explanation: 'Combines demographic and geographic fairness.' },
      { question: 'Give one danger of states relying almost 100% on monthly FAAC allocations.', answer: 'Vulnerability to crude-oil price crashes and neglect of local agriculture/tax collection.', explanation: 'Discourages fiscal innovation at state level.' },
    ],
  },
  {
    id: 'sss-government-t3-s7',
    levelId: 'sss',
    subjectId: 'sss-government',
    term: 'Third Term',
    order: 24,
    title: 'Nationalism & Independence Struggle',
    summary:
      'Proto-nationalism vs modern nationalism, Herbert Macaulay, NYM, NCNC, Zikist Movement, role of newspapers, WWII, 1945 General Strike, and road to October 1, 1960.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Independence on October 1, 1960 was not a polite gift handed down freely from London—it was won across decades of coastal resistance, fiery nationalist newspapers, student unions abroad (WASU), worker strikes (1945), and tough constitutional bargaining by Herbert Macaulay, Nnamdi Azikiwe, Obafemi Awolowo, Ahmadu Bello, and Funmilayo Ransome-Kuti.',
    definitions: [
      { term: 'Nationalism', meaning: 'Patriotic movement and political consciousness aimed at ending foreign colonial rule and achieving self-determination and sovereign nationhood.' },
      { term: 'Proto-Nationalism (Traditional Resistance)', meaning: 'Early localized resistance by indigenous kings and towns defending sovereignty and customs before 1920 (e.g., Jaja of Opobo, Nana of Itsekiri, Oba Ovonramwen, Sultan Attahiru).' },
      { term: 'Modern Nationalism', meaning: 'Post-1920 nationwide political struggle led by Western-educated elites, press, and mass parties demanding self-government within a modern Nigerian state.' },
      { term: 'WASU (West African Students’ Union)', meaning: 'London-based nationalist student association founded in 1925 by Ladipo Solanke campaigning against racism and colonial exploitation.' },
      { term: '1945 General Strike', meaning: 'Historic 37-day nationwide railway/civil-service labour strike led by Michael Imoudu demanding Cost of Living Allowance (COLA)—forging alliance between unions and NCNC nationalists.' },
    ],
    formulas: [
      { label: 'Catalysts of Post-1945 Nationalism', expression: 'WWII Veterans + Atlantic Charter (1941) + 1945 Strike + West African Pilot + WASU', notes: 'Wait: Indian Independence (1947) proved Britain’s empire could fall peacefully!' },
      { label: 'Key Nigerian Nationalist Trio/Quartet', expression: 'Macaulay (Father/NNDP) → Azikiwe (NCNC/Pilot) + Awolowo (AG) + Ahmadu Bello (NPC) + Women (F. Ransome-Kuti/M. Ekpo)', notes: 'Women’s movements (Abeokuta 1948, Aba 1929) broke colonial tax monopolies directly.' },
    ],
    sections: [
      {
        heading: 'Internal & External Factors Igniting Nigerian Nationalism',
        paragraphs: [
          'Internally, British Indirect Rule excluded educated doctors, lawyers, and teachers from real power; European firms monopolized export prices (sparking 1930s cocoa hold-ups); racial discrimination barred Africans from top civil-service grades ("European Posts"); and Herbert Macaulay’s Lagos Daily News alongside Dr. Nnamdi Azikiwe’s 1937 West African Pilot ("Show the light and the people will find the way") woke mass political anger.',
          'Externally, World War II shattered white-supremacy myths when Nigerian soldiers fought alongside Europeans in Burma and East Africa; the 1941 Atlantic Charter pledged "self-determination for all peoples"; British Labour Party victories (1945) softened imperial resistance; and India/Pakistan winning freedom in 1947 energized African youth (Zikist Movement) to demand immediate self-rule.',
        ],
      },
      {
        heading: 'Key Parties, Events & Milestone Path to 1960',
        paragraphs: [
          'Organizational momentum moved from NCBWA (1920, Casely-Hayford) → Herbert Macaulay’s NNDP (1923) → Nigerian Youth Movement (NYM, 1934/36, first pan-Nigerian body: Ernest Ikoli, H.O. Davies, Azikiwe, Awolowo) → NCNC (1944, Macaulay & Azikiwe) → Action Group (AG, 1951, Awolowo) and Northern People’s Congress (NPC, 1949/51, Ahmadu Bello & Tafawa Balewa) plus NEPU (Aminu Kano).',
          'Turning points accelerated rapidly: 1945 Michael Imoudu General Strike, 1949 Enugu Iva Valley coal-miners’ shooting (21 killed—igniting unified anger!), 1953 Anthony Enahoro motion, 1957 Western/Eastern regional self-government, 1959 Northern self-government and federal elections, culminating in Independence on October 1, 1960.',
        ],
      },
    ],
    typesList: [
      { name: 'Proto-Nationalist Resistance (1880s–1914)', description: 'Kings defending local trade and independence before amalgamation.', example: 'King Jaja of Opobo, Oba Ovonramwen (Benin 1897), Sultan Attahiru (1903).' },
      { name: 'Constitutional & Press Nationalism (1922–1950s)', description: 'Newspapers, labour strikes, NYM/NCNC tours, and London constitutional talks.', example: 'West African Pilot, Lagos Daily News, 1945 Strike.' },
      { name: 'Militant Youth Nationalism', description: 'Radical direct-action defiance pushing faster decolonization.', example: 'Zikist Movement (founded 1946; banned 1950).' },
    ],
    characteristics: [
      'Early NCBWA & NNDP stayed elite and Lagos/coastal-focused until NYM (1936) and NCNC (1944) reached nationwide',
      'Newspapers were the single most powerful nationalist amplifier before radio',
      'Women leaders (Funmilayo Ransome-Kuti, Margaret Ekpo, Sawaba Gambo) mobilized massive anti-tax campaigns',
      '1950s regionalization split united anti-colonialism into NPC, AG, and NCNC regional competition',
    ],
    advantages: [
      'Unified constitutional negotiations achieved independence in 1960 without a devastating guerrilla war',
      'Built strong labour-union awareness, investigative journalism, and early university expansions (UI, 1948)',
      'Inspired liberation waves across Ghana (1957), West Africa, and Southern Africa',
    ],
    disadvantages: [
      'Late 1950s party splits along Northern/Western/Eastern ethnic lines poisoned First Republic politics',
      'Regional self-government staggered (1957 South vs 1959 North) reinforced developmental disparities',
      'Residual colonial economic patterns left Nigeria exporting raw materials for foreign manufactures',
    ],
    table: {
      title: 'Key Nationalist Landmarks on Nigeria’s Road to 1960',
      headers: ['Year', 'Organization / Event', 'Key Leaders & Impact'],
      rows: [
        ['1923', 'NNDP Founded', 'Herbert Macaulay; contested 1922 Clifford Lagos seats'],
        ['1934–38', 'Nigerian Youth Movement (NYM)', 'Ernest Ikoli, H.O. Davies, Azikiwe; first national youth movement'],
        ['1944', 'NCNC Formed', 'Macaulay & Azikiwe; campaigned nationwide against Richards Constitution'],
        ['1945 / 1949', 'General Strike & Enugu Coal Massacre', 'Michael Imoudu (1945) & Iva Valley shootings unified labour & press'],
        ['1957 / 1959', 'Regional Self-Government', 'West & East (1957); North (1959); Federal Election → Oct 1, 1960 Freedom'],
      ],
    },
    diagram: {
      title: 'Escalation of Nigerian Nationalism (1880s–1960)',
      ascii: `  1880s–1914           1923–1944             1945–1953             1954–1960
  Proto-Resistance ──► Press & Parties ────► Strikes & Enugu ────► Conferences ──► FREEDOM
  (Jaja, Ovonramwen)   (NNDP, NYM, Pilot)    (Imoudu, Zikists)     (1954/57/59)    (Oct 1, 1960)`,
      description: 'Resistance matured from local kingship defence into mass labour, press, and constitutional campaigns.',
    },
    workedExamples: [
      {
        problem: 'Explain four internal and external factors that accelerated Nigerian nationalism after 1945.',
        steps: [
          'WWII Experience & Atlantic Charter: Ex-servicemen saw Europeans were not invincible and cited the 1941 Atlantic Charter promise of self-determination.',
          'Nationalist Press & Labour Alliance: Azikiwe’s West African Pilot and Imoudu’s 1945 General Strike mobilized workers nationwide.',
          'Exclusion of Educated Elites: Indirect Rule sidelined Nigerian lawyers/doctors while British officials filled senior posts.',
          'Asian Independence & WASU Pressure: India’s 1947 freedom and London student activism proved colonial rule was ending.',
        ],
        answer: 'WWII/Atlantic Charter, nationalist press & 1945 strike, elite exclusion, and Indian independence (1947).',
      },
      {
        problem: 'Contrast Proto-Nationalism with Modern Nationalism in Nigeria.',
        steps: [
          'Proto-Nationalism (pre-1920s): Traditional rulers (Jaja, Ovonramwen) defended individual kingdoms/customs locally without envisioning one nation called Nigeria.',
          'Modern Nationalism (1920s–1960): Educated elites, labour unions, and newspapers used parties (NNDP, NYM, NCNC, AG, NPC) to demand democratic self-rule for Nigeria as a single modern state.',
        ],
        answer: 'Proto-nationalism defended local kingdoms traditionally; modern nationalism used mass parties/press for national self-rule.',
      },
    ],
    keyPoints: [
      'Herbert Macaulay ("Father of Nigerian Nationalism") founded NNDP in 1923',
      'Dr. Nnamdi Azikiwe’s West African Pilot (1937) revolutionized anti-colonial journalism',
      'NYM (1934/36) was Nigeria’s first trans-ethnic national political organization',
      '1945 General Strike (Imoudu) and 1949 Enugu Iva Valley coal shooting galvanized mass solidarity',
      'Women leaders like Funmilayo Ransome-Kuti and Margaret Ekpo challenged unfair colonial taxes directly',
    ],
    topicSummary:
      'From coastal kings and Macaulay’s NNDP through Zik’s press, WWII veterans, and the 1945 strike, Nigerian nationalism compelled Britain to yield independence on October 1, 1960.',
    practiceQuestions: [
      { question: 'Who is widely revered as the "Father of Nigerian Nationalism"?', answer: 'Herbert Macaulay.', explanation: 'Founded NNDP (1923) and co-founded NCNC (1944).' },
      { question: 'Name the influential nationalist newspaper founded by Dr. Nnamdi Azikiwe in 1937.', answer: 'The West African Pilot.', explanation: 'Carried the motto "Show the light and the people will find the way".' },
      { question: 'Who led the historic 1945 Nigerian General Strike demanding COLA?', answer: 'Chief Michael Imoudu.', explanation: 'Labour Leader No. 1 linking workers with independence politics.' },
      { question: 'What 1949 colonial tragedy in Eastern Nigeria united nationalists across ethnic lines?', answer: 'The Enugu Iva Valley Coal Miners’ Massacre (21 striking miners shot).', explanation: 'Sparked National Emergency Committee solidarity.' },
      { question: 'Name two Nigerian women nationalist pioneers who fought colonial taxation and marginalization.', answer: 'Chief (Mrs.) Funmilayo Ransome-Kuti and Chief Margaret Ekpo (also Hajia Gambo Sawaba).', explanation: 'Led Abeokuta Women’s Union and Eastern market protests.' },
      { question: 'In which years did Western/Eastern Nigeria and Northern Nigeria attain regional self-government respectively?', answer: 'West & East in 1957; North in 1959.', explanation: 'Preceded national independence on October 1, 1960.' },
    ],
  },
];
