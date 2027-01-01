import type { ExtraSubjectTopic } from '../../types';

export const MARKETING_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-marketing-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Second Term',
    order: 9,
    title: 'Distribution Channels & Logistics',
    summary:
      'Channel tiers (Zero-level Direct, 1-level, 2-level Wholesaler-Retailer, 3-level Agent chains), Market Coverage Density (Intensive, Selective, Exclusive), Wholesaler & Retailer roles, Channel Conflict, and Physical Distribution Logistics.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Brewing world-class chilled yoghurt inside a Kano factory earns zero naira if bottles sit undelivered outside retail fridges in Abuja, Enugu, and Ibadan! Place (Distribution Channels & Logistics) bridges the physical and ownership gap between makers and families—deciding whether to sell direct online, route through Wholesalers and neighbourhood Retailers, or guard prestige via Exclusive flagship showrooms.',
    definitions: [
      { term: 'Distribution Channel (Place)', meaning: 'Chain of interdependent intermediaries (agents, wholesalers, distributors, retailers, e-commerce platforms) guiding goods smoothly from producer factory to final buyer!' },
      { term: 'Channel Levels (Zero-Level vs Multi-Level)', meaning: 'ZERO-LEVEL (Direct): Producer -> Consumer (bakery, farm stall, direct app); ONE-LEVEL: Producer -> Retailer -> Consumer; TWO-LEVEL: Producer -> Wholesaler -> Retailer -> Consumer!' },
      { term: 'Intensive vs Selective vs Exclusive Coverage', meaning: 'INTENSIVE stocks literally every corner kiosk (Indomie, gala, airtime); SELECTIVE picks trusted mid-tier appliance/fashion outlets (Samsung, LG); EXCLUSIVE grants ONE luxury dealer per city/region (Ferrari, Rolex)!' },
      { term: 'Vertical & Horizontal Channel Conflict', meaning: 'VERTICAL conflict erupts between manufacturer and wholesaler/retailer (e.g., producer starts undercutting distributors via direct online discounts!); HORIZONTAL conflict flares between rival dealers in the same zone!' },
      { term: 'Physical Distribution (Logistics)', meaning: 'Managing real physical movement—order processing, protective warehousing, inventory balance, and multi-modal freight—to deliver right stock, right place, right time at lowest total cost!' },
    ],
    formulas: [
      { label: 'Channel Complexity Rule', expression: 'Direct Zero-Level (1 Maker -> Millions)  vs  Two-Level (Maker -> Few Wholesalers -> Many Retailers!)', notes: 'One wholesaler turns 5,000 tiny chaotic factory invoices into 10 clean bulk trailer shipments!' },
      { label: 'Coverage Density Match', expression: 'Convenience Goods ──▶ Intensive  │  Shopping Durables ──▶ Selective  │  Speciality Luxury ──▶ Exclusive!', notes: 'Wait: classic exam matching—never sell chewing gum Exclusively or luxury watches Intensively!' },
    ],
    sections: [
      {
        heading: 'Why Intermediaries Slash Chaos & Which Channel Fits Best',
        paragraphs: [
          'Amateurs often shout "Cut out all middlemen!" without counting contacts: if 10 producers sold directly to 1,000 households, society would need 10,000 exhausting direct deliveries! Placing ONE strong regional Wholesaler in Onitsha, Kano, or Ibadan collapses 10,000 messy runs down into 10 bulk trailer trips plus smart neighbourhood break-of-bulk delivery—freeing manufacturers to focus on quality factories.',
          'Pick channel length carefully: Perishable tomatoes, custom industrial turbines, and cloud software prefer ultra-short Zero/One-Level Direct paths to cut spoilage and keep technical contact tight, whereas standardized non-perishable soaps, matches, and noodles use Two-Level Wholesaler -> Kiosk webs for nationwide reach.',
        ],
      },
      {
        heading: 'Market Coverage Intensity, E-Commerce & Channel Conflict',
        paragraphs: [
          'Three distribution densities mirror shopping habits: Intensive distribution saturates every supermarket, traffic hawker, and rural provision store so thirst buys never switch brands; Selective distribution limits laptops or skincare to trained vetted electronics/pharmacy shops safeguarding product advice; Exclusive dealership pairs tight price control with red-carpet luxury showrooms.',
          'Digital D2C websites ("Direct-to-Consumer") let producers sell nationwide via Instagram and dispatch riders—yet smart brands preserve peaceful wholesaler harmony by offering clean distributor zones and uniform recommended retail pricing ("RRP") rather than secretly undercutting loyal offline stockists!',
        ],
      },
    ],
    typesList: [
      { name: 'Standard B2C Channel Tiers', description: 'Zero-Level (Factory/Online Direct), One-Level (Producer->Retailer->Buyer), Two-Level (Producer->Wholesaler->Retailer->Buyer), Three-Level (Agent->Wholesaler->Retailer).', example: 'Jumia/Shopify apps empower small artisans to run Zero/One-Level national reach!' },
      { name: 'Value Added by Wholesalers', description: 'Bulk-breaking (cartons -> dozens), credit financing to small kiosks, regional warehousing, market feedback, transport consolidation.', example: 'Wholesalers hold huge stock buffers so rural kiosks never run dry.' },
      { name: 'Retailer Formats', description: 'Neighbourhood provision stores, Supermarkets/Hypermarkets, Department Stores, Specialty Shops, Vending & Online E-tailers.', example: 'Supermarkets turn routine grocery runs into one-stop air-conditioned baskets.' },
    ],
    characteristics: [
      'Perishable, bulky fragile, or custom high-tech industrial machinery favour short direct channels.',
      'Standardized cheap fast-moving consumer goods (FMCG) rely on long multi-tier Intensive chains.',
      'Intermediaries cut total market contact transactions dramatically while adding Place, Time, and Possession utility.',
      'Producer-owned direct D2C web stores competing unfairly on price with wholesalers trigger sharp Vertical Channel Conflict.',
    ],
    advantages: [
      'Wholesalers finance credit and break giant factory pallets cleanly into 12-pack retail dozens.',
      'Intensive distribution maximises impulse convenience and prevents rival stock-out switching.',
      'Selective/Exclusive contracts preserve brand training, neat displays, and strong resale prices.',
    ],
    disadvantages: [
      'Long multi-step channels dilute factory margin shares across extra brokers and raise consumer shelf prices.',
      'Manufacturers lose direct contact and shelf visibility inside independent rural retail kiosks.',
      'Out-of-stock delays anywhere along the chain wipe out expensive TV ad demand instantly.',
    ],
    table: {
      title: 'Market Coverage Intensity Strategies Compared',
      headers: ['Intensity Mode', 'Outlets Targeted', 'Product Class Fit', 'Concrete Example'],
      rows: [
        ['Intensive Distribution', 'Maximum possible kiosks, traffic, supermarkets', 'Convenience staples & snacks', 'Sachet pure water, Gala, Indomie, recharge pins'],
        ['Selective Distribution', 'Moderate number of qualified, trained stores', 'Shopping goods & appliances', 'Samsung TVs, Adidas sports gear, skincare clinics'],
        ['Exclusive Distribution', 'Single authorized prestigious dealer per territory', 'Speciality luxury & complex cars', 'Luxury automobiles, designer Swiss watches'],
      ],
    },
    diagram: {
      title: 'Consumer Distribution Channel Tiers (0-Level to 3-Level)',
      ascii:
        '0-Level (Direct):   [Producer] ────────────────────────────────────────────▶ [Consumer]\n' +
        '1-Level:            [Producer] ───────────────────────▶ [Retailer] ────────▶ [Consumer]\n' +
        '2-Level (FMCG):     [Producer] ──────▶ [Wholesaler] ──▶ [Retailer] ────────▶ [Consumer]\n' +
        '3-Level (Export):   [Producer] ─▶ [Agent/Broker] ─▶ [Wholesaler] ─▶ [Ret.] ─▶ [Consumer]',
      description: 'Shorten tiers for perishable/custom items and lengthen tiers when breaking bulk to dispersed rural villages.',
    },
    workedExamples: [
      {
        problem: 'Recommend the ideal Channel Level (0, 1, or 2) AND Market Coverage Intensity (Intensive, Selective, or Exclusive) for: (a) Fresh daily bakery bread in Jos, (b) Packaged cassava seasoning cubes nationwide, and (c) High-end German CNC factory lathes.',
        steps: [
          '(a) Fresh bakery bread -> 0-Level (bakery counter) + 1-Level (direct van drop to local grocers) with Intensive daily neighbourhood reach because shelf life lasts just 2–3 days!',
          '(b) Seasoning cubes nationwide -> 2-Level (Producer -> Regional Wholesalers -> Market Stalls) + Intensive coverage across all 36 states!',
          '(c) German CNC factory machines -> 0-Level Direct (technical engineers negotiate B2B direct!) with Exclusive territorial representation.',
        ],
        answer: '(a) 0/1-Level Intensive; (b) 2-Level Intensive; (c) 0-Level Direct B2B Exclusive.',
      },
      {
        problem: 'A skincare factory launches a direct WhatsApp store selling bottles at ₦2,500 while forcing its loyal wholesale distributors to buy at ₦2,600! Identify the resulting problem and how to restore harmony.',
        steps: [
          'Problem: Classic VERTICAL Channel Conflict—undercutting independent channel partners drives distributors to boycott or push competitor creams!',
          'Fix: Price factory direct D2C store STRICTLY at recommended retail price (e.g., ₦3,500) so wholesalers profit happily at ₦2,600 -> ₦3,000 wholesale!',
        ],
        answer: 'Vertical Channel Conflict; fix by pricing direct factory retail cleanly above wholesale distributor margins.',
      },
    ],
    keyPoints: [
      'Distribution Channels link factories cleanly to households using Zero, One, Two, or Three-level chains.',
      'Wholesalers slash factory delivery complexity by breaking bulk, extending credit, and holding regional stock.',
      'Match product type cleanly to Intensive (convenience), Selective (shopping), or Exclusive (luxury) coverage.',
      'Short direct channels suit perishable farm goods, bespoke software, and complex B2B machinery.',
      'Prevent Vertical Channel Conflict by respecting wholesale/retail margins alongside online D2C stores.',
    ],
    topicSummary:
      'Selecting optimal channel tiers, wholesale-retail partnerships, and market coverage intensities gets finished goods reliably onto shelves without needless waste or channel conflict.',
    practiceQuestions: [
      { question: 'Differentiate between a Zero-Level (Direct) Channel and a Two-Level Distribution Channel with one Nigerian example each.', answer: 'Zero-level sells straight from producer to consumer (e.g., local bakery counter or SaaS website); Two-level passes from Producer -> Wholesaler -> Retailer -> Consumer (e.g., bottled soft drinks or detergents).', explanation: 'Adds wholesale break-of-bulk hubs.' },
      { question: 'State three indispensable economic functions performed by Wholesalers.', answer: 'Breaking massive factory bulk into tiny retail dozens, storing regional buffer inventory, and extending short-term trade credit to small retailers.', explanation: 'Also shares market demand intel upward.' },
      { question: 'Match Intensive, Selective, and Exclusive coverage cleanly to: (i) Toothpaste, (ii) Luxury designer watches, (iii) Mid-range laptops.', answer: '(i) Intensive, (ii) Exclusive, (iii) Selective.', explanation: 'Matches effort buyers willingly spend shopping.' },
      { question: 'Explain what triggers Vertical Channel Conflict in retail distribution.', answer: 'Clashes between different levels of the same supply chain—such as a manufacturer selling online cheaper than its own contracted wholesalers.', explanation: 'Horizontal conflict sits among stores at the same tier.' },
      { question: 'Why should fresh ripe tomatoes avoid complex multi-tier national agent chains?', answer: 'Slow multi-hand handling spikes bruising and hot-weather spoilage; fast short 0/1-level refrigerated channels preserve quality.', explanation: 'Perishability demands minimum middleman delay.' },
      { question: 'Distinguish Physical Distribution (Logistics) from selecting Marketing Channels.', answer: 'Channel selection decides WHO owns/sells goods along the chain (wholesalers vs online); Physical Distribution manages the real warehouses, forklifts, inventory stocks, and trucks moving boxes!', explanation: 'Strategic partner design vs physical movement.' },
    ],
  },
  {
    id: 'sss-marketing-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Second Term',
    order: 10,
    title: 'Warehousing & Inventory Control',
    summary:
      'Functions & types of Warehousing (Private, Public, Bonded customs, Cold Storage, Automated Distribution Centres), Inventory Stock Control (FIFO vs LIFO, Re-Order Level, EOQ intuition, Safety Stock, ABC Priority), and shrinkage control.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Every stock-out loses an impatient shopper straight to competitors—yet cramming excessive unsold crates inside leaky sheds ties up millions in cash while rats and expiry dates quietly eat inventory alive! Strategic Warehousing (including Cold Rooms and Customs Bonded stores) paired with tight FIFO and Re-Order inventory controls balances smooth supply against minimal storage waste.',
    definitions: [
      { term: 'Warehousing', meaning: 'Planned commercial storage of raw materials and finished goods between production and consumption, preserving condition and creating Time Utility.' },
      { term: 'Bonded Warehouse', meaning: 'Secure customs-controlled storage depot at ports/airports holding imported goods safely UNTIL the importer pays Customs Duties (letting importers pay duties piecemeal only as batches sell!).' },
      { term: 'FIFO (First-In, First-Out) Stock Rotation', meaning: 'Dispatching oldest incoming stock batches FIRST ("oldest cartons front-loaded")—essential for bread, pharmaceuticals, milk, and cosmetics to prevent silent expiry write-offs!' },
      { term: 'Re-Order Level (ROL) & Lead Time', meaning: 'Minimum stock threshold triggering a fresh purchase order BEFORE shelves hit zero (`ROL = Daily Usage × Supplier Lead Time + Safety Buffer`)!' },
      { term: 'Just-in-Time (JIT) vs Safety Stock', meaning: 'JIT schedules suppliers to deliver raw inputs right before assembly, slashing warehouse rent (tiny zero-waste!), whereas SAFETY STOCK keeps emergency cushions against port delays or festive rushes.' },
    ],
    formulas: [
      { label: 'Re-Order Level (Never-Run-Dry Formula)', expression: 'Re-Order Level = (Average Daily Sales × Delivery Lead Days) + Safety Buffer Stock!', notes: 'Wait: ALWAYS order when inventory hits ROL—NOT when the shelf finally turns completely empty!' },
      { label: 'ABC Inventory Priority Rule (Pareto)', expression: 'Class A (~20% items = ~80% revenue value!) ──▶ Tight Weekly Counts\nClass B (Moderate value)  │  Class C (Tiny screws/pencils) ──▶ Simple Bulk Checks!', notes: 'Never waste 3 hours counting ₦10 paperclips while expensive phone stock walks out uncounted!' },
    ],
    sections: [
      {
        heading: 'Modern Warehouses: Private, Public, Bonded & Cold-Chain',
        paragraphs: [
          'Warehouses have evolved from dusty storerooms into high-speed fulfillment engines: Manufacturers run Private Warehouses beside factories for steady year-round control; flexible seasonal shippers rent Public Warehouses pay-as-you-go without heavy capital tie-up; Importers store containers in Customs Bonded Warehouses at Apapa/Onne ports without tying up import duty cash months before sale; and Frozen/Agricultural Cold Hubs guard vaccines, fish, and fresh produce at −18 °C to +4 °C.',
          'Modern Regional Distribution Centres (DCs) prioritize rapid "Cross-Docking": big inbound factory trailers unload directly onto smaller city vans within hours, cutting storage dwell times cleanly.',
        ],
      },
      {
        heading: 'Preventing Stock-Outs, Expiry & Pilferage via Inventory Controls',
        paragraphs: [
          'Balanced stock managers walk a tightrope between TWO traps: Overstocking (locks cash in stale inventory, invites expired writes-offs, pest losses, insurance, and warehouse rent) vs Understocking (empty shelves kill revenue and drive loyal buyers away forever!).',
          'Smart warehouses prevent both: rotate shelf dates strictly under FIFO ("First-In, First-Out"), tag barcodes into real-time inventory software calculating exact Re-Order Levels automatically, run random Spot-Checks under ABC priority rules to curb employee pilferage ("shrinkage"), and keep elevated pest-proof wooden pallets keeping bags cleanly off damp concrete floors!',
        ],
      },
    ],
    typesList: [
      { name: 'Four Main Warehouse Classes', description: 'Private (company-owned), Public (rented space), Bonded (unpaid-duty port hold), Automated/Cold Storage (climate-controlled hubs).', example: 'Bonded warehouses help importers clear partial batches cleanly as cash flows in!' },
      { name: 'Stock Rotation Policies', description: 'FIFO (First-In, First-Out—most foods/drugs), FEFO (First-Expired, First-Out—pharmacies!), LIFO (Last-In, First-Out—sand/gravel piles).', example: 'Pharmacies enforce FEFO strictly so shortest expiry dates dispense first!' },
      { name: 'Value-Adding Warehouse Jobs', description: 'Sorting, grading, repacking/labelling, bulk breaking, ripening fruits, stabilizing seasonal harvests.', example: 'Also protects crops from rainy-season distress dumping immediately post-harvest!' },
    ],
    characteristics: [
      'Warehousing generates Time Utility—bridging year-round consumer demand across seasonal harvests or factory runs.',
      'Bonded warehouses allow sorting, labelling, and staged duty payment before goods enter domestic markets.',
      'FIFO prevents older food and pharmaceutical batches from expiring behind fresh front-stacked arrivals.',
      'High Safety Stock guards against unpredictable Lagos traffic jams or port delays, whereas lean JIT demands hyper-reliable local suppliers.',
    ],
    advantages: [
      'Eliminates seasonal feast-and-famine crashes by buffering harvest surplus smoothly for dry months.',
      'Bonded port storage eases urgent working-capital cashflow strain on importers.',
      'Accurate Re-Order Levels and FIFO slash BOTH frustrating stock-outs and silent expired-goods write-offs.',
    ],
    disadvantages: [
      'Excess inventory freezes scarce working capital in dead racks instead of growing business sales.',
      'Frequent grid power blackouts spike cold-room diesel expenses heavily in tropical zones.',
      'Poor security and weak bin-card checks invite internal employee pilferage and rodent damage.',
    ],
    table: {
      title: 'Warehouse Types & Best Business Fit',
      headers: ['Warehouse Type', 'Ownership / Control', 'Distinct Advantage', 'Best Suited Goods'],
      rows: [
        ['Private Warehouse', 'Owned/leased solely by the firm', 'Tailored racking & continuous staff control', 'Large steady-volume factories (cement, drinks)'],
        ['Public Warehouse', 'Rented flexibly by month/pallet', 'Zero heavy land cost; adapts to seasonal spikes', 'SMEs, festive Sallah/December seasonal stock'],
        ['Bonded Warehouse', 'Customs-supervised port/airport depot', 'Defer import duties until batch release/re-export', 'Imported wine, electronics, spare parts'],
        ['Cold Storage / Silo', 'Refrigerated / hermetic grain unit', 'Halts rot, moulds & weevils long-term', 'Vaccines, frozen fish/poultry, harvested maize'],
      ],
    },
    diagram: {
      title: 'Sawtooth Inventory Re-Order Level & Safety Buffer Cycle',
      ascii:
        'Stock\n' +
        ' ▲\n' +
        ' │ ╲ Max Stock         ╱╲                  ╱╲\n' +
        ' │  ╲                 ╱  ╲                ╱  ╲\n' +
        ' ┼───╲───────────────╱────╲──────────────╱────╲── [Re-Order Level: Trigger Order Now!]\n' +
        ' │    ╲   Lead Time ╱      ╲  Lead Time ╱      ╲\n' +
        ' ┼─────╲───────────╱────────╲──────────╱────────╲ [Safety Buffer Floor (Avoid Breaking!)]\n' +
        ' └──────┴─────────┴──────────┴────────┴──────────▶ Time',
      description: 'Placing new restock orders at the Re-Order Level ensures shipments arrive neatly just before hitting the Safety Buffer.',
    },
    workedExamples: [
      {
        problem: 'A supermarket sells an average of 40 cartons of Peak Milk daily. The regional warehouse takes 5 days to deliver new orders after request, and management maintains a 100-carton Safety Stock against highway delays. Calculate the exact Re-Order Level (ROL) and explain why FIFO shelving is mandatory.',
        steps: [
          'Lead-Time Consumption = Daily Sales × Lead Days = 40 cartons/day × 5 days = 200 cartons.',
          'Re-Order Level (ROL) = Lead-Time Usage + Safety Stock = 200 + 100 = 300 cartons!',
          'Whenever computer stock dips to 300 cartons, trigger the fresh purchase order immediately so stock arrives ~5 days later right at the 100-carton cushion!',
          'FIFO Rule: Always push older milk tins cleanly to the front shelf row so no older tins rot behind fresh pallets.',
        ],
        answer: 'Re-Order Level = 300 cartons; FIFO prevents older tins from expiring behind fresh incoming deliveries.',
      },
      {
        problem: 'Distinguish between a Public Warehouse and a Bonded Warehouse for a Nigerian electronics importer.',
        steps: [
          'Public Warehouse: General commercial storage rented once duties are ALREADY cleared—pays flexible space fees without owning buildings.',
          'Bonded Warehouse: Official Customs-secured depot where containers sit legally duty-UNPAID; the importer withdraws 20% at a time paying duty strictly as buyers pay cash, preserving huge working capital!',
        ],
        answer: 'Public holds duty-cleared seasonal stock flexibly; Bonded defers Customs Duties safely at ports until partial release.',
      },
    ],
    keyPoints: [
      'Warehousing preserves goods between production and purchase—creating vital Time Utility.',
      'Bonded Warehouses hold unpaid imports under Customs security, protecting importer cashflow until sale.',
      'Use FIFO (oldest batch out first) and FEFO (earliest expiry out first) strictly on perishable foods and drugs.',
      'Compute Re-Order Level = (Daily Usage × Lead Days) + Safety Stock so restocks beat stock-outs.',
      'Focus tightest security and audit counts on high-value Class-A items under ABC Inventory rules.',
    ],
    topicSummary:
      'Matching warehousing formats cleanly with FIFO rotation, accurate Re-Order Levels, and shrinkage controls protects cashflow while keeping shelves reliably stocked.',
    practiceQuestions: [
      { question: 'Define a Bonded Warehouse and explain one major financial benefit to Nigerian importers.', answer: 'A Customs-supervised depot holding imported goods safely while duties stay unpaid; allows paying duties gradually only when partial stock releases for sale (or zero duty if re-exported).', explanation: 'Frees massive working capital.' },
      { question: 'Calculate the Re-Order Level if a pharmacy dispenses 30 malaria packs daily, supplier shipping takes 4 days, and safety buffer is 60 packs.', answer: '180 packs.', explanation: '(30 × 4) + 60 = 120 + 60 = 180 packs.' },
      { question: 'Explain FIFO inventory rotation and state two product categories where ignoring FIFO proves catastrophic.', answer: 'First-In, First-Out ensures oldest received batches sell first; ignoring FIFO destroys shelf-dated Dairy/Yoghurts and Pharmaceuticals/Vaccines.', explanation: 'FEFO sharpens expiry sorting even further.' },
      { question: 'Contrast Overstocking costs against Understocking costs inside a retail business.', answer: 'Overstocking locks up cash, invites expiry/pest rot, and raises warehouse fees; Understocking causes lost sales, emergency rush courier costs, and permanent customer switching.', explanation: 'Inventory control balances the golden middle.' },
      { question: 'Explain the Pareto ABC principle in warehouse stock security.', answer: 'Devote strictest daily locks and cycle counts to the small ~20% Class-A items driving ~80% of value (phones/syrups), while batch-managing low-value Class-C items simply.', explanation: 'Optimizes audit effort cleanly.' },
      { question: 'Give two differences between Private and Public Warehouses.', answer: 'Private is owned/run solely by one big company (high upfront capital, total control, suits year-round steady load); Public is rented flexibly monthly (zero capex, ideal for seasonal peaks).', explanation: 'SMEs scale smoothly using Public hubs.' },
    ],
  },
  {
    id: 'sss-marketing-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Second Term',
    order: 11,
    title: 'Promotion Mix: Ads, PR, Sales Promo',
    summary:
      'Integrated Marketing Communications (IMC), the Five Promotion Tools (Advertising, Sales Promotion, Public Relations/Publicity, Personal Selling, Direct/Digital Marketing), AIDA persuasion model, and Push vs Pull promotional strategies.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Building a fantastic product in silence is like winking at a friend inside a pitch-dark room—nobody knows it exists! Promotion (Integrated Marketing Communications) coordinates five distinct voices cleanly so buyers recognize, trust, and act: long-term brand Advertising, urgent short-term Sales Promos, credible Public Relations news, tailored Personal Selling, and targeted Direct SMS/Email offers.',
    definitions: [
      { term: 'Promotion Mix (Integrated Marketing Communications)', meaning: 'Coordinated blend of Advertising, Sales Promotion, Public Relations (PR), Personal Selling, and Direct Marketing speaking ONE unified brand message!' },
      { term: 'Advertising vs Publicity / Public Relations', meaning: 'ADVERTISING is PAID, sponsor-identified non-personal persuasion (TV, radio, billboards); PUBLICITY is UNPAID third-party editorial news coverage—far higher believability, yet risky if negative news leaks!' },
      { term: 'Sales Promotion', meaning: 'SHORT-TERM temporary extra incentives designed to trigger IMMEDIATE trial or bulk buying RIGHT NOW (coupons, 20% bonus pack, free taste samples, raffle draws, trade freebies!).' },
      { term: 'AIDA Communication Model', meaning: 'Four persuasive steps effective campaigns follow cleanly: Grab ATTENTION -> Hold INTEREST -> Spark DESIRE -> Trigger ACTION!' },
      { term: 'Push vs Pull Strategy', meaning: 'PUSH incentivizes middlemen/wholesalers via trade margins & sales reps to push boxes onto retail shelves; PULL spends heavy consumer ads making customers walk into stores demanding YOUR brand by name!' },
    ],
    formulas: [
      { label: 'Core Promotion Split', expression: 'Advertising = Long-Term "BUY OUR BRAND!" (Trust)  │  Sales Promo = Short-Term "BUY IT NOW!" (Incentive!)', notes: 'Wait: running non-stop Sales Promos every week destroys full-price brand value!' },
      { label: 'AIDA Funnel Checklist', expression: 'Attention (Hook/Headline) ─▶ Interest (Benefit) ─▶ Desire (Proof/Emotion) ─▶ Action (Buy / Click / Call!)', notes: 'Wait: ALWAYS end every advert or flyer with a crystal-clear Call to Action (CTA)!' },
    ],
    sections: [
      {
        heading: 'How the Five Promotion Tools Complement Each Other',
        paragraphs: [
          'Every promotional tool plays a different match position! Advertising (radio, Nollywood breaks, Instagram reels, expressway billboards) reaches millions simultaneously at low cost-per-viewer to build proud recognition over years. Sales Promotion supplies a sudden tactical kick—free sachet samples at campus orientation, "Buy 2 Get 1 Free" clearance packs, or "Win Solar TV" scratch cards—spiking instant short-term trials.',
          'Public Relations (PR) protects corporate goodwill by sponsoring clean scholarships, tree-planting drives, and honest crisis press statements—earning free trusted news stories buyers believe three times more than paid ads! Finally, Personal Selling closes high-value B2B contracts face-to-face, while Direct Marketing (SMS/WhatsApp loyalty messages) nurtures repeat past customers directly.',
        ],
      },
      {
        heading: 'AIDA Copywriting & Push vs Pull Synchronization',
        paragraphs: [
          'Before printing 5,000 flyers, check AIDA ruthlessly: does the top headline stop busy commuters (Attention)? Do 3 crisp benefits pull them in (Interest)? Do glowing real testimonials make them crave it (Desire)? And is there a bold phone number, QR code, or promo deadline triggering Action TODAY?',
          'Simultaneously align Push and Pull: send sales reps offering "Buy 10 cartons get 1 free" display racks to Onitsha traders (PUSH), while blasting catchy afternoon radio jingles making mothers ask kiosk owners by name (PULL)! Combined Push+Pull multiplies shelf movement cleanly.',
        ],
      },
    ],
    typesList: [
      { name: 'Consumer vs Trade Sales Promos', description: 'Consumer Promos: free samples, coupons, price-off bonus packs, sweepstakes. Trade Promos: wholesaler free-carton allowances, shelf display bonuses, dealer trips.', example: 'Free sample tasting works magic launching strange new food flavours!' },
      { name: 'PR & Crisis Tools', description: 'Press releases, community CSR scholarships, sports sponsorships, factory open days, press briefings.', example: 'Never lie during a product safety crisis—honest fast PR rebuilds trust.' },
      { name: 'Direct & Digital Loops', description: 'Targeted email newsletters, SMS birthday vouchers, WhatsApp Business catalogues, QR scan links.', example: 'Hyper-measurable: instantly tracks exact click-to-purchase rate!' },
    ],
    characteristics: [
      'Advertising is openly paid and controlled by the sponsor; Publicity is earned unpaid news coverage outside direct sponsor control.',
      'Sales Promotion accelerates IMMEDIATE short-run volume; Advertising builds durable long-term brand attitude.',
      'Effective IMC ensures flyers, website banners, staff shirts, and TV ads share ONE voice and promise.',
      'Consumer convenience goods lean heavily on Advertising + Sales Promo; heavy industrial B2B relies first on Personal Selling!',
    ],
    advantages: [
      'Combining Push (trade bonuses) and Pull (consumer ads) fills retail shelves AND moves boxes off them fast.',
      'PR sponsorships and genuine community goodwill create huge media credibility cheaply.',
      'AIDA structure turns sloppy flyers into clear measurable conversion messages.',
    ],
    disadvantages: [
      'Overusing endless "50% OFF" sales promotions trains shoppers to refuse ever buying at normal full price!',
      'Deceptive lottery promos or exaggerated fake skincare ads trigger FCCPC / APCON fines and permanent mistrust.',
      'Uncontrolled negative PR (viral video of dirty factory or rude attendant) spreads ten times faster than positive press releases.',
    ],
    table: {
      title: 'Five Promotion Mix Tools Compared',
      headers: ['Promotion Tool', 'Control & Payment', 'Core Strength', 'Classic Weakness'],
      rows: [
        ['Advertising', 'Paid; 100% sponsor-controlled', 'Reaches millions cheaply; builds prestige', 'One-way monologue; ignores immediate buyer objections'],
        ['Sales Promotion', 'Paid short-term incentive', 'Instant trial spike & fast stock clearance', 'Short-lived boost; erodes quality image if overused'],
        ['Public Relations (PR)', 'Low direct cost; low media control', 'Sky-high believability as independent news', 'Journalists may angle story critically or ignore pitch'],
        ['Personal Selling', 'Paid human sales force', 'Tailored 2-way answers; closes big B2B deals', 'Highest cost per single customer contact'],
        ['Direct Marketing', 'Targeted paid SMS/Email/Catalog', 'Fast, personalized & trackable response', 'Feels annoying spam without clear permission opt-in!'],
      ],
    },
    diagram: {
      title: 'Synchronizing Push & Pull Strategies Across Channels',
      ascii:
        'PUSH STRATEGY:  [Producer] ──(Sales Reps & Trade Bonuses)──▶ [Wholesalers/Retailers] ──▶ [Buyers]\n' +
        '\n' +
        'PULL STRATEGY:  [Producer] ══(Heavy TV / Radio / Social Ads)═══════════════════════════▶ [Buyers]\n' +
        '                                     (Buyers Walk Into Stores Demanding Brand!)',
      description: 'Top FMCG brands combine wholesale PUSH incentives with exciting consumer PULL campaigns.',
    },
    workedExamples: [
      {
        problem: 'Design a short promotional flyer text for a new Solar Study Lamp ("BrightStudy") targeting SS3 WAEC candidates in Nigeria using the exact four AIDA stages.',
        steps: [
          'Attention (Hook): "BLACKOUT AT 9 PM? DON’T LET NEFA FAIL YOUR WAEC!"',
          'Interest (Specs): "20 Hours Bright Eye-Safe LED + Built-in Phone Power Bank on One Sunny Charge!"',
          'Desire (Proof): "Trusted by 8,000+ top science students nationwide with 1-Year Swap Guarantee."',
          'Action (CTA): "Show Student ID at Main Gate Bookshop BEFORE Friday for ₦1,500 Off—Call 080-XXX!"',
        ],
        answer: 'Structured AIDA hook -> features -> student social proof -> timed student-discount CTA.',
      },
      {
        problem: 'Contrast a Consumer Sales Promotion against a Trade Sales Promotion using a bottled malt drink.',
        steps: [
          'Consumer Promo: Aimed directly at household shoppers—"Check under crown cork for instant free bottle or airtime!"',
          'Trade Promo: Aimed at wholesalers/supermarkets—"Buy 20 crates this week, get 2 crates free + branded fridge display!"',
        ],
        answer: 'Consumer pulls end-drinkers; Trade pushes crates onto retail shelves.',
      },
    ],
    keyPoints: [
      'Integrated Marketing Communications unifies Advertising, Sales Promotion, PR, Personal Selling, and Direct Marketing.',
      'Advertising builds long-term brand preference; Sales Promotion injects short-term buying urgency.',
      'Public Relations builds unmatched third-party credibility through goodwill, scholarships, and honest media briefings.',
      'Follow the AIDA funnel (Attention, Interest, Desire, Action) on every advert and pitch.',
      'Coordinate Push (trade deals to retailers) alongside Pull (mass ads making consumers request brands).',
    ],
    topicSummary:
      'Harmonizing the five Promotion Mix tools through AIDA messaging and combined Push-Pull campaigns converts awareness into lasting revenue without cheapening brand equity.',
    practiceQuestions: [
      { question: 'List all five components of the Promotion Mix.', answer: 'Advertising, Sales Promotion, Public Relations (PR), Personal Selling, and Direct Marketing.', explanation: 'Integrated together under IMC.' },
      { question: 'Differentiate cleanly between Advertising and Publicity / PR on cost and credibility.', answer: 'Advertising is paid and controlled by the sponsor yet viewed with mild skepticism; Publicity is unpaid third-party news coverage carrying high believability yet no guaranteed control.', explanation: 'Good PR complements paid ad trust.' },
      { question: 'What do the four letters of the AIDA promotional model stand for?', answer: 'Attention -> Interest -> Desire -> Action.', explanation: 'Blueprints persuasive ad layouts and sales calls.' },
      { question: 'Distinguish a Push Strategy from a Pull Strategy using a beverage launch.', answer: 'Push uses trade discounts and sales reps to push cartons into wholesale/retail shelves; Pull uses mass consumer ads so shoppers ask retailers specifically for the drink.', explanation: 'Most FMCGs deploy both together.' },
      { question: 'Give two Consumer Sales Promotion tools and two Trade Sales Promotion tools.', answer: 'Consumer: free samples, bonus packs/coupons/contests; Trade: free extra cartons ("buy 10 get 1"), shelf display allowances.', explanation: 'Never run heavy discounts nonstop or perceived value drops.' },
      { question: 'Why does B2B heavy industrial equipment rely mostly on Personal Selling rather than funny TV adverts?', answer: 'Expensive complex technical specs require customized engineering demos, price negotiation, and Buying Centre trust built face-to-face.', explanation: 'TV ads cannot close multi-million factory tender specs.' },
    ],
  },
  {
    id: 'sss-marketing-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Second Term',
    order: 12,
    title: 'Advertising Media Selection',
    summary:
      'Informative vs Persuasive vs Reminder Advertising, Print (Newspapers/Magazines), Broadcast (Radio—mass local language king! vs TV), Outdoor (Billboards/Transit BRT), Digital (Search/Social/Influencers), Reach × Frequency metrics, and ARCON / APCON Nigerian ad standards.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Putting a brilliant billboard along a lonely unlit bush road or running English TikTok ads exclusively for rural farmers lacking smartphones burns advertising millions quietly! Selecting winning Advertising Media demands matching Reach, Frequency, Target Audience habits, visual/audio impact, and strict Nigerian advertising ethics (ARCON—formerly APCON) right against campaign goals.',
    definitions: [
      { term: 'Informative vs Persuasive vs Reminder Ads', meaning: 'INFORMATIVE educates early Intro buyers how a new innovation works; PERSUASIVE builds brand preference against rivals in Growth ("CloseUp beats Plaque"); REMINDER keeps giant mature brands fresh ("Always Coca-Cola"!).' },
      { term: 'Reach, Frequency & CPM (Cost Per Mille)', meaning: 'REACH = % of target buyers seeing ad at least once; FREQUENCY = average times each sees it; CPM = Naira cost to reach 1,000 targeted viewers (`Ad Cost ÷ Audience × 1,000`)!' },
      { term: 'Broadcast Media (Radio vs Television)', meaning: 'RADIO penetrates rural farms, taxis, and local Yoruba/Igbo/Hausa/Pidgin audiences cheaply; TELEVISION adds rich motion, colour, and family emotion at steepest ad slot prices.' },
      { term: 'Outdoor & Transit Media (OOH)', meaning: 'Expressway mega-billboards, gantry arches, Danfo/BRT bus wraps, and bus-stop shelters repeating daily commuter reminders non-stop.' },
      { term: 'ARCON (formerly APCON)', meaning: 'Advertising Regulatory Council of Nigeria—statutory regulator vetting adverts for truthfulness, safety, decency, and banning deceptive tobacco/quack medical claims.' },
    ],
    formulas: [
      { label: 'Advertising Cost Efficiency Metric (CPM)', expression: 'Cost Per Thousand (CPM) = (Total Media Cost ÷ Audience Reached) × 1,000!', notes: 'Wait: NEVER pick cheapest total ad cost blindly—compare Cost Per TARGET Buyer Reached cleanly!' },
      { label: 'PLC Stage Ad Purpose Alignment', expression: 'Introduction ──▶ Informative  │  Growth ──▶ Persuasive / Competitive  │  Maturity ──▶ Reminder!', notes: 'Clean 1-to-1 link back to Term 1 Product Life Cycle!' },
    ],
    sections: [
      {
        heading: 'Matching Print, Radio, TV, Outdoor & Digital Media Cleanly',
        paragraphs: [
          'Each medium excels in a sharp Nigerian niche: Radio remains unmatched across grassroots markets, commercial buses, and local languages (Pidgin, Hausa, Yoruba, Igbo jingles work even where literacy or electricity dips!); Television rules emotional mass family branding (match-day football breaks, cooking shows); Newspapers deliver authoritative corporate notices, tenders, and financial disclosures; Magazines serve high-income glossy fashion and luxury interiors with crisp colour paper.',
          'Meanwhile, Outdoor billboards and BRT transit buses shout bold 5-word messages across busy Lagos/Abuja gridlock, while Digital Ads (Google Search capturing active buyers typing "solar installer Abuja", plus Instagram/TikTok creator reels) deliver laser-sharp demographic targeting and instant click-to-WhatsApp checkout!',
        ],
      },
      {
        heading: 'Budgeting Reach × Frequency & Vetting Ethics via ARCON',
        paragraphs: [
          'Media planners balance Reach (wide fresh eyeballs for a brand-new soda!) against Frequency (repeating a complex hospital/insurance benefit 5–7 times until remembered) within fixed budgets. Before buying any slot, calculate CPM across target prospects rather than raw audience size: ₦500k on a youth tech podcast beats ₦500k on an unrelated print paper if you sell coding bootcamps.',
          'Under Nigerian law, ARCON (Advertising Regulatory Council of Nigeria) + NAFDAC screen public health, alcohol, finance, and consumer claims before broadcast—banning fake miracle cures, unsafe kids’ stunts, and unverified "Tested #1 Best" lies!',
        ],
      },
    ],
    typesList: [
      { name: 'Broadcast & Print Channels', description: 'Radio (high reach, local audio), TV (sight+sound+motion, pricey), Newspapers (daily urgent notices), Magazines (targeted high quality, slow lead time).', example: 'Radio thrives in cars and rural northern markets without stable grid TV!' },
      { name: 'Out-of-Home (OOH) & Transit', description: 'Highway LED boards, bus shelters, painted kiosks, BRT/Danfo wraps.', example: 'Obey the 7-word max rule—commuters driving 60 km/h cannot read 5-sentence billboards!' },
      { name: 'Digital & Search Advertising', description: 'Search Engine Ads (SEM/Google), Paid Social (Meta/TikTok/LinkedIn), Local Influencers, Mobile In-App banners.', example: 'Google Search catches buyers at the exact second they look to purchase!' },
    ],
    characteristics: [
      'Radio delivers unmatched geographic & linguistic grassroots reach at low production cost, yet lacks visuals.',
      'Billboards require giant bold typography and ≤7 crisp words because drivers glance for <3 seconds.',
      'Digital advertising yields granular real-time clicks and purchase tracking (ROI), whereas billboard impressions stay rough estimates.',
      'ARCON enforces honesty, social decency, and NAFDAC vetting on broadcast and print Nigerian campaigns.',
    ],
    advantages: [
      'Radio and local-language audio jingles overcome print illiteracy and electricity outages effortlessly.',
      'Digital social/search media lets tiny SMEs launch highly targeted ads starting under ₦10,000.',
      'TV + OOH builds instant household trust and national corporate stature.',
    ],
    disadvantages: [
      'Prime TV slots and illuminated Lekki/Abuja gantry billboards swallow huge budgets beyond small firms.',
      'Short newspaper lifespans (wrapped as suya paper next day!) waste ads if repeated infrequently.',
      'Ad-blockers and fast-swipe scrolling cause impatient phone users to skip poorly hooked digital ads inside 2 seconds.',
    ],
    table: {
      title: 'Advertising Media Strengths, Weaknesses & Ideal Fit',
      headers: ['Medium', 'Standout Strengths', 'Core Limitation', 'Best Nigerian Use Case'],
      rows: [
        ['Radio', 'Ultra-cheap, mobile, works offline & in local tongues', 'Audio-only; no product visual or pack demo', 'Agri-inputs, local medicines, mass FMCG jingles'],
        ['Television', 'Sight + sound + motion; massive family emotional punch', 'Expensive production + prime airtime cost', 'National noodles, beverages, telecoms, banks'],
        ['Newspapers', 'High credibility, deep detail, fast next-day booking', 'Short 24-hr shelf life; blurry newsprint photos', 'Legal tenders, bank reports, car promos, jobs'],
        ['Outdoor / Transit', '24/7 inescapable commuter repetition; high geographic pick', 'Zero long text; zero audience self-selection', 'Big phone brands, concerts, directional store signs'],
        ['Digital Social/Search', 'Laser targeting, tiny min budget, instant click metrics', 'Skippable clutter; misses offline rural pockets', 'SME fashion, courses, fintech apps, e-commerce'],
      ],
    },
    diagram: {
      title: 'Choosing Media by Budget, Audience & Message Complexity',
      ascii:
        'High Budget + Mass Emotion? ───▶ Television + Highway OOH\n' +
        'Rural + Local Language Mass? ──▶ Regional FM Radio (Hausa/Yoruba/Igbo/Pidgin)\n' +
        'Tight SME Budget + Urban Youth? ─▶ Social Reels + Google Search + WhatsApp Link\n' +
        'Formal Specs / Notices? ───────▶ Daily Newspapers / Trade Magazines',
      description: 'Never pick media purely because competitors use it—match exact buyer habits and message proof needs.',
    },
    workedExamples: [
      {
        problem: 'Compare CPM (Cost Per Thousand Impressions) between Radio Station X charging ₦120,000 for a morning slot reaching 40,000 target drivers versus Newspaper Y charging ₦180,000 reaching 30,000 target readers. Which yields better Reach efficiency?',
        steps: [
          'Radio Station X CPM = (₦120,000 ÷ 40,000) × 1,000 = ₦3,000 per 1,000 listeners!',
          'Newspaper Y CPM = (₦180,000 ÷ 30,000) × 1,000 = ₦6,000 per 1,000 readers!',
          'Radio X costs literally HALF per 1,000 targeted buyers—though if visual diagrams or fine print legal forms matter, Newspaper Y wins on visual proof!',
        ],
        answer: 'Radio X wins on cost efficiency (₦3,000 CPM vs ₦6,000 CPM); choose Radio for jingles or Newspaper if visual detail is essential.',
      },
      {
        problem: 'Critique a highway express billboard carrying 65 tiny words explaining ten technical ingredients of a fertilizer bag.',
        steps: [
          'Fatal Billboard Mistake: Cars passing at 70 km/h have ~3 seconds max to read!',
          'Sixty-five tiny words blur completely unreadable—zero AIDA Attention or Action!',
          'Fix: Keep max 6 bold words + Giant Bag Image + Short Phone/Dealer Sign ("MAIZE +40% HARVEST! GROW-FAST NPK — Mile 12 Dealers")!',
        ],
        answer: 'Far too text-heavy for 3-second fast traffic; trim to ≤7 bold words + clear bag image + simple locator.',
      },
    ],
    keyPoints: [
      'Match advertising purpose to PLC stage: Informative (Intro), Persuasive (Growth), Reminder (Maturity).',
      'Compare media options objectively using Reach, Frequency, Target Fit, and CPM (Cost per 1,000 viewers).',
      'Radio leads rural/local-language mass coverage; TV dominates national emotion; Digital masters surgical SME ROI.',
      'Outdoor billboards must obey the 3-second glance rule (bold graphic + ≤7 crisp words).',
      'ARCON (formerly APCON) regulates Nigerian advertising honesty, ethics, and public safety vetting.',
    ],
    topicSummary:
      'Selecting advertising channels strategically by target demographics, CPM efficiency, creative constraints, and ARCON compliance maximises awareness per marketing naira.',
    practiceQuestions: [
      { question: 'Differentiate Informative, Persuasive, and Reminder Advertising across the Product Life Cycle.', answer: 'Informative educates buyers on brand-new Intro categories; Persuasive wins switching share vs rivals in Growth; Reminder keeps mature household leaders top-of-mind.', explanation: 'Shifts cleanly as markets mature.' },
      { question: 'State two standout advantages of FM Radio over Television for a Nigerian agricultural input company.', answer: 'Far cheaper ad slots/production and unmatched reach across rural farming belts via local Yoruba, Igbo, Hausa, and Pidgin stations without grid power limits.', explanation: 'Audio travels inside tractors, stalls, and buses.' },
      { question: 'Calculate CPM if an Instagram campaign costs ₦45,000 and reaches 15,000 verified local shoppers.', answer: '₦3,000 per 1,000 shoppers.', explanation: '(45,000 ÷ 15,000) × 1,000 = ₦3,000.' },
      { question: 'State the "3-Second Rule" for highway Billboard creative layout.', answer: 'Use maximum ~6–7 large high-contrast words alongside one crystal-clear product visual so passing drivers absorb the message cleanly within 3 seconds.', explanation: 'Avoid paragraphs on moving roads.' },
      { question: 'Name Nigeria’s federal statutory advertising regulatory council (formerly APCON).', answer: 'ARCON — Advertising Regulatory Council of Nigeria.', explanation: 'Vets ethics, truthfulness, and health safety claims.' },
      { question: 'Why is Digital Search/Social Advertising uniquely attractive to a small Lagos bakery startup compared with national TV?', answer: 'Zero million-naira minimum entry, surgical neighbourhood-radius targeting, and instant trackable WhatsApp orders per naira spent.', explanation: 'Scales cleanly from small tests.' },
    ],
  },
  {
    id: 'sss-marketing-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Second Term',
    order: 13,
    title: 'Personal Selling & Sales Process',
    summary:
      'Personal Selling role vs Advertising, traits of top Ethical Salespeople, the Seven-Step Personal Selling Process (Prospecting -> Pre-Approach -> Approach -> Presentation -> Handling Objections -> Closing -> Follow-Up), FAB technique, and field territory management.',
    readMinutes: 16,
    notes: [],
    introduction:
      'A glossy billboard cannot inspect a supermarket’s empty back shelves, listen empathetically to a clinic director’s budget fear, or demonstrate how a new diagnostic X-ray machine calibrates cleanly! Skilled Personal Selling puts human trust, consultative listening, and the structured Seven-Step Sales Process directly across the table—turning hesitant prospects into lifelong B2B and high-ticket retail clients.',
    definitions: [
      { term: 'Personal Selling', meaning: 'Face-to-face (or live phone/video) two-way persuasive interaction between a trained sales representative and prospective buyers to solve needs and win orders.' },
      { term: 'Seven-Step Selling Process', meaning: '1. Prospecting & Qualifying -> 2. Pre-Approach Prep -> 3. Approach -> 4. Presentation & Demo -> 5. Handling Objections -> 6. Closing the Sale -> 7. Follow-Up!' },
      { term: 'Prospecting & Qualifying ("BANT")', meaning: 'Finding potential leads and filtering genuine prospects who hold Budget (money), Authority (can sign), Need, and Timeline—stopping wasted pitches on non-buyers!' },
      { term: 'FAB Presentation Technique', meaning: 'Connecting every product specification clearly from dry technical Feature -> Advantage -> emotional Customer Benefit ("5000 mAh battery [F] runs 2 days [A] so blackout nights NEVER kill your sales calls [B]!")!' },
      { term: 'Trial Close & Objection Handling', meaning: 'Using gentle clarifying questions to uncover hidden fears ("Price? Warranty? Trust?") smoothly—then asking respectfully for the order (Closing) once concerns resolve!' },
    ],
    formulas: [
      { label: 'The FAB Value Bridge', expression: 'Technical FEATURE  ──▶  Practical ADVANTAGE  ──▶  Personal Customer BENEFIT ("What’s In It For Me?")', notes: 'Buyers rarely buy specs ("1.5 mm steel")—they buy Benefits ("zero burglary break-ins for your family!")!' },
      { label: 'Closing Golden Truth', expression: '80% of Sales Happen AFTER 4–5 Polite Follow-Ups — Yet Most Amateur Reps Quit After 1 "Not Now"!', notes: 'Respectful persistence without pushy lying separates top consultants from desperate hawkers!' },
    ],
    sections: [
      {
        heading: 'Walking Step-by-Step Through the Seven-Step Sales Process',
        paragraphs: [
          'Great sales happen BEFORE you ever knock on the office door! Step 1 (Prospecting) builds warm referrals and industry lists while disqualifying broke dead-ends; Step 2 (Pre-Approach) researches the principal’s school size, pain points, and rival suppliers online beforehand; Step 3 (Approach) opens warmly in the first 30 seconds by dressing neatly, smiling, thanking their time, and asking smart diagnostic questions rather than vomiting a memorized speech!',
          'Step 4 (Presentation) weaves real live demonstrations around FAB Benefits tailored solely to what the buyer just revealed; Step 5 (Handling Objections) welcomes polite pushback ("Too expensive!") warmly using Feel-Felt-Found ("I understand—other clinics felt that upfront too until saving ₦90k/month diesel!") and breaks large costs into small daily savings; Step 6 (Closing) asks smoothly for the commitment ("Shall we install Monday or Wednesday morning?"); and Step 7 (Follow-Up) confirms spotless delivery, earning glowing repeat referrals!',
        ],
      },
      {
        heading: 'Consultative Ethics, Sales Force Types & Motivation',
        paragraphs: [
          'Modern firms deploy diverse reps: Order Takers (routine retail clerks restocking kiosks), Order Getters (hunting creative new B2B hospital/school contracts), and Missionary/Technical Sales Engineers (medical reps briefing doctors cleanly on new drug science without pushing direct invoices!).',
          'Smart sales managers motivate territories using balanced Salary + Commission mixes (pure 100% salary breeds laziness; pure 100% commission tempts ruthless high-pressure lies!), clear realistic quotas, and clean integrity—never promising fake warranty coverage just to grab an immediate sign-off!',
        ],
      },
    ],
    typesList: [
      { name: 'Seven Steps Summary', description: '1. Prospecting -> 2. Pre-Approach -> 3. Approach -> 4. FAB Presentation -> 5. Objections -> 6. Close -> 7. Follow-Up.', example: 'Skipping Step 7 (Follow-Up) invites Cognitive Dissonance and kills referrals!' },
      { name: 'Classic Sales Objections', description: 'Price ("Too costly"), Need ("Our old one works"), Authority ("Ask my partner"), Trust ("Never heard of your brand").', example: 'Reframe high Price cleanly as lower Total Lifetime Cost (Cost ÷ 5 years!).' },
      { name: 'Smart Closing Techniques', description: 'Assumptive Close ("Preferred delivery Tuesday?"), Choice Close ("Silver or Black frame?"), Summary Close (recap agreed benefits then ask!).', example: 'Ask calmly—never beg or bully!' },
    ],
    characteristics: [
      'Two-way listening makes Personal Selling uniquely adaptive compared with rigid one-way billboards.',
      'Listening carefully (~60% listen / 40% talk) exposes exact pain points before pitching FAB benefits.',
      'Objections rarely mean "Never!"—they usually signal "I still need proof on price or reliability!"',
      'Follow-Up completes the loop by verifying installation and preventing buyer remorse.',
    ],
    advantages: [
      'Customizes product demonstrations dynamically to each buyer’s exact concerns.',
      'Collects instant honest competitor intelligence straight from shop floors.',
      'Closes high-value B2B equipment, real estate, and long-term supply agreements billboards cannot seal alone.',
    ],
    disadvantages: [
      'Highest financial cost per individual customer reached (salaries, cars, transport, hotel expenses).',
      'Unethical aggressive pushy reps destroy company reputation rapidly when over-promising features.',
      'Star sales reps quitting suddenly sometimes take loyal corporate client relationships to rivals.',
    ],
    table: {
      title: 'The Seven-Step Personal Selling Process Checklist',
      headers: ['Step', 'Primary Objective', 'Key Action Tip'],
      rows: [
        ['1. Prospecting', 'Identify qualified likely buyers', 'Screen Budget, Authority & genuine Need early'],
        ['2. Pre-Approach', 'Research client & plan call goal', 'Learn buyer industry pains before stepping inside'],
        ['3. Approach', 'Build warm instant rapport', 'Tidy dress, punctual smile & thoughtful opener question'],
        ['4. Presentation', 'Prove personalized solution value', 'Translate specs via Feature -> Advantage -> Benefit (FAB)'],
        ['5. Objections', 'Resolve doubts empathetically', 'Acknowledge calmly, verify root concern & prove ROI'],
        ['6. Closing', 'Ask clearly for confirmed order', 'Offer clear Choice/Summary close cleanly'],
        ['7. Follow-Up', 'Confirm joy & spark referrals', 'Check delivery within 48 hrs & handle any hitches'],
      ],
    },
    diagram: {
      title: 'Converting Spec Features Into Persuasive FAB Benefits',
      ascii:
        '[FEATURE: Inverter Pure-Sine Wave] ──▶ [ADVANTAGE: Zero Hum/Flicker] ──▶ [BENEFIT: Protects Costly Lab TVs & Laptops!]',
      description: 'Every pitch point should travel all the way from hardware trait to concrete client emotional/financial peace.',
    },
    workedExamples: [
      {
        problem: 'A school proprietor pushes back against a ₦180,000 automated school SMS/CBT fee software pitch saying: "Too expensive—paper ledgers are nearly free!" Demonstrate Step 5 (Handling Objections) using FAB + ROI framing.',
        steps: [
          'Validate Calmly: "I completely understand guarding school cash carefully—several principals felt the exact same before trying us!"',
          'Quantify Hidden Ledger Costs: "With 400 students, missing just 3 unpaid balances or spending 40 teacher hours typing report cards costs far over ₦180,000 per term!"',
          'Prove Benefit + Close Gently: "That’s just ₦150 per student/term to automate results and SMS fee alerts cleanly—shall we run a free 1-class demo this Thursday?"',
        ],
        answer: 'Empathize -> expose hidden manual error/labour costs -> divide fee per student/term -> propose low-risk Thursday trial close.',
      },
      {
        problem: 'Why do top B2B sales teams treat Step 7 (Follow-Up) as their most profitable hour rather than rushing away immediately after receiving payment?',
        steps: [
          'Immediate post-sale delivery check wipes out Cognitive Dissonance cleanly.',
          'Builds genuine trust yielding repeat re-orders AND zero-cost warm referrals to fellow business owners in their WhatsApp/association network!',
        ],
        answer: 'Follow-Up cures buyer remorse, locks repeat renewals, and harvests warm free referrals.',
      },
    ],
    keyPoints: [
      'Personal Selling delivers tailored two-way persuasion ideal for high-value, complex, or B2B offerings.',
      'Master all 7 steps sequentially: Prospecting -> Pre-Approach -> Approach -> Presentation -> Objections -> Closing -> Follow-Up.',
      'Use FAB storytelling to translate dry technical specifications into tangible buyer Benefits.',
      'Treat Objections calmly as polite requests for reassurance rather than personal insults.',
      'Great ethical reps listen more than they talk, never lie about flaws, and always Follow Up post-sale.',
    ],
    topicSummary:
      'Disciplined prospecting, empathetic discovery, FAB demonstrations, calm objection resolution, and faithful follow-up transform human sales encounters into trusted partnerships.',
    practiceQuestions: [
      { question: 'List all seven stages of the Personal Selling Process in logical order.', answer: '1. Prospecting & Qualifying; 2. Pre-Approach; 3. Approach; 4. Presentation & Demo; 5. Handling Objections; 6. Closing the Sale; 7. Follow-Up.', explanation: 'Systematic consultative sales cycle.' },
      { question: 'Explain the FAB framework using a water-purifier pitch to a Nigerian family.', answer: 'Feature: Multi-stage UV + Ceramic filter; Advantage: Kills 99.9% microbes without boiling gas; Benefit: Keeps your kids safe from typhoid while cutting monthly cooking-gas/sachet-water bills!', explanation: 'Benefit seals buyer motivation.' },
      { question: 'Give three essential personal qualities of a successful ethical sales representative.', answer: 'Deep product knowledge, genuine active listening empathy, honest integrity (plus neat appearance & resilience).', explanation: 'Trust outlasts pushy tricks.' },
      { question: 'Why is Step 2 (Pre-Approach) critical before walking into a corporate buyer’s office?', answer: 'Researching the company’s size, current problems, and decision maker stops embarrassing clueless mistakes and tailors every benefit immediately.', explanation: 'Shows sharp professional respect.' },
      { question: 'Suggest a polite response when a prospect objects, "Let me think about it and get back to you next year."', answer: 'Validate warmly, clarify gently ("To be helpful, is your main hesitation around budget timing or system setup?"), and suggest a concrete next-step trial or clear check-in date.', explanation: 'Separates polite stall from true concern.' },
      { question: 'Contrast pure fixed Salary pay against Salary + Commission compensation for field sales teams.', answer: 'Pure salary secures service care yet weakens hunger for tough new leads; Salary + Commission balances steady base security with sharp hungry performance rewards.', explanation: 'Industry standard compensation mix.' },
    ],
  },
  {
    id: 'sss-marketing-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Second Term',
    order: 14,
    title: 'Customer Relationship Management',
    summary:
      'Acquisition Cost vs Customer Retention Cost (5× rule!), Customer Lifetime Value (CLV) calculation, CRM software databases & touchpoint mapping, Loyalty tiers/rewards, Net Promoter Score (NPS), and Service Recovery Paradox.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Filling a leaky bucket by splashing expensive adverts for brand-new strangers while loyal customers quit silently over rude delivery ruins profit silently! Winning new buyers costs roughly FIVE TIMES MORE than keeping existing buyers thrilled! Modern Customer Relationship Management (CRM) tracks every interaction, calculates Customer Lifetime Value (CLV), and turns simple one-time shoppers into enthusiastic vocal brand evangelists.',
    definitions: [
      { term: 'Customer Relationship Management (CRM)', meaning: 'Company-wide strategy & database software uniting sales, marketing, and support histories for every individual customer so service feels warm, personal, and seamless!' },
      { term: 'Customer Lifetime Value (CLV)', meaning: 'Total net profit a company expects to earn from ONE loyal customer across their entire multi-year relationship (`Avg Spend × Frequency × Years Retained × Margin%`).' },
      { term: 'Customer Churn / Attrition', meaning: 'Rate at which existing customers stop buying and walk away to competitors (`Lost Customers ÷ Starting Customers × 100%`).' },
      { term: 'Net Promoter Score (NPS)', meaning: 'Single-question loyalty thermometer ("How likely 0–10 are you to recommend us?"): % Promoters (9–10) minus % Detractors (0–6)!' },
      { term: 'Service Recovery Paradox', meaning: 'Proven delight phenomenon where a customer whose complaint gets resolved with extraordinary speed, warmth, and sincerity ends up MORE loyal than someone who never experienced a hitch!' },
    ],
    formulas: [
      { label: 'Customer Lifetime Value (CLV) Simple Formula', expression: 'CLV = Average Purchase Value × Purchases Per Year × Retention Years (× Profit Margin %)', notes: 'Wait: realizing ONE angry customer isn’t just one lost ₦3,000 lunch—it’s ₦300,000+ lost lifetime CLV!' },
      { label: 'Retention Multiplier Law', expression: 'Cost of Acquiring 1 New Customer  ≈  5 × Cost of Retaining 1 Existing Customer!', notes: 'Cutting Churn by just 5% commonly lifts annual corporate profit 25%+!' },
    ],
    sections: [
      {
        heading: 'From Transaction Focus to Customer Lifetime Value (CLV)',
        paragraphs: [
          'Shortsighted shopkeepers treat every sale as a one-off battle—squabbling angrily over a ₦500 faulty cable until the buyer leaves forever! Calculating Customer Lifetime Value transforms attitude instantaneously: a loyal family buying ₦12,000 bakery bread and snacks every month at 25% margin stays worth ₦36,000 profit EVERY year—or ₦360,000 across ten years plus four friends referred!',
          'CRM databases (HubSpot, Salesforce, Zoho, or neat small-business WhatsApp labels + Google Sheets) capture exact customer preferences, birthdays, past purchases, and prior complaints so ANY agent greeting Mrs. Ojo immediately sees her favourite pack size instead of making her repeat herself angrily three times.',
        ],
      },
      {
        heading: 'Building Loyalty Loops & Mastering Service Recovery',
        paragraphs: [
          'Effective retention avoids spammy daily "Buy Now!" broadcasts that irritate inboxes: send personalized care tips ("How to extend battery life"), tiered loyalty points (MTN/airlines reward miles, supermarket cashback cards), VIP early access, and honest satisfaction polls via Net Promoter Score (NPS).',
          'When mistakes inevitably strike—late courier parcel, missing soup bowl, double bank debit—deploy the 4-Step Service Recovery protocol IMMEDIATELY: (1) Listen patiently without arguing or blaming the customer; (2) Apologize sincerely owning the glitch; (3) Fix or refund rapidly beyond bare minimum ("replace fast + free drink/credit"); and (4) Fix the root cause so it never repeats!',
        ],
      },
    ],
    typesList: [
      { name: 'CRM Pillars & Types', description: 'Operational CRM (automates sales/support tickets), Analytical CRM (predicts churn & VIP big spenders), Collaborative CRM (shares notes across phone/chat/branch).', example: 'Banks spot silently declining account balances via Analytical CRM to call VIPs before they close accounts!' },
      { name: 'Loyalty Program Formats', description: 'Points-per-Naira cards, Tiered VIP perks, Cashback wallets, Referral double bonuses ("Invite friend, both get ₦1,000!").', example: 'Opay/PalmPay cashback & referral bonuses propelled massive viral Nigerian adoption!' },
      { name: 'NPS Scoring Bands', description: '9–10 = Promoters (rave aloud); 7–8 = Passives (indifferent); 0–6 = Detractors (warn friends away!).', example: 'NPS = (% Promoters) − (% Detractors), ranging cleanly from −100 to +100!' },
    ],
    characteristics: [
      'Acquiring brand-new prospects costs roughly 5× more cash than retaining satisfied repeat buyers.',
      'CRM treats data as a memory bank enabling personalized human warmth—not robotic spam blasts.',
      'One ignored Detractor complaint online can scare away dozens of quiet lurking prospects.',
      'Loyal retained customers spend larger average baskets, buy higher margins, and recruit free referrals.',
    ],
    advantages: [
      'Stabilizes recurring revenue even during tight economic seasons when new lead ads slow down.',
      'Increases profit margins per buyer cleanly via cross-selling and free word-of-mouth referrals.',
      'Empowers rapid empathetic Service Recovery because agents see full customer context instantly.',
    ],
    disadvantages: [
      'Enterprise CRM software subscriptions plus clean staff data-entry habits take discipline.',
      'Creepy hyper-tracking or spamming buyers’ phones daily triggers instant unsubscribe backlash & NDPR risks.',
      'Shallow "fake plastic loyalty cards" break down immediately if core product quality fails.',
    ],
    table: {
      title: 'Transactional Selling vs Relationship CRM Approach',
      headers: ['Dimension', 'Old Transactional Focus', 'Modern Relationship CRM'],
      rows: [
        ['Primary Metric', 'Today’s single invoice count', 'Customer Lifetime Value (CLV) & Churn %'],
        ['Interaction Span', 'Ends the moment cash clears', 'Continuous post-purchase care & renewals'],
        ['Complaint View', '"Annoying troublemakers wanting freebies"', 'Free intelligence & Service Recovery opportunity'],
        ['Marketing Spend Focus', '90% chasing unfamiliar strangers', 'Balanced retention, loyalty tiers & referrals'],
      ],
    },
    diagram: {
      title: 'The Four-Step Service Recovery Paradox Loop',
      ascii:
        '[Mistake Strikes!] ─▶ [1. Listen Calmly] ─▶ [2. Sincere Apology] ─▶ [3. Fast Generous Fix]\n' +
        '                                                                                │\n' +
        '               [Stronger Loyalty Than Before!] ◀──── [4. Root Process Repair] ◀─┘',
      description: 'Swift empathetic complaint ownership often elevates trust above flawless zero-incident baselines.',
    },
    workedExamples: [
      {
        problem: 'A small fitness gym charges ₦15,000 monthly membership (with ₦5,000/month operating cost = ₦10,000 monthly profit margin per member). Average members stay 2.5 years before relocating, and a digital ad costs ₦25,000 to win ONE new sign-up. Compute (a) Customer Lifetime Value (CLV), and (b) compare CLV against Acquisition Cost.',
        steps: [
          'Monthly Net Profit Margin = ₦15,000 − ₦5,000 = ₦10,000/month.',
          'Retention Months = 2.5 years × 12 = 30 months.',
          '(a) CLV = ₦10,000/month × 30 months = ₦300,000 net lifetime profit per loyal member!',
          '(b) CLV-to-CAC Ratio = ₦300,000 ÷ ₦25,000 = 12 : 1 (every ₦25k spent wisely returns ₦300k net profit—making polite gym cleanliness & retention worth gold!).',
        ],
        answer: 'CLV = ₦300,000 per member (12× acquisition cost)—proving retention investments pay handsomely!',
      },
      {
        problem: 'Out of 100 surveyed diners at a restaurant: 60 score 9–10 (Promoters), 25 score 7–8 (Passives), and 15 score 0–6 (Detractors). Calculate the Net Promoter Score (NPS) and explain what to do next.',
        steps: [
          'Formula: NPS = % Promoters − % Detractors (Passives are excluded from the subtraction!).',
          'NPS = 60% − 15% = +45 (solid healthy positive loyalty!).',
          'Next Step: Call back those 15 Detractors politely within 24 hours to fix cold soup/wait-time gripes immediately!',
        ],
        answer: 'NPS = +45; prioritize swift outreach to the 15 Detractors to repair churn causes.',
      },
    ],
    keyPoints: [
      'Retaining loyal happy customers costs roughly 5× less than acquiring unfamiliar strangers from scratch.',
      'Customer Lifetime Value (CLV) measures total long-run net profit generated across years of relationship.',
      'CRM systems unify customer history, loyalty perks, and purchase logs across sales and support teams.',
      'Track Net Promoter Score (NPS = % Promoters minus % Detractors) regularly as an early churn alarm.',
      'Execute fast 4-step Service Recovery (Listen -> Apologize -> Fix Generously -> Prevent) when glitches occur.',
    ],
    topicSummary:
      'Disciplined CRM data, Customer Lifetime Value metrics, reward programs, and swift empathetic service recovery build profitable long-term customer loyalty.',
    practiceQuestions: [
      { question: 'Define Customer Relationship Management (CRM) and state why it beats isolated transaction selling.', answer: 'Systematic management of every customer touchpoint and preference history to maximize long-term satisfaction, retention, and lifetime value rather than chasing single blind sales.', explanation: 'Drives lower churn and steady referrals.' },
      { question: 'Compute the simple Customer Lifetime Value (CLV) if a salon client visits 8 times/year spending ₦6,000/visit at 50% profit margin for 4 years.', answer: '₦96,000 net CLV.', explanation: '(8 × ₦6,000 × 0.50) × 4 = ₦24,000/yr × 4 = ₦96,000.' },
      { question: 'Explain the "5× Acquisition vs Retention Rule" and how it guides marketing budgets.', answer: 'Winning a brand-new buyer typically costs ~5 times more ad/sales money than keeping an existing customer happy—justifying loyalty rewards and after-sales care.', explanation: 'Stops leaky-bucket ad waste.' },
      { question: 'Calculate NPS if 200 telecom subscribers respond: 110 score 9–10, 40 score 7–8, and 50 score 0–6.', answer: '+30.', explanation: 'Promoters = 55% (110/200); Detractors = 25% (50/200); NPS = 55 − 25 = +30.' },
      { question: 'List the four sequential steps for handling an angry customer complaint smoothly (Service Recovery).', answer: '1. Listen quietly without interrupting/blaming; 2. Apologize sincerely; 3. Fix or compensate swiftly/fairly; 4. Repair internal root flaw.', explanation: 'Turns frustrated buyers into advocates.' },
      { question: 'State one ethical/legal caution companies must observe when storing customer phones and birthdays inside CRM software.', answer: 'Comply strictly with NDPR consent and Data Minimization rules, lock databases safely against leaks, and honour opt-out stops cleanly.', explanation: 'Protects trust and avoids NDPC fines.' },
    ],
  },
  {
    id: 'sss-marketing-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Second Term',
    order: 15,
    title: 'Merchandising & Store Display',
    summary:
      'Visual Merchandising & Planogram shelf science ("Eye Level is Buy Level"), Store Layout patterns (Grid, Racetrack/Loop, Free-Flow), Point-of-Sale (POS) impulse triggers, Cross-Merchandising, lighting/scent ambience, and Retail Shrinkage control.',
    readMinutes: 15,
    notes: [],
    introduction:
      'Why do major Nigerian supermarkets always place daily staples like bread, milk, and rice deep at the VERY BACK of the store while glowing sweets, razor blades, and cold chocolates sit neatly right beside the cashier till? Over 60% of supermarket picks are decided spontaneously INSIDE the aisle! Strategic Merchandising & Store Display subtly guide foot traffic, sparkle at eye-level, and spark effortless extra basket sales.',
    definitions: [
      { term: 'Merchandising', meaning: 'Art and retail science of presenting the right goods, right quantities, neat facing, smart prices, and eye-catching displays at the point of purchase to maximize turnover!' },
      { term: 'Visual Merchandising & Planogram', meaning: 'Visual Merchandising creates attractive window displays, lighting, and colour blocks; a PLANOGRAM is an exact shelf map diagram specifying which SKU sits at eye-level vs bottom-shelf!' },
      { term: 'Eye Level is Buy Level', meaning: 'Golden retail rule proving products placed between ~1.2 m and 1.6 m adult eye height sell dramatically faster than tucked-away top or ankle-height shelves!' },
      { term: 'Cross-Merchandising', meaning: 'Placing complementary unrelated items side-by-side to nudge natural add-on sales (hanging tin-openers beside canned corned beef, phone cases beside chargers, or pasta beside tomato puree!).' },
      { term: 'Store Layout Modes (Grid vs Free-Flow)', meaning: 'GRID lays parallel long aisles maximizing dense shelf display for fast grocery runs; FREE-FLOW places angled islands inspiring relaxed browsing inside boutiques!' },
    ],
    formulas: [
      { label: 'Retail Shelf Height Revenue Hierarchy', expression: 'Top Stretch Shelf (Slow/Prestige)  │  EYE-LEVEL ZONE (1.2–1.6m: Fastest High-Margin!)  │  Kid-Eye Level (Cereal/Toys!)  │  Bottom Stoop (Heavy Bulk Rice!)', notes: 'Notice supermarkets place sugary snacks right at 0.9 m—straight at toddlers’ eye level in shopping trolleys!' },
      { label: 'Decompression Zone Caution', expression: 'First 2–3 Metres Inside Shop Entrance = "Decompression Zone" (Rushing Shoppers Walk Straight Past Signs!)', notes: 'Wait: NEVER bury your prized promo table right inside the door threshold—place hot promos 4 metres deeper!' },
    ],
    sections: [
      {
        heading: 'Store Layouts, Traffic Flow & Visual Merchandising Psychology',
        paragraphs: [
          'Every brick-and-mortar store layout serves a distinct shopper mission: Grid Layouts (Shoprite/Spar grocery halls) arrange clean parallel steel gondolas maximizing space per square metre and guiding rushed cooks swiftly toward dairy/meat corners at the back—exposing them to dozens of tempting aisles along the trip! Conversely, fashion boutiques and tech stores pick Free-Flow or Racetrack Loop paths slowing shoppers down with spotlight mannequins and bright clean mirrors.',
          'Neat "Facing" pulls every front pack flush forward cleanly against shelf lips ("looks freshly stocked even with 5 cans left!"), bold yellow/red price tags signal immediate deals cleanly, warm bakery smells pull customers sideways, and wide clutter-free aisles keep strollers and baskets moving comfortably.',
        ],
      },
      {
        heading: 'Cross-Merchandising, End-Caps, Checkout Impulse & Shrinkage',
        paragraphs: [
          'Savvy merchandisers turn aisle corners into cash multipliers: End-Cap displays facing main walkways grab double foot traffic for seasonal holidays (Christmas hampers, Back-to-School lunchboxes!); Cross-Merchandising pairs toothpaste beside toothbrushes or chilled malt beside meat-pies; and narrow Checkout Queues turn waiting 3 minutes into easy low-price Impulse buys (gums, batteries, lighters, mints!).',
          'At the same time, high-margin small cosmetics and electronics stay near staffed counters or locked glass cabinets alongside CCTV mirrors and barcode security tags to control shoplifting and internal pilferage ("Shrinkage").',
        ],
      },
    ],
    typesList: [
      { name: 'Three Main Retail Store Layouts', description: 'Grid (long parallel aisles—supermarkets/pharmacies), Loop/Racetrack (central path past every section—department stores), Free-Flow (organic clusters—boutiques).', example: 'Pharmacies use Grid for structured OTC aisles while spotlighting beauty counters freely.' },
      { name: 'High-Impact Display Zones', description: 'Window Front (pulls street walk-ins), End-Cap Gable (high-traffic aisle heads), Eye-Level Planogram, Checkout POS Counter.', example: 'Manufacturers literally pay stores "Slotting Fees" to secure Eye-Level shelf rows!' },
      { name: 'Visual Display Elements', description: 'Warm spotlights, crisp price signage, tidy facing/fronting, thematic seasonal props, mirrors, subtle music.', example: 'Clean yellow-white lighting makes fresh produce tomatoes glow appetizingly!' },
    ],
    characteristics: [
      'Adult Eye-Level (1.2–1.6 m) generates top retail turnover; heavy bulk sacks belong safely on sturdy bottom shelves.',
      'Shoppers naturally turn slightly right after crossing a clear entry Decompression Zone.',
      'Facing shelves forward makes stores look full, fresh, and trustworthy while simplifying FIFO checks.',
      'Clear readable price labels must sit directly under every SKU—missing prices stop shy buyers from picking items up!',
    ],
    advantages: [
      'Lifts average shopping-basket size substantially via subtle Cross-Merchandising and Impulse POS queues.',
      'Guides effortless self-service navigation, reducing frustrated questions to busy floor clerks.',
      'Reinforces brand luxury or everyday affordability instantly from storefront windows.',
    ],
    disadvantages: [
      'Cramped narrow cluttered aisles ("too many cartons blocking floors") drive stressed buyers out rapidly.',
      'Leaving faded dusty sun-bleached dummies inside dirty glass windows hurts trust worse than bare glass.',
      'Open low-shelf displays without mirrors/CCTV invite easy shoplifting shrinkage.',
    ],
    table: {
      title: 'Store Layout Patterns & Best Retail Matches',
      headers: ['Store Layout', 'Structural Shape', 'Shopper Behaviour Encouraged', 'Best Retail Fit'],
      rows: [
        ['Grid Layout', 'Long straight parallel rows + side corners', 'Fast efficient navigation past high SKU counts', 'Supermarkets, hardware, pharmacies'],
        ['Loop / Racetrack', 'Circular perimeter loop past every department', 'Guides shoppers smoothly past max displays', 'Giant department stores & home furnishers'],
        ['Free-Flow / Boutique', 'Open curved tables & scattered clusters', 'Relaxed discovery, touch & outfit matching', 'Fashion boutiques, tech showrooms, cosmetics'],
      ],
    },
    diagram: {
      title: 'Supermarket Planogram & Traffic Psychology Blueprint',
      ascii:
        '  [BACK WALL: Daily Staples — Bread, Milk, Rice (Draws Shoppers Through Full Store!)]\n' +
        '  ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐\n' +
        '  │ Grid Aisle 1    │   │ Grid Aisle 2    │   │ End-Cap Promo!  │\n' +
        '  │ (Eye-Level=Star)│   │ (Cross-Merch!)  │   │ (Seasonal Star) │\n' +
        '  └─────────────────┘   └─────────────────┘   └─────────────────┘\n' +
        '  [EXIT: Checkout POS Till + Impulse Mints/Batteries]   [ENTRY ─▶ 3m Decompression Zone]',
      description: 'Placing essential staples far back forces healthy exposure across high-margin End-Caps and Cross-Merchandising aisles.',
    },
    workedExamples: [
      {
        problem: 'A small supermarket owner in Enugu wonders why 20 kg rice bags sit unnoticed at shoulder height (wasting top shelves!), expensive hair creams hide near floor ankles where nobody stoops, and nobody sees his big "50% Off Promo" sign stuck directly inside the swinging glass door. Redesign three placement fixes cleanly.',
        steps: [
          '1. Swap Shelf Heights: Drop heavy 20 kg Rice safely onto bottom load shelves (customers specifically walk in hunting rice anyway!), and lift high-margin Hair Creams straight into Eye-Level (1.3–1.5 m) where impulse discovery booms!',
          '2. Move Door Sign Past Decompression Zone: Relocate the big "50% Off" promo stand 3–4 metres inside the entrance directly into shoppers’ slowed-down sightline!',
          '3. Add Cross-Merchandising: Clip combs or satin bonnets cleanly right beside the hair-cream eye-level display!',
        ],
        answer: 'Drop heavy rice down -> raise high-margin creams to Eye Level -> shift promo table 3–4 m past entry door -> add comb cross-merchandising.',
      },
      {
        problem: 'Distinguish between "Shelf Facing" and "Cross-Merchandising" in a pharmacy or provision store.',
        steps: [
          'Shelf Facing: Pulling remaining bottles cleanly forward flush against the shelf front with labels facing customers neatly so shelves look abundantly stocked.',
          'Cross-Merchandising: Grouping related complementary goods next to each other (e.g., placing oral rehydration salts & zinc tablets beside kids’ thermometers, or groundnut bottles beside garri)!',
        ],
        answer: 'Facing keeps existing racks crisp and front-aligned; Cross-Merchandising pairs complementary SKUs side-by-side to lift multi-item baskets.',
      },
    ],
    keyPoints: [
      'Merchandising optimizes shelf placement, planograms, displays, and pricing clarity right where buying decisions happen.',
      'Follow "Eye Level is Buy Level" for high-margin impulse lines while resting heavy bulk staples safely at bottom rows.',
      'Position daily destinations (bread, milk) deep inside Grid aisles while putting quick impulse items beside POS checkout.',
      'Use Cross-Merchandising and prominent aisle End-Caps to boost spontaneous add-on basket items.',
      'Keep aisles wide, prices visibly tagged, shelves cleanly faced forward, and Decompression zones uncluttered.',
    ],
    topicSummary:
      'Applying store layout science, Eye-Level planograms, Cross-Merchandising, and clean visual presentation turns floor square-metres into thriving retail conversions.',
    practiceQuestions: [
      { question: 'Explain the retail rule "Eye Level is Buy Level" and state what goes safely onto bottom supermarket shelves.', answer: 'Products positioned at adult eye height (1.2–1.6 m) draw top visual focus and highest impulse sales; heavy bulky staples (25 kg rice/oil drums) go safely on low bottom tiers.', explanation: 'Buyers actively hunt heavy staples regardless of height.' },
      { question: 'Give two original examples of Cross-Merchandising inside a Nigerian supermarket.', answer: 'Hanging pasta scoops/tomatillo packs next to spaghetti, OR putting shoe polish & brushes right alongside leather school shoes.', explanation: 'Prompts instant logical extra purchases.' },
      { question: 'Why do supermarkets routinely locate milk, eggs, and sliced bread near the far back wall?', answer: 'Pulls routine customers all the way past enticing middle aisles and seasonal End-Cap displays instead of grabbing milk at the door and leaving.', explanation: 'Boosts unplanned basket value.' },
      { question: 'Contrast a Grid Store Layout with a Free-Flow Boutique Layout.', answer: 'Grid uses crisp straight parallel rows maximizing capacity and fast navigation for groceries; Free-Flow uses curved asymmetrical tables inviting relaxed browsing for fashion/gifts.', explanation: 'Layout matches shopping mission.' },
      { question: 'What is the "Decompression Zone" inside a shop entrance, and what goes wrong if promo displays sit there?', answer: 'The first 2–3 metres inside a doorway where entrants adjust from bright street speed; rushing shoppers walk right past displays placed too close to the threshold.', explanation: 'Place hero displays a few paces inward.' },
      { question: 'List three visual merchandising checks that instantly increase customer trust in a retail outlet.', answer: 'Clean well-lit displays, neat forward-faced shelves with zero dust/expired tins, and crystal-clear visible price tags under every item.', explanation: 'Missing price labels deter shy buyers quietly.' },
    ],
  },
  {
    id: 'sss-marketing-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-marketing',
    term: 'Second Term',
    order: 16,
    title: 'Transport Role in Marketing',
    summary:
      'Economic value of Transport (Place Utility & market widening), Five Transport Modes (Road Trucks, Rail Freight, Sea/Maritime Shipping, Air Cargo, Pipeline Fuel/Gas), Intermodal Containerization, Cold-Chain Vans, and mode selection trade-offs.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Without trucks, freight trains, container ships, pipelines, and cargo planes, Benue farmers would drown in rotting yams while Lagos supermarkets ran empty—and Kano tanneries could never reach European fashion houses! Transport creates essential Place Utility, stabilizes national regional food prices, and connects Nigerian exports smoothly into global markets through standardized Intermodal Containers.',
    definitions: [
      { term: 'Transportation in Marketing', meaning: 'Physical movement of raw inputs, livestock, and finished goods from surplus production centres to deficit consumption markets—directly creating Place Utility!' },
      { term: 'Intermodal Containerization', meaning: 'Sealing cargo securely inside standardized 20-ft / 40-ft steel shipping containers transferable seamlessly across ships -> rail wagons -> flat-bed trucks WITHOUT unpacking boxes midway!' },
      { term: 'Cold-Chain Logistics', meaning: 'Unbroken temperature-controlled refrigerated ("reefer") trucks, ships, and airport warehouses keeping fish, vaccines, meat, and flowers fresh across hot tropical highways.' },
      { term: 'Waybill / Consignment Note & Bill of Lading', meaning: 'WAYBILL / CONSIGNMENT NOTE serves as cargo contract + itemized receipt for domestic road/rail trucks; BILL OF LADING serves as legal title deed + sea carriage receipt for international ocean cargo!' },
      { term: 'Last-Mile Delivery', meaning: 'Final costly leg moving parcels from a city hub right onto individual customer doorsteps via dispatch bikes, vans, or pickup lockers.' },
    ],
    formulas: [
      { label: 'Core Freight Mode Selection Formula', expression: 'Urgent / Perishable / High-Value? ──▶ AIR Cargo   │   Door-to-Door Domestic Flexibility? ──▶ ROAD Trucks\nMassive Heavy Bulk Domestic? ──▶ RAIL Freight   │   Heavy International Export? ──▶ SEA Container Ships!', notes: 'Pipeline strictly handles continuous liquid/gas streams (crude oil, petrol, natural gas) 24/7!' },
      { label: 'Economic Widening Effect', expression: 'Efficient Transport  ──▶  Lower Spatial Friction  ──▶  Uniform Regional Prices + Wider Factory Economies of Scale!', notes: 'Bridges surplus Benue/Kano farms cleanly with dense coastal mega-cities!' },
    ],
    sections: [
      {
        heading: 'Comparing the Five Freight Modes Across Cost, Speed & Fit',
        paragraphs: [
          'Every freight mode balances Speed, Freight Cost, Route Flexibility, and Bulk Capacity: (1) Road Transport (trailers, tankers, dispatch motorcycles) dominates Nigerian commerce thanks to unbeatable door-to-door flexibility everywhere—though bad roads, congestion, and axle tolls raise per-tonne fuel costs; (2) Rail Freight hauls enormous cement, coal, cocoa, and container tonnages smoothly across long dry-port corridors at ultra-low fuel per tonne once tracks stay reliable; (3) Maritime / Sea Shipping carries >80% of heavy global imports and agricultural exports cheaply via container ports (Apapa, Tin Can, Lekki Deep Sea, Onne).',
          'Finally, (4) Air Freight flies urgent medical vaccines, cut roses, spare aircraft bolts, and e-commerce electronics overnight globally at steepest cost per kilogram; and (5) Pipelines silently pump crude oil, refined PMS, and industrial natural gas nonstop immune to traffic storms—vulnerable mainly to sabotage/bunkering.',
        ],
      },
      {
        heading: 'Containerization, Cold Chains & Legal Carriage Documents',
        paragraphs: [
          'Standardized steel Intermodal Containers revolutionized world marketing by slashing dock-theft pilferage, rain ruin, and multi-week ship offloading down into crane-lift hours directly onto rail flatcars or articulated trailers. Pair containers with refrigerated Reefer units to move Nigerian seafood, horticultural pineapples, and chilled poultry seamlessly without spoiling.',
          'Remember key transit paperwork: domestic hauliers sign a clean Waybill specifying sender, receiver, carton count, and freight fee, while ocean exports issue a negotiable Bill of Lading proving legal cargo ownership for international bank Letters of Credit!',
        ],
      },
    ],
    typesList: [
      { name: 'Five Primary Modes', description: 'Road (door-to-door agile), Rail (heavy long-haul overland), Sea/Water (cheapest ocean bulk), Air (fastest urgent), Pipeline (liquids/gases).', example: 'No single mode dominates—intermodal links combine ship + rail + road van!' },
      { name: 'Road Freight Disadvantages in Nigeria', description: 'Potholes/axle breakage, roadside multiple levies, highway insecurity, wet-season bottlenecks, high diesel volatility.', example: 'Poor rural farm feeder tracks spoil ~30–40% of tomatoes before tarmac even starts!' },
      { name: 'Key Selection Criteria', description: 'Product perishability, Weight/Value ratio, Distance, Urgency deadline, Available terminal infrastructure.', example: 'Flying 20 tonnes of sand by airplane breaks economics completely; flying urgent insulin vials saves lives!' },
    ],
    characteristics: [
      'Road transport offers unmatched door-to-door agility yet suffers highest congestion and small-load unit fuel costs.',
      'Sea freight offers lowest cost per tonne across oceans alongside longest transit weeks.',
      'Air cargo provides fastest global reach exclusively justified for urgent, ultra-light, perishable, or luxury goods.',
      'Containerization protects cargo from weather/pilferage and speeds Ship <-> Rail <-> Truck handovers.',
    ],
    advantages: [
      'Creates Place Utility linking surplus farm zones to distant urban cities cleanly.',
      'Levels out wild regional price spikes—stopping onions from costing ₦200 in Kano and ₦5,000 in Lagos!',
      'Enables factory specialization and massive scale since goods sell across continents, not one village.',
    ],
    disadvantages: [
      'Bad highway craters and missing rail dry-port links inflate domestic Nigerian food prices dramatically.',
      'Open-bed unrefrigerated lorries cause crushing and heat rot on delicate produce and livestock.',
      'Fuel hikes immediately cascade into painful retail inflation across every grocery aisle.',
    ],
    table: {
      title: 'Five Transport Modes Performance Matrix',
      headers: ['Mode', 'Speed', 'Cost / Tonne-km', 'Main Marketing Strength', 'Ideal Cargo Examples'],
      rows: [
        ['Road (Trucks/Vans)', 'Medium-Fast', 'Moderate–High', 'Total door-to-door reach & schedules', 'FMCG retail drops, groceries, last-mile e-commerce'],
        ['Rail Freight', 'Moderate', 'Low (Bulk)', 'Massive overland haulage; eco-friendly', 'Cement, cocoa bags, iron ore, dry containers'],
        ['Sea / Ocean', 'Slow (Weeks)', 'Lowest Global', 'Unrivalled giant bulk/container scale', 'Imports, crude exports, cars, timber, grain'],
        ['Air Cargo', 'Fastest (Hours)', 'Highest', 'Zero spoilage delay across continents', 'Vaccines, live flowers, urgent machine parts, gems'],
        ['Pipeline', 'Steady Continuous', 'Ultra-Low Operating', '24/7 uninterrupted flow; zero road traffic', 'Crude oil, refined diesel/PMS, natural gas'],
      ],
    },
    diagram: {
      title: 'Seamless Intermodal Container Journey (No Unpacking!)',
      ascii:
        '[Port Cargo Ship (Sea)] ══(40ft Sealed Container Lifted by Crane)══▶ [Freight Train (Rail)]\n' +
        '                                                                                │\n' +
        '[Retail Distribution Depot] ◀══(Local Delivery Vans)══ [Articulated Flatbed Truck (Road)]',
      description: 'Containerization shields boxes from rain, crushing, and petty dock theft all the way from factory to regional hub.',
    },
    workedExamples: [
      {
        problem: 'Choose and justify the exact ideal transport mode for each cargo: (a) 2,000 tonnes of bagged limestone from Kogi to Lagos, (b) Fresh insulin cold vaccines flying from Mumbai to Abuja within 24 hours, (c) Daily cartons of snacks reaching 40 retail supermarkets across Port Harcourt.',
        steps: [
          '(a) 2,000 tonnes heavy non-perishable limestone -> RAIL Freight (handles massive bulk overland vastly cheaper and safer than 65 overloaded road trailers tearing highways!).',
          '(b) Urgent temperature-sensitive insulin Mumbai -> Abuja -> AIR Freight with Cold-Chain packaging (time criticality outweighs high freight cost!).',
          '(c) 40 city supermarkets -> ROAD Delivery Vans (sole mode offering flexible door-to-door street drops!).',
        ],
        answer: '(a) Rail Freight; (b) Cold-Chain Air Cargo; (c) Road Delivery Vans.',
      },
      {
        problem: 'Explain three ways standardized Intermodal Containerization lowered consumer retail prices globally.',
        steps: [
          '1. Cut Port Handling Time & Cost: Giant cranes swap sealed 40-ft boxes in minutes instead of weeks of manual sack-by-sack dock labour.',
          '2. Slashed Theft & Weather Spoilage: Locked tamper-sealed steel protects cargo from rain and dock pilferage.',
          '3. Smooth Multi-Mode Switching: Containers snap straight between Ships, Rail, and Flatbed Trucks cleanly.',
        ],
        answer: 'Mechanized rapid crane transfers, theft/weather protection, and seamless Ship-Rail-Truck transitions.',
      },
    ],
    keyPoints: [
      'Transport creates Place Utility, stabilizes regional commodity prices, and widens industrial market reach.',
      'Select cleanly among Road (agile door-to-door), Rail (heavy overland), Sea (cheapest global bulk), Air (urgent perishables), and Pipeline (continuous fluids).',
      'Intermodal containerization protects cargo and cuts port handling delays sharply.',
      'Cold-chain refrigerated trucks stop tropical heat spoilage on meat, fish, produce, and medicines.',
      'Understand key shipping contracts: Waybill (road/rail domestic) vs Bill of Lading (ocean export ownership deed).',
    ],
    topicSummary:
      'Strategic selection among road, rail, sea, air, and pipeline logistics alongside containerization and cold-chain care safeguards product freshness and competitive retail pricing.',
    practiceQuestions: [
      { question: 'State three economic benefits efficient Transport delivers to national marketing systems.', answer: 'Creates Place Utility, evens out regional commodity price gaps, and allows large-scale specialist manufacturing across wide markets.', explanation: 'Also cuts post-harvest farm waste.' },
      { question: 'Contrast Road Transport against Rail Freight on flexibility and heavy bulk cost.', answer: 'Road offers unmatched door-to-door street flexibility yet high fuel/congestion costs per tonne; Rail handles colossal heavy tonnage far cheaper overland yet stays confined to fixed rail stations.', explanation: 'Pairing Rail trunk hauls with Road last-mile wins.' },
      { question: 'Give two reasons why a florist exports fresh cut roses to Europe exclusively by Air Cargo rather than cheaper Ocean Ship.', answer: 'Flowers wilt completely during 3-week sea voyages, whereas overnight air cargo preserves fresh shelf-life commanding premium European retail prices.', explanation: 'High value-to-weight + extreme perishability justify Air.' },
      { question: 'Define Intermodal Containerization in logistics.', answer: 'Packing goods inside standardized steel containers transferred cleanly across ships, trains, and trucks without opening or repacking individual cartons.', explanation: 'Cuts dock labour, damage, and theft.' },
      { question: 'Distinguish between a Waybill and an Ocean Bill of Lading.', answer: 'A Waybill acts as domestic road/rail shipment receipt/instructions, whereas an international Bill of Lading serves both as sea carriage contract AND negotiable legal title deed to the goods.', explanation: 'Banks hold Bills of Lading inside import Letters of Credit.' },
      { question: 'Why is Cold-Chain Transport indispensable for Nigerian dairy, poultry meat, and pharmaceutical vaccines?', answer: 'High tropical heat multiplies bacteria and spoils live vaccines within hours unless insulated/refrigerated vans keep unbroken target temperatures factory-to-clinic.', explanation: 'Eliminates spoilage write-offs.' },
    ],
  },
];
